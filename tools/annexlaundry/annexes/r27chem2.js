/* 27·chem2 How Does Symmetry Cut a Material's Numbers Down to a Few? (chemistry, rung 27). Techniques: turn-count, special-place,
   fill, six-list, cubic, lopsidedness, mixing. Numbers only from the page: turn counts H₂ 2, HD 1, CH₄ 4 × 3 = 12, water 2,
   ammonia 3, benzene 12, K → 2 × 2/1² = 4; graphene's 12 symmetries, kept by 12, 6, 4, 2 giving 1, 2, 3, 6 copies; the cell count
   8 × 1/8 + 6 × 1/2 + 4 = 8; a symmetric 3 by 3 grid packed in six numbers, 6 × 6 stiffness symmetric in 21; the direction ratio
   2C₄₄/(C₁₁ − C₁₂) and the shear push (C₁₁ − C₁₂)e; Maxwell's 2(1 − φ)/(2 + φ) for beads (0.4 gives 0.5) and (3φ − 1)/2 above a
   third. Other gaps, strains and shares are made-up cases.
   No link: the fill technique gives π√3/16 and the bond length √3a/4, and the lopsidedness takes a root; neither is exact. */
//@nl
const W_r27chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r27chem2=v=>!!v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
/* turn-count: places one atom can be sent times the turns that keep it */
nl('27·chem2.turns',{cite:'the turn-count technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'one atom of a molecule can be sent by its turns to '+nm+' places, and '+p.k+' '+(p.k===1?'turn keeps':'turns keep')+' it where it is, the one that does nothing included; give the molecule’s turn count',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.k<=999?Q(n*p.k):null; },
  w:(x,p)=>W_r27chem2(Q(x.p*p.k),[['only the places are counted',x],['the places and the turns are added',Q(x.p+p.k)],['the turns that keep it are given',Q(p.k)],['the do-nothing turn is left out',p.k>1?Q(x.p*(p.k-1)):null]]),
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r});
/* turn-count: a balance ratio carries the starting molecules' turn counts over the products' */
nl('27·chem2.ratio',{cite:'the turn-count technique',mk:()=>pick([{s:2,t:1,u:1},{s:2,t:2,u:1},{s:3,t:1,u:1},{s:1,t:2,u:1},{s:2,t:3,u:1}]),
  say:(p,x,nm)=>'two starting molecules with turn counts '+nm+' and '+p.s+' swap atoms into two products with turn counts '+p.t+' and '+p.u+', and only symmetry differs between them; give the balance ratio it sets',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>60) return null; const v=Q(n*p.s,p.t*p.u); return OK_r27chem2(v)?v:null; },
  w:(x,p)=>W_r27chem2(Q(x.p*p.s,p.t*p.u),[['the ratio is turned upside down',Q(p.t*p.u,x.p*p.s)],['symmetry is taken to change nothing',Q(1)],['the turn counts are added, not multiplied',Q(x.p+p.s,p.t+p.u)]]),
  ln:(x,p,r)=>'('+qs(x)+' × '+p.s+') ÷ ('+p.t+' × '+p.u+') = '+r});
/* special-place: copies a cell = symmetries ÷ how many keep the point */
nl('27·chem2.copies',{cite:'the special-place technique',mk:()=>({G:pick([8,12,16,24,48])}),
  say:(p,x,nm)=>'a repeating pattern has '+p.G+' symmetries once the slides by whole cells are set aside, and '+nm+' of them keep a point in place; give how many copies of that point one cell holds',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&p.G%n===0&&n<p.G?Q(p.G/n):null; },
  w:(x,p)=>W_r27chem2(Q(p.G/x.p),[['the symmetries are counted, not divided by those that keep the point',Q(p.G)],['the symmetries that keep it are taken away, not divided out',Q(p.G-x.p)],['the symmetries that keep the point are given',x],['the two are multiplied',Q(p.G*x.p)]]),
  ln:(x,p,r)=>p.G+' ÷ '+qs(x)+' = '+r});
/* fill: corners, faces and atoms inside counted by their shares */
nl('27·chem2.cell',{cite:'the fill technique',mk:()=>pick([{f:1,t:'corners and face centres'},{f:0,t:'the corners'}]),
  say:(p,x,nm)=>'a cubic cell has atoms at '+p.t+' and '+nm+' more wholly inside; count each corner atom as an eighth'+(p.f?' and each face atom as a half':'')+', and give the atoms in one cell',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=200?Q(n+1+3*p.f):null; },
  w:(x,p)=>W_r27chem2(Q(x.p+1+3*p.f),[['every corner and face atom is counted whole',Q(x.p+8+6*p.f)],['only the atoms inside are counted',x],['the corners are counted as halves',Q(x.p+4+3*p.f)],['the corners are left out',Q(x.p+3*p.f)]]),
  ln:(x,p,r)=>'8 × 1/8 '+(p.f?'+ 6 × 1/2 ':'')+'+ '+qs(x)+' = '+r});
/* six-list: a symmetric n by n grid needs n(n + 1)/2 numbers */
nl('27·chem2.six',{cite:'the six-list technique',mk:()=>({}),
  say:(p,x,nm)=>'a grid of '+nm+' by '+nm+' numbers is symmetric, each number across the middle equal to its mirror; give how many numbers describe it',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=40?Q(n*(n+1)/2):null; },
  w:x=>{ const n=x.p; return W_r27chem2(Q(n*(n+1)/2),[['every place is counted',Q(n*n)],['the middle is left out',Q(n*(n-1)/2)],['the half is taken of all the places',n%2===0?Q(n*n/2):null],['only the middle is counted',Q(n)]]); },
  ln:(x,p,r)=>qs(x)+' × ('+qs(x)+' + 1) ÷ 2 = '+r});
/* cubic: the direction ratio 2C₄₄/(C₁₁ − C₁₂), with C₄₄ in hand */
nl('27·chem2.aniso',{cite:'the cubic technique',mk:()=>({g:pick([40,50,60,80,100,120,320])}),
  say:(p,x,nm)=>'a cubic crystal has C₄₄ = '+nm+' gigapascals and C₁₁ − C₁₂ = '+p.g+' gigapascals; give its direction ratio',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(qm(x,Q(2)),Q(p.g)); return OK_r27chem2(v)?v:null; },
  w:(x,p)=>W_r27chem2(qd(qm(x,Q(2)),Q(p.g)),[['the 2 is left out',qd(x,Q(p.g))],['the ratio is turned upside down',qd(Q(p.g),qm(x,Q(2)))],['every cubic crystal is taken to be the same every way',Q(1)],['the half goes on top',qd(x,Q(2*p.g))]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' ÷ '+p.g+' = '+r});
/* mixing: insulating beads filling a share φ leave 2(1 − φ)/(2 + φ) of the liquid's conductivity */
nl('27·chem2.beads',{cite:'the mixing technique',mk:()=>({}),
  say:(p,x,nm)=>'insulating beads fill a share '+nm+' of a bed and salt water fills the rest; by Maxwell’s rule for scattered spheres, give the bed’s conductivity as a share of the water’s',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(1))) return null; const v=qd(qm(Q(2),qsub(Q(1),x)),qa(Q(2),x)); return OK_r27chem2(v)?v:null; },
  w:x=>W_r27chem2(qd(qm(Q(2),qsub(Q(1),x)),qa(Q(2),x)),[['the share of water is given, as if the current ran straight',qsub(Q(1),x)],['the beads’ share is given',x],['the 2 on top is left out',qd(qsub(Q(1),x),qa(Q(2),x))],['the bead share is taken away below, not added',qd(qm(Q(2),qsub(Q(1),x)),qsub(Q(2),x))]]),
  ln:(x,p,r)=>'2(1 − '+qs(x)+') ÷ (2 + '+qs(x)+') = '+r});
/* mixing: conducting grains in an insulator treated alike, (3φ − 1)/2 of the grains' conductivity above a third */
nl('27·chem2.chain',{cite:'the mixing technique',mk:()=>({}),
  say:(p,x,nm)=>'metal grains fill a share '+nm+' of an insulating plastic; treating both parts alike, as spheres in the mix itself, give the mix’s conductivity as a share of the grains’',
  f:x=>{ if(!qlt(Q(1,3),x)||!qlt(x,Q(1))) return null; const v=qd(qsub(qm(Q(3),x),Q(1)),Q(2)); return OK_r27chem2(v)?v:null; },
  w:x=>W_r27chem2(qd(qsub(qm(Q(3),x),Q(1)),Q(2)),[['the grains’ share is given',x],['the half is left out',qsub(qm(Q(3),x),Q(1))],['Maxwell’s scattered-sphere rule is used, which gives nothing',null],['the 1 is left off',qd(qm(Q(3),x),Q(2))],['the share is taken from a half, not a third',qsub(x,Q(1,2))]]),
  ln:(x,p,r)=>'(3 × '+qs(x)+' − 1) ÷ 2 = '+r});
sd('27·chem2.counts','27·chem2','places, counts, stiffnesses and shares',()=>pick([pick([2,3,4,6,12]),pick([1,2,4,6,8]),pick([20,30,40,50,60,80,160]),pick([Q(1,4),Q(2,5),Q(1,2),Q(2,3),Q(3,4),Q(3,5)])]));
//@st
const SI_r27chem2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r27chem2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r27chem2(v)&&qf(v)<=99999;
const V_r27chem2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r27chem2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* cubic: C₁₁ − C₁₂ in gigapascals to the shear push in megapascals for a stretch-and-squeeze of e, (C₁₁ − C₁₂)e */
T('27·chem2.push','27·chem2','gigapascals','megapascals','the cubic technique',
  q=>{ const e=pk([1,2,3,5].filter(e=>OKS_r27chem2(qm(q.v,Q(e))))); return e?{e}:null; },
  p=>'that is C₁₁ − C₁₂ of a cubic crystal; stretched by '+p.e+' parts in a thousand along one cube edge and squeezed by as much along another, it is sheared across the cube face with a push of (C₁₁ − C₁₂)e: find that push in megapascals',
  (p,x)=>qm(x,Q(p.e)),
  (p,x)=>V_r27chem2(qm(x,Q(p.e)),[[qm(x,Q(2*p.e)),'the difference of the two pushes, 2(C₁₁ − C₁₂)e, is given'],[qm(x,Q(p.e,2)),'the strain is halved as if the shear were e, not 2e'],[qm(x,Q(1000*p.e)),'the gigapascals are not turned into megapascals']]));
/* cubic: the C₄₄ a cubic crystal needs to shear alike every way, (C₁₁ − C₁₂)/2 */
T('27·chem2.alike','27·chem2','gigapascals','gigapascals','the cubic technique',
  q=>OKS_r27chem2(qd(q.v,Q(2)))?{}:null,
  ()=>'that is C₁₁ − C₁₂ of a cubic crystal; it would shear the same in every direction when its direction ratio 2C₄₄/(C₁₁ − C₁₂) is 1: find the C₄₄ that makes it so, in gigapascals',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r27chem2(qd(x,Q(2)),[[qm(x,Q(2)),'the 2 is put on the wrong side'],[x,'C₄₄ is taken equal to C₁₁ − C₁₂'],[qd(x,Q(4)),'the gap is halved twice']]));
//@src
S('27·chem2.s_cubic','27·chem2','gigapascals','a cubic crystal’s stiffness gap',()=>{ const m=pk([['copper',47],['aluminium',46],['silicon',102],['tungsten',320]]), w=pk(WHO); return {v:Q(m[1]),story:w+' reads a table of stiffnesses at '+AT()+': for '+m[0]+', C₁₁ − C₁₂ is '+m[1]+' gigapascals.'}; });
