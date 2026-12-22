"""GEO/разметка для franmerpools-site. Запуск: python3 -I geo_apply.py <repo> <страницы...>
Страницы: index | o-kompanii | katalog/<slug>. Все факты берутся только из самих страниц сайта."""
import json, re, sys, html, os

REPO = sys.argv[1]
ORG_ID = "https://franmerpools.ru/#org"
ORG = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": ORG_ID,
    "name": "FRANMER",
    "alternateName": ["Франмэр", "Франмер", "FranmerPools", "Франмэр-Пулс"],
    "legalName": "ООО «Франмэр-Пулс»",
    "url": "https://franmerpools.ru/",
    "logo": "https://franmerpools.ru/img/lp/logo.svg",
    "image": "https://franmerpools.ru/img/lp/logo.svg",
    "telephone": "+7 (495) 187-48-04",
    "description": "Производство и установка композитных бассейнов FRANMER под ключ в Москве и Московской области: 119 моделей бассейнов и купелей, проект, доставка, монтаж и запуск за 8–14 дней, гарантия до 35 лет на корпус чаш FRANMER PRIME.",
    "address": {"@type": "PostalAddress", "streetAddress": "Киевское шоссе, 22-й км, БЦ «Румянцево», корпус Г, 2-й этаж, павильон 308Г", "addressLocality": "Москва", "addressRegion": "Москва", "addressCountry": "RU"},
    "geo": {"@type": "GeoCoordinates", "latitude": 55.635284, "longitude": 37.437143},
    "openingHoursSpecification": [
        {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], "opens": "10:00", "closes": "21:00"},
        {"@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "10:00", "closes": "20:00"}],
    "areaServed": [{"@type": "City", "name": "Москва"}, {"@type": "AdministrativeArea", "name": "Московская область"}],
    "knowsAbout": ["композитные бассейны", "бассейн под ключ", "композитные купели", "монтаж бассейнов", "обслуживание бассейнов"],
    "brand": {"@type": "Brand", "name": "FRANMER"},
    "contactPoint": {"@type": "ContactPoint", "telephone": "+7 (495) 187-48-04", "contactType": "sales", "areaServed": "RU", "availableLanguage": "ru"},
    "sameAs": ["https://t.me/Franmer_Expo",
               "https://max.ru/u/f9LHodD0cOL2Ip9S5RCrnpbHGJflEOG01QzcPxIX8SYpIDZP9cIlCNpHIZs",
               "https://yandex.ru/maps/org/kompozitnyye_basseyny_franmer/231972252928/"]
}
MARK_A, MARK_B = "<!--geo:start-->", "<!--geo:end-->"

def ld(obj):
    return '<script type="application/ld+json">' + json.dumps(obj, ensure_ascii=False) + "</script>"

def read(p): return open(os.path.join(REPO, p), encoding="utf-8").read()
def write(p, t): open(os.path.join(REPO, p), "w", encoding="utf-8").write(t)

def blocks(t):
    return re.findall(r'<script type="application/ld\+json">(.*?)</script>', t, re.S)

def drop_types(t, types):
    """убрать старые блоки разметки этих типов (заменяем единым)"""
    def rep(m):
        try: o = json.loads(m.group(1))
        except Exception: return m.group(0)
        return "" if o.get("@type") in types else m.group(0)
    return re.sub(r'<script type="application/ld\+json">(.*?)</script>', rep, t, flags=re.S)

def strip_old(t):
    return re.sub(re.escape(MARK_A) + ".*?" + re.escape(MARK_B), "", t, flags=re.S)

def add_head(t, s):
    return t.replace("</head>", MARK_A + s + MARK_B + "</head>", 1)

def qa_section(title, pairs):
    items = "".join(f'<div><dt>{html.escape(q)}</dt><dd>{html.escape(a)}</dd></div>' for q, a in pairs)
    return (f'{MARK_A}<section class="sec geo-brief"><div class="wrap"><h2>{html.escape(title)}</h2>'
            f'<dl class="specs geo-qa">{items}</dl></div></section>{MARK_B}')

def faq_ld(pairs, url):
    return {"@context": "https://schema.org", "@type": "FAQPage", "url": url,
            "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in pairs]}

CONTACT = "Офис продаж: Киевское шоссе, 22-й км, БЦ «Румянцево», корпус Г, 2-й этаж, павильон 308Г; уличный шоурум в «Империал Гарден». Телефон +7 (495) 187-48-04, пн–сб 10:00–21:00, вс 10:00–20:00."

def do_index():
    p = "index.html"; t = strip_old(read(p))
    t = drop_types(t, {"Organization", "LocalBusiness", "HomeAndConstructionBusiness"})
    pairs = [
        ("Чем занимается FRANMER?", "Производство и установка композитных бассейнов под ключ в Москве и Московской области: проект, строительство, доставка, монтаж и запуск, обучение и сервис."),
        ("Сколько лет компании?", "Больше 20 лет. За это время команда FRANMER установила больше 3000 бассейнов."),
        ("Сколько моделей и сколько стоят?", "119 моделей бассейнов и купелей с полной ценой чаши на сайте: например, Ален 4,66 × 2,66 м — 1 037 265 ₽, Орлеан 9,0 × 3,7 м — 2 791 572 ₽."),
        ("За сколько дней устанавливают?", "Под ключ за 8–14 дней."),
        ("Какая гарантия?", "До 35 лет на корпус чаш FRANMER PRIME."),
        ("Где посмотреть бассейны в Москве?", CONTACT),
    ]
    sec = qa_section("FRANMER коротко", pairs)
    t = t.replace('<section class="sec', sec + '<section class="sec', 1) if False else t
    # блок ставим перед разделом «Вопросы и ответы»
    i = t.find("Вопросы и ответы")
    j = t.rfind("<section", 0, i)
    t = t[:j] + sec + t[j:]
    def fix_faq(mm):
        o = json.loads(mm.group(1))
        if o.get("@type") != "FAQPage": return mm.group(0)
        o["mainEntity"] = faq_ld(pairs, "")["mainEntity"] + o["mainEntity"]
        return ld(o)
    t = re.sub(r'<script type="application/ld\+json">(.*?)</script>', fix_faq, t, flags=re.S)
    t = add_head(t, ld(ORG))
    write(p, t)

def do_about():
    p = "o-kompanii/index.html"; t = strip_old(read(p))
    t = drop_types(t, {"Organization", "LocalBusiness", "HomeAndConstructionBusiness"})
    pairs = [
        ("Кто такой FRANMER?", "Компания, которая производит и устанавливает композитные бассейны под ключ в Москве и Московской области. Работаем больше 20 лет."),
        ("Где производство?", "Завод FRANMER: производственная мощность 3 500 бассейнов в год, сертификация ISO 9001:2015, свой отдел контроля качества и лаборатория."),
        ("Кто строит и монтирует?", "Свои строительные бригады, проект от 17 000 ₽, доставка любой модели за 5–14 дней."),
        ("Как связаться?", CONTACT),
    ]
    sec = qa_section("Коротко о FRANMER", pairs)
    i = t.find("5 фактов о"); j = t.rfind("<section", 0, i)
    t = t[:j] + sec + t[j:]
    about = {"@context": "https://schema.org", "@type": "AboutPage", "url": "https://franmerpools.ru/o-kompanii/", "name": "О компании FRANMER", "mainEntity": {"@id": ORG_ID}}
    t = add_head(t, ld(ORG) + ld(about) + ld(faq_ld(pairs, "https://franmerpools.ru/o-kompanii/")))
    write(p, t)

def do_model(slug):
    p = f"katalog/{slug}/index.html"; t = strip_old(read(p))
    prod = None
    for b in blocks(t):
        o = json.loads(b)
        if o.get("@type") == "Product": prod = o
    if not prod: print("нет Product:", slug); return
    name = prod["name"]; props = {x["name"]: x["value"] for x in prod.get("additionalProperty", [])}
    price = prod.get("offers", {}).get("price")
    m = re.search(r"Установлен[оа]? (\d+) бассейн", t)
    pairs = []
    if price:
        pr = f"{int(price):,}".replace(",", " ")
        pairs.append((f"Сколько стоит бассейн {name}?", f"Цена чаши {name} — {pr} ₽, это полная цена чаши без скидок. Монтаж, оборудование и работы под ключ считаются отдельно, расчёт по телефону +7 (495) 187-48-04."))
    size = ", ".join(f"{k.lower()} {v}" for k, v in props.items() if v and v != "—")
    if size: pairs.append((f"Какие размеры у бассейна {name}?", f"{name}: {size}."))
    if m: pairs.append((f"Сколько бассейнов {name} установлено?", f"По карте проектов FRANMER — {m.group(1)}."))
    if "35 лет гарантии на корпус" in t:
        pairs.append(("Какая гарантия на чашу?", "35 лет на корпус бассейнов марки FRANMER®."))
    pairs.append((f"Где посмотреть и заказать {name} в Москве?", CONTACT))
    # Product: связываем с компанией
    prod["sku"] = slug; prod["category"] = "Композитный бассейн"
    prod["manufacturer"] = {"@id": ORG_ID}
    if "offers" in prod:
        prod["offers"]["seller"] = {"@id": ORG_ID}
        prod["offers"]["itemCondition"] = "https://schema.org/NewCondition"
        prod["offers"]["url"] = prod.get("url")
    t = drop_types(t, {"Product"})
    sec = qa_section(f"Коротко о бассейне {name}", pairs)
    i = t.find("Покрытия и опции"); j = t.rfind("<section", 0, i)
    t = t[:j] + sec + t[j:]
    # FAQ: вопросы о модели первыми, общие оставляем
    def fix_faq(mm):
        o = json.loads(mm.group(1))
        if o.get("@type") != "FAQPage": return mm.group(0)
        o["mainEntity"] = faq_ld(pairs, "")["mainEntity"] + o["mainEntity"]
        return ld(o)
    t2 = re.sub(r'<script type="application/ld\+json">(.*?)</script>', fix_faq, t, flags=re.S)
    if t2 == t: t2 = add_head(t2, ld(faq_ld(pairs, prod.get("url", ""))))
    t = add_head(t2, ld(ORG) + ld(prod))
    write(p, t)

for a in sys.argv[2:]:
    if a == "index": do_index()
    elif a == "o-kompanii": do_about()
    elif a.startswith("katalog/"): do_model(a.split("/")[1])
print("ok")
