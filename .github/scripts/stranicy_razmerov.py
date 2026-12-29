"""Подборки по размеру чаши: /katalog/basseyny-6-na-3/ и другие. Люди так и ищут: «бассейн 6 на 3 цена».
Размеры и цены берутся со страниц моделей, число установленных — с карты проектов (data-n блока «Где установлены …» на странице модели).
Шапка, подвал и форма — со страницы katalog/kompaktnye/. Запуск из корня сайта: python3 .github/scripts/stranicy_razmerov.py"""
import glob, html, json, os, re

SITE = 'https://franmerpools.ru'
S = [  # адрес, «6 на 3», «6 × 3», длина от–до, ширина от–до
    ('basseyny-4-na-2-5', '4 на 2,5', '4 × 2,5', 3.9, 4.5, 2.4, 2.8),
    ('basseyny-5-na-3', '5 на 3', '5 × 3', 4.6, 5.5, 2.4, 3.1),
    ('basseyny-6-na-3', '6 на 3', '6 × 3', 5.6, 6.5, 2.7, 3.3),
    ('basseyny-7-na-3', '7 на 3', '7 × 3', 6.6, 7.6, 2.9, 3.6),
    ('basseyny-8-na-4', '8 на 4', '8 × 4', 7.8, 8.7, 3.5, 4.1),
    ('basseyny-10-na-4', '10 на 4', '10 × 4', 9.9, 10.95, 3.6, 4.1)]
SRC = open('katalog/kompaktnye/index.html', encoding='utf-8').read()
CARDS = {}
kat = open('katalog/index.html', encoding='utf-8').read()
for m in re.finditer(r'<a class="mcard" href="/katalog/([^/]+)/".*?</a>', kat, re.S): CARDS.setdefault(m[1], m[0])
num = lambda s: float(re.split('[–-]', s.replace(' м', '').replace('³', '').replace(',', '.').strip())[0])
nums = lambda s: [float(x) for x in re.findall(r'\d+(?:\.\d+)?', s.replace('м³', '').replace(',', '.'))]
ru = lambda x: f'{x:g}'.replace('.', ',')
rub = lambda n: f'{n:,}'.replace(',', ' ') + ' ₽'
esc = lambda s: html.escape(s, quote=False)


def pl(n, a, b, c):
    n = abs(n) % 100
    return c if 10 < n < 20 else a if n % 10 == 1 else b if 1 < n % 10 < 5 else c


M = []
for f in sorted(glob.glob('katalog/*/index.html')):
    h = open(f, encoding='utf-8').read()
    if 'class="minfo"' not in h: continue
    h1 = html.unescape(re.search(r'<h1>(.*?)</h1>', h)[1])
    if h1.startswith('Купель'): continue
    sp = dict(re.findall(r'<div><dt>(Длина|Ширина|Глубина|Объём)</dt><dd>(.*?)</dd></div>', h[h.index('class="minfo"'):].split('</dl>')[0]))
    p = re.search(r'class="price"><span>Цена чаши</span><b>([\d\s\u00a0\u202f]+)₽', h)
    k = re.search(r'<section class="sec gray" data-n="(\d+)">', h) or re.search(r'<h2>Установлен[оа]? (\d+) ', h)
    M.append(dict(sl=f.split('/')[1], n=re.sub(r'^Композитный бассейн ', '', h1), L=num(sp['Длина']), W=num(sp['Ширина']),
                  size=f"{sp['Длина'].replace(' м', '')} × {sp['Ширина']}", D=sp.get('Глубина', ''), V=sp.get('Объём', ''),
                  p=int(re.sub(r'\D', '', p[1])) if p else None, k=int(k[1]) if k else 0,
                  tag=re.search(r'<span class="tag">(.*?)</span>', h[h.index('class="minfo"'):])[1]))

LINKS = {}
for path, nm, nx, l0, l1, w0, w1 in S:
    X = sorted([m for m in M if l0 <= m['L'] <= l1 and w0 <= m['W'] <= w1], key=lambda m: (m['p'] is None, m['p'] or 0))
    P = [m for m in X if m['p']]
    lo, hi, n = P[0], P[-1], len(X)
    for m in X: LINKS[m['sl']] = (path, nm)
    vol = [v for m in X for v in nums(m['V']) if v > m['L'] * m['W'] * .4]     # отбрасываем явные опечатки объёма
    dep = [v for m in X for v in nums(m['D'])]
    inst = sum(m['k'] for m in X)
    pop = [m for m in sorted(X, key=lambda m: -m['k']) if m['k'] > 1][:3]
    title = f'Композитный бассейн {nm} метра — цена 2026, {n} {pl(n, "модель", "модели", "моделей")} | FRANMER'
    desc = f'Композитные бассейны {nm} метра: {n} {pl(n, "модель", "модели", "моделей")} с точными размерами и глубиной. Чаша от {rub(lo["p"])}. Установка в Москве и области за 8–14 дней.'
    H1 = f'Композитные бассейны {nm} метра'
    url = f'{SITE}/katalog/{path}/'
    lead = (f'Чаши размером около {nx} м. Глубина от {ru(min(dep))} до {ru(max(dep))} м, объём от {ru(min(vol))} до {ru(max(vol))} м³. '
            'Цена чаши полная, доставку и монтаж считаем отдельно.')
    qa = [(f'Сколько стоит композитный бассейн {nm} метра?',
           f'Чаша стоит от {rub(lo["p"])} (<a href="/katalog/{lo["sl"]}/">{esc(lo["n"])}</a>, {lo["size"]}, марка {lo["tag"]}) до {rub(hi["p"])} '
           f'(<a href="/katalog/{hi["sl"]}/">{esc(hi["n"])}</a>, {hi["size"]}, марка {hi["tag"]}). Доставка и монтаж зависят от модели и участка, сумму <a href="/uslugi/pod-klyuch/">под ключ</a> даём в смете.'),
          (f'Какие модели подходят под размер {nm} метра?',
           'Точные размеры: ' + ', '.join(f'<a href="/katalog/{m["sl"]}/">{esc(m["n"])}</a> — {m["size"]}' for m in X) + '.')]
    if inst and pop:
        qa.append((f'Какие бассейны такого размера ставят чаще?',
                   f'По <a href="/proekty/karta-obektov/">карте проектов FRANMER</a>: ' + ', '.join(f'{esc(m["n"])} — {m["k"]}' for m in pop) + f'. Всего таких бассейнов на карте {inst}.'))
    qa += [('Сколько времени занимает установка?', 'Установка под ключ занимает 8–14 дней, доставка чаши — 5–14 дней.'),
           ('Какая гарантия на чашу?', 'На корпус чаши: 35 лет у бассейнов марки FRANMER®, 25 лет у бассейнов марки MARSHALL®.')]
    s = SRC
    s = re.sub(r'<title>.*?</title>', lambda _: f'<title>{esc(title)}</title>', s, count=1)
    for pat, v in ((r'(<meta name="description" content=").*?(")', desc), (r'(<link rel="canonical" href=").*?(")', url), (r'(<meta property="og:title" content=").*?(")', title),
                   (r'(<meta property="og:description" content=").*?(")', desc), (r'(<meta property="og:url" content=").*?(")', url)):
        s, c = re.subn(pat, lambda t: t[1] + html.escape(v) + t[2], s, count=1); assert c, pat
    crumb = f'Бассейны {nm} метра'
    ld = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
              {"@type": "ListItem", "position": 1, "name": "Главная", "item": SITE + "/"}, {"@type": "ListItem", "position": 2, "name": "Каталог", "item": SITE + "/katalog/"},
              {"@type": "ListItem", "position": 3, "name": crumb}]},
          {"@context": "https://schema.org", "@type": "ItemList", "name": H1, "numberOfItems": n, "itemListElement": [
              {"@type": "ListItem", "position": i + 1, "url": f'{SITE}/katalog/{m["sl"]}/', "name": m['n']} for i, m in enumerate(X)]},
          {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
              {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": html.unescape(re.sub('<[^>]+>', '', a))}} for q, a in qa]}]

    def swap(t):
        j = json.loads(t[1])
        if j.get('@type') == 'BreadcrumbList': x = [ld[0]]
        elif j.get('@type') == 'ItemList': x = ld[1:]
        else: return t[0]
        return ''.join(f'<script type="application/ld+json">{json.dumps(y, ensure_ascii=False)}</script>' for y in x)
    s = re.sub(r'<script type="application/ld\+json">(.*?)</script>', swap, s, flags=re.S)
    cta = re.search(r'<section class="sec dark cta">.*?</section>', SRC, re.S)[0]
    others = ', '.join(f'<a href="/katalog/{a}/">{b} м</a>' for a, b, *_ in S if a != path)
    main = (f'<main><nav class="crumbs wrap" aria-label="Навигация"><ol><li><a href="/">Главная</a></li><li><a href="/katalog/">Каталог</a></li><li aria-current="page">{crumb}</li></ol></nav>'
            f'<section class="sec"><div class="wrap"><h1>{H1}</h1><p class="lead-t">{lead}</p><p class="facts">Моделей в подборке: <b>{n}</b>. Цена чаши от <b>{rub(lo["p"])}</b> до <b>{rub(hi["p"])}</b>.</p>'
            f'<div class="grid">{"".join(CARDS[m["sl"]] for m in X).replace(' loading="lazy"', "", 1)}</div></div></section>'
            f'<section class="sec geo-brief"><div class="wrap"><h2>Бассейн {nm} метра: коротко</h2><dl class="specs geo-qa">' + ''.join(f'<div><dt>{q}</dt><dd>{a}</dd></div>' for q, a in qa)
            + f'</dl><p>Другие размеры: {others}. <a href="/katalog/">Весь каталог</a></p></div></section>' + cta + '</main>')
    s = re.sub(r'<main>.*?</main>', lambda _: main, s, count=1, flags=re.S)
    os.makedirs(f'katalog/{path}', exist_ok=True)
    open(f'katalog/{path}/index.html', 'w', encoding='utf-8').write(s)
    print(path, n, rub(lo['p']), rub(hi['p']), f'{min(vol)}–{max(vol)}', f'{min(dep)}–{max(dep)}', len(title), len(desc), [m['n'] for m in X])

# ссылки на подборки: каталог, разделы и страницы моделей
row = '<!--razmery:start--><p class="facts">По размеру: ' + ', '.join(f'<a href="/katalog/{a}/">{b} м</a>' for a, b, *_ in S) + '</p><!--razmery:end-->'
for f, anchor in (('katalog/index.html', '<div class="filters"'), ('katalog/dlya-dachi/index.html', '<div class="grid">'), ('katalog/kompaktnye/index.html', '<div class="grid">')):
    h = open(f, encoding='utf-8').read()
    h = re.sub(r'<!--razmery:start-->.*?<!--razmery:end-->', '', h, flags=re.S)
    assert anchor in h, f
    open(f, 'w', encoding='utf-8').write(h.replace(anchor, row + anchor, 1))
k = 0
for sl, (path, nm) in LINKS.items():
    f = f'katalog/{sl}/index.html'; h = old = open(f, encoding='utf-8').read()
    h = re.sub(r' Рядом по размеру: <a href="/katalog/basseyny-[^"]*">[^<]*</a>\.', '', h)
    h = re.sub(r'(<dt>Какие размеры у [^<]*</dt><dd>[^<]*)(</dd>)', lambda t: t[1] + f' Рядом по размеру: <a href="/katalog/{path}/">бассейны {nm} метра</a>.' + t[2], h, count=1)
    if h != old: open(f, 'w', encoding='utf-8').write(h); k += 1
print('ссылок со страниц моделей:', k)
