#!/usr/bin/env python3
"""build.py DOCS: puts every finished page in src/ (cards/<stem>.py, trees/<stem>.txt; check.py src first) into DOCS.
Cards: each tag's block between /*annexcards TAG*/ markers in DOCS/cards/<deck>.js (deck from cardmap.js), crosswalk count set in
cardmap.js; u cards carry the page's question text. Trees: parts/<stem>.js -> node build.js DOCS OUT -> OUT/sq/* into DOCS/sq,
then sqpool/mk.js DOCS DOCS. Rerun-safe."""
import sys, os, re, json, glob, html, shutil, subprocess, importlib.util, tempfile
D = sys.argv[1].rstrip('/') + '/'; H = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(H, 'src')
W = json.load(open(os.path.join(H, 'want.json')))
def strip(h): return html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', h))).strip()
cm_f = D + 'cardmap.js'; cm_t = open(cm_f, encoding='utf-8').read(); j = cm_t.index('{', cm_t.index('LADDER_CARDMAP')); k = cm_t.rindex('}') + 1
CM = json.loads(cm_t[j:k]); nx = nu = 0; skipped = []
for cf in sorted(glob.glob(os.path.join(S, 'cards', '*.py'))):
    stem = os.path.basename(cf)[:-3]
    if stem not in CM: skipped.append(stem); continue
    s = importlib.util.spec_from_file_location('m', cf); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); c = m.C[stem]
    t = open(D + stem + '.html', encoding='utf-8').read()
    Q = {m_.group(1): strip(m_.group(2)) for m_ in re.finditer(r'class="qid">([^<]+)</span><span class="ph understand">understand</span>(.*?)</(?:span|div|p|li)>', t, re.S)}
    tag = W[stem]['tag'] if stem in W else CM[stem][0]
    tag = re.sub(r'^(\d+)·', r'\1·', tag)
    deck = CM[stem][1]; df = D + 'cards/' + deck + '.js'
    if not os.path.exists(df): skipped.append(stem); continue
    X = [{'q': q, 'a': a, 'w': [w1, w2, w3], 'why': why} for q, a, w1, w2, w3, why in c.get('x', [])]
    U = [{'u': qid, 'q': Q.get(qid, ''), 'a': a, 'w': [w1, w2, w3], 'why': why} for qid, a, w1, w2, w3, why in c.get('u', [])]
    d = open(df, encoding='utf-8').read(); a_, b_ = '/*annexcards %s*/' % tag, '/*end annexcards %s*/' % tag
    d = re.sub(re.escape('\n' + a_) + '.*?' + re.escape(b_), '', d, flags=re.S)
    blk = '\n' + a_ + '\n'
    if X: blk += '(window.LADDER_CARDS=window.LADDER_CARDS||{})[%s]=%s;\n' % (json.dumps(tag, ensure_ascii=False), json.dumps(X, ensure_ascii=False)); CM[stem][2] = len(X); nx += len(X)
    if U: blk += '(window.LADDER_CARDS=window.LADDER_CARDS||{});(window.LADDER_CARDS[%s]=window.LADDER_CARDS[%s]||[]).push(\n %s);\n' % (json.dumps(tag, ensure_ascii=False), json.dumps(tag, ensure_ascii=False), ',\n '.join(json.dumps(u, ensure_ascii=False) for u in U)); nu += len(U)
    open(df, 'w', encoding='utf-8').write(d.rstrip('\n') + blk + b_ + '\n')
open(cm_f, 'w', encoding='utf-8').write(cm_t[:j] + json.dumps(CM, ensure_ascii=False, separators=(',', ':')) + cm_t[k:])
print('cards: crosswalk', nx, 'understanding', nu, 'skipped', skipped)
# trees
P = os.path.join(H, 'parts'); [os.remove(f) for f in glob.glob(os.path.join(P, '*.js'))]; nt = 0
for tf in sorted(glob.glob(os.path.join(S, 'trees', '*.txt'))):
    stem = os.path.basename(tf)[:-4]; out = {}
    for blk in re.split(r'^## ', open(tf, encoding='utf8').read(), flags=re.M)[1:]:
        lines = [l.strip() for l in blk.strip().split('\n') if l.strip()]; chid = lines[0]; nodes = []
        for l in lines[1:]:
            if re.match(r'^[a-h]: ', l): nodes.append({'t': l[3:], 'c': []})
            elif l[:2] in ('+ ', '- '):
                t, _, why = l[2:].partition(' ¦ '); nodes[-1]['c'].append({'t': t.strip(), 'why': why.strip(), 'ok': l[0] == '+'})
        ids = 'abcdefgh'; N = {}
        for i, nd in enumerate(nodes):
            cs = []
            for c in nd['c']:
                d_ = {'t': c['t'], 'why': c['why']}
                if c['ok']: d_.update({'go': ids[i + 1]} if i + 1 < len(nodes) else {'win': 1})
                else: d_['fail'] = 1
                cs.append(d_)
            cs.sort(key=lambda d_: 'fail' in d_); N[ids[i]] = {'t': nd['t'], 'c': cs}
        out[chid] = {'kind': 'challenge', 'start': 'a', 'n': N}; nt += 1
    open(os.path.join(P, stem + '.js'), 'w', encoding='utf8').write('/* standing question trees (annexcards). Right path first; build.js mixes the order. */\nmodule.exports=' + json.dumps(out, ensure_ascii=False, indent=0) + ';\n')
if nt:
    O = tempfile.mkdtemp(); r = subprocess.run(['node', os.path.join(H, 'build.js'), D, O], capture_output=True, text=True); print(r.stdout.strip(), r.stderr.strip())
    if r.returncode: sys.exit('tree build stopped')
    for f in glob.glob(os.path.join(O, 'sq', '*.js')): shutil.copy(f, D + 'sq/')
    r = subprocess.run(['node', '/mnt/project-files/ladder-work/sqpool/mk.js', D, D], capture_output=True, text=True); print(r.stdout.strip(), r.stderr.strip())
    r = subprocess.run(['node', '/mnt/project-files/ladder-work/sqcheck/check.js', D] + [os.path.basename(f)[:-4] for f in glob.glob(os.path.join(S, 'trees', '*.txt'))], capture_output=True, text=True); print('check.js:', r.stdout.strip().split('\n')[-1])
print('trees', nt)
