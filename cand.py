import os,urllib.request,urllib.parse,concurrent.futures as cf
UA={'User-Agent':'Mozilla/5.0 Chrome/120'}
def get(rel):
    u='https://franmerpools.ru/lp/'+urllib.parse.quote(rel)
    try:
        r=urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30)
        if 'text/html' in r.headers.get('content-type',''): return None
        d=r.read(); dest='out/missing/'+rel
        os.makedirs(os.path.dirname(dest),exist_ok=True); open(dest,'wb').write(d); return rel
    except Exception: return None
rels=[l.strip() for l in open('cand.txt') if l.strip()]
got=[r for r in cf.ThreadPoolExecutor(16).map(get,rels) if r]
print('got',len(got)); open('out/got.txt','w').write('\n'.join(got))
