import asyncio,json,os
from playwright.async_api import async_playwright
os.makedirs('out',exist_ok=True)
B='https://franmerpools.ru'
async def main():
    rep={}
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for page,tag in [('/','home'),('/katalog/dlya-dachi/orlean/','orlean')]:
            for w,h in [(1920,1000),(390,844)]:
                ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=w<600,has_touch=w<600,locale='ru-RU')
                pg=await ctx.new_page()
                try:
                    await pg.goto(B+page+'?v=m1',wait_until='domcontentloaded',timeout=120000); await pg.wait_for_timeout(9000)
                except Exception as e: rep[f'{tag}-{w}-err']=str(e)[:150]
                r=await pg.evaluate("""()=>({docW:document.documentElement.scrollWidth,
 top:[...document.querySelectorAll('[data-node-id="141:270"],[data-node-id="fr-pavilony"]')].map(e=>[e.textContent,Math.round(e.getBoundingClientRect().left)]),
 menu:[...document.querySelectorAll('nav.menu a, nav.fr-menu a')].slice(0,3).map(a=>a.textContent),
 hot:[...document.querySelectorAll('a.figma-hotspot')].slice(1,3).map(a=>[a.getAttribute('aria-label'),a.getAttribute('href')])})""")
                rep[f'{tag}-{w}']=r
                try:
                    await pg.screenshot(path=f'out/live-{tag}-{w}.png',clip={'x':0,'y':0,'width':w,'height':150 if w>600 else 120},timeout=60000)
                    if w<600:
                        await pg.evaluate("()=>{const b=document.querySelector('.fr-menu-btn,[aria-controls=\"fr-menu\"],.fr-burger,button.burger');if(b)b.click()}"); await pg.wait_for_timeout(900)
                        await pg.screenshot(path=f'out/live-{tag}-{w}-menu.png',timeout=60000)
                except Exception as e: rep[f'{tag}-{w}-shot']=str(e)[:150]
                await ctx.close()
    json.dump(rep,open('out/live-menu.json','w'),ensure_ascii=False,indent=1)
asyncio.run(main())
