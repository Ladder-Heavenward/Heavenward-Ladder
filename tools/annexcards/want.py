#!/usr/bin/env python3
"""want.py DOCS: for every annex in annexlaundry/added.json, what the page needs: crosswalk cards (none yet), an understanding
card per understanding question with no u card, and a tree per challenge with no tree. Writes want.json beside this file."""
import sys, os, re, json, glob, html
D = sys.argv[1].rstrip('/') + '/'; H = os.path.dirname(os.path.abspath(__file__))
def jsobj(t):
    i = t.index('={') + 1; j = t.rindex('}') + 1; return json.loads(t[i:j])
def strip(h): return html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', h))).strip()
have = set()
for f in glob.glob(D + 'cards/*.js'): have |= set(re.findall(r'"u": ?"([^"]+)"', open(f, encoding='utf-8').read()))
CM = jsobj(open(D + 'cardmap.js', encoding='utf-8').read()); SQ = jsobj(open(D + 'sq/index.js', encoding='utf-8').read())
W = {}
for stem, label, title, rung in json.load(open('/mnt/project-files/ladder-work/annexlaundry/added.json')):
    t = open(D + stem + '.html', encoding='utf-8').read()
    u = [(m.group(1), strip(m.group(2))) for m in re.finditer(r'class="qid">([^<]+)</span><span class="ph understand">understand</span>(.*?)</(?:span|div|p|li)>', t, re.S)]
    u = [x for x in dict(u).items() if x[0] not in have]
    ch = [(c, strip(q)) for c, _, q in re.findall(r'<div class="chq"><span class="chid">([^<]*)</span><span class="tagq">([^<]*)</span>(.*?)</div>', t, re.S)]
    flag = {r[0]: r[3] for r in SQ.get(stem, [])}
    ch = [x for x in ch if not flag.get(x[0])]
    nx = not (stem in CM and CM[stem][2])
    if u or ch or nx: W[stem] = {'tag': label, 'rung': rung, 'title': title, 'deck': CM.get(stem, [0, ''])[1], 'x': nx, 'u': u, 'ch': ch}
json.dump(W, open(os.path.join(H, 'want.json'), 'w'), ensure_ascii=False, indent=0)
print('pages', len(W), '| need x', sum(w['x'] for w in W.values()), '| u', sum(len(w['u']) for w in W.values()), '| trees', sum(len(w['ch']) for w in W.values()))
