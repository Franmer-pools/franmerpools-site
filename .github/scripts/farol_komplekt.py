"""Бассейны FAROL: цена на сайте это чаша вместе с комплектом оборудования «Стандарт», а не одна чаша.
Источники, 29.12.2026: 1С («Чаша Аврора, комплект Стандарт» и такие же у четырёх других моделей, одной чаши там нет)
и страница new.franmerpools.ru/kompozitnye-basseyny-farol/ (цены «Стандарт» совпали с сайтом у всех пяти).
Гарантия FAROL 2 года: слова Артёма 23.12.2026 «У Фарол 2 года», «Да, все три» 29.12.2026.
Цены не меняет. Запуск из корня сайта после stranicy_razmerov.py и ДО otvety_o_dengah.py."""
import glob, json, re

FAROL = ('avrora', 'deyton', 'dominika', 'kapri', 'verona')
SOST = 'насос, песочный фильтр, подсветка и автоматика'
MAIN = 'Цена чаши с оборудованием'
CARD = 'Цена с оборудованием'


def save(f, h, old):
    for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S): json.loads(b)
    if h != old: open(f, 'w', encoding='utf-8').write(h); print('изменено:', f)


for s in FAROL:
    f = f'katalog/{s}/index.html'
    h = old = open(f, encoding='utf-8').read()
    assert '<span class="tag">FAROL</span><h1>' in h, f
    h = re.sub(r'Цена чаши\s—\s(\d[\d\s]*₽)\.', r'Цена чаши с комплектом оборудования «Стандарт» — \1.', h)
    h = re.sub(r'(class="price"><span>)[^<]*(</span><b>[^<]*</b><small>)[^<]*(</small>)',
               lambda m: f'{m[1]}{MAIN}{m[2]}Полная цена без скидок. Комплект «Стандарт» уже в ней: {SOST}. Доставка, монтаж и работы под ключ рассчитываются отдельно.{m[3]}', h)
    h, n = re.subn(r'Цена чаши (\S+)\s—\s(\d[\d\s]*₽), это полная цена чаши без скидок\. Монтаж, оборудование и работы ((?:<a [^>]*>)?под ключ(?:</a>)?) считаются отдельно',
                   lambda m: f'{m[1]} стоит {m[2]}. Это полная цена без скидок: чаша и комплект оборудования «Стандарт», в нём {SOST}. Доставка, монтаж и работы {m[3]} считаются отдельно', h)
    assert n == 2 or h.count('чаша и комплект оборудования «Стандарт»') == 2, (f, n)
    save(f, h, old)

for f in glob.glob('*.html') + glob.glob('katalog/**/*.html', recursive=True) + glob.glob('proekty/**/*.html', recursive=True):
    h = old = open(f, encoding='utf-8').read()
    h = re.sub(r'(<a [^>]*href="/katalog/(?:' + '|'.join(FAROL) + r')/"[^>]*>(?:(?!</a>).)*?<span class="pl">)Цена чаши(</span>)', rf'\1{CARD}\2', h, flags=re.S)
    if f == 'katalog/index.html':
        h = h.replace('монтаж и оборудование считаем отдельно.', 'монтаж и оборудование считаем отдельно. У бассейнов FAROL фильтр и подсветка уже в цене.') if 'У бассейнов FAROL фильтр' not in h else h
        assert 'У бассейнов FAROL фильтр' in h
    save(f, h, old)

f = 'llms.txt'
t = old = open(f, encoding='utf-8').read()
t = re.sub(r'(/katalog/(?:' + '|'.join(FAROL) + r')/index\.html\)[^\n]*?)цена чаши (?!с )', r'\1цена чаши с комплектом оборудования «Стандарт» ', t)
save(f, t, old)

# Гарантия 2 года: вопрос на страницах моделей и третья марка в подборках, где есть FAROL
Q = 'Какая гарантия на чашу?'
for s in FAROL:
    f = f'katalog/{s}/index.html'
    h = old = open(f, encoding='utf-8').read()
    name = re.search(r'<h1>Композитный бассейн (.*?)</h1>', h)[1]
    a = f'На чашу бассейна {name} гарантия 2 года, как у всех бассейнов марки FAROL.'
    if Q not in h:
        h, n = re.subn(r'(<details class="qa"><summary>Где посмотреть и заказать)', lambda m: f'<details class="qa"><summary>{Q}</summary><p>{a}</p></details>' + m[1], h)
        h, k = re.subn(r'(\{"@type": "Question", "name": "Где посмотреть и заказать)', lambda m: '{"@type": "Question", "name": "' + Q + '", "acceptedAnswer": {"@type": "Answer", "text": "' + a + '"}}, ' + m[1], h)
        assert n == k == 1, (f, n, k)
    save(f, h, old)
for f in glob.glob('katalog/basseyny-*/index.html'):
    h = old = open(f, encoding='utf-8').read()
    if re.search(r'/katalog/(?:' + '|'.join(FAROL) + ')/', h):
        h = h.replace('25 лет у бассейнов марки MARSHALL®.', '25 лет у бассейнов марки MARSHALL®, 2 года у бассейнов марки FAROL.')
        assert h.count('2 года у бассейнов марки FAROL') == 2, f
    save(f, h, old)
