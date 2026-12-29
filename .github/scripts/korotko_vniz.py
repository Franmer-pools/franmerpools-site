"""Блок «Коротко о бассейне …» на страницах моделей: вниз, в «Вопросы и ответы», свёрнутыми строками.
Артём 28.12.2026: «Сверни вниз». Строку «Сколько … установлено?» не показываем (ни в тексте, ни в FAQPage).
Строки лежат между <!--geo:start--> и <!--geo:end--> внутри <div class="qas">, их находит сверка цен fp_prices.py.
Только страницы моделей (есть class="minfo"); страницы размеров и карта не трогаются. Повторный запуск ничего не меняет.
Запуск из корня сайта: python3 .github/scripts/korotko_vniz.py"""
import glob, json, re

UST = re.compile(r'Сколько (?:бассейнов|купелей) .* установлено\?$')
OLD = re.compile(r'<!--geo:start--><section class="sec geo-brief">.*?</section><!--geo:end-->', re.S)
ROWS = re.compile(r'<!--geo:start-->((?:<details class="qa">.*?</details>)*)<!--geo:end-->', re.S)


def rows_from_old(sec):
    qa = re.findall(r'<div><dt>(.*?)</dt><dd>(.*?)</dd></div>', sec, re.S)
    return [(q, a) for q, a in qa if not UST.match(re.sub('<[^>]+>', '', q))]


def html_rows(qa):
    return '<!--geo:start-->' + ''.join(f'<details class="qa"><summary>{q}</summary><p>{a}</p></details>' for q, a in qa) + '<!--geo:end-->'


def ld(m):
    j = json.loads(m[1])
    if j.get('@type') != 'FAQPage': return m[0]
    E = [x for x in j['mainEntity'] if not UST.match(x['name'])]
    if len(E) == len(j['mainEntity']): return m[0]
    j['mainEntity'] = E
    return '<script type="application/ld+json">' + json.dumps(j, ensure_ascii=False) + '</script>'


done = 0
for f in sorted(glob.glob('katalog/*/index.html')):
    h = old = open(f, encoding='utf-8').read()
    if 'class="minfo"' not in h: continue
    s = OLD.search(h)
    if s:
        qa = rows_from_old(s[0])
        h = h[:s.start()] + h[s.end():]
        h, k = re.subn(r'(<h2>Вопросы и ответы</h2><div class="qas">)', lambda t: t[1] + html_rows(qa), h, count=1)
        assert k == 1, f
    else:   # уже перенесено: только убрать строку «установлено», если её вернули
        def clean(m):
            items = re.findall(r'<details class="qa"><summary>(.*?)</summary><p>(.*?)</p></details>', m[1], re.S)
            return html_rows([(q, a) for q, a in items if not UST.match(re.sub('<[^>]+>', '', q))])
        h = ROWS.sub(clean, h)
    h = re.sub(r'<script type="application/ld\+json">(.*?)</script>', ld, h, flags=re.S)
    assert 'geo-brief' not in h and not re.search(r'<summary>Сколько (?:бассейнов|купелей) [^<]* установлено\?', h), f
    for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S): json.loads(b)
    if h != old: open(f, 'w', encoding='utf-8').write(h); done += 1
print('страниц изменено:', done)
