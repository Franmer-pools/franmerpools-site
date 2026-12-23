"""Текстовый список объектов с карты проектов FRANMER: /proekty/karta-obektov/ и страницы по направлениям.
На сайте карта рисуется скриптом, поэтому поисковики и нейросети её не читают. Здесь те же данные обычным текстом.
Источник один: ui/project-map-data.js. Направление и расстояние считаются по координатам от центра Москвы.
Шапка, подвал и форма берутся со страницы proekty/semeynyy-otdyh/. Запуск из корня сайта: python3 .github/scripts/proekty_na_karte.py"""
import html, json, math, os, re, collections

SITE = 'https://franmerpools.ru'
BASE = 'proekty/karta-obektov'
SRC = open('proekty/semeynyy-otdyh/index.html', encoding='utf-8').read()
raw = open('ui/project-map-data.js', encoding='utf-8').read()
DATA = json.loads(raw[raw.index('['):raw.rindex(']') + 1])
KAT = json.loads(re.search(r'window\.FRANMER_KATALOG_MAP=(\{.*?\})', open('index.html', encoding='utf-8').read()).group(1))
C = (55.7520, 37.6175)

DIRS = [  # адрес, название для заголовка, пояснение
    ('sever', 'к северу от Москвы'), ('severo-vostok', 'к северо-востоку от Москвы'),
    ('vostok', 'к востоку от Москвы'), ('yugo-vostok', 'к юго-востоку от Москвы'),
    ('yug', 'к югу от Москвы'), ('yugo-zapad', 'к юго-западу от Москвы'),
    ('zapad', 'к западу от Москвы'), ('severo-zapad', 'к северо-западу от Москвы')]


def esc(s): return html.escape(s, quote=False)


def pl(n, a, b, c):
    n = abs(n) % 100
    return c if 10 < n < 20 else a if n % 10 == 1 else b if 1 < n % 10 < 5 else c


def clean(p):
    p = re.sub(r'\s+', ' ', p.replace('\\', '/')).strip(' ,.;')
    p = re.sub(r'^(к/п|г\.) *\.', r'\1 ', p).replace('Мосва', 'Москва')
    p = re.sub(r'^с/ ?т\b', 'СТ', re.sub(r'^днт\b', 'ДНТ', re.sub(r'^дпк\b', 'ДПК', p)))
    p = re.sub(r'^(х\.|р\.п\.)(?=\S)', r'\1 ', p)
    p = re.sub(r'"([^"]*)"', r'«\1»', p).replace('"', '')
    p = re.sub(r'\s*-\s+|\s+-\s*', ' - ', p)
    p = re.sub(r'^(к/п|К/П|к\.п\.|кп)\s*', 'КП ', p)
    p = re.sub(r'^(д|п|г|с|пос|дер|мкр)\.?\s*(?=[А-ЯЁ«])', lambda m: m.group(1) + '. ', p)
    return re.sub(r'\s+', ' ', p).strip()


def geo(o):
    la1, lo1, la2, lo2 = map(math.radians, (C[0], C[1], o['lat'], o['lng']))
    d = 2 * 6371 * math.asin(math.sqrt(math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2))
    b = math.degrees(math.atan2(math.sin(lo2 - lo1) * math.cos(la2), math.cos(la1) * math.sin(la2) - math.sin(la1) * math.cos(la2) * math.cos(lo2 - lo1))) % 360
    return d, b


groups = collections.defaultdict(list)
skipped = []
for o in DATA:
    p = clean(o['place'])
    if re.match(r'(?i)чаша|бассейн', p) or len(p) < 3:
        skipped.append(o['place']); continue
    d, b = geo(o)
    k = 'drugie-regiony' if o['region'] == 'other' else DIRS[int(((b + 22.5) % 360) // 45)][0]
    groups[k].append(dict(o, place=p, d=d))

TOTAL = len(DATA)
years = sorted({int(o['year']) for o in DATA if str(o['year']).isdigit()})
Y = f'{years[0]}–{years[-1]}'
top = collections.Counter(o['model'] for o in DATA)
NAMES = dict(DIRS); NAMES['drugie-regiony'] = 'в других регионах'


def model_link(m):
    return f'<a href="/katalog/{KAT[m]}/">{esc(m)}</a>' if m in KAT else esc(m)


def listing(objs):
    by = collections.defaultdict(list)
    for o in objs: by[o['place']].append(o)
    li = []
    for p in sorted(by, key=lambda s: re.sub(r'^(КП|СНТ|ДНП|ДНТ|ДПК|СТ|ТСН|[а-я]+\.)\s*|[«»]', '', s).lower()):
        c = collections.Counter((o['model'], str(o['year'])) for o in by[p])
        li.append(f'<li><b>{esc(p)}</b><span>' + '; '.join(f'{esc(m)}, {y}' + (f' ({n} шт.)' if n > 1 else '') for (m, y), n in sorted(c.items(), key=lambda t: t[0][1], reverse=True)) + '</span></li>')
    return '<ul class="objs">' + ''.join(li) + '</ul>', len(by)


def page(path, title, desc, crumbs, body, qa):
    s = SRC
    url = f'{SITE}/{path}/'
    s = re.sub(r'<title>.*?</title>', lambda m: f'<title>{esc(title)}</title>', s, count=1)
    s = re.sub(r'(<meta name="description" content=").*?(")', lambda m: m[1] + html.escape(desc) + m[2], s, count=1)
    s = re.sub(r'(<link rel="canonical" href=").*?(")', lambda m: m[1] + url + m[2], s, count=1)
    s = re.sub(r'(<meta property="og:title" content=").*?(")', lambda m: m[1] + html.escape(title) + m[2], s, count=1)
    s = re.sub(r'(<meta property="og:description" content=").*?(")', lambda m: m[1] + html.escape(desc) + m[2], s, count=1)
    s = re.sub(r'(<meta property="og:url" content=").*?(")', lambda m: m[1] + url + m[2], s)
    bl = [{"@type": "ListItem", "position": i + 1, "name": n, **({"item": SITE + u} if u else {})} for i, (n, u) in enumerate(crumbs)]
    ld = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": bl}]
    if qa:
        ld.append({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": re.sub('<[^>]+>', '', a)}} for q, a in qa]})

    def swap(m):
        if '"BreadcrumbList"' not in m[0]: return m[0]
        return ''.join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in ld)
    s = re.sub(r'<script type="application/ld\+json">.*?</script>', swap, s, flags=re.S)
    nav = ''.join(f'<li><a href="{u}">{n}</a></li>' if u else f'<li aria-current="page">{n}</li>' for n, u in crumbs)
    cta = re.search(r'<section class="sec dark cta">.*?</section>', SRC, re.S).group(0).replace('Рассчитать похожий проект', 'Рассчитать бассейн для вашего участка')
    main = f'<main><nav class="crumbs wrap" aria-label="Навигация"><ol>{nav}</ol></nav>{body}{cta}</main>'
    s = re.sub(r'<main>.*?</main>', lambda m: main, s, count=1, flags=re.S)
    os.makedirs(path, exist_ok=True)
    open(f'{path}/index.html', 'w', encoding='utf-8').write(s)


def brief(h, qa):
    return ('<section class="sec geo-brief"><div class="wrap"><h2>' + h + '</h2><dl class="specs geo-qa">' +
            ''.join(f'<div><dt>{q}</dt><dd>{a}</dd></div>' for q, a in qa) + '</dl></div></section>')


note = f'<p class="muted">У {len(skipped)} {pl(len(skipped), "объекта", "объектов", "объектов")} на карте место не подписано, их в списках нет.</p>' if skipped else ''
order = [k for k, _ in DIRS] + ['drugie-regiony']
cards = ''.join(f'<li><b><a href="/{BASE}/{k}/">{NAMES[k][0].upper() + NAMES[k][1:]}</a></b><span>{len(groups[k])} {pl(len(groups[k]), "объект", "объекта", "объектов")}</span></li>' for k in order if groups[k])
pop = ', '.join(f'{model_link(m)} — {n}' for m, n in top.most_common(8))
qa = [('Сколько бассейнов установил FRANMER?', f'Больше 3000 с 2003 года. На карте проектов отмечены {TOTAL} {pl(TOTAL, "объект", "объекта", "объектов")} {Y} годов с местом, моделью и годом установки.'),
      ('Где FRANMER устанавливает бассейны?', f'В Москве и Московской области. Ещё {len(groups["drugie-regiony"])} {pl(len(groups["drugie-regiony"]), "объект", "объекта", "объектов")} на карте находятся в других регионах.'),
      ('Какие модели ставят чаще всего?', f'По карте проектов: {pop}.'),
      ('Кто устанавливает?', 'FRANMER делает бассейн под ключ: проект, доставка, монтаж и запуск. Телефон +7 (495) 187-48-04. <a href="/uslugi/pod-klyuch/">Как проходит установка</a>.')]
body = (f'<section class="sec"><div class="wrap"><h1>Где стоят бассейны FRANMER</h1><p class="lead-t">{TOTAL} {pl(TOTAL, "объект", "объекта", "объектов")} с карты проектов: посёлок или город, модель и год установки. Выберите сторону от Москвы и найдите бассейн рядом с вашим участком.</p></div></section>'
        f'<section class="sec gray"><div class="wrap"><h2>Объекты по направлениям</h2><ul class="objs">{cards}</ul>{note}</div></section>' + brief('Коротко о проектах FRANMER', qa))
page(BASE, f'Где стоят бассейны FRANMER: {TOTAL} {pl(TOTAL, "объект", "объекта", "объектов")} в Москве и области',
     f'{TOTAL} {pl(TOTAL, "установленный композитный бассейн", "установленных композитных бассейна", "установленных композитных бассейнов")} FRANMER: посёлок, модель и год. Москва, Подмосковье и другие регионы.',
     [('Главная', '/'), ('Проекты', '/proekty/'), ('Где стоят бассейны', None)], body, qa)
urls = [f'{SITE}/{BASE}/']
for k in order:
    g = groups[k]
    if not g: continue
    lst, np = listing(g)
    n = len(g); nm = NAMES[k]
    m3 = ', '.join(f'{esc(m)} ({c})' for m, c in collections.Counter(o['model'] for o in g).most_common(5))
    around = f' {np} {pl(np, "место", "места", "мест")} на карте.'
    others = ' '.join(f'<li><a href="/{BASE}/{x}/">{NAMES[x][0].upper() + NAMES[x][1:]}</a></li>' for x in order if x != k and groups[x])
    b = (f'<section class="sec"><div class="wrap"><h1>Бассейны FRANMER {nm}</h1><p class="lead-t">{n} {pl(n, "объект", "объекта", "объектов")} с карты проектов.{around} Чаще всего здесь выбирали: {m3}.</p></div></section>'
         f'<section class="sec gray"><div class="wrap"><h2>Список объектов</h2>{lst}</div></section>'
         f'<section class="sec"><div class="wrap"><h2>Другие направления</h2><ul class="chips">{others}</ul></div></section>')
    page(f'{BASE}/{k}', f'Бассейны FRANMER {nm}: {n} {pl(n, "объект", "объекта", "объектов")} — FRANMER'.replace(' — FRANMER', ''),
         f'{n} {pl(n, "композитный бассейн", "композитных бассейна", "композитных бассейнов")} FRANMER {nm}: посёлок, модель и год установки. Чаще выбирали: {m3}.',
         [('Главная', '/'), ('Проекты', '/proekty/'), ('Где стоят бассейны', f'/{BASE}/'), (nm[0].upper() + nm[1:], None)], b, None)
    urls.append(f'{SITE}/{BASE}/{k}/')
sm = open('sitemap.xml', encoding='utf-8').read()
import datetime
day = datetime.date.today().isoformat()
new = ''.join(f'<url><loc>{u}</loc><lastmod>{day}</lastmod></url>\n' for u in urls if f'<loc>{u}</loc>' not in sm)
open('sitemap.xml', 'w', encoding='utf-8').write(sm.replace('</urlset>', new + '</urlset>'))
if __name__ == '__main__':
    print('объектов', TOTAL, 'пропущено', len(skipped), sorted(set(skipped)))
    for k in order: print(k, len(groups[k]), os.path.getsize(f'{BASE}/{k}/index.html') if groups[k] else 0)
