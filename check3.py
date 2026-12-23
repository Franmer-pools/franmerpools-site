import asyncio,json,os
from playwright.async_api import async_playwright
os.makedirs('out',exist_ok=True)
FOOT="""()=>{const s=document.querySelector('.fr-seo').getBoundingClientRect();let f=document.querySelector('#figma-desktop [data-node-id="460:1046"]')||document.querySelector('#app > footer, #app .footer');const r=f?f.getBoundingClientRect():null;return {seoTop:s.top+scrollY,seoBottom:s.bottom+scrollY,footTop:r?r.top+scrollY:null,docH:document.documentElement.scrollHeight}}"""
async def shot(pg,name,sel,dy=-20):
    await pg.evaluate(f"()=>{{const e=document.querySelector('{sel}');scrollTo(0,e.getBoundingClientRect().top+scrollY+({dy}))}}"); await pg.wait_for_timeout(1200)
    await pg.screenshot(path=f'out/{name}.png',timeout=60000,animations='disabled')
async def main():
    rep={}
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for w,h in [(390,844),(1440,900),(1920,945)]:
            ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=w<600,has_touch=w<600,locale='ru-RU')
            pg=await ctx.new_page(); errs=[]
            pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
            pg.on('response',lambda r: errs.append('HTTP%d %s'%(r.status,r.url)) if r.status>=400 else None)
            await pg.goto('http://localhost:8765/',wait_until='networkidle',timeout=120000); await pg.wait_for_timeout(4000)
            await pg.evaluate("()=>{const c=[...document.querySelectorAll('button')].find(b=>/Понятно/.test(b.textContent));if(c)c.click()}")
            r={'closed':await pg.evaluate(FOOT)}
            r['linksInCode']=await pg.evaluate("()=>document.querySelectorAll('#fr-more-models a.mcard[href^=\"/katalog/\"]').length")
            await shot(pg,f'more-closed-{w}','#vse-modeli')
            await pg.click('#vse-modeli .fr-open'); await pg.wait_for_timeout(2500)
            r['openModels']=await pg.evaluate(FOOT)
            r['visibleCards']=await pg.evaluate("()=>[...document.querySelectorAll('#fr-more-models .mcard')].filter(e=>e.offsetParent).length")
            r['btn']=await pg.evaluate("()=>[document.querySelector('#vse-modeli .fr-open').textContent,document.querySelector('#vse-modeli .fr-open').getAttribute('aria-expanded')]")
            await shot(pg,f'more-open-{w}','#vse-modeli')
            await shot(pg,f'more-open-mid-{w}','#fr-more-models .mcard:nth-child(9)')
            await pg.click('#otzyvy-vse .fr-open'); await pg.wait_for_timeout(3500)
            r['openBoth']=await pg.evaluate(FOOT)
            await shot(pg,f'revs-open-{w}','#otzyvy-vse')
            await shot(pg,f'revs-open-b-{w}','#fr-more-revs .vids')
            await pg.evaluate("()=>{const f=document.querySelector('#figma-desktop [data-node-id=\"460:1046\"]')||document.querySelector('#app > footer, #app .footer');scrollTo(0,f.getBoundingClientRect().top+scrollY-500)}"); await pg.wait_for_timeout(1200)
            await pg.screenshot(path=f'out/foot-open-{w}.png',timeout=60000,animations='disabled')
            await pg.click('#vse-modeli .fr-open'); await pg.wait_for_timeout(1200); await pg.click('#otzyvy-vse .fr-open'); await pg.wait_for_timeout(1500)
            r['closedAgain']=await pg.evaluate(FOOT)
            r['err']=errs[:15]
            rep[str(w)]=r; await ctx.close()
    json.dump(rep,open('out/check3.json','w'),ensure_ascii=False,indent=1)
asyncio.run(main())
