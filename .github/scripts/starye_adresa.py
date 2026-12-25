"""Переходы со старых адресов сайта на новые. Запуск из корня сайта: python3 .github/scripts/starye_adresa.py
Список адресов взят из Яндекс Вебмастера 25.12.2026: они ещё есть в поиске, а страниц на новом сайте не было.
Пометку noindex на таких страницах не ставить: с ней поисковик выбрасывает старый адрес и не передаёт его вес новому.
Настоящий постоянный переход (301) можно сделать только на сервере."""
import glob, os

T = ('<!doctype html><html lang="ru"><meta charset="utf-8"><link rel="canonical" href="https://franmerpools.ru{u}">'
     '<meta http-equiv="refresh" content="0;url={u}"><title>Страница переехала</title>'
     '<script>location.replace("{u}"+location.search)</script><p>Страница переехала: <a href="{u}">перейти</a></p></html>\n')
M = {
    'modeli/bioric': '/katalog/biorits/', 'modeli/nicca': '/katalog/nitstsa/',
    'modeli/lion-baby': '/katalog/lion-mini/', 'modeli/lill-baby': '/katalog/lill-mini/',
    'modeli/biorits-baby': '/katalog/biorits-mini/', 'modeli/nitstsa-baby': '/katalog/nitstsa-mini/',
    'modeli/ksabiya-pool-cover': '/katalog/ksabiya-plus/', 'modeli/savoy-pool-cover': '/katalog/savoy-plus/',
    'modeli/porto-pools-cover': '/katalog/porto-plus/', 'modeli/rir': '/katalog/rir-skimmernogo-tipa/',
    'modeli/slide1.html': '/katalog/',
    'basseyny': '/katalog/', 'decor-colors': '/katalog/', 'about': '/o-kompanii/', 'company-details': '/kontakty/',
    'contacts': '/kontakty/', 'gallery': '/proekty/', 'policy': '/politika/', 'personal-argeement': '/soglasie/',
    'upload/ov-2025/price-bowl.pdf': '/katalog/', 'upload/ov-2025/price-pavilion.pdf': '/pavilony/',
}
K = {'dostavka': '/uslugi/dostavka/', 'kontrol-kachestva': '/o-kompanii/kontrol-kachestva/', 'proizvodstvo': '/o-kompanii/proizvodstvo/',
     'otzyvy': '/otzyvy/', 'tehnologii': '/o-kompanii/tehnologii/', 'ustanovka': '/uslugi/montazh/', 'obsluzhivanie': '/uslugi/servis/',
     'obsluzhyvaniye': '/uslugi/servis/', 'tri-serii': '/katalog/', 'o-nas': '/o-kompanii/', 'voprosy': '/voprosy/'}
for k, u in K.items():
    for t in ('0', '1', '2', 'slide1.html'):
        M[f'kompozitnyye-basseyny/{k}/{t}'] = u
n = 0
for a, u in M.items():
    assert os.path.isfile(u.strip('/') + '/index.html'), u
    f = a if a.endswith('.html') else a + '/index.html'
    if os.path.exists(f) and 'http-equiv="refresh"' not in open(f, encoding='utf-8').read():
        raise SystemExit('занято настоящей страницей: ' + f)
    os.makedirs(os.path.dirname(f) or '.', exist_ok=True)
    open(f, 'w', encoding='utf-8').write(T.format(u=u)); n += 1
c = 0
for f in glob.glob('**/*.html', recursive=True):
    h = open(f, encoding='utf-8').read()
    if 'http-equiv="refresh"' in h and '<title>Страница переехала</title>' in h and '<meta name="robots" content="noindex">' in h:
        open(f, 'w', encoding='utf-8').write(h.replace('<meta name="robots" content="noindex">', '', 1)); c += 1
print('старых адресов:', n, 'снята пометка noindex:', c)
