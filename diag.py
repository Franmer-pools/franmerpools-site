import asyncio,json
from playwright.async_api import async_playwright
JS='''()=>{const c=document.getElementById('figma-desktop');const out=[];
[].forEach.call(c.querySelectorAll('*'),el=>{if(el.offsetParent!==c)return;if(el.offsetTop<32500)return;
const cs=getComputedStyle(el);out.push([el.tagName,el.dataset.nodeId||el.className.toString().slice(0,40),el.offsetTop,el.offsetHeight,el.offsetWidth,cs.backgroundColor,cs.zIndex])});
const s=document.querySelector('.fr-seo');return {items:out.slice(0,120),canvasH:c.style.height,shellH:document.getElementById('figma-desktop-shell').style.height,seo:s?[s.parentNode.id,s.style.top,s.offsetHeight,s.className]:null}}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); res={}
        for name,url in [('our','http://localhost:8765/'),('lp','https://franmerpools.ru/lp/')]:
            pg=await b.new_page(viewport={'width':1920,'height':945})
            await pg.route('**/envybox.io/**',lambda r: r.abort())
            await pg.goto(url,wait_until='networkidle',timeout=120000); await pg.wait_for_timeout(4000)
            res[name]=await pg.evaluate(JS)
        json.dump(res,open('out/diag.json','w'),ensure_ascii=False,indent=0)
asyncio.run(main())
