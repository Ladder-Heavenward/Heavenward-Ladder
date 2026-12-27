/* 9·econ5 What Do Traders Read Into a Price Chart? (economics, rung 9). Techniques: candle, time-free, level, lag, walled-score,
   signed-total, breadth, trailing-stop, threshold, survey-index, turning-point. Money on the page has no unit; dollars is the web's
   unit for it. Numbers only from the page: range = high less low; brick size 2; pivot = mean of high, low and close, first lines
   2P − L and 2P − H; lag (1 − a)/a of a day's rise; strength 100 × gains over gains plus losses; net rise = rising less falling;
   stop moves a share of the gap to the high (0.02 up to 0.2); jobless rule half a point above the year's low; discomfort sum adds
   price rises to the jobless rate; spread index = percent higher plus half the percent same. Bands, swings and other shares are
   stated cases.
   No link: signed-total keeps a running total signed by each day's move, a list, not one amount carried in; turning-point applies
   rules to a whole list of months. */
//@nl
const W_r09econ5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* lag: on a steady ramp an easing average with share a lags (1 − a)/a of a day's rise */
nl('9·econ5.lag',{cite:'the lag technique',mk:()=>({a:pick([Q(1,2),Q(1,3),Q(1,4),Q(2,3),Q(1,5)])}),
  say:(p,x,nm)=>'a price rises by exactly '+nm+' a day, and an easing average moves '+qs(p.a)+' of the way to each new close; give how far it settles behind the price',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qm(x,qd(qsub(Q(1),p.a),p.a)):null,
  w:(x,p)=>W_r09econ5(qm(x,qd(qsub(Q(1),p.a),p.a)),[['the fraction is turned upside down',qm(x,qd(p.a,qsub(Q(1),p.a)))],['the lag is taken as one day’s rise',x],['the share left is taken without dividing by the share moved',qm(x,qsub(Q(1),p.a))],['the lag of the twice-eased average is given',qm(x,qm(Q(2),qd(qsub(Q(1),p.a),p.a)))]]),
  ln:(x,p,r)=>qs(x)+' × (1 − '+qs(p.a)+') ÷ '+qs(p.a)+' = '+r});
/* walled-score: the strength score, 100 × gains ÷ (gains + losses) */
nl('9·econ5.strength',{cite:'the walled-score technique',mk:()=>({l:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'over a run of days a share’s rises add to '+nm+' and its falls, taken as sizes, to '+p.l+'; give its strength score',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qd(qm(Q(100),x),qa(x,Q(p.l))):null,
  w:(x,p)=>W_r09econ5(qd(qm(Q(100),x),qa(x,Q(p.l))),[['the falls are put on top',qd(Q(100*p.l),qa(x,Q(p.l)))],['the rises are put over the falls alone',qd(qm(Q(100),x),Q(p.l))],['the 100 is forgotten',qd(x,qa(x,Q(p.l)))]]),
  ln:(x,p,r)=>'100 × '+qs(x)+' ÷ ('+qs(x)+' + '+p.l+') = '+r});
/* candle: the day's range is its high less its low */
nl('9·econ5.range',{cite:'the candle technique',mk:()=>({o:pick([1,2,3,4]),c:pick([1,2,3])}),
  say:(p,x,nm)=>'a day’s candle has its wick top at '+nm+', its body’s top '+p.c+' below that and its wick bottom '+p.o+' below the body’s bottom, the body '+p.c+' tall; give the day’s range',
  f:(x,p)=>qpos(x)&&qlt(Q(2*p.c+p.o),x)?Q(2*p.c+p.o):null,
  w:(x,p)=>W_r09econ5(Q(2*p.c+p.o),[['the body alone is measured',p.c],['the wick below is forgotten',2*p.c],['the gap from the top to the body is forgotten',p.c+p.o],['the top of the wick is given',x]]),
  ln:(x,p,r)=>'high less low: '+p.c+' + '+p.c+' + '+p.o+' = '+r});
/* time-free: the bricks a move lays, whole bricks of a fixed size only */
nl('9·econ5.brick',{cite:'the time-free technique',mk:()=>({b:pick([1,2,5])}),
  say:(p,x,nm)=>'a brick chart uses bricks of '+p.b+', and a close ends '+nm+' above the top of the last brick; give how many new bricks are laid upward',
  f:(x,p)=>{ if(!qpos(x)||qlt(x,Q(p.b))||qlt(Q(60),x)) return null; return Q(Math.floor(x.p/(x.q*p.b))); },
  w:(x,p)=>{ const n=Math.floor(x.p/(x.q*p.b)); return W_r09econ5(Q(n),[['the move itself is given',x],['a part brick is counted as a whole one',Math.ceil(x.p/(x.q*p.b))===n?n+1:Math.ceil(x.p/(x.q*p.b))],['the move is divided without dropping the part brick',qd(x,Q(p.b))],['the move is multiplied by the size',qm(x,Q(p.b))]]); },
  ln:(x,p,r)=>'whole bricks of '+p.b+' in '+qs(x)+' = '+r});
/* survey-index: percent higher plus half the percent same */
nl('9·econ5.survey',{cite:'the survey-index technique',mk:()=>pick([{n:50,s:20},{n:50,s:10},{n:20,s:6},{n:100,s:40},{n:25,s:10}]),
  say:(p,x,nm)=>'of '+p.n+' buyers asked about new orders, '+nm+' say higher and '+p.s+' the same; give the spread index',
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&k+p.s<=p.n?qa(Q(100*k,p.n),Q(50*p.s,p.n)):null; },
  w:(x,p)=>{ const k=wh(x), lo=p.n-p.s-k; return W_r09econ5(qa(Q(100*k,p.n),Q(50*p.s,p.n)),[['only the percent higher is given',Q(100*k,p.n)],['the balance, higher less lower, is given',Q(100*(k-lo),p.n)],['the counts are used, not percents',qa(x,Q(p.s,2))],['all of the same are added, not half',Q(100*(k+p.s),p.n)]]); },
  ln:(x,p,r)=>'100 × '+qs(x)+'/'+p.n+' + ½ × 100 × '+p.s+'/'+p.n+' = '+r});
/* breadth: the net rise is the rising members less the falling ones */
nl('9·econ5.net',{cite:'the breadth technique',mk:()=>pick([{n:200,h:10},{n:100,h:4},{n:500,h:20},{n:300,h:30}]),
  say:(p,x,nm)=>'a market has '+p.n+' shares; at the close '+nm+' rose and '+p.h+' held, the rest fell; give the net rise',
  f:(x,p)=>{ const k=wh(x); return k&&2*k>p.n-p.h&&k<=p.n-p.h?Q(2*k-p.n+p.h):null; },
  w:(x,p)=>{ const k=wh(x); return W_r09econ5(Q(2*k-p.n+p.h),[['the held shares are counted as falling',2*k-p.n],['the falling count is given',p.n-p.h-k],['the rising count is given',k],['all but the rising are taken away, held ones too, and the held added back twice',2*k-p.n+2*p.h]]); },
  ln:(x,p,r)=>qs(x)+' − ('+p.n+' − '+p.h+' − '+qs(x)+') = '+r});
/* trailing-stop: the stop moves a share of the gap to the highest price so far */
nl('9·econ5.stop',{cite:'the trailing-stop technique',mk:()=>pick([{H:50,f:Q(1,10)},{H:60,f:Q(1,5)},{H:40,f:Q(1,10)},{H:30,f:Q(1,5)}]),
  say:(p,x,nm)=>'a trailing stop sits at '+nm+', the highest price so far is '+p.H+', and today the stop moves '+qs(p.f)+' of the gap to that high; give the new stop',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.H))?qa(x,qm(p.f,qsub(Q(p.H),x))):null,
  w:(x,p)=>W_r09econ5(qa(x,qm(p.f,qsub(Q(p.H),x))),[['the move alone is given',qm(p.f,qsub(Q(p.H),x))],['the share is taken of the high, not of the gap',qa(x,qm(p.f,Q(p.H)))],['the stop is moved the wrong way',qsub(x,qm(p.f,qsub(Q(p.H),x)))],['the stop jumps to the high',Q(p.H)]]),
  ln:(x,p,r)=>qs(x)+' + '+qs(p.f)+' × ('+p.H+' − '+qs(x)+') = '+r});
sd('9·econ5.counts','9·econ5','rises, buyers, stops and counts of shares',()=>pick([pick([1,2,3,4,6]),pick([10,15,20,25]),pick([36,40,45]),pick([120,150,180,260])]));
//@st
const V_r09econ5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999*v.q||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* level: yesterday's close to today's first line above, 2P − L, with P the mean of high, low and close */
T('9·econ5.pivot','9·econ5','dollars','dollars','the level technique',
  (q,c)=>{ const v=q.v.p/q.v.q; const m=pk([[3,3],[4,1],[2,5],[5,2],[6,3],[1,4]].filter(([a,b])=>v>3*b)); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is yesterday’s close of a share whose high was '+p.a+' above it and low '+p.b+' below it; the pivot is the mean of high, low and close, and the first line above is twice the pivot less the low: find that line, in dollars',
  (p,x)=>qa(x,Q((2*p.a+p.b)/3)),
  (p,x)=>V_r09econ5(qa(x,Q((2*p.a+p.b)/3)),[[qa(x,Q(p.a-p.b,3)),'the pivot itself is given'],[qa(x,Q(p.a)),'yesterday’s high is given'],[qa(x,Q(2*p.a+p.b)),'the high is doubled and the low taken off, in place of the pivot'],[qa(x,Q(p.a-p.b+3*p.a+3*p.b,3)),'the second line, a whole range above the pivot, is given']]),{par:1});
/* lag: an average to a band a fixed percent above it */
T('9·econ5.band','9·econ5','dollars','dollars','the lag technique',
  q=>{ const k=pk([2,5,10,4].filter(k=>nice(qm(q.v,Q(100+k,100))))); return k?{k}:null; },
  p=>'that is a share’s easing average today, and a band is drawn '+p.k+'% above and below it: find the upper band, in dollars',
  (p,x)=>qm(x,Q(100+p.k,100)),
  (p,x)=>V_r09econ5(qm(x,Q(100+p.k,100)),[[qm(x,Q(100-p.k,100)),'the lower band is given'],[qa(x,Q(p.k)),'the percent is added as dollars'],[qm(x,Q(p.k,100)),'only the gap is given']]));
/* threshold: the year's lowest three-month jobless average to the line the rule flags at */
T('9·econ5.rule','9·econ5','percent','percent','the threshold technique',
  (q,c)=>{ const v=q.v.p/q.v.q; return v>=1&&v<=30?{}:null; },
  ()=>'that is the lowest average of three months in a row of a jobless rate over the year before; the rule flags a downturn when the latest three-month average is half a point or more above it: find the line it flags at, in percent',
  (p,x)=>qa(x,Q(1,2)),
  (p,x)=>V_r09econ5(qa(x,Q(1,2)),[[qa(x,Q(5)),'half a point is read as five points'],[qm(x,Q(3,2)),'half of the rate is added'],[qa(x,Q(-1,2)),'half a point is taken off']]),{par:1});
/* threshold: the jobless rate plus price rises, the discomfort sum */
T('9·econ5.discomfort','9·econ5','percent','percent','the threshold technique',
  (q,c)=>{ const v=q.v.p/q.v.q; if(!(v>=1&&v<=30)) return null; return {d:pk([2,3,4,6])}; },
  p=>'that is a country’s jobless rate this year, and its prices rose '+p.d+'% over the year; the discomfort sum adds price rises to the jobless rate: find the sum, in percent',
  (p,x)=>qa(x,Q(p.d)),
  (p,x)=>V_r09econ5(qa(x,Q(p.d)),[[qm(x,Q(p.d)),'the two are multiplied, not added'],[qa(x,Q(-p.d)),'the price rise is taken away'],[qa(x,Q(p.d,2)),'the two are averaged and half the rise added']]),{par:1});
//@src
S('9·econ5.s_close','9·econ5','dollars','a close',()=>{ const n=pk([20,30,40,50,51,60]), w=pk(WHO); return {v:Q(n),story:w+' notes a bakery chain’s closing share price at '+AT()+': '+n+' dollars.'}; });
S('9·econ5.s_jobless','9·econ5','percent','a jobless rate',()=>{ const n=pk([3,4,5,6,7]), w=pk(WHO); return {v:Q(n),story:w+' reads the year’s lowest three-month jobless average in a report at '+AT()+': '+n+'%.'}; });
