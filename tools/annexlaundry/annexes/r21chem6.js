/* 21·chem6 What Decides Which Partners a Metal Atom Takes? (chemistry, rung 21). Techniques: hard-and-soft, leaning, cone, push,
   newcomer, metal-buffer. Numbers only from the page: half-cone = β + arcsin(r/d), cone twice that; the bite by the cosine-side line;
   the electron count 8 + 5 + 6 − 1 = 18, each held carbon one electron, the charge taking one away; free metal = K × bound/free
   holder, 0.10 = 0.15 × 2/3, so 10 mmol/L holder takes 4 mmol/L calcium; p[Ca] = pK + log₁₀(free/bound). An outer atom whose radius is
   half its distance from the metal (so arcsin is exactly 30°), arms of 2 and 3 Å, other targets, constants and pK values are made-up cases.
   No link: hard-and-soft sorts by kind, with nothing to compute; leaning’s pull, charge over radius (1/102, 2/72, 3/53.5), is never
   a small fraction; push ranks phosphines by a CO shake read from a table. */
//@nl
const W_r21chem6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* cone: the bite of a two-armed molecule, cos A = 1 − gap²/(2 arm²) by the cosine-side line */
nl('21·chem6.bite',{cite:'the cone technique',mk:()=>({a:pick([2,3])}),
  say:(p,x,nm)=>'a two-armed molecule holds a metal by two atoms, each '+p.a+' Å from the metal and '+nm+' Å from each other; give the cosine of its bite, the angle at the metal between them',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(Q(1),qn(qd(qm(x,x),Q(2*p.a*p.a)))); return r.p>0?r:null; },
  w:(x,p)=>W_r21chem6(qa(Q(1),qn(qd(qm(x,x),Q(2*p.a*p.a)))),[['the 1 is left off, so the gap’s share is given',qd(qm(x,x),Q(2*p.a*p.a))],['the lengths are not squared',qa(Q(1),qn(qd(x,Q(2*p.a))))],['the 2 is left out',qa(Q(1),qn(qd(qm(x,x),Q(p.a*p.a))))],['the gap’s share is added, not taken away',qa(Q(1),qd(qm(x,x),Q(2*p.a*p.a)))]]),
  ln:(x,p,r)=>'cos A = ('+p.a+'² + '+p.a+'² − '+qs(x)+'²) ÷ (2 · '+p.a+' · '+p.a+') = '+r});
/* newcomer: the electron count, the metal’s electrons plus one for each held carbon, less the charge */
nl('21·chem6.count',{cite:'the newcomer technique',mk:()=>pick([{a:5,b:6,z:1,d:'a flat five-ring held by all 5 of its carbons and a benzene ring held by all 6, the whole carrying a charge of +1'},{a:5,b:5,z:0,d:'two flat five-rings each held by all 5 carbons, the whole carrying no charge'},{a:6,b:6,z:0,d:'two benzene rings each held by all 6 carbons, the whole carrying no charge'},{a:5,b:5,z:0,d:'a flat five-ring held by all 5 of its carbons and a benzene ring that has taken a hydride and is now held by 5, the whole carrying no charge'}]),
  say:(p,x,nm)=>'a metal atom brings '+nm+' electrons and holds '+p.d+'; give its electron count',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=12?Q(n+p.a+p.b-p.z):null; },
  w:(x,p)=>{ const n=wh(x); return W_r21chem6(Q(n+p.a+p.b-p.z),[['the charge is added, not taken away',p.z?Q(n+p.a+p.b+p.z):null],['the charge is forgotten',p.z?Q(n+p.a+p.b):null],['each held carbon is taken to bring two electrons',Q(n+2*(p.a+p.b)-p.z)],['the rings are counted by their carbons but the metal’s own electrons left out',Q(p.a+p.b-p.z)],['only one ring is counted',Q(n+p.b-p.z)]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.a+' + '+p.b+(p.z?' − '+p.z:'')+' = '+r});
/* metal-buffer: p[Ca] = pK + log₁₀(free/bound) */
nl('21·chem6.pca',{cite:'the metal-buffer technique',mk:()=>pick([{r:'10 times',l:1},{r:'100 times',l:2},{r:'a tenth of',l:-1}]),
  say:(p,x,nm)=>'a metal buffer’s holder has pK '+nm+', and the free holder is '+p.r+' the bound; give p[Ca], the minus log of the free calcium',
  f:(x,p)=>{ if(!(x.p>0)||x.q>2) return null; const r=qa(x,Q(p.l)); return r.p>0?r:null; },
  w:(x,p)=>W_r21chem6(qa(x,Q(p.l)),[['the ratio is turned over, bound over free',qa(x,Q(-p.l))],['the ratio itself is added, not its log',qa(x,p.l===1?Q(10):p.l===2?Q(100):Q(1,10))],['the pK is left out',p.l>0?Q(p.l):null],['the log is multiplied by the pK, not added',qm(x,Q(Math.abs(p.l)))]]),
  ln:(x,p,r)=>'p[Ca] = '+qs(x)+' + log₁₀ '+(p.l===1?'10':p.l===2?'100':'(1/10)')+' = '+r});
sd('21·chem6.counts','21·chem6','gaps in Å, metal electrons and pK values',()=>pick([pick([1,2,3]),pick([6,7,8,9,10]),pick([5,6,7,Q(13,2),Q(15,2)])]));
//@st
const V_r21chem6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* cone: degrees of an outer atom’s angle off the axis to degrees of cone, 2(β + arcsin(r/d)), with r/d = 1/2 */
T('21·chem6.cone','21·chem6','degrees of angle','degrees of angle','the cone technique',
  (q,c)=>{ const v=q.v.p/q.v.q; return v>0&&v<=60&&q.v.q<=2?{}:null; },
  ()=>'that is the angle off the axis, seen from the metal, of the centre of the outermost atom of a held molecule; the atom’s radius is half its distance from the metal, and the half-cone is that angle plus the angle whose sine is radius over distance: find the full cone in degrees',
  (p,x)=>qm(Q(2),qa(x,Q(30))),
  (p,x)=>V_r21chem6(qm(Q(2),qa(x,Q(30))),[[qa(x,Q(30)),'the half-cone is given, not doubled'],[qm(Q(2),x),'the atom’s own width is left out'],[qa(qm(Q(2),x),Q(30)),'the atom’s width is counted on one side only'],[qa(x,Q(60)),'the centre’s angle is not doubled']]),{par:1});
/* metal-buffer: mmol/L of holder to mmol/L of calcium to add, holder × target/(target + K) */
T('21·chem6.buffer','21·chem6','millimoles a litre','millimoles a litre','the metal-buffer technique',
  q=>{ const c=pk([[Q(1,10),Q(3,20),'0.10','0.15'],[Q(1,10),Q(1,10),'0.10','0.10'],[Q(1,5),Q(1,10),'0.20','0.10'],[Q(1,20),Q(3,20),'0.05','0.15'],[Q(3,10),Q(1,10),'0.30','0.10']].filter(c=>nice(qm(q.v,qd(c[0],qa(c[0],c[1]))))&&q.v.p/q.v.q<=200)); return c?{t:c[0],K:c[1],ts:c[2],Ks:c[3]}:null; },
  p=>'that is the strength of a holder that wraps calcium; free calcium is the let-go constant, here '+p.Ks+' µmol/L, times bound over free holder, and the target is '+p.ts+' µmol/L free: find how much calcium to add, in millimoles a litre, so that the right share of the holder is bound',
  (p,x)=>qm(x,qd(p.t,qa(p.t,p.K))),
  (p,x)=>V_r21chem6(qm(x,qd(p.t,qa(p.t,p.K))),[[qm(x,qd(p.t,p.K)),'the ratio of bound to free is taken as the bound share of all the holder'],[qm(x,qd(p.K,qa(p.t,p.K))),'bound and free are swapped'],[x,'the whole holder is loaded'],[qm(x,Q(1,2)),'the holder is loaded half and half, whatever the target']]));
//@src
S('21·chem6.s_holder','21·chem6','millimoles a litre','a holder solution',()=>{ const n=pk([5,10,10,15,20,30]), w=pk(WHO); return {v:Q(n),story:w+' makes up a solution of a calcium holder at '+AT()+': '+n+' millimoles a litre.'}; });
S('21·chem6.s_ligand','21·chem6','degrees of angle','a held molecule’s outer atom',()=>{ const n=pk([30,35,40,45,50,55]), w=pk(WHO); return {v:Q(n),story:w+' builds a model of a phosphine held by a nickel atom at '+AT()+': seen from the nickel, the centre of its outermost atom lies '+n+' degrees off the axis.'}; });
