/* 31·econ4 What Can a Fitted Line Say About an Economy? (economics, rung 31). Techniques: pull-line, shifter, worth-share,
   twice-sold, catch-up, kept-share, growth-line, size-blind.
   Numbers only from the page: trade about halves as distance doubles (distance slope −1); storms move the log price by 0.30 and
   the log amount by −0.18, a flinch of 0.6; part-worth of light ½((0.8 − 0) + (1.4 − 0.5)) = 0.85; catch-up lines 0.9 − 0.3x and
   1.5 − 0.3x rest at 3 and 5; a growth slope of −0.15 gives an end slope of 0.85; a kept share of 0.4 leaves 0.16 for
   grandchildren; growth capped at export growth over π (4% over 2 is 2%); sizes times 1.2 or 0.9 with chance ½, 1.05 on average.
   Other gaps, flinches, slopes and sizes are cases.
   No link: twice-sold (each index is e to a fitted log, not exact); worth-share shares (e to a worth over a sum, not exact); the
   kept-share table steps a grid of chances, not one amount. */
//@nl
const W_r31econ4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r31econ4=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const PW_r31econ4=(k,b)=>Math.pow(k,b);
/* pull-line: trade at k times the distance, sizes unchanged, falls by k to the distance slope */
nl('31·econ4.dist',{cite:'the pull-line technique',mk:()=>pick([{k:2,b:1},{k:3,b:1},{k:2,b:2},{k:4,b:1},{k:3,b:2}]),
  say:(p,x,nm)=>'a pull line fitted in logs gives trade between two towns a distance slope of −'+p.b+', and those towns trade '+nm+' loads a year; give the trade the line expects for towns of the same sizes '+p.k+' times as far apart',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,Q(PW_r31econ4(p.k,p.b))); return OK_r31econ4(r)?r:null; },
  w:(x,p)=>W_r31econ4(qd(x,Q(PW_r31econ4(p.k,p.b))),[['a longer distance is taken to raise trade',qm(x,Q(PW_r31econ4(p.k,p.b)))],['trade is divided by the distance factor alone, the slope left out',qd(x,Q(p.k))],['the distance factor is taken to one power too many',qd(x,Q(PW_r31econ4(p.k,p.b+1)))],['the slope is taken off the trade as a plain amount',qsub(x,Q(p.b))]]),
  ln:(x,p,r)=>'trade ∝ distance^(−'+p.b+'): '+qs(x)+' ÷ '+p.k+(p.b===1?'':'^'+p.b)+' = '+r});
/* shifter: the slope traced is the shifter's effect on log amount over its effect on log price */
nl('31·econ4.flinch',{cite:'the shifter technique',mk:()=>({d:pick([6,12,18,24,30])}),
  say:(p,x,nm)=>'storms, which cut the catch and leave buyers’ wishes alone, raise the average log price by '+nm+' hundredths and lower the average log amount by '+p.d+' hundredths; give the size of the flinch of demand they trace',
  f:(x,p)=>{ const n=wh(x); if(!(n>0)) return null; const r=Q(p.d,n); return OK_r31econ4(r)?r:null; },
  w:(x,p)=>W_r31econ4(Q(p.d,x.p),[['the price change is put over the amount change',Q(x.p,p.d)],['the amount’s fall is read as the flinch itself',Q(p.d)],['the two changes are added, not divided',Q(p.d+x.p)],['the two changes are multiplied',Q(p.d*x.p,100)]]),
  ln:(x,p,r)=>'flinch = Δln q ÷ Δln p = '+p.d+' ÷ '+qs(x)+' = '+r});
/* worth-share: the part-worth of a feature is the average of its two steps on log share gaps */
nl('31·econ4.part',{cite:'the worth-share technique',mk:()=>pick([{g:5,t:14},{g:3,t:10},{g:4,t:12},{g:6,t:15}]),
  say:(p,x,nm)=>'four bicycles, plain, light, with gears and with both, have log share gaps over the plain one of 0, '+nm+', '+p.g+' and '+p.t+' tenths; give the part-worth of being light, in tenths, the average of its two steps: ½((light − plain) + (both − gears))',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qa(x,Q(p.t-p.g)),Q(2)); return OK_r31econ4(r)?r:null; },
  w:(x,p)=>W_r31econ4(qd(qa(x,Q(p.t-p.g)),Q(2)),[['only the step from plain to light is used',x],['only the step from gears to both is used',Q(p.t-p.g)],['the two steps are added but not halved',qa(x,Q(p.t-p.g))],['the gears’ gap is not taken off',qd(qa(x,Q(p.t)),Q(2))]]),
  ln:(x,p,r)=>'½((' +qs(x)+' − 0) + ('+p.t+' − '+p.g+')) = '+r});
/* growth-line: income growth is capped at export growth over the flinch of imports with income */
nl('31·econ4.cap',{cite:'the growth-line technique',mk:()=>({pi:pick([Q(2),Q(3,2),Q(3),Q(5,2)])}),
  say:(p,x,nm)=>'a country that cannot borrow sees its exports grow '+nm+' percent a year, and its imports’ flinch with income is π = '+qs(p.pi)+'; give the fastest income growth it can pay for, in percent a year',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,p.pi); return OK_r31econ4(r)?r:null; },
  w:(x,p)=>W_r31econ4(qd(x,p.pi),[['the export growth is multiplied by π',qm(x,p.pi)],['the flinch is taken off, not divided into',qsub(x,p.pi)],['income is taken to grow as fast as exports',x]]),
  ln:(x,p,r)=>'y = x ÷ π = '+qs(x)+' ÷ '+qs(p.pi)+' = '+r});
/* catch-up: a group's line of growth on starting log income reaches zero at its resting level, start over fall */
nl('31·econ4.rest',{cite:'the catch-up technique',mk:()=>({b:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a group of regions has a fitted line of growth on starting log income that starts at '+nm+' tenths and falls by '+p.b+' tenth'+(p.b===1?'':'s')+' for each unit of log income; give the log income at which its growth reaches zero, its resting level',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,Q(p.b)); return OK_r31econ4(r)?r:null; },
  w:(x,p)=>W_r31econ4(qd(x,Q(p.b)),[['the fall is put over the start',qd(Q(p.b),x)],['the start of the line is taken as the resting level',x],['the fall is taken off the start once',qsub(x,Q(p.b))],['the start is taken in whole units, not tenths',qd(x,Q(10*p.b))]]),
  ln:(x,p,r)=>'growth 0 where '+qs(x)+' − '+p.b+'x = 0: x = '+qs(x)+' ÷ '+p.b+' = '+r});
/* catch-up: end log income is start plus growth, so the line from start to end has slope 1 + the growth slope */
nl('31·econ4.end',{cite:'the catch-up technique',mk:()=>({}),
  say:(p,x,nm)=>'growth over a span falls by '+nm+' for each unit of starting log income, a share below 1; each end log income is its start plus its growth: give the slope of the line from start to end',
  f:x=>x.p>0&&x.p<x.q?qsub(Q(1),x):null,
  w:x=>W_r31econ4(qsub(Q(1),x),[['the growth slope is taken as the end slope',x],['the fall is added to 1, not taken off',qa(Q(1),x)],['the end is taken to keep none of the start',qsub(Q(1),qm(x,Q(2)))]]),
  ln:(x,p,r)=>'1 − '+qs(x)+' = '+r});
/* kept-share: each generation keeps the slope's share of a gap, so grandchildren keep its square */
nl('31·econ4.kept',{cite:'the kept-share technique',mk:()=>({b:pick([Q(1,2),Q(1,3),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'the slope of children’s log income on parents’ is '+qs(p.b)+', and two families’ log incomes differ by '+nm+'; give the gap the line expects between their grandchildren',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,qm(p.b,p.b)); return OK_r31econ4(r)?r:null; },
  w:(x,p)=>W_r31econ4(qm(x,qm(p.b,p.b)),[['only one generation is stepped',qm(x,p.b)],['the share lost is used, not the share kept',qm(x,qm(qsub(Q(1),p.b),qsub(Q(1),p.b)))],['the slope is doubled, not squared',qm(x,qm(p.b,Q(2)))]]),
  ln:(x,p,r)=>qs(x)+' · ('+qs(p.b)+')² = '+r});
/* size-blind: times 6/5 or 9/10 with chance ½ each, the average size grows by 21/20 a year */
nl('31·econ4.size',{cite:'the size-blind technique',mk:()=>({}),
  say:(p,x,nm)=>'a workshop has '+nm+' workers, and each year its size is multiplied by 6/5 or by 9/10, each with chance ½, whatever its size; give its expected size after one year',
  f:x=>{ if(!(x.p>0)) return null; const r=qm(x,Q(21,20)); return OK_r31econ4(r)?r:null; },
  w:x=>W_r31econ4(qm(x,Q(21,20)),[['the two factors are multiplied, as for one year up and one down',qm(x,Q(27,25))],['the two factors are added, not averaged',qm(x,Q(21,10))],['the size is taken to stay as it is, since one factor is up and one down',x],['only the factor up is used',qm(x,Q(6,5))]]),
  ln:(x,p,r)=>qs(x)+' · ½(6/5 + 9/10) = '+qs(x)+' · 21/20 = '+r});
sd('31·econ4.seed','31·econ4','gaps, loads, hundredths and tenths',()=>pick([pick([10,20,30,40,60,80,100]),pick([3,4,6,8,9,12,15]),pick([Q(3,20),Q(1,4),Q(1,5),Q(1,2),Q(3,10)]),pick([2,4,5,6,8])]));
//@st
const SI_r31econ4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r31econ4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r31econ4(v);
const V_r31econ4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r31econ4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r31econ4=(a,b)=>qa(a,qm(b,Q(-1)));
/* growth-line: export growth in percent to the income growth a country that cannot borrow can pay for */
const WC_r31econ4=(x,pi)=>V_r31econ4(qd(x,pi),[[qm(x,pi),'the export growth is multiplied by π'],[SUB_r31econ4(x,pi),'π is taken off, not divided into'],[x,'income is taken to grow as fast as exports']]);
T('31·econ4.capped','31·econ4','percent','percent','the growth-line technique',
  q=>{ if(qf(q.v)>40) return null; const pi=pk([Q(2),Q(3,2),Q(3),Q(5,2)].filter(pi=>OKS_r31econ4(qd(q.v,pi))&&WC_r31econ4(q.v,pi).length===3)); return pi?{pi}:null; },
  p=>'that is the yearly growth of the exports of a country that cannot borrow, so its imports must grow no faster; imports grow with income with a flinch of π = '+qs(p.pi)+', so growth rates follow x = πy: find the fastest income growth it can pay for, in percent a year',
  (p,x)=>qd(x,p.pi),
  (p,x)=>WC_r31econ4(x,p.pi));
//@src
S('31·econ4.s_exp','31·econ4','percent','export growth',()=>{ const n=pk([3,4,5,6,8,9]), w=pk(WHO); return {v:Q(n),story:w+' reads the trade figures for a country at '+AT()+': its exports grow '+n+'% a year.'}; });
