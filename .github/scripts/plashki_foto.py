"""Картинки для плашек: режет наши снимки до 3:2 в двух ширинах, 400 и 720, в img/pl/.
Источники только с этого сайта. Запуск из корня, нужен Pillow: python3 .github/scripts/plashki_foto.py"""
import os
from PIL import Image
A, M, S, L, V = 'ui/assets/', 'img/m/', 'img/stranicy/', 'img/lp/', 'img/pav/'
# имя: (файл, центр по x, центр по y, доля ширины кадра)
K = {
 'm-voklyuz': (M+'voklyuz/4.webp', .5, .5, 1), 'm-kapri': (M+'kapri/4.webp', .5, .55, 1), 'm-fisht': (M+'fisht/1.webp', .5, .5, 1),
 'm-verona': (M+'verona/3.webp', .5, .5, 1), 'm-fitsroy': (M+'fitsroy/1.webp', .5, .5, 1), 'm-logan': (M+'logan/1.webp', .5, .5, 1),
 'avrora': (M+'avrora/1.webp', .5, 1, 1), 'terrasa-pavilon': (A+'q3-gallery-06.webp', .5, .5, 1),
 'proekt': (S+'visual-pool-planning.webp', .5, .5, 1), 'kopingi': (A+'model-real-20261119-kan-01-960.webp', .5, .3, 1),
 'chasha-kran': (S+'326-276-img2-fe85c.webp', .5, .36, 1), 'filtr': (A+'water-filter-queue2.webp', .5, .5, 1),
 'avtomatika': (A+'water-treatment-queue2.webp', .5, .4, 1), 'konservaciya': (A+'326-271-img2-8f4b9.webp', 1, .5, 1),
 'shuttle': (A+'306-67-img-4657f.webp', .5, .5, 1), 'obsledovanie': (A+'q4-ilya.webp', .5, .3, 1), 'soglasovanie': (A+'q4-ruslan.webp', .5, .5, 1),
 'plan': (S+'385-479-img1-5f49d-1200.webp', .5, .3, 1), 'kotlovan': (A+'141-229-img1-68bcd.webp', .5, .5, 1), 'dostavka': (S+'visual-pool-delivery.webp', .5, .5, 1),
 'nasos': (A+'q4-grigory.webp', .5, .4, 1), 'zapusk': (A+'q4-sergey.webp', .5, .4, 1),
 's-voda': (A+'431-68-img1-17771.webp', .5, .5, 1), 's-oborud': (A+'431-68-img2-db63e.webp', .5, .3, 1), 's-zima': (A+'431-68-img3-efb35.webp', .5, .52, 1), 's-remont': (A+'431-68-img5-57449.webp', .5, .3, 1),
 'pod-klyuch': (L+'case-corsica-1.webp', .5, .6, 1), 'montazh': (A+'q4-anatoly.webp', .5, .4, 1),
 'zavod': (V+'fabrika.webp', .5, .5, 1), 'chasha': (A+'326-276-img-80101.webp', .5, .4, 1), 'ceh': (V+'opora.webp', .5, .5, 1),
 'zavod-2': (S+'445-56-imgImprovePhotoQualityRedrawFormatFe7E966E2K11-c07e5.webp', .5, .5, 1), 'sloi': (S+'prime-premium-20261109.webp', .5, .5, 1), 'kontrol': (S+'composite-production-2.webp', .5, .5, 1),
 'p-deti': (V+'ellips-3.webp', .5, .5, 1), 'p-god': (V+'g16.webp', .5, .5, 1), 'p-listya': (V+'klassika.webp', .5, .5, 1), 'p-teplo': (V+'g11.webp', .5, .5, 1), 'p-voda': (V+'arka-2.webp', .5, .5, 1), 'p-zima': (V+'zima.webp', .5, .5, 1),
 'k-dacha': (L+'case-horten-3.webp', .5, .5, 1), 'k-kompakt': (M+'abvil/1.webp', .3, .5, 1), 'k-plavanie': (M+'dizhon/1.webp', .5, .5, 1), 'k-kupel': (M+'kili/1.webp', .5, .5, 1), 'k-farol': ('img/farol/hero.webp', .5, .5, 1),
 'plovec': (L+'141-101-imgSwimmerTrainingInOutdoorPool2K202610211036281-d3b12.webp', .5, .5, 1),
}


def rezat(src, cx, cy, w):
    im = Image.open(src).convert('RGB'); W, H = im.size
    cw = min(W * w, H * 1.5); ch = cw / 1.5
    x = min(max(W * cx - cw / 2, 0), W - cw); y = min(max(H * cy - ch / 2, 0), H - ch)
    return im.crop((round(x), round(y), round(x + cw), round(y + ch)))


if __name__ == '__main__':
    os.makedirs('img/pl', exist_ok=True)
    for n, a in K.items():
        im = rezat(*a)
        for w in (400, 720):
            im.resize((w, w * 2 // 3), Image.LANCZOS).save(f'img/pl/{n}-{w}.webp', quality=74, method=6)
    s = [os.path.getsize('img/pl/' + f) for f in os.listdir('img/pl')]
    print(len(s), 'файлов,', sum(s) // 1024, 'КБ, самый большой', max(s) // 1024, 'КБ')
