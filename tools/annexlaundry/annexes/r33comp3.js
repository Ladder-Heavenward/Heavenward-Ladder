/* 33·comp3 How Does a Machine Step an Equation Forward? (computing, rung 33). Techniques: past-slopes, paired-step, growth-step,
   aiming, all-heights, random-step, kick-square.
   Numbers from the page: y_(n+1) = y_n + h(3f_n − f_(n−1))/2; h_new = 0.9 h (tolerance/gap)^(1/2) for a first-order pair; plain steps
   need hλ below 2 (the factor 1 − λh, −9 at λ = 1000, h = 0.01); a straight two-end problem is fixed by two shots, s = 1/y(1) when s = 0
   gives 0; −y″ = 1 on a grid gives the true heights x(1 − x)/2; a kick of width b√h; the added term ½ b b′ (ΔB² − h), b b′ = σ²S for a
   price. Steps, slopes, loads, tolerances and prices other than the page's are cases.
   No link: the growth step's factor e^(−λh) is not exact for the page's cases. */
//@nl
const W_r33comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r33comp3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* past-slopes: the next height from the last two slopes, y + h(3f_n − f_(n−1))/2 */
nl('33·comp3.past',{cite:'the past-slopes technique',mk:()=>pick([{h:Q(1,2),a:2,b:1},{h:Q(1),a:3,b:1},{h:Q(1,4),a:4,b:2},{h:Q(1,2),a:3,b:1},{h:Q(1,3),a:3,b:3},{h:Q(1,2),a:4,b:2}]),
  say:(p,x,nm)=>'a rate statement is stepped with step '+qs(p.h)+'; the height now is '+nm+', the slope now '+p.a+' and the slope a step ago '+p.b+'; give the next height by the past-slopes step',
  f:(x,p)=>qpos(x)&&x.p<=900?G_r33comp3(qa(x,qd(qm(p.h,Q(3*p.a-p.b)),Q(2)))):null,
  w:(x,p)=>W_r33comp3(qa(x,qd(qm(p.h,Q(3*p.a-p.b)),Q(2))),[['the plain step, the slope now alone, is taken',qa(x,qm(p.h,Q(p.a)))],['the two slopes are averaged, as a trapezoid on the past',qa(x,qd(qm(p.h,Q(p.a+p.b)),Q(2)))],['the half is left off',qa(x,qm(p.h,Q(3*p.a-p.b)))]]),
  ln:(x,p,r)=>qs(x)+' + '+qs(p.h)+' · (3 · '+p.a+' − '+p.b+')/2 = '+r});
/* paired-step: the next step from the gap of a first-order pair, 0.9 h (tolerance/gap)^(1/2) */
nl('33·comp3.next',{cite:'the paired-step technique',mk:()=>pick([{r:'1/4',s:Q(1,2)},{r:'1/9',s:Q(1,3)},{r:'4',s:Q(2)},{r:'1/25',s:Q(1,5)},{r:'1/100',s:Q(1,10)}]),
  say:(p,x,nm)=>'a pair of steps of orders 1 and 2 was just taken with step '+nm+' days, and the tolerance over the gap between their answers is '+p.r+'; with a margin of 0.9, give the next step in days',
  f:(x,p)=>qpos(x)?G_r33comp3(qm(qm(x,p.s),Q(9,10))):null,
  w:(x,p)=>W_r33comp3(qm(qm(x,p.s),Q(9,10)),[['the root is not taken',qm(qm(x,qm(p.s,p.s)),Q(9,10))],['the margin is left out',qm(x,p.s)],['the ratio is turned over',qd(qm(x,Q(9,10)),p.s)]]),
  ln:(x,p,r)=>'0.9 · '+qs(x)+' · ('+p.r+')^(1/2) = 0.9 · '+qs(x)+' · '+qs(p.s)+' = '+r});
/* growth-step: why it is needed, the longest plain step on a stiff part, 2/λ */
nl('33·comp3.stiff',{cite:'the growth-step technique',mk:()=>({}),
  say:(p,x,nm)=>'an amount is pulled toward its level at the rate λ = '+nm+' a second; a plain step multiplies its gap by 1 − λh, which must stay above −1: give the longest plain step, in seconds, before the step swings wild',
  f:x=>qpos(x)?G_r33comp3(qd(Q(2),x)):null,
  w:x=>W_r33comp3(qd(Q(2),x),[['the factor is held above 0, not −1',qd(Q(1),x)],['the rate is halved, not turned over',qd(x,Q(2))],['the rate is doubled',qm(x,Q(2))]]),
  ln:(x,p,r)=>'1 − λh ≥ −1: h ≤ 2/λ = 2/'+qs(x)+' = '+r});
/* aiming: a straight two-end problem fixed by two shots: s = 0 gives 0, s = 1 gives y(1), so s = target/y(1) */
nl('33·comp3.aim',{cite:'the aiming technique',mk:()=>({T:pick([1,2,3,4,6])}),
  say:(p,x,nm)=>'a straight two-end problem has its start height 0; a start slope of 1 reaches the far end at '+nm+', and a start slope of 0 at 0: give the start slope that reaches the far height '+p.T,
  f:(x,p)=>qpos(x)?G_r33comp3(qd(Q(p.T),x)):null,
  w:(x,p)=>W_r33comp3(qd(Q(p.T),x),[['the ratio is turned over',qd(x,Q(p.T))],['the far height is multiplied by the target',qm(x,Q(p.T))],['the target is taken as the slope',Q(p.T)]]),
  ln:(x,p,r)=>'straight in s: s = '+p.T+'/'+qs(x)+' = '+r});
/* all-heights: the sag of a wire L long under an even load w, exact on the grid, w j(L − j)/2 */
nl('33·comp3.sag',{cite:'the all-heights technique',mk:()=>({w:pick([1,2,Q(1,2),3]),j:pick([1,2,3])}),
  say:(p,x,nm)=>'a stretched wire '+nm+' units long, its ends at height 0, sags under an even load so that −y″ = '+qs(Q(p.w))+'; the heights at grid points one unit apart are the unknowns: give the sag '+p.j+' unit'+(p.j===1?'':'s')+' from one end',
  f:(x,p)=>{ const L=wh(x); return L&&L>p.j&&L<=40?G_r33comp3(qm(Q(p.w),Q(p.j*(L-p.j),2))):null; },
  w:(x,p)=>{ const L=wh(x); return W_r33comp3(qm(Q(p.w),Q(p.j*(L-p.j),2)),[['the half is left off',qm(Q(p.w),Q(p.j*(L-p.j)))],['the middle sag, wL²/8, is given',qm(Q(p.w),Q(L*L,8))],['the distance from the end is squared',qm(Q(p.w),Q(p.j*p.j,2))]]); },
  ln:(x,p,r)=>'y = w j(L − j)/2 = '+qs(Q(p.w))+' · '+p.j+' · ('+qs(x)+' − '+p.j+')/2 = '+r});
/* random-step: a kick of width b√h, here with h = 1/m² */
nl('33·comp3.kick',{cite:'the random-step technique',mk:()=>({m:pick([2,3,4,5,10])}),
  say:(p,x,nm)=>'a wandering amount has a shake of size b = '+nm+' and is stepped with step 1/'+(p.m*p.m)+'; give the width of its random kick',
  f:(x,p)=>qpos(x)?G_r33comp3(qd(x,Q(p.m))):null,
  w:(x,p)=>W_r33comp3(qd(x,Q(p.m)),[['the kick is given the size of the step, which vanishes in the limit',qd(x,Q(p.m*p.m))],['the shake is taken whole, whatever the step',x],['the root of the step is put below as a divisor',qm(x,Q(p.m))]]),
  ln:(x,p,r)=>'b√h = '+qs(x)+' · √(1/'+(p.m*p.m)+') = '+r});
/* kick-square: the added term ½ b b′ (ΔB² − h) */
nl('33·comp3.square',{cite:'the kick-square technique',mk:()=>pick([{B:Q(1),h:Q(1,2)},{B:Q(3,4),h:Q(1,4)},{B:Q(2),h:Q(1)},{B:Q(1,2),h:Q(1,4)},{B:Q(3),h:Q(1)}]),
  say:(p,x,nm)=>'over one random step of length '+qs(p.h)+' the shake’s b times its slope b′ is '+nm+', and the kick’s square ΔB² came out '+qs(p.B)+'; give the term the kick-square step adds',
  f:(x,p)=>qpos(x)?G_r33comp3(qd(qm(x,qsub(p.B,p.h)),Q(2))):null,
  w:(x,p)=>W_r33comp3(qd(qm(x,qsub(p.B,p.h)),Q(2)),[['the step is not taken off the kick’s square',qd(qm(x,p.B),Q(2))],['the half is left off',qm(x,qsub(p.B,p.h))],['the step is added, not taken off',qd(qm(x,qa(p.B,p.h)),Q(2))]]),
  ln:(x,p,r)=>'½ b b′ (ΔB² − h) = ½ · '+qs(x)+' · ('+qs(p.B)+' − '+qs(p.h)+') = '+r});
sd('33·comp3.counts','33·comp3','heights, rates and lengths',()=>pick([pick([2,4,5,6,8,10]),pick([Q(1,2),Q(3,2),Q(5,4),Q(1,5)]),pick([20,40,100,200,500])]));
//@st
const D_r33comp3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const OK_r33comp3=(r,ws)=>nice(r)&&D_r33comp3(r)&&ws.every(w=>nice(w)&&D_r33comp3(w)&&!qe(w,r))&&!qe(ws[0],ws[1])&&!qe(ws[0],ws[2])&&!qe(ws[1],ws[2]);
/* random-step: a price over one step, S(1 + μh + σ√h Z), with the bell number Z dealt as +1 or −1 and h a quarter year */
const K_r33comp3=(p,kick)=>qa(Q(1),qa(qm(p.mu,Q(1,4)),qm(qm(p.sg,kick),Q(p.z))));
const F_r33comp3_step=(p,x)=>qm(x,K_r33comp3(p,Q(1,2))), W_r33comp3_step=(p,x)=>[[qm(x,K_r33comp3(p,Q(1,4))),'the kick is given the size of the step, not its root'],[qm(x,qa(Q(1),qm(qm(p.sg,Q(1,2)),Q(p.z)))),'the drift over the step is left out'],[qm(x,K_r33comp3(p,Q(1))),'the shake is used whole, not scaled by the root of the step']];
T('33·comp3.price','33·comp3','dollars','dollars','the random-step technique',
  q=>{ const c=pk([[Q(1,10),Q(1,5),1],[Q(1,10),Q(1,5),-1],[Q(1,5),Q(2,5),1],[Q(1,5),Q(2,5),-1],[Q(1,10),Q(2,5),1],[Q(1,10),Q(2,5),-1]].filter(([mu,sg,z])=>{ const p={mu,sg,z}; return qf(q.v)<=5000&&OK_r33comp3(F_r33comp3_step(p,q.v),W_r33comp3_step(p,q.v).map(a=>a[0])); })); return c?{mu:c[0],sg:c[1],z:c[2]}:null; },
  p=>'that is a price that drifts up at '+qs(p.mu)+' of itself a year with a random shake of '+qs(p.sg)+' of itself; it is stepped a quarter of a year, so its kick is the root of the step, 1/2, times a bell number, which came out '+(p.z>0?'+1':'−1')+': find the price after the step in dollars',
  F_r33comp3_step, W_r33comp3_step);
//@src
S('33·comp3.s_price','33·comp3','dollars','a share price',()=>{ const n=pk([40,80,120,160,200,400]), w=pk(WHO); return {v:Q(n),story:w+' models a share price at '+AT()+': it starts at '+n+' dollars.'}; });
