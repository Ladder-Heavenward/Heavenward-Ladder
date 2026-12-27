#!/usr/bin/env python3
"""splice.py RANDOMIZER.js [DIR]: the Laundry for the annexes added since the Wikipedia sweep (Andrew 2026-12-27 00:44Z).
Each annex has one file DIR/<stem>.js (default DIR = pilot/) in up to four sections, each opened by a line that is exactly
  //@nl   number links (nl) and seeds (sd): Work and Check Proofs chains on plain numbers
  //@st   web stations (T): one unit in, one unit out, one link per technique; Word Problems, and Work/Proofs by trainWork/trainProof
  //@src  web sources (S): a story that hands over a first quantity
  //@rg   Read Graph kinds (K)
The sections are gathered across files and put into randomizer.js in their own markers. Rerun-safe: an earlier block is replaced."""
import os, sys, glob, re
p = sys.argv[1]; D = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pilot')
t = open(p, encoding='utf-8').read()
SEC = {'nl': [], 'st': [], 'src': [], 'rg': []}
files = sorted(glob.glob(os.path.join(D, '*.js')))
for f in files:
    cur = None; name = os.path.basename(f)
    for line in open(f, encoding='utf-8').read().split('\n'):
        m = re.fullmatch(r'//@(nl|st|src|rg)\s*', line)
        if m: cur = m.group(1); SEC[cur].append('/* -- ' + name + ' -- */'); continue
        if cur: SEC[cur].append(line)
def put(t, key, head, body, anchor, after):
    H = '/* ===== annex laundry ' + key + ' (annexlaundry/splice.py) ===== */\n'; E = '/* ===== end annex laundry ' + key + ' ===== */\n'
    if H in t: i = t.index(H); j = t.index(E) + len(E); t = t[:i] + t[j:]
    blk = H + head + '\n'.join(body).strip('\n') + '\n' + E
    assert t.count(anchor) == 1, 'anchor ' + key
    j = t.index(anchor) + (len(anchor) if after else 0); return t[:j] + blk + t[j:]
NLHEAD = r"""(function(){
const {L,SEEDS,Q,qa,qm,qn,qi,qe,qs,qpow,isq,ri}=CH;
const qd=(a,b)=>qm(a,qi(b)), qsub=(a,b)=>qa(a,qn(b)), qlt=(a,b)=>a.p*b.q<b.p*a.q, qpos=a=>a.p>0, wh=a=>a&&a.q===1?a.p:null;
const num=v=>({k:'num',v:typeof v==='number'?Q(v):v});
const toQ=r=>r==null||r===false?null:typeof r==='number'?(Number.isInteger(r)&&Math.abs(r)<=99999?Q(r):null):r;
const pick=a=>a[Math.floor(Math.random()*a.length)], rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const sm=(a,P,D)=>!!a&&Number.isInteger(a.p)&&Number.isInteger(a.q)&&a.q>=1&&Math.abs(a.p)<=(P||999)&&a.q<=(D||12);
/* nl(id,{st:[steps], cite, mk:()=>p, say:(p,x,nm)=>text, f:(x,p)=>value|null, w:(x,p)=>[[why,value]], ln:(x,p,r)=>proof line}) */
const nl=(id,o)=>L.push({id,from:'num',to:'num',steps:()=>o.st||[id.split('.')[0]],make:o.mk,say:(p,nm,cur)=>o.say(p,cur&&cur.v,nm),
  act:(s,p)=>{ let r=null; try{ r=toQ(o.f(s.v,p)); }catch(e){ r=null; } return r&&sm(r)?num(r):null; },cite:()=>o.cite,
  slips:(s,p)=>{ let w=[]; try{ w=o.w?o.w(s.v,p)||[]:[]; }catch(e){ w=[]; } return w.map(([why,r])=>({why,k:'num',v:toQ(r)})).filter(x=>x.v&&sm(x.v)); },
  line:(out,p,nm,nx,s)=>o.ln(s.v,p,qs(out.v),nm)});
const sd=(id,step,label,f)=>SEEDS.push({id,step,label,kind:'num',make(){ const v=f(); if(v==null) return null; const q=typeof v==='number'?Q(v):v; return {val:num(q),ix:qs(q)}; }});
"""
NLTAIL = "\n})();\n"
RGHEAD = r"""(function(){
const G=(typeof window!=='undefined'?window:globalThis).LadderReadGraph; if(!G||!G.F) return;
const {dec,sg,uniq,svg}=G, plot=G.F.plot;
const R=Math.random, rn=n=>Math.floor(R()*n), pk=a=>a[rn(a.length)], ri=(a,b)=>a+rn(b-a+1), sh=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=rn(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const card=(k,o)=>Object.assign({index:'g:'+k.id+'['+o.ix+']', a3:['g.'+k.id+'['+o.ix+']',k.step,'–'], step:k.step, steps:k.steps||[k.step], lines:[], kind:'graph'},o);
const four=(right,c)=>{ const ws=uniq(right,c).slice(0,3); return ws.length<3?null:sh([right,...ws]); };
const K=k=>G.K(k);
"""
t = put(t, 'number links', NLHEAD, SEC['nl'] + [NLTAIL], '/* ===== end of gap chains ===== */\n', True)
t = put(t, 'stations', '', SEC['st'], '/* --- BACK: each link', False)
t = put(t, 'sources', '', SEC['src'], '/* ===== end engweb sources ===== */', False)
t = put(t, 'read graph', RGHEAD, SEC['rg'] + ['})();'], '/* ===== end of gap Read Graph ===== */\n', True)
open(p, 'w', encoding='utf-8').write(t)
print('annex laundry spliced from', len(files), 'files: nl', sum(s.count("nl('") for s in SEC['nl']), 'seeds', sum(s.count("sd('") for s in SEC['nl']),
      'stations', sum(s.count("T('") for s in SEC['st']), 'sources', sum(s.count("S('") for s in SEC['src']), 'rg kinds', sum(s.count('K({id:') for s in SEC['rg']))
