#!/usr/bin/env python3
"""stickweb.py DOCS/randomizer.js: the Measuring Stick on an annex section draws from the annex's own Laundry.
The stick's avail() saw only the older pools (SEEDS, LINKS, OPS, BANK, QP); annex Laundry lives in the web (CH.SEEDS, CH.L),
so an annex alone planned nothing and fell back to crosswalk + techniques. Now, in stick mode only, a kind the older pools
cannot make counts when the section has a web seed and enough web links (1 for word, 2 for proof/work), and stickPlan keeps
such a kind only if one of 12 quick draws makes a question. Rung and floor sticks are unchanged (their older pools answer first).
Rerun-safe."""
import sys
p = sys.argv[1]; t = open(p, encoding='utf8').read(); n = 0
A0 = "function avail(mode){ "
A1 = ("function avail(mode){ const a=availOld(mode); if(a||!STK||mode==='read') return a; "
 "try{ const S=(CH.SEEDS||[]).filter(s=>has(s.step)), L=(CH.L||[]).filter(l=>{ const st=l.steps0?l.steps0():[l.id.split('.')[0]]; return st.length&&st.every(has); }); "
 "return S.length>0&&L.length>=(mode==='word'?1:2); }catch(e){ return false; } } function availOld(mode){ ")
P0 = "const ok=MODES.map(M=>M.id).filter(m=>{ try{ return avail(m); }catch(e){ return false; } }); if(!ok.length) return [];"
P1 = ("const ok=MODES.map(M=>M.id).filter(m=>{ try{ if(!avail(m)) return false; if(availOld(m)) return true; "
 "/* a kind only the web can make (an annex section): kept only if a few quick draws make one */ for(let i=0;i<12;i++){ try{ if(stickBuild(m)) return true; }catch(e){} } return false; }catch(e){ return false; } }); if(!ok.length) return [];")
for a, b in ((A0, A1), (P0, P1)):
    if b in t: continue
    assert t.count(a) == 1, a[:40]; t = t.replace(a, b); n += 1
open(p, 'w', encoding='utf8').write(t); print('stickweb: edits', n)
