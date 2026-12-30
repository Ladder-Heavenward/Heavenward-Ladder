#!/usr/bin/env python3
"""lnew_apply.py LNEW.json DOCS/laundry-new.js: writes the per-step pool counts (older pools + web seeds and links, from
mklnew_web.js) into laundry-new.js. Run: node mklnew_web.js DOCS lnew.json && python3 -I lnew_apply.py lnew.json DOCS/laundry-new.js"""
import json, sys
new = json.load(open(sys.argv[1])); p = sys.argv[2]; t = open(p, encoding='utf8').read()
j = t.index('{', t.index('LADDER_LNEW')); k = t.rindex('}') + 1; old = json.loads(t[j:k])
tot = {s: sum(v.values()) for s, v in new.items()}
out = {s: tot[s] for s in old if s in tot}
for s in tot: out.setdefault(s, tot[s])
for s in old: out.setdefault(s, old[s])
open(p, 'w', encoding='utf8').write(t[:j] + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + t[k:]); print('laundry-new entries', len(out))
