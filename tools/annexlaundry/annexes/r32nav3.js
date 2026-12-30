/* 32·nav3 How Do You Find a Hidden Rhythm in a Record? (navigation, rung 32). Techniques: fold-step, arrow-sum, bend, trend-and-turning,
   lined-up, against-chance. Numbers only from the page: drift Tδ/P² of a cycle; power |A|²/N; false peaks one cycle a day either side
   of the true frequency (1/3 gives 2/3 and 4/3); dP/dE = 2c₂, times the cycles a year; swing √(p² + q²); the air 5.15 × 10²¹ g at
   29 g a mole, so one part per million is about 2.1 billion tonnes of carbon, about half the carbon burned staying in the air; an
   average of n years √n times narrower; nine spells at one in twenty, the sum of their chances, the bar raised by the count.
   The periods, weights, counts and widths in the links are made-up cases; the year is taken as 365 days for the cycles a year.
   No link: the fold-step technique's trial step P²/(10T) runs into tiny fractions of a day; it is kept as the drift link. */
//@nl
const W3_r32nav3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* fold-step: a period wrong by a share 1/k of itself drifts N cycles apart by N/k of a cycle */
nl('32·nav3.drift',{cite:'the fold-step technique',mk:()=>pick([{k:10,s:'a tenth'},{k:20,s:'a twentieth'},{k:50,s:'a fiftieth'},{k:100,s:'a hundredth'}]),
  say:(p,x,nm)=>'a record spans '+nm+' cycles of a star’s rhythm, and it is folded on a trial period wrong by '+p.s+' of the true one; give how many cycles the folded dips drift apart across the record',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=999?Q(n,p.k):null; },
  w:(x,p)=>W3_r32nav3(Q(x.p,p.k),[['the error is multiplied in, not divided',qm(x,Q(p.k))],['the drift is taken as one cycle’s error, not growing with the record',Q(1,p.k)],['the drift is squared with the period, as in the trial step',Q(x.p,p.k*p.k)],['the error is counted on both sides',Q(2*x.p,p.k)]]),
  ln:(x,p,r)=>'drift = N × δ/P = '+qs(x)+' × 1/'+p.k+' = '+r});
/* arrow-sum: nightly readings give false peaks one cycle a day either side of the true frequency */
nl('32·nav3.alias',{cite:'the arrow-sum technique',mk:()=>({s:pick(['below','above'])}),
  say:(p,x,nm)=>'a star’s brightness turns '+nm+' times a day and is read once a night at the same hour; give, in cycles a day, the false peak in the power line that sits just '+p.s+' one cycle a day',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?(p.s==='below'?qsub(Q(1),x):qa(Q(1),x)):null,
  w:(x,p)=>W3_r32nav3(p.s==='below'?qsub(Q(1),x):qa(Q(1),x),[['the true peak is given',x],[p.s==='below'?'the false peak above one cycle a day is given':'the false peak below one cycle a day is given',p.s==='below'?qa(Q(1),x):qsub(Q(1),x)],['the period in days is given, not the frequency',qd(Q(1),x)],['the false peak is put two cycles a day away',qa(Q(2),x)]]),
  ln:(x,p,r)=>(p.s==='below'?'1 − ':'1 + ')+qs(x)+' = '+r});
/* arrow-sum: the power is the squared length of the arrow sum over the count of readings */
nl('32·nav3.power',{cite:'the arrow-sum technique',mk:()=>({n:pick([2,3,4,5,6,8,10])}),
  say:(p,x,nm)=>'the arrows of '+p.n+' readings, each less the average, add to a sum '+nm+' long at one trial frequency; give the power there, the squared length over the count of readings',
  f:(x,p)=>qpos(x)&&qlt(x,Q(31))?qd(qm(x,x),Q(p.n)):null,
  w:(x,p)=>W3_r32nav3(qd(qm(x,x),Q(p.n)),[['the length is not squared',qd(x,Q(p.n))],['the squared length is not divided by the count',qm(x,x)],['the count is squared too',qd(qm(x,x),Q(p.n*p.n))]]),
  ln:(x,p,r)=>qs(x)+'² ÷ '+p.n+' = '+r});
/* bend: a parabola c₂E² in the seen less predicted means the period grows by 2c₂ each cycle */
nl('32·nav3.bend',{cite:'the bend technique',mk:()=>({}),
  say:(p,x,nm)=>'a parabola fitted to the seen less predicted times of a star’s eclipses has weight c₂ = '+nm+' millionths of a day on E²; give how many millionths of a day the period grows each cycle',
  f:x=>qpos(x)&&qlt(x,Q(500))?qm(Q(2),x):null,
  w:x=>W3_r32nav3(qm(Q(2),x),[['c₂ itself is taken as the change a cycle',x],['c₂ is halved instead of doubled',qd(x,Q(2))],['c₂ is squared, as E is',qm(x,x)]]),
  ln:(x,p,r)=>'dP/dE = 2c₂ = 2 × '+qs(x)+' = '+r});
/* trend-and-turning: the yearly swing is the root of the sum of the squared cosine and sine weights */
nl('32·nav3.swing',{cite:'the trend-and-turning technique',mk:()=>({b:pick([3,4,5,6,8,9,12,15,16,20])}),
  say:(p,x,nm)=>'a climbing record fitted with a trend and a yearly turning together has cosine weight '+nm+' and sine weight '+p.b+', in parts per million; give the size of the yearly swing each way',
  f:(x,p)=>{ const a=wh(x); if(!a||a>60) return null; const s=Math.round(Math.sqrt(a*a+p.b*p.b)); return s*s===a*a+p.b*p.b?Q(s):null; },
  w:(x,p)=>{ const a=x.p, s=Q(Math.round(Math.sqrt(a*a+p.b*p.b))); return W3_r32nav3(s,[['the two weights are added, not squared',Q(a+p.b)],['the sum of squares is not rooted',Q(a*a+p.b*p.b)],['only the cosine weight is taken',x],['the difference of the weights is taken',Q(Math.abs(a-p.b))]]); },
  ln:(x,p,r)=>'√('+qs(x)+'² + '+p.b+'²) = '+r});
/* against-chance: to keep the whole at one in twenty, each of n claims is held to one in 20n */
nl('32·nav3.bar',{cite:'the against-chance technique',mk:()=>({}),
  say:(p,x,nm)=>'a saying claims '+nm+' separate cold spells, and the whole test is to be fooled by luck no more than one time in twenty; give the bar for each spell, as one time in how many',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=40?Q(20*n):null; },
  w:x=>W3_r32nav3(Q(20*x.p),[['the bar is left at one in twenty for each',Q(20)],['the count of claims is taken as the bar',x],['the claims are added to the twenty',Q(20+x.p)]]),
  ln:(x,p,r)=>'20 × '+qs(x)+' = '+r});
/* against-chance: with n claims each tested at one in twenty, some passes by luck with a chance near the sum, n/20 */
nl('32·nav3.luck',{cite:'the against-chance technique',mk:()=>({}),
  say:(p,x,nm)=>'each of '+nm+' claimed spells is tested at one in twenty; give, near enough for a few claims, the chance that at least one passes by luck alone, the sum of their chances',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=10?Q(n,20):null; },
  w:x=>W3_r32nav3(Q(x.p,20),[['one claim’s chance is given',Q(1,20)],['the chance that none passes is given',Q(20-x.p,20)],['the chances are multiplied, as if all must pass',null],['the claims are counted at one in ten',Q(x.p,10)]]),
  ln:(x,p,r)=>qs(x)+' × 1/20 = '+r});
sd('32·nav3.counts','32·nav3','cycles, claims, weights and frequencies',()=>pick([pick([Q(1,3),Q(1,4),Q(2,5),Q(1,5),Q(3,4)]),pick([2,4,5,6,8,9,10]),pick([3,4,5,6,8,12,9,16,20,15]),pick([100,120,300,500])]));
//@st
const F_r32nav3=a=>a.p/a.q, sub_r32nav3=(a,b)=>qa(a,qn(b)), EQ_r32nav3=(a,b)=>a.p*b.q===b.p*a.q;
/* the walk writes an amount from rung 8 up as 1.0 to 999.9 with a front part (kilo, milli ...) where the unit takes one; other units must stay nice */
const OK_r32nav3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!isFinite(v.p/v.q)) return false; const B={metres:[-9,3],seconds:[-9,0],hertz:[0,9],grams:[-6,3]}, m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10);
  if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V3_r32nav3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r32nav3(v,u)||EQ_r32nav3(v,r)||o.some(z=>EQ_r32nav3(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* a station whose cases are listed by C(q); a case is kept only when the answer and three distinct slips can be written */
/* use: T(id, step, in, out, cite, ...ST_r32nav3(out, cases, say, f, slips, two)); two = 1 keeps the station from being walked back */
const ST_r32nav3=(ou,C,say,f,w,two)=>{ const chk=q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const P=C(q).filter(p=>{ const r=f(p,q.v); return OK_r32nav3(r,ou)&&V3_r32nav3(r,ou,w(p,q.v)).length===3; }); return P.length?pk(P):null; };
  return [two?((q,c)=>chk(q)):(q=>chk(q)),say,f,(p,x)=>V3_r32nav3(f(p,x),ou,w(p,x))]; };
const DEC_r32nav3=v=>{ for(let k=0;k<=5;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
SING['parts per million']='part per million';
/* bend: the period's growth each cycle to its growth a year, times the cycles a year, 365 ÷ P */
T('32·nav3.year','32·nav3','milliseconds','milliseconds','the bend technique',...ST_r32nav3('milliseconds',
  q=>[[5,73],[73,5],[1,365],['2.5',146],['36.5',10],['7.3',50],[10,'36.5'],[2,'182.5']].map(([P,n])=>({P,n:String(n),k:Q(Math.round(Number(n)*10),10)})),
  p=>'that is how much the period of a pair of eclipsing stars grows each cycle, read from the bend, 2c₂; the period is '+p.P+' days, so, taking the year as 365 days, the pair makes '+p.n+' cycles a year: find the period’s growth a year, in milliseconds',
  (p,x)=>qm(x,p.k),
  (p,x)=>[[qd(x,p.k),'the growth is divided by the cycles a year'],[qm(x,Q(365)),'the days in a year are used as the cycles a year'],[x,'the growth a cycle is taken as the growth a year'],[qm(x,qd(Q(365),p.k)),'the period is taken as the cycles a year']]));
/* trend-and-turning: a rise in parts per million of the whole air to gigatonnes of carbon, about 2.1 a part per million */
T('32·nav3.carbon','32·nav3','parts per million','gigatonnes','the trend-and-turning technique',...ST_r32nav3('gigatonnes',
  q=>[{}],
  ()=>'that is a rise in the air’s carbon dioxide, in parts per million of its molecules; the whole air, 5.15 × 10²¹ grams at 29 grams a mole, is about 1.78 × 10²⁰ moles, so one part per million of it, at 12 grams of carbon a mole, is about 2.1 gigatonnes of carbon: find the carbon added to the air, in gigatonnes',
  (p,x)=>qm(x,Q(21,10)),
  (p,x)=>[[qm(x,Q(77,10)),'the whole molecule’s 44 grams a mole is counted, not the carbon’s 12'],[qm(x,Q(21,100)),'the part per million is read ten times too small'],[qd(x,Q(21,10)),'the parts per million are divided by 2.1'],[x,'a part per million is taken as a gigatonne']]));
/* trend-and-turning: carbon burned in a year to the carbon that stays in the air, about half */
T('32·nav3.stays','32·nav3','gigatonnes','gigatonnes','the trend-and-turning technique',...ST_r32nav3('gigatonnes',
  q=>[{}],
  ()=>'that is the carbon burned in a year; set against the yearly climb of the air’s carbon dioxide, about half of it stays in the air and the rest goes into the sea and into plants: find the carbon that stays in the air, in gigatonnes',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>[[x,'all the carbon burned is taken to stay in the air'],[qm(x,Q(2)),'the half is used the wrong way, doubling the carbon'],[qd(x,Q(4)),'the share in the sea and plants is taken off twice']]));
/* lined-up: one year's window width to the width of the average of n years, divided by √n */
T('32·nav3.width','32·nav3','kelvin','kelvin','the lined-up technique',...ST_r32nav3('kelvin',
  q=>[4,9,16,25,36,49,64,100].map(n=>({n,r:Math.round(Math.sqrt(n))})),
  p=>'that is the width of one year’s five-day window of daily warmth departures, measured from window averages across years; lining up '+p.n+' years on a claimed date and averaging narrows it as one over the root of the count of years: find the width of the lined-up average, in kelvin',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>[[qd(x,Q(p.n)),'the width is divided by the count of years, not its root'],[qm(x,Q(p.r)),'the width is multiplied by the root'],[x,'one year’s width is kept for the average']]));
//@src
S('32·nav3.s_climb','32·nav3','parts per million','a climbing carbon dioxide record',()=>{ const n=pk([1,2,3,4,5,10,20,40,50]), w=pk(WHO); return {v:Q(n),story:w+' fits a trend and a yearly turning to a mountain-top carbon dioxide record at '+AT()+': over the years the fitted climb comes to '+n+' parts per million.'}; });
S('32·nav3.s_window','32·nav3','kelvin','warmth departures in a window',()=>{ const n=pk([1,2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' measures how widely five-day averages of daily warmth departures spread from year to year at '+AT()+': '+n+' kelvin.'}; });
S('32·nav3.s_eclipse','32·nav3','milliseconds','a pair of eclipsing stars',()=>{ const n=pk([1,2,3,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' fits a bend to the eclipse times of a pair of stars at '+AT()+': the period grows '+n+' millisecond'+(n===1?'':'s')+' each cycle.'}; });
