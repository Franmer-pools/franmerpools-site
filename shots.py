import sys,asyncio,json
from playwright.async_api import async_playwright
jobs=[('our','http://localhost:8765/'),('lp','https://franmerpools.ru/lp/')]
sizes=[(1920,945),(1440,900),(390,844)]
async def main():
    res={}
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
        for name,url in jobs:
            for w,h in sizes:
                ctx=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,is_mobile=w<600,has_touch=w<600,locale='ru-RU')
                pg=await ctx.new_page(); errs=[]
                pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
                pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
                pg.on('requestfailed',lambda r: errs.append('FAIL '+r.url))
                await pg.route('**/envybox.io/**',lambda r: r.abort())
                try: await pg.goto(url,wait_until='networkidle',timeout=120000)
                except Exception as e: errs.append('GOTO '+str(e))
                await pg.wait_for_timeout(3000)
                hgt=await pg.evaluate('document.documentElement.scrollHeight')
                for y in range(0,hgt,h//2): await pg.evaluate(f'window.scrollTo(0,{y})'); await pg.wait_for_timeout(150)
                await pg.evaluate('window.scrollTo(0,0)'); await pg.wait_for_timeout(1500)
                await pg.screenshot(path=f'out/{name}-{w}.png',full_page=True)
                res[f'{name}-{w}']={'height':hgt,'errors':errs[:40]}
                await ctx.close()
        await b.close()
    json.dump(res,open('out/report.json','w'),ensure_ascii=False,indent=1)
asyncio.run(main())
