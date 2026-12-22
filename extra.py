import urllib.request,os
UA={'User-Agent':'Mozilla/5.0 Chrome/120'}
ok=bad=0
for line in open('extra.txt'):
    parts=line.split()
    u=parts[0]; dest=parts[1] if len(parts)>1 else u.split('franmerpools.ru/')[1]
    dest=os.path.join('full',dest if dest.startswith('lp/') else 'lp/'+dest)
    try:
        d=urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60).read()
        os.makedirs(os.path.dirname(dest),exist_ok=True); open(dest,'wb').write(d); ok+=1
    except Exception as e: bad+=1; print('ERR',u,e)
print('ok',ok,'bad',bad)
