/* 5·eng12 Where Does All the Play Go? (engineering, rung 5). Techniques: stack, float, last-set, budget.
   Numbers only from the page: four blocks good to 0.2 mm in a tray good to 0.3 mm, stack 1.1; each of 8 welds shrinks 1.5 mm, 12 mm
   added when cut; holes out of line by 0.5 + 0.3 + 0.5 = 1.3 mm against a nut floating 1.5 mm either way; four parts good to 0.1 mm,
   shims of 0.1 mm, miss at most half a shim; a drawer budget of 1 mm either way, the carcass given half, two runners 0.1 mm each, the
   box 0.3 mm. Other counts, floats and tolerances are stated cases. Every technique linked. */
//@st
const V_r05eng12=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r05eng12=(a,b)=>qa(a,qn(b)), lt_r05eng12=(a,b)=>a.p*b.q<b.p*a.q;
/* stack: the tolerance of each of n blocks in a tray to the stack, n blocks' tolerances and the tray's */
T('5·eng12.stack','5·eng12','millimetres','millimetres','the stack technique',
  (q,c)=>{ if(qf(q.v)>5||q.v.q>10) return null; const n=pk([2,3,4,5]), e=pk([Q(3,10),Q(1,2),Q(1)]); return nice(qa(qm(q.v,Q(n)),e))?{n,e}:null; },
  p=>'that is the tolerance, either way, of each of '+p.n+' blocks set side by side in a tray whose inside is good to '+qs(p.e)+' mm either way: find the stack, the sum of every tolerance in the chain, in millimetres',
  (p,x)=>qa(qm(x,Q(p.n)),p.e),
  (p,x)=>V_r05eng12(qa(qm(x,Q(p.n)),p.e),[[qm(x,Q(p.n)),'the enclosing tray is left out of the stack'],[qm(qa(qm(x,Q(p.n)),p.e),Q(2)),'each tolerance is counted both ways, giving the width of the range, not the stack'],[qa(x,p.e),'one block is counted, not '+p.n]]));
/* stack: how much each weld of a closed ring of n segments shrinks to the allowance added when they are cut */
T('5·eng12.weld','5·eng12','millimetres','millimetres','the stack technique',
  q=>{ const n=pk([6,8,10,12].filter(n=>nice(qm(q.v,Q(n)))&&qf(q.v)<=20)); return n?{n}:null; },
  p=>'that is how much each weld shrinks in a closed ring of '+p.n+' welded segments, a known shift, not an error: find the allowance added to the sizes when the segments are cut, in millimetres',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r05eng12(qm(x,Q(p.n)),[[qm(x,Q(p.n-1)),'one joint fewer than segments is counted, as for an open chain'],[x,'only one weld’s shrinking is allowed for'],[qd(x,Q(p.n)),'the shrinking is shared among the segments']]));
/* float: how far two holes can be out of line to the float to spare, the nut's float either way less that */
T('5·eng12.float','5·eng12','millimetres','millimetres','the float technique',
  (q,c)=>{ const F=pk([Q(3,2),Q(2),Q(3)].filter(F=>lt_r05eng12(q.v,F)&&q.v.q<=10)); return F?{F}:null; },
  p=>'that is how far two bolt holes can be out of line at worst, the stack of the parts between them, and the nut floats '+qs(p.F)+' mm either way between the stops of its cage: find the float to spare, in millimetres',
  (p,x)=>sub_r05eng12(p.F,x),
  (p,x)=>V_r05eng12(sub_r05eng12(p.F,x),[[qa(p.F,x),'the miss is added to the float, not taken from it'],[sub_r05eng12(qm(p.F,Q(2)),x),'the float is counted both ways'],[p.F,'the miss is left out'],[x,'the miss is given, not the float to spare']]),{par:1});
/* last-set: a shim's thickness to the most a size set last can miss by, half a shim, whatever the stack */
T('5·eng12.shim','5·eng12','millimetres','millimetres','the last-set technique',
  (q,c)=>{ if(qf(q.v)>3||q.v.q>10) return null; const k=pk([3,4,5]), t=pk([Q(1,10),Q(1,5)]); return {k,t}; },
  p=>'that is the thickness of each shim laid under a part set last, after '+p.k+' parts, each good to '+qs(p.t)+' mm, are assembled and the gap is measured: find the most the set gap can miss by, measuring error aside, in millimetres',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r05eng12(qd(x,Q(2)),[[x,'a whole shim is taken as the miss'],[qm(Q(p.k),p.t),'the stack of the parts is taken as the miss, though the shims take it up'],[qa(qd(x,Q(2)),qm(Q(p.k),p.t)),'the stack is added to the half shim'],[qm(x,Q(2)),'a shim either way is counted']]));
/* budget: the play budget either way to the drawer box's share, the carcass given half and two runners a tenth of a millimetre each */
T('5·eng12.budget','5·eng12','millimetres','millimetres','the budget technique',
  (q,c)=>{ if(qf(q.v)>10||q.v.q>10) return null; const r=sub_r05eng12(qd(q.v,Q(2)),Q(1,5)); return r.p>0?{}:null; },
  ()=>'that is the play budget, either way, at the side of a drawer, shared among four parts: the sawn carcass is given half of it, two bought runners take a tenth of a millimetre each, and the drawer box takes what is left: find the box’s share, in millimetres',
  (p,x)=>sub_r05eng12(qd(x,Q(2)),Q(1,5)),
  (p,x)=>V_r05eng12(sub_r05eng12(qd(x,Q(2)),Q(1,5)),[[qd(x,Q(4)),'the budget is shared equally among the four parts'],[sub_r05eng12(qd(x,Q(2)),Q(1,10)),'only one runner is taken off'],[sub_r05eng12(x,Q(1,5)),'the carcass’s half is forgotten']]),{par:1});
//@src
S('5·eng12.s_budget','5·eng12','millimetres','a drawer’s play budget',()=>{ const n=pk([1,2,3]), w=pk(WHO); return {v:Q(n),story:w+' sets the play allowed at the side of a drawer at '+AT()+': '+n+' mm either way.'}; });
S('5·eng12.s_tol','5·eng12','millimetres','a part’s tolerance',()=>{ const n=pk([1,2]), w=pk(WHO); return {v:Q(n),story:w+' reads a drawing for a cast part at '+AT()+': it is good to '+n+' mm either way.'}; });
