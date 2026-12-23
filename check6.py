import asyncio,json,os,subprocess,time
from playwright.async_api import async_playwright
B='http://localhost:8080'
rep={}
def c(u,extra=[]):
    r=subprocess.run(['curl','-sS','-o','/tmp/f','-w','%{http_code} %{size_download} %{redirect_url}','--max-time','40']+extra+[B+u],capture_output=True,text=True); return (r.stdout+' '+r.stderr).strip()[:200]
for u in ['/','/katalog/','/katalog/alen/','/uslugi/montazh/','/otzyvy/','/sitemap.xml','/robots.txt','/ui/app.js','/ui/fr-nashe.js?v=2','/net-takoy-123/','/modeli/alen','/galereya/','/franmer-shuttle','/upload/ov-2025/price-bowl.pdf','/katalog/index.html','/lp','/lp/','/css/','/js/']:
    rep[u]=c(u)
rep['lp-gzip']=c('/lp/',['--compressed'])
async def main():
    async with async_playwright() as p:
        b=await p.webkit.launch(); res={}
        for u in ['/','/lp/']:
            ctx=await b.new_context(**p.devices['iPhone 13'],locale='ru-RU'); pg=await ctx.new_page(); errs=[]; bad=[]
            pg.on('pageerror',lambda e: errs.append(str(e)[:200]))
            pg.on('response',lambda r: bad.append((r.status,r.url[:110])) if r.status>=400 else None)
            await pg.goto(B+u,wait_until='load',timeout=90000); await pg.wait_for_timeout(6000)
            info=await pg.evaluate("()=>({h:document.documentElement.scrollHeight,app:(document.getElementById('app')||{}).innerHTML?.length||0})")
            await pg.screenshot(path=f'out/docker-{u.strip("/") or "home"}.png')
            res[u]={**info,'bad':bad[:8],'err':errs[:5]}; await ctx.close()
        rep['render']=res
    json.dump(rep,open('out/check6.json','w'),ensure_ascii=False,indent=1)
asyncio.run(main())
