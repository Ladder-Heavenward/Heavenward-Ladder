/* 20·cvl Why Does a River Suddenly Jump? (civil engineering, rung 20). Techniques: energy, two-depths, least-energy depth, jump,
   hundred-year flood. Numbers only from the page: q = 2 m² a second per metre of width, v = q/y; the energy at the critical depth is
   1.5 y_c; the jump y₂ = (y₁/2)(√(1 + 8F²) − 1) with F² = v²/(g y₁); none in n years has chance (1 − p)ⁿ, at least one 1 − (1 − p)ⁿ.
   Other flows, Froude numbers and yearly chances are cases (F² picked so that 1 + 8F² is a square: 3, 6, 10, 15; floods with a chance
   of 1 in 2, 1 in 4, 1 in 5 or 1 in 10 a year, since 0.99ⁿ never gives a short exact percent).
   No link: E = y + q²/(2gy²) and y_c = (q²/g)^(1/3) carry g = 9.81 and a cube root, never exact; the two-depths reading needs a cubic.
   The live web's 20·cvl.energy and 20·cvl.channel are kept apart from these ids. */
//@st
const OK_r20cvl=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r20cvl=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r20cvl(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r20cvl=(a,b)=>qa(a,qn(b));
const pw_r20cvl=(a,n)=>{ let r=Q(1); for(let i=0;i<n;i++) r=qm(r,a); return r; };
/* energy: a depth to the flow's speed, v = q/y, for a flow q per metre of width */
T('20·cvl.speed','20·cvl','metres','metres a second','the energy technique',
  (q,c)=>{ const f=pk([1,2,3,4,2].filter(f=>qf(q.v)>=0.1&&qf(q.v)<=5&&OK_r20cvl(qd(Q(f),q.v),'metres a second')&&qf(Q(f))/qf(q.v)<=20)); return f?{f}:null; },
  p=>'that is the depth of water in a channel carrying '+p.f+' m² a second for each metre of its width; the same flow passes through any depth, so its speed is the flow over the depth: find the speed in metres a second',
  (p,x)=>qd(Q(p.f),x),
  (p,x)=>V_r20cvl(qd(Q(p.f),x),'metres a second',[[qd(x,Q(p.f)),'the depth is divided by the flow'],[qm(Q(p.f),x),'the flow is multiplied by the depth'],[qd(Q(p.f),qm(x,x)),'the flow is divided by the depth squared, as in the speed term'],[qd(Q(p.f),qm(x,Q(2))),'the flow is shared over twice the depth']]));
/* least-energy depth: the critical depth to the least energy, 1.5 y_c, the speed term being half the depth there */
T('20·cvl.least','20·cvl','metres','metres','the least-energy depth technique',
  q=>qf(q.v)>=0.1&&qf(q.v)<=20&&OK_r20cvl(qm(q.v,Q(3,2)),'metres')?{}:null,
  ()=>'that is the critical depth of a flow, where its energy as a height, depth plus speed term, is least; there the speed term is half the depth: find the least energy, as a height in metres',
  (p,x)=>qm(x,Q(3,2)),
  (p,x)=>V_r20cvl(qm(x,Q(3,2)),'metres',[[x,'the speed term is left out, the energy taken as the depth'],[qm(x,Q(2)),'the speed term is taken as the whole depth'],[qd(x,Q(2)),'the speed term alone is given'],[qm(x,Q(4,3)),'the speed term is taken as a third of the depth']]));
/* jump: the fast depth to the deep side's depth, y₂ = (y₁/2)(√(1 + 8F²) − 1), F² picked so the root is whole */
T('20·cvl.jump','20·cvl','metres','metres','the jump technique',
  q=>{ const F=pk([3,6,10,15].filter(F=>qf(q.v)>=0.05&&qf(q.v)<=3&&OK_r20cvl(qm(q.v,Q((Math.sqrt(1+8*F)-1)/2)),'metres'))); return F?{F,k:Math.sqrt(1+8*F)}:null; },
  p=>'that is the depth of fast water entering a jump, its speed squared being '+p.F+' times g times its depth, so F² = '+p.F+'; momentum kept puts the deep side at half the fast depth times (√(1 + 8F²) − 1), and √(1 + 8 × '+p.F+') = '+p.k+': find the deep side’s depth in metres',
  (p,x)=>qm(x,Q((p.k-1)/2)),
  (p,x)=>V_r20cvl(qm(x,Q((p.k-1)/2)),'metres',[[qm(x,Q(p.k,2)),'the 1 is not taken from the root'],[qm(x,Q(p.k-1)),'the half is left out'],[qm(x,Q(p.F)),'the depth is multiplied by F² itself'],[qm(x,Q(p.k)),'the depth is multiplied by the root alone'],[qm(x,Q(p.k+1,2)),'the 1 is added to the root, not taken off']]));
/* hundred-year flood: years of service to the chance in percent of at least one flood with chance p each year, 1 − (1 − p)ⁿ */
T('20·cvl.flood','20·cvl','years','percent','the hundred-year flood technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1||q.v.p>6) return null; const n=q.v.p; const P=pk([2,4,5,10].filter(d=>nice(qm(Q(100),sub_r20cvl(Q(1),pw_r20cvl(Q(d-1,d),n)))))); return P?{d:P,n}:null; },
  p=>'that is how long a channel must serve; a flood of a certain size has a chance of 1 in '+p.d+' in any one year, and the years are independent, so their chances of no flood multiply: find the chance, in percent, of at least one such flood in that time',
  (p,x)=>qm(Q(100),sub_r20cvl(Q(1),pw_r20cvl(Q(p.d-1,p.d),p.n))),
  (p,x)=>V_r20cvl(qm(Q(100),sub_r20cvl(Q(1),pw_r20cvl(Q(p.d-1,p.d),p.n))),'percent',[[qm(Q(100),pw_r20cvl(Q(p.d-1,p.d),p.n)),'the chance of no flood is given'],[Q(100*p.n,p.d),'the yearly chances are added'],[qm(Q(100),pw_r20cvl(Q(1,p.d),p.n)),'the chance of a flood every year is given'],[Q(100),'the flood is taken to come for certain once its years are up']]));
//@src
S('20·cvl.s_fast','20·cvl','metres','fast water below a spillway',()=>{ const n=pk([[Q(3,10),'0.3'],[Q(1,4),'0.25'],[Q(1,2),'0.5'],[Q(2,5),'0.4'],[Q(1,5),'0.2']]), w=pk(WHO); return {v:n[0],story:w+' measures the thin fast water racing off a spillway at '+AT()+': '+n[1]+' metres deep.'}; });
S('20·cvl.s_life','20·cvl','years','a channel’s service',()=>{ const n=pk([2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' plans a temporary channel round a building site at '+AT()+': it must serve '+n+' years.'}; });
