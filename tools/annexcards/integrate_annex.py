#!/usr/bin/env python3
"""integrate_annex.py DOCS: data maps for the annexes added since 0.86.0 (annexlaundry/added.json), adapted from gapbuild2/integrate_gap2.py.
Only pages in added.json that are not yet in und.js; no widened re-read, no challenge renumbering. Then run cards and trees builds.
Original note: the data-map part of the gap-2 release (71 annex pages, widenings, annex sweep). Rerun-safe.
build.py already wrote the pages, climb nav, index.html rows, conclusion add-lines and ladmap.js entries.
This adds what build.py leaves out, from the pages themselves:
  und.js (new pages; widened and swept pages re-read when they gained questions); sq/index.js (new pages; challenges a
  sweep footing renumbered are renamed, with their trees and titles); cardmap.js [tag, deck, 0] (gapcards2.py then sets the counts); tech/rNN.js;
  moves-data.js (moves, apply, order); keymap.js (a key first written on a new page opens there).
Then run annexes/annexmap.py DOCS, cards/gapcards2.py DOCS, sqpool/mk.js DOCS DOCS, and laundry_counts.js DOCS."""
import html, json, os, re, sys
D = sys.argv[1].rstrip('/') + '/'
def rd(f): return open(D + f, encoding='utf-8').read()
def wr(f, s): open(D + f, 'w', encoding='utf-8').write(s)
def strip(h): return html.unescape(re.sub(r'<[^>]+>', '', h))
def jsobj(t):
    i = t.index('={') + 1; j = t.rindex('}') + 1
    return t[:i], json.loads(t[i:j]), t[j:]
def jsdump(o): return json.dumps(o, ensure_ascii=False, separators=(',', ':'))
def ins_after(d, after, items):
    out = {}; done = False
    for k, v in d.items():
        if k in items: continue
        out[k] = v
        if k == after: out.update(items); done = True
    if not done: out.update(items)
    return out
def short(q):
    o = strip(q).strip(); return o if len(o) <= 110 else o[:108].rstrip() + '…'

t = rd('ladmap.js'); L = json.loads(t[t.index('window.LADMAP=') + 14:].strip().rstrip(';'))
CLIMB = []
for fl in L:
    for rr in fl[1]:
        R = 'r%02d' % rr[0]; CLIMB += [R] + [e[0] for e in rr[1]] + [R + 'concl'] + [e[0] for e in rr[2]]
pos = {s_: k for k, s_ in enumerate(CLIMB)}

P = {}
def parse(stem, prev):
    t = rd(stem + '.html')
    tag = re.search(r'<span class="tag (?!vcls)([a-z]+)">([^<]*)</span>', t)
    techs = []
    for m in re.finditer(r'<p data-pid="([0-9a-f]+)">([A-Z][\w’ -]{1,40}? techniques?): <b>(.*?)</b>', t):
        name = 'the ' + m.group(2)[0].lower() + m.group(2)[1:]
        w = strip(m.group(3)).strip(); w = w[0].upper() + w[1:]; w = re.sub(r'[;,:]$', '.', w)
        if not w.endswith(('.', '?', '!')): w += '.'
        techs.append((name, w, m.group(1)))
    P[stem] = dict(prev=prev, title=re.search(r'<h1>(.*?)</h1>', t).group(1), kind=tag.group(1), sub=tag.group(2).split(' · ')[0],
                   chq=re.findall(r'<div class="chq"><span class="chid">([^<]*)</span><span class="tagq">([^<]*)</span>(.*?)</div>', t),
                   techs=techs, text=t)
def pairs(txt): return list(zip(re.findall(r'<section class="class step" data-step="([^"]+)"', txt), re.findall(r'<span class="qid">([^<]*)</span>', txt)))

# und.js
t = rd('und.js'); pre, U, suf = jsobj(t)
DECK = {k: 'a-eng' for k in 'eng inde chme auto mech elec space marine aero cvl rail strc meas'.split()}; DECK['logic'] = 'a-logi'
ADDED = {a[0] for a in json.load(open('/mnt/project-files/ladder-work/annexlaundry/added.json'))}
ANX = [x for x in CLIMB if x in ADDED and x not in U and os.path.exists(D + x + '.html') and '<span class="qid">' in rd(x + '.html')]
WID = []
for x in ANX:
    parse(x, CLIMB[CLIMB.index(x) - 1])
    U = ins_after(U, P[x]['prev'] if P[x]['prev'] in U else None, {x: [P[x]['title'], [list(z) for z in pairs(P[x]['text'])]]})
wr('und.js', pre + jsdump(U) + suf)

# sq/index.js: new pages, and challenges a widening added
t = rd('sq/index.js'); pre, X, suf = jsobj(t); n_wch = 0
for x in ANX:
    if x not in X: X = ins_after(X, P[x]['prev'] if P[x]['prev'] in X else None, {x: [[c, 'challenge', short(q), 0] for c, _, q in P[x]['chq']]})
RN = {}; n_txt = 0
wr('sq/index.js', pre + jsdump(X) + suf)

# cardmap.js
t = rd('cardmap.js'); pre, CM, suf = jsobj(t)
for x in ANX:
    if x not in CM: CM = ins_after(CM, P[x]['prev'] if P[x]['prev'] in CM else None, {x: [P[x]['sub'], DECK.get(P[x]['kind'], 'a-' + P[x]['kind']), 0]})
wr('cardmap.js', pre + jsdump(CM) + suf)

# tech/rNN.js
for x in ANX:
    f = f'tech/{x[:3]}.js'
    s = rd(f) if os.path.exists(D + f) else f'/* techniques by step, {x[:3]} */\n(window.LADDER_TECH=window.LADDER_TECH||{{}});'
    if f'"{x}":' in s or not P[x]['techs']: continue
    wr(f, s.rstrip('\n') + '\n' + 'Object.assign(window.LADDER_TECH,' + jsdump({x: [[n, w, 'technique'] for n, w, _ in P[x]['techs']]}) + ');\n')

# moves-data.js
t = rd('moves-data.js'); pre, MV, suf = jsobj(t)
have = {m['file'] for m in MV['moves']}; moves = MV['moves']; oldidx = list(range(len(moves)))
NEWA = [x for x in ANX if x not in have and P[x]['techs']]
for x in NEWA:
    k = max((j for j, m in enumerate(moves) if m['file'] in pos and pos[m['file']] < pos[x]), default=-1)
    add = [{'name': n, 'kind': 'technique', 'tag': P[x]['sub'], 'file': x, 'words': w, 'tex': '', 'accepted': '', 'pid': pid} for n, w, pid in P[x]['techs']]
    moves[k + 1:k + 1] = add; oldidx[k + 1:k + 1] = [None] * len(add)
remap = {o: j for j, o in enumerate(oldidx) if o is not None}
MV['apply'] = {k: [remap[i] for i in v] for k, v in MV['apply'].items()}
for j, m in enumerate(moves):
    if m['file'] in NEWA: MV['apply'].setdefault(m['file'], []).append(j)
for x in ANX:
    if x not in MV['order']: MV['order'].insert(MV['order'].index(P[x]['prev']) + 1 if P[x]['prev'] in MV['order'] else len(MV['order']), x)
wr('moves-data.js', pre + jsdump(MV) + suf)

# keymap.js
t = rd('keymap.js'); pre, KM, suf = jsobj(t)
first = {}
for st, keys in KM.items():
    for k in keys.split(' '):
        if k: first.setdefault(k, st)
moved = 0; KNEW = {}
for st in sorted(ANX, key=lambda x: pos[x]):
    txt = strip(re.sub(r'<(script|style)[^>]*>.*?</\1>', '', P[st]['text'], flags=re.S))
    for k, f0 in list(first.items()):
        if f0 in pos and pos[f0] > pos[st] and k in txt and not f0.startswith(('inf', 'dbt', 'hist')):
            KM[f0] = ' '.join(y for y in KM[f0].split(' ') if y != k)
            KNEW[st] = (KNEW.get(st, '') + ' ' + k).strip(); first[k] = st; moved += 1
for st in sorted(KNEW, key=lambda x: pos[x]):
    if st in KM: KM[st] = (KM[st] + ' ' + KNEW[st]).strip()
    else: KM = ins_after(KM, max((y for y in KM if y in pos and pos[y] < pos[st]), key=lambda y: pos[y]), {st: KNEW[st]})
KM = {k: v for k, v in KM.items() if v}
wr('keymap.js', pre + jsdump(KM) + suf)
print('new pages', len(ANX), '| widened re-read', len(WID), '| new challenges on widened', n_wch,
      '| moves added', sum(1 for o in oldidx if o is None), '| keys moved', moved)
