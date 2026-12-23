import asyncio,json,os,sys
from playwright.async_api import async_playwright
os.makedirs('out',exist_ok=True)
SITES={'bylo':'http://localhost:8765','stanet':'http://localhost:8766'}
MEAS="""()=>{const r=e=>{if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.left),Math.round(b.top),Math.round(b.width),Math.round(b.height),getComputedStyle(e).display,getComputedStyle(e).visibility]};
const ids=['141:266','141:270','fr-pavilony','141:269','141:271','141:272','141:268'];
const o={W:innerWidth,docW:document.documentElement.scrollWidth};
ids.forEach(i=>o[i]=r(document.querySelector(`[data-node-id="${i}"]`)));
o.txt=ids.map(i=>document.querySelector(`[data-node-id="${i}"]`)?.textContent);
o.hot=[...document.querySelectorAll('a.figma-hotspot')].slice(0,8).map(a=>[a.getAttribute('aria-label'),a.style.left,a.style.width]);
o.figmaNav=r(document.querySelector('.figma-nav'));o.figmaNavA=[...document.querySelectorAll('.figma-nav a')].map(a=>[a.textContent,r(a)]);
o.menu=[...document.querySelectorAll('nav.menu a')].map(a=>[a.textContent,r(a)]);
o.frmenu=[...document.querySelectorAll('nav.fr-menu a')].map(a=>a.textContent);
return o}"""
async def main():
    rep={}
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for tag,base in SITES.items():
            for page,ws in [('/',[(1920,1000),(1440,900),(1280,800),(390,844)]),('/kontakty/',[(1920,1000),(1280,800),(390,844)])]:
                for w,h in ws:
                    ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=w<600,has_touch=w<600,locale='ru-RU')
                    pg=await ctx.new_page()
                    await pg.goto(base+page,wait_until='load',timeout=120000); await pg.wait_for_timeout(5000)
                    key=f"{tag}-{'home' if page=='/' else 'kont'}-{w}"
                    rep[key]=await pg.evaluate(MEAS)
                    clip={'x':0,'y':0,'width':w,'height':min(h,140 if w>600 else 120)}
                    await pg.screenshot(path=f'out/m-{key}.png',clip=clip)
                    if w<600 and page=='/':
                        await pg.screenshot(path=f'out/m-{key}-full1.png')
                        # open round menu
                        await pg.evaluate("()=>{const b=document.querySelector('.fr-menu-btn,[aria-controls=\"fr-menu\"],.fr-burger');if(b)b.click()}"); await pg.wait_for_timeout(800)
                        await pg.screenshot(path=f'out/m-{key}-menu.png')
                    if w>=1200 and page=='/':
                        await pg.mouse.move(*[0,0]);
                        hv=await pg.query_selector('a.figma-hotspot[aria-label="Павильоны"]')
                        if hv:
                            await hv.hover(); await pg.wait_for_timeout(400); await pg.screenshot(path=f'out/m-{key}-hover.png',clip=clip)
                    await ctx.close()
    json.dump(rep,open('out/m.json','w'),ensure_ascii=False,indent=1)
asyncio.run(main())
