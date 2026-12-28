/* 16·auto4 How Does a Car Crumple to Save Its Riders? (road vehicles, rung 16). Techniques: crumple, pulse, ride-down, airbag, rating.
   Numbers only from the page: 14 m/s into a wall with 0.7 m of crush, a = v² ÷ 2d = 140 m/s², t = 2d ÷ v = 0.1 s; a peak of 25 g,
   245 m/s² (g = 9.8), d = v² ÷ (2ηa), η = 1 for a level pulse and ½ for a peaked one; a force cap of 6000 N on a rider of 75 kg,
   80 m/s², 1.2 m, travel 0.5 m; gap 0.3 m closed from rest at ½at²; the bag fills in about 30 ms; a head score scored 4 points down a
   straight scale from 500 to 1000 (the other readings' limits, 20 to 60, 10 to 30, 100 to 300, are model limits, said so); a 1000 kg car meeting a 2000 kg car, each at 14 m/s, the light car losing 2 × 2000 ÷ 3000 times its own speed,
   18.7 m/s. Other crushes, speeds, caps, masses and slowings are made-up cases (the slowing for the gap chosen so the
   root stays exact). */
//@nl
const W_r16auto4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* rating: a head score between the good limit 500 and the poor limit 1000 earns 4 points times its share of the way from poor */
nl('16·auto4.points',{cite:'the rating technique',mk:()=>pick([{g:500,b:1000,r:'head score'},{g:500,b:1000,r:'head score'},{g:20,b:60,r:'reading for how far the chest is pressed in, in millimetres'},{g:10,b:30,r:'reading'},{g:100,b:300,r:'reading'}]),
  say:(p,x,nm)=>'a crash dummy’s '+p.r+' is '+nm+', scored on a straight scale between model limits that gives the full 4 points at or below '+p.g+' and none at or above '+p.b+'; give the points it earns',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.g),x)||!qlt(x,Q(p.b))) return null; const r=qd(qm(Q(4),qsub(Q(p.b),x)),Q(p.b-p.g)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r16auto4(qd(qm(Q(4),qsub(Q(p.b),x)),Q(p.b-p.g)),[['the share is measured from the good limit, not the poor one',qd(qm(Q(4),qsub(x,Q(p.g))),Q(p.b-p.g))],['the 4 points are left out',qd(qsub(Q(p.b),x),Q(p.b-p.g))],['the gap is divided by the poor limit, not the width of the scale',qd(qm(Q(4),qsub(Q(p.b),x)),Q(p.b))]]),
  ln:(x,p,r)=>'4 × ('+p.b+' − '+qs(x)+') ÷ ('+p.b+' − '+p.g+') = '+r});
sd('16·auto4.scores','16·auto4','dummy readings',()=>pick([550,600,650,700,750,800,850,900,625,875,25,30,40,45,50,15,20,25,150,200,250]));
//@st
const SI_r16auto4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16auto4=v=>nice(v)&&SI_r16auto4(v);
const V_r16auto4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16auto4(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16auto4=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const F_r16auto4=a=>a.p/a.q;
const sub_r16auto4=(a,b)=>qa(a,qm(b,Q(-1)));
const rt_r16auto4=v=>{ const r=n=>{ const s=Math.round(Math.sqrt(n)); return s*s===n?s:null; }, a=r(v.p), b=r(v.q); return a&&b?Q(a,b):null; };
/* crumple: metres a second into a wall to the average slowing of the cell over the crush, v² ÷ 2d */
T('16·auto4.jolt','16·auto4','metres a second','metres a second each second','the crumple technique',
  (q,c)=>{ if(F_r16auto4(q.v)>40||F_r16auto4(q.v)<4) return null; const d=pk([Q(7,10),Q(1,2),Q(7,20),Q(2,5),Q(4,5),Q(3,5)].filter(d=>OK_r16auto4(qd(qm(q.v,q.v),qm(Q(2),d))))); return d?{d}:null; },
  p=>'that is the speed at which a car meets a rigid wall, and its front crushes '+D_r16auto4(p.d)+' m while the cell stops, taken as a steady stop: find the cell’s average slowing, in metres a second each second',
  (p,x)=>qd(qm(x,x),qm(Q(2),p.d)),
  (p,x)=>V_r16auto4(qd(qm(x,x),qm(Q(2),p.d)),[[qd(qm(x,x),p.d),'the 2 is left out'],[qd(x,qm(Q(2),p.d)),'the speed is not squared'],[qd(qm(x,x),qm(Q(4),p.d)),'the crush is counted twice']]));
/* crumple: metres of crush to the milliseconds the stop lasts at speed v, 2d ÷ v */
T('16·auto4.stop','16·auto4','metres','milliseconds','the crumple technique',
  q=>{ if(F_r16auto4(q.v)>3) return null; const v=pk([14,10,15,20,12,16,8].filter(v=>OK_r16auto4(qd(qm(q.v,Q(2000)),Q(v))))); return v?{v}:null; },
  p=>'that is how far a car’s front crushes as it stops against a wall from '+p.v+' metres a second, taken as a steady stop: find how long the stop lasts, in milliseconds',
  (p,x)=>qd(qm(x,Q(2000)),Q(p.v)),
  (p,x)=>V_r16auto4(qd(qm(x,Q(2000)),Q(p.v)),[[qd(qm(x,Q(1000)),Q(p.v)),'the car is taken to keep its full speed all through the crush'],[qd(qm(x,Q(500)),Q(p.v)),'the average speed is taken as twice the speed, not half'],[qd(qm(x,Q(4000)),Q(p.v)),'the crush is counted there and back']]));
/* pulse: metres a second to the crush needed for a peak slowing, v² ÷ (2ηa) */
T('16·auto4.pulse','16·auto4','metres a second','metres','the pulse technique',
  (q,c)=>{ if(F_r16auto4(q.v)>40||F_r16auto4(q.v)<4) return null; const k=pk([[Q(1),245,25,'a level pulse',Q(1,2)],[Q(1,2),245,25,'a pulse that rises straight to its peak and back',Q(1)],[Q(1),196,20,'a level pulse',Q(1,2)],[Q(1,2),196,20,'a pulse that rises straight to its peak and back',Q(1)]].filter(k=>OK_r16auto4(qd(qm(q.v,q.v),qm(Q(2*k[1]),k[0]))))); return k?{e:k[0],a:k[1],g:k[2],t:k[3],o:k[4]}:null; },
  p=>'that is the speed at which a car meets a wall, and its cell must not pass '+p.g+' g, '+p.a+' metres a second each second; its crash pulse is '+p.t+', with fullness '+qs(p.e)+', and the crush needed is the speed squared over twice the fullness times the peak: find the crush needed, in metres',
  (p,x)=>qd(qm(x,x),qm(Q(2*p.a),p.e)),
  (p,x)=>V_r16auto4(qd(qm(x,x),qm(Q(2*p.a),p.e)),[[qd(qm(x,x),qm(Q(2*p.a),p.o)),'the fullness of the other pulse shape is used'],[qd(qm(x,x),qm(Q(p.a),p.e)),'the 2 is left out'],[qd(qm(x,x),Q(2*p.g)),'the peak is used in g, not metres a second each second']]));
/* ride-down: newtons of belt force cap to the rider's slowing, the cap over the rider's mass */
T('16·auto4.cap','16·auto4','newtons','metres a second each second','the ride-down technique',
  q=>{ if(F_r16auto4(q.v)>30000||F_r16auto4(q.v)<500) return null; const m=pk([75,60,80,50,90,100].filter(m=>OK_r16auto4(qd(q.v,Q(m))))); return m?{m}:null; },
  p=>'that is the force at which a belt’s cap lets its strap pay out, holding a rider of '+p.m+' kg: find the most slowing the belt gives the rider, in metres a second each second',
  (p,x)=>qd(x,Q(p.m)),
  (p,x)=>V_r16auto4(qd(x,Q(p.m)),[[qm(x,Q(p.m)),'the force is multiplied by the mass'],[qd(x,Q(2*p.m)),'the pull is split between the lap and the chest straps'],[qd(x,Q(10*p.m)),'the force is divided by the rider’s weight, which gives g, not metres a second each second']]));
/* ride-down: the rider's slowing to the travel inside the car, v² ÷ 2a less the crush */
T('16·auto4.travel','16·auto4','metres a second each second','metres','the ride-down technique',
  (q,c)=>{ if(F_r16auto4(q.v)>1000) return null; const k=pk([[14,Q(7,10)],[14,Q(1,2)],[10,Q(2,5)],[12,Q(3,5)],[15,Q(1,2)]].filter(([v,d])=>{ const r=sub_r16auto4(qd(Q(v*v),qm(Q(2),q.v)),d); return r.p>0&&OK_r16auto4(r); })); return k?{v:k[0],d:k[1]}:null; },
  p=>'that is the most slowing a belt gives a rider in a car that meets a wall at '+p.v+' metres a second and crushes '+D_r16auto4(p.d)+' m; the rider’s stopping distance is the speed squared over twice the slowing, and the crush is part of it: find how far the rider travels forward inside the car, in metres',
  (p,x)=>sub_r16auto4(qd(Q(p.v*p.v),qm(Q(2),x)),p.d),
  (p,x)=>V_r16auto4(sub_r16auto4(qd(Q(p.v*p.v),qm(Q(2),x)),p.d),[[qd(Q(p.v*p.v),qm(Q(2),x)),'the crush is not taken off'],[sub_r16auto4(qd(Q(p.v*p.v),x),p.d),'the 2 is left out'],[qa(qd(Q(p.v*p.v),qm(Q(2),x)),p.d),'the crush is added, not taken off']]));
/* airbag: metres of gap to the milliseconds before an unbelted rider closes it, from rest at slowing a: √(2x ÷ a) */
T('16·auto4.gap','16·auto4','metres','milliseconds','the airbag technique',
  (q,c)=>{ if(F_r16auto4(q.v)>2) return null; const a=pk([100,125,160,200,250,90,140,180].filter(a=>{ const t=rt_r16auto4(qd(qm(q.v,Q(2)),Q(a))); return t&&OK_r16auto4(qm(t,Q(1000))); })); return a?{a,t:rt_r16auto4(qd(qm(q.v,Q(2)),Q(a)))}:null; },
  p=>'that is the gap between a rider with no belt and the wheel, in a car slowing steadily at '+p.a+' metres a second each second; the rider moves forward inside the car from rest as ½ × slowing × time²: find the time to close the gap, in milliseconds',
  (p,x)=>qm(p.t,Q(1000)),
  (p,x)=>V_r16auto4(qm(p.t,Q(1000)),[[qm(qd(qm(x,Q(2)),Q(p.a)),Q(1000)),'the square root is not taken'],[qm(p.t,Q(500)),'the half is put under the root twice'],[qm(qd(x,Q(p.a)),Q(1000)),'the gap is divided by the slowing as if it were a speed'],[qm(p.t,Q(2000)),'the time is doubled for there and back']]));
/* airbag: milliseconds until the gap closes to the milliseconds the sensor has, less the bag's fill time */
T('16·auto4.fire','16·auto4','milliseconds','milliseconds','the airbag technique',
  (q,c)=>{ const f=pk([30,25,20].filter(f=>F_r16auto4(q.v)>f+5&&F_r16auto4(q.v)<=1000&&OK_r16auto4(sub_r16auto4(q.v,Q(f))))); return f?{f}:null; },
  p=>'that is how long a rider takes to close the gap to the wheel in a crash, and the airbag takes '+p.f+' milliseconds to fill: find how long the crash sensor has to fire the bag, in milliseconds',
  (p,x)=>sub_r16auto4(x,Q(p.f)),
  (p,x)=>V_r16auto4(sub_r16auto4(x,Q(p.f)),[[qa(x,Q(p.f)),'the fill time is added'],[x,'the fill time is forgotten'],[sub_r16auto4(x,Q(2*p.f)),'the fill time is taken off twice'],[Q(p.f),'the fill time is given as the deadline']]),{par:1});
/* rating: metres a second of each car to the speed the lighter car loses in a head-on meeting, v × 2M ÷ (m + M) */
T('16·auto4.meet','16·auto4','metres a second','metres a second','the rating technique',
  (q,c)=>{ if(F_r16auto4(q.v)>40) return null; const k=pk([[1000,2000],[1000,1500],[1200,1800],[1000,3000],[800,1200],[1500,2500]].filter(([m,M])=>OK_r16auto4(qm(q.v,Q(2*M,m+M))))); return k?{m:k[0],M:k[1]}:null; },
  p=>'that is the speed of each of two cars, of '+p.m.toLocaleString('en-US')+' kg and '+p.M.toLocaleString('en-US')+' kg, that meet head on and move off together: find the speed the lighter car loses, in metres a second',
  (p,x)=>qm(x,Q(2*p.M,p.m+p.M)),
  (p,x)=>V_r16auto4(qm(x,Q(2*p.M,p.m+p.M)),[[x,'the meeting is taken as a rigid wall, which takes only its own speed'],[qm(x,Q(2*p.m,p.m+p.M)),'the heavier car’s loss is given'],[qm(x,Q(p.M-p.m,p.m+p.M)),'the speed the pair moves off at is given']]));
//@src
S('16·auto4.s_test','16·auto4','metres a second','a crash test',()=>{ const n=pk([10,12,14,15,16,20]), w=pk(WHO); return {v:Q(n),story:w+' runs a hatchback into a rigid concrete wall in a test hall at '+AT()+' at '+n+' metres a second.'}; });
S('16·auto4.s_belt','16·auto4','newtons','a belt’s force cap',()=>{ const n=pk([4000,4500,5000,6000,7500]), w=pk(WHO); return {v:Q(n),story:w+' reads at '+AT()+' that a belt’s force cap lets the strap pay out at '+n.toLocaleString('en-US')+' newtons.'}; });
