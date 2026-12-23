#!/bin/bash
# модель сервера кабинета: ubuntu + nginx + «кабинет» на 443 с самоподписанным сертификатом
set -x
mkdir -p out
docker run -d --name lk -v $PWD:/t ubuntu:24.04 sleep 3600
docker exec lk bash -c 'apt-get update -qq >/dev/null && DEBIAN_FRONTEND=noninteractive apt-get install -y -qq nginx curl openssl ca-certificates >/dev/null 2>&1; echo apt done'
docker exec lk bash -c 'openssl req -x509 -newkey rsa:2048 -nodes -subj /CN=new.franmerpools.ru -keyout /etc/ssl/lk.key -out /etc/ssl/lk.crt -days 2 2>/dev/null; mkdir -p /var/www/lk; echo KABINET > /var/www/lk/index.html
cat > /etc/nginx/sites-enabled/default <<X
server { listen 80 default_server; root /var/www/html; }
server { listen 443 ssl default_server; server_name new.franmerpools.ru; ssl_certificate /etc/ssl/lk.crt; ssl_certificate_key /etc/ssl/lk.key; root /var/www/lk; }
X
printf "#!/bin/bash\ncase \"\$*\" in *is-active*) pgrep -x nginx >/dev/null;; *reload*) nginx -s reload;; esac\n" > /usr/local/bin/systemctl; chmod +x /usr/local/bin/systemctl; nginx; sleep 1; curl -sk -o /dev/null -w "lk=%{http_code}\n" --resolve new.franmerpools.ru:443:127.0.0.1 https://new.franmerpools.ru/'
echo "=== 1 успех" | tee out/lk.txt
docker exec lk bash /t/fp-lk.sh 2>&1 | tail -3 | tee -a out/lk.txt
docker exec lk bash -c 'ls /etc/nginx/conf.d; curl -s -o /dev/null -w "home=%{http_code} " -H "Host: franmerpools.ru" http://127.0.0.1/; curl -s -o /dev/null -w "lp=%{http_code} " -H "Host: franmerpools.ru" http://127.0.0.1/lp/; curl -s -o /dev/null -w "alen=%{http_code} " -H "Host: franmerpools.ru" http://127.0.0.1/katalog/alen/; curl -s -o /dev/null -w "404=%{http_code} " -H "Host: franmerpools.ru" http://127.0.0.1/net-takoy/; curl -sk -w " lk=%{http_code}\n" --resolve new.franmerpools.ru:443:127.0.0.1 https://new.franmerpools.ru/' | tee -a out/lk.txt
echo "=== 2 повторный запуск (имя уже есть)" | tee -a out/lk.txt
docker exec lk bash /t/fp-lk.sh 2>&1 | tail -1 | tee -a out/lk.txt
echo "=== 3 убрать" | tee -a out/lk.txt
docker exec lk bash -c 'rm /etc/nginx/conf.d/franmerpools-fp.conf; rm -rf /var/www/franmerpools-fp; nginx -s reload; ls /etc/nginx/conf.d | wc -l' | tee -a out/lk.txt
echo "=== 4 лендинг недоступен -> возврат" | tee -a out/lk.txt
sed 's/94\.228\.115\.124/127.0.0.2:9/' fp-lk.sh > fp-lk-bad.sh
docker exec lk bash /t/fp-lk-bad.sh 2>&1 | tail -2 | tee -a out/lk.txt
docker exec lk bash -c 'ls /etc/nginx/conf.d | wc -l; ls -d /var/www/franmerpools-fp 2>&1 | tail -1; curl -sk -w " lk=%{http_code}\n" --resolve new.franmerpools.ru:443:127.0.0.1 https://new.franmerpools.ru/' | tee -a out/lk.txt
echo "=== 5 нет nginx" | tee -a out/lk.txt
docker run --rm -v $PWD:/t ubuntu:24.04 bash -c 'apt-get update -qq >/dev/null; apt-get install -y -qq curl >/dev/null 2>&1; bash /t/fp-lk.sh 2>&1 | tail -1' | tee -a out/lk.txt
