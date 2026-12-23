mkdir -p out; sudo apt-get install -y -qq dnsutils >/dev/null 2>&1
{ date -u
for s in ns1.timeweb.ru ns2.timeweb.ru ns3.timeweb.org ns4.timeweb.org 8.8.8.8 1.1.1.1 77.88.8.8 9.9.9.9; do for n in franmerpools.ru www.franmerpools.ru; do echo "$s $n: $(dig +short +time=5 +tries=2 A $n @$s | tr '\n' ' ') ttl=$(dig +noall +answer +time=5 A $n @$s | awk '{print $2}' | head -1)"; done; done
for p in / /lp/; do echo -n "domain https://franmerpools.ru$p "; curl -s -o /dev/null -w "%{remote_ip} %{http_code} %{time_total}\n" --max-time 30 https://franmerpools.ru$p; done
echo -n "title /lp/: "; curl -s --compressed --max-time 30 https://franmerpools.ru/lp/ | grep -io '<title>[^<]*'
} > out/dns.txt 2>&1
