/* 17·space10 How Is a Rocket Made Ready to Fly Again? (spacecraft, rung 17). Techniques: trade-factor, fairing-recovery,
   engine-check, coking, turnaround. Numbers only from the page: gear on the booster costs about an eighth of its mass in payload,
   on the upper stage all of it; a part back fit with chance q serves 1/(1 − q) flights, so its cost a flight is its build cost
   times (1 − q) plus each recovery (6 units, 0.5 a flight, q = 0.8: 1.7); n engines each needing a swap with chance q need nq
   swaps on average; a layer's rise is q·t/k (50 MW a square metre, coke k = 2, 5 microns: 125 K; 0.2 microns a flight is 5 K a
   flight, 100 K allowed: 20 flights); turnaround T with a launch every d days needs T/d stages, rounded up (13 and 4: 4 boosters).
   Other costs, chances, heat flows and days are cases; prices are in dollars as cases, the page's units being bare.
   No link: the chance of a stage flying with no swap, (1 − q)^n, and one engine's halving run, ln 2 / −ln(1 − q), come out exact
   only with fractions too fine for the cards; the trade factor's slopes (0.026, 0.191) are not exact. */
//@nl
const W3_r17space10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* engine-check: n engines each needing a swap with chance q need nq swaps on average */
nl('17·space10.swaps',{cite:'the engine-check technique',mk:()=>({q:pick([Q(1,10),Q(1,5),Q(1,4),Q(1,8),Q(1,12)])}),
  say:(p,x,nm)=>'a returned stage has '+nm+' engines, and each needs a swap after a flight with chance '+qs(p.q)+'; expected values add: give the swaps it needs on average',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=40?qm(x,p.q):null; },
  w:(x,p)=>W3_r17space10(qm(x,p.q),[['the chance is taken as the swaps for the whole stage',p.q],['the engines are divided by the chance, not multiplied',qd(x,p.q)],['the chance of a clean engine is used',qm(x,qa(Q(1),qn(p.q)))],['one swap is counted for every engine',x]]),
  ln:(x,p,r)=>'n q = '+qs(x)+' × '+qs(p.q)+' = '+r});
/* coking: kelvin of rise allowed over kelvin added each flight gives the flights before cleaning */
nl('17·space10.cokeruns',{cite:'the coking technique',mk:()=>({k:pick([5,4,2,10])}),
  say:(p,x,nm)=>'a film of coke growing each flight raises an engine wall’s temperature by '+p.k+' K a flight, and the wall may run '+nm+' K hotter before it must be cleaned: give the flights before cleaning',
  f:(x,p)=>{ const n=wh(x); return n&&n%p.k===0&&n/p.k>=2&&n/p.k<=60?Q(n/p.k):null; },
  w:(x,p)=>W3_r17space10(Q(wh(x)/p.k),[['the rise allowed is multiplied by the rise a flight',wh(x)*p.k],['the rise allowed is taken as the flights',x],['one flight is added for the first',wh(x)/p.k+1],['the rise a flight is taken off the rise allowed',wh(x)-p.k]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
/* turnaround: a turnaround of T days and a launch every d days need T/d stages in rotation, rounded up */
nl('17·space10.fleet',{cite:'the turnaround technique',mk:()=>({d:pick([2,3,4,5,7])}),
  say:(p,x,nm)=>'a booster’s turnaround, its longest chain of waits from landing to liftoff, is '+nm+' days, and the fleet launches every '+p.d+' days: give the fewest boosters in rotation',
  f:(x,p)=>{ const T=wh(x); return T&&T>p.d&&T<=120&&T%p.d!==0?Q(Math.ceil(T/p.d)):null; },
  w:(x,p)=>{ const T=wh(x); return W3_r17space10(Q(Math.ceil(T/p.d)),[['the share is rounded down, not up',Math.floor(T/p.d)],['the days between launches are divided by the turnaround, d over T, and rounded up',Math.ceil(p.d/T)],['the turnaround is multiplied by the launches, not divided',T*p.d],['one spare is added on top of the rounded share',Math.ceil(T/p.d)+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.d+' rounded up = '+r});
/* turnaround: the longest chain of waits sets the turnaround; shortening a task beside it gains nothing */
nl('17·space10.chain',{cite:'the turnaround technique',mk:()=>({a:pick([1,2,3]),b:pick([2,3,4])}),
  say:(p,x,nm)=>'a booster’s work runs through a chain of '+nm+' days to the engine checks, then '+p.b+' days of engine checks and '+p.a+(p.a===1?' day':' days')+' of fin work side by side, both waiting on the hangar, then 4 days of refit and rolling out: give the turnaround in days',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=60?Q(n+Math.max(p.a,p.b)+4):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17space10(Q(n+Math.max(p.a,p.b)+4),[['the tasks side by side are added, as if one waited on the other',n+p.a+p.b+4],['the shorter of the tasks side by side is taken',p.a===p.b?null:n+Math.min(p.a,p.b)+4],['the refit and rolling out are left off',n+Math.max(p.a,p.b)],['the side-by-side tasks are left out',n+4]]); },
  ln:(x,p,r)=>qs(x)+' + '+Math.max(p.a,p.b)+' + 4 = '+r});
sd('17·space10.days','17·space10','days and engine counts',()=>pick([9,13,10,5,6,8,11,14,17,20,100]));
//@st
const OK_r17space10=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)||v.p/v.q>99999) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  let n=BigInt(v.p); const d=BigInt(v.q); for(let i=0;i<=4;i++){ if(n%d===BigInt(0)){ let t=n/d; while(t>BigInt(0)&&t%T===BigInt(0)) t/=T; return t<BigInt(10000); } n*=T; } return false; };
const V_r17space10=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17space10(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const C_r17space10=(r,u,c)=>OK_r17space10(r,u)&&V_r17space10(r,u,c).length===3;
/* trade-factor: kilograms of recovery gear to payload lost, an eighth on the booster */
T('17·space10.trade','17·space10','kilograms','kilograms to orbit','the trade-factor technique',
  q=>qf(q.v)>=8&&qf(q.v)<=40000&&C_r17space10(qm(q.v,Q(1,8)),'kilograms to orbit',[[q.v,''],[qm(q.v,Q(8)),''],[qm(q.v,Q(7,8)),''],[qm(q.v,Q(1,4)),'']])?{}:null,
  ()=>'that is the mass of legs, fins and plumbing added to a launcher’s booster to bring it home; holding the total speed fixed, each kilogram on the booster costs about an eighth of a kilogram of payload: find the payload it costs, in kilograms to orbit',
  (p,x)=>qm(x,Q(1,8)),
  (p,x)=>V_r17space10(qm(x,Q(1,8)),'kilograms to orbit',[[x,'the upper stage’s rule is used: a kilogram for a kilogram'],[qm(x,Q(8)),'the gear is multiplied by eight instead of divided'],[qm(x,Q(7,8)),'the payload kept is given, not the payload lost'],[qm(x,Q(1,4)),'the eighth is counted for each of two stages']]));
/* fairing-recovery: dollars for a new pair of halves to dollars a flight, build times (1 − q) plus each recovery */
T('17·space10.fairing','17·space10','dollars','dollars','the fairing-recovery technique',
  (q,c)=>{ if(!(qf(q.v)>=1000&&qf(q.v)<=90000000)) return null; const C=pk([[Q(4,5),Q(1,12)],[Q(1,2),Q(1,12)],[Q(3,4),Q(1,10)],[Q(9,10),Q(1,12)],[Q(4,5),Q(1,20)]].filter(([r,s])=>{ const R=qa(qm(q.v,qa(Q(1),qn(r))),qm(q.v,s)); return C_r17space10(R,'dollars',[[q.v,''],[qm(q.v,qa(Q(1),qn(r))),''],[qa(qm(q.v,r),qm(q.v,s)),''],[qa(q.v,qm(q.v,s)),''],[qa(qd(q.v,Q(2)),qm(q.v,s)),'']]); }));
    return C?{r:C[0],s:C[1]}:null; },
  p=>'that is the price of a new pair of fairing halves; each pair comes back fit to fly again with chance '+qs(p.r)+', so it serves 1/(1 − q) flights on average, and bringing it back and cleaning it costs '+qs(p.s)+' of the new price each flight: find the cost a flight, in dollars',
  (p,x)=>qa(qm(x,qa(Q(1),qn(p.r))),qm(x,p.s)),
  (p,x)=>V_r17space10(qa(qm(x,qa(Q(1),qn(p.r))),qm(x,p.s)),'dollars',[[qm(x,qa(Q(1),qn(p.r))),'the recovery cost is left out'],[qa(qm(x,p.r),qm(x,p.s)),'the return chance is used where one less it belongs'],[qa(x,qm(x,p.s)),'a new pair is paid for every flight as well as the recovery'],[qa(qd(x,Q(2)),qm(x,p.s)),'every pair is taken to fly twice']]),{par:1});
/* coking: micrometres of coke to kelvin added across the film, heat flow times thickness over conductivity (k = 2) */
T('17·space10.coke','17·space10','micrometres','kelvin','the coking technique',
  q=>{ if(qf(q.v)>40) return null; const h=pk([50,40,30,20].filter(h=>C_r17space10(qm(q.v,Q(h,2)),'kelvin',[[qm(q.v,Q(h,350)),''],[qm(q.v,Q(h)),''],[qm(q.v,Q(h*500)),''],[qm(q.v,Q(2,h)),'']]))); return h?{h}:null; },
  p=>'that is the thickness of a coke film on the hot wall of a fuel cooling channel; '+p.h+' million watts cross each square metre, and coke conducts only 2 watts a metre a kelvin, so the film adds the heat flow times its thickness over its conductivity: find the rise across it, in kelvin',
  (p,x)=>qm(x,Q(p.h,2)),
  (p,x)=>V_r17space10(qm(x,Q(p.h,2)),'kelvin',[[qm(x,Q(p.h,350)),'the copper’s conductivity, 350, is used for the coke'],[qm(x,Q(p.h)),'the heat flow times the thickness is not divided by the conductivity'],[qm(x,Q(p.h*500)),'micrometres are taken as millimetres'],[qm(x,Q(2,p.h)),'the conductivity is put over the heat flow']]));
//@src
S('17·space10.s_gear','17·space10','kilograms','landing gear for a booster',()=>{ const n=pk([800,1600,2000,2400,4000,8000]), w=pk(WHO); return {v:Q(n),story:w+' weighs the landing legs and fins for a booster at '+AT()+': '+n.toLocaleString('en-US')+' kg.'}; });
S('17·space10.s_coke','17·space10','micrometres','a coke film in an engine',()=>{ const n=pk([2,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' measures the coke film in a returned engine’s cooling channel at '+AT()+': '+n+' micrometres thick.'}; });
