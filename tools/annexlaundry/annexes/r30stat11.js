/* 30·stat11 How Does the Chance of a Response Rise With the Amount? (regression and models, rung 30). Techniques: sweet-spot,
   S-chance, shape-ladder, best-amount, suitability-map. Numbers from the page: three evenly spaced amounts h apart with averages a, b, c,
   the top at t* = h(c − a)/(2(2b − a − c)) from the middle; log odds ln(p/(1 − p)) straight in the amount; a rise centred at 400 m and a
   fall at 1000 m of equal steepness topping midway at 700 m; chances along two factors multiplied when they act independently
   (0.907 × 0.731). The panels' averages, the gaps between centres and the chances in the map links are made-up cases.
   No link: the shape-ladder ends in a keep-or-drop against the bar 3.84, a verdict and not an amount; the S-chance's width 2 ln 3 / b
   and the edges of the range of tolerance are not exact. */
//@nl
const W_r30stat11=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* S-chance: log odds of ln k give the chance k/(k + 1) */
nl('30·stat11.odds',{cite:'the S-chance technique',mk:()=>({}),
  say:(p,x,nm)=>'along a slope the log odds of finding a moss, ln(p ÷ (1 − p)), are straight in the amount, and at one band they come out as the natural log of '+nm+'; give the chance p there',
  f:x=>{ if(!x||!(x.p>0)) return null; const r=qd(x,qa(x,Q(1))); return r.q<=12&&r.p<=999?r:null; },
  w:x=>W_r30stat11(qd(x,qa(x,Q(1))),[['the chance of not finding it is given',qd(Q(1),qa(x,Q(1)))],['the odds are taken as the chance',qlt(x,Q(1))?x:null],['the odds are put over 1 − odds',qlt(x,Q(1))?qd(x,qsub(Q(1),x)):null],['the odds are put over their double',qd(x,qa(x,x))],['one is added on top as well as below',qd(qa(x,Q(1)),qa(x,Q(2)))]]),
  ln:(x,p,r)=>'p ÷ (1 − p) = '+qs(x)+', so p = '+qs(x)+' ÷ ('+qs(x)+' + 1) = '+r});
/* suitability-map: chances along two factors that act independently multiply */
nl('30·stat11.map',{cite:'the suitability-map technique',mk:()=>pick([{c:Q(1,2)},{c:Q(3,4)},{c:Q(2,3)},{c:Q(1,3)},{c:Q(1,4)}]),
  say:(p,x,nm)=>'a map square’s fitted chance along height is '+nm+' and along wetness it is '+qs(p.c)+', the two factors acting independently; give the chance for the square',
  f:(x,p)=>{ if(!x||!(x.p>0)||qlt(Q(1),x)) return null; const r=qm(x,p.c); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r30stat11(qm(x,p.c),[['the smaller chance alone is taken',qlt(x,p.c)?x:p.c],['the two chances are averaged',qm(qa(x,p.c),Q(1,2))],['the two chances are added',qlt(qa(x,p.c),Q(1))?qa(x,p.c):null],['one chance is multiplied by the other’s miss',qm(x,qsub(Q(1),p.c))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.c)+' = '+r});
sd('30·stat11.counts','30·stat11','odds and chances',()=>pick([pick([1,2,3,4,5,7,9,11]),pick([Q(1,2),Q(1,3),Q(2,3),Q(3,4),Q(1,4),Q(5,6)])]));
//@st
const OK_r30stat11=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30stat11=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30stat11(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* sweet-spot: the middle amount to the top of the parabola through three averages, m + h(c − a)/(2(2b − a − c)) */
T('30·stat11.sweet','30·stat11','grams','grams','the sweet-spot technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const m=pk([[4,5,8,7],[2,5,8,7],[4,7,8,5],[6,5,8,7],[4,6,9,8],[2,7,8,5]].filter(([h,a,b,cc])=>qf(q.v)>h&&OK_r30stat11(qa(q.v,Q(h*(cc-a),2*(2*b-a-cc)))))); return m?{h:m[0],a:m[1],b:m[2],c:m[3]}:null; },
  p=>'that is the middle of three amounts of sugar, '+p.h+' grams apart, that a taste panel tried in a drink, and its average scores at the low, middle and high amounts are '+p.a+', '+p.b+' and '+p.c+'; a parabola through them tops at t* = h(c − a) ÷ (2(2b − a − c)) from the middle: find the sweet spot in grams',
  (p,x)=>qa(x,Q(p.h*(p.c-p.a),2*(2*p.b-p.a-p.c))),
  (p,x)=>{ const t=Q(p.h*(p.c-p.a),2*(2*p.b-p.a-p.c)); return V_r30stat11(qa(x,t),[[qa(x,qn(t)),'the top is taken on the wrong side of the middle'],[qa(x,qm(t,Q(2))),'the 2 below is left out'],[x,'the middle cup is taken as the top'],[qa(x,Q(p.c>p.a?p.h:-p.h)),'the better end cup is taken as the top']]); },{par:1});
/* best-amount: the centre of the rising S to the top, midway to the falling S's centre */
T('30·stat11.best','30·stat11','metres','metres','the best-amount technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>5000) return null; const d=pk([200,400,600,800,1000].filter(d=>OK_r30stat11(qa(q.v,Q(d/2))))); return d?{d}:null; },
  p=>'that is the height at which the chance of finding a flower, rising up a hill along an S, reaches half its climb; a falling S of the same steepness is centred '+p.d+' metres higher, and the hump is their product: find the best height in metres',
  (p,x)=>qa(x,Q(p.d/2)),
  (p,x)=>V_r30stat11(qa(x,Q(p.d/2)),[[x,'the top is read at the rising centre'],[qa(x,Q(p.d)),'the top is read at the falling centre'],[qa(x,Q(p.d/4)),'the gap is halved twice'],[qa(x,Q(2*p.d)),'the gap is doubled']]),{par:1});
//@src
S('30·stat11.s_sugar','30·stat11','grams','sugar in a test drink',()=>{ const n=pk([10,12,14,20,30]), w=pk(WHO); return {v:Q(n),story:w+' weighs the sugar for the middle cup of a taste test at '+AT()+': '+n+' grams.'}; });
S('30·stat11.s_hill','30·stat11','metres','a height on a hillside',()=>{ const n=pk([300,400,500,600,800]), w=pk(WHO); return {v:Q(n),story:w+' marks a height on a hillside survey at '+AT()+': '+n+' metres.'}; });
