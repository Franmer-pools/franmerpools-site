"""Раздел /farol/: пять бассейнов FAROL с тремя комплектами. Слова Артёма 29.12.2026: «отдельный вид бассейнов, который нужно отдельно продавать».
Запуск из корня сайта: python3 .github/scripts/farol_razdel.py. Можно запускать повторно: страница собирается заново, ссылки второй раз не добавляются.
Порядок после правки цен: farol_komplekt.py, otvety_o_dengah.py, этот.
Цена «Стандарт» берётся со страницы модели. «Расширенный» и «Люкс»: 1С, вид цены FAROL, документ «Установка цен» НФ-00000439 от 15.06.2026, сверено 29.12.2026.
Состав комплектов: 1С, таблица «СоставКомплектаФарол», у всех пяти моделей одинаковый.
Цена под ключ и что в неё входит берутся из otvety_o_dengah.py. Гарантия 2 года: слова Артёма 23.12.2026.
Сроков у FAROL не писать нигде: «Ничего не пиши про сроки», Артём 29.12.2026. Ни доставки, ни монтажа, ни «в наличии», ни «под заказ».
Не писать: наличие на складе, «за 7 дней», цену как у каркасного, НДС, ссылки на другие сайты."""
import ast, glob, html, json, re

NB = '\u00a0'
rub = lambda n: f'{n:,}'.replace(',', NB) + NB + '₽'
SITE = 'https://franmerpools.ru'
M = [  # адрес, имя, Д, Ш, Г, фото, «Расширенный», «Люкс», о модели
    ('deyton', 'Дейтон', '3', '2', '1,35', 2, 835300, 1169000, 'Самый компактный из пяти. Встроенные ступени, остальная чаша свободна для отдыха в воде.'),
    ('dominika', 'Доминика', '4', '2,5', '1,4', 4, 975250, 1365750, 'Простая прямоугольная форма без лишних деталей, ступени с одной стороны.'),
    ('kapri', 'Капри', '5', '2,7', '1,43', 4, 1057900, 1346600, 'Спуск с двух сторон, места для отдыха и свободная зона для плавания.'),
    ('avrora', 'Аврора', '6', '3', '1,45', 3, 1140000, 1438100, 'Удобный спуск и подводные сиденья. Хватает места и плавать, и сидеть всей семьёй.'),
    ('verona', 'Верона', '7', '3', '1,45', 2, 1323000, 1700750, 'Самая длинная в серии. Встроенные ступени и подводные сиденья.'),
]
STD = {}
for s, name, L, W, D, *_ in M:
    h = open(f'katalog/{s}/index.html', encoding='utf-8').read()
    STD[s] = int(re.sub(r'\D', '', re.search(r'class="price"><span>Цена чаши с оборудованием</span><b>([^<]+)</b>', h)[1]))
    dims = dict(re.findall(r'<dt>(Длина|Ширина|Глубина)</dt><dd>([\d,]+) м</dd>', re.search(r'<div class="minfo">.*?</dl>', h, re.S)[0]))
    f = lambda x: float(x.replace(',', '.'))
    assert (f(dims['Длина']), f(dims['Ширина']), f(dims['Глубина'])) == (f(L), f(W), f(D)), (s, dims)
src = open('.github/scripts/otvety_o_dengah.py', encoding='utf-8').read()
C = {n.targets[0].id: ast.literal_eval(n.value) for n in ast.parse(src).body
     if isinstance(n, ast.Assign) and getattr(n.targets[0], 'id', '') in ('PK', 'PK_VHOD', 'PK_NET', 'PROEKT')}
PK = rub(C['PK'])
lo = min(STD.values())
P = {s: (STD[s], r, l) for s, n, L, W, D, ph, r, l, t in M}
low = [min(p[i] for p in P.values()) for i in range(3)]
cat = open('katalog/index.html', encoding='utf-8').read()
cnt = {b: len(re.findall(rf'class="mcard"[^>]*data-k="pool" data-b="{b}"', cat)) for b in ('FRANMER', 'MARSHALL', 'FAROL')}
assert cnt['FAROL'] == 5, cnt

SETS = [
    ('Стандарт', 'Чистая вода и свет', None, [
        'Насос 8,5–10,8 м³/ч и песочный фильтр 500 мм',
        'Скиммер собирает мусор с поверхности, форсунки возвращают чистую воду',
        'Светодиодный прожектор 35 Вт, белый свет',
        'Таймер включает фильтр по расписанию, УЗО защищает от удара током',
        'Трубы, краны, кабель и клей для подключения'],
     'Насос фильтрации 8,5–10,8 м³/ч; фильтр песочный 500 мм с шестипозиционным вентилем; кварцевый песок; скиммер; форсунки; светодиодный прожектор 35 Вт; блок питания 12 В; распределительная коробка IP65; автоматические выключатели; УЗО; суточный таймер; электрический щит; обратный клапан; шаровые краны; муфты, углы и тройник; жёсткие трубы 50 мм; труба для кабеля; кабель; клипсы; клей; очиститель; герметик; паспорт и инструкция'),
    ('Расширенный', 'Ещё и тёплая вода', 'Всё из «Стандарта» и ещё:', [
        'Подогрев: электронагреватель 9 кВт или теплообменник 30 кВт, цена одинаковая',
        'Станция сама следит за pH и дезинфекцией воды'],
     'Станция дозирования pH и Rx; электронагреватель 9 кВт или теплообменник 30 кВт; соленоидный клапан; силовые реле; УЗО и автомат на 25 А; третья форсунка; щит на 24 модуля; дополнительные трубы, краны, углы и кабель'),
    ('Люкс', 'Ещё и противоток', 'Всё из «Расширенного» и ещё:', [
        'Противоток 75 м³/ч: можно плавать на месте и делать гидромассаж',
        'Отдельный насос противотока 3 кВт',
        'Панель противотока из нержавеющей стали с кнопкой'],
     'Лицевая часть противотока 75 м³/ч из стали AISI 304; насос 75 м³/ч, 3 кВт; пускатель пьезокнопки; второй автомат на 25 А; дополнительный щит на 12 модулей; трубы, краны и углы 75 мм'),
]
size = lambda m: f'{m[2]} × {m[3]} м'
prices_std = ', '.join(f'{m[1]} {size(m)} — {rub(STD[m[0]])}' for m in M)
VH = ', '.join(x[0].lower() + x[1:] if not x.startswith('чаша') else x for x in C['PK_VHOD'])
QA = [
    ('Сколько стоит бассейн FAROL с оборудованием?',
     f'От {rub(lo)}. С комплектом «Стандарт»: {prices_std}. Комплект «Расширенный» стоит от {rub(low[1])}, «Люкс» — от {rub(low[2])}. Доставку и монтаж считаем отдельно.', None),
    ('Что уже входит в цену?',
     'Чаша и всё, чтобы вода была чистой, а бассейн светился вечером: насос, песочный фильтр, скиммер, форсунки, прожектор, таймер, электрический щит, трубы и расходники. В «Расширенном» добавляются подогрев и автоматическая дезинфекция, в «Люксе» ещё и противоток.', None),
    ('Сколько стоит бассейн FAROL под ключ?',
     f'Аврора 6 × 3 м под ключ стоит от {PK}. В цену входят: {VH}. Отдельно считаем: {", ".join(C["PK_NET"])}. Цена для Москвы и области, на ровном участке с подъездом для техники. Другие модели считаем в смете.',
     ('под ключ стоит', '<a href="/uslugi/pod-klyuch/">под ключ</a> стоит')),
    ('Какая гарантия на бассейны FAROL?', 'На чашу FAROL гарантия 2 года.', None),
    ('Чем FAROL отличается от MARSHALL и FRANMER?',
     f'FAROL — это пять моделей, которые продаются сразу с подобранным оборудованием. MARSHALL и FRANMER — это выбор из {cnt["MARSHALL"] + cnt["FRANMER"]} моделей, оборудование к ним подбираем и считаем отдельно. Гарантия на чашу тоже разная: 2 года у FAROL, 25 лет у MARSHALL, 35 лет у FRANMER.',
     (f'из {cnt["MARSHALL"] + cnt["FRANMER"]} моделей', f'из <a href="/katalog/">{cnt["MARSHALL"] + cnt["FRANMER"]} моделей</a>')),
    ('Какие цвета чаши есть?', 'Белый, голубой и тиффани. Образцы можно посмотреть в офисе или попросить привезти на участок.', None),
    ('Какое нужно электричество?', 'Насос противотока в комплекте «Люкс» трёхфазный, для него нужен ввод 380 В. Для «Расширенного» с электронагревателем 9 кВт заранее проверьте, хватает ли выделенной мощности. Поможем посчитать до заказа.', None),
    ('Из чего сделана чаша?', 'Из стеклопластика, цельной формой, без швов. Внутри гладкий гелькоут, под ним защитные слои на винилэфирной смоле, дальше силовые слои стекловолокна и наружное защитное покрытие.', None),
    ('Можно ли поставить FAROL, если рядом грунтовые воды?', 'Да, композитные чаши ставят и на таких участках. Сначала инженер осматривает участок: от этого зависят дренаж и цена.', None),
]


def qa(items):
    o = ''
    for q, a, r in items:
        v = html.escape(a, quote=False)
        if r:
            assert r[0] in v, q
            v = v.replace(r[0], r[1], 1)
        o += f'<details class="qa"><summary>{q}</summary><p>{v}</p></details>'
    return o


T = f'Бассейны FAROL с оборудованием: цены от {rub(lo)} | FRANMER'
DESC = f'Композитные бассейны FAROL длиной от 3 до 7 метров. Насос, фильтр, подсветка и автоматика уже в цене, от {rub(lo)}. Пять моделей, три комплекта.'
ld = lambda o: '<script type="application/ld+json">' + json.dumps(o, ensure_ascii=False).replace(NB, ' ') + '</script>'
U = SITE + '/farol/'
crumbs = {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
    {'@type': 'ListItem', 'position': 1, 'name': 'Главная', 'item': SITE + '/'},
    {'@type': 'ListItem', 'position': 2, 'name': 'Каталог', 'item': SITE + '/katalog/'},
    {'@type': 'ListItem', 'position': 3, 'name': 'Бассейны FAROL', 'item': U}]}
faq = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
    {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a, _ in QA]}
items = {'@context': 'https://schema.org', '@type': 'ItemList', 'name': 'Бассейны FAROL', 'numberOfItems': 5, 'itemListElement': [
    {'@type': 'ListItem', 'position': i + 1, 'name': f'Композитный бассейн FAROL {m[1]}, {size(m)}', 'url': f'{SITE}/katalog/{m[0]}/'} for i, m in enumerate(M)]}

base = open('katalog/avrora/index.html', encoding='utf-8').read()
metrika = re.search(r'<!-- Yandex\.Metrika counter -->.*?<!-- /Yandex\.Metrika counter -->', base, re.S)[0]
org = re.search(r'<script type="application/ld\+json">\{"@context": "https://schema\.org", "@type": "HomeAndConstructionBusiness".*?</script>', base, re.S)[0]
body0 = base.index('<body>')
header = re.search(r'<header class="top">.*?</header>', base, re.S)[0].replace(' aria-current=page', '')
tail = base[base.index('<footer class="foot">'):]
styles = re.findall(r'<link rel="(?:preload|stylesheet|icon)"[^>]*>', base[:body0])

CSS = """.fr h1{font-size:clamp(30px,2.8vw,46px);margin:12px 0 14px;text-wrap:balance}.fr .lead-t{max-width:900px;text-wrap:balance}.fr h2{font-size:clamp(26px,2.5vw,42px);margin-bottom:14px}.fr h3{font-size:clamp(20px,1.5vw,26px);margin:0}
.fr .sec{padding:clamp(40px,4vw,72px) 0}.fr .sec>.wrap>h2:first-child{margin-bottom:12px}.fr .lead-t{margin-bottom:28px;font-size:clamp(16px,1.1vw,20px)}
.fr .fr-hero{padding-top:20px}.fr-top{display:grid;grid-template-columns:1.35fr 1fr;gap:28px;align-items:stretch}
.fr-pic{position:relative;border-radius:28px;overflow:hidden;min-height:300px}.fr-pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.fr-txt{padding:4px 0}.fr-txt .answer{margin:0 0 18px;max-width:640px}.fr-from{margin:0 0 18px}.fr-from b{font-size:clamp(30px,2.6vw,42px);font-weight:800;line-height:1.1;white-space:nowrap}.fr-from span{display:block;color:var(--mut);font-size:15px;margin-top:4px}
.fr-chips{list-style:none;padding:0;margin:0 0 22px;display:flex;flex-wrap:wrap;gap:8px}.fr-chips li{background:var(--gray);border-radius:100px;padding:8px 14px;font-weight:600;font-size:14px}
.fr .btn{min-height:54px;padding:12px 26px;font-size:16px;border:0}
.fr-form{background:var(--gray);border-radius:28px;padding:26px;align-self:start}.fr-form h2{font-size:clamp(21px,1.6vw,27px);margin:0 0 6px}.fr-form p{margin:0 0 16px;color:var(--mut);font-size:15px}
.fr .lead input,.fr .lead select{font:inherit;font-size:16px;width:100%;min-width:0;padding:13px 18px;border:0;border-radius:100px;background:#fff;color:var(--dark);box-shadow:0 0 10px rgba(0,0,0,.04)}.fr .lead select{appearance:none;-webkit-appearance:none;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%23334cdb' stroke-width='2'%3E%3Cpath d='M1 1l5 5 5-5'/%3E%3C/svg%3E") right 18px center no-repeat}.fr .lead .chk input{width:auto;padding:0;box-shadow:none}.fr .cta .lead input{background:var(--gray);box-shadow:none}
.fr-cards{display:grid;grid-template-columns:repeat(6,1fr);gap:20px}.fr-card{grid-column:span 2;background:#fff;border-radius:26px;overflow:hidden;box-shadow:0 0 14px rgba(0,0,0,.045);display:flex;flex-direction:column;scroll-margin-top:20px}.fr-card:nth-child(n+4){grid-column:span 3}
.fr-card>a img{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover}.fr-b{padding:20px 22px 22px;display:flex;flex-direction:column;flex:1}.fr-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px}.fr-h b{font-weight:800;font-size:18px;white-space:nowrap}
.fr-b>p{margin:8px 0 14px;color:#444;font-size:15px}.fr-pr{list-style:none;padding:0;margin:auto 0 16px}.fr-pr li{display:flex;justify-content:space-between;gap:12px;padding:8px 0;font-size:16px}.fr-pr li+li{box-shadow:0 -1px 0 #f0f0f0}.fr-pr b{font-weight:800;white-space:nowrap}.fr-pr span{color:#555}
.fr-btns{display:grid;gap:8px}.fr .fr-btns .btn{width:100%;margin:0;min-height:50px}.fr-more{display:block;text-align:center;font-weight:600;padding-top:12px;font-size:15px;text-decoration:none}
.fr-sets{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;align-items:start}.fr .ph{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;background:#eef1f6}.fr-set{background:#fff;border-radius:26px;overflow:hidden;box-shadow:0 0 14px rgba(0,0,0,.05)}.fr-si{padding:20px 24px 24px}.fr-set .s{color:var(--mut);margin:4px 0 12px}.fr-set .p{font-weight:800;font-size:22px;margin:0 0 14px}.fr-set .i{font-weight:600;margin:0 0 6px}
.fr-ul{list-style:none;padding:0;margin:0}.fr-ul li{position:relative;padding:5px 0 5px 26px;line-height:1.4}.fr-ul li:before{content:"✓";position:absolute;left:0;color:var(--acc);font-weight:700}.fr-ul.no li:before{content:"–";color:var(--mut)}
.fr-set details{margin-top:14px;font-size:14px;color:#555}.fr-set summary{cursor:pointer;font-weight:600;color:var(--acc)}.fr-set details p{margin:8px 0 0}
.fr-note{margin:20px 0 0;color:#444}.fr-pk{display:grid;grid-template-columns:3fr 2fr;gap:20px;margin:20px 0}.fr-pk>div{background:var(--gray);border-radius:26px;overflow:hidden;padding-bottom:20px}.fr-pk .ph{aspect-ratio:auto;height:260px;object-position:50% 92%}.fr-pk h3{margin:20px 24px 10px}.fr-pk .fr-ul{padding:0 24px}
.fr-pk2{margin:0;font-size:clamp(20px,1.7vw,28px)}.fr-pk2 b{font-weight:800;white-space:nowrap}
.fr-st{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}.fr-st>div{background:#fff;border-radius:26px;overflow:hidden;box-shadow:0 0 14px rgba(0,0,0,.05)}.fr-st>div>div{padding:16px 20px 20px}.fr-st span{color:var(--acc);font-weight:700;font-size:14px}.fr-st h3{margin:6px 0 8px;font-size:19px}.fr-st p{margin:0;color:#444;font-size:15px}
.fr .qa{box-shadow:none;background:var(--gray)}
@media(max-width:960px){.fr-top{grid-template-columns:1fr;gap:20px}.fr-card,.fr-card:nth-child(n+4){grid-column:span 3}.fr-sets{grid-template-columns:1fr}.fr-st{grid-template-columns:1fr 1fr}}
@media(max-width:640px){.fr-cards{display:block}.fr-card{margin-bottom:16px}.fr-pk,.fr-st{grid-template-columns:1fr;gap:12px}.fr .fr-hero{padding-top:12px;padding-bottom:28px}.fr h1{margin-top:8px}.fr-txt .btn{width:100%}.fr-pic{min-height:0;aspect-ratio:16/10;border-radius:22px}.fr-form{padding:20px}.fr-si{padding:16px 20px 20px}.fr-set .ph{aspect-ratio:2/1}.fr-pk .ph{height:170px}.fr-pk h3{margin:16px 20px 8px}.fr-pk .fr-ul{padding:0 20px}.fr-st>div{display:grid;grid-template-columns:116px 1fr;align-items:center}.fr-st .ph{height:100%;min-height:120px;aspect-ratio:auto}.fr-st>div>div{padding:14px 16px}.fr-chips li{font-size:13px;padding:7px 12px}}
.fr #pod-klyuch{padding-top:0}.fr-pk2,.fr-pk2+.fr-note{text-align:center}
@media(max-width:960px){.fr-left{display:grid;gap:18px}}
@media(min-width:961px){.fr-left{position:relative;border-radius:28px;overflow:hidden;min-height:470px;display:flex;align-items:flex-end;background:#1c1c1c}.fr-pic{position:absolute;inset:0;border-radius:0}.fr-pic:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(12,16,24,.78) 0,rgba(12,16,24,.55) 45%,rgba(12,16,24,.08) 85%),linear-gradient(0deg,rgba(12,16,24,.45),rgba(12,16,24,0) 60%)}.fr-txt{position:relative;z-index:1;padding:34px 36px;color:#fff;max-width:660px}.fr-txt .answer{color:#fff}.fr-from span{color:#e3e6ec}.fr-chips li{background:rgba(255,255,255,.92);color:#1c1c1c}.fr-form{align-self:stretch}}"""

chk = '<label class="chk"><input type="checkbox" required checked> Я принимаю <a href="/soglasie/">условия обработки персональных данных</a></label>'
opts = ''.join(f'<option>{m[1]}, {size(m)}</option>' for m in M)
card = lambda m: f'''<article class="fr-card" id="{m[0]}"><a href="/katalog/{m[0]}/"><img src="/img/farol/{m[0]}.webp" alt="Композитный бассейн FAROL {m[1]}, {size(m)}" width="960" height="540" loading="lazy"></a><div class="fr-b"><div class="fr-h"><h3>{m[1]}</h3><b>{size(m)}</b></div><p>{m[8]} Глубина {m[4]} м.</p><ul class="fr-pr">{"".join(f'<li><span>{SETS[i][0]}</span><b>{rub(P[m[0]][i])}</b></li>' for i in range(3))}</ul><div class="fr-btns"><button class="btn" data-open-lead data-model="FAROL {m[1]}">Рассчитать с монтажом</button><button class="btn btn-cart" data-add-cart="{m[0]}">Добавить в корзину</button></div><a class="fr-more" href="/katalog/{m[0]}/">Все фото и размеры: {m[1]}</a></div></article>'''
def foto(n, alt, sizes):
    """Снимок в плашку из общего набора img/pl/, его режет plashki_foto.py. Артём 29.12.2026: «Подобные плашки нужно заполнять какими-то картинками релевантными»."""
    return f'<img class="ph" src="/img/pl/{n}-400.webp" srcset="/img/pl/{n}-400.webp 400w, /img/pl/{n}-720.webp 720w" sizes="{sizes}" width="720" height="480" alt="{alt}" loading="lazy">'


SFOTO = (('filtr', 'Насос и песочный фильтр бассейна'), ('avtomatika', 'Станция автоматической дезинфекции воды'), ('plovec', 'Пловец в бассейне'))
sett = lambda i: f'''<div class="fr-set">{foto(*SFOTO[i], "(max-width:960px) 92vw, 440px")}<div class="fr-si"><h3>{SETS[i][0]}</h3><p class="s">{SETS[i][1]}</p><p class="p">от {rub(low[i])}</p>{f'<p class="i">{SETS[i][2]}</p>' if SETS[i][2] else ''}<ul class="fr-ul">{"".join(f"<li>{x}</li>" for x in SETS[i][3])}</ul><details><summary>Полный список</summary><p>{SETS[i][4]}.</p></details></div></div>'''
up = lambda x: x[0].upper() + x[1:]
ul = lambda L, c='': f'<ul class="fr-ul{c}">' + ''.join(f'<li>{up(x)}</li>' for x in L) + '</ul>'

main = f'''<main class="fr"><nav class="crumbs wrap" aria-label="Навигация"><ol><li><a href="/">Главная</a></li><li><a href="/katalog/">Каталог</a></li><li aria-current="page">Бассейны FAROL</li></ol></nav>
<section class="sec fr-hero"><div class="wrap fr-top"><div class="fr-left"><div class="fr-txt"><span class="tag">FAROL</span><h1>Композитные бассейны FAROL с оборудованием</h1><p class="answer">Чаша, насос, фильтр, подсветка и автоматика продаются одним комплектом. Пять моделей длиной от 3 до 7 метров.</p><p class="fr-from"><b>от {rub(lo)}</b><span>бассейн 3 × 2 м вместе с оборудованием</span></p><ul class="fr-chips"><li>Фильтр и свет уже в цене</li><li>Три комплекта на выбор</li><li>Монтаж под ключ</li></ul><a class="btn" href="#modeli">Модели и цены</a></div><div class="fr-pic"><img src="/img/farol/hero.webp" alt="Композитный бассейн FAROL Аврора, 6 × 3 м, у загородного дома" width="1280" height="720" fetchpriority="high"></div></div>
<div class="fr-form"><h2>Посчитаем бассейн для вашего участка</h2><p>Перезвоним и назовём цену с доставкой и монтажом.</p><form class="lead" data-lead data-model="FAROL"><select name="Какой бассейн" aria-label="Какой бассейн"><option>Помогите выбрать модель</option>{opts}</select><input name="Имя" placeholder="Имя" autocomplete="name"><input name="Телефон" type="tel" required placeholder="+7 (___) ___-__-__" autocomplete="tel">{chk}<button class="btn">Получить расчёт</button></form></div></div></section>
<section class="sec gray" id="modeli"><div class="wrap"><h2>Пять моделей и цены</h2><p class="lead-t">Это полная цена чаши вместе с оборудованием. Доставку и монтаж считаем отдельно.</p><div class="fr-cards">{"".join(card(m) for m in M)}</div><p class="fr-note">В корзину добавляется бассейн с комплектом «Стандарт». Для «Расширенного» и «Люкса» нажмите «Рассчитать с монтажом».</p></div></section>
<section class="sec" id="komplekty"><div class="wrap"><h2>Что входит в комплект</h2><p class="lead-t">Комплекты одинаковые для всех пяти моделей. Каждый следующий включает предыдущий.</p><div class="fr-sets">{"".join(sett(i) for i in range(3))}</div></div></section>
<section class="sec" id="pod-klyuch"><div class="wrap"><h2>Сколько стоит FAROL под ключ</h2><p class="fr-pk2">Аврора 6 × 3 м под ключ <b>от {PK}</b></p><p class="fr-note">Это готовый бассейн с комплектом «Стандарт» и работами. Цена для Москвы и области, на ровном участке с подъездом для техники.</p><div class="fr-pk"><div>{foto("k-farol", "Бассейн FAROL Аврора 6 на 3 метра", "(max-width:640px) 92vw, 780px")}<h3>Входит в цену</h3>{ul(C["PK_VHOD"])}</div><div>{foto("terrasa-pavilon", "Бассейн с террасой и павильоном", "(max-width:640px) 92vw, 520px")}<h3>Считаем отдельно</h3>{ul(C["PK_NET"], " no")}</div></div><p>Другую модель или сложный участок считаем в смете до начала работ. Подробнее: <a href="/uslugi/pod-klyuch/">строительство бассейнов под ключ</a>.</p></div></section>
<section class="sec gray"><div class="wrap"><h2>Как всё проходит</h2><p class="lead-t">От звонка до воды в бассейне четыре шага.</p><div class="fr-st"><div>{foto("soglasovanie", "Специалист показывает варианты бассейна", "(max-width:640px) 116px, 380px")}<div><span>Шаг 1</span><h3>Выбираем</h3><p>Подбираем модель, комплект и цвет чаши.</p></div></div><div>{foto("obsledovanie", "Инженер измеряет участок", "(max-width:640px) 116px, 380px")}<div><span>Шаг 2</span><h3>Осматриваем участок</h3><p>Инженер смотрит грунт и подъезд. После этого даём точную смету.</p></div></div><div>{foto("dostavka", "Кран разгружает чашу бассейна", "(max-width:640px) 116px, 380px")}<div><span>Шаг 3</span><h3>Привозим чашу</h3><p>Доставляем чашу на участок.</p></div></div><div>{foto("chasha-kran", "Чашу опускают в котлован", "(max-width:640px) 116px, 380px")}<div><span>Шаг 4</span><h3>Ставим и запускаем</h3><p>Роем котлован, ставим чашу, подключаем оборудование и наливаем воду.</p></div></div></div></div></section>
<section class="sec" id="voprosy"><div class="wrap"><h2>Вопросы и ответы</h2><div class="qas">{qa(QA)}</div></div></section>
<section class="sec dark cta"><div class="wrap cta-in"><div><h2>Рассчитаем бассейн FAROL</h2><p>Подскажем модель и комплект, посчитаем доставку и монтаж.</p></div><form class="lead" data-lead data-model="FAROL"><input name="Имя" placeholder="Имя" autocomplete="name"><input name="Телефон" type="tel" required placeholder="+7 (___) ___-__-__" autocomplete="tel">{chk}<button class="btn">Отправить заявку</button></form></div></section></main>'''
page = f'''<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{T}</title><meta name="description" content="{DESC}">
<link rel="canonical" href="{U}"><meta property="og:title" content="{T}"><meta property="og:description" content="{DESC}"><meta property="og:type" content="website"><meta property="og:url" content="{U}"><meta property="og:image" content="{SITE}/img/farol/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="ru_RU"><meta property="og:site_name" content="FRANMER"><meta name="twitter:card" content="summary_large_image">
{"".join(styles)}<style>{CSS}</style>
{ld(crumbs)}{ld(faq)}{ld(items)}
{metrika}
{org}<script src="/ochered.js?v=1" defer></script><script src="/korzina/cart.js?v=6" defer></script></head><body>

{header}
{main}
{tail}'''
old = None
try: old = open('farol/index.html', encoding='utf-8').read()
except FileNotFoundError: pass

import sys
SSYLKI = '--bez-ssylok' not in sys.argv          # первый показ: страница без ссылок на неё и закрыта от поиска
if not SSYLKI: page = page.replace('<link rel="canonical"', '<meta name="robots" content="noindex"><link rel="canonical"', 1)


def save(f, h, was):
    for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S): json.loads(b)
    if h != was: open(f, 'w', encoding='utf-8').write(h); return 1
    return 0


if not SSYLKI:
    print('страница:', save('farol/index.html', page, old), len(page)); sys.exit()

def bez_srokov(h):
    """Убирает со страницы FAROL сроки и отметку наличия: вопросы о сроках, слова в описании компании, InStock."""
    for q in ('Сколько времени требуется на установку композитного бассейна?', 'Сколько времени уйдет на доставку бассейна?'):
        h = re.sub(r'<details class="qa"><summary>' + re.escape(q) + r'</summary>.*?</details>', '', h, flags=re.S)
        h = re.sub(r', \{"@type": "Question", "name": "' + re.escape(q) + r'", "acceptedAnswer": \{[^{}]*\}\}', '', h)
    return h.replace(' и запуск за 8–14 дней', ' и запуск').replace('"availability": "https://schema.org/InStock", ', '')


# Меню и подвал всех страниц. Стиль .m-farol лежит в site.css, поэтому версия стилей lp32
NAV = '<a href="/farol/" class="m-farol"><i>Бассейны </i>FAROL</a>'
FOOT = '<a href="/farol/">Бассейны FAROL</a>'


def obshchee(h):
    if NAV not in h:
        h = re.sub(r'(<nav class="menu"><a href="/katalog/"[^>]*>Бассейны</a>)', lambda m: m[1] + NAV, h)
    if FOOT not in h:
        h = h.replace('<a href="/katalog/kupeli/">Композитные купели</a><a href="/katalog/">Все модели</a>', '<a href="/katalog/kupeli/">Композитные купели</a>' + FOOT + '<a href="/katalog/">Все модели</a>')
    return h.replace('/site.css?v=lp31', '/site.css?v=lp32')


page = obshchee(page).replace(NAV, NAV.replace(' class', ' aria-current="page" class'), 1)
print('страница:', save('farol/index.html', bez_srokov(page), old))
css = was = open('site.css', encoding='utf-8').read()
if '.m-farol' not in css:
    css = css.rstrip('\n') + '\n/* пункт меню FAROL: на телефоне «Бассейны FAROL», на узком экране ноутбука скрыт, там ему нет места */\n.m-farol i{font-style:normal}@media(min-width:961px){.m-farol i{display:none}}@media(min-width:961px) and (max-width:1249px){.top .menu .m-farol{display:none}}\n'
    open('site.css', 'w', encoding='utf-8').write(css)
n = 0
for f in glob.glob('**/*.html', recursive=True):
    if f.startswith(('lp/', 'farol/')): continue
    h = open(f, encoding='utf-8').read()
    if '<nav class="menu">' in h: n += save(f, obshchee(h), h)
print('меню и подвал:', n)

# Каталог: плитка раздела
f = 'katalog/index.html'
h = open(f, encoding='utf-8').read()
if 'class="coll" href="/farol/"' not in h:
    save(f, h.replace('<!--razmery:start-->', '', 0).replace('<span>29 моделей</span></a></div><!--razmery:start-->', '<span>29 моделей</span></a><a class="coll" href="/farol/"><b>Бассейны FAROL</b><span>5 моделей с оборудованием</span></a></div><!--razmery:start-->', 1), h)
assert 'class="coll" href="/farol/"' in open(f, encoding='utf-8').read()

# Страницы пяти моделей: ссылка на раздел и блок с комплектами вместо пустого «Покрытия и опции»
for m in M:
    s = m[0]; f = f'katalog/{s}/index.html'
    h = was = open(f, encoding='utf-8').read()
    if 'class="pv-link" href="/farol/' not in h:
        h = h.replace(f'data-model="{m[1]}">Рассчитать стоимость под ключ</button>', f'data-model="{m[1]}">Рассчитать стоимость под ключ</button><a class="pv-link" href="/farol/">Все бассейны FAROL и комплекты</a>', 1)
    blok = ('<!--farol:start--><section class="sec gray"><div class="wrap"><h2>Комплекты оборудования</h2><p class="lead-t">Цена бассейна ' + m[1] + ' вместе с оборудованием. Доставку и монтаж считаем отдельно.</p><div class="plg plg-r">'
            + ''.join(f'<div class="pl" style="color:var(--dark)">{foto(*SFOTO[i], "(max-width:640px) 116px, 440px")}<div class="pl-t"><h3>{SETS[i][0]}</h3><b>{rub(P[s][i])}</b><p>{t}</p></div></div>' for i, t in enumerate(('Насос, фильтр, подсветка, автоматика', 'Ещё подогрев и автоматическая дезинфекция', 'Ещё противоток с гидромассажем')))
            + '</div><p><a href="/farol/#komplekty">Что входит в каждый комплект</a></p></div></section><!--farol:end-->')
    if '<!--farol:start-->' in h: h = re.sub(r'<!--farol:start-->.*?<!--farol:end-->', lambda _: blok, h, flags=re.S)
    else: h = h.replace('<section class="sec gray"><div class="wrap"><h2>Покрытия и опции</h2></div></section>', blok, 1)
    if 'plashki.css' not in h: h = h.replace('</head>', '<link rel="stylesheet" href="/plashki.css?v=1"></head>', 1)
    h = bez_srokov(h)
    assert '<!--farol:start-->' in h and 'class="pv-link" href="/farol/' in h, s
    save(f, h, was)

# Карта сайта, файл для помощников, старый адрес раздела
f = 'sitemap.xml'
t = open(f, encoding='utf-8').read()
if '/farol/</loc>' not in t:
    open(f, 'w', encoding='utf-8').write(t.replace('<url><loc>https://franmerpools.ru/katalog/dlya-dachi/', '<url><loc>https://franmerpools.ru/farol/</loc><lastmod>2026-12-29</lastmod></url>\n<url><loc>https://franmerpools.ru/katalog/dlya-dachi/', 1))
f = 'llms.txt'
t = open(f, encoding='utf-8').read()
blok = ('## Бассейны FAROL\n- [Бассейны FAROL с оборудованием](https://franmerpools.ru/farol/): пять композитных бассейнов длиной от 3 до 7 м, продаются сразу с комплектом оборудования. Гарантия на чашу 2 года. Доставка и монтаж отдельно\n'
        + ''.join(f'- FAROL {m[1]}, {size(m)}, глубина {m[4]} м: «Стандарт» {rub(P[m[0]][0])}, «Расширенный» {rub(P[m[0]][1])}, «Люкс» {rub(P[m[0]][2])}\n' for m in M)
        + '- «Стандарт»: насос, песочный фильтр, подсветка, автоматика. «Расширенный»: ещё подогрев и автоматическая дезинфекция. «Люкс»: ещё противоток\n').replace(NB, ' ')
t2 = re.sub(r'## Бассейны FAROL\n(?:- .*\n)+', lambda _: blok, t) if '## Бассейны FAROL' in t else t.replace('## Бассейны по размеру', blok + '\n## Бассейны по размеру', 1)
assert blok in t2
open(f, 'w', encoding='utf-8').write(t2)
