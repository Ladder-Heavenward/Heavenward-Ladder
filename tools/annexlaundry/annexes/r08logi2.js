/* 8·logi2 What Can You Read Off a Chart of Time? (logistics, rung 8: fractions as answers). Techniques: bar-chart, work-left,
   place-rule, meeting, day's-work, place-and-hour. Numbers only from the page: kitchen tasks A 2, B 3, C 2, D 2, G 4, E 2 days, finish 9,
   C one day of slack, G three; 90 jobs in 10 days, 70 left after 4, pace 5, 14 more days, 70 ÷ 6 → 12 a day needed; scrapers 2 km a
   day, layers 3 km a day, buffer 1 km, 12 km of road, start s ≥ 7/3; track 90 km, A at 60 km an hour, B at 40; trips stretched by a
   10-minute rest; towns 300 km apart, the rain front 900 km in 18 hours, 50 km an hour.
   Other rates, lengths and days in the links are made-up cases. All techniques linked. */
//@nl
const W3_r08logi2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(v==null) continue; const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r08logi2=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* bar-chart: slack is the latest end less the earliest start less the task's own length */
nl('8·logi2.slack',{cite:'the bar-chart technique',mk:()=>({d:pick([1,2,3,4]),L:pick([9,10,12,15,20])}),
  say:(p,x,nm)=>'a task can start at the earliest on day '+nm+', takes '+p.d+' '+(p.d===1?'day':'days')+', and must end by day '+p.L+' for the finish not to move; give its slack, in days',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n+p.d<p.L?Q(p.L-n-p.d):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08logi2(Q(p.L-n-p.d),[['the task’s own length is forgotten',p.L-n],['the earliest start is forgotten',p.L-p.d],['the earliest end is given, not the slack',n+p.d],['the length is added, not taken off',p.L-n+p.d]]); },
  ln:(x,p,r)=>p.L+' − ('+qs(x)+' + '+p.d+') = '+r});
/* work-left: the work left over the pace is the days still needed */
nl('8·logi2.days',{cite:'the work-left technique',mk:()=>({k:pick([4,5,6,8,9,12])}),
  say:(p,x,nm)=>'a team has '+nm+' jobs left and clears '+p.k+' a day; give how many more days it needs',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<=600?OK_r08logi2(Q(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08logi2(Q(n,p.k),[['the work left is multiplied by the pace',n*p.k],['the pace is divided by the work left',Q(p.k,n)],['the pace is taken off the work left',n-p.k]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
/* work-left: the pace needed is the work left over the days remaining, rounded up */
nl('8·logi2.need',{cite:'the work-left technique',mk:()=>({d:pick([3,4,5,6,7])}),
  say:(p,x,nm)=>'a team has '+nm+' jobs left and '+p.d+' working days to the end; give the whole jobs a day it must clear to finish on time',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.d&&n<=999?Q(Math.ceil(n/p.d)):null; },
  w:(x,p)=>{ const n=wh(x), r=Math.ceil(n/p.d); return W3_r08logi2(Q(r),[['the jobs over the days is rounded down',Math.floor(n/p.d)],['the jobs over the days is left as a share of a job',n%p.d?Q(n,p.d):null],['the days are taken off the jobs',n-p.d],['the jobs are spread over one more day',Math.ceil(n/(p.d+1))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.d+' rounded up = '+r});
/* place-rule: a faster follower's start, set so the gap is the buffer at the leader's last place */
nl('8·logi2.start',{cite:'the place-rule technique',mk:()=>pick([{a:2,b:3,u:1},{a:2,b:3,u:2},{a:3,b:4,u:1},{a:1,b:2,u:1},{a:2,b:5,u:1}]),
  say:(p,x,nm)=>'on a road '+nm+' km long a first crew works at '+p.a+' km a day from day 0, and a second crew follows at '+p.b+' km a day, at least '+p.u+' km behind; give the soonest day the second crew may start',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.u),x)||!qlt(x,Q(121))) return null; const s=qsub(qd(x,Q(p.a)),qd(qsub(x,Q(p.u)),Q(p.b))); return qpos(s)?OK_r08logi2(s):null; },
  w:(x,p)=>{ const s=qsub(qd(x,Q(p.a)),qd(qsub(x,Q(p.u)),Q(p.b))); return W3_r08logi2(s,[['the buffer is left out',qsub(qd(x,Q(p.a)),qd(x,Q(p.b)))],['the buffer is checked on the first day only',Q(p.u,p.a)],['the buffer is added to the road, not taken off',qsub(qd(x,Q(p.a)),qd(qa(x,Q(p.u)),Q(p.b)))],['the closing speed is taken as the follower’s whole rate',qd(x,Q(p.b))]]); },
  ln:(x,p,r)=>'first crew ends at '+qs(x)+' ÷ '+p.a+'; '+p.b+'(T − s) ≤ '+qs(x)+' − '+p.u+', so s ≥ '+qs(qd(x,Q(p.a)))+' − '+qs(qd(qsub(x,Q(p.u)),Q(p.b)))+' = '+r});
/* meeting: two trains leaving together toward each other meet where their place rules are equal */
nl('8·logi2.meet',{cite:'the meeting technique',mk:()=>pick([{a:60,b:40},{a:30,b:20},{a:50,b:25},{a:40,b:20},{a:45,b:30}]),
  say:(p,x,nm)=>'a single track is '+nm+' km long; one train leaves the west end at '+p.a+' km an hour as another leaves the east end at '+p.b+' km an hour; give how far from the west end they would meet, in km',
  f:(x,p)=>qpos(x)&&qlt(x,Q(301))?OK_r08logi2(qd(qm(x,Q(p.a)),Q(p.a+p.b))):null,
  w:(x,p)=>W3_r08logi2(qd(qm(x,Q(p.a)),Q(p.a+p.b)),[['they are taken to meet halfway',qd(x,Q(2))],['the slower train’s share is measured from the west end',qd(qm(x,Q(p.b)),Q(p.a+p.b))],['the speeds are taken one from the other, not added',qd(qm(x,Q(p.a)),Q(p.a-p.b))]]),
  ln:(x,p,r)=>p.a+'t = '+qs(x)+' − '+p.b+'t, t = '+qs(x)+' ÷ '+(p.a+p.b)+'; '+p.a+' · '+qs(qd(x,Q(p.a+p.b)))+' = '+r});
/* day's-work: buses on a route spaced evenly, the stretched trip over the spacing, rounded up */
nl('8·logi2.buses',{cite:'the day’s-work technique',mk:()=>({s:pick([10,15,20,30])}),
  say:(p,x,nm)=>'a bus route takes '+nm+' minutes out and back, each bus rests 10 minutes at the terminus, and buses leave every '+p.s+' minutes; give the buses the route needs',
  f:(x,p)=>{ const n=wh(x); return n&&n>=20&&n<=300?Q(Math.ceil((n+10)/p.s)):null; },
  w:(x,p)=>{ const n=wh(x), r=Math.ceil((n+10)/p.s); return W3_r08logi2(Q(r),[['the rest is left out',Math.ceil(n/p.s)],['the count is rounded down',Math.floor((n+10)/p.s)],['a spare bus is added',r+1],['the trip one way only is counted',Math.ceil((n/2+10)/p.s)]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 10) ÷ '+p.s+' rounded up = '+r});
sd('8·logi2.counts','8·logi2','jobs, days, kilometres and minutes',()=>pick([pick([70,90,84,72]),pick([2,3,5,7]),pick([12,90,60,40])]));
//@st
const V3_r08logi2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* place-and-hour: kilometres downwind to hours before a band of rain arrives */
T('8·logi2.rain','8·logi2','kilometres','hours','the place-and-hour technique',
  q=>{ if(qf(q.v)>3000) return null; const s=pk([50,25,40,30].filter(s=>nice(qd(q.v,Q(s))))); return s?{s}:null; },
  p=>'that is how far a town lies east of a town where rain has just begun, on a weather grid whose streak leans east at '+p.s+' km an hour: find the hours before the rain reaches it',
  (p,x)=>qd(x,Q(p.s)),
  (p,x)=>V3_r08logi2(qd(x,Q(p.s)),[[qm(x,Q(p.s)),'the distance is multiplied by the speed'],[qd(Q(p.s),x),'the speed is divided by the distance'],[qm(qd(x,Q(p.s)),Q(60)),'the time is worked in minutes, not hours']]));
/* place-rule: kilometres of road to the days a crew takes at its rate */
T('8·logi2.crew','8·logi2','kilometres','days','the place-rule technique',
  q=>{ if(qf(q.v)>200) return null; const k=pk([2,3,4].filter(k=>nice(qd(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the length of road a crew resurfaces, its place rule moving it on '+p.k+' km a day: find the days it takes',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V3_r08logi2(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'the length is multiplied by the rate'],[qsub_r08logi2(x,Q(p.k)),'the rate is taken off the length'],[qd(x,Q(p.k+1)),'the closing speed of the crew behind is used']]));
const qsub_r08logi2=(a,b)=>qa(a,qn(b));
/* meeting: kilometres of single track to minutes a train takes */
T('8·logi2.train','8·logi2','kilometres','minutes','the meeting technique',
  (q,c)=>{ if(qf(q.v)>300) return null; const v=pk([40,30,45,50].filter(v=>nice(qd(qm(q.v,Q(60)),Q(v))))); return v?{v}:null; },
  p=>'that is the length of single track a train must run before the passing loop, at '+p.v+' km an hour: find the minutes it takes to reach the loop',
  (p,x)=>qd(qm(x,Q(60)),Q(p.v)),
  (p,x)=>V3_r08logi2(qd(qm(x,Q(60)),Q(p.v)),[[qd(x,Q(p.v)),'the hours are given as minutes'],[qd(qm(x,Q(p.v)),Q(60)),'the speed is put on top'],[x,'a km is taken as a minute, as at 60 km an hour']]));
//@src
S('8·logi2.s_road','8·logi2','kilometres','a road to resurface',()=>{ const n=pk([6,12,18,24,30]), w=pk(WHO); return {v:Q(n),story:w+' measures a stretch of road to be resurfaced at '+AT()+': '+n+' kilometres.'}; });
S('8·logi2.s_town','8·logi2','kilometres','towns along a weather line',()=>{ const n=pk([300,600,900,1200]), w=pk(WHO); return {v:Q(n),story:w+' reads the distance between two towns on a weather grid at '+AT()+': '+n.toLocaleString('en-US')+' kilometres.'}; });
