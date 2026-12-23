"""Отдельный файл товаров для Яндекс Товаров: /yandex-tovary-pavilony.xml (павильоны).
Берётся со страниц /pavilony/<бассейн>/: цена в файле = цена в кнопке корзины на сайте.
Ссылка ?variant=код открывает страницу сразу на этом варианте (korzina/cart.js).
Живой yandex-tovary.xml (бассейны) этот скрипт не трогает."""
import re, json, glob, html, datetime, os, sys
OUT = 'yandex-tovary-pavilony.xml'
e = lambda s: html.escape(str(s), quote=True)
O = []
for f in sorted(glob.glob('pavilony/*/index.html')):
    h = open(f, encoding='utf-8').read()
    shown = {m.group(1): int(m.group(2)) for m in re.finditer(r'data-pv="([a-z0-9-]+)"[^>]*data-price="(\d+)"', h)}
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', h, re.S):
        j = json.loads(m.group(1))
        if j.get('@type') != 'Product': continue
        price = int(j['offers']['price'])
        if shown.get(j['sku']) != price or f'data-add-cart="{j["sku"]}"' not in h:
            sys.exit(f'Цена в разметке не равна цене на странице: {j["sku"]}')
        O.append(j)
if len(O) < 300: sys.exit(f'Подозрительно мало павильонов: {len(O)}, файл не меняю')
L = ['<shop>', '<name>FRANMER</name>', '<company>ООО «Франмэр-Пулс»</company>', '<url>https://franmerpools.ru/</url>',
     '<currencies><currency id="RUR" rate="1"/></currencies>', '<categories>', '<category id="3">Павильоны для бассейнов</category>', '</categories>', '<offers>']
for j in O:
    var = j['description'].strip().rstrip('.')           # «Профиль №1, сотовый поликарбонат 8 мм»
    name = f"{j['name']}, {var[0].lower() + var[1:]}"  # у каждого варианта своё название
    L += [f'<offer id="{e(j["sku"])}" available="true">', f'<name>{e(name)}</name>', '<vendor>FRANMER</vendor>', f'<url>{e(j["url"])}?variant={e(j["sku"])}</url>',
          f'<price>{j["offers"]["price"]}</price>', '<currencyId>RUR</currencyId>', '<categoryId>3</categoryId>', f'<picture>{e(j["image"])}</picture>',
          f'<description><![CDATA[Раздвижной павильон производства FRANMER. {j["description"]} Анодированный алюминиевый профиль, порошковая окраска, 6 точек опоры. Доставка и монтаж в цену не входят.]]></description>',
          '</offer>']
body = '\n'.join(L + ['</offers>', '</shop>', '</yml_catalog>']) + '\n'
old = open(OUT, encoding='utf-8').read() if os.path.exists(OUT) else ''
if old.split('\n', 2)[-1] == body: print('без изменений,', len(O)); sys.exit()
now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3))).strftime('%Y-%m-%dT%H:%M:%S+03:00')
open(OUT, 'w', encoding='utf-8').write(f'<?xml version="1.0" encoding="UTF-8"?>\n<yml_catalog date="{now}">\n' + body)
print('записано павильонов:', len(O))
