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
# карточки прежнего каталога /product-N/: номер и модель сверены по прежнему сайту 25.12.2026
PRODUCT = {
    27: 'alta', 28: 'bergen', 29: 'bryune', 30: 'vang', 31: 'voss', 32: 'yovik', 33: 'kili', 34: 'moley', 35: 'molde', 36: 'riser', 37: 'tensberg', 38:
    'ulvik', 39: 'utta', 40: 'ferde', 41: 'furako', 42: 'abvil', 43: 'premer-spa', 44: 'rir-skimmernogo-tipa', 45: 'rir-perelivnogo-tipa', 46:
    'porto-plus', 47: 'rivera', 48: 'savoy', 49: 'savoy-plus', 50: 'sen-trope', 51: 'tulon', 52: 'narbonn', 53: 'olimpik', 54: 'floran', 55: 'fronte', 56:
    'horten', 57: 'avinon', 58: 'narvik', 59: 'nitstsa-mini', 60: 'porto', 61: 'marsel-atoll', 62: 'monako', 63: 'monako-plus', 64: 'ruan', 65: 'fleri',
    66: 'le-man', 67: 'lion', 68: 'marsel', 69: 'martig', 70: 'nitstsa', 71: 'orlean', 72: 'lill-mini', 73: 'malta', 74: 'manhetten', 75: 'martinika', 76:
    'de-palmer', 77: 'spa-skimmernogo-tipa', 78: 'dinar', 79: 'martinika-atoll', 80: 'lion-mini', 81: 'spa-perelivnogo-tipa', 82: 'romaks', 84:
    'swimtrack-56', 85: 'swimtrack-61', 86: 'alen', 87: 'barselona', 88: 'barselonet', 89: 'basson', 90: 'basson-l', 91: 'biorits', 92: 'biorits-mini',
    93: 'biorits-atoll', 94: 'bon', 95: 'bordo', 96: 'bordo-atol', 97: 'valoris', 98: 'vestfoll', 99: 'voklyuz', 100: 'voklyuz-s-vodopadom', 101:
    'dizhon', 102: 'dizhon-atoll', 103: 'dovil', 105: 'dovil-atoll', 106: 'drammen', 107: 'kan', 108: 'ksabiya', 109: 'ksabiya-plus', 111: 'korsika', 191:
    'konyak'}
M.update({f'product-{i}': f'/katalog/{s}/' for i, s in PRODUCT.items()})
M.update({'kupeli': '/katalog/kupeli/', 'solutions': '/o-kompanii/tehnologii/', 'faq': '/voprosy/', 'adv-agreement': '/soglasie-rassylka/',
          'osobye-modeli': '/katalog/', 'proekty/korsika-gayd-park': '/proekty/korsika/', 'proekty/horten-tishkovo-park': '/proekty/horten/',
          'proekty/dizhon-novorizhskiy': '/proekty/dizhon/', 'all_catalog_items': '/katalog/', 'kompozitnye-basseyny-farol': '/katalog/'})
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
