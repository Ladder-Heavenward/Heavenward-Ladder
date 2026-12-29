/* 27·comp2 How Does a Machine Solve a Huge System? (computing, rung 27). Techniques: thin-store, sweep, largest-stretch, no-spoil,
   renumber, cut, polish, whole-lead.
   Numbers from the page: a grid of a thousand points a side, a million unknowns, at most five entries a row that are not 0; three
   lists, the row starts one longer than the rows; the rows 4x₁ − x₂ = 3, −x₁ + 4x₂ − x₃ = 2, −x₂ + 4x₃ = 3, each sweep
   x₁ ← (3 + x₂)/4; the row ratio 0.5 as a ceiling, the newest-values form squaring the plain stretch (0.354 to 0.125); elimination
   at about n³/3 steps, a polish at about n²; a star numbered centre first fills (n − 1)(n − 2) entries; whole-lead elimination
   aᵢⱼ ← (aₖₖaᵢⱼ − aᵢₖaₖⱼ) over the lead before, 2 · 3 − 1 · 1 = 5. Times of runs are made-up cases.
   No link: the no-spoil technique's coefficients need a whole grid and vector, and the cut technique's m⁴ against m³ is a growth
   rate, not an amount to carry; the overshoot's best ω needs a root. */
//@nl
const W_r27comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r27comp2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* thin-store: n rows of e entries each are held as e·n entries, e·n columns and n + 1 row starts */
nl('27·comp2.lists',{cite:'the thin-store technique',mk:()=>({e:pick([3,5])}),
  say:(p,x,nm)=>'a thin grid has '+nm+' rows, each with '+p.e+' entries that are not 0, and is stored as three lists: the entries row by row, the column of each, and where each row starts, with one more start to mark the end; give how many numbers the three lists hold',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=99?G_r27comp2(Q(2*p.e*n+n+1)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r27comp2(Q(2*p.e*n+n+1),[['the whole grid is stored, zeros and all',Q(n*n)],['only the entries are counted, not their columns and row starts',Q(p.e*n)],['the mark at the end of the row starts is forgotten',Q(2*p.e*n+n)],['the entries and their columns are counted, the row starts forgotten',Q(2*p.e*n)]]):[]; },
  ln:(x,p,r)=>'2 · '+p.e+' · '+qs(x)+' + '+qs(x)+' + 1 = '+r});
/* renumber: a star with its centre eliminated first fills (n − 1)(n − 2) entries */
nl('27·comp2.fill',{cite:'the renumber technique',mk:()=>({}),
  say:(p,x,nm)=>'a grid ties one unknown to every other and the rest only to it and themselves, a star of '+nm+' unknowns, and the centre is eliminated first; give how many new entries fill in',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=32?G_r27comp2(Q((n-1)*(n-2))):null; },
  w:x=>{ const n=wh(x); return n?W_r27comp2(Q((n-1)*(n-2)),[['every row is taken to fill in every column, the entries already there counted too',Q((n-1)*(n-1))],['each new join is counted once, not once each side',Q((n-1)*(n-2)/2)],['the centre is taken as numbered last, so nothing fills',null],['the whole grid is counted',Q(n*n)]]):[]; },
  ln:(x,p,r)=>'('+qs(x)+' − 1)('+qs(x)+' − 2) = '+r});
/* sweep: reset an unknown from its own row with the others held: x₁ ← (b + x₂)/4 */
nl('27·comp2.sweep',{cite:'the sweep technique',mk:()=>({b:pick([3,2,5,1])}),
  say:(p,x,nm)=>'a row of a system reads 4x₁ − x₂ = '+p.b+', and in this sweep x₂ holds '+nm+'; reset x₁ from its own row with x₂ held, and give the new x₁',
  f:(x,p)=>x.p>0?G_r27comp2(qd(qa(Q(p.b),x),Q(4))):null,
  w:(x,p)=>W_r27comp2(qd(qa(Q(p.b),x),Q(4)),[['the sign of x₂ is kept on moving it across',x.p*4<p.b*x.q*4?qd(qsub(Q(p.b),x),Q(4)):null],['only the right side is divided by the middle entry',qa(qd(Q(p.b),Q(4)),x)],['the row is multiplied by the middle entry, not divided',qm(qa(Q(p.b),x),Q(4))],['x₂ is divided by 4 and the right side forgotten',qd(x,Q(4))]]),
  ln:(x,p,r)=>'x₁ = ('+p.b+' + '+qs(x)+') ÷ 4 = '+r});
/* sweep: when every middle entry outweighs the rest of its row, the largest error shrinks by at least the row ratio each sweep */
nl('27·comp2.shrink',{cite:'the sweep technique',mk:()=>({k:pick([Q(1,2),Q(1,3),Q(1,4)]),s:pick([2,3])}),
  say:(p,x,nm)=>'the largest error of a sweep’s guess is '+nm+', and in every row the middle entry outweighs the rest, the largest row ratio being '+qs(p.k)+'; give the most the largest error can be after '+p.s+' more sweeps',
  f:(x,p)=>x.p>0?G_r27comp2(qm(x,p.s===2?qm(p.k,p.k):qm(p.k,qm(p.k,p.k)))):null,
  w:(x,p)=>{ const K=p.s===2?qm(p.k,p.k):qm(p.k,qm(p.k,p.k)); return W_r27comp2(qm(x,K),[['the ratio is used once, as if for a single sweep',qm(x,p.k)],['the ratio is taken off once a sweep, not multiplied',qm(x,qsub(Q(1),qm(Q(p.s),p.k)))],['the ratio is multiplied by the sweeps, not raised to them',qm(x,qm(Q(p.s),p.k))],['one sweep too many is counted',qm(x,qm(K,p.k))]]); },
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+(p.s===2?'²':'³')+' = '+r});
/* largest-stretch: for grids like the rod's, the newest-values sweep squares the plain sweep's largest stretch, and in the long run multiplies the error by it */
nl('27·comp2.newest',{cite:'the largest-stretch technique',mk:()=>({s:pick([Q(1,2),Q(1,3),Q(2,3)])}),
  say:(p,x,nm)=>'the plain sweep’s step grid on a rod of points tied to their neighbours has largest stretch '+qs(p.s)+', and the form that uses each new value at once squares it for such grids; in the long run its error is '+nm+': give the error one newest-values sweep later',
  f:(x,p)=>x.p>0?G_r27comp2(qm(x,qm(p.s,p.s))):null,
  w:(x,p)=>W_r27comp2(qm(x,qm(p.s,p.s)),[['the plain sweep’s stretch is used, not its square',qm(x,p.s)],['the stretch is halved, not squared',qm(x,qd(p.s,Q(2)))],['the stretch is cubed',qm(x,qm(p.s,qm(p.s,p.s)))],['the error is divided by the squared stretch',qd(x,qm(p.s,p.s))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.s)+'² = '+r});
/* whole-lead: aᵢⱼ ← (aₖₖaᵢⱼ − aᵢₖaₖⱼ) over the lead before, which always divides */
nl('27·comp2.lead',{cite:'the whole-lead technique',mk:()=>{ const c=pick([[2,1,1,1],[5,3,1,2],[3,1,2,1],[4,2,2,2],[6,2,3,3]]); return {k:c[0],i:c[1],j:c[2],L:c[3]}; },
  say:(p,x,nm)=>'whole-number elimination has lead aₖₖ = '+p.k+', aᵢₖ = '+p.i+' and aₖⱼ = '+p.j+', the lead of the step before being '+p.L+', and the entry aᵢⱼ is '+nm+'; give the new entry, multiplying by the lead and dividing by the lead before',
  f:(x,p)=>{ const a=wh(x); if(!a||a<1) return null; const n=p.k*a-p.i*p.j; return n>0&&n%p.L===0?G_r27comp2(Q(n/p.L)):null; },
  w:(x,p)=>{ const a=wh(x); const n=p.k*a-p.i*p.j; return W_r27comp2(Q(n,p.L),[['the division by the lead before is forgotten',p.L>1?Q(n):null],['the product aᵢₖaₖⱼ is added, not taken off',Q(p.k*a+p.i*p.j,p.L)],['plain elimination is done, dividing by the lead',qsub(Q(a),Q(p.i*p.j,p.k))],['the lead itself is used as the divisor',Q(n,p.k)]]); },
  ln:(x,p,r)=>'('+p.k+' · '+qs(x)+' − '+p.i+' · '+p.j+') ÷ '+p.L+' = '+r});
sd('27·comp2.counts','27·comp2','rows, entries and errors',()=>pick([Q(3),Q(4),Q(5),Q(6),Q(8),Q(10),Q(12),Q(20),Q(1,2),Q(1,4),Q(3,4),Q(1,3),Q(2,3),Q(1)]));
//@st
const SI_r27comp2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r27comp2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r27comp2(v);
const V_r27comp2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r27comp2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r27comp2=v=>v.p/v.q;
/* thin-store: elimination grows as n³, so k times the unknowns takes k³ times as long */
const WG_r27comp2=(x,k)=>V_r27comp2(qm(x,Q(k*k*k)),[[qm(x,Q(k)),'the time is taken to grow as the unknowns, as a product by a thin grid does'],[qm(x,Q(k*k)),'the time is taken to grow as the entries of the whole grid'],[qm(x,Q(k*k*k,3)),'the third in n³/3 is taken again on the ratio'],[qm(x,Q(k*k*k*k)),'the time is taken to grow as n⁴, as banded elimination does']]);
T('27·comp2.grow','27·comp2','hours','hours','the thin-store technique',
  q=>{ const v=F_r27comp2(q.v); if(v<0.1||v>200) return null; const k=pk([2,3,4,5].filter(k=>OK_r27comp2(qm(q.v,Q(k*k*k)))&&WG_r27comp2(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is the time a machine takes to solve a system by plain elimination, which costs about n³/3 steps for n unknowns; a system with '+p.k+' times as many unknowns, treated the same way: find its time in hours',
  (p,x)=>qm(x,Q(p.k*p.k*p.k)),
  (p,x)=>WG_r27comp2(x,p.k));
/* polish: one polish costs about n² steps against the first solve's n³/3, a share 3/n of its time */
const WP_r27comp2=(x,n)=>V_r27comp2(qm(x,Q(3000,n)),[[qm(x,Q(1000)),'the polish is taken to cost a whole new solve'],[qm(x,Q(1000,n)),'the third in n³/3 is forgotten'],[qm(x,Q(3,n)),'the answer in seconds is written as milliseconds'],[qm(x,Q(3000*3,n*n)),'the polish is taken to cost n steps, not n²']]);
T('27·comp2.polish','27·comp2','seconds','milliseconds','the polish technique',
  (q,c)=>{ const v=F_r27comp2(q.v); if(v<0.1||v>2000) return null; const n=pk([300,500,600,1000,1500,3000].filter(n=>OK_r27comp2(qm(q.v,Q(3000,n)))&&WP_r27comp2(q.v,n).length===3)); return n?{n}:null; },
  p=>'that is the time a first solve of '+p.n.toLocaleString('en-US')+' unknowns takes, at about n³/3 steps; one polish, finding the leftover and solving for the correction with the row moves already found, takes about n² steps: find the time of one polish in milliseconds',
  (p,x)=>qm(x,Q(3000,p.n)),
  (p,x)=>WP_r27comp2(x,p.n));
//@src
S('27·comp2.s_solve','27·comp2','seconds','a solve on a desk machine',()=>{ const n=pk([2,3,5,6,10,20,30,60]), w=pk(WHO); return {v:Q(n),story:w+' times a solve of a heat model on a desk machine at '+AT()+': '+n+' seconds.'}; });
S('27·comp2.s_run','27·comp2','hours','an overnight run',()=>{ const n=pk([1,2,3,4,6,8]), w=pk(WHO); return {v:Q(n),story:w+' sets a plate model solving overnight at '+AT()+': it takes '+n+' hours.'}; });
