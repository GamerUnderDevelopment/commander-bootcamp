import json,re,sys,time,urllib.request,urllib.parse,collections
UA={'User-Agent':'deck-tool/1.0','Accept':'application/json'}
def search(q):
    url='https://api.scryfall.com/cards/search?'+urllib.parse.urlencode({'q':q,'unique':'cards'})
    out=[]
    while url:
        time.sleep(0.12)
        try: r=json.load(urllib.request.urlopen(urllib.request.Request(url,headers=UA)))
        except urllib.error.HTTPError as e:
            if e.code==404: return out
            raise
        out+=r['data']; url=r.get('next_page')
    return out
def text(c): return ' '.join(f.get('oracle_text','') for f in c.get('card_faces',[c])).lower()
base,tag=sys.argv[1],sys.argv[2]
tagged=search(f'{base} otag:{tag}')
print(len(tagged),'tagged')
# trigger clauses that lead to "gain ... life"
pat=collections.Counter()
for c in tagged:
    t=re.sub(r'\([^)]*\)','',text(c)).replace(c['name'].lower(),'~')
    for sent in re.split(r'[.\n]',t):
        if 'gain' in sent and 'life' in sent:
            m=re.match(r'\s*((?:whenever|when|at the beginning of)[^,]*),',sent)
            if m: pat[re.sub(r'\d+','N',m.group(1).strip())]+=1
for p,n in pat.most_common(25): print(n,'|',p)
json.dump(pat.most_common(),open(sys.argv[3],'w'),indent=0)
