import asyncio,json,os,sys
from playwright.async_api import async_playwright
os.makedirs('out',exist_ok=True)
URL=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8765/'
TAG=sys.argv[2] if len(sys.argv)>2 else 'a'
FIND="""()=>{const W=innerWidth,res=[];
const de=document.documentElement;
function inScroller(e){for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const q=getComputedStyle(p);if(/(auto|scroll|hidden|clip)/.test(q.overflowX)){const r=p.getBoundingClientRect();if(r.right<=W+2&&r.left>=-2)return true}}return false}
for(const e of document.querySelectorAll('body *')){const r=e.getBoundingClientRect();const s=getComputedStyle(e);if(s.display==='none'||inScroller(e))continue;
 const sw=e.scrollWidth, cw=e.clientWidth;
 if(r.right>W+2||r.left<-2||(sw>cw+2&&!/(auto|scroll)/.test(s.overflowX))){
  const chain=[];for(let p=e;p&&p!==de;p=p.parentElement){const q=getComputedStyle(p);chain.push((p.id?'#'+p.id:p.tagName.toLowerCase()+(p.classList[0]?'.'+p.classList[0]:''))+'['+q.overflowX+','+q.position+(q.transform!=='none'?',tf':'')+']')}
  res.push({tag:e.tagName,id:e.id,cls:(typeof e.className==='string'?e.className:'').slice(0,60),node:e.getAttribute('data-node-id'),pos:s.position,ox:s.overflowX,left:Math.round(r.left),right:Math.round(r.right),w:Math.round(r.width),h:Math.round(r.height),sw,cw,top:Math.round(r.top+scrollY),chain:chain.slice(0,8).join(' < ')})}}
res.sort((x,y)=>Math.max(y.right,y.sw)-Math.max(x.right,x.sw));
const kids=[...document.querySelectorAll('#app > *, body > *')].map(k=>{const r=k.getBoundingClientRect();return [(k.id||k.tagName+'.'+(k.classList[0]||'')),Math.round(r.left),Math.round(r.right),k.scrollWidth,getComputedStyle(k).overflowX,getComputedStyle(k).position]}).filter(x=>x[2]>W+2||x[3]>W+2||x[1]<-2);
return {kids,W,docSW:de.scrollWidth,bodySW:document.body.scrollWidth,htmlOX:getComputedStyle(de).overflowX,bodyOX:getComputedStyle(document.body).overflowX,vv:visualViewport.width,items:res.slice(0,12)}}"""
async def main():
    rep={}
    async with async_playwright() as p:
        for eng in ['webkit']:
            b=await getattr(p,eng).launch()
            for w in [390]:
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
