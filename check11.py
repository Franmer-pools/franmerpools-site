import asyncio,json,os
from playwright.async_api import async_playwright
os.makedirs('out',exist_ok=True)
async def main():
    rep={}
    async with async_playwright() as p:
        dev=p.devices['iPhone 13']
        b=await p.webkit.launch()
        ctx=await b.new_context(**dev,locale='ru-RU')
        pg=await ctx.new_page()
        bad=[]
        pg.on('response',lambda r: bad.append([r.status,r.url]) if r.request.resource_type in ('image','media') and r.status>=400 else None)
        pg.on('requestfailed',lambda r: bad.append(['failed',r.url,r.failure]) if r.resource_type in ('image','media') else None)
        await pg.goto('https://franmerpools.ru/?g=960',wait_until='load',timeout=120000); await pg.wait_for_timeout(6000)
        await pg.evaluate("()=>{const b=[...document.querySelectorAll('button')].find(b=>/Понятно/.test(b.textContent));if(b)b.click()}")
        g=await pg.query_selector('.franmer-photo-rail, .franmer-photo-window')
        if g:
            await g.scroll_into_view_if_needed(); await pg.wait_for_timeout(4000)
            await pg.screenshot(path='out/g-iphone-gallery.png')
        rep['gallery']=await pg.evaluate("()=>[...document.querySelectorAll('img.franmer-gallery-photo')].map(i=>[i.currentSrc.split('/').pop(),i.complete,i.naturalWidth])")
        H=await pg.evaluate('document.documentElement.scrollHeight')
        y=0
        while y<H:
            await pg.evaluate(f'scrollTo(0,{y})'); await pg.wait_for_timeout(350); y+=600
            H=await pg.evaluate('document.documentElement.scrollHeight')
        await pg.wait_for_timeout(3000)
        rep['brokenDom']=await pg.evaluate("()=>[...document.images].filter(i=>i.complete&&i.naturalWidth===0&&(i.currentSrc||i.src)).map(i=>(i.currentSrc||i.src)).filter((v,k,a)=>a.indexOf(v)===k)")
        rep['bad']=bad; rep['H']=H
        await ctx.close()
    json.dump(rep,open('out/g-iphone.json','w'),ensure_ascii=False,indent=1)
asyncio.run(main())
