/* 22·nav3 How Do You Search for Something Lost? (sea navigation, rung 22). Techniques: track, expanding-square, drift,
   reverse-track, ring, junction, sure-walk, base-search. Numbers only from the page: area an hour = speed × spacing (10 knots, 1 mile:
   10 square miles), seen share sweep over spacing (½, a miss ½); square legs S, S, 2S, 2S, …, track k(k + 1) spacings (42S to six);
   drift = current × hours (1.5 knots, 4 h: 6 miles), leeway added as a vector; +60° then −240°; ring radii 2, 6, 10 m for 2 m seen,
   disc 12 m; walk over distance 1 + 2rᵐ/(r − 1), best r = m/(m − 1) (9 for two paths, 14½ for three); a flight searches its
   endurance less reserve less twice the distance over the transit speed (28 min, 4 min). Legs in kilometres, current and leeway in
   3, 4, 5 shapes, and transit speeds of 1 or 2 km a minute are cases.
   No link: the sure-walk technique (4w/√3) is not rational. */
//@nl
const W_r22nav3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* track: spacing x times the sweep width: a miss with chance 1 − 1/x */
nl('22·nav3.miss',{cite:'the track technique',mk:()=>({}),
  say:(p,x,nm)=>'search legs are laid at a spacing '+nm+' times the sweep width, the lost thing as likely in one place as another and seen whenever inside a strip; give the chance it is missed',
  f:x=>qpos(x)&&qlt(Q(1),x)?qa(Q(1),qn(qd(Q(1),x))):null,
  w:x=>W_r22nav3(qa(Q(1),qn(qd(Q(1),x))),[['the seen share is given',qd(Q(1),x)],['the gap is taken on one side of each strip only',qa(Q(1),qn(qd(Q(1),qm(x,Q(2)))))],['the extra spacing is taken as the chance',qa(x,Q(-1))]]),
  ln:(x,p,r)=>'1 − 1/'+qs(x)+' = '+r});
/* expanding-square: legs up to k spacings, the track k(k + 1) spacings */
nl('22·nav3.square',{cite:'the expanding-square technique',mk:()=>({}),
  say:(p,x,nm)=>'an expanding square runs legs of one, one, two, two, three, three spacings and so on, up to two legs of '+nm+' spacings; give the track’s length in spacings',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=30?Q(k*(k+1)):null; },
  w:x=>{ const k=wh(x); return W_r22nav3(Q(k*(k+1)),[['each length is run once, not twice',k*(k+1)/2],['the legs are taken to grow every turn, up to k',k*(k+1)/2+k],['the track is taken as the square’s side squared',k*k]]); },
  ln:(x,p,r)=>'2 · (1 + ⋯ + '+qs(x)+') = '+qs(x)+' · '+(wh(x)+1)+' = '+r});
/* reverse-track: +a then the other way until the heading has reversed: a − 180 − a */
nl('22·nav3.turn',{cite:'the reverse-track technique',mk:()=>({}),
  say:(p,x,nm)=>'a ship turns hard to one side through '+nm+' degrees, then hard the other way until it heads back the way it came; give how many degrees the second turn takes',
  f:x=>{ const a=wh(x); return a&&a>=10&&a<=170?Q(180+a):null; },
  w:x=>{ const a=wh(x); return W_r22nav3(Q(180+a),[['the first turn is taken off, not added back',180-a],['the first turn is forgotten',180],['the turn is counted to a full circle',360-a]]); },
  ln:(x,p,r)=>'+'+qs(x)+'° − (180° + '+qs(x)+'°) = −180°: '+r});
/* junction: m paths, turning points growing by r: walk over distance 1 + 2rᵐ/(r − 1) */
nl('22·nav3.junction',{cite:'the junction technique',mk:()=>({m:pick([2,3])}),
  say:(p,x,nm)=>'a searcher walks out and back along '+p.m+' paths in turn, the turning points growing by a factor '+nm+' each trip; give the walk over the true distance in the worst case, far out',
  f:(x,p)=>qpos(x)&&qlt(Q(1),x)?qa(Q(1),qd(qm(Q(2),qpow(x,p.m)),qa(x,Q(-1)))):null,
  w:(x,p)=>W_r22nav3(qa(Q(1),qd(qm(Q(2),qpow(x,p.m)),qa(x,Q(-1)))),[['the geometric sum is not divided by r − 1',qa(Q(1),qm(Q(2),qpow(x,p.m)))],['the last walk out to the thing is left out',qd(qm(Q(2),qpow(x,p.m)),qa(x,Q(-1)))],['the count of paths is forgotten, as if it were one',qa(Q(1),qd(qm(Q(2),x),qa(x,Q(-1))))]]),
  ln:(x,p,r)=>'1 + 2 · '+qs(x)+'^'+p.m+' ÷ ('+qs(x)+' − 1) = '+r});
/* junction: the best factor for m paths is m/(m − 1) */
nl('22·nav3.factor',{cite:'the junction technique',mk:()=>({}),
  say:(p,x,nm)=>'a searcher walks out and back along '+nm+' paths from a junction in turn; give the factor by which the turning points should grow',
  f:x=>{ const m=wh(x); return m&&m>=2&&m<=12?Q(m,m-1):null; },
  w:x=>{ const m=wh(x); return W_r22nav3(Q(m,m-1),[['doubling is kept, as for two paths',2],['the factor is turned over',Q(m-1,m)],['the count of paths is taken as the factor',m],['one path more is counted',Q(m+1,m)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' − 1) = '+r});
sd('22·nav3.counts','22·nav3','spacings, turns, paths and factors',()=>pick([pick([2,3,Q(3,2),Q(4,3),4]),pick([3,4,5,6,8]),pick([30,45,60,70,90]),pick([2,3,4])]));
//@st
const D_r22nav3=v=>nice(v)&&[1,2,5,10].includes(v.q)&&qf(v)<=999;
const V_r22nav3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['square kilometres']='square kilometre';
/* track: kilometres of track to square kilometres searched, times the spacing */
T('22·nav3.swept','22·nav3','kilometres','square kilometres','the track technique',
  q=>{ const s=pk([Q(1,2),Q(1),Q(2)].filter(s=>D_r22nav3(qm(q.v,s)))); return s?{s}:null; },
  p=>'that is the track a searcher runs, its legs laid side by side '+qs(p.s)+' km apart with no gaps, and each kilometre of track sweeps a strip one spacing wide: find the area searched, in square kilometres',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r22nav3(qm(x,p.s),[[qd(x,p.s),'the track is divided by the spacing'],[x,'the strip’s width is forgotten'],[qm(x,qm(p.s,Q(2))),'the spacing is counted on both sides of the track'],[qm(x,qm(p.s,Q(1,2))),'only half the spacing is counted']]));
/* track: square kilometres to hours, the area over speed times spacing */
T('22·nav3.hours','22·nav3','square kilometres','hours','the track technique',
  q=>{ const c=pk([[10,1],[20,Q(1,2)],[15,2],[30,Q(1,2)],[12,1],[25,2]].filter(([v,s])=>D_r22nav3(qd(q.v,qm(Q(v),Q(s)))))); return c?{v:c[0],s:Q(c[1])}:null; },
  p=>'that is an area to search with legs '+qs(p.s)+' km apart, run at '+p.v+' km an hour, so each hour covers the speed times the spacing: find the hours the search takes, the turns left out',
  (p,x)=>qd(x,qm(Q(p.v),p.s)),
  (p,x)=>V_r22nav3(qd(x,qm(Q(p.v),p.s)),[[qd(x,Q(p.v)),'the spacing is left out'],[qm(x,qm(Q(p.v),p.s)),'the area is multiplied by the rate'],[qd(qm(x,p.s),Q(p.v)),'the spacing is put on top'],[qd(x,qa(Q(p.v),p.s)),'the speed and the spacing are added']]));
/* expanding-square: the spacing to the track for legs up to k spacings, k(k + 1) spacings */
T('22·nav3.esq','22·nav3','nautical miles','nautical miles','the expanding-square technique',
  q=>{ const k=pk([3,4,5,6].filter(k=>D_r22nav3(qm(q.v,Q(k*(k+1)))))); return k?{k}:null; },
  p=>'that is the track spacing of an expanding square run from the datum, its legs one, one, two, two spacings and so on, up to two legs of '+p.k+' spacings: find the track’s length in nautical miles',
  (p,x)=>qm(x,Q(p.k*(p.k+1))),
  (p,x)=>V_r22nav3(qm(x,Q(p.k*(p.k+1))),[[qm(x,Q(p.k*(p.k+1)/2)),'each leg length is run once, not twice'],[qm(x,Q(p.k*p.k)),'the track is taken as k² spacings'],[qm(x,Q(2*p.k)),'only the last two legs are counted']]));
/* drift: knots of current to nautical miles the datum moves in t hours */
T('22·nav3.drift','22·nav3','knots','nautical miles','the drift technique',
  q=>{ const t=pk([2,3,4,6].filter(t=>D_r22nav3(qm(q.v,Q(t))))); return t?{t}:null; },
  p=>'that is the current setting a dinghy last seen '+p.t+' hours ago, and the datum moves with it by the current times the hours since: find how far the current has carried it, in nautical miles',
  (p,x)=>qm(x,Q(p.t)),
  (p,x)=>V_r22nav3(qm(x,Q(p.t)),[[qd(x,Q(p.t)),'the speed is divided by the hours'],[qa(x,Q(p.t)),'the hours are added to the speed'],[qm(x,Q(p.t-1)),'the first hour is left out']]));
/* drift: the current's drift plus a leeway square to it, added as vectors, in right-triangle shapes */
T('22·nav3.datum','22·nav3','nautical miles','nautical miles','the drift technique',
  q=>{ const c=pk([[4,3,5],[3,4,5],[12,5,13],[5,12,13]].filter(([a,b,h])=>D_r22nav3(qm(q.v,Q(h,a)))&&D_r22nav3(qm(q.v,Q(b,a))))); return c?{a:c[0],b:c[1],h:c[2]}:null; },
  p=>'that is how far the current has carried a lost dinghy to the east, and the wind’s leeway has pushed it '+qs(Q(p.b,p.a))+' of that to the south; the two are added as vectors: find how far the datum lies from the last known place, in nautical miles',
  (p,x)=>qm(x,Q(p.h,p.a)),
  (p,x)=>V_r22nav3(qm(x,Q(p.h,p.a)),[[qm(x,Q(p.a+p.b,p.a)),'the two drifts are added as numbers, not as vectors'],[x,'the leeway is forgotten'],[qm(x,Q(Math.abs(p.a-p.b),p.a)),'the leeway is taken off the current']]));
/* ring: the seeing distance to the disc searched after k passes, the line let out 2v each pass from v */
T('22·nav3.ring','22·nav3','metres','metres','the ring technique',
  q=>{ const k=pk([2,3,4,5].filter(k=>D_r22nav3(qm(q.v,Q(2*k)))&&qf(q.v)<=10)); return k?{k}:null; },
  p=>'that is how far a diver can see on either side in a murky lake; on a line from a weighted centre the diver swims a circle at that radius, then lets the line out by twice the seeing distance each time, '+p.k+' circles in all: find the radius of the disc searched, in metres',
  (p,x)=>qm(x,Q(2*p.k)),
  (p,x)=>V_r22nav3(qm(x,Q(2*p.k)),[[qm(x,Q(2*p.k-1)),'the last circle’s radius is taken as the disc’s, its outer strip forgotten'],[qm(x,Q(p.k)),'the line is let out by the seeing distance only'],[qm(x,Q(4*p.k)),'the seeing distance is counted twice on every side']]));
/* base-search: kilometres to the cell to minutes left for searching */
T('22·nav3.base','22·nav3','kilometres','minutes','the base-search technique',
  (q,c)=>{ const o=[]; [[28,4],[30,5],[40,5]].forEach(([E,R])=>[Q(1),Q(2)].forEach(v=>{ const m=qa(Q(E-R),qn(qd(qm(q.v,Q(2)),v))); if(D_r22nav3(m)&&qf(m)>=2) o.push([E,R,v]); })); const k=pk(o); return k?{E:k[0],R:k[1],v:k[2]}:null; },
  p=>'that is how far a search cell lies from a drone’s base; a flight lasts '+p.E+' minutes, keeps '+p.R+' minutes in reserve, and flies out and back at '+qs(p.v)+' km a minute: find the minutes left for searching',
  (p,x)=>qa(Q(p.E-p.R),qn(qd(qm(x,Q(2)),p.v))),
  (p,x)=>V_r22nav3(qa(Q(p.E-p.R),qn(qd(qm(x,Q(2)),p.v))),[[qa(Q(p.E-p.R),qn(qd(x,p.v))),'the trip is counted one way only'],[qa(Q(p.E),qn(qd(qm(x,Q(2)),p.v))),'the reserve is forgotten'],[Q(p.E-p.R),'the trip out and back is forgotten']]));
//@src
S('22·nav3.s_current','22·nav3','knots','a current at sea',()=>{ const n=pk([[Q(1),'1'],[Q(2),'2'],[Q(3),'3'],[Q(3,2),'1.5'],[Q(5,2),'2.5']]), w=pk(WHO); return {v:n[0],story:w+' reads the tidal current off a chart at '+AT()+': '+n[1]+' knot'+(n[1]==='1'?'':'s')+'.'}; });
S('22·nav3.s_murk','22·nav3','metres','seeing distance in a lake',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' dives in a murky lake at '+AT()+' and can see '+n+' m on either side.'}; });
