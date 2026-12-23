import asyncio,json,os,sys
from playwright.async_api import async_playwright
os.makedirs('out',exist_ok=True)
URL=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8765/'
TAG=sys.argv[2] if len(sys.argv)>2 else 'a'
FIND="""()=>{const W=innerWidth,res=[];
function clipped(e){for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const s=getComputedStyle(p);if(/(auto|scroll|hidden|clip)/.test(s.overflowX)){const r=p.getBoundingClientRect();if(r.right<=W+1&&r.left>=-1)return true}}return false}
for(const e of document.querySelectorAll('body *')){const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden'||s.position==='fixed')continue;if((r.right>W+1||r.left<-1)&&!clipped(e)){let p=e.parentElement,anc=false;for(;p&&p!==document.body;p=p.parentElement){const q=p.getBoundingClientRect();if((q.right>W+1||q.left<-1)&&!clipped(p)){anc=true;break}}if(!anc)res.push({tag:e.tagName,id:e.id,cls:(e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className||'').toString().slice(0,80),node:e.getAttribute('data-node-id'),left:Math.round(r.left),right:Math.round(r.right),w:Math.round(r.width),top:Math.round(r.top+scrollY),txt:(e.textContent||'').trim().slice(0,40)})}}
const h=getComputedStyle(document.documentElement),b=getComputedStyle(document.body);
return {W,docSW:document.documentElement.scrollWidth,bodySW:document.body.scrollWidth,htmlOX:h.overflowX,bodyOX:b.overflowX,items:res.slice(0,25)}}"""
async def main():
    rep={}
    async with async_playwright() as p:
        for eng in ['chromium','webkit']:
            b=await getattr(p,eng).launch()
            for w in [360,390,402,430]:
                ctx=await b.new_context(viewport={'width':w,'height':844},is_mobile=(eng=='chromium'),has_touch=True,locale='ru-RU',device_scale_factor=2)
                pg=await ctx.new_page()
                await pg.goto(URL,wait_until='load',timeout=120000); await pg.wait_for_timeout(5000)
                await pg.evaluate("()=>{const c=[...document.querySelectorAll('button')].find(b=>/Понятно/.test(b.textContent));if(c)c.click()}")
                H=await pg.evaluate("document.documentElement.scrollHeight")
                for y in range(0,H,700):
                    await pg.evaluate(f"scrollTo(0,{y})"); await pg.wait_for_timeout(120)
                await pg.evaluate("scrollTo(0,0)"); await pg.wait_for_timeout(800)
                r=await pg.evaluate(FIND)
                # try to scroll sideways
                r['scrollXmax']=await pg.evaluate("()=>{scrollTo(5000,0);const x=scrollX;scrollTo(0,0);return x}")
                rep[f'{eng}-{w}']=r
                if eng=='webkit' and w==390:
                    await pg.evaluate("scrollTo(5000,0)"); await pg.wait_for_timeout(500)
                    await pg.screenshot(path=f'out/side-{TAG}-{w}.png',animations='disabled')
                await ctx.close()
            await b.close()
    json.dump(rep,open(f'out/side-{TAG}.json','w'),ensure_ascii=False,indent=1)
asyncio.run(main())
