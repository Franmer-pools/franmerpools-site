#!/bin/bash
# FRANMER: один раз переключить обновления franmerpools.ru с Hugging Face на GitHub.
# Меняет только программу fp-pull (откуда берутся страницы сайта). nginx, лендинг /lp/,
# /css/, /js/, домен и сертификат не трогает. При любой ошибке возвращает всё как было.
set -u
SRC=${FP_SRC:-https://raw.githubusercontent.com/Franmer-pools/franmerpools-site/2711172fe6900ae3ba8691d275c4ae7e0a2f0621/server/fp-pull-github}
PULL_SHA=973d84094a9031bc6d239412362de1b578e276f4d7a624d6547252a730ea816f
CHK=${FP_CHK:-https://franmerpools.ru}; RES=${FP_RESOLVE-franmerpools.ru:443:127.0.0.1}
WWW=${FP_WWW:-/var/www}; BIN=${FP_BIN:-/usr/local/sbin/fp-pull}; CRON=${FP_CRON:-/etc/cron.d/franmer-fp-pull}
W=${FP_W:-/var/lib/franmer-fp}; ST=$W/status.txt
B=${FP_BAK:-/root}/fp-backup-$(date +%Y%m%d-%H%M%S)
say(){ echo "$(date -u +%FT%TZ) $*" | tee -a $ST; }
code(){ curl -s -o /dev/null -w '%{http_code}' --max-time 20 ${RES:+--resolve $RES} "$CHK$1"; }
stop(){ echo; echo "НИЧЕГО НЕ МЕНЯЛ: $*"; say "github-переход: не делал, $*"; exit 1; }
[ -x $BIN ] && [ -f $CRON ] || stop "на сервере нет прежней программы обновлений"
[ "$(code /)" = 200 ] || stop "главная franmerpools.ru сейчас не открывается"
[ "$(code /lp/)" = 200 ] || stop "лендинг /lp/ сейчас не отвечает"
mkdir -p $B
curl -fsSL --max-time 60 -o $B/fp-pull.new "$SRC" || stop "GitHub с сервера недоступен"
echo "$PULL_SHA  $B/fp-pull.new" | sha256sum -c --quiet - 2>/dev/null || stop "скачанная программа не совпала с проверочной суммой"
cp -a $BIN $B/fp-pull.old; cp -a $CRON $B/cron.old
cp -a $W/version $B/version.old 2>/dev/null; OLD=$(readlink -f $WWW/franmerpools); echo $OLD > $B/site-dir.old
cp -al $OLD $B/site.old 2>/dev/null || cp -a $OLD $B/site.old
say "github-переход: копия прежних настроек в $B"
rm -f $CRON; flock -w 600 $W/lock true
back(){
  ln -sfn $OLD $WWW/franmerpools.new && mv -Tf $WWW/franmerpools.new $WWW/franmerpools
  cp -a $B/fp-pull.old $BIN; cp -a $B/cron.old $CRON
  if [ -f $B/version.old ]; then cp -a $B/version.old $W/version; fi; rm -f $W/commit
  echo; echo "ВЕРНУЛ КАК БЫЛО: $*. Сайт работает на прежней версии, обновления снова идут через Hugging Face."
  say "github-переход: вернул как было, $*"; exit 1
}
install -m 755 $B/fp-pull.new $BIN.github
FP_W=$W FP_WWW=$WWW $BIN.github; tail -1 $ST
[ -f $W/commit ] || back "новая версия с GitHub не встала ($(tail -1 $ST | cut -c22-))"
for p in / /katalog/orlean/ /o-kompanii/ /lp/; do c=$(code $p); [ "$c" = 200 ] || back "страница $p ответила $c"; done
mv -f $BIN.github $BIN; cp -a $B/cron.old $CRON
CT=$(systemctl is-active certbot.timer 2>/dev/null || echo нет)
say "github-переход: готово, сайт из GitHub $(cut -c1-7 $W/commit), продление сертификата: $CT"
echo; echo "ГОТОВО: franmerpools.ru теперь обновляется из GitHub. Главная, Орлеан, «О компании» и /lp/ открываются."
