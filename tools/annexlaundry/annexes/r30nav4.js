/* 30·nav4 How Should a Map Shade Its Numbers? (charts and maps, rung 30). Techniques: divide-first, step-or-share, alike-inside,
   head-and-tail, resized-map, effort-allowed change, rain-and-warmth. Numbers only from the page: 8,000 people on 40 km², 30 km² of it
   water and forest, so 800 a km² on the 10 km² of houses; twelve rates from 2 to 40 in four classes, steps of (40 − 2) ÷ 4, three a class;
   fit share one less the inside misses over the whole list's; head-and-tail splits while the head is a small share (four of 18);
   a resized map gives each area in proportion to its people (20,000 to 2,000: ten times); all kinds' second share about 0.8 of the
   first; the matched scales put 10 °C at the height of 20 mm of rain. Other areas, lists and slopes are made-up cases.
   No link: the least-miss table itself works over a whole sorted list, not one number in hand; the climate is read from shapes. */
//@nl
const W3_r30nav4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* step-or-share: the width of each equal step, from the greatest value, the least and the number of classes */
nl('30·nav4.step',{cite:'the step-or-share technique',mk:()=>({a:pick([1,2,3,4,5]),c:pick([3,4,5,6])}),
  say:(p,x,nm)=>'the rates of a set of districts run from a least of '+p.a+' up to a greatest of '+nm+', to be cut into '+p.c+' equal-step classes; give the width of each step',
  f:(x,p)=>x&&x.p>0&&x.p>p.a*x.q?qd(qa(x,Q(-p.a)),Q(p.c)):null,
  w:(x,p)=>{ const r=qd(qa(x,Q(-p.a)),Q(p.c)); return W3_r30nav4(r,[['the least value is left out, so the steps start from 0',qd(x,Q(p.c))],['the limits are counted, one fewer step than classes',qd(qa(x,Q(-p.a)),Q(p.c-1))],['the range is multiplied by the classes, not divided',qm(qa(x,Q(-p.a)),Q(p.c))],['the least and greatest are added, not taken apart',qd(qa(x,Q(p.a)),Q(p.c))]]); },
  ln:(x,p,r)=>'step = ('+qs(x)+' − '+p.a+') ÷ '+p.c+' = '+r});
/* step-or-share: equal-share classes put the same count of areas in each */
nl('30·nav4.share',{cite:'the step-or-share technique',mk:()=>({c:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a map of '+nm+' areas is shaded in '+p.c+' equal-share classes; give how many areas go in each class',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.c&&n%p.c===0?Q(n/p.c):null; },
  w:(x,p)=>W3_r30nav4(Q(x.p/p.c),[['the classes are counted, not the areas in each',Q(p.c)],['one class too many is cut',Q(x.p,p.c+1)],['the classes are taken off the areas, not divided into them',Q(x.p-p.c)],['the areas are halved',Q(x.p,2)]]),
  ln:(x,p,r)=>'areas a class = '+qs(x)+' ÷ '+p.c+' = '+r});
/* alike-inside: the fit share is one less the squared misses inside the classes over those of the whole list */
nl('30·nav4.fit',{cite:'the alike-inside technique',mk:()=>({t:pick([60,120,240,360,600])}),
  say:(p,x,nm)=>'a list of rates has squared misses of '+p.t+' about its own average, and cut into classes its squared misses inside the classes total '+nm+'; give the fit share of the classes',
  f:(x,p)=>x&&x.p>0&&x.p<p.t*x.q?qa(Q(1),qn(qd(x,Q(p.t)))):null,
  w:(x,p)=>{ const r=qa(Q(1),qn(qd(x,Q(p.t)))); return W3_r30nav4(r,[['the share left inside the classes is given, not taken from one',qd(x,Q(p.t))],['the misses are taken off the whole list’s but not divided by them',qa(Q(p.t),qn(x))],['the whole list’s misses are divided by those inside',qd(Q(p.t),x)],['one is added, not taken from',qa(Q(1),qd(x,Q(p.t)))]]); },
  ln:(x,p,r)=>'fit share = 1 − '+qs(x)+' ÷ '+p.t+' = '+r});
/* head-and-tail: the head's share of the list, to judge whether to split again */
nl('30·nav4.head',{cite:'the head-and-tail technique',mk:()=>({h:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a list of '+nm+' sizes has '+p.h+' '+(p.h===1?'value':'values')+' above its average, the head; give the head’s share of the list',
  f:(x,p)=>{ const n=wh(x); return n&&n>2*p.h?Q(p.h,n):null; },
  w:(x,p)=>W3_r30nav4(Q(p.h,x.p),[['the tail’s share is given',Q(x.p-p.h,x.p)],['the head is set against the tail, not the whole list',Q(p.h,x.p-p.h)],['the head is set against half the list',Q(2*p.h,x.p)],['the list is set over the head',Q(x.p,p.h)]]),
  ln:(x,p,r)=>'head share = '+p.h+' ÷ '+qs(x)+' = '+r});
/* resized-map: areas in proportion to people, so one district's area over another's is their people's ratio */
nl('30·nav4.resize',{cite:'the resized-map technique',mk:()=>({b:pick([2,3,4,5,6,10])}),
  say:(p,x,nm)=>'on a map redrawn so that area means people, one district holds '+nm+' thousand people and its neighbour '+p.b+' thousand; give the first district’s area over its neighbour’s',
  f:(x,p)=>x&&x.p>0?qd(x,Q(p.b)):null,
  w:(x,p)=>W3_r30nav4(qd(x,Q(p.b)),[['the ratio is turned upside down',qd(Q(p.b),x)],['the people are taken apart, not divided',qa(x,Q(-p.b))],['the ratio is squared, as if the sides were drawn in proportion',qm(qd(x,Q(p.b)),qd(x,Q(p.b)))],['both districts are added below',qd(x,qa(x,Q(p.b)))]]),
  ln:(x,p,r)=>'area ratio = people ratio = '+qs(x)+' ÷ '+p.b+' = '+r});
/* effort-allowed change: the share a kind is expected to hold at the second survey, on the line through all kinds */
nl('30·nav4.expect',{cite:'the effort-allowed change technique',mk:()=>({s:pick([Q(4,5),Q(3,4),Q(1,2),Q(9,10),Q(2,3)])}),
  say:(p,x,nm)=>'over every kind of plant in a resurvey with less searching, the second share of squares with a dot is about '+qs(p.s)+' of the first; one kind had dots in '+nm+' per cent of the squares the first time: give the per cent the line expects of it the second time',
  f:(x,p)=>x&&x.p>0&&x.p<=100*x.q?qm(x,p.s):null,
  w:(x,p)=>W3_r30nav4(qm(x,p.s),[['the raw first share is kept, as if effort had not changed',x],['the share is divided by the slope, not multiplied',qd(x,p.s)],['the fall is given, not what is left',qm(x,qa(Q(1),qn(p.s)))],['the slope is added to the share',qa(x,p.s)]]),
  ln:(x,p,r)=>'expected = '+qs(p.s)+' × '+qs(x)+' = '+r});
sd('30·nav4.counts','30·nav4','areas, sizes, rates and shares',()=>pick([pick([12,18,20,24,30,36]),pick([9,14,22,40,60]),pick([20,30,40,50,60,80])]));
//@st
const EQ_r30nav4=(a,b)=>a.p*b.q===b.p*a.q;
const OK_r30nav4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V3_r30nav4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30nav4(v)||EQ_r30nav4(v,r)||o.some(z=>EQ_r30nav4(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* divide-first: people of a district to people a square kilometre on the land that can hold them */
const W_r30nav4_land=(p,x)=>V3_r30nav4(qd(x,Q(p.h)),[[qd(x,Q(p.a)),'the whole district’s area is used, water and forest too'],[qd(x,Q(p.a-p.h)),'the empty land is used, not the houses'],[qm(x,Q(p.h)),'the people are multiplied by the area, not divided'],[qd(x,Q(p.a+p.h)),'the houses are counted twice']]);
T('30·nav4.land','30·nav4','people','people a square kilometre','the divide-first technique',
  q=>{ const c=pk([[40,10],[20,5],[30,6],[50,10],[12,4],[60,12],[25,5],[16,8]].filter(([a,h])=>{ const r=qd(q.v,Q(h)); return nice(r)&&OK_r30nav4(r)&&W_r30nav4_land({a,h},q.v).length===3; })); return c?{a:c[0],h:c[1]}:null; },
  p=>'those are the people of a district of '+p.a+' km², and a land-use map shows that only '+p.h+' km² of it is houses, the rest water and forest where nobody lives; a land-placed map divides by the houses only: find how crowded it is there, in people a square kilometre',
  (p,x)=>qd(x,Q(p.h)),W_r30nav4_land);
/* rain-and-warmth: a month's warmth to the rain at the same height on scales matched 10 °C to 20 mm */
const W_r30nav4_match=(p,x)=>V3_r30nav4(qm(x,Q(2)),[[qd(x,Q(2)),'the scales are matched the wrong way round'],[qa(x,Q(20)),'20 mm is added, not the scale ratio used'],[qm(x,Q(10)),'each degree is taken as ten millimetres'],[qa(x,Q(10)),'10 is added']]);
T('30·nav4.match','30·nav4','degrees','millimetres','the rain-and-warmth technique',
  q=>q.v.p>0&&qf(q.v)<=40&&nice(qm(q.v,Q(2)))&&OK_r30nav4(qm(q.v,Q(2)))&&W_r30nav4_match({},q.v).length===3?{}:null,
  ()=>'that is a month’s average warmth in degrees Celsius, drawn as a point on a rain-and-warmth chart whose two scales are matched so that 10 °C sits at the height of 20 mm of rain: find the rain, in millimetres, that a bar would need to reach the same height',
  (p,x)=>qm(x,Q(2)),W_r30nav4_match);
//@src
S('30·nav4.s_people','30·nav4','people','a district’s people',()=>{ const n=pk([2000,4000,6000,8000,12000,20000]), w=pk(WHO); return {v:Q(n),story:w+' reads a county’s census sheet at '+AT()+': one district holds '+n.toLocaleString('en-US')+' people.'}; });
S('30·nav4.s_warm','30·nav4','degrees','a month’s average warmth',()=>{ const n=pk([5,8,12,15,18,22,25,28]), w=pk(WHO); return {v:Q(n),story:w+' reads a town’s long-run averages at '+AT()+': its warmest month averages '+n+' degrees.'}; });
