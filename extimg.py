import urllib.request,os,urllib.parse
UA={'User-Agent':'Mozilla/5.0 Chrome/120'}
ok=bad=0
for u in open('ext_img.txt'):
    u=u.strip(); p=urllib.parse.urlparse(u)
    dest=os.path.join('full','lp','ext',p.netloc,p.path.lstrip('/'))
    try:
        d=urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60).read()
        os.makedirs(os.path.dirname(dest),exist_ok=True); open(dest,'wb').write(d); ok+=1
    except Exception as e: bad+=1; print('ERR',u,e)
print('ok',ok,'bad',bad)
