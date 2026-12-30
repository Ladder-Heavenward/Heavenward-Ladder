/* 30·logi6 When Should a Part Be Replaced Before It Breaks? (logistics, rung 30). Techniques: age, rare-count stock, warning,
   record-reading. Numbers from the page: belt life spread evenly over 10 months, a planned change 100, a snap 500, C(5) = 80, C(10) = 100;
   20 pumps failing once in 40 weeks, 0.5 a week, 6 weeks to resupply, an average of 3 on order, a stock of 7; a warning 6 weeks ahead,
   2 weeks to act, a gap of 4, a check spotting it with chance 0.8; a standby failing once in 10 years, down T/20 of the time, 2%.
   No link: record-reading works through logs and exponentials of trial worths that come out exact for no dealt amount; the rare-count
   stock level is read off the page's table of decimals, so only its average on order is linked. */
//@nl
const W_r30logi6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* age: life spread evenly over L months; cost per month (a S(T) + b (1 − S(T))) ÷ (T − T²/(2L)) */
const C_r30logi6=(T,a,b,L)=>qd(qa(qm(Q(a),Q(L-T,L)),qm(Q(b),Q(T,L))),Q(2*L*T-T*T,2*L));
nl('30·logi6.age',{cite:'the age technique',mk:()=>pick([{a:100,b:500},{a:100,b:300},{a:100,b:400},{a:200,b:600}]),
  say:(p,x,nm)=>'a drive belt’s life is spread evenly over 0 to 10 months, a planned change costs '+p.a+' and a snap '+p.b+', and every belt is changed at age '+nm+' months or when it snaps; give the cost per month, the average cycle cost over the area under S(t) = 1 − t/10 up to that age',
  f:(x,p)=>{ const T=wh(x); if(T===null||T<1||T>10) return null; const r=C_r30logi6(T,p.a,p.b,10); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const T=wh(x); const cyc=qa(qm(Q(p.a),Q(10-T,10)),qm(Q(p.b),Q(T,10))); return W_r30logi6(C_r30logi6(T,p.a,p.b,10),[['the cycle cost is divided by the age, not the area under S',qd(cyc,Q(T))],['every cycle is taken to end in a planned change',qd(Q(p.a),Q(20*T-T*T,20))],['every cycle is taken to end in a snap',qd(Q(p.b),Q(20*T-T*T,20))]]); },
  ln:(x,p,r)=>'('+p.a+' × S + '+p.b+' × (1 − S)) ÷ ('+qs(x)+' − '+qs(x)+'²/20), S = 1 − '+qs(x)+'/10: '+r});
/* warning: checks every g weeks put (window − time to act) ÷ g checks where acting is still in time */
nl('30·logi6.checks',{cite:'the warning technique',mk:()=>pick([{W:6,r:2},{W:8,r:2},{W:10,r:4},{W:12,r:4},{W:9,r:3}]),
  say:(p,x,nm)=>'a way of failing gives a warning '+p.W+' weeks ahead, acting takes '+p.r+' weeks, and checks come every '+nm+' weeks; give how many checks fall where acting is still in time, the window less the time to act, over the gap',
  f:(x,p)=>{ const g=wh(x); if(g===null||g<1) return null; const r=Q(p.W-p.r,g); return r.q===1&&r.p>=1?r:null; },
  w:(x,p)=>{ const g=wh(x); return W_r30logi6(Q(p.W-p.r,g),[['the time to act is not taken off the window',Q(p.W,g)],['the time to act is added to the window',Q(p.W+p.r,g)],['the gap multiplies instead of divides',Q((p.W-p.r)*g)]]); },
  ln:(x,p,r)=>'('+p.W+' − '+p.r+') ÷ '+qs(x)+' = '+r});
/* warning: k checks inside the window, each spotting with chance d apart from the others, all miss with chance (1 − d)^k */
nl('30·logi6.miss',{cite:'the warning technique',mk:()=>pick([{d:Q(1,2)},{d:Q(1,2)},{d:Q(2,3)},{d:Q(1,3)}]),
  say:(p,x,nm)=>'each check spots a warning with chance '+qs(p.d)+', apart from the others, and '+nm+' checks fall inside the warning window; give the chance that all of them miss it',
  f:(x,p)=>{ const k=wh(x); if(k===null||k<2||k>4) return null; let r=Q(1); for(let i=0;i<k;i++) r=qm(r,qsub(Q(1),p.d)); return r.q<=12?r:null; },
  w:(x,p)=>{ const k=wh(x); let r=Q(1), s=Q(1); for(let i=0;i<k;i++){ r=qm(r,qsub(Q(1),p.d)); s=qm(s,p.d); } return W_r30logi6(r,[['the chance that every check spots it is given',s],['the miss chance is divided by the checks, not raised to them',qd(qsub(Q(1),p.d),x)],['the chance at least one check spots it is given',qsub(Q(1),r)],['one check’s miss chance is given',qsub(Q(1),p.d)],['the miss chances are added, not multiplied',qm(qsub(Q(1),p.d),x)]]); },
  ln:(x,p,r)=>'(1 − '+qs(p.d)+')^'+qs(x)+' = '+r});
sd('30·logi6.counts','30·logi6','ages, gaps and checks',()=>pick([1,2,3,4,5,8,10,2,3,2,3]));
//@st
const OK_r30logi6=v=>{ if(!v||!(v.p>0)||!nice(v)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30logi6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30logi6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* warning: the longest gap between checks is the warning window less the time needed to act (added, not multiplied) */
T('30·logi6.gap','30·logi6','weeks','weeks','the warning technique',
  (q,c)=>{ const r=pk([1,2,3].filter(r=>qf(q.v)-r>=0.5&&qf(q.v)<=100&&OK_r30logi6(qa(q.v,Q(-r))))); return r?{r}:null; },
  p=>'that is the warning window of a way of failing, from when it can first be detected to when it happens, and getting and fitting a new part takes '+p.r+' week'+(p.r===1?'':'s')+': find the longest gap between checks that still puts one check where acting is in time, in weeks',
  (p,x)=>qa(x,Q(-p.r)),
  (p,x)=>V_r30logi6(qa(x,Q(-p.r)),[[x,'the gap is set to the whole window, leaving no time to act'],[qa(x,Q(p.r)),'the time to act is added to the window'],[qd(qa(x,Q(-p.r)),Q(2)),'the gap is halved as well']]),{par:1});
/* warning: a hidden failure with a steady hazard, once in M years, leaves a standby down about T/(2M) of the time between tests T apart */
T('30·logi6.standby','30·logi6','years','percent','the warning technique',
  (q,c)=>{ const M=pk([10,20,5,25].filter(M=>{ const v=qd(qm(q.v,Q(50)),Q(M)); return OK_r30logi6(v)&&qf(v)>=1/2&&qf(v)<=25; })); return M?{M}:null; },
  p=>'that is the time between tests of a standby pump whose failures show only when it is tested or needed, failing at a steady hazard once in '+p.M+' years on average; it is down about the test gap over twice '+p.M+' years of the time: find that share in percent',
  (p,x)=>qd(qm(x,Q(50)),Q(p.M)),
  (p,x)=>V_r30logi6(qd(qm(x,Q(50)),Q(p.M)),[[qd(qm(x,Q(100)),Q(p.M)),'the halving is left out, as if it were down the whole gap'],[qd(qm(x,Q(25)),Q(p.M)),'the gap is halved twice'],[qd(Q(50*p.M),x),'the years between failures are put over the gap']]));
/* rare-count stock: the spares on order are a rare count whose average is the failure rate times the resupply time */
T('30·logi6.onorder','30·logi6','weeks','plain numbers','the rare-count stock technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=52)) return null; const m=pk([[20,40],[10,40],[30,60],[12,24],[40,40]].filter(([n,w])=>{ const v=qm(q.v,Q(n,w)); return OK_r30logi6(v)&&qf(v)<=60; })); return m?{n:m[0],w:m[1]}:null; },
  p=>'that is the time a new spare takes to arrive once ordered, for a fleet of '+p.n+' pumps each failing at a steady hazard once in '+p.w+' weeks, and each spare used is ordered again at once; the spares on order are a rare count whose average is the fleet’s failure rate times that time: find that average',
  (p,x)=>qm(x,Q(p.n,p.w)),
  (p,x)=>V_r30logi6(qm(x,Q(p.n,p.w)),[[qm(x,Q(1,p.w)),'one pump’s rate is used, not the fleet’s'],[qm(x,Q(p.w,p.n)),'the weeks between failures are put over the pumps'],[Q(p.n,p.w),'the resupply time is left out']]));
//@src
S('30·logi6.s_resupply','30·logi6','weeks','a spare’s resupply time',()=>{ const n=pk([2,4,6,8]), w=pk(WHO); return {v:Q(n),story:w+' asks a pump maker at '+AT()+' how long a spare takes to arrive: '+n+' weeks.'}; });
S('30·logi6.s_standby','30·logi6','years','the test gap of a standby pump',()=>{ const m=pk([[Q(1,2),'half a year'],[Q(1),'a year'],[Q(2),'two years'],[Q(1,4),'a quarter of a year']]), w=pk(WHO); return {v:m[0],story:w+' tests the standby fire pump at '+AT()+' once every '+m[1]+'.'}; });
