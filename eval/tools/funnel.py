# Retro test of the proposed funnel scoring (eval/next-version-proposals.md, sections 1-2).
# Not part of the rules or the server: it reads a finished build's saved inputs (synergy points,
# one query per package, package sizes) and fills the nonland packages deterministically.
#
#   score = 1 (in the package query) + synergy points matched + EDHREC bonus (capped at 1)
#   bar   = mana value 2 or less: any; 3: at least 1 point; 4+: at least 2 points,
#           else "review" (accepted only if EDHREC synergy >= 0.3, standing in for a reviewer)
#   loop  = cards matching --loop (the commander's output -> input) are excluded at Bracket 2
#   profile: no noncreature mana rocks except Sol Ring
#   order within equal scores: EDHREC inclusion, then mana value ascending
#
# Usage: python -I funnel.py <deck.deck.json> <edhrec.json> <cache dir> <out.json> [--loop "<query>"]
import json, sys, time, hashlib, os, urllib.request, urllib.parse, urllib.error

UA = {'User-Agent': 'deck-tool/1.0', 'Accept': 'application/json'}
deck_path, edh_path, cache, out_path = sys.argv[1:5]
loop_q = sys.argv[sys.argv.index('--loop') + 1] if '--loop' in sys.argv else None
os.makedirs(cache, exist_ok=True)

def search(q):
    f = os.path.join(cache, hashlib.sha1(q.encode()).hexdigest() + '.json')
    if os.path.exists(f): return json.load(open(f, encoding='utf-8'))
    url = 'https://api.scryfall.com/cards/search?' + urllib.parse.urlencode({'q': q, 'unique': 'cards'}); out = []
    while url:
        time.sleep(0.25)
        try: r = json.load(urllib.request.urlopen(urllib.request.Request(url, headers=UA)))
        except urllib.error.HTTPError as e:
            if e.code == 404: break
            if e.code == 429: time.sleep(5); continue
            raise
        for c in r['data']:
            face = c.get('card_faces', [c])[0]
            out.append({'name': c['name'], 'cmc': c.get('cmc', 0), 'type': c.get('type_line', face.get('type_line', '')),
                        'text': ' '.join(x.get('oracle_text', '') for x in c.get('card_faces', [c]))})
        url = r.get('next_page')
    json.dump(out, open(f, 'w', encoding='utf-8')); return out

deck = json.load(open(deck_path, encoding='utf-8'))
points = [(s['label'], s['query']) for s in deck['synergies'] if s.get('query')]
pkgs = [(q['slot'], q['query']) for q in deck['pool'] if q.get('slot') in deck['structure'] and q['slot'] != 'Lands']
commander = set(deck['commander'])

E = {}
for cl in json.load(open(edh_path, encoding='utf-8'))['container']['json_dict']['cardlists']:
    for v in cl['cardviews']:
        E[v['name']] = (v['num_decks'] / max(v['potential_decks'], 1), v.get('synergy') or 0)
loop = {c['name'] for c in search(loop_q)} if loop_q else set()

def is_rock(c):
    return 'Artifact' in c['type'] and 'Creature' not in c['type'] and '{T}: Add' in c['text'] and c['name'] != 'Sol Ring'

cands = {}  # name -> dict
for slot, q in pkgs:
    base = search(q)
    hits = {n: [] for n in [c['name'] for c in base]}
    for label, pq in points:
        for c in search(f'({q}) ({pq})'):
            if c['name'] in hits: hits[c['name']].append(label)
    for c in base:
        n = c['name']
        if n in commander or is_rock(c): continue
        inc, syn = E.get(n, (0, 0))
        pts = len(hits[n]); edh = min(1.0, 2 * max(syn, 0))
        mv = c['cmc']
        bar = 'pass' if mv <= 2 or (mv < 4 and pts >= 1) or (mv >= 4 and pts >= 2) else ('review-accept' if syn >= 0.3 else 'fail')
        if n in loop: bar = 'loop-excluded'
        e = cands.setdefault(n, {'name': n, 'mv': mv, 'inc': inc, 'syn': syn, 'pk': {}})
        e['pk'][slot] = {'score': 1 + pts + edh, 'points': hits[n], 'bar': bar}

picked, fills = set(), {}
for slot, _ in pkgs:
    need = deck['structure'][slot]
    pool = [c for c in cands.values() if slot in c['pk'] and c['name'] not in picked and c['pk'][slot]['bar'] in ('pass', 'review-accept')]
    pool.sort(key=lambda c: (-c['pk'][slot]['score'], -c['inc'], c['mv']))
    fills[slot] = [{'name': c['name'], 'mv': c['mv'], **c['pk'][slot]} for c in pool[:need]]
    picked |= {c['name'] for c in pool[:need]}

flags = {'loop_excluded': sorted(n for n, c in cands.items() if any(p['bar'] == 'loop-excluded' for p in c['pk'].values())),
         'review_accepted': sorted(n for n in picked if any(p['bar'] == 'review-accept' for p in cands[n]['pk'].values()))}
json.dump({'deck': deck_path, 'fills': fills, 'picked': sorted(picked), 'flags': flags}, open(out_path, 'w', encoding='utf-8'), indent=1)
print(f'{deck_path}: {len(picked)} nonland picks from {len(cands)} candidates')
for slot in fills: print(f'  {slot} ({len(fills[slot])}): ' + '; '.join(f"{x['name']} [{x['score']:.1f}]" for x in fills[slot]))
print('  loop-excluded:', flags['loop_excluded']); print('  review-accepted:', flags['review_accepted'])
