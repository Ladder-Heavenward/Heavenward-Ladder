/* 22·stat4 How Do You Watch a Process for Trouble? (quality control, rung 22). Techniques: time-plot, where-and-when, step-range,
   share-chart, drift, chasing, room, spread-count, check-routine, band. Numbers only from the page: limits at the mean ± 3 spreads;
   a count of n items faulty with share p has variance np(1 − p); a running sum S ← max(0, S + z − ½); an easing average's settled
   spread² a/(2 − a) (a = 0.2 gives 1/9); moving by minus each miss doubles the spread²; room ratio = width over 6 spreads (0.12 over
   0.06), near-side room = distance to the nearer line over 3 spreads (0.04 over 0.03); spread count = bell spreads + 1.5 (2.75 to 4.25);
   errors 24 and 4 judged by the difference over √(sum); 40 signals, chance spread √(n · ½ · ½); poor quality = failures inside +
   failures outside. Other means, spreads, shares and costs are cases.
   No link: the time-plot technique's chance 2/C(16, 8) and the where-and-when layout are not a step on an amount; the step range's
   1.128 never gives a fraction a learner can use; right first time e^(−λ) is not a fraction. */
//@nl
const W3_r22stat4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const rt_r22stat4=n=>{ if(!(n>0)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* share-chart: the variance of a day's count of faulty items, np(1 − p) */
nl('22·stat4.var',{cite:'the share-chart technique',mk:()=>({p:pick([Q(1,10),Q(1,5),Q(1,4),Q(1,2),Q(1,20)])}),
  say:(p,x,nm)=>'a day’s '+nm+' items are each faulty or not, apart from one another, with mean share faulty '+qs(p.p)+'; give the variance of the day’s count of faulty items, which sets the share chart’s limits',
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&n<=1000?qm(x,qm(p.p,qsub(Q(1),p.p))):null; },
  w:(x,p)=>W3_r22stat4(qm(x,qm(p.p,qsub(Q(1),p.p))),[['the share is not multiplied by one less the share, giving the mean count',qm(x,p.p)],['the count of items is left out',qm(p.p,qsub(Q(1),p.p))],['the share is squared',qm(x,qm(p.p,p.p))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.p)+' × '+qs(qsub(Q(1),p.p))+' = '+r});
/* drift: a running sum S ← max(0, S + z − ½), readings in spreads */
nl('22·stat4.cusum',{cite:'the drift technique',mk:()=>({z:pick([Q(7,5),Q(3,5),Q(11,10),Q(13,10),Q(9,10),Q(1),Q(2)])}),
  say:(p,x,nm)=>'a running sum of a filler’s misses, each in spreads from the target, stands at '+nm+'; the next reading is '+qs(p.z)+' spreads above target and the allowance is half a spread: give the new sum',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qsub(qa(x,p.z),Q(1,2)); return qpos(r)?r:null; },
  w:(x,p)=>W3_r22stat4(qsub(qa(x,p.z),Q(1,2)),[['the allowance is not taken off',qa(x,p.z)],['a whole spread is taken off as the allowance',qsub(qa(x,p.z),Q(1))],['the sum is not carried: only this reading less the allowance',qsub(p.z,Q(1,2))]]),
  ln:(x,p,r)=>'max(0, '+qs(x)+' + '+qs(p.z)+' − 1/2) = '+r});
/* drift: an easing average with share a has settled spread² a/(2 − a), in spreads of one reading */
nl('22·stat4.ease',{cite:'the drift technique',mk:()=>({}),
  say:(p,x,nm)=>'an easing average gives the newest reading a share '+nm+', and each older one a further factor of one less that share; give the square of its settled spread, in units of one reading’s spread squared',
  f:x=>qpos(x)&&qlt(x,Q(1))?qd(x,qsub(Q(2),x)):null,
  w:x=>W3_r22stat4(qd(x,qsub(Q(2),x)),[['only the newest reading’s share is counted',qm(x,x)],['the factors are not squared before they are summed',x],['the 2 − a is taken as 2',qd(x,Q(2))]]),
  ln:(x,p,r)=>'a ÷ (2 − a) = '+qs(x)+' ÷ '+qs(qsub(Q(2),x))+' = '+r});
/* chasing: moving by minus each miss adds two unrelated spreads, so the spread² doubles */
nl('22·stat4.chase',{cite:'the chasing technique',mk:()=>({}),
  say:(p,x,nm)=>'a steady process’s misses have spread '+nm+'; after every drop the setting is moved by minus the last miss, which adds that drop’s luck, reversed, to the next: give the square of the new spread',
  f:x=>qpos(x)?qm(Q(2),qm(x,x)):null,
  w:x=>W3_r22stat4(qm(Q(2),qm(x,x)),[['the spread is taken as unchanged by the moves',qm(x,x)],['the two spreads are added, not their squares',qm(Q(4),qm(x,x))],['the spread is doubled and not squared',qm(Q(2),x)]]),
  ln:(x,p,r)=>'σ² + σ² = 2 × '+qs(x)+'² = '+r});
/* room: the tolerance width over six spreads */
nl('22·stat4.room',{cite:'the room technique',mk:()=>({W:pick([6,8,12,18,24])}),
  say:(p,x,nm)=>'a part’s tolerance is '+p.W+' hundredths of a millimetre wide, and a steady process making it has spread '+nm+' hundredths of a millimetre; give the room ratio',
  f:(x,p)=>qpos(x)?qd(Q(p.W),qm(Q(6),x)):null,
  w:(x,p)=>W3_r22stat4(qd(Q(p.W),qm(Q(6),x)),[['the width is taken over three spreads',qd(Q(p.W),qm(Q(3),x))],['the width is taken over one spread',qd(Q(p.W),x)],['six spreads are put over the width',qd(qm(Q(6),x),Q(p.W))]]),
  ln:(x,p,r)=>p.W+' ÷ (6 × '+qs(x)+') = '+r});
/* room: the near-side room, the distance from the mean to the nearer line over three spreads */
nl('22·stat4.near',{cite:'the room technique',mk:()=>({d:pick([2,3,4,6,9])}),
  say:(p,x,nm)=>'a steady process has spread '+nm+' hundredths of a millimetre, and its mean sits '+p.d+' hundredths from the nearer tolerance line; give the near-side room',
  f:(x,p)=>qpos(x)?qd(Q(p.d),qm(Q(3),x)):null,
  w:(x,p)=>W3_r22stat4(qd(Q(p.d),qm(Q(3),x)),[['the distance is taken over one spread, the count of spreads to the line',qd(Q(p.d),x)],['the distance is taken over six spreads, as for the room ratio',qd(Q(p.d),qm(Q(6),x))],['the ratio is turned over',qd(qm(Q(3),x),Q(p.d))]]),
  ln:(x,p,r)=>p.d+' ÷ (3 × '+qs(x)+') = '+r});
/* spread-count: the spreads on the bell beyond which a flaw share lies, plus a spread and a half by custom */
nl('22·stat4.count',{cite:'the spread-count technique',mk:()=>({}),
  say:(p,x,nm)=>'the bell table puts a line’s flaw share beyond '+nm+' spreads from the mean; give that flaw rate’s spread count',
  f:x=>qpos(x)&&qlt(x,Q(7))?qa(x,Q(3,2)):null,
  w:x=>W3_r22stat4(qa(x,Q(3,2)),[['the spread and a half is left off',x],['the spread and a half is taken off, not added',qsub(x,Q(3,2))],['three spreads are added, a spread and a half for each side',qa(x,Q(3))]]),
  ln:(x,p,r)=>qs(x)+' + 1.5 = '+r});
/* check-routine: errors a before and b after, rare counts: the drop in spreads is (a − b)/√(a + b) */
nl('22·stat4.check',{cite:'the check-routine technique',mk:()=>({b:pick([4,1])}),
  say:(p,x,nm)=>'a check routine is measured on like work: '+nm+' errors in the week before it and '+p.b+' in the week after, each a rare count; give how many spreads of luck the drop is',
  f:(x,p)=>{ const a=wh(x), s=rt_r22stat4(a+p.b); return a&&a>p.b&&a<=200&&s?Q(a-p.b,s):null; },
  w:(x,p)=>{ const a=wh(x), s=rt_r22stat4(a+p.b); return W3_r22stat4(Q(a-p.b,s),[['the root is not taken: the difference over the sum',Q(a-p.b,a+p.b)],['the difference itself is read as spreads',a-p.b],['the sum is put over its root, the difference forgotten',Q(a+p.b,s)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.b+') ÷ √('+qs(x)+' + '+p.b+') = '+(wh(x)-p.b)+' ÷ '+rt_r22stat4(wh(x)+p.b)+' = '+r});
/* band: n signals, each a gain by chance with chance ½: the chance count's spread √(n · ½ · ½) */
nl('22·stat4.band',{cite:'the band technique',mk:()=>({}),
  say:(p,x,nm)=>'a signal rule on a share price gave '+nm+' signals, and trades on days drawn at random would gain with chance one half each; give the spread of the count of gains by chance',
  f:x=>{ const n=wh(x), s=rt_r22stat4(n); return s&&n>=4?Q(s,2):null; },
  w:x=>{ const n=wh(x), s=rt_r22stat4(n); return W3_r22stat4(Q(s,2),[['the variance is given, not its root',Q(n,4)],['the ½ · ½ is left out',s],['the mean, half the signals, is given',Q(n,2)]]); },
  ln:(x,p,r)=>'√('+qs(x)+' × 1/2 × 1/2) = '+r});
sd('22·stat4.values','22·stat4','counts, spreads, shares and sums',()=>pick([pick([100,200,40,50,20,60]),pick([5,12,21,32,45,8,15,24,35,48]),pick([36,64,100,16,49]),pick([Q(1,5),Q(1,4),Q(1,2),Q(1,3)]),pick([1,2,3,Q(11,4),Q(5,2),Q(1,2)])]));
//@st
const F4_r22stat4=v=>{ if(!v||!(v.p>0)) return false; for(let E=-9;E<=9;E+=3){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n%d) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const V3_r22stat4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r22stat4=(a,b)=>qa(a,qn(b));
/* step-range: the short-term spread of a filler's weights to the upper limit, mean + 3 spreads */
T('22·stat4.limit','22·stat4','grams','grams','the step-range technique',
  (q,c)=>{ const M=pk([250,400,500,750].filter(M=>20*qf(q.v)<=M&&F4_r22stat4(qa(Q(M),qm(Q(3),q.v))))); return M?{M}:null; },
  p=>'that is the short-term spread of a filler’s weights, found from the steps between neighbouring readings; the readings’ mean is '+p.M+' g, and a reading beyond three spreads calls for a cause: find the upper limit, in grams',
  (p,x)=>qa(Q(p.M),qm(Q(3),x)),
  (p,x)=>V3_r22stat4(qa(Q(p.M),qm(Q(3),x)),[[qa(Q(p.M),x),'one spread is added, not three'],[qa(Q(p.M),qm(Q(2),x)),'two spreads are added, as for a price band'],[sub_r22stat4(Q(p.M),qm(Q(3),x)),'the lower limit is given']]),{par:1});
/* spread-count: dollars of failures caught inside to the cost of poor quality, failures inside plus outside */
T('22·stat4.cost','22·stat4','dollars','dollars','the spread-count technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p>40000) return null; const C=pk([[2000,3000,1500],[5000,4000,2500],[1200,6000,2000],[8000,3000,1000],[3500,2000,2000]]); return {E:C[0],P:C[1],K:C[2]}; },
  p=>'that is what a year’s flaws caught inside the works cost to remake or throw out; flaws that reached buyers and came back cost '+p.E.toLocaleString('en-US')+' dollars, preventing flaws cost '+p.P.toLocaleString('en-US')+' dollars and checking for them '+p.K.toLocaleString('en-US')+' dollars: find the cost of poor quality, in dollars',
  (p,x)=>qa(x,Q(p.E)),
  (p,x)=>V3_r22stat4(qa(x,Q(p.E)),[[qa(x,Q(p.E+p.P+p.K)),'all four heaps are added, what quality costs in all'],[qa(x,Q(p.P+p.K)),'prevention and checking are counted, and the failures outside left out'],[x,'only the failures inside are counted']]),{par:1});
//@src
S('22·stat4.s_spread','22·stat4','grams','a filler’s short-term spread',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' works out a filling line’s short-term spread from neighbouring readings at '+AT()+': '+n+' grams.'}; });
S('22·stat4.s_scrap','22·stat4','dollars','a year of remade work',()=>{ const n=pk([1200,2500,4000,6000,8000]), w=pk(WHO); return {v:Q(n),story:w+' adds up what flaws caught inside the works cost in a year at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
