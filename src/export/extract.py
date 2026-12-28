import runpy,sys,json,re
sys.argv=['build.py','src/draft.md','src/tpl.html','/tmp/exp/x.html']
g=runpy.run_path('src/build.py')
md=open('src/draft.md',encoding='utf-8').read().splitlines()
blocks=[];i=0;cur=0;cites={}
while i<len(md):
    L=md[i].rstrip()
    if L.startswith('# '): blocks.append(['title',L[2:]]);i+=1;continue
    if L.startswith('## '):
        n,_,t=L[3:].partition('. ');cur=int(n);blocks.append(['h',g['roman'](cur)+'. '+t]);i+=1;continue
    if L.startswith('**Table'):
        cap=L.strip('*');rows=[];i+=1
        while i<len(md) and (not md[i].strip() or md[i].startswith('|')):
            if md[i].startswith('|') and not set(md[i])<=set('|- '): rows.append([c.strip() for c in md[i].strip('|').split('|')])
            i+=1
        note=md[i];i+=1;blocks.append(['table',cap,rows,note]);continue
    if L:
        if len(blocks)==1: blocks.append(['sub',L])
        else:
            blocks.append(['p',L])
            for m in re.finditer(r'\(([^()]*\d[^()]*)\)',L):
                prev=None
                for p in m.group(1).split(';'):
                    k=g['key_of'](p,L[:m.start()]) or prev;prev=k
                    if k: cites.setdefault(k,[]).append([g['roman'](cur),p.strip()])
    i+=1
bib=[dict(k=k,g=gr,t=t,u=u) for k,gr,t,u in g['BIB'] if k in g['cited']]
json.dump(dict(blocks=blocks,bib=bib,cites=cites,nsec=cur),open('/tmp/exp/data.json','w'),ensure_ascii=False)
