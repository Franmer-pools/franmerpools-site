"""Из разметки товаров убирается «в наличии» (availability): бассейны и павильоны делают на заказ, на страницах о наличии не сказано.
Цены и остальное не меняются. Повторный запуск ничего не меняет. yandex-tovary.xml этот скрипт не трогает."""
import glob, json, re
BLOK = re.compile(r'(<script type="application/ld\+json">)(.*?)(</script>)', re.S)
n = m = 0
for f in sorted(glob.glob('**/*.html', recursive=True)):
    if f.startswith('lp/'):
        continue
    t = open(f, encoding='utf-8', newline='').read()
    k = 0
    def bez(x):
        global m
        s, c = re.subn(r',\s*"availability":\s*"https://schema\.org/InStock"', '', x.group(2))
        json.loads(s); m += c
        return x.group(1) + s + x.group(3)
    s = BLOK.sub(bez, t)
    if s != t:
        open(f, 'w', encoding='utf-8', newline='').write(s); n += 1
print('страниц изменено:', n, 'предложений:', m)
