set -x; mkdir -p out
git clone -q --depth 1 -b docker-main-fix "https://github.com/Franmer-pools/franmerpools-site" site
(cd site && docker build -q -t fp .) && docker run -d -p 8080:8080 -p 8081:80 fp && sleep 3
for p in 8080 8081; do for u in / /lp/ /katalog/ /ui/styles.css /modeli/alen /net-takoy/; do curl -s -o /dev/null -w "$p $u %{http_code} %{time_total}\n" http://localhost:$p$u; done; done | tee out/dk.txt
docker inspect fp --format '{{json .Config.ExposedPorts}}' | tee -a out/dk.txt
