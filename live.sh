mkdir -p out
{ for i in 1 2 3; do v=$(curl -s --compressed --max-time 30 https://franmerpools.ru/ | grep -o 'catalog-capture.css?v=[^"]*'); echo "css: $v"; [ "$v" = "catalog-capture.css?v=20261223-shirina" ] && break; sleep 60; done
echo -n "/lp/ "; curl -s -o /dev/null -w "%{http_code} %{remote_ip}\n" --max-time 30 https://franmerpools.ru/lp/
echo -n "lp title: "; curl -s --compressed --max-time 30 https://franmerpools.ru/lp/ | grep -io '<title>[^<]*'
} > out/live.txt 2>&1
