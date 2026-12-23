import asyncio,json,os,sys
from playwright.async_api import async_playwright
os.makedirs('out',exist_ok=True)
URL=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8765/'
TAG=sys.argv[2] if len(sys.argv)>2 else 'a'
FIND="""()=>{const W=innerWidth,de=document.documentElement;
const rails=[...document.querySelectorAll('.franmer-photo-window,.site-catalog-rail,.franmer-story-rail')].map(r=>{const b=r.scrollLeft;r.scrollLeft=200;const a=r.scrollLeft;r.scrollLeft=b;return [r.className.split(' ')[0],r.scrollWidth>r.clientWidth,a>0]});
return {W,docSW:de.scrollWidth,bodySW:document.body.scrollWidth,rails}}"""
async def main():
    rep={}
    async with async_playwright() as p:
        for eng in ['chromium','webkit']:
            b=await getattr(p,eng).launch()
            for w in [360,390,402,430]:
                ctx=await b.new_context(viewport={'width':w,'height':844},is_mobile=(eng=='chromium'),has_touch=True,locale='ru-RU',device_scale_factor=2)
                pg=await ctx.new_page()
                await pg.goto(URL,wait_until='domcontentloaded',timeout=120000); await pg.wait_for_timeout(5000)
                await pg.evaluate("()=>{const c=[...document.querySelectorAll('button')].find(b=>/Понятно/.test(b.textContent));if(c)c.click()}")
                H=await pg.evaluate("document.documentElement.scrollHeight")
                for y in range(0,H,700):
                    await pg.evaluate(f"scrollTo(0,{y})"); await pg.wait_for_timeout(120)
                await pg.evaluate("scrollTo(0,0)"); await pg.wait_for_timeout(800)
                r=await pg.evaluate(FIND)
                # try to scroll sideways
                r['scrollXmax']=await pg.evaluate("()=>{scrollTo(5000,0);const x=scrollX;scrollTo(0,0);return x}")
                rep[f'{eng}-{w}']=r
                if eng=='webkit' and w in (360,390,430):
                    await pg.evaluate("scrollTo(5000,0)"); await pg.wait_for_timeout(500)
                    
                    try: await pg.screenshot(path=f'out/side-{TAG}-{w}.png',animations='disabled',timeout=60000)
                    except Exception as e: rep[f'shot-{w}']=str(e)[:100]
                await ctx.close()
            await b.close()
    json.dump(rep,open(f'out/side-{TAG}.json','w'),ensure_ascii=False,indent=1)
asyncio.run(main())
