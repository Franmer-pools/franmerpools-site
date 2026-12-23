import asyncio,json,os,sys
from playwright.async_api import async_playwright
os.makedirs('out',exist_ok=True)
BASE=sys.argv[1]; TAG=sys.argv[2]
INFO="""()=>{const q=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return [Math.round(r.left),Math.round(r.top+scrollY),Math.round(r.width),Math.round(r.height)]};
const f=document.querySelector('.franmer-office-map');
return {W:innerWidth,docH:document.documentElement.scrollHeight,docW:document.documentElement.scrollWidth,visit:q('.franmer-visit'),contacts:q('.contacts-section'),map:q('.contacts-map'),card:q('.contacts-card'),openBtn:q('.contacts-map-open'),fallback:q('.contacts-map-fallback'),iframeLoaded:f&&f.classList.contains('is-loaded'),iframeOpacity:f&&getComputedStyle(f).opacity,footer:q('footer')}}"""
async def main():
    rep={}
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for w,h in [(1920,1000),(1440,900),(1280,800),(390,844)]:
            for mode in ['ok','blocked']:
                ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=w<600,has_touch=w<600,locale='ru-RU')
                pg=await ctx.new_page()
                if mode=='blocked':
                    await pg.route('**/*yandex.ru/map-widget/**',lambda r: r.abort())
                await pg.goto(BASE+'/kontakty/',wait_until='domcontentloaded',timeout=120000)
                await pg.wait_for_timeout(4000)
                await pg.evaluate("()=>{const c=[...document.querySelectorAll('button')].find(b=>/Понятно/.test(b.textContent));if(c)c.click()}")
                await pg.evaluate("()=>document.querySelector('.contacts-section').scrollIntoView()"); await pg.wait_for_timeout(7000)
                r=await pg.evaluate(INFO); rep[f'{w}-{mode}']=r
                try:
                    await pg.screenshot(path=f'out/k-{TAG}-{w}-{mode}.png',timeout=60000)
                    if mode=='ok':
                        await pg.evaluate("()=>document.querySelector('.franmer-visit').scrollIntoView()"); await pg.wait_for_timeout(2500)
                        await pg.screenshot(path=f'out/k-{TAG}-{w}-visit.png',timeout=60000)
                        if w in (1920,390): await pg.screenshot(path=f'out/k-{TAG}-{w}-full.png',full_page=True,timeout=90000)
                except Exception as e: r['shotErr']=str(e)[:120]
                await ctx.close()
    json.dump(rep,open(f'out/k-{TAG}.json','w'),ensure_ascii=False,indent=1)
asyncio.run(main())
