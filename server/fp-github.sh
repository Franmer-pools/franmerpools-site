#!/bin/bash
# FRANMER: один раз переключить обновления franmerpools.ru с Hugging Face на GitHub.
# Меняет только программу fp-pull (откуда берутся страницы сайта). nginx, лендинг /lp/,
# /css/, /js/, домен и сертификат не трогает. При любой ошибке возвращает всё как было.
set -u
SRC=${FP_SRC:-https://raw.githubusercontent.com/Franmer-pools/franmerpools-site/6596686e71ed913becf0105e93af8d28a4bc0aeb/server/fp-pull-github}
PULL_SHA=973d84094a9031bc6d239412362de1b578e276f4d7a624d6547252a730ea816f
OSRC=${FP_OSRC:-https://raw.githubusercontent.com/Franmer-pools/franmerpools-site/6596686e71ed913becf0105e93af8d28a4bc0aeb/server/fp-otkat}
OTKAT_SHA=133f6df94196a417c8754fdc277da54c0d4333f72727b595de41b0f2737dbf69
BSRC=${FP_BSRC:-https://raw.githubusercontent.com/Franmer-pools/franmerpools-site/6596686e71ed913becf0105e93af8d28a4bc0aeb/server/fp-back.sh}
BACK_SHA=c50dda9a4a17df448f156add7ec1383e8dd4e66450025ef6c2f3532df1d4639e; BBIN=${FP_BBIN:-/usr/local/sbin/fp-back}
GH=${FP_GH:-https://github.com}; OBIN=${FP_OBIN:-/usr/local/sbin/fp-otkat}; ME=${FP_MECRON:-/etc/cron.d/franmer-fp-otkat}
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
REFS=$(curl -fsS --max-time 20 "$GH/Franmer-pools/franmerpools-site.git/info/refs?service=git-upload-pack" | tr -d '\000') || stop "GitHub с сервера недоступен"
echo "$REFS" | grep -q 'refs/heads/main' || stop "GitHub с сервера недоступен"
ARMED=$(echo "$REFS" | grep -oE "[0-9a-f]{40} refs/heads/otkat( |\$)" | cut -c1-40); ARMED=${ARMED:-none}
mkdir -p $B
curl -fsSL --max-time 60 -o $B/fp-pull.new "$SRC" || stop "GitHub с сервера недоступен"
echo "$PULL_SHA  $B/fp-pull.new" | sha256sum -c --quiet - >/dev/null 2>&1 || stop "скачанная программа не совпала с проверочной суммой"
curl -fsSL --max-time 60 -o $B/fp-otkat.new "$OSRC" || stop "GitHub с сервера недоступен"
echo "$OTKAT_SHA  $B/fp-otkat.new" | sha256sum -c --quiet - >/dev/null 2>&1 || stop "скачанная программа отката не совпала с проверочной суммой"
curl -fsSL --max-time 60 -o $B/fp-back.new "$BSRC" || stop "GitHub с сервера недоступен"
echo "$BACK_SHA  $B/fp-back.new" | sha256sum -c --quiet - >/dev/null 2>&1 || stop "скачанная строка возврата не совпала с проверочной суммой"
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
echo $B > $W/backup-dir; echo $ARMED > $W/otkat-armed; install -m 755 $B/fp-otkat.new $OBIN; install -m 755 $B/fp-back.new $BBIN
echo '* * * * * root /usr/local/sbin/fp-otkat' > $ME
CT=$(systemctl is-active certbot.timer 2>/dev/null || echo нет)
say "github-переход: готово, сайт из GitHub $(cut -c1-7 $W/commit), продление сертификата: $CT"
echo; echo "ГОТОВО: franmerpools.ru теперь обновляется из GitHub. Главная, Орлеан, «О компании» и /lp/ открываются. Кнопка отката включена."
