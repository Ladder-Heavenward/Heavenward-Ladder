/* 33·stat2 Does Today Remember Yesterday? (time series, rung 33). Techniques: two-list, difference, remembering-miss, wanderer test,
   dying-effect, leash, forecast-help, known-date, spread-memory, split, calendar.
   No amount with a real unit worth a station (the page's quantities are correlations, shares, test ratios and weeks of a record), so
   number links only. Numbers from the page: a shock-memory correlation θ/(1 + θ²) (0.5 gives 0.4); bars of 2/√n; the neighbour-gap ratio
   about 2(1 − r₁), the correlation given in tenths; the effect in total b/(1 − λ) and the average delay λ/(1 − λ) (0.6 and 0.7: 2.0 and about 2.3 weeks); a gap closed by
   a share α each step leaves (1 − α)ⁿ of itself; F = (fall/2)/(S₁/115) (20 and 60: about 19); the effect 40 + 0.3 × weeks on; a long-run
   spread ω/(1 − α − β); with the α term only, tails of 3(1 − α²)/(1 − 3α²) (9 for α = 0.5); the divided bar 0.05 over the labels tried.
   Other weights and counts are cases.
   No link: difference (its roots have size √2, not exact); wanderer test (its lines −2.86 and −3.41 are read from tables, and γ is
   negative); split (its trend comes from a bending charge with no exact working here). */
//@nl
const W_r33stat2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r33stat2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const U_r33stat2=x=>x&&x.p>0&&x.p<x.q;
const P_r33stat2=v=>v.q===1?qs(v):'('+qs(v)+')';
/* two-list: a series keeping a share θ of yesterday's shock has a correlation one apart of θ/(1 + θ²) */
nl('33·stat2.ma',{cite:'the two-list technique',mk:()=>({}),
  say:(p,x,nm)=>'each day’s reading is that day’s fresh shock plus yesterday’s shock divided by '+nm+'; give the correlation of readings one day apart',
  f:x=>{ if(!(x.p>0)||x.q!==1||x.p>6) return null; const th=qi(x); return G_r33stat2(qd(th,qa(Q(1),qm(th,th)))); },
  w:x=>{ const th=qi(x); return W_r33stat2(qd(th,qa(Q(1),qm(th,th))),[['the share itself is taken as the correlation, as for a memory of readings',th],['the spread is taken as 1 + θ, not 1 + θ²',qd(th,qa(Q(1),th))],['the share is squared, as two steps back would be',qm(th,th)]]); },
  ln:(x,p,r)=>'θ = 1/'+qs(x)+': θ/(1 + θ²) = '+P_r33stat2(qi(x))+'/(1 + '+qs(qm(qi(x),qi(x)))+') = '+r});
/* two-list: the bars a correlation list is read against, about 2/√n */
nl('33·stat2.bars',{cite:'the two-list technique',mk:()=>({}),
  say:(p,x,nm)=>'a series of '+nm+' readings has its correlation list drawn; give the height of the bars each correlation is read against',
  f:x=>{ const n=wh(x); if(!n||n<4||n>9999) return null; const s=Math.round(Math.sqrt(n)); return s*s===n?G_r33stat2(Q(2,s)):null; },
  w:x=>{ const n=wh(x), s=Math.round(Math.sqrt(n)); return W_r33stat2(Q(2,s),[['the bars are taken as 1/√n, the width of one lag product',Q(1,s)],['the root is forgotten',Q(2,n)],['the root is put on top',Q(2*s)]]); },
  ln:(x,p,r)=>'2/√'+qs(x)+' = 2/'+Math.round(Math.sqrt(wh(x)))+' = '+r});
/* remembering-miss: the neighbour-gap ratio d ≈ 2(1 − r₁) */
nl('33·stat2.dw',{cite:'the remembering-miss technique',mk:()=>({}),
  say:(p,x,nm)=>'the misses of a fitted line have a correlation of '+nm+' tenths one step apart; give about what neighbour-gap ratio they show',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=9?G_r33stat2(Q(10-n,5)):null; },
  w:x=>{ const n=wh(x); return W_r33stat2(Q(10-n,5),[['the 2 is left out',Q(10-n,10)],['the correlation is added, not taken off',Q(10+n,5)],['the correlation is doubled and given as the ratio',Q(n,5)]]); },
  ln:(x,p,r)=>'d ≈ 2(1 − r₁) = 2(1 − '+qs(x)+'/10) = '+r});
/* dying-effect: an effect b now, fading by a share λ each step, is b/(1 − λ) in total */
nl('33·stat2.total',{cite:'the dying-effect technique',mk:()=>({l:pick([Q(1,2),Q(2,3),Q(3,4),Q(4,5),Q(1,3)])}),
  say:(p,x,nm)=>'a week’s handbills lift that week’s sales by '+nm+' (any one unit), and each later week by '+qs(p.l)+' of the week before; give the lift over all weeks together',
  f:(x,p)=>x.p>0?G_r33stat2(qd(x,qsub(Q(1),p.l))):null,
  w:(x,p)=>W_r33stat2(qd(x,qsub(Q(1),p.l)),[['only this week’s lift is given',x],['the average delay’s rule is used',qm(x,qd(p.l,qsub(Q(1),p.l)))],['the share is added once, as if the lift lasted two weeks',qa(x,qm(x,p.l))]]),
  ln:(x,p,r)=>'b/(1 − λ) = '+P_r33stat2(x)+'/(1 − '+qs(p.l)+') = '+r});
/* dying-effect: the average delay λ/(1 − λ) */
nl('33·stat2.delay',{cite:'the dying-effect technique',mk:()=>({}),
  say:(p,x,nm)=>'an input’s effect fades to '+nm+' of itself each week; give the average delay of the effect, in weeks',
  f:x=>U_r33stat2(x)?G_r33stat2(qd(x,qsub(Q(1),x))):null,
  w:x=>W_r33stat2(qd(x,qsub(Q(1),x)),[['the total’s factor 1/(1 − λ) is given',qi(qsub(Q(1),x))],['the share kept is given as the delay',x],['the ratio is turned over',qd(qsub(Q(1),x),x)]]),
  ln:(x,p,r)=>'λ/(1 − λ) = '+P_r33stat2(x)+'/(1 − '+qs(x)+') = '+r});
/* leash: a gap between two tied series closes by a share α each step, leaving (1 − α)ⁿ of it */
nl('33·stat2.leash',{cite:'the leash technique',mk:()=>pick([{a:Q(1,2),n:2},{a:Q(1,2),n:3},{a:Q(1,3),n:2},{a:Q(1,4),n:2},{a:Q(1,2),n:1},{a:Q(2,3),n:2}]),
  say:(p,x,nm)=>'two wandering prices tied on a leash are '+nm+' apart, and each week the change closes '+qs(p.a)+' of the last gap; give the gap after '+p.n+' week'+(p.n===1?'':'s')+', no new shocks',
  f:(x,p)=>{ if(!(x.p>0)) return null; let r=x; for(let i=0;i<p.n;i++) r=qm(r,qsub(Q(1),p.a)); return G_r33stat2(r); },
  w:(x,p)=>{ let r=x, s=x; for(let i=0;i<p.n;i++){ r=qm(r,qsub(Q(1),p.a)); s=qm(s,p.a); } const lin=qsub(x,qm(x,qm(p.a,Q(p.n)))); return W_r33stat2(r,[['the share closed is kept instead of the share left',s],['the closings are added week by week as if each took the first gap’s share',lin],['only one week is taken',qm(x,qsub(Q(1),p.a))]]); },
  ln:(x,p,r)=>qs(x)+' · (1 − '+qs(p.a)+')'+(p.n>1?(p.n===2?'²':'³'):'')+' = '+r});
/* forecast-help: F = (fall per added column)/(rest per direction left) */
nl('33·stat2.ftest',{cite:'the forecast-help technique',mk:()=>pick([{s:60,d:115},{s:40,d:120},{s:30,d:90},{s:50,d:100},{s:24,d:96}]),
  say:(p,x,nm)=>'adding two lags of one series to the fit of another cuts its total squared miss by '+nm+', leaving '+p.s+' with '+p.d+' directions; give F',
  f:(x,p)=>x.p>0?G_r33stat2(qd(qd(x,Q(2)),Q(p.s,p.d))):null,
  w:(x,p)=>W_r33stat2(qd(qd(x,Q(2)),Q(p.s,p.d)),[['the fall is not shared between the two added columns',qd(x,Q(p.s,p.d))],['the rest is not shared among its directions',qd(qd(x,Q(2)),Q(p.s))],['the ratio is turned over',qd(Q(p.s,p.d),qd(x,Q(2)))]]),
  ln:(x,p,r)=>'F = ('+P_r33stat2(x)+'/2)/('+p.s+'/'+p.d+') = '+r});
/* known-date: the change h weeks after a named date, jump plus slope change times h */
nl('33·stat2.date',{cite:'the known-date technique',mk:()=>pick([{j:40,s:Q(3,10)},{j:20,s:Q(1,2)},{j:12,s:Q(1,4)},{j:30,s:Q(2,5)}]),
  say:(p,x,nm)=>'a record fitted with a jump column and a slope-change column at a named week gives a jump of '+p.j+' and a slope change of '+qs(p.s)+' a week; give the change '+nm+' weeks after the date',
  f:(x,p)=>{ const h=wh(x); return h&&h>=1&&h<=200?G_r33stat2(qa(Q(p.j),qm(p.s,x))):null; },
  w:(x,p)=>W_r33stat2(qa(Q(p.j),qm(p.s,x)),[['only the jump is counted',Q(p.j)],['only the new slope is counted',qm(p.s,x)],['the jump is multiplied by the weeks too',qm(qa(Q(p.j),p.s),x)]]),
  ln:(x,p,r)=>p.j+' + '+qs(p.s)+' · '+qs(x)+' = '+r});
/* spread-memory: the long-run spread ω/(1 − α − β) */
nl('33·stat2.longrun',{cite:'the spread-memory technique',mk:()=>pick([{a:Q(1,10),b:Q(4,5)},{a:Q(1,20),b:Q(9,10)},{a:Q(1,10),b:Q(17,20)},{a:Q(1,5),b:Q(3,4)}]),
  say:(p,x,nm)=>'today’s spread of a share index is '+nm+' plus '+qs(p.a)+' times yesterday’s squared shock plus '+qs(p.b)+' times yesterday’s spread; give the long-run spread',
  f:(x,p)=>x.p>0?G_r33stat2(qd(x,qsub(Q(1),qa(p.a,p.b)))):null,
  w:(x,p)=>W_r33stat2(qd(x,qsub(Q(1),qa(p.a,p.b))),[['only β is taken off',qd(x,qsub(Q(1),p.b))],['only α is taken off',qd(x,qsub(Q(1),p.a))],['the fixed part alone is taken as the long run',x]]),
  ln:(x,p,r)=>'ω/(1 − α − β) = '+P_r33stat2(x)+'/(1 − '+qs(p.a)+' − '+qs(p.b)+') = '+r});
/* spread-memory: with the α term only, the fourth-power measure 3(1 − α²)/(1 − 3α²) */
nl('33·stat2.tails',{cite:'the spread-memory technique',mk:()=>({}),
  say:(p,x,nm)=>'today’s spread is a fixed part plus '+nm+' times yesterday’s squared shock, with bell-shaped shocks; give the fourth-power measure of its tails, against the bell’s 3',
  f:x=>x.p>0&&3*x.p*x.p<x.q*x.q?G_r33stat2(qd(qm(Q(3),qsub(Q(1),qm(x,x))),qsub(Q(1),qm(Q(3),qm(x,x))))):null,
  w:x=>W_r33stat2(qd(qm(Q(3),qsub(Q(1),qm(x,x))),qsub(Q(1),qm(Q(3),qm(x,x)))),[['the bell’s 3 is kept, as if clusters did not fatten the tails',Q(3)],['the 3 on top is left out',qd(qsub(Q(1),qm(x,x)),qsub(Q(1),qm(Q(3),qm(x,x))))],['α is used where α² belongs',qd(qm(Q(3),qsub(Q(1),x)),qsub(Q(1),qm(Q(3),x)))]]),
  ln:(x,p,r)=>'3(1 − α²)/(1 − 3α²) = 3(1 − '+qs(qm(x,x))+')/(1 − 3 · '+qs(qm(x,x))+') = '+r});
/* calendar: the divided bar for a calendar pattern, 0.05 over the labels tried, in percent */
nl('33·stat2.calbar',{cite:'the calendar technique',mk:()=>({}),
  say:(p,x,nm)=>'a long record is split by '+nm+' calendar labels, each one try; give the divided bar a pattern’s surprise chance must pass, in percent, for 5% over all of them',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=60?G_r33stat2(Q(5,n)):null; },
  w:x=>{ const n=wh(x); return W_r33stat2(Q(5,n),[['only the label reported is counted',Q(5)],['the bar is multiplied by the labels',Q(5*n)],['the bar is given as a share of 1, not a percent',Q(5,100*n)],['one label is left out of the count',n>2?Q(5,n-1):null]]); },
  ln:(x,p,r)=>'5% ÷ '+qs(x)+' = '+r+'%'});
sd('33·stat2.series','33·stat2','shares, counts and readings',()=>pick([pick([Q(1,2),Q(1,3),Q(2,3),Q(3,4),Q(1,4),Q(1,5)]),pick([16,25,36,49,64,100,144,400]),pick([4,5,8,10,12,20,26,40])]));
