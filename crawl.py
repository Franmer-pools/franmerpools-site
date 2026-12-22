import re, os, sys, urllib.request, urllib.parse, collections
BASE='https://franmerpools.ru/lp/'
UA={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120 Safari/537.36'}
OUT='site'
seen=set(); q=collections.deque([BASE])
skip_ext=()
def local(u):
    p=urllib.parse.urlparse(u)
    path=p.path
    if path.endswith('/'): path+='index.html'
    return os.path.join(OUT, path.lstrip('/'))
ref_re=re.compile(r'''(?:src|href|poster|data-src|data-poster)\s*=\s*["']([^"'<> ]+)|url\(\s*["']?([^"')]+)|["'`]((?:\.{0,2}/)?(?:[a-zA-Z0-9_./-]+/)*[a-zA-Z0-9_.-]+\.(?:js|css|json|webp|jpe?g|png|svg|gif|avif|mp4|webm|mov|woff2?|ttf|ico|pdf|html)(?:\?[^"'`\s]*)?)["'`]''')
errors=[]
while q:
    u=q.popleft()
    u=u.split('#')[0]
    if u in seen: continue
    seen.add(u)
    p=urllib.parse.urlparse(u)
    if p.netloc!='franmerpools.ru' or not p.path.startswith('/lp'): continue
    try:
        r=urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60)
        data=r.read(); ct=r.headers.get('content-type','')
    except Exception as e:
        errors.append(f'{u} {e}'); continue
    fn=local(u); os.makedirs(os.path.dirname(fn),exist_ok=True)
    open(fn,'wb').write(data)
    if any(x in ct for x in ('html','css','javascript','json')) or re.search(r'\.(html|css|js|json)$',p.path):
        t=data.decode('utf-8','ignore')
        for m in ref_re.finditer(t):
            ref=next(g for g in m.groups() if g)
            if ref.startswith(('data:','mailto:','tel:','javascript:','#','http://','https://')) and not ref.startswith('https://franmerpools.ru'): continue
            nu=urllib.parse.urljoin(u,ref)
            if nu not in seen: q.append(nu)
print('files',len(seen)-len(errors)); print('errors',len(errors)); print('\n'.join(errors[:80]))
