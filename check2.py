import asyncio,json,os,urllib.request,urllib.parse
from playwright.async_api import async_playwright
os.makedirs('out/ext',exist_ok=True)
for u in ['https://franmer.ru/img/color/Faraon/фараон.jpg','https://franmer.ru/img/color/Moreon/мореон.jpg']:
    p=urllib.parse.urlparse(u); q=urllib.parse.quote(p.path)
    try:
        d=urllib.request.urlopen(urllib.request.Request('https://franmer.ru'+q,headers={'User-Agent':'Mozilla/5.0 Chrome/120'}),timeout=60).read()
        dest='out/ext/franmer.ru'+p.path; os.makedirs(os.path.dirname(dest),exist_ok=True); open(dest,'wb').write(d); print('GOT',u,len(d))
    except Exception as e: print('ERR',u,e)
EXTRACT='''() => {
 const root=document.getElementById('app'); const out=[]; const seen=new Set();
 root.querySelectorAll('h1,h2,h3,h4,p,li').forEach(el=>{
   if(el.closest('form,dialog,[hidden],button,.fr-seo,nav,footer,script,style')) return;
   const tag=el.tagName.toLowerCase(); const parts=[];const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){if(!n.parentElement.closest('button,[hidden],[aria-hidden="true"]'))parts.push(n.nodeValue)} let txt=parts.join(' ').replace(/\\s+/g,' ').replace(/\\s+([,.!?:;»)%])/g,'$1').replace(/([«(])\\s+/g,'$1').trim();
   if(!txt||txt.length<3||seen.has(tag+txt)) return;
   if(tag!=='li' && el.closest('li')) return;
   if(['p','li'].includes(tag) && el.querySelector('h1,h2,h3,h4,p')) return;
   seen.add(tag+txt); out.push([tag,txt]);
 }); return out; }'''
async def main():
    rep={}
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for w,h in [(390,844),(1920,945),(1440,900)]:
            ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=w<600,has_touch=w<600,locale='ru-RU')
            pg=await ctx.new_page(); errs=[]
            pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
            pg.on('response',lambda r: errs.append('HTTP%d %s'%(r.status,r.url)) if r.status>=400 else None)
            await pg.goto('http://localhost:8765/',wait_until='networkidle',timeout=120000); await pg.wait_for_timeout(3500)
            await pg.screenshot(path=f'out/first-{w}.png',timeout=60000,animations='disabled')
            if w==390:
                items=await pg.evaluate(EXTRACT); rep['static_items']=len(items)
                json.dump(items,open('out/static.json','w'),ensure_ascii=False)
            # stages block
            pos=await pg.evaluate("()=>{const e=document.querySelector('#process-steps')||[...document.querySelectorAll('h2,p')].find(x=>/Реализуем бассейн под ключ/.test(x.textContent));if(!e)return null;const r=e.getBoundingClientRect();return r.top+scrollY}")
            if pos is not None:
                await pg.evaluate(f'window.scrollTo(0,{pos}-120)'); await pg.wait_for_timeout(1500)
                await pg.screenshot(path=f'out/stages-{w}.png',timeout=60000,animations='disabled')
            # popular toggle
            sw=await pg.query_selector('.popular-brand-switch')
            if sw:
                await sw.scroll_into_view_if_needed(); await pg.wait_for_timeout(800)
                card=await sw.evaluate_handle("e=>e.closest('.popular-card')")
                before=await card.evaluate("c=>[c.querySelector('h3')?.textContent,c.querySelector('.popular-price strong')?.textContent,c.dataset.brand]")
                await pg.screenshot(path=f'out/popular-a-{w}.png',timeout=60000,animations='disabled')
                await sw.click(); await pg.wait_for_timeout(800)
                after=await card.evaluate("c=>[c.querySelector('h3')?.textContent,c.querySelector('.popular-price strong')?.textContent,c.dataset.brand]")
                await pg.screenshot(path=f'out/popular-b-{w}.png',timeout=60000,animations='disabled')
                rep[f'toggle-{w}']=[before,after]
            # scroll down: burger
            await pg.evaluate('window.scrollTo(0,2500)'); await pg.wait_for_timeout(800)
            rep[f'burger-{w}']=await pg.evaluate("()=>{const b=document.querySelector('.fr-burger');const r=b.getBoundingClientRect();return [r.left,r.top,r.width,getComputedStyle(b).opacity,getComputedStyle(b).position]}")
            await pg.evaluate('window.scrollTo(0,0)'); await pg.wait_for_timeout(800)
            rep[f'burger0-{w}']=await pg.evaluate("()=>{const b=document.querySelector('.fr-burger');const r=b.getBoundingClientRect();return [r.left,r.top,r.width,getComputedStyle(b).opacity,getComputedStyle(b).position]}")
            hgt=await pg.evaluate('document.documentElement.scrollHeight'); rep[f'height-{w}']=hgt
            for k,off in enumerate([h*3,h*2,h]):
                await pg.evaluate(f'window.scrollTo(0,{hgt}-{off})'); await pg.wait_for_timeout(900)
                await pg.screenshot(path=f'out/bottom{k}-{w}.png',timeout=60000,animations='disabled')
            await pg.evaluate('window.scrollTo(0,0)'); await pg.wait_for_timeout(500)
            await b2click(pg,w)
            rep[f'err-{w}']=errs[:20]
            await ctx.close()
        ctx=await b.new_context(viewport={'width':1920,'height':945},locale='ru-RU'); pg=await ctx.new_page()
        await pg.route('**/envybox.io/**',lambda r: r.abort())
        await pg.goto('https://franmerpools.ru/lp/',wait_until='networkidle',timeout=120000); await pg.wait_for_timeout(3000)
        hgt=await pg.evaluate('document.documentElement.scrollHeight'); rep['lp-height']=hgt
        for k,off in enumerate([945*3,945*2,945]):
            await pg.evaluate(f'window.scrollTo(0,{hgt}-{off})'); await pg.wait_for_timeout(900)
            await pg.screenshot(path=f'out/lpbottom{k}-1920.png',timeout=60000,animations='disabled')
        await ctx.close()
    json.dump(rep,open('out/check2.json','w'),ensure_ascii=False,indent=1)
async def b2click(pg,w):
    await pg.click('.fr-burger'); await pg.wait_for_timeout(500)
    await pg.screenshot(path=f'out/menu-{w}.png',timeout=60000,animations='disabled')
asyncio.run(main())
