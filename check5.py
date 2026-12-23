import asyncio,json,os,re,time,subprocess,urllib.request,hashlib
from playwright.async_api import async_playwright
os.makedirs('out',exist_ok=True)
B='https://franmerpools.ru'
rep={'when':time.strftime('%FT%TZ',time.gmtime())}
def curl(u,proto):
    r=subprocess.run(['curl','-sS',proto,'-o','/tmp/f','-w','%{http_code} %{size_download} %{time_total} %{http_version} %{remote_ip}','-D','/tmp/h','--max-time','90',u],capture_output=True,text=True)
    h=open('/tmp/h',errors='replace').read() if os.path.exists('/tmp/h') else ''
    cl=re.findall(r'(?im)^content-length:\s*(\d+)',h); ce=re.findall(r'(?im)^content-encoding:\s*(\S+)',h)
    return [r.stdout.strip(), cl[-1] if cl else None, ce[-1] if ce else None, r.stderr.strip()[:120]]
async def main():
    async with async_playwright() as p:
        res={}
        for name,eng in [('webkit',p.webkit),('chromium',p.chromium)]:
            b=await eng.launch()
            for u in ['/','/lp/','/katalog/alen/']:
                dev=p.devices['iPhone 13'] if name=='webkit' else {'viewport':{'width':390,'height':844},'is_mobile':True,'has_touch':True}
                ctx=await b.new_context(**dev,locale='ru-RU'); pg=await ctx.new_page(); errs=[]; reqs=[]
                pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)[:300]))
                pg.on('console',lambda m: errs.append('CONSOLE '+m.text[:200]) if m.type=='error' else None)
                pg.on('requestfailed',lambda r: errs.append('FAIL '+r.url[:120]+' '+str(r.failure)))
                pg.on('response',lambda r: reqs.append((r.status,r.url)))
                t=time.time()
                try:
                    await pg.goto(B+u,wait_until='load',timeout=90000); await pg.wait_for_timeout(6000)
                except Exception as e: errs.append('GOTO '+str(e)[:200])
                info=await pg.evaluate("()=>({h:document.documentElement.scrollHeight,txt:document.body.innerText.length,app:(document.getElementById('app')||{}).innerHTML?.length||0})")
                n=u.strip('/').replace('/','-') or 'home'
                await pg.screenshot(path=f'out/{name}-{n}.png',timeout=60000)
                res[f'{name} {u}']={'sec':round(time.time()-t,1),**info,'bad':[x for x in reqs if x[0]>=400][:8],'n':len(reqs),'err':errs[:12]}
                await ctx.close()
            await b.close()
        rep['render']=res
    # big files fully
    html=urllib.request.urlopen(urllib.request.Request(B+'/lp/',headers={'User-Agent':'Mozilla/5.0'})).read().decode('utf-8','replace')
    lpassets=[x for x in re.findall(r'(?:src|href)="(/[^"]+\.(?:js|css|woff2?|webp|jpg|png|mp4)[^"]*)"',html)][:12]
    home=urllib.request.urlopen(urllib.request.Request(B+'/',headers={'User-Agent':'Mozilla/5.0'})).read().decode('utf-8','replace')
    ui=['/ui/'+x if not x.startswith('/') else x for x in re.findall(r'(?:src|href)="([^"#?]+\.(?:js|css))',home)][:14]
    big={}
    for u in ['/','/lp/']+lpassets+ui+['/ui/assets/hero-video.mp4']:
        big[u]={'h2':curl(B+u,'--http2'),'h1':curl(B+u,'--http1.1')}
    rep['files']=big; rep['lpassets']=lpassets
    json.dump(rep,open('out/check5.json','w'),ensure_ascii=False,indent=1)
asyncio.run(main())
