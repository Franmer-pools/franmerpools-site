"""Своё описание страницы /pavilony/savoy-plus/ (31.12.2026).
До правки текст слово в слово повторял /pavilony/savoy/, и Google счёл страницу её копией.
Размеры павильонов из 1С: НФ-00011781, НФ-00011782, НФ-00012860, НФ-00011963.
Цены берутся с карточек самой страницы, поэтому после смены цен скрипт можно запустить снова."""
import re, json
F = 'pavilony/savoy-plus/index.html'
h = open(F, encoding='utf-8').read()
P = {m.group(1): int(m.group(2)) for m in re.finditer(r'data-pv="([a-z0-9-]+)"[^>]*data-price="(\d+)"', h)}
assert len(P) == 4
r = lambda n: f'{n:,}'.replace(',', ' ') + ' ₽'
k = 'pav-savoy-plus--'
spk, mpk, ell, kla = (P[k + x] for x in ('arka-2-spk', 'arka-2-mpk', 'ellips-2-spk', 'klassika-2-spk'))
assert spk == min(P.values()) and mpk == max(P.values())
date = re.search(r'Цены FRANMER на (\d\d\.\d\d\.\d{4})', h).group(1)

title = f'Павильон для бассейна Савой+: размер 9,5 × 5,7 м, цена от {r(spk)} | FRANMER'
desc = f'Раздвижной павильон для Савой+, бассейна с местом под жалюзийное покрытие: 9,5 × 5,7 м, 5 секций. Как выбрать «Арку», «Эллипс» или «Классику», цены от {r(spk)}.'
answer = (f'Савой+ отличается от Савоя тем, что в чаше есть место под жалюзийное покрытие. Павильон для него раздвижной, 9,5 м в длину, '
          f'и закрывает чашу 8,4 × 4,0 м целиком. Готовых вариантов четыре, от {r(spk)} до {r(mpk)}.')
pool = 'О самом бассейне: глубина 1,3–1,8 м, объём 41 м³, лестница встроена в чашу. <a href="/katalog/savoy-plus/">Чаша Савой+ и её цена</a>'
text = '''<section class="sec pv-own"><div class="wrap"><h2>Как выбрать павильон для Савой+</h2><h3>Сколько места он займёт</h3><p>Разложенный павильон для Савой+ занимает 9,5 м в длину и 5,7 м в ширину. Это место нужно оставить ровным и свободным от кустов, ступеней и мебели. Внутри от стенки до стенки 4,84 м при ширине чаши 4,0 м, поэтому вдоль воды остаётся небольшой запас, но ходить вокруг бассейна под ним не получится.</p><h3>Павильон или жалюзийное покрытие</h3><p>Задачи у них разные. Жалюзи ложатся на саму воду. Павильон стоит над бассейном и закрывает его от листьев, пыли и осадков целиком, вместе с бортом. Покрытие в цену павильона не входит, его подбирают отдельно.</p><h3>«Арка», «Эллипс» или «Классика»</h3><p>Размеры в плане у всех трёх одинаковые, разница в форме и высоте. «Арка» выше остальных и подходит, когда у бассейна высокий борт или поручни. «Эллипс» с плавными изгибами и «Классика» с прямыми гранями ниже и меньше закрывают вид на участок. Крыша у «Арки» бывает из сотового или монолитного поликарбоната, у «Эллипса» и «Классики» готовый вариант один, с сотовым. Если нужны другая высота или ширина, павильон считают <a href="/pavilony/">по индивидуальному проекту</a>.</p></div></section>'''
qa = [
 ('Какой павильон для Савой+ самый доступный?', f'«Арка» с сотовым поликарбонатом, {r(spk)}. «Эллипс» стоит {r(ell)}, «Классика» {r(kla)}, а «Арка» с монолитным поликарбонатом {r(mpk)} (цены FRANMER на {date}).'),
 ('Какого размера павильон для Савой+?', 'Длина 9,5 м, ширина снаружи 5,7 м, внутри 4,84 м. Павильон состоит из 5 секций, у всех готовых вариантов размеры одинаковые.'),
 ('Нужен ли павильон, если у Савой+ есть место под жалюзийное покрытие?', 'Это разные вещи: жалюзи закрывают воду, а павильон накрывает весь бассейн. Что подойдёт вашему участку, подскажет менеджер.'),
 ('Можно ли подобрать павильон под цвет дома?', 'Да, каркас красят порошковой краской в любой цвет по каталогу RAL, например под окна или фасад.'),
]
nb = lambda t: re.sub(r'(?<=\d) (?=\d{3}\b)|(?<=\d) (?=₽)', '\u00a0', t)  # цена не рвётся на две строки
def sub(pat, new, n=1):
    global h
    h, c = re.subn(pat, lambda m: new, h, flags=re.S)
    assert c == n, (pat, c)
sub(r'<title>.*?</title>', f'<title>{title}</title>')
sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{desc}">')
sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{title}">')
sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{desc}">')
sub(r'(?<=</h1>)<p class="answer">.*?</p><p class="pv-poollink">.*?</p>', f'<p class="answer">{nb(answer)}</p><p class="pv-poollink">{pool}</p>')
h = re.sub(r'<section class="sec pv-own">.*?</section>', '', h, flags=re.S)
sub(r'<section class="sec geo-brief">.*?</section>', text + '<section class="sec geo-brief"><div class="wrap"><h2>Коротко</h2><dl class="specs geo-qa">'
    + ''.join(f'<div><dt>{q}</dt><dd>{nb(a)}</dd></div>' for q, a in qa) + '</dl><p><a href="/pavilony/">Все модели павильонов, технологии и цвета</a></p></div></section>')
sub(r'<p>Оставьте телефон: менеджер [^<]*</p></div><button', '<p>Оставьте телефон: менеджер поможет выбрать форму и цвет, посчитает доставку и монтаж.</p></div><button')
faq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in qa]}
sub(r'<script type="application/ld\+json">\{"@context": "https://schema.org", "@type": "FAQPage".*?</script>', '<script type="application/ld+json">' + json.dumps(faq, ensure_ascii=False) + '</script>')
open(F, 'w', encoding='utf-8').write(h)
print('готово', len(title), len(desc))
