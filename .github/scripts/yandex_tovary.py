"""Файл товаров для Яндекс Товаров: /yandex-tovary.xml.
Всё берётся со страниц моделей (katalog/*/index.html), поэтому цена в файле = цена на сайте.
Модели без цены (Монако, Ронда, Довиль Атолл, Биориц Атолл) не попадают."""
import re, json, glob, html, datetime, sys, os
OUT = 'yandex-tovary.xml'
e = lambda s: html.escape(str(s), quote=True)
P, bad = [], []
for f in sorted(glob.glob('katalog/*/index.html')):
    h = open(f, encoding='utf-8').read()
    p = None
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', h, re.S):
        j = json.loads(m.group(1))
        if j.get('@type') == 'Product': p = j
    shown = re.search(r'class="price"><span>Цена чаши(?: с оборудованием)?</span><b>([\d\s\u00a0\u202f]+)₽', h)
    if not p or not shown: continue
    price = int(re.sub(r'\D', '', shown.group(1)))
    if int((p.get('offers') or {}).get('price') or 0) != price or 'data-add-cart' not in h:
        bad.append(p['sku']); continue
    P.append((p, price, html.unescape(re.search(r'<h1>(.*?)</h1>', h).group(1))))
if bad: print('ПРОПУЩЕНЫ (цена в разметке не равна цене на странице или нет кнопки корзины):', bad)
if len(P) < 90: sys.exit(f'Подозрительно мало моделей: {len(P)}, файл не меняю')
cats = {'Композитные бассейны': 1, 'Композитные купели': 2}
L = ['<shop>', '<name>FRANMER</name>', '<company>ООО «Франмэр-Пулс»</company>', '<url>https://franmerpools.ru/</url>',
     '<currencies><currency id="RUR" rate="1"/></currencies>', '<categories>']
L += [f'<category id="{i}">{c}</category>' for c, i in cats.items()] + ['</categories>', '<offers>']
for p, price, h1 in P:
    pr = {a['name']: a['value'] for a in p.get('additionalProperty', [])}
    brand = p['brand']['name']; kup = h1.startswith('Купель')
    size = ' × '.join(pr[k].replace(' м', '') for k in ('Длина', 'Ширина') if k in pr)
    name = f"{'Композитная купель' if kup else 'Композитный бассейн'} {brand} {p['name']}" + (f', {size} м' if size else '')
    d = re.sub(r'\s*Цена чаши[^—.]*—[^.]*\.', '', p.get('description', '')).replace('ß', '').replace('композитный купель', 'композитная купель').strip()
    d += ' Чаша из композита. ' + ', '.join(f'{k.lower()} {v}' for k, v in pr.items()).capitalize() + ('. Комплект оборудования «Стандарт» входит в цену: насос, песочный фильтр, подсветка, автоматика. Доставка и монтаж считаются отдельно.' if brand == 'FAROL' else '. Монтаж и оборудование в цену не входят.')
    L += [f'<offer id="{e(p["sku"])}" available="true">', f'<name>{e(name)}</name>', f'<vendor>{e(brand)}</vendor>', f'<url>{e(p["url"])}</url>',
          f'<price>{price}</price>', '<currencyId>RUR</currencyId>', f'<categoryId>{2 if kup else 1}</categoryId>']
    im = p['image'] if isinstance(p['image'], list) else [p['image']]
    L += [f'<picture>{e(i)}</picture>' for i in im[:10]]
    L += [f'<description><![CDATA[{d}]]></description>'] + [f'<param name="{e(k)}">{e(v)}</param>' for k, v in pr.items()] + ['</offer>']
body = '\n'.join(L + ['</offers>', '</shop>', '</yml_catalog>']) + '\n'
old = open(OUT, encoding='utf-8').read() if os.path.exists(OUT) else ''
if old.split('\n', 2)[-1] == body: print('без изменений,', len(P)); sys.exit()
now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3))).strftime('%Y-%m-%dT%H:%M:%S+03:00')
open(OUT, 'w', encoding='utf-8').write(f'<?xml version="1.0" encoding="UTF-8"?>\n<yml_catalog date="{now}">\n' + body)
print('записано моделей:', len(P))
