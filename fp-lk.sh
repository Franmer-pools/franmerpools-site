#!/bin/bash
# FRANMER: franmerpools.ru рядом с кабинетом на этом сервере (188.225.32.156). ЗАПАСНОЙ путь.
# Добавляет ОТДЕЛЬНЫЙ сайт nginx для имени franmerpools.ru: страницы из GitHub (ветка main),
# /lp/, /css/, /js/ пересылаются на сервер лендинга 94.228.115.124, как сейчас.
# Кабинет (new./lk./old.franmerpools.ru) и его настройки не трогает. Работает только если здесь nginx.
# До и после проверяет кабинет; если что-то не так, сама удаляет всё, что добавила.
# Сертификат НЕ выпускает: это отдельная строка после смены A-записи домена.
set -u
REPO=Franmer-pools/franmerpools-site; BR=${FP_BR:-main}
API=${FP_API:-https://api.github.com}; CL=${FP_CODELOAD:-https://codeload.github.com}
WWW=${FP_WWW:-/var/www/franmerpools-fp}; NG=${FP_NGDIR:-/etc/nginx}; CONF=$NG/conf.d/franmerpools-fp.conf
LKHOST=${FP_LKHOST:-new.franmerpools.ru}; LOG=${FP_LOG:-/root/fp-lk.log}
say(){ echo "$(date -u +%FT%TZ) $*" | tee -a $LOG; }
stop(){ say "НИЧЕГО НЕ МЕНЯЛ: $*"; exit 1; }
lk(){ curl -s -o /dev/null -w '%{http_code}' --max-time 20 -k --resolve $LKHOST:443:127.0.0.1 "https://$LKHOST/"; }
fp(){ curl -s -o /dev/null -w '%{http_code}' --max-time 20 -H 'Host: franmerpools.ru' "http://127.0.0.1$1"; }
# 1) условия
command -v nginx >/dev/null || stop "на сервере нет nginx"
systemctl is-active --quiet nginx || stop "nginx не запущен"
[ -d $NG/conf.d ] || stop "нет папки $NG/conf.d"
grep -q "conf.d/\*.conf" $NG/nginx.conf || stop "nginx не читает conf.d"
nginx -T 2>/dev/null | grep -Eq "server_name[^;]*[[:space:]]franmerpools\.ru[;[:space:]]" && stop "имя franmerpools.ru уже есть в nginx"
[ -e $CONF ] && stop "файл $CONF уже есть"
FREE=$(df -Pm $(dirname $WWW) | awk 'NR==2{print $4}'); [ "${FREE:-0}" -ge 1500 ] || stop "мало места (${FREE} МБ)"
LK0=$(lk); say "кабинет до правки: $LK0"
# 2) файлы сайта
SHA=$(curl -fsS --max-time 30 -H 'Accept: application/vnd.github.sha' "$API/repos/$REPO/commits/$BR") || stop "GitHub не ответил"
echo "$SHA" | grep -qE '^[0-9a-f]{40}$' || stop "GitHub ответил не то"
mkdir -p $WWW.t && curl -fsSL --max-time 900 --retry 3 "$CL/$REPO/tar.gz/$SHA" | tar -C $WWW.t -xz --strip-components=1 || { rm -rf $WWW.t; stop "архив сайта не скачался"; }
rm -rf $WWW.t/.git* $WWW.t/Dockerfile $WWW.t/deploy $WWW.t/server
n=$(find $WWW.t -name '*.html' | wc -l); [ -f $WWW.t/index.html ] && [ "$n" -ge 150 ] || { rm -rf $WWW.t; stop "в архиве мало страниц ($n)"; }
chmod -R a+rX $WWW.t; mv $WWW.t $WWW
back(){ rm -f $CONF; rm -rf $WWW; nginx -t >/dev/null 2>&1 && systemctl reload nginx; say "ВЕРНУЛ КАК БЫЛО: $*"; exit 1; }
# 3) отдельный сайт nginx
cat > $CONF <<NGX
# FRANMER franmerpools.ru (запасной путь), добавлено fp-lk.sh. Удалить: rm $CONF; rm -rf $WWW; systemctl reload nginx
server {
    listen 80; server_name franmerpools.ru www.franmerpools.ru;
    root $WWW; index index.html; charset utf-8; absolute_redirect off;
    gzip on; gzip_types text/css application/javascript application/json image/svg+xml text/xml text/plain;
    location ^~ /.well-known/acme-challenge/ { root /var/www/html; }
    error_page 404 /404.html;
    location = /lp { return 301 /lp/; }
    location ^~ /lp/ { proxy_pass https://94.228.115.124; proxy_ssl_server_name on; proxy_ssl_name franmerpools.ru; proxy_set_header Host franmerpools.ru; proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for; proxy_set_header X-Forwarded-Proto \$scheme; }
    location ^~ /css/ { proxy_pass https://94.228.115.124; proxy_ssl_server_name on; proxy_ssl_name franmerpools.ru; proxy_set_header Host franmerpools.ru; }
    location ^~ /js/ { proxy_pass https://94.228.115.124; proxy_ssl_server_name on; proxy_ssl_name franmerpools.ru; proxy_set_header Host franmerpools.ru; }
    location / { try_files \$uri \$uri/ =404; }
}
NGX
nginx -t >/dev/null 2>&1 || back "nginx не принял настройку"
systemctl reload nginx || back "nginx не перезагрузился"
sleep 2
A=$(fp /); L=$(fp /lp/); K=$(lk)
[ "$A" = 200 ] || back "сайт ответил $A"
[ "$L" = 200 ] || back "лендинг ответил $L"
[ "$K" = "$LK0" ] || back "кабинет ответил $K вместо $LK0"
echo $SHA > $WWW/.fp-commit
say "ГОТОВО: franmerpools.ru поднят рядом (версия ${SHA:0:7}), сайт=$A лендинг=$L кабинет=$K. Домен пока смотрит на старый сервер. Убрать: rm $CONF; rm -rf $WWW; systemctl reload nginx"
