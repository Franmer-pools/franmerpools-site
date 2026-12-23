mkdir -p out; F='code=%{http_code} ttfb=%{time_starttransfer} tot=%{time_total} size=%{size_download} redir=%{redirect_url}\n'
{
for h in franmerpools.ru www.franmerpools.ru; do
 echo "=== CERT $h"; echo | openssl s_client -connect 94.228.115.124:443 -servername $h 2>/dev/null | openssl x509 -noout -subject -issuer -dates -ext subjectAltName 2>&1
 for p in / /lp/ /lp /katalog/ /robots.txt; do for s in https http; do echo -n "$s://$h$p "; curl -s -o /dev/null --compressed -w "$F" --max-time 30 --resolve $h:443:94.228.115.124 --resolve $h:80:94.228.115.124 $s://$h$p; done; done
done
echo "=== headers https://franmerpools.ru/"; curl -sI --max-time 30 --resolve franmerpools.ru:443:94.228.115.124 https://franmerpools.ru/ | head -15
echo "=== title /"; curl -s --compressed --max-time 30 --resolve franmerpools.ru:443:94.228.115.124 https://franmerpools.ru/ | grep -io '<title>[^<]*' | head -2
echo "=== title /lp/"; curl -s --compressed --max-time 30 --resolve franmerpools.ru:443:94.228.115.124 https://franmerpools.ru/lp/ > lp.html; grep -io '<title>[^<]*' lp.html | head -2; wc -c lp.html
echo "=== assets of /lp/ (first 12 css/js/img)"
grep -oE '(src|href)="[^"]+\.(css|js|webp|jpg|png|mp4)[^"]*"' lp.html | sed -E 's/^(src|href)="//;s/"$//' | grep -v '^http' | head -12 | while read a; do case "$a" in /*) u=$a;; *) u=/lp/$a;; esac; echo -n "$u "; curl -s -o /dev/null -w "$F" --max-time 40 --resolve franmerpools.ru:443:94.228.115.124 "https://franmerpools.ru$u"; done
echo "=== biggest: lp assets sizes"; 
} > out/old.txt 2>&1
