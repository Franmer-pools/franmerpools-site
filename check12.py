import asyncio,json,os
from playwright.async_api import async_playwright
os.makedirs('out',exist_ok=True)
SITES={'stanet':'http://localhost:8766'}
async def main():
    rep={}
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for tag,base in SITES.items():
            for w,h,blk in [(1920,1000,False),(1280,800,False),(390,844,True)]:
                if tag=='bylo' and blk: continue
                ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=w<600,has_touch=w<600,device_scale_factor=2 if w<600 else 1,locale='ru-RU')
                pg=await ctx.new_page()
                if blk: await pg.route('**/yandex.ru/**',lambda r: r.abort())
                await pg.goto(base+'/',wait_until='load',timeout=120000); await pg.wait_for_timeout(5000)
                await pg.evaluate("()=>{const b=[...document.querySelectorAll('button')].find(b=>/Понятно/.test(b.textContent));if(b)b.click()}")
                sel='.franmer-reviews-desktop' if w>=1200 else '#app .franmer-reviews-mobile'
                el=await pg.query_selector(sel+' .franmer-review-texts') or await pg.query_selector(sel)
                key=f'{tag}-{w}'+('-blk' if blk else '')
                if el:
                    await el.scroll_into_view_if_needed(); await pg.wait_for_timeout(9000)
                    bb=await el.bounding_box()
                    r=await pg.evaluate("(s)=>{const e=document.querySelector(s);const n=e?.nextElementSibling;const q=x=>{const b=x?.getBoundingClientRect();return b?[Math.round(b.top+scrollY),Math.round(b.height)]:null};return {wrap:q(e),texts:q(e?.querySelector('.franmer-review-texts')),live:q(e?.querySelector('.fr-ya-live')),next:n?[n.className,q(n)]:null,docW:document.documentElement.scrollWidth}}",sel)
                    rep[key]=r
                    try:
                     tt=r["texts"] or r["wrap"]
                     if w>=1200:
                         await pg.evaluate(f"scrollTo(0,{tt[0]+250})"); await pg.wait_for_timeout(2500); await pg.screenshot(path=f'out/y-{key}.png',timeout=90000)
                     else:
                         await pg.screenshot(path=f'out/y-{key}.png',full_page=True,clip={'x':0,'y':max(0,tt[0]-20),'width':w,'height':min(tt[1]+40,1400)},timeout=90000)
                    except Exception as e: rep[key+'-shot']=str(e)[:120]
                else: rep[key]='no block'
                await ctx.close()
    json.dump(rep,open('out/y.json','w'),ensure_ascii=False,indent=1)
asyncio.run(main())
