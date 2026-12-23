#!/bin/bash
# FRANMER: большие файлы с этого сервера не доходят до телефона Артёма, маленькие доходят.
# Вероятная причина: слишком крупные пакеты теряются по пути (MTU). Скрипт уменьшает пакеты:
# включает поиск размера пакета (tcp_mtu_probing) и ставит MTU 1400 на основной сетевой карте.
# Сохраняет прежние значения в /root/fp-mtu-backup.txt и сам возвращает их, если сайт или /lp/ не открылись.
# nginx, файлы сайта, /lp/, домен и сертификат НЕ трогает. Действует до перезагрузки сервера.
set -u
IF=$(ip route show default | awk '{for(i=1;i<=NF;i++) if($i=="dev"){print $(i+1); exit}}')
[ -n "$IF" ] || { echo "ОШИБКА: не нашёл сетевую карту, ничего не менял"; exit 1; }
OLDMTU=$(cat /sys/class/net/$IF/mtu); OLDP=$(sysctl -n net.ipv4.tcp_mtu_probing); OLDB=$(sysctl -n net.ipv4.tcp_base_mss)
echo "$(date -u +%FT%TZ) IF=$IF MTU=$OLDMTU tcp_mtu_probing=$OLDP tcp_base_mss=$OLDB" >> /root/fp-mtu-backup.txt
back(){ ip link set dev $IF mtu $OLDMTU; sysctl -qw net.ipv4.tcp_mtu_probing=$OLDP net.ipv4.tcp_base_mss=$OLDB; }
code(){ curl -s -o /dev/null -w '%{http_code}' --max-time 20 --resolve franmerpools.ru:443:127.0.0.1 "https://franmerpools.ru$1"; }
sysctl -qw net.ipv4.tcp_mtu_probing=1 net.ipv4.tcp_base_mss=1024
ip link set dev $IF mtu 1400 || { back; echo "ОШИБКА: MTU не поменялся, вернул как было"; exit 1; }
sleep 2
A=$(code /); L=$(code /lp/); O=$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 https://api.github.com)
if [ "$A" != 200 ] || [ "$L" != 200 ] || [ "$O" = 000 ]; then back; echo "ОШИБКА: после правки сайт=$A лендинг=$L интернет=$O, вернул как было"; exit 1; fi
echo "ГОТОВО: пакеты уменьшены (MTU $OLDMTU -> 1400). Сайт и /lp/ открываются. Вернуть: bash /usr/local/sbin/fp-mtu-back"
printf '#!/bin/bash\nip link set dev %s mtu %s; sysctl -qw net.ipv4.tcp_mtu_probing=%s net.ipv4.tcp_base_mss=%s; echo "ВЕРНУЛ: MTU %s"\n' $IF $OLDMTU $OLDP $OLDB $OLDMTU > /usr/local/sbin/fp-mtu-back; chmod 755 /usr/local/sbin/fp-mtu-back
