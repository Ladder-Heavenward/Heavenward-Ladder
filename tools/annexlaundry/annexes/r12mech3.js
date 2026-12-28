/* 12·mech3 Why Does a Car Tip, Grip or Slide? (mechanical engineering, rung 12). Techniques: front-to-back, tip-or-slide, ratio,
   shared-grip, which-end, press-down, unequal-sides, ahead-or-behind. Numbers only from the page: 10 newtons a kilogram; slowing by
   8 m/s each second; balance point 0.55 m up, axles 2.6 m apart (other heights and gaps are made-up cases, said as such); track 1.5 m
   (car) and 1.8 m (lorry); motion ratio 0.6, felt squared; slip 3 over 20, best one tenth to one fifth; crawl ratio 4 × 2.7 × 4.1;
   braking and turning share a grip by squares (cases on whole right triangles: 3, 4, 5; 5, 12, 13; 8, 15, 17); air push a square metre
   half of 1.2 × speed²; grip 1.0, push down added to the load but not the mass; one-sided braking times half the track.
   No link: which-end (the grip share falling with load is read off a tyre's own table, with no rule to compute it); ahead-or-behind
   (the sign of a turning effect, steady or not, is a judgement, not an amount). */
//@nl
const W3_r12mech3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* tip-or-slide: the tip figure, track over twice the height of the balance point */
nl('12·mech3.tip',{cite:'the tip-or-slide technique',mk:()=>({t:pick([Q(3,2),Q(9,5),Q(2),Q(8,5)])}),
  say:(p,x,nm)=>'a vehicle’s balance point is '+nm+' m above the road and its track, the gap between its left and right wheels, is '+qs(p.t)+' m; give its tip figure, the track over twice that height, to set against its tyres’ grip share',
  f:(x,p)=>qpos(x)&&qlt(Q(1,10),x)&&qlt(x,Q(5))?qd(p.t,qm(Q(2),x)):null,
  w:(x,p)=>W3_r12mech3(qd(p.t,qm(Q(2),x)),[['the track is not halved: the height is not doubled',qd(p.t,x)],['the figure is turned over, height over track',qd(qm(Q(2),x),p.t)],['half the track is halved again',qd(p.t,qm(Q(4),x))]]),
  ln:(x,p,r)=>'tip figure = '+qs(p.t)+' ÷ (2 × '+qs(x)+') = '+r});
/* ratio: gear ratios in a row multiply, lowest gear × low range × final drive */
nl('12·mech3.crawl',{cite:'the ratio technique',mk:()=>({a:pick([2,3,Q(5,2)]),b:pick([3,4,5])}),
  say:(p,x,nm)=>'a lowest gear of '+nm+' works through a low range of '+qs(Q(p.a))+' and then a final drive of '+p.b+', ratios in a row; give the crawl ratio from engine to wheel',
  f:(x,p)=>{ if(!qpos(x)||x.q>2) return null; const r=qm(x,qm(Q(p.a),Q(p.b))); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W3_r12mech3(qm(x,qm(Q(p.a),Q(p.b))),[['the ratios in a row are added, not multiplied',qa(x,qa(Q(p.a),Q(p.b)))],['the low range is left out',qm(x,Q(p.b))],['the final drive is left out',qm(x,Q(p.a))]]),
  ln:(x,p,r)=>'crawl ratio = '+qs(x)+' × '+qs(Q(p.a))+' × '+p.b+' = '+r});
sd('12·mech3.gears','12·mech3','lowest gears and balance point heights',()=>pick([pick([3,4,5,Q(7,2),Q(9,2)]),pick([Q(1,2),Q(3,5),Q(3,4),Q(9,10),Q(6,5)])]));
//@st
const OK_r12mech3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12mech3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12mech3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DS_r12mech3=v=>{ for(let k=0;k<=4;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* front-to-back: a vehicle's mass to the force its tyres give in slowing it, mass × the speed lost each second */
T('12·mech3.brake','12·mech3','kilograms','newtons','the front-to-back technique',
  q=>{ const a=pk([5,6,7,8,9].filter(a=>OK_r12mech3(qm(q.v,Q(a)),'newtons'))); return a&&qf(q.v)<=60000?{a}:null; },
  p=>'that is the mass of a vehicle braking hard, losing '+p.a+' m/s of speed every second; by the newton the tyres must give the mass times that slowing, at road level: find that force in newtons',
  (p,x)=>qm(x,Q(p.a)),
  (p,x)=>V_r12mech3(qm(x,Q(p.a)),'newtons',[[qm(x,Q(10)),'the weight, 10 newtons a kilogram, is taken for the slowing force'],[qm(x,Q(10*p.a)),'the 10 newtons a kilogram is put in as well'],[qd(x,Q(p.a)),'the mass is divided by the slowing']]));
/* front-to-back: the slowing force to the load moved from back axle to front, force × height ÷ axle gap */
T('12·mech3.shift','12·mech3','newtons','newtons','the front-to-back technique',
  q=>{ const c=pk([[Q(1,2),Q(5,2)],[Q(3,5),Q(12,5)],[Q(1,2),Q(2)],[Q(3,5),Q(3)],[Q(9,10),Q(3)],[Q(3,4),Q(5,2)]].filter(([h,L])=>OK_r12mech3(qm(q.v,qd(h,L)),'newtons'))); return c?{h:c[0],L:c[1]}:null; },
  p=>'that is the force a vehicle’s tyres give in slowing it, at road level, while its balance point sits '+DS_r12mech3(p.h)+' m higher and its axles are '+DS_r12mech3(p.L)+' m apart (a made-up case); the two make a turning effect the axles answer by moving load: find the load moved from the back axle to the front, in newtons',
  (p,x)=>qm(x,qd(p.h,p.L)),
  (p,x)=>V_r12mech3(qm(x,qd(p.h,p.L)),'newtons',[[qm(x,qd(p.L,p.h)),'the height and the axle gap are swapped'],[qm(x,p.h),'the axle gap is left out'],[qd(x,p.L),'the height of the balance point is left out'],[qm(x,qd(p.h,qm(Q(2),p.L))),'the load moved is shared between the two axles']]));
/* ratio: a spring's rate to the rate felt at the wheel, × motion ratio squared */
T('12·mech3.wheel','12·mech3','kilonewtons a metre','kilonewtons a metre','the ratio technique',
  q=>{ const r=pk([Q(3,5),Q(4,5),Q(1,2),Q(7,10),Q(9,10)].filter(r=>OK_r12mech3(qm(q.v,qm(r,r)),'kilonewtons a metre'))); return r&&qf(q.v)<=500?{r}:null; },
  p=>'that is the rate of a spring set partway along the arm that carries a wheel, with a motion ratio of '+DS_r12mech3(p.r)+' (spring travel over wheel travel); the lever cuts both how far the spring is squeezed and how much of its push gets through: find the rate felt at the wheel, in kilonewtons a metre',
  (p,x)=>qm(x,qm(p.r,p.r)),
  (p,x)=>V_r12mech3(qm(x,qm(p.r,p.r)),'kilonewtons a metre',[[qm(x,p.r),'the motion ratio is used once, not squared'],[qd(x,qm(p.r,p.r)),'the rate is divided by the ratio squared'],[x,'the lever is taken to pass the spring’s rate through unchanged']]));
/* ratio: a road speed to the rim's speed against the road at a slip s, speed × (1 − s) */
T('12·mech3.slip','12·mech3','metres a second','metres a second','the ratio technique',
  q=>{ const s=pk([[Q(3,20),'15'],[Q(1,10),'10'],[Q(1,5),'20'],[Q(1,4),'25']].filter(([s])=>OK_r12mech3(qm(q.v,qa(Q(1),qn(s))),'metres a second'))); return s&&qf(q.v)<=80?{s:s[0],n:s[1]}:null; },
  p=>'that is a car’s speed along the road while it brakes with its tyres at a slip of '+p.n+' in 100, the slip being the rim’s shortfall of speed over the road speed: find the speed of the wheel’s rim against the road, in metres a second',
  (p,x)=>qm(x,qa(Q(1),qn(p.s))),
  (p,x)=>V_r12mech3(qm(x,qa(Q(1),qn(p.s))),'metres a second',[[qm(x,p.s),'the shortfall is given, not the rim’s speed'],[qm(x,qa(Q(1),p.s)),'the slip is added to the road speed'],[x,'the tyre is taken to grip without slipping']]));
/* shared-grip: the most grip a tyre can give to the turning force left when braking takes a share, by squares */
T('12·mech3.grip','12·mech3','newtons','newtons','the shared-grip technique',
  q=>{ const c=pk([[Q(3,5),Q(4,5)],[Q(4,5),Q(3,5)],[Q(5,13),Q(12,13)],[Q(12,13),Q(5,13)],[Q(8,17),Q(15,17)]].filter(([a,b])=>OK_r12mech3(qm(q.v,b),'newtons')&&OK_r12mech3(qm(q.v,a),'newtons'))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the most grip a tyre can give, its load times its grip share; braking takes '+qs(p.a)+' of that as a force, and the braking force squared plus the turning force squared can reach the grip squared: find the most turning force left, in newtons',
  (p,x)=>qm(x,p.b),
  (p,x)=>V_r12mech3(qm(x,p.b),'newtons',[[qm(x,qa(Q(1),qn(p.a))),'the forces themselves are taken off, not their squares'],[qm(x,qa(Q(1),qn(qm(p.a,p.a)))),'what is left of the squares is not rooted'],[qm(x,p.a),'the braking force is given, not the turning force left']]));
/* press-down: a car's speed to the air's push on each square metre of wing, half of 1.2 × speed² (q,c: a square) */
T('12·mech3.air','12·mech3','metres a second','kilopascals','the press-down technique',
  (q,c)=>{ const v=qm(qm(q.v,q.v),Q(3,5000)); return qf(q.v)>=10&&qf(q.v)<=100&&OK_r12mech3(v,'kilopascals')?{}:null; },
  ()=>'that is the speed of a racing car through air of 1.2 kilograms a cubic metre; the figure for each square metre of its wing is half the air’s density times the speed squared, before the press share: find it in kilopascals',
  (p,x)=>qm(qm(x,x),Q(3,5000)),
  (p,x)=>V_r12mech3(qm(qm(x,x),Q(3,5000)),'kilopascals',[[qm(x,Q(3,5000)),'the speed is not squared'],[qm(qm(x,x),Q(3,2500)),'the half is left out'],[qm(qm(x,x),Q(3,5)),'the pascals are written as kilopascals']]));
/* press-down: the air's push down to the sideways acceleration the grip allows, grip share × (weight + push) ÷ mass (q,c: an addition) */
T('12·mech3.down','12·mech3','newtons','metres a second each second','the press-down technique',
  (q,c)=>{ const k=pk([[1000,Q(1)],[1500,Q(1)],[800,Q(5,4)],[1200,Q(1)],[600,Q(3,2)],[500,Q(1)],[750,Q(6,5)],[2000,Q(1)],[400,Q(3,2)]].filter(([m,g])=>qf(q.v)>=100&&qf(q.v)<=4*m&&OK_r12mech3(qm(g,qa(Q(10),qd(q.v,Q(m)))),'metres a second each second'))); return k?{m:k[0],g:k[1]}:null; },
  p=>'that is the push down a wing gives a racing car of '+p.m.toLocaleString('en-US')+' kg with tyres of grip share '+DS_r12mech3(p.g)+', taking 10 newtons a kilogram; the push adds to the load on the tyres but not to the mass they turn: find the sideways acceleration the grip allows, in metres a second each second',
  (p,x)=>qm(p.g,qa(Q(10),qd(x,Q(p.m)))),
  (p,x)=>V_r12mech3(qm(p.g,qa(Q(10),qd(x,Q(p.m)))),'metres a second each second',[[qm(p.g,Q(10)),'the push down is left out'],[qm(p.g,qd(qa(Q(10*p.m),x),qa(Q(p.m),qd(x,Q(10))))),'the push is taken to add mass to be turned as well'],[qm(p.g,qd(x,Q(p.m))),'only the push down is counted, not the weight']]));
/* press-down: the air's figure a square metre to the push down of a wing, × its area × its press share (their product a made-up case) */
T('12·mech3.wing','12·mech3','kilopascals','newtons','the press-down technique',
  q=>{ const c=pk([[Q(2),Q(1,2)],[Q(3,2),Q(2,3)],[Q(2),Q(3,4)],[Q(5,2),Q(4,5)]].filter(([a,s])=>qf(q.v)<=20&&OK_r12mech3(qm(q.v,qm(Q(1000),qm(a,s))),'newtons'))); return c?{a:c[0],s:c[1]}:null; },
  p=>'that is the air’s figure for each square metre over a racing car’s wing, half the air’s density times the speed squared; the wing is '+DS_r12mech3(p.a)+' m² with a press share of '+qs(p.s)+' (a made-up wing), and the figure times the area times the press share gives the push down: find it in newtons',
  (p,x)=>qm(x,qm(Q(1000),qm(p.a,p.s))),
  (p,x)=>V_r12mech3(qm(x,qm(Q(1000),qm(p.a,p.s))),'newtons',[[qm(x,qm(Q(1000),p.a)),'the press share is left out'],[qm(x,qm(p.a,p.s)),'the kilopascals are taken as pascals'],[qm(x,qd(Q(1000),qm(p.a,p.s))),'the figure is divided by the area times the share']]));
/* unequal-sides: a one-sided braking force to the turning effect about the balance point, × half the track */
T('12·mech3.yaw','12·mech3','newtons','newton metres of turning push','the unequal-sides technique',
  q=>{ const t=pk([Q(3,2),Q(8,5),Q(9,5),Q(2)].filter(t=>OK_r12mech3(qm(q.v,qd(t,Q(2))),'newton metres of turning push'))); return t&&qf(q.v)<=20000?{t}:null; },
  p=>'that is the force braking one front wheel only, on a car whose track is '+DS_r12mech3(p.t)+' m, so the wheel sits half the track from the middle; the difference between the two sides turns the car about its balance point: find the turning effect in newton metres',
  (p,x)=>qm(x,qd(p.t,Q(2))),
  (p,x)=>V_r12mech3(qm(x,qd(p.t,Q(2))),'newton metres of turning push',[[qm(x,p.t),'the whole track is used, not half'],[qd(x,qd(p.t,Q(2))),'the force is divided by the arm'],[qm(x,qd(p.t,Q(4))),'the half track is halved again']]));
//@src
S('12·mech3.s_car','12·mech3','kilograms','a car’s mass',()=>{ const n=pk([800,1000,1200,1500,1800,2000]), w=pk(WHO); return {v:Q(n),story:w+' reads a car’s papers at '+AT()+': its mass is '+n.toLocaleString('en-US')+' kg.'}; });
S('12·mech3.s_spring','12·mech3','kilonewtons a metre','a car’s road spring',()=>{ const n=pk([20,25,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' tests a road spring for a car at '+AT()+': it squeezes a metre for every '+n+' kilonewtons, '+n+' kilonewtons a metre.'}; });
