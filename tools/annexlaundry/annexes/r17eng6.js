/* 17·eng6 How Do pH and Rate Windows Set a Process? (design methods, rung 17). Techniques: pH-window, two-window, rate-window, holding.
   Numbers only from the page: one step of pH is a factor of ten in acidity; a window's middle is the middle in pH, the square root of
   the ends' product in acidity; the ten-degree factor 2 (each ten degrees doubles a rate, halves a time); a resin gels in 40 minutes
   at 20 °C; first-order steps halve what is left in a fixed time; a buffer moves its pH by the log of its partner-to-acid ratio.
   Logs only where exact: whole steps of pH (powers of ten), whole halvings (powers of two). Other times and factors are cases.
   No link: the page's own rate window (log₂ 20, 200 log₂(1/0.98)) and the carrier's dose (1.05^0.5) do not come out exact. */
//@nl
const W3_r17eng6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L_r17eng6=(x,b)=>{ let n=wh(x); if(!(n>1)) return null; let k=0; while(n%b===0){ n/=b; k++; } return n===1?k:null; };
/* pH-window: a window a whole number of pH steps wide spans ten to that power in acidity */
nl('17·eng6.factor',{cite:'the pH-window technique',mk:()=>({}),
  say:(p,x,nm)=>'the two ends of a pH window are '+nm+' apart in pH, and each step of pH is a factor of ten in acidity; give the factor of acidity between its two ends',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=2?Q(Math.pow(10,n)):null; },
  w:x=>{ const n=wh(x); return W3_r17eng6(Q(Math.pow(10,n)),[['each step is taken as a doubling',Math.pow(2,n)],['the steps are read as the factor itself',n],['the width is taken as ten times the steps, a difference not a factor',10*n],['one step too many is counted',Math.pow(10,n+1)]]); },
  ln:(x,p,r)=>'10 to the power '+qs(x)+' = '+r});
/* pH-window: the middle of a window in acidity is the square root of the ends' factor away from either end */
nl('17·eng6.middle',{cite:'the pH-window technique',mk:()=>({}),
  say:(p,x,nm)=>'the acidities at the two ends of a pH window differ by a factor of '+nm+'; the window’s middle is its middle in pH, so give the factor of acidity from the less acid end up to the middle',
  f:x=>{ const n=wh(x); if(!(n>1)||n>999) return null; const s=Math.round(Math.sqrt(n)); return s*s===n?Q(s):null; },
  w:x=>{ const n=wh(x), s=Math.round(Math.sqrt(n)); return W3_r17eng6(Q(s),[['the middle is taken as half the factor',Q(n,2)],['the two ends’ acidities are averaged',Q(n+1,2)],['the whole factor is taken to the middle',n],['the middle is taken one short of the far end',n-1]]); },
  ln:(x,p,r)=>'the square root of '+qs(x)+' = '+r});
/* holding: a buffer's pH is the pKa plus the log to base ten of its partner-to-acid ratio, so a move of n steps needs that ratio changed by 10ⁿ */
nl('17·eng6.steps',{cite:'the holding technique',mk:()=>({}),
  say:(p,x,nm)=>'a buffer’s pH is the acid’s pKa plus the log to base ten of its ratio of the acid’s partner to the acid, and something must move its pH by '+nm+' whole steps; give the factor that ratio must change by',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=2?Q(Math.pow(10,n)):null; },
  w:x=>{ const n=wh(x); return W3_r17eng6(Q(Math.pow(10,n)),[['the ratio is taken to change by the steps themselves, as if the pH moved with the ratio',n],['each step is taken as a doubling of the ratio',Math.pow(2,n)],['ten is added to the ratio for each step',1+10*n],['one step too many is counted',Math.pow(10,n+1)]]); },
  ln:(x,p,r)=>'10 to the power '+qs(x)+' = '+r});
/* two-window: a heat margin read as a factor of rate through the ten-degree factor 2 */
nl('17·eng6.heat',{cite:'the two-window technique',mk:()=>({}),
  say:(p,x,nm)=>'a heat window leaves a margin of 10 × '+nm+' degrees, and each ten degrees doubles the rate (the ten-degree factor of 2); give that margin as a factor of rate',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=6?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W3_r17eng6(Q(Math.pow(2,n)),[['the tens of degrees are taken as the factor',n],['each ten degrees is taken to add two to the factor',2*n+1],['the pH’s factor of ten is used for each ten degrees',Math.pow(10,n)],['one doubling too few is counted',Math.pow(2,n-1)],['the degrees themselves are taken as the factor',10*n]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* rate-window: a gel time that halves each ten degrees; the warmest temperature that still leaves the working time */
nl('17·eng6.warm',{cite:'the rate-window technique',mk:()=>({}),
  say:(p,x,nm)=>'a resin gels at 20 °C in '+nm+' times the working time it must give, and each ten degrees warmer halves its gel time; give the warmest temperature, in °C, that still leaves the working time',
  f:x=>{ const k=L_r17eng6(x,2); return k&&k<=6?Q(20+10*k):null; },
  w:x=>{ const k=L_r17eng6(x,2); return W3_r17eng6(Q(20+10*k),[['the 20 °C start is left out',10*k],['ten degrees are added for each time over, not each halving',20+10*wh(x)],['warmth is taken to slow the cure, so the degrees are taken off',20-10*k],['one halving too many is counted',30+10*k]]); },
  ln:(x,p,r)=>'20 + 10 × log₂ '+qs(x)+' = '+r});
sd('17·eng6.counts','17·eng6','pH steps, factors and margins',()=>pick([1,2,10,100,1000,4,9,16,25,100,20,30,40,2,4,8,16,32]));
//@st
const OK_r17eng6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return qf(v)<=9999&&(v.q===1||qf(v)*v.q<=99999); };
const V_r17eng6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17eng6(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r17eng6=(r,u,c)=>OK_r17eng6(r,u)&&V_r17eng6(r,u,c).length>=3;
/* rate-window: minutes of gel time at 20 °C to the gel time k tens of degrees warmer, halved for each ten degrees */
T('17·eng6.gel','17·eng6','minutes','minutes','the rate-window technique',
  q=>{ if(!(q.v.p>0)) return null; const k=pk([1,2,3].filter(k=>{ const r=qd(q.v,Q(Math.pow(2,k))); return qf(r)>=1&&G_r17eng6(r,'minutes',[[qm(q.v,Q(Math.pow(2,k))),''],[qd(q.v,Q(Math.pow(2,k+1))),''],[qd(q.v,Q(10*k)),''],[qd(q.v,Q(k+1)),'']]); })); return k&&qf(q.v)<=600?{k}:null; },
  p=>'that is how long a resin takes to gel at 20 °C; each ten degrees warmer halves the time (the ten-degree factor of 2): find the gel time at '+(20+10*p.k)+' °C, in minutes',
  (p,x)=>qd(x,Q(Math.pow(2,p.k))),
  (p,x)=>V_r17eng6(qd(x,Q(Math.pow(2,p.k))),'minutes',[[qm(x,Q(Math.pow(2,p.k))),'warmth is taken to slow the cure'],[qd(x,Q(Math.pow(2,p.k+1))),'one halving too many is counted, 20 °C taken as the first step'],[qd(x,Q(10*p.k)),'the time is divided by the degrees'],[qd(x,Q(p.k+1)),'the time is shared out in equal steps, not halved']]));
/* rate-window: minutes a wanted first-order step takes to halve what is left, to the treatment time leaving at most 1/2ᵏ undone */
T('17·eng6.cure','17·eng6','minutes','minutes','the rate-window technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const k=pk([3,4,5,6].filter(k=>qf(q.v)*k<=600&&G_r17eng6(qm(q.v,Q(k)),'minutes',[[qm(q.v,Q(Math.pow(2,k))),''],[qm(q.v,Q(k+1)),''],[qd(q.v,Q(k)),''],[qm(q.v,Q(2*k)),'']]))); return k?{k}:null; },
  p=>'that is how long a fast wanted step takes to halve what is left of its work, and the treatment must run until at most 1/'+Math.pow(2,p.k)+' of it is left: find the shortest treatment time, in minutes',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17eng6(qm(x,Q(p.k)),'minutes',[[qm(x,Q(Math.pow(2,p.k))),'the share left is used as the count of halving times, not its log'],[qm(x,Q(p.k+1)),'one halving time too many is counted'],[qd(x,Q(p.k)),'the halving time is divided by the halvings'],[qm(x,Q(2*p.k)),'each halving is counted twice, there and back']]));
//@src
S('17·eng6.s_gel','17·eng6','minutes','a resin’s gel time',()=>{ const n=pk([30,40,60,80,120]), w=pk(WHO); return {v:Q(n),story:w+' reads on a tin of resin at '+AT()+' that it gels in '+n+' minutes at 20 °C.'}; });
S('17·eng6.s_half','17·eng6','minutes','a fast treatment step',()=>{ const n=pk([1,2,3,5]), w=pk(WHO); return {v:Q(n),story:w+' times a fast treatment step at '+AT()+': it halves what is left of its work every '+n+(n===1?' minute.':' minutes.')}; });
