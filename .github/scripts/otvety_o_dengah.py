"""Ответы про деньги в «Вопросах и ответах»: числа из каталога вместо «менеджер рассчитает».
Источник чисел один: цена и длина на страницах моделей katalog/*/ (они из 1С). Цены под ключ здесь нет: её не назвали.
Меняет и видимый текст, и разметку FAQPage: voprosy, главная, услуги, страницы моделей.
Запуск из корня сайта после любой правки цен: python3 .github/scripts/otvety_o_dengah.py"""
import glob, html, json, re

NB = '\u00a0'
Q_CENA = 'Какова стоимость композитного бассейна?'
Q_SOST = 'Из чего состоит общая стоимость бассейна?'
Q_UST = 'Сколько стоит установить бассейн?'
PROEKT = '17 000 ₽'                                   # «Стоимость проекта любой сложности от 17 000 р.»: /uslugi/proektirovanie/, /o-kompanii/


def rub(n): return f'{n:,}'.replace(',', ' ') + ' ₽'


def model(h):
    m = re.search(r'<div class="minfo">.*?</section>', h, re.S)
    if not m: return None
    t = html.unescape(re.sub(r'<[^>]+>', ' ', m[0])).replace(NB, ' ')
    t = re.sub(r'\s+', ' ', t)
    name = html.unescape(re.search(r'<h1>(.*?)</h1>', h)[1])
    p = re.search(r'Цена (?:чаши|купели) (\d[\d ]*) ₽', t)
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
print(len(pools), 'бассейнов с ценой,', len(tubs), 'купелей;', {k: rub(v) for k, v in low.items()}, 'купели от', rub(min(tubs)))
po_dline = ', '.join(f'{n} — от {rub(v)}' for n, v in low.items())
s63 = re.search(r'от ([\d \u00a0]+) ₽', open('katalog/basseyny-6-na-3/index.html', encoding='utf-8').read())[1].replace(NB, ' ')
NE = 'Доставка, монтаж и оборудование в цену чаши не входят'

A_CENA = (f'Чаша композитного бассейна стоит от {rub(min(low.values()))}, а размером около 6 на 3 метра — от {s63} ₽. '
          f'По длине: {po_dline}. Это полная цена чаши, она указана на странице каждой модели в каталоге. '
          f'{NE}: они зависят от региона, участка и выбранного оснащения. Точную сумму даём в смете до начала работ.')
A_CENA_H = A_CENA.replace('около 6 на 3 метра', 'около <a href="/katalog/basseyny-6-na-3/">6 на 3 метра</a>').replace('в каталоге', 'в <a href="/katalog/">каталоге</a>')
A_SOST = (f'Из цены чаши, доставки, монтажа и оборудования. Чаша стоит от {rub(min(low.values()))}, проект — от {PROEKT}. '
          f'Цена чаши зависит от модели и цвета покрытия, доставка — от региона, монтаж — от участка. '
          f'{NE}, точную сумму по каждой строке даём в смете до начала работ.')
A_UST = (f'Единой цены установки нет: она зависит от участка и модели. Известно заранее вот что: чаша стоит от {rub(min(low.values()))}, '
         f'проект — от {PROEKT}, работы занимают 8–14 дней. {NE}. Устанавливаем двумя способами: шеф-монтаж или бассейн под ключ. '
         f'Точную сумму даём в смете до начала работ.')


def a_model(name, p, L):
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
        return m[1] + '<p>' + (vis or html.escape(text, quote=False)) + '</p></details>'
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
SIZES = ('4-na-2-5', '5-na-3', '6-na-3', '7-na-3', '8-na-4', '10-na-4')
f = 'uslugi/pod-klyuch/index.html'
h = old = open(f, encoding='utf-8').read()
lo, hi = min(low.values()), max(p for p, L in pools)
h = mezhdu(h, 'cena1', f'Работы на участке занимают 8–14 дней, чаша стоит от {rub(lo)}, гарантия на её корпус до 35 лет.')
h = mezhdu(h, 'cena2', f'<p>Чаша стоит от {rub(lo)} до {rub(hi)}, в зависимости от длины и модели. Проект стоит от {PROEKT}. '
           'Доставка, монтаж и оборудование в цену чаши не входят: они зависят от региона, участка и оснащения. Точную сумму даём в смете до начала работ.</p>'
           '<dl class="specs">' + ''.join(f'<div><dt>Чаша длиной {n}</dt><dd>от {rub(v)}</dd></div>' for n, v in low.items()) + '</dl>'
           '<p>Модели и цены по размеру: ' + ', '.join(f'<a href="/katalog/basseyny-{u}/">{u.replace("2-5", "2,5").replace("-na-", " на ")} м</a>' for u in SIZES)
           + f'. Купели стоят от {rub(min(tubs))}. Все цены чаш есть в <a href="/katalog/">каталоге</a>.</p>')
if h != old: open(f, 'w', encoding='utf-8').write(h)

done = 0
for f in ['index.html', 'voprosy/index.html'] + sorted(glob.glob('uslugi/*/index.html')) + sorted(M):
    h = old = open(f, encoding='utf-8').read(); c = 0
    for q, t, v in ((Q_CENA, A_CENA, A_CENA_H), (Q_SOST, a_model(*M[f]) if f in M else A_SOST, None), (Q_UST, A_UST, None)):
        h, n = put(h, q, t, v)
        assert n in (0, 2), (f, q, n)
        c += n
    for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S): json.loads(b)
    if h != old: open(f, 'w', encoding='utf-8').write(h); done += 1
print('страниц изменено:', done)
