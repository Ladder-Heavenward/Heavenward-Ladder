/* 28·econ2 How Should Prices and Plans Be Set at the Margin? (economics, rung 28). Techniques: input-worth, last-tonne,
   inverse-flinch, plant-bias, goes-with-leisure, shifting-subsidy, hump-fit, selling-schedule.
   Numbers from the page: loaves at 2 dollars, 12√L loaves an hour, worth of one more 12/√L, so L = 144/w² (w = 3 gives 16,
   w = 4 gives 9); the staircase lights 2 thousand tonnes at −20, insulation 3 at −5, heat pumps 4 at 30, solar 5 at 60, buses 3 at
   110 dollars a tonne (10 thousand tonnes cost 125 thousand dollars); two firms C₁ = x₁², C₂ = 2x₂², 2x₁ = 4x₂ = λ (a cut of 9:
   x₁ = 6, λ = 12, cost 54 against 60.75 for equal cuts); fares (p − c)/p = k/|ε| with c = 2, k = 1/2 (|ε| = 2 gives 8/3, 4 gives
   16/7); R_K = r − λ/(1 − λ)(s − r), 0.08 − 1 × 0.02 = 0.06; ferries a − c = 12, q₁ = (12 + 2s)/3, home gain (12 − s)(12 + 2s)/9,
   best s = 3, home 18; a hump's top at −b₁/(2b₂); selling x = X/(2 + q) held after the first of two periods.
   Wages, cuts, multipliers and blocks other than the page's are made-up cases.
   No link: the goes-with-leisure technique compares two taxes through the signs of switch terms and a determinant, a ranking,
   not one amount to carry. */
//@nl
const W_r28econ2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r28econ2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* input-worth: price 2 times the slope of 12√L, 12/√L, meets the wage w, so L = 144/w² */
nl('28·econ2.hire',{cite:'the input-worth technique',mk:()=>({}),
  say:(p,x,nm)=>'a bakery sells loaves at 2 dollars each, as many as it makes, and L bakers make 12√L loaves an hour, so one more baker is worth 12/√L dollars an hour; a baker costs '+nm+' dollars an hour: give how many bakers it hires',
  f:x=>x.p>0?G_r28econ2(qd(Q(144),qm(x,x))):null,
  w:x=>W_r28econ2(qd(Q(144),qm(x,x)),[['the wage is not squared',qd(Q(144),x)],['the worth is set to the wage without the price of 2, 6/√L = w',qd(Q(36),qm(x,x))],['the square root is forgotten, 12/L = w',qd(Q(12),x)]]),
  ln:(x,p,r)=>'12/√L = '+qs(x)+', so L = 144 ÷ '+qs(x)+'² = '+r});
/* last-tonne: the staircase of measures, cheapest tonne first, to a cut of T thousand tonnes */
const ST_r28econ2=[[2,-20],[3,-5],[4,30],[5,60],[3,110]];
const SC_r28econ2=T=>{ let left=T, c=0, last=0; for(const [t,k] of ST_r28econ2){ const u=Math.min(t,left); c+=u*k; left-=u; if(u>0) last=k; } return left>0?null:{c,last}; };
nl('28·econ2.stair',{cite:'the last-tonne technique',mk:()=>({}),
  say:(p,x,nm)=>'a town must cut '+nm+' thousand tonnes of emissions a year from lights (2 thousand tonnes at −20 dollars a tonne), insulation (3 at −5), heat pumps (4 at 30), solar roofs (5 at 60) and new buses (3 at 110); taking the cheapest tonne first, give the cost in thousand dollars',
  f:x=>{ const T=wh(x); if(!T||T<7||T>17) return null; const s=SC_r28econ2(T); return s?G_r28econ2(Q(s.c)):null; },
  w:x=>{ const T=wh(x), s=T?SC_r28econ2(T):null; if(!s) return []; return W_r28econ2(Q(s.c),[['the measures that save money are left out, as if they cost nothing',Q(s.c+55)],['the last tonne’s cost is paid on every tonne',Q(s.last*T)],['the whole last step is bought, past the target',(()=>{ let n=0, c=0; for(const [t,k] of ST_r28econ2){ if(n>=T) break; n+=t; c+=t*k; } return n>T?Q(c):null; })()],['the dearest measures are taken first',(()=>{ let left=T, c=0; for(const [t,k] of ST_r28econ2.slice().reverse()){ const u=Math.min(t,left); c+=u*k; left-=u; } return Q(c); })()]]); },
  ln:(x,p,r)=>{ const T=wh(x); let left=T; const parts=[]; for(const [t,k] of ST_r28econ2){ const u=Math.min(t,left); if(u>0) parts.push(u+' × '+String(k).replace('-','−')); left-=u; } return parts.join(' + ')+' = '+r; }});
/* last-tonne: two firms C₁ = x₁², C₂ = 2x₂² sharing a cut T: 2x₁ = 4x₂ = λ, so λ = 4T/3 */
nl('28·econ2.charge',{cite:'the last-tonne technique',mk:()=>({}),
  say:(p,x,nm)=>'two firms must cut '+nm+' tonnes between them, the first at cost x₁² and the second at 2x₂²; at the least total the cost of one more tonne is the same at both, 2x₁ = 4x₂: give that common cost, the charge a tonne that would bring the same plan',
  f:x=>x.p>0?G_r28econ2(qm(x,Q(4,3))):null,
  w:x=>W_r28econ2(qm(x,Q(4,3)),[['the cut is shared equally and the dearer firm’s last tonne priced, 4 · T/2',qm(x,Q(2))],['the first firm’s share is given, not the cost of its last tonne',qm(x,Q(2,3))],['the cheaper firm’s last tonne under equal cuts is priced, 2 · T/2',x],['the total cost is shared over the tonnes',qm(x,Q(2,3))]]),
  ln:(x,p,r)=>'x₁ = 2 · '+qs(x)+'/3, λ = 2x₁ = 4 · '+qs(x)+' ÷ 3 = '+r});
/* plant-bias: the last unit of plant earns R_K = r − λ/(1 − λ)(s − r), here r = 8 and s = 10 in hundredths */
nl('28·econ2.bias',{cite:'the plant-bias technique',mk:()=>({}),
  say:(p,x,nm)=>'a water company may earn no more than 10 in a hundred on its plant, money costs it 8 in a hundred, and the multiplier of its binding cap is '+nm+'; give what its last unit of plant earns, in hundredths, R_K = r − λ/(1 − λ) · (s − r)',
  f:x=>x.p>0&&qlt(x,Q(4,5))?G_r28econ2(qsub(Q(8),qm(Q(2),qd(x,qsub(Q(1),x))))):null,
  w:x=>W_r28econ2(qsub(Q(8),qm(Q(2),qd(x,qsub(Q(1),x)))),[['λ is used in place of λ/(1 − λ)',qsub(Q(8),qm(Q(2),x))],['the bias is added, as if the cap made plant dearer',qa(Q(8),qm(Q(2),qd(x,qsub(Q(1),x))))],['the cap’s share s is used in place of the cost of money r',qsub(Q(10),qm(Q(2),qd(x,qsub(Q(1),x))))],['the cost of money is taken as what the last unit earns',Q(8)]]),
  ln:(x,p,r)=>'8 − '+qs(x)+'/(1 − '+qs(x)+') · 2 = '+r});
/* shifting-subsidy: home gain (12 − s)(12 + 2s)/9, profit less the subsidy paid */
nl('28·econ2.subsidy',{cite:'the shifting-subsidy technique',mk:()=>({}),
  say:(p,x,nm)=>'two yards choose how many ferries to build against each other, the price a − Q with a − c = 12, and the home country pays its yard '+nm+' for each ferry, so the home yard builds (12 + 2s)/3 and the price falls to c + (12 − s)/3; give the home country’s gain, profit less the subsidy paid',
  f:x=>x.p>0&&qlt(x,Q(12))?G_r28econ2(qd(qm(qsub(Q(12),x),qa(Q(12),qm(Q(2),x))),Q(9))):null,
  w:x=>W_r28econ2(qd(qm(qsub(Q(12),x),qa(Q(12),qm(Q(2),x))),Q(9)),[['the subsidy paid is not taken off',qd(qm(qa(Q(12),qm(Q(2),x)),qa(Q(12),qm(Q(2),x))),Q(9))],['the ferries the home yard builds are given',qd(qa(Q(12),qm(Q(2),x)),Q(3))],['the subsidy is taken to change nothing',Q(16)]]),
  ln:(x,p,r)=>'(12 − '+qs(x)+')(12 + 2 · '+qs(x)+') ÷ 9 = '+r});
/* hump-fit: a fitted b₀ + b₁x + b₂x² with b₂ below 0 tops at x = −b₁/(2b₂) */
nl('28·econ2.hump',{cite:'the hump-fit technique',mk:()=>({k:pick([1,2,3,4,Q(1,2)])}),
  say:(p,x,nm)=>'a hump b₀ + b₁x + b₂x² is fitted by squared misses, with b₁ = '+nm+' and b₂ = −'+qs(Q(p.k))+'; give where its top lies, x = −b₁/(2b₂)',
  f:(x,p)=>x.p>0?G_r28econ2(qd(x,qm(Q(2),Q(p.k)))):null,
  w:(x,p)=>W_r28econ2(qd(x,qm(Q(2),Q(p.k))),[['the 2 is left out',qd(x,Q(p.k))],['the fraction is turned over',qd(qm(Q(2),Q(p.k)),x)],['the 2 is put on top',qd(qm(Q(2),x),Q(p.k))]]),
  ln:(x,p,r)=>'x = '+qs(x)+' ÷ (2 · '+qs(Q(p.k))+') = '+r});
/* selling-schedule: over two periods x = X/(2 + q) is still held after the first, so X(1 + q)/(2 + q) is sold first */
nl('28·econ2.sell',{cite:'the selling-schedule technique',mk:()=>({q:pick([1,2,Q(1,2),4])}),
  say:(p,x,nm)=>'a block of '+nm+' shares is sold over two periods, with the weight on risk set so that q = κσ²τ²/η = '+qs(Q(p.q))+', and x = X/(2 + q) is still held after the first period; give how many shares are sold in the first',
  f:(x,p)=>x.p>0?G_r28econ2(qd(qm(x,qa(Q(1),Q(p.q))),qa(Q(2),Q(p.q)))):null,
  w:(x,p)=>W_r28econ2(qd(qm(x,qa(Q(1),Q(p.q))),qa(Q(2),Q(p.q))),[['the shares still held are given',qd(x,qa(Q(2),Q(p.q)))],['the block is sold evenly, as with no weight on risk',qd(x,Q(2))],['the 2 is left out of 2 + q',qd(qm(x,Q(p.q)),qa(Q(1),Q(p.q)))]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(x)+' ÷ (2 + '+qs(Q(p.q))+') = '+r});
sd('28·econ2.figures','28·econ2','wages, cuts and multipliers',()=>pick([Q(3),Q(4),Q(2),Q(6),Q(9),Q(10),Q(12),Q(1,2),Q(1,3),Q(3,4),Q(30),Q(60),Q(300)]));
//@st
const SI_r28econ2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r28econ2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r28econ2(v)&&v.p/v.q<=99999;
const V_r28econ2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r28econ2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* inverse-flinch: dollars of cost of one more passenger to dollars of fare, (p − c)/p = k/|ε| with k = 1/2 */
const WF_r28econ2=(p,x)=>{ const m=Q(1,2*p.e), r=qd(x,qa(Q(1),qn(m))); return V_r28econ2(r,[[qa(x,qm(x,m)),'the markup share is taken on the cost, not on the fare'],[x,'every fare is set at the cost of one more'],[qd(x,qa(Q(1),qn(Q(1,p.e)))),'k is taken as 1, the lone seller’s markup'],[qd(x,qa(Q(1),qn(Q(1,p.e===2?8:4)))),'the other kind of passenger’s flinch is used']]); };
T('28·econ2.fare','28·econ2','dollars','dollars','the inverse-flinch technique',
  q=>{ if(!(q.v.p>0)) return null; const e=pk([2,4].filter(e=>OK_r28econ2(qd(q.v,qa(Q(1),qn(Q(1,2*e)))))&&WF_r28econ2({e},q.v).length===3)); return e?{e}:null; },
  p=>'that is what one more passenger costs a ferry to carry; the boat’s fixed cost is covered with least harm when each fare’s markup, as a share of the fare, is k over the size of its buyers’ flinch, here k = 1/2 and a flinch of '+p.e+' ('+(p.e===2?'commuters':'day trippers')+'): find the fare, in dollars',
  (p,x)=>qd(x,qa(Q(1),qn(Q(1,2*p.e)))),
  (p,x)=>WF_r28econ2(p,x));
/* input-worth: dollars an hour of a baker's wage to the bakers hired, L = 144/w² */
const WH_r28econ2=(p,x)=>V_r28econ2(qd(Q(144),qm(x,x)),[[qd(Q(144),x),'the wage is not squared'],[qd(Q(36),qm(x,x)),'the price of a loaf is left out, 6/√L set equal to the wage'],[qd(Q(12),x),'the square root is forgotten, 12/L set equal to the wage']]);
T('28·econ2.bakers','28·econ2','dollars an hour','people','the input-worth technique',
  (q,c)=>{ const v=q.v; if(!(v.p>0)) return null; const L=qd(Q(144),qm(v,v)); return L.q===1&&L.p>=4&&L.p<=144&&WH_r28econ2({},v).length===3?{}:null; },
  ()=>'that is the wage of a baker at a bakery that sells loaves at 2 dollars each, as many as it makes, where L bakers make 12√L loaves an hour, so one more baker is worth 12/√L dollars an hour; it hires until that worth meets the wage: find how many bakers it hires',
  (p,x)=>qd(Q(144),qm(x,x)),
  (p,x)=>WH_r28econ2(p,x));
//@src
S('28·econ2.s_carry','28·econ2','dollars','the cost of one more passenger',()=>{ const n=pk([2,3,6,7,14,21]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that carrying one more passenger on a small ferry costs '+n+' dollars.'}; });
S('28·econ2.s_wage','28·econ2','dollars an hour','a baker’s wage',()=>{ const n=pk([3,4,6,12,2]), w=pk(WHO); return {v:Q(n),story:w+' prices a classroom model bakery at '+AT()+', where a baker costs '+n+' dollars an hour.'}; });
