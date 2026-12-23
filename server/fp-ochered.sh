#!/bin/bash
# FRANMER: счётчик очереди заявок для franmerpools.ru (rum / mobile по очереди).
# Добавляет ОДИН адрес /_fp/next в nginx. Сайт, /lp/, домен и сертификат не трогает.
# Перед правкой делает копию; если nginx, главная или /lp/ не отвечают, возвращает всё как было.
# Имён, телефонов и заказов счётчик не получает и ничего не записывает.
set -u
S=${FP_SITE:-/etc/nginx/sites-available/franmerpools}; C=${FP_CONFD:-/etc/nginx/conf.d}/franmer-ochered.conf
CHK=${FP_CHK:-https://franmerpools.ru}; RES=${FP_RESOLVE-franmerpools.ru:443:127.0.0.1}
B=${FP_BAK:-/root}/fp-ochered-$(date +%Y%m%d-%H%M%S)
get(){ curl -s --max-time 20 ${RES:+--resolve $RES} "$@"; }
code(){ get -o /dev/null -w '%{http_code}' "$CHK$1"; }
stop(){ echo; echo "НИЧЕГО НЕ МЕНЯЛ: $*"; exit 1; }
[ -f "$S" ] || stop "не нашёл настройки сайта"
grep -q '_fp/next' "$S" && stop "счётчик уже стоит"
[ "$(grep -c 'location = /_fp/status' "$S")" = 1 ] || stop "настройки сайта не такие, как ожидалось"
nginx -t >/dev/null 2>&1 || stop "в настройках nginx уже есть ошибка"
ss -ltn | grep -qE '127\.0\.0\.1:(18091|18092)\b' && stop "служебные порты заняты"
[ "$(code /)" = 200 ] || stop "главная сейчас не открывается"
[ "$(code /lp/)" = 200 ] || stop "лендинг /lp/ сейчас не открывается"
mkdir -p "$B" && cp -a "$S" "$B/site.old" || stop "не смог сделать копию"
back(){ cat "$B/site.old" > "$S"; rm -f "$C"; nginx -t >/dev/null 2>&1 && nginx -s reload; echo; echo "ВЕРНУЛ КАК БЫЛО: $*"; exit 1; }
cat > "$C" <<'N'
# FRANMER: очередь заявок между двумя офисами
upstream fp_ochered { zone fp_ochered 64k; server 127.0.0.1:18091 max_fails=0; server 127.0.0.1:18092 max_fails=0; }
server { listen 127.0.0.1:18091; access_log off; location / { default_type text/plain; return 200 rum; } }
server { listen 127.0.0.1:18092; access_log off; location / { default_type text/plain; return 200 mobile; } }
N
sed -i '/location = \/_fp\/status/i\    location = /_fp/next { limit_except POST { deny all; } proxy_pass http://fp_ochered; proxy_pass_request_body off; proxy_set_header Content-Length ""; proxy_set_header Cookie ""; add_header Cache-Control no-store; add_header X-Robots-Tag noindex; }' "$S"
nginx -t >/dev/null 2>&1 || back "nginx не принял настройку"
nginx -s reload || back "nginx не перечитал настройки"; sleep 3
[ "$(code /)" = 200 ] || back "главная не открылась"
[ "$(code /lp/)" = 200 ] || back "лендинг /lp/ не открылся"
R=""; for i in 1 2 3 4; do R="$R $(get -X POST "$CHK/_fp/next")"; done
case "$R" in " rum mobile rum mobile"|" mobile rum mobile rum") ;; *) back "очередь ответила не по порядку:$R";; esac
echo; echo "ГОТОВО: счётчик работает,$R. Главная и /lp/ открываются. Копия прежних настроек: $B"
