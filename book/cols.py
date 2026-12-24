import re,unicodedata
def w(t):
    n=0
    for c in t.replace('&lt;','<').replace('&gt;','>').replace('&amp;','&').replace('&quot;','"'):
        k=unicodedata.category(c); n+=0 if k in('Mn','Cf') else 2 if unicodedata.east_asian_width(c) in'WF' else 1
    return n
def cells(line,meas):
    "[(start,text incl trailing gap)]"
    out=[];x=0
    for m in re.finditer(r'\S+(?: \S+)*(?: {2,}| ?$)|^ +',line.replace('-+','-\x00+') if 0 else line):
        out.append([x,m.group(0)]); x+=meas(m.group(0))
    o2=[]
    for s0,t in out:
        i=t.find('-+')
        if i>=0: o2+= [[s0,t[:i+1]],[s0+meas(t[:i+1]),t[i+1:]]]
        else: o2.append([s0,t])
    out=o2
    assert ''.join(c for _,c in out)==line,line
    return out
def pin(block,gap=2):
    return '\n\n'.join(pin1(b,gap) for b in block.split('\n\n'))
def pin1(block,gap,meas=w,show=False):
    L=[cells(l,meas) for l in block.split('\n')]
    st=sorted(c[0] for l in L for c in l if c[1].strip() and c[0]>5 )
    groups=[]
    for s in st:
        if groups and s-groups[-1][-1]<=gap: groups[-1].append(s)
        else: groups.append([s])
    snap={s:max(set(g),key=g.count) for g in groups for s in g}
    if show: print([(max(set(g),key=g.count),g) for g in groups if len(set(g))>1])
    res=[]
    for l in L:
        o=''
        P=[snap.get(s,s) for s,_ in l]
        for i,(s,t) in enumerate(l):
            if i+1<len(l): o+=f'<span style="display:inline-block;width:{P[i+1]-P[i]}ch">{t}</span>'
            else: o+=t
        res.append(o)
    return '\n'.join(res)
