# Harvest the condition wordings a payoff otag uses ("whenever you gain life", "if you gained life this turn").
# Usage: python -I otag-harvest-payoffs.py "<base query>" <otag> <word regex, e.g. "gain\w*[^,.]*life">
import json,re,sys,time,urllib.request,urllib.parse,collections
UA={'User-Agent':'deck-tool/1.0','Accept':'application/json'}
def search(q):
    url='https://api.scryfall.com/cards/search?'+urllib.parse.urlencode({'q':q,'unique':'cards'}); out=[]
    while url:
        time.sleep(0.12)
        try: r=json.load(urllib.request.urlopen(urllib.request.Request(url,headers=UA)))
        except urllib.error.HTTPError as e:
            if e.code==404: return out
            raise
        out+=r['data']; url=r.get('next_page')
    return out
def text(c): return ' '.join(f.get('oracle_text','') for f in c.get('card_faces',[c])).lower()
base,tag,core=sys.argv[1],sys.argv[2],sys.argv[3]
cards=search(f'{base} otag:{tag}'); print(len(cards),'tagged')
rx=re.compile(r'(whenever|if|as long as|for each|equal to|unless|the first time|the amount of)[^,.:;]*?'+core+r'[^,.:;]*')
pat=collections.Counter(); ex={}
for c in cards:
    t=re.sub(r'\([^)]*\)','',text(c)).replace(c['name'].lower(),'~')
    for m in rx.finditer(t):
        p=re.sub(r'\d+','N',m.group(0).strip()); pat[p]+=1; ex.setdefault(p,c['name'])
for p,n in pat.most_common(30): print(n,'|',p,'| e.g.',ex[p])
