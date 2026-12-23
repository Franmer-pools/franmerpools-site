import asyncio,json
from playwright.async_api import async_playwright
async def main():
    r={}
    async with async_playwright() as p:
        b=await p.webkit.launch(); ctx=await b.new_context(viewport={'width':390,'height':844},has_touch=True,device_scale_factor=2,locale='ru-RU'); pg=await ctx.new_page()
        await pg.goto('https://franmerpools.ru/',wait_until='domcontentloaded',timeout=120000); await pg.wait_for_timeout(5000)
        await pg.evaluate("()=>{const c=[...document.querySelectorAll('button')].find(b=>/Понятно/.test(b.textContent));if(c)c.click()}")
        r['cartIcon']=await pg.evaluate("()=>[...document.querySelectorAll('a,button')].filter(e=>/корзин/i.test((e.getAttribute('aria-label')||'')+e.textContent+(e.href||''))&&e.offsetParent).length")
        r['menuBtn']=await pg.evaluate("()=>{const e=document.querySelector('.fr-burger,[class*=burger],[aria-label*=еню]');return e?[e.className,e.getAttribute('aria-label'),!!e.offsetParent]:null}")
        
        try: await pg.screenshot(path='out/live-top-390.png',timeout=60000)
        except Exception: pass
        try:
            await pg.click('.fr-burger,[class*=burger],[aria-label*=еню]',timeout=5000); await pg.wait_for_timeout(1500)
            await pg.screenshot(path='out/live-menu-390.png',timeout=60000); r['menuOpened']=True
        except Exception as e: r['menuErr']=str(e)[:200]
        json.dump(r,open('out/menu.json','w'),ensure_ascii=False)
asyncio.run(main())
