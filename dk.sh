set -x; mkdir -p out
git clone -q --depth 1 -b docker-main-gz "https://github.com/Franmer-pools/franmerpools-site" site
(cd site && docker build -q -t fp .) && docker run -d -p 8080:8080 -p 8081:80 fp && sleep 3
for p in 8080 8081; do for u in / /katalog/ /ui/styles.css /lp/ /modeli/alen /net-takoy/; do curl -s -o /dev/null -H 'Accept-Encoding: gzip' -H 'Via: 1.1 Caddy' -w "$p $u %{http_code} %{size_download}B %{time_total}\n" http://localhost:$p$u; done; done | tee out/dk.txt
curl -s -H 'Accept-Encoding: gzip' -H 'Via: 1.1 Caddy' http://localhost:8080/ | gunzip | head -c 200 >> out/dk.txt; echo >> out/dk.txt
curl -sI -H 'Accept-Encoding: gzip' -H 'Via: 1.1 Caddy' http://localhost:8080/katalog/ | grep -i 'encoding\|vary' >> out/dk.txt
