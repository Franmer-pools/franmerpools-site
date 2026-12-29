"""Сколько бассейнов каждой модели установлено: блок «Где установлены …» на страницах моделей, без числа (с 29.12.2026) (строку в «Вопросах и ответах» не ставит, с 28.12.2026).
Источник один: ui/project-map-data.js (карта проектов). Имена, которые нельзя однозначно отнести к модели, не считаются.
Запуск из корня сайта после любой правки карты: python3 .github/scripts/modeli_s_karty.py"""
import collections, glob, html, json, re, runpy, sys, io, contextlib

with open('.github/scripts/proekty_na_karte.py', encoding='utf-8') as f:
    head = f.read().split('\ngroups = ')[0]          # clean(), geo(), DIRS, pl(), DATA — без записи страниц
ns = {}
exec(compile(head, 'proekty_na_karte', 'exec'), ns)
clean, geo, DIRS, pl, esc, DATA = (ns[k] for k in ('clean', 'geo', 'DIRS', 'pl', 'esc', 'DATA'))

ALIAS = {'Ле ман': 'Ле Ман', 'Рисёр': 'Рисер', 'Флэри': 'Флери', 'Премьер-SPA': 'Премьер-СПА', 'Манхэтте': 'Манхэттен',
         'Сен-Троп': 'Сен-Тропе', 'Swim Track 61': 'SwimTrack 61', 'Бордо Атолл': 'Бордо Атол', 'Чаша Фицрой "Гранитный"': 'Фицрой',
         'Хортен "4D"': 'Хортен', 'Лион "4D"': 'Лион', 'Спа-переливного типа': 'Спа переливного типа', 'СПА-Переливного типа': 'Спа переливного типа'}
COAT = {'4 D': '4D', 'FusionColor 4D': '4D', 'Берлинская лазур': 'Берлинская лазурь', 'Бриллиантовый блесr': 'Бриллиантовый блеск'}
BAD_COAT = {'', 'не указано', 'Барселонет', 'Орлеан', 'Авиньон', 'Биориц', 'Тёнсбер', 'Марсель'}

PROJ = {'Корсика': ('korsika-gayd-park', 'Корсика в КП Гайд Парк'), 'Хортен': ('horten-tishkovo-park', 'Хортен в Тишково Парк'),
        'Дижон': ('dizhon-novorizhskiy', 'Дижон в КП Новорижский')}


def norm(m):
    m = ALIAS.get(m.strip(), m.strip())
    return ALIAS.get(m[7:], m[7:]) if m.startswith('Маршал ') else m


by = collections.defaultdict(list)
for o in DATA: by[norm(o['model'])].append(o)

done, used, less = 0, set(), []
for f in sorted(glob.glob('katalog/*/index.html')):
    h = old = open(f, encoding='utf-8').read()
    if 'class="minfo"' not in h: continue
    h1 = html.unescape(re.search(r'<h1>(.*?)</h1>', h)[1])
    kup = h1.startswith('Купель')
    name = re.sub(r'^(Композитный бассейн|Купель) ', '', h1)
    L = by.get(name, []); used.add(name); n = len(L)
    m = re.search(r'<section class="sec gray" data-n="(\d+)">|<h2>Установлен[оа]? (\d+) ', h)
    if m and int(m[1] or m[2]) > n: less.append((name, int(m[1] or m[2]), n))
    if not n: continue                                # на карте нет — ничего не меняем
    W = ('купель', 'купели', 'купелей') if kup else ('бассейн', 'бассейна', 'бассейнов')
    ys = sorted({int(o['year']) for o in L if str(o['year']).isdigit()})
    yy = f'{ys[0]}–{ys[-1]} годы' if len(ys) > 1 else f'{ys[0]} год' if ys else ''
    dirs = collections.Counter()
    for o in L:
        if o['region'] == 'other': dirs['drugie-regiony'] += 1
        else: dirs[DIRS[int(((geo(o)[1] + 22.5) % 360) // 45)][0]] += 1
    nm = dict(DIRS); nm['drugie-regiony'] = 'в других регионах'
    coats = collections.Counter(COAT.get(o['coating'], o['coating']) for o in L if o['coating'] not in BAD_COAT)
    cnt = f'{n} {pl(n, *W)}'
    lead = f'По карте проектов FRANMER{", " + yy if yy else ""}.'
    ans = f'По карте проектов FRANMER — {n}{" (" + yy + ")" if yy else ""}.'
    if n >= 8:
        top = [x for x in dirs.most_common() if x[1] > 1][:3]
        if top: lead += ' Больше всего ' + ', '.join(f'<a href="/proekty/karta-obektov/{k}/">{nm[k]}</a>' for k, c in top[:-1]) + (' и ' if len(top) > 1 else '') + f'<a href="/proekty/karta-obektov/{top[-1][0]}/">{nm[top[-1][0]]}</a>.'
        ct = [x for x in coats.most_common(2) if x[1] > 1]
        if ct: lead += ' Чаще всего выбирали ' + ('покрытия ' if len(ct) > 1 else 'покрытие ') + ' и '.join(f'«{esc(c)}»' for c, _ in ct) + '.'
        ans += ' Больше всего ' + ', '.join(f'{nm[k]} — {c}' for k, c in top) + '.'
    seen, li = set(), []
    for o in sorted(L, key=lambda o: (-int(o['year']) if str(o['year']).isdigit() else 0)):
        p = clean(o['place'])
        if re.match(r'(?i)чаша|бассейн', p) or len(p) < 3 or p.lower() in seen: continue
        seen.add(p.lower()); c = COAT.get(o['coating'], o['coating'])
        li.append(f'<li><b>{esc(p)}</b><span>{o["year"]}' + (f', покрытие {esc(c)}' if c not in BAD_COAT else '') + '</span></li>')
        if len(li) == 8: break
    # 28.12.2026 Артём «Сверни вниз» (вместе с предложением убрать число установленных): числа на странице нет.
    # Число остаётся только в data-n: его берёт stranicy_razmerov.py для страниц размеров.
    ttl = f'Где установлены {"купели" if kup else "бассейны"} {name}'
    sec = (f'<!--karta:start--><section class="sec gray" data-n="{n}"><div class="wrap"><h2>{esc(ttl)}</h2><p class="lead-t">{lead}'
           + (' Последние объекты:' if li else '') + '</p>' + (f'<ul class="objs">{"".join(li)}</ul>' if li else '')
           + '<p><a href="/proekty/karta-obektov/">Все объекты списком</a>' + (f' · <a href="/proekty/{PROJ[name][0]}/">Проект с фото: {PROJ[name][1]}</a>' if name in PROJ else '') + '</p></div></section><!--karta:end-->')
    if '<!--karta:start-->' in h:
        h = re.sub(r'<!--karta:start-->.*?<!--karta:end-->', lambda _: sec, h, flags=re.S)
    elif m:
        h = re.sub(r'<section class="sec gray"><div class="wrap"><h2>Установлено \d+.*?</section>', lambda _: sec, h, count=1, flags=re.S)
    else:
        h, k = re.subn(r'(<section class="sec[^"]*"><div class="wrap"><h2>Похожие модели)', lambda t: sec + t[1], h, count=1)
        if not k: sys.exit(f'нет места для блока: {f}')
    # 28.12.2026 Артём: «Сверни вниз» — строку «Сколько … установлено?» в «Вопросах и ответах» и в FAQPage больше не ставим, а если она есть, убираем
    h = re.sub(r'<details class="qa"><summary>Сколько (?:бассейнов|купелей) [^<]* установлено\?</summary><p>[^<]*</p></details>', '', h)
    h = re.sub(r'<div><dt>Сколько (?:бассейнов|купелей) [^<]* установлено\?</dt><dd>[^<]*</dd></div>', '', h)

    def ld(t):
        j = json.loads(t[1])
        if j.get('@type') != 'FAQPage': return t[0]
        E = [x for x in j['mainEntity'] if not re.match(r'Сколько (бассейнов|купелей) .* установлено\?$', x['name'])]
        if len(E) == len(j['mainEntity']): return t[0]
        j['mainEntity'] = E
        return '<script type="application/ld+json">' + json.dumps(j, ensure_ascii=False) + '</script>'
    h = re.sub(r'<script type="application/ld\+json">(.*?)</script>', ld, h, flags=re.S)
    if h != old:
        open(f, 'w', encoding='utf-8').write(h); done += 1
print('изменено страниц:', done)
print('на карте меньше, чем было на странице:', less)
print('не отнесены ни к одной модели:', {k: len(v) for k, v in by.items() if k not in used})
