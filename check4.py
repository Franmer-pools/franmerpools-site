import asyncio,json,os,re,urllib.request
from playwright.async_api import async_playwright
os.makedirs('out',exist_ok=True)
BASE='https://franmerpools.ru'
def get(u):
    try:
        r=urllib.request.urlopen(urllib.request.Request(BASE+u,headers={'User-Agent':'Mozilla/5.0 Chrome/120'}),timeout=60); return r.status,r.read().decode('utf-8','replace')
    except urllib.error.HTTPError as e: return e.code,''
    except Exception as e: return str(e),''
rep={}
s,h=get('/'); rep['home']=[s,len(h),h.count('class="mcard"'),'fr-more' in h,'application/ld+json' in h,'geo:start' in h, re.search(r'<title>(.*?)</title>',h).group(1) if '<title>' in h else None]
for u in ['/katalog/','/katalog/alen/','/katalog/korsika/','/uslugi/','/o-kompanii/','/montazh/' ,'/kontakty/','/otzyvy/','/voprosy/','/sitemap.xml','/robots.txt','/lp/','/ui/fr-nashe.js?v=2','/ui/app.js','/net-takoy-stranicy-123/']:
    s,b=get(u); rep[u]=[s,len(b),'application/ld+json' in b, (re.search(r'class="pr">([^<]+)',b) or re.search(r'(\d[\d\s\u00a0]{5,}\s?₽)',b) or [None,None])[1] if b else None]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for w,h in [(390,844),(1440,900),(1920,945)]:
            ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=w<600,has_touch=w<600,locale='ru-RU')
            pg=await ctx.new_page(); errs=[]
            pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
            pg.on('response',lambda r: errs.append('HTTP%d %s'%(r.status,r.url)) if r.status>=400 and 'franmerpools' in r.url else None)
            await pg.goto(BASE+'/',wait_until='load',timeout=120000); await pg.wait_for_timeout(7000)
            await pg.screenshot(path=f'out/live-first-{w}.png',timeout=60000,animations='disabled')
            await pg.evaluate("()=>{const c=[...document.querySelectorAll('button')].find(b=>/Понятно/.test(b.textContent));if(c)c.click()}")
            r={'h':await pg.evaluate('document.documentElement.scrollHeight')}
            await pg.click('.fr-burger'); await pg.wait_for_timeout(700)
            r['menu']=await pg.evaluate("()=>!document.getElementById('fr-menu').hidden")
            await pg.screenshot(path=f'out/live-menu-{w}.png',timeout=60000,animations='disabled')
            await pg.click('.fr-burger'); await pg.wait_for_timeout(500)
            await pg.evaluate("()=>{const e=document.querySelector('#vse-modeli');scrollTo(0,e.getBoundingClientRect().top+scrollY-20)}"); await pg.wait_for_timeout(1200)
            await pg.screenshot(path=f'out/live-closed-{w}.png',timeout=60000,animations='disabled')
            await pg.click('#vse-modeli .fr-open'); await pg.wait_for_timeout(2500)
            r['cards']=await pg.evaluate("()=>[...document.querySelectorAll('#fr-more-models .mcard')].filter(e=>e.offsetParent).length")
            await pg.evaluate("()=>{const e=document.querySelector('#vse-modeli');scrollTo(0,e.getBoundingClientRect().top+scrollY-20)}"); await pg.wait_for_timeout(1500)
            await pg.screenshot(path=f'out/live-open-{w}.png',timeout=60000,animations='disabled')
            await pg.click('#otzyvy-vse .fr-open'); await pg.wait_for_timeout(4000)
            r['revOpen']=await pg.evaluate("()=>!document.getElementById('fr-more-revs').hidden && !!document.querySelector('#fr-more-revs iframe[src*=\"yandex\"]')")
            r['foot']=await pg.evaluate("""()=>{const s=document.querySelector('.fr-seo').getBoundingClientRect();let f=document.querySelector('#figma-desktop [data-node-id="460:1046"]')||document.querySelector('#app > footer, #app .footer');const q=f.getBoundingClientRect();return [Math.round(s.bottom+scrollY),Math.round(q.top+scrollY)]}""")
            r['err']=errs[:15]; rep[f'live-{w}']=r; await ctx.close()
        for u,n in [('/katalog/alen/','model'),('/uslugi/','uslugi'),('/lp/','lp')]:
            ctx=await b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,locale='ru-RU'); pg=await ctx.new_page()
            await pg.route('**/envybox.io/**',lambda r: r.abort())
            await pg.goto(BASE+u,wait_until='load',timeout=120000); await pg.wait_for_timeout(5000)
            await pg.screenshot(path=f'out/live-{n}-390.png',timeout=60000,animations='disabled'); await ctx.close()
    json.dump(rep,open('out/check4.json','w'),ensure_ascii=False,indent=1)
asyncio.run(main())
