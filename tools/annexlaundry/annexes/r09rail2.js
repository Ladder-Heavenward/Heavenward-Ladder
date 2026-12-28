/* 9·rail2 How Does a Tram Share the Street? (trains, rung 9). Techniques: grooved-rail, slip-share, low-floor, loose-wheel,
   sight-stop, call-ahead.
   Numbers only from the page: groove 40 mm and flange 25 mm, 15 mm of play; gauge 1.435 m, radius 20 m, slip share about 0.072, one
   metre in fourteen; floors 900 and 350 mm, platform 300 mm above the rail top, steps 600 and 50 mm, about seven tenths of a floor low;
   d = vt + v²/(2a), reaction 1 s, slowing 1.3, 2.7 and 7 m/s²; amber 3 s, all red 2 s, the cross road's least green 10 s, 15 s at
   10 m/s gives 150 m. The metre gauge, other grooves, flanges, floors, platforms, radii, slowings and light times are made-up cases.
   No new units.
   No link: the loose-wheel technique trades jobs (no slip, no pull to the middle) and gives no amount; the speed allowed for a sight
   distance needs the square root of the quadratic formula, which is not exact on the engine's rationals. */
//@nl
const W_r09rail2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* grooved-rail: the play for the flange, groove less flange, in mm */
nl('9·rail2.play',{cite:'the grooved-rail technique',mk:()=>({f:pick([10,15,20,22,25,28,30])}),
  say:(p,x,nm)=>'a street rail’s groove is '+nm+' mm wide and the tram’s flange '+p.f+' mm thick; give the play the flange has in the groove, in mm',
  f:(x,p)=>{ const g=wh(x); return g>p.f&&g<=100?Q(g-p.f):null; },
  w:(x,p)=>{ const g=wh(x); return W_r09rail2(Q(g-p.f),[['the flange is added to the groove',g+p.f],['the play is shared between the two sides',(g-p.f)/2],['the groove is given as the play',g],['the play is taken from the road surface down',p.f]]); },
  ln:(x,p,r)=>'play = groove − flange = '+qs(x)+' − '+p.f+' = '+r});
/* low-floor: the step at a door, floor height above the rail top less the platform's, in mm */
nl('9·rail2.step',{cite:'the low-floor technique',mk:()=>({h:pick([150,200,250,300,350])}),
  say:(p,x,nm)=>'a tram’s floor is '+nm+' mm above the top of the rail and the platform '+p.h+' mm above it; give the step at the door, in mm',
  f:(x,p)=>{ const f=wh(x); return f>p.h&&f<=p.h+900?Q(f-p.h):null; },
  w:(x,p)=>{ const f=wh(x); return W_r09rail2(Q(f-p.h),[['the floor is measured from the road and the platform added',f+p.h],['the floor’s height is taken as the step',f],['the step is split in two, as if half of it were the gap',(f-p.h)/2]]); },
  ln:(x,p,r)=>'step = floor − platform = '+qs(x)+' − '+p.h+' = '+r});
/* low-floor: the low part of a partly low tram, about seven tenths of its floor */
nl('9·rail2.low',{cite:'the low-floor technique',mk:()=>({}),
  say:(p,x,nm)=>'a partly low tram has '+nm+' m of floor, and about seven tenths of it, between the wheel sets, is low; give the metres of low floor',
  f:x=>{ const n=wh(x); return n>=10&&n<=200?qm(x,Q(7,10)):null; },
  w:x=>W_r09rail2(qm(x,Q(7,10)),[['the high ends are given',qm(x,Q(3,10))],['the whole floor is taken as low',x],['seven tenths is read as seven parts in a hundred',qm(x,Q(7,100))]]),
  ln:(x,p,r)=>'low floor = '+qs(x)+' × 7/10 = '+r});
sd('9·rail2.counts','9·rail2','grooves, floors and floor lengths in mm and m',()=>pick([pick([40,42,45,36]),pick([900,350,400,380,600]),pick([20,30,40])]));
//@st
const F_r09rail2=a=>a.p/a.q;
const V_r09rail2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q<1||v.q>12||F_r09rail2(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* slip-share: metres run round a curve to the metres one wheel of a solid axle slides, distance × gauge ÷ radius (metre gauge) */
T('9·rail2.slip','9·rail2','metres','metres','the slip-share technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r09rail2(q.v)>2000) return null; const R=pk([10,12,15,20,25,40,50].filter(R=>nice(qm(q.v,Q(1,R))))); return R?{R}:null; },
  p=>'that is the distance a tram runs round a street curve of radius '+p.R+' m on metre-gauge track, its rails 1 m apart; the outer rail is longer by the gauge over the radius as a share of the run, and one wheel of a solid axle slides by that share: find the metres it slides',
  (p,x)=>qm(x,Q(1,p.R)),
  (p,x)=>V_r09rail2(qm(x,Q(1,p.R)),[[qm(x,Q(p.R)),'the radius is put over the gauge'],[qm(x,Q(2,p.R)),'both wheels are taken to slide the whole share'],[qm(x,Q(1,2*p.R)),'the share is halved between the wheels'],[qd(Q(p.R),x),'the radius is divided by the distance']]));
/* sight-stop: a tram's speed to its stopping distance, reaction distance plus speed squared over twice the slowing */
T('9·rail2.stop','9·rail2','metres a second','metres','the sight-stop technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r09rail2(q.v)>25) return null; const cs=[]; for(const t of [1,2]) for(const a of [Q(1),Q(2),Q(5,2),Q(5),Q(7)]){ const d=qa(qm(q.v,Q(t)),qd(qm(q.v,q.v),qm(a,Q(2)))); if(nice(d)) cs.push({t,a}); } return pk(cs)||null; },
  p=>'that is the speed of a tram driven by sight, whose driver takes '+p.t+' second'+(p.t===1?'':'s')+' to react before the brakes slow it at '+qs(p.a)+' metres a second each second; it stops in its reaction distance plus its speed squared over twice the slowing: find the stopping distance in metres',
  (p,x)=>qa(qm(x,Q(p.t)),qd(qm(x,x),qm(p.a,Q(2)))),
  (p,x)=>{ const r=Q(p.t), b=qd(qm(x,x),qm(p.a,Q(2))); return V_r09rail2(qa(qm(x,r),b),[[b,'the reaction distance is left out'],[qa(qm(x,r),qd(qm(x,x),p.a)),'the 2 under the speed squared is left out'],[qa(qm(x,r),qd(x,qm(p.a,Q(2)))),'the speed is not squared, so twice the speed is taken as twice the stop'],[qm(x,r),'only the reaction distance is counted']]); });
/* call-ahead: a tram's speed to the call point's distance, speed × the time the lights need */
T('9·rail2.call','9·rail2','metres a second','metres','the call-ahead technique',
  q=>{ if(!(q.v.p>0)||F_r09rail2(q.v)>30) return null; const c=pk([[3,2,10],[3,2,5],[4,2,6],[3,1,8]].filter(([a,b,g])=>nice(qm(q.v,Q(a+b+g))))); return c?{a:c[0],b:c[1],g:c[2]}:null; },
  p=>'that is the speed of a tram that asks the lights ahead for green; the cross road must see '+p.a+' s of amber and '+p.b+' s of all red after a least green of '+p.g+' s, and the call point sits at the tram’s speed times that whole time: find how far before the lights it sits, in metres',
  (p,x)=>qm(x,Q(p.a+p.b+p.g)),
  (p,x)=>V_r09rail2(qm(x,Q(p.a+p.b+p.g)),[[qm(x,Q(p.a+p.b)),'the cross road’s least green is left out'],[qm(x,Q(p.a)),'only the amber is counted'],[qd(x,Q(p.a+p.b+p.g)),'the speed is divided by the time'],[qa(x,Q(p.a+p.b+p.g)),'the time is added to the speed']]));
//@src
S('9·rail2.s_tram','9·rail2','metres a second','a tram on a street',()=>{ const n=pk([5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' rides a tram down the street at '+AT()+': it runs at '+n+' metres a second.'}; });
S('9·rail2.s_curve','9·rail2','metres','a run round a tight corner',()=>{ const n=pk([20,30,40,60,100]), w=pk(WHO); return {v:Q(n),story:w+' paces out the track round a tight street corner at '+AT()+': '+n+' metres of curve.'}; });
