/* 13·chem2 How Do You Read a Rate From a Lab Curve? (chemistry, rung 13). Techniques: clock, drowning, whole-run, same-excess, back-run,
   crossing, heat-flow, no-cooling. Numbers only from the page: clock 40 s, halved to 20 s by doubling a partner of power 1; stand-in
   doubled by doubling the drowned partner; 70 kg, water share about two thirds (a little over a half for many women), 28 g, about 0.15 g
   per kg an hour (0.10 to 0.20), 0.30 two hours later; four readings, six crossings, three avoiding the bad line; U 250 W a square metre a
   degree, 1.2 m², 10 degrees; 100 kJ a mole, 2.0 mol/L unreacted, 2 kJ a litre a degree. Other values are cases.
   No link: the whole-run and same-excess techniques compare columns of rates at hundredths of a mole a litre, a judgement between runs,
   and their sums (0.07 + 0.05) fall outside what a number link may carry. */
//@nl
const W_r13chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!sm(q)||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* clock: doubling a partner of power k divides the clock time by 2ᵏ */
nl('13·chem2.clock',{cite:'the clock technique',mk:()=>({k:pick([1,2])}),
  say:(p,x,nm)=>'a clock run turns blue-black '+nm+' seconds after mixing; one partner, carried in the rate to the power '+p.k+', is doubled and nothing else changed; give the new clock time in seconds',
  f:(x,p)=>{ const t=wh(x); return t&&t>=4&&t%Math.pow(2,p.k)===0?Q(t/Math.pow(2,p.k)):null; },
  w:(x,p)=>{ const t=wh(x), k=p.k; return W_r13chem2(Q(t/Math.pow(2,k)),[['the clock time is doubled with the rate',t*Math.pow(2,k)],[k===1?'the power is taken as 2':'the power is taken as 1',k===1?t/4:t/2],['the clock time is taken as unchanged by a partner’s amount',t]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 2'+(p.k===1?'':'²')+' = '+r});
/* drowning: the drowned partner doubled and the stand-in constant multiplied by n: its power, n = 2^power */
nl('13·chem2.power',{cite:'the drowning technique',mk:()=>({}),
  say:(p,x,nm)=>'between two runs the drowned partner is doubled and nothing else changed, and the stand-in constant comes out '+nm+' times as large; give that partner’s power in the rate',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=8&&(n&(n-1))===0?Q(Math.round(Math.log2(n))):null; },
  w:x=>{ const n=wh(x), k=Math.round(Math.log2(n)); return W_r13chem2(Q(k),[['the stand-in’s factor is taken as the power',n],['the factor is halved',n/2],['one is added to the power for the doubling',k+1],['the power is doubled with the partner',2*k]]); },
  ln:(x,p,r)=>'2 to the power '+r+' is '+qs(x)+', so the power is '+r});
/* back-run: a level read later to the level h hours earlier, + fall × hours */
nl('13·chem2.back',{cite:'the back-run technique',mk:()=>pick([{f:Q(3,20),h:2,s:'the usual fall'},{f:Q(1,10),h:2,s:'the slowest fall'},{f:Q(1,5),h:2,s:'the fastest fall'},{f:Q(3,20),h:4,s:'the usual fall'},{f:Q(1,10),h:3,s:'the slowest fall'},{f:Q(1,5),h:1,s:'the fastest fall'}]),
  say:(p,x,nm)=>'a level of alcohol in the blood reads '+nm+' g per kg, well after absorption, and falls by a fixed amount each hour, '+qs(p.f)+' g per kg an hour for '+p.s+'; give the level '+p.h+' hour'+(p.h===1?'':'s')+' earlier, in g per kg',
  f:(x,p)=>qpos(x)&&qlt(x,Q(3))?qa(x,qm(p.f,Q(p.h))):null,
  w:(x,p)=>W_r13chem2(qa(x,qm(p.f,Q(p.h))),[['the line is run forwards: the fall is taken off',qpos(qsub(x,qm(p.f,Q(p.h))))?qsub(x,qm(p.f,Q(p.h))):null],['one hour’s fall is added, whatever the hours',p.h===1?null:qa(x,p.f)],['the level is multiplied by the hours',qm(x,Q(p.h))],['the usual fall is used, not '+p.s,qe(p.f,Q(3,20))?null:qa(x,qm(Q(3,20),Q(p.h)))],['the fall is halved for each hour',qa(x,qm(p.f,Q(p.h,2)))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.h+' × '+qs(p.f)+' = '+r});
/* back-run: the level after a dose, dose ÷ (mass × water share) */
nl('13·chem2.level',{cite:'the back-run technique',mk:()=>pick([{d:28,s:Q(2,3),t:'two thirds'},{d:14,s:Q(2,3),t:'two thirds'},{d:42,s:Q(2,3),t:'two thirds'},{d:21,s:Q(1,2),t:'a half'},{d:30,s:Q(1,2),t:'a half'}]),
  say:(p,x,nm)=>'a person of '+nm+' kg takes '+p.d+' g of alcohol, which spreads through the water of the body, taken as '+p.t+' of the mass; give the level, in g per kg of that water',
  f:(x,p)=>{ const m=wh(x); return m&&m>=30&&m<=150?qd(Q(p.d),qm(x,p.s)):null; },
  w:(x,p)=>W_r13chem2(qd(Q(p.d),qm(x,p.s)),[['the water share is left out: the dose over the whole mass',Q(p.d,wh(x))],['the water share multiplies the dose instead of the mass',qd(qm(Q(p.d),p.s),x)],['the dose is put under the mass',qd(qm(x,p.s),Q(p.d))]]),
  ln:(x,p,r)=>p.d+' ÷ ('+qs(x)+' × '+qs(p.s)+') = '+r});
/* crossing: n readings make n lines; every two cross once, n(n − 1)/2; or the crossings that avoid one bad line */
nl('13·chem2.cross',{cite:'the crossing technique',mk:()=>({bad:pick([0,1])}),
  say:(p,x,nm)=>'a crossing plot draws one line for each of '+nm+' readings of an enzyme’s rate, and every two lines cross once'+(p.bad?'; one reading is bad, so give how many crossings avoid its line':'; give how many crossings there are'),
  f:(x,p)=>{ const n=wh(x); if(!n||n<3||n>30) return null; const m=n-p.bad; return Q(m*(m-1)/2); },
  w:(x,p)=>{ const n=wh(x), m=n-p.bad; return W_r13chem2(Q(m*(m-1)/2),[['each pair is counted twice',m*(m-1)],['every line is taken to cross itself as well',m*m],['only neighbouring lines are taken to cross',m-1],p.bad?['the bad line’s crossings are kept',n*(n-1)/2]:['the lines are counted, not the crossings',n]]); },
  ln:(x,p,r)=>(p.bad?'('+qs(x)+' − 1) lines: ':'')+(wh(x)-p.bad)+' × '+(wh(x)-p.bad-1)+' ÷ 2 = '+r});
sd('13·chem2.counts','13·chem2','clock times, levels, masses and readings',()=>pick([pick([20,40,60,80,120]),pick([Q(3,10),Q(1,2),Q(2,5),Q(3,5)]),pick([4,5,6,8]),pick([60,63,70,84]),pick([2,4,8])]));
//@st
const SI_r13chem2=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<(lo==null?-9:lo)||E>(hi==null?9:hi)) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13chem2=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r13chem2(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r13chem2=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13chem2(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const pick_r13chem2=(cases,F,W,si,q)=>{ const cs=cases.filter(p=>OK_r13chem2(F(p,q.v),si)&&W(p,q.v).length>=2); return cs.length?pk(cs):null; };
const W_SI_r13chem2=[0,-9,9];
/* heat-flow: the gap between contents and jacket to the heat through the wall, U × A × gap */
const F_r13chem2_wall=(p,x)=>qm(x,qm(Q(p.u),p.a)),
  W_r13chem2_wall=(p,x)=>V_r13chem2(F_r13chem2_wall(p,x),[[qm(x,Q(p.u)),'the wall’s area is left out'],[qm(Q(p.u),p.a),'the gap is left out'],[qd(qm(x,Q(p.u)),p.a),'the area divides instead of multiplies'],[qm(x,qm(Q(p.u),qa(p.a,p.a))),'both sides of the wall are counted']],W_SI_r13chem2);
T('13·chem2.wall','13·chem2','degrees','watts','the heat-flow technique',
  q=>qf(q.v)<=100?pick_r13chem2([250,200,400].flatMap(u=>[Q(6,5),Q(2),Q(3,2),Q(1)].map(a=>({u,a}))),F_r13chem2_wall,W_r13chem2_wall,W_SI_r13chem2,q):null,
  p=>'that is the gap between a reacting batch held at a steady temperature and the cooling water in its jacket; the wall passes '+p.u+' watts for each square metre and each degree of gap, over '+qf(p.a)+' m²: find the heat leaving through the wall, which is the heat the reaction makes, in watts',
  F_r13chem2_wall,W_r13chem2_wall);
/* no-cooling: the unreacted strength to the worst rise, heat a mole × strength ÷ heat capacity a litre */
const F_r13chem2_rise=(p,x)=>qm(x,Q(p.h,p.c)),
  W_r13chem2_rise=(p,x)=>V_r13chem2(F_r13chem2_rise(p,x),[[qm(x,Q(p.h*p.c)),'the heat capacity multiplies instead of divides'],[Q(p.h,p.c),'the unreacted strength is left out'],[qm(x,Q(p.h)),'the heat capacity is left out'],[qm(x,Q(p.c,p.h)),'the heat a mole and the heat capacity are turned over']]);
T('13·chem2.rise','13·chem2','moles a litre','degrees','the no-cooling technique',
  q=>qf(q.v)<=10?pick_r13chem2([100,80,120,60].flatMap(h=>[2,4,3].map(c=>({h,c}))).filter(p=>qf(F_r13chem2_rise(p,q.v))<=400),F_r13chem2_rise,W_r13chem2_rise,null,q):null,
  p=>'that is the strength of a partner still unreacted in a batch, which gives out '+p.h+' kJ for each mole as it reacts; if the cooling fails all the heat stays, and each litre takes '+p.c+' kJ to warm by one degree: find the worst rise, in degrees',
  F_r13chem2_rise,W_r13chem2_rise);
//@src
S('13·chem2.s_gap','13·chem2','degrees','a jacketed batch',()=>{ const n=pk([8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' runs a reaction in a jacketed vessel at '+AT()+', and the contents stay '+n+' degrees warmer than the cooling water.'}; });
S('13·chem2.s_left','13·chem2','moles a litre','a partner piled up in a batch',()=>{ const n=pk([Q(2),Q(1),Q(3,2),Q(1,2),Q(1,5)]), w=pk(WHO); return {v:n,story:w+' samples a batch at '+AT()+' and finds '+(n.p/n.q)+' moles a litre of one partner still unreacted.'}; });
