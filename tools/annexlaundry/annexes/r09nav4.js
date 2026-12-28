/* 9·nav4 How Are Flights Planned With Simple Sums? (navigation, rung 9). Techniques: flow, equal-time, last-turn, carry-across,
   direction-rule, safe-height, four-distance.
   Numbers only from the page: 9 tonnes a trip, 3-hour round trips, 18 working hours, 600 tonnes a day, 54 tonnes an aircraft a day,
   12 aircraft; 600 km, 250 and 350 km/h, 3 hours of fuel; odd thousands for 0 to 179, even for 180 to 359; a 2340 ft mast, a 1000 ft
   margin rounded up to the next hundred, 30 ft high for each unit of pressure below standard, 20 units; a runway of 2500 m, 100 m of
   stopping ground, 300 m of clear stretch, 200 m moved threshold. Other speeds, loads, fleets, heights and lengths are made-up cases.
   No new units. No link: carry-across, since carried fuel survives as 0.97 to the power of the hours, whose fractions run far past
   the denominators the quiz shows. */
//@nl
const W_r09nav4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* flow: tonnes a day needed over one aircraft's tonnes a day (trips a day times load), rounded up */
nl('9·nav4.fleet',{cite:'the flow technique',mk:()=>{ const c=pick([[6,9],[4,12],[3,20],[8,6],[5,10],[6,10]]); return {t:c[0],L:c[1]}; },
  say:(p,x,nm)=>'an island needs '+nm+' tonnes a day by air, and each aircraft makes '+p.t+' round trips a day carrying '+p.L+' tonnes a trip; give how many aircraft the fleet needs, rounded the safe way',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<=999&&n>p.t*p.L?Q(Math.ceil(n/(p.t*p.L))):null; },
  w:(x,p)=>{ const n=wh(x), K=p.t*p.L, r=Math.ceil(n/K); return W_r09nav4(Q(r),[['the count is rounded down, so the fleet falls short',Q(Math.floor(n/K))],['one trip’s load is used, not a day’s',Q(Math.ceil(n/p.L))],['the trips a day are counted as the aircraft',Q(Math.ceil(n/p.t))],['a spare aircraft is added for nothing',Q(r+1)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.t+' × '+p.L+') = '+qs(Q(wh(x),p.t*p.L))+', rounded up = '+r});
/* direction-rule: a direction of flight to the lowest allowed cruising height at or above the one wanted, in thousands of feet */
nl('9·nav4.level',{cite:'the direction-rule technique',mk:()=>({W:pick([3,4,5,6,7,8])}),
  say:(p,x,nm)=>'an aircraft flies a direction of '+nm+' degrees from north and wants about '+p.W+' thousand feet; by the direction rule, odd thousands for 0 to 179 and even for 180 to 359, give the lowest cruising height it may take at or above that, in thousands of feet',
  f:(x,p)=>{ const d=wh(x); if(!(d>0)||d>359) return null; const odd=d<180; return Q(p.W%2===(odd?1:0)?p.W:p.W+1); },
  w:(x,p)=>{ const d=wh(x), odd=d<180, r=p.W%2===(odd?1:0)?p.W:p.W+1, other=r===p.W?p.W+1:p.W; return W_r09nav4(Q(r),[['the two halves of the compass are swapped',Q(other)],['500 ft is added, as for flying by sight',Q(2*r+1,2)],['the next allowed height up is taken',Q(r+2)],['the height below is taken, under the one wanted',r-2>0?Q(r-2):null]]); },
  ln:(x,p,r)=>qs(x)+(wh(x)<180?' lies from 0 to 179: odd thousands':' lies from 180 to 359: even thousands')+', at or above '+p.W+': '+r});
/* safe-height: a standard level, in hundreds of feet, to its true height on a low-pressure day, 30 ft for each unit below standard */
nl('9·nav4.low',{cite:'the safe-height technique',mk:()=>({u:pick([5,10,15,20,30])}),
  say:(p,x,nm)=>'an aircraft holds a level of '+nm+' hundred feet on the standard pressure setting, on a day when the sea’s pressure is '+p.u+' units below standard, and the standard setting reads about 30 ft high for each unit; give its true height above the sea, in hundreds of feet',
  f:(x,p)=>{ const r=qsub(x,Q(3*p.u,10)); return qpos(x)&&qlt(x,Q(500))&&qpos(r)&&qlt(Q(3*p.u,10),qd(x,Q(3)))?r:null; },
  w:(x,p)=>W_r09nav4(qsub(x,Q(3*p.u,10)),[['the over-reading is added, not taken off',qa(x,Q(3*p.u,10))],['the units are taken off as hundreds of feet',qlt(Q(p.u),x)?qsub(x,Q(p.u)):null],['the standard level is taken as true',x],['the over-reading is counted twice',qsub(x,Q(6*p.u,10))]]),
  ln:(x,p,r)=>qs(x)+' − '+p.u+' × 30 ÷ 100 = '+r});
sd('9·nav4.counts','9·nav4','tonnes a day needed, directions of flight and levels in hundreds of feet',()=>pick([pick([600,500,700,400,900,300]),pick([75,255,90,180,270,45,135,315,20,200]),pick([50,40,60,70,80,35])]));
//@st
const F_r09nav4=a=>a.p/a.q, S_r09nav4=(a,b)=>qa(a,qn(b));
const V_r09nav4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09nav4(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* flow: the working hours a day to a fleet's flow, aircraft times round trips a day (hours over trip time, whole) times load */
T('9·nav4.flow','9·nav4','hours','tonnes','the flow technique',
  (q,c)=>{ if(!(F_r09nav4(q.v)>0)||F_r09nav4(q.v)>2000) return null; const a=pk([[12,9,Q(3)],[10,9,Q(3)],[6,12,Q(2)],[8,10,Q(4)],[4,20,Q(6)],[5,9,Q(3,2)],[6,10,Q(5,2)],[3,12,Q(2)],[6,10,Q(1)],[4,9,Q(1)]].filter(([n,L,t])=>{ const v=qd(q.v,t); return v.q===1&&v.p>=2&&v.p*n*L<=60000; })); return a?{n:a[0],L:a[1],t:a[2]}:null; },
  p=>'that is how many hours the airfields of an air route work; a fleet of '+p.n+' aircraft each carries '+p.L+' tonnes a trip, and a round trip of flying out, unloading, flying back and loading takes '+qs(p.t)+' hours: find the tonnes the fleet moves in that time',
  (p,x)=>qm(qd(x,p.t),Q(p.n*p.L)),
  (p,x)=>V_r09nav4(qm(qd(x,p.t),Q(p.n*p.L)),[[qm(qd(x,p.t),Q(p.L)),'one aircraft is counted, not the fleet'],[qm(qm(x,p.t),Q(p.n*p.L)),'the hours are multiplied by the trip time'],[qm(x,Q(p.n*p.L)),'one trip is counted for each working hour'],[qm(qa(qd(x,p.t),Q(1)),Q(p.n*p.L)),'the first take-off is counted as a trip of its own']]));
/* equal-time: the distance between two airfields to the equal-time point, D · H / (O + H) */
const ET_r09nav4=[[250,350],[200,300],[300,200],[150,250],[240,360],[400,200],[200,400]];
T('9·nav4.etp','9·nav4','kilometres','kilometres','the equal-time technique',
  (q,c)=>{ if(!(F_r09nav4(q.v)>0)||F_r09nav4(q.v)>5000) return null; const s=pk(ET_r09nav4.filter(([O,H])=>nice(qm(q.v,Q(H,O+H))))); return s?{O:s[0],H:s[1]}:null; },
  p=>'that is the distance over sea from home to an island, flown at a ground speed of '+p.O+' km/h going out and '+p.H+' km/h coming home; the equal-time point lies at the distance times the home speed over the sum of the two speeds: find the equal-time point’s distance from home, in kilometres',
  (p,x)=>qm(x,Q(p.H,p.O+p.H)),
  (p,x)=>V_r09nav4(qm(x,Q(p.H,p.O+p.H)),[[qd(x,Q(2)),'the point is put at halfway, as in still air'],[qm(x,Q(p.O,p.O+p.H)),'the out speed is put on top instead of the home speed'],[qm(x,Q(p.H,p.O)),'the home speed is put over the out speed alone'],[qm(x,Q(p.O,p.H)),'the out speed is put over the home speed alone']]));
/* last-turn: hours of fuel to the distance of the last turning point, O · E · H / (O + H) */
T('9·nav4.pnr','9·nav4','hours','kilometres','the last-turn technique',
  (q,c)=>{ if(!(F_r09nav4(q.v)>0)||F_r09nav4(q.v)>12) return null; const s=pk(ET_r09nav4.filter(([O,H])=>nice(qm(q.v,Q(O*H,O+H))))); return s?{O:s[0],H:s[1]}:null; },
  p=>'that is how many hours an aircraft can fly on the fuel it has beyond its reserve, at a ground speed of '+p.O+' km/h going out and '+p.H+' km/h coming home; the hours out are the fuel’s hours times the home speed over the sum of the speeds: find the distance of the last turning point, in kilometres',
  (p,x)=>qm(x,Q(p.O*p.H,p.O+p.H)),
  (p,x)=>V_r09nav4(qm(x,Q(p.O*p.H,p.O+p.H)),[[qm(x,Q(p.O,2)),'the turn is made at half the fuel’s hours'],[qm(x,Q(p.O*p.O,p.O+p.H)),'the out speed is used in the share of hours, not the home speed'],[qm(x,Q(p.O)),'all the fuel is spent going out'],[qm(x,Q(p.H*p.H,p.O+p.H)),'the hours out are flown at the home speed']]));
/* safe-height: the highest thing near a route to its safe height, 1000 ft on top, rounded up to the next hundred */
T('9·nav4.safe','9·nav4','feet','feet','the safe-height technique',
  (q,c)=>q.v.q===1&&q.v.p>0&&q.v.p<=20000?{}:null,
  ()=>'that is the height above the sea of the highest thing near an air route; a fixed margin of 1,000 ft goes on top and the sum is rounded up to the next hundred feet: find the route’s safe height, in feet',
  (p,x)=>Q(Math.ceil((x.p+1000)/100)*100),
  (p,x)=>{ const r=Math.ceil((x.p+1000)/100)*100; return V_r09nav4(Q(r),[[Q(Math.floor((x.p+1000)/100)*100),'the sum is rounded down, not up'],[Q(Math.ceil(x.p/100)*100),'the margin is left out'],[Q(x.p+1000),'the sum is not rounded'],[Q(r+100),'a hundred is added after rounding up'],[Q(Math.ceil((x.p+500)/100)*100),'half the margin is used']]); },{par:1});
/* four-distance: a runway's paved run to one of its declared distances */
T('9·nav4.runway','9·nav4','metres','metres','the four-distance technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<500||q.v.p>6000) return null; const s=pk([100,60,200,150]), cl=pk([300,200,400,250]), th=pk([200,300,150,250]), k=pk(['take-off','stopping','landing']); return {s,cl,th,k}; },
  p=>'that is the paved run of a runway; past its far end lie '+p.s+' m of stopping ground and a '+p.cl+' m clear stretch, and the first '+p.th+' m at the near end may not be landed on: find its '+p.k+' distance, in metres',
  (p,x)=>p.k==='take-off'?qa(x,Q(p.cl)):p.k==='stopping'?qa(x,Q(p.s)):S_r09nav4(x,Q(p.th)),
  (p,x)=>{ const r=p.k==='take-off'?qa(x,Q(p.cl)):p.k==='stopping'?qa(x,Q(p.s)):S_r09nav4(x,Q(p.th)); return V_r09nav4(r,[[x,'the paved run is taken as every distance'],[p.k==='landing'?qa(x,Q(p.cl)):S_r09nav4(x,Q(p.th)),p.k==='landing'?'the clear stretch is added to the landing distance':'the moved threshold is taken off'],[p.k==='take-off'?qa(x,Q(p.s)):qa(x,Q(p.cl)),p.k==='take-off'?'the stopping ground is added instead of the clear stretch':'the clear stretch is added instead'],[qa(x,Q(p.s+p.cl)),'both the stopping ground and the clear stretch are added']]); },{par:1});
//@src
S('9·nav4.s_hill','9·nav4','feet','a hilltop near a route',()=>{ const n=pk([1250,2080,3315,980,1760,2600]), w=pk(WHO); return {v:Q(n),story:w+' marks the highest hilltop within a few miles of a route on a chart at '+AT()+': '+n.toLocaleString('en-US')+' ft above the sea.'}; });
S('9·nav4.s_mast','9·nav4','feet','the highest thing near a route',()=>{ const n=pk([2340,1850,960,3120,2675,1405]), w=pk(WHO); return {v:Q(n),story:w+' finds on the chart at '+AT()+' that the highest mast near the route stands '+n.toLocaleString('en-US')+' ft above the sea.'}; });
