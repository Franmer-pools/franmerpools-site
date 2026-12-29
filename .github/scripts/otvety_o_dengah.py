"""Ответы про деньги в «Вопросах и ответах»: числа из каталога вместо «менеджер рассчитает».
Источник чисел один: цена и длина на страницах моделей katalog/*/ (они из 1С).
Цена под ключ своя, из 1С её не взять: Артём, 29.12.2026, «от 2 200 000 ₽» за 6 на 3. Меняется только здесь, в PK и PK_*. Про НДС на сайте не пишем.
Меняет и видимый текст, и разметку FAQPage: voprosy, главная, услуги, страницы моделей.
Запуск из корня сайта после любой правки цен: python3 .github/scripts/otvety_o_dengah.py"""
import glob, html, json, os, re

NB = '\u00a0'
Q_CENA = 'Какова стоимость композитного бассейна?'
Q_SOST = 'Из чего состоит общая стоимость бассейна?'
Q_UST = 'Сколько стоит установить бассейн?'
PROEKT = '17 000 ₽'                                   # «Стоимость проекта любой сложности от 17 000 р.»: /uslugi/proektirovanie/, /o-kompanii/


PK = 2_200_000                                        # бассейн 6 на 3 под ключ, «от»; расчёт на чашу Аврора
PK_VHOD = ['чаша Аврора (6,0 × 3,0 м, глубина 1,45 м)', 'фильтр и подсветка', 'утепление', 'доставка чаши', 'копка котлована', 'кран',
           'монтаж и обвязка', 'бордюрный камень (копинг)', 'запуск бассейна']
PK_NET = ['проект', 'дренаж', 'подогрев воды', 'автоматическая дезинфекция', 'вывоз грунта', 'приямки', 'траншея', 'павильон', 'терраса']
PK_NB = f'{PK:,} ₽'.replace(',', NB).replace(' ', NB)               # чтобы сумма не рвалась на телефоне
Q_PK = 'Сколько стоит бассейн под ключ?'


def rub(n): return f'{n:,}'.replace(',', ' ') + ' ₽'


def model(h):
    m = re.search(r'<div class="minfo">.*?</section>', h, re.S)
    if not m: return None
    t = html.unescape(re.sub(r'<[^>]+>', ' ', m[0])).replace(NB, ' ')
    t = re.sub(r'\s+', ' ', t)
    name = html.unescape(re.search(r'<h1>(.*?)</h1>', h)[1])
    p = re.search(r'Цена (?:чаши|купели)(?: с оборудованием)? (\d[\d ]*) ₽', t)
    L = re.search(r'Длина (\d+(?:,\d+)?)', t)
    return name, int(p[1].replace(' ', '')) if p else None, float(L[1].replace(',', '.')) if L else None


M = {}
for f in sorted(glob.glob('katalog/*/index.html')):
    r = model(open(f, encoding='utf-8').read())
    if r: M[f] = r
pools = [(p, L) for n, p, L in M.values() if p and L and n.startswith('Композитный бассейн')]
tubs = [p for n, p, L in M.values() if p and n.startswith('Купель')]
BINS = [('до 5 м', 0, 5), ('5–6 м', 5, 6), ('6–7 м', 6, 7), ('7–8 м', 7, 8), ('8–9 м', 8, 9), ('от 9 м', 9, 99)]
low = {n: min(p for p, L in pools if a <= L < b) for n, a, b in BINS}
lowm = {n: min((p, L, f.split('/')[1], nm[len('Композитный бассейн '):]) for f, (nm, p, L) in M.items() if p and L and nm.startswith('Композитный бассейн') and a <= L < b) for n, a, b in BINS}  # чья это цена
print(len(pools), 'бассейнов с ценой,', len(tubs), 'купелей;', {k: rub(v) for k, v in low.items()}, 'купели от', rub(min(tubs)))
po_dline = ', '.join(f'{n} — от {rub(v)}' for n, v in low.items())
s63 = re.search(r'от ([\d \u00a0]+) ₽', open('katalog/basseyny-6-na-3/index.html', encoding='utf-8').read())[1].replace(NB, ' ')
NE = 'Доставка и монтаж в цену чаши не входят. Оборудование тоже считаем отдельно, кроме бассейнов FAROL: у них насос, фильтр и подсветка уже в цене'

PK_S = f'Бассейн 6 на 3 под ключ, уже с оборудованием и работами, стоит от {rub(PK)}'
A_PK = (f'Бассейн 6 на 3 под ключ стоит от {rub(PK)}. В цену входят: ' + ', '.join(PK_VHOD) + '. '
        'Отдельно считаем: ' + ', '.join(PK_NET) + '. Цена для Москвы и области, на ровном участке с подъездом для техники. '
        'Это не цена из каталога: там нет доставки и работ. Точную сумму для вашего участка и модели даём в смете до начала работ.')
A_PK_H = A_PK.replace('чаша Аврора', 'чаша <a href="/katalog/avrora/">Аврора</a>').replace('цена из каталога', 'цена из <a href="/katalog/">каталога</a>')

A_CENA = (f'Чаша композитного бассейна стоит от {rub(min(low.values()))}, а размером около 6 на 3 метра — от {s63} ₽. '
          f'По длине: {po_dline}. Это полная цена чаши, она указана на странице каждой модели в каталоге. '
          f'{NE}. {PK_S}. Точную сумму даём в смете до начала работ.')
A_CENA_H = A_CENA.replace('6 на 3 под ключ', '6 на 3 <a href="/uslugi/pod-klyuch/">под ключ</a>').replace('около 6 на 3 метра', 'около <a href="/katalog/basseyny-6-na-3/">6 на 3 метра</a>').replace('в каталоге', 'в <a href="/katalog/">каталоге</a>')
A_SOST = (f'Из цены чаши, доставки, монтажа и оборудования. Чаша стоит от {rub(min(low.values()))}, проект — от {PROEKT}. '
          f'Цена чаши зависит от модели и цвета покрытия, доставка — от региона, монтаж — от участка. '
          f'{NE}. {PK_S}. Точную сумму по каждой строке даём в смете до начала работ.')
A_UST = (f'{PK_S}. Отдельной цены только за установку нет: она зависит от участка и модели. Чаша стоит от {rub(min(low.values()))}, '
         f'проект — от {PROEKT}, работы занимают 8–14 дней. {NE}. Устанавливаем двумя способами: шеф-монтаж или бассейн под ключ. '
         f'Точную сумму даём в смете до начала работ.')


def a_model(name, p, L, farol=False):
    if farol:
        return (f'Из цены чаши, оборудования, доставки и монтажа. Чаша бассейна {name[len("Композитный бассейн "):]} вместе с комплектом «Стандарт» стоит {rub(p)}: насос, песочный фильтр, подсветка и автоматика уже в цене. '
                f'Доставка зависит от региона, монтаж — от участка, проект стоит от {PROEKT}. Точную сумму по каждой строке даём в смете до начала работ.')
    who = name if name.startswith('Купель') else 'Чаша бассейна ' + name[len('Композитный бассейн '):]
    if p: s = f'{who} стоит {rub(p)}, остальное в эту цену не входит. '
    else:
        b = next(n for n, a, z in BINS if a <= L < z)
        s = f'{who} — цена по запросу. Другие чаши длиной {b} стоят от {rub(low[b])}, остальное в эту цену не входит. '
    return ('Из цены чаши, доставки, монтажа и оборудования. ' + s +
            f'Доставка зависит от региона, монтаж — от участка, проект стоит от {PROEKT}. Цвет покрытия тоже может изменить цену. '
            'Точную сумму по каждой строке даём в смете до начала работ.')


def put(h, q, text, vis=None):
    """Заменяет ответ на вопрос q в <details> и в FAQPage."""
    n = 0
    def d(m):
        nonlocal n; n += 1
        return m[1] + '<p>' + (vis or html.escape(text, quote=False)).replace(rub(PK), PK_NB) + '</p></details>'
    h = re.sub(r'(<summary>' + re.escape(q) + r'</summary>)(?:(?!</details>).)*</details>', d, h, flags=re.S)
    def j(m):
        nonlocal n; n += 1
        return m[1] + json.dumps(text, ensure_ascii=False) + '}'
    h = re.sub(r'("name": "' + re.escape(q) + r'", "acceptedAnswer": \{"@type": "Answer", "text": )"(?:[^"\\]|\\.)*"\}', j, h)
    return h, n


def mezhdu(h, mark, new):
    h, n = re.subn(rf'(<!--{mark}:start-->).*?(<!--{mark}:end-->)', lambda m: m[1] + new + m[2], h, flags=re.S)
    assert n == 1, mark
    return h


# Страница «Строительство бассейнов под ключ»: цены в первом абзаце и плитки по длине
def foto(n, alt, sizes):
    """Снимок в плашку: img/pl/ режет plashki_foto.py; у модели без своего кадра берём первое фото каталога."""
    if not os.path.exists(f'img/pl/{n}-400.webp'):
        return f'<img src="/img/m/{n[2:]}/1-s.webp" width="640" height="480" alt="{alt}" loading="lazy">'
    return f'<img src="/img/pl/{n}-400.webp" srcset="/img/pl/{n}-400.webp 400w, /img/pl/{n}-720.webp 720w" sizes="{sizes}" width="720" height="480" alt="{alt}" loading="lazy">'


SIZES = ('4-na-2-5', '5-na-3', '6-na-3', '7-na-3', '8-na-4', '10-na-4')
f = 'uslugi/pod-klyuch/index.html'
h = old = open(f, encoding='utf-8').read()
lo, hi = min(low.values()), max(p for p, L in pools)
h = mezhdu(h, 'cena1', f'Бассейн 6 на 3 под ключ стоит от {PK_NB}, чаша отдельно от {rub(lo)}. Работы на участке занимают 8–14 дней. Гарантия на чашу зависит от марки: 2 года у FAROL, 25 лет у MARSHALL, 35 лет у FRANMER.')
ul = lambda L: '<ul>' + ''.join(f'<li>{x[0].upper() + x[1:]}</li>' for x in L) + '</ul>'
h = mezhdu(h, 'podklyuch', f'<h3 class="pk-c">Бассейн 6 на 3 под ключ <b>от {rub(PK)}</b></h3>'
           '<p>Это готовый бассейн с оборудованием и работами. Цена для Москвы и области, на ровном участке с подъездом для техники.</p>'
           f'<div class="pk"><div class="plf">{foto("avrora", "Бассейн Аврора 6 на 3 метра", "(max-width:640px) 92vw, 640px")}<h4>Входит в цену</h4>{ul(PK_VHOD)}</div>'
           f'<div class="plf">{foto("terrasa-pavilon", "Бассейн с террасой и павильоном", "(max-width:640px) 92vw, 440px")}<h4>Считаем отдельно</h4>{ul(PK_NET)}</div></div>'
           .replace('Чаша Аврора', 'Чаша <a href="/katalog/avrora/">Аврора</a>')
           + '<p>Другой размер, модель или сложный участок считаем в смете до начала работ.</p>')
h = re.sub(r'<!--pkslova-->.*?<!--/pkslova-->', f'<!--pkslova-->Здесь все работы, которые мы делаем. Что уже входит в цену под ключ от {PK_NB}, перечислено ниже. Проект и дренаж считаем отдельно.<!--/pkslova-->', h)
h = re.sub(r'("minPrice": )\d+', rf'\g<1>{PK}', h)
h = mezhdu(h, 'cena2', f'<h3>Цена чаши отдельно</h3><p>Чаша стоит от {rub(lo)} до {rub(hi)}, в зависимости от длины и модели. Проект стоит от {PROEKT}. '
           '' + NE + '. Поэтому под ключ бассейн стоит дороже, чем чаша в каталоге.</p>'
           '<div class="plg plg-c">' + ''.join(f'<a class="plf" href="/katalog/{u}/">{foto("m-" + u, "Бассейн " + nm, "(max-width:640px) 45vw, 380px")}<div class="pl-t"><span>Чаша длиной {n}</span><b>от {rub(v)}</b><small>{nm}, {str(L).replace(".", ",").replace(",0", "")} м</small></div></a>' for n, (v, L, u, nm) in lowm.items()) + '</div>'
           '<p>Модели и цены по размеру: ' + ', '.join(f'<a href="/katalog/basseyny-{u}/">{u.replace("2-5", "2,5").replace("-na-", " на ")} м</a>' for u in SIZES)
           + f'. Купели стоят от {rub(min(tubs))}. Все цены чаш есть в <a href="/katalog/">каталоге</a>.</p>')
if h != old: open(f, 'w', encoding='utf-8').write(h)

# Подборка 6 на 3: под ключ тоже с ценой. stranicy_razmerov.py пишет там «даём в смете», поэтому порядок такой: он, farol_komplekt.py, этот
f = 'katalog/basseyny-6-na-3/index.html'
h = old = open(f, encoding='utf-8').read()
h = re.sub(r'(Доставка и монтаж зависят от модели и участка)(?:, сумму (?:<a href="/uslugi/pod-klyuch/">)?под ключ(?:</a>)? даём в смете\.|\. Бассейн 6 на 3 (?:<a href="/uslugi/pod-klyuch/">)?под ключ(?:</a>)?, уже с оборудованием и работами, стоит от [\d ]+ ₽\.)', lambda m: m[1] + '. ' + PK_S.replace('под ключ', '@@') + '.', h)
assert h.count('@@') == 2, f
h = h.replace('@@', 'под ключ', 1).replace('@@', '<a href="/uslugi/pod-klyuch/">под ключ</a>', 1) if h.find('application/ld+json') < h.find('@@') < h.find('<main') else 1 / 0
for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S): json.loads(b)
if h != old: open(f, 'w', encoding='utf-8').write(h)

# llms.txt: та же цена, тот же состав
f = 'llms.txt'
t = old = open(f, encoding='utf-8').read()
t = re.sub(r'\n- Цена под ключ: .*', '', t)
t, n = re.subn(r'(\n- \[[^\]]+\]\(https://franmerpools\.ru/uslugi/pod-klyuch/\)[^\n]*)', lambda m: m[1] + '\n- Цена под ключ: ' + A_PK[0].lower() + A_PK[1:], t)
assert n == 1, f
if t != old: open(f, 'w', encoding='utf-8').write(t)

done = 0
for f in ['index.html', 'voprosy/index.html'] + sorted(glob.glob('uslugi/*/index.html')) + sorted(M):
    h = old = open(f, encoding='utf-8').read(); c = 0
    for q, t, v in ((Q_CENA, A_CENA, A_CENA_H), (Q_SOST, a_model(*M[f], farol='<span class="tag">FAROL</span><h1>' in h) if f in M else A_SOST, None), (Q_UST, A_UST, None), (Q_PK, A_PK, A_PK_H)):
        h, n = put(h, q, t, v)
        assert n in (0, 2), (f, q, n)
        c += n
    for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S): json.loads(b)
    if h != old: open(f, 'w', encoding='utf-8').write(h); done += 1
print('страниц изменено:', done)
