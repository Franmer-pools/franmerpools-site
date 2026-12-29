"""Разметка товаров для Google.
1. Страница модели без цены на самой странице: блок Product убирается (Google требует offers, review или aggregateRating).
2. /pavilony/ это список, а не один товар: блок ProductGroup без вариантов убирается. Товары с ценами остаются на 51 странице павильонов.
Цены, отзывы, оценки, сроки и наличие скрипт не добавляет. Повторный запуск ничего не меняет.
Если у модели появится цена, Product нужно вернуть вместе с offers."""
import glob, json, re
BLOK = re.compile(r'<script type="application/ld\+json">(.*?)</script>\n?', re.S)
n = 0
for f in sorted(glob.glob('**/*.html', recursive=True)):
    if f.startswith('lp/'):
        continue
    t = open(f, encoding='utf-8', newline='').read()
    def ubrat(m):
        o = json.loads(m.group(1))
        if not isinstance(o, dict):
            return m.group(0)
        if o.get('@type') == 'Product' and not any(k in o for k in ('offers', 'review', 'aggregateRating')):
            return ''
        if o.get('@type') == 'ProductGroup' and 'hasVariant' not in o:
            return ''
        return m.group(0)
    s = BLOK.sub(ubrat, t)
    if s != t:
        open(f, 'w', encoding='utf-8', newline='').write(s); n += 1; print('убрано:', f)
print('страниц изменено:', n)
