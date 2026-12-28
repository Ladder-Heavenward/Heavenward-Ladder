/* 9·nav6 Why Is the Air Warmer on the Far Side of a Mountain? (navigation, rung 9). Techniques: two-rates, cloud-base, steadiness,
   far-side, dry-equal, fall-wind, split.
   Numbers only from the page: the clear rate 10 °C a kilometre, the cloudy rate 6, the dew point falling 2 a kilometre, 125 m a degree
   of gap; measured air cooling 7 a kilometre; 2 km in cloud times 4 gives 8 °C; a gap through the hills, speed up by wide over narrow;
   the split ratio over one plus the ratio. Other heights, gaps, rates, speeds and ratios are made-up cases. No new units.
   No link: dry-equal (the factor 1 + 0.61q gives denominators in the hundreds and thousands); the fall-wind speed itself (a square root
   of a non-square, and 9.8 times a deficit over a temperature in kelvin runs past the quiz's denominators; the gap step is linked). */
//@nl
const W_r09nav6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* steadiness: a parcel cooler than the measured air at its cloud base meets it where the gap closes, the gap over the difference of rates */
nl('9·nav6.meet',{cite:'the steadiness technique',mk:()=>({M:pick([7,8,9,10])}),
  say:(p,x,nm)=>'at its cloud base a lifted parcel of air is '+nm+' degrees cooler than the measured air; above it the parcel cools 6 degrees a kilometre in cloud and the measured air '+p.M+'; give how many kilometres above the cloud base the parcel becomes the warmer and rises on its own',
  f:(x,p)=>qpos(x)&&qlt(x,Q(30))?qd(x,Q(p.M-6)):null,
  w:(x,p)=>W_r09nav6(qd(x,Q(p.M-6)),[['the gap is divided by the measured air’s rate alone',qd(x,Q(p.M))],['the gap is divided by the sum of the rates',qd(x,Q(p.M+6))],['the gap is multiplied by the difference of the rates',qm(x,Q(p.M-6))],['the parcel is taken to cool at the clear rate',p.M<10?null:qd(x,Q(4))],['the gap is divided by the parcel’s cloudy rate',qd(x,Q(6))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.M+' − 6) = '+r});
/* split: the split ratio to the share of the ground's warmth that warms the air, the ratio over one plus the ratio */
nl('9·nav6.split',{cite:'the split technique',mk:()=>({}),
  say:(p,x,nm)=>'over a field the split ratio, warmth given to the air over warmth spent evaporating, is '+nm+'; give the share of the warmth the ground passes up that warms the air',
  f:x=>qpos(x)&&x.p+x.q<=12?qd(x,qa(Q(1),x)):null,
  w:x=>W_r09nav6(qd(x,qa(Q(1),x)),[['the ratio is taken as the share',x],['the share spent evaporating is given',qd(Q(1),qa(Q(1),x))],['the ratio is put over one less the ratio',qlt(x,Q(1))?qd(x,qsub(Q(1),x)):null],['the ratio is put over two',qd(x,Q(2))],['the ratio is added to one',qa(Q(1),x)],['the ratio is put over one plus twice the ratio',qd(x,qa(Q(1),qm(x,Q(2))))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 + '+qs(x)+') = '+r});
sd('9·nav6.counts','9·nav6','degrees of gap and split ratios',()=>pick([pick([3,2,4,5,6,1]),pick([Q(1,4),Q(1,3),Q(1,2),Q(2),Q(3),Q(1,5)])]));
//@st
const F_r09nav6=a=>a.p/a.q;
const V_r09nav6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09nav6(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* two-rates: kilometres risen or sunk to degrees of cooling or warming, 10 a kilometre clear, 6 in cloud */
const TR_r09nav6=[['rises through clear air','cooling',10,6,'the cloudy rate is used in clear air'],['rises in cloud','cooling',6,10,'the clear rate is used in cloud'],['sinks with no cloud in it','warming',10,6,'sinking air is taken to warm at the cloudy rate']];
T('9·nav6.cool','9·nav6','kilometres','degrees','the two-rates technique',
  q=>{ if(!(F_r09nav6(q.v)>0)||F_r09nav6(q.v)>12) return null; return {i:pk([0,1,2])}; },
  p=>{ const t=TR_r09nav6[p.i]; return 'that is how far a parcel of air '+t[0]+'; rising clear air cools about 10 degrees a kilometre, rising air in cloud about 6, and sinking air without cloud warms at the clear rate: find the '+t[1]+', in degrees'; },
  (p,x)=>qm(x,Q(TR_r09nav6[p.i][2])),
  (p,x)=>{ const t=TR_r09nav6[p.i]; return V_r09nav6(qm(x,Q(t[2])),[[qm(x,Q(t[3])),t[4]],[qm(x,Q(2)),'the dew point’s fall of 2 a kilometre is used'],[qd(x,Q(t[2])),'the height is divided by the rate'],[qm(x,Q(4)),'the difference of the two rates is used']]); });
/* cloud-base: the dew-point gap to the height of the cloud base, 125 m a degree */
T('9·nav6.base','9·nav6','degrees','metres','the cloud-base technique',
  q=>F_r09nav6(q.v)>0&&F_r09nav6(q.v)<=40?{}:null,
  ()=>'that is the gap between the air’s temperature and its dew point at the ground; rising clear air cools 10 degrees a kilometre and its dew point falls 2, so the gap closes 8 degrees a kilometre: find the height of the cloud base, in metres',
  (p,x)=>qm(x,Q(125)),
  (p,x)=>V_r09nav6(qm(x,Q(125)),[[qm(x,Q(1000)),'each degree of gap is taken as a kilometre'],[qm(x,Q(100)),'the air’s 10 a kilometre is used, not 10 less 2'],[qm(x,Q(250,3)),'the dew point’s fall is added to the air’s cooling'],[qm(x,Q(500)),'the dew point is taken to fall at the same 2 as the gap closes']]));
/* far-side: kilometres climbed in cloud to the far side's gain, the difference of the two rates */
T('9·nav6.far','9·nav6','kilometres','degrees','the far-side technique',
  q=>F_r09nav6(q.v)>0&&F_r09nav6(q.v)<=8?{}:null,
  ()=>'that is the height air climbs in cloud on its way over a ridge, after rising clear to its cloud base, before it sinks the whole height clear down the far side; it cools 6 degrees a kilometre in cloud and 10 a kilometre clear: find the far-side gain, the degrees warmer it arrives than it left',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>V_r09nav6(qm(x,Q(4)),[[qm(x,Q(10)),'the clear rate alone is used'],[qm(x,Q(6)),'the cloudy rate alone is used'],[qm(x,Q(16)),'the two rates are added'],[qd(x,Q(4)),'the height is divided by the difference of the rates']]));
/* fall-wind: cold air's speed to its speed through a gap, wide over narrow */
T('9·nav6.gap','9·nav6','metres a second','metres a second','the fall-wind technique',
  q=>{ if(!(F_r09nav6(q.v)>0)||F_r09nav6(q.v)>60) return null; const k=pk([Q(2),Q(3,2),Q(3),Q(4,3),Q(5,2)].filter(k=>nice(qm(q.v,k)))); return k?{k}:null; },
  p=>'that is the speed of cold air pouring down a slope, and it is funnelled through a gap in the hills '+qs(p.k)+' times narrower than the slope, its depth the same, so the same air must pass each second through less width: find its speed in the gap, in metres a second',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r09nav6(qm(x,p.k),[[qd(x,p.k),'the speed is divided by the ratio, as if the gap slowed it'],[qm(x,qm(p.k,p.k)),'the ratio is squared'],[x,'the speed is taken as unchanged'],[qa(x,p.k),'the ratio is added to the speed']]));
//@src
S('9·nav6.s_dew','9·nav6','degrees','a dew-point gap',()=>{ const T0=pk([20,24,28,30,18,26]), g=pk([2,4,6,8,10]), w=pk(WHO); return {v:Q(g),story:w+' reads the air at '+AT()+': '+T0+' °C with a dew point of '+(T0-g)+' °C, a gap of '+g+' degrees.'}; });
S('9·nav6.s_ridge','9·nav6','kilometres','air over a ridge',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' watches the wind lift air over a ridge from '+AT()+': it climbs '+n+' km.'}; });
