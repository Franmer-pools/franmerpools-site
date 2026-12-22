#!/bin/bash
# FRANMER: вернуть franmerpools.ru как было до перехода на GitHub
# (прежняя версия сайта и обновления через Hugging Face). Берёт последнюю копию /root/fp-backup-*.
set -u
WWW=${FP_WWW:-/var/www}; BIN=${FP_BIN:-/usr/local/sbin/fp-pull}; CRON=${FP_CRON:-/etc/cron.d/franmer-fp-pull}
W=${FP_W:-/var/lib/franmer-fp}; ST=$W/status.txt
CHK=${FP_CHK:-https://franmerpools.ru}; RES=${FP_RESOLVE-franmerpools.ru:443:127.0.0.1}
code(){ curl -s -o /dev/null -w '%{http_code}' --max-time 20 ${RES:+--resolve $RES} "$CHK$1"; }
B=$(ls -1d ${FP_BAK:-/root}/fp-backup-* 2>/dev/null | sort | tail -1)
[ -n "$B" ] && [ -d $B/site.old ] && [ -f $B/fp-pull.old ] || { echo "НИЧЕГО НЕ МЕНЯЛ: нет копии для возврата"; exit 1; }
rm -f $CRON ${FP_MECRON:-/etc/cron.d/franmer-fp-otkat}; flock -w 600 $W/lock true
D=$WWW/franmerpools.hf; rm -rf $D; cp -al $B/site.old $D 2>/dev/null || cp -a $B/site.old $D
ln -sfn $D $WWW/franmerpools.new && mv -Tf $WWW/franmerpools.new $WWW/franmerpools
cp -a $B/fp-pull.old $BIN; [ -f $B/version.old ] && cp -a $B/version.old $W/version; rm -f $W/commit $W/bad
cp -a $B/cron.old $CRON
echo "$(date -u +%FT%TZ) возврат: прежняя версия сайта и обновления через Hugging Face, копия $B" >> $ST
echo; echo "ВЕРНУЛ КАК БЫЛО: главная $(code /), лендинг /lp/ $(code /lp/) (200 значит открывается)."
