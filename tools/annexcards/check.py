#!/usr/bin/env python3
"""check.py DIR [stem ...]: checks the crosswalk cards DIR/cards/<stem>.py and standing-question trees DIR/trees/<stem>.txt
against want.json (what each page needs). Prints faults; exit 1 if any.
cards/<stem>.py:  C = {'<stem>': dict(x=[(q, a, w1, w2, w3, why), ...], u=[(qid, a, w1, w2, w3, why), ...])}
trees/<stem>.txt: one block per challenge:  ## chid / a: node question / + right ¦ why / - wrong ¦ why (2 to 4 nodes, 3 choices, one right)
Length rule (Andrew 2026-11-24, "too long to be wrong gives tests away"), the same as sqcheck/check.js, on cards and on trees:
right choice no longer than 1.25 x the longest wrong + 10 characters; no wrong of 12 characters or fewer when the right one is over 20;
when the right one is 30 or more, no wrong under half its length."""
import sys, os, re, json, glob, importlib.util
H = os.path.dirname(os.path.abspath(__file__)); W = json.load(open(os.path.join(H, 'want.json')))
DIR = sys.argv[1]; only = set(sys.argv[2:])
BAN = re.compile(r'[–—]|\btheorem|\blemma|conjecture|\bdebt|flash ?card|\brule\b', re.I)
faults = []; n = dict(x=0, u=0, trees=0, pages=0)
def L(s): return len(s)
def lenrule(where, a, ws):
    r = L(a); mw = max(map(L, ws)); nw = min(map(L, ws))
    if r > 1.25 * mw + 10: faults.append(f'{where}: right {r} vs longest wrong {mw}')
    if nw <= 12 and r > 20: faults.append(f'{where}: throwaway wrong ({nw} chars)')
    elif r >= 30 and nw < 0.5 * r: faults.append(f'{where}: short wrong {nw} vs right {r}')
def opts(where, a, ws, why):
    if len(ws) != 3 or len(set(ws)) != 3 or a in ws: faults.append(f'{where}: needs a right answer and three distinct wrongs')
    if not why.strip(): faults.append(f'{where}: no why')
    lenrule(where, a, ws)
stems = sorted({os.path.basename(f).rsplit('.', 1)[0] for f in glob.glob(os.path.join(DIR, 'cards', '*.py')) + glob.glob(os.path.join(DIR, 'trees', '*.txt'))})
if only: stems = [s for s in stems if s in only] + [s for s in only if s not in stems]
for stem in stems:
    if stem not in W: faults.append(f'{stem}: not a page that needs cards or trees'); continue
    w = W[stem]; n['pages'] += 1
    cf = os.path.join(DIR, 'cards', stem + '.py')
    if not os.path.exists(cf): faults.append(f'{stem}: no cards file')
    else:
        try:
            s = importlib.util.spec_from_file_location('m', cf); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); c = m.C[stem]
        except Exception as e: faults.append(f'{stem}: cards file does not load: {e}'); c = {}
        xs = c.get('x', []); us = c.get('u', [])
        if w['x'] and not 6 <= len(xs) <= 10: faults.append(f'{stem}: {len(xs)} crosswalk cards (want 6 to 10)')
        for k, t in enumerate(xs):
            if len(t) != 6: faults.append(f'{stem} x{k}: needs (q, a, w1, w2, w3, why)'); continue
            opts(f'{stem} x{k}', t[1], list(t[2:5]), t[5]); n['x'] += 1
            if BAN.search(json.dumps(t, ensure_ascii=False)): faults.append(f'{stem} x{k}: a dash or a word the pages keep out')
        want_u = [q for q, _ in w['u']]; got = [t[0] for t in us if len(t) == 6]
        if sorted(got) != sorted(want_u): faults.append(f'{stem}: u cards for {sorted(got)} but the page needs {sorted(want_u)}')
        for t in us:
            if len(t) != 6: faults.append(f'{stem} u: needs (qid, a, w1, w2, w3, why)'); continue
            opts(f'{stem} {t[0]}', t[1], list(t[2:5]), t[5]); n['u'] += 1
            if BAN.search(json.dumps(t, ensure_ascii=False)): faults.append(f'{stem} {t[0]}: a dash or a word the pages keep out')
    tf = os.path.join(DIR, 'trees', stem + '.txt'); want_c = [c for c, _ in w['ch']]
    if not os.path.exists(tf):
        if want_c: faults.append(f'{stem}: no trees file')
        continue
    got = []
    for blk in re.split(r'^## ', open(tf, encoding='utf8').read(), flags=re.M)[1:]:
        lines = [l.strip() for l in blk.strip().split('\n') if l.strip()]; chid = lines[0]; got.append(chid); nodes = []
        for l in lines[1:]:
            if re.match(r'^[a-h]: ', l): nodes.append([l[3:], []])
            elif l[:2] in ('+ ', '- ') and nodes:
                t, _, why = l[2:].partition(' ¦ ')
                if not why.strip(): faults.append(f'{chid}: no why in {l[:40]}')
                nodes[-1][1].append((t.strip(), l[0] == '+'))
            else: faults.append(f'{chid}: stray line {l[:40]}')
        if not 2 <= len(nodes) <= 4: faults.append(f'{chid}: {len(nodes)} nodes (want 2 to 4)')
        for k, (q, cs) in enumerate(nodes):
            R = [t for t, ok in cs if ok]; Wr = [t for t, ok in cs if not ok]
            if len(R) != 1 or len(Wr) < 2: faults.append(f'{chid}.{"abcd"[k]}: needs one right and two or more wrongs'); continue
            if len(set(Wr)) != len(Wr) or R[0] in Wr: faults.append(f'{chid}.{"abcd"[k]}: choices repeat')
            lenrule(f'{chid}.{"abcd"[k]}', R[0], Wr)
        if BAN.search(blk): faults.append(f'{chid}: a dash or a word the pages keep out')
        n['trees'] += 1
    if sorted(got) != sorted(want_c): faults.append(f'{stem}: trees for {sorted(got)} but the page needs {sorted(want_c)}')
for f in faults: print(f)
print('pages', n['pages'], '| crosswalk', n['x'], '| understanding', n['u'], '| trees', n['trees'], '| faults', len(faults))
sys.exit(1 if faults else 0)
