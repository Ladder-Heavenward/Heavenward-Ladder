/* 12·auto6 How Does a Long Bus Fit Round a Corner? (road vehicles, rung 12). Techniques: bend, pusher, sweep, tail-swing, tilt.
   Numbers only from the page: the ring 12.5 m and 5.3 m; drawn sweeps 11.6 − 6.1 and 12.4 − 5.4; a back corner 3.5 m (or 2.5 m)
   behind the back axle, turning on an 8 m radius, at 3 m/s; an empty double-decker 120 kN with its balance point 1.1 m up, 40 kN on the
   top deck 3.0 m up, track 2.1 m, test slope 0.53. Other radii, heights and tracks are made-up cases, said as such.
   No link: the bend technique's cuts are read off a scale drawing (their working waits for rung 18's square-corner rule); the pusher
   technique sorts which section pushes and how the joint is held, with no amount to carry. */
//@nl
const DS_n_r12auto6=v=>{ for(let k=0;k<=4;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const W3_r12auto6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* tilt: half the track over the loaded balance point's height, the slope a bus stands at by the tip rule */
nl('12·auto6.tilt',{cite:'the tilt technique',mk:()=>({t:pick([Q(21,10),Q(2),Q(12,5),Q(5,2)])}),
  say:(p,x,nm)=>'a double-decker’s loaded balance point is '+nm+' m up and its track is '+DS_n_r12auto6(p.t)+' m; give half its track over that height, the steepest rise over run it stands on before it tips',
  f:(x,p)=>qpos(x)&&qlt(Q(1,2),x)&&qlt(x,Q(4))?qd(qd(p.t,Q(2)),x):null,
  w:(x,p)=>W3_r12auto6(qd(qd(p.t,Q(2)),x),[['the whole track is set over the height',qd(p.t,x)],['the height is set over half the track',qd(x,qd(p.t,Q(2)))],['the track is halved twice',qd(qd(p.t,Q(4)),x)]]),
  ln:(x,p,r)=>'half track ÷ height = '+qs(qd(p.t,Q(2)))+' ÷ '+qs(x)+' = '+r});
/* sweep: the band a bus covers is the outer corner's radius less the inner back wheel's */
nl('12·auto6.band',{cite:'the sweep technique',mk:()=>({o:pick([Q(25,2),Q(12),Q(58,5),Q(62,5)])}),
  say:(p,x,nm)=>'in a full turn a bus’s outer front corner traces a circle '+DS_n_r12auto6(p.o)+' m in radius and its inner back wheel one '+nm+' m in radius round the same middle; give the width of the band it sweeps, in metres',
  f:(x,p)=>qpos(x)&&qlt(Q(2),x)&&qlt(x,p.o)?qsub(p.o,x):null,
  w:(x,p)=>W3_r12auto6(qsub(p.o,x),[['the circles’ widths across are taken, doubling the band',qm(qsub(p.o,x),Q(2))],['the radii are added',qa(p.o,x)],['the inner radius is given as the band',x]]),
  ln:(x,p,r)=>'band = '+qs(p.o)+' − '+qs(x)+' = '+r});
sd('12·auto6.counts','12·auto6','heights and radii in metres',()=>pick([Q(3,2),Q(5,3),Q(7,5),Q(4,3),Q(2),Q(53,10),Q(27,5),Q(61,10),Q(6)]));
//@st
const DS_r12auto6=v=>{ for(let k=0;k<=4;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const V3_r12auto6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* tail-swing: forward speed to the back corner's sideways speed, speed × overhang ÷ radius */
T('12·auto6.tail','12·auto6','metres a second','metres a second','the tail-swing technique',
  q=>{ const c=pk([[Q(7,2),8],[Q(5,2),8],[Q(3),8],[Q(5,2),10],[Q(3),12],[Q(2),8],[Q(3),10]].filter(([o,R])=>qf(q.v)<=8&&nice(qm(q.v,qd(o,Q(R)))))); return c?{o:c[0],R:c[1]}:null; },
  p=>'that is the forward speed of a bus pulling away on full lock; its back corner is '+DS_r12auto6(p.o)+' m behind the back axle, which turns on a radius of '+p.R+' m, and a place behind the axle moves outward at the speed times its distance behind over the radius: find the back corner’s sideways speed in metres a second',
  (p,x)=>qm(x,qd(p.o,Q(p.R))),
  (p,x)=>V3_r12auto6(qm(x,qd(p.o,Q(p.R))),[[qm(x,p.o),'the radius is left out'],[qm(x,qd(Q(p.R),p.o)),'the distance and the radius are swapped'],[x,'the corner is taken to swing out at the bus’s own speed'],[qm(x,qd(p.o,Q(2*p.R))),'the radius is taken as the circle’s width across']]));
/* sweep: the outer corner's radius to the band, less the inner back wheel's radius */
T('12·auto6.sweep','12·auto6','metres','metres','the sweep technique',
  (q,c)=>{ const r=pk([Q(53,10),Q(27,5),Q(61,10),Q(6)].filter(r=>{ const g=qa(q.v,qn(r)); return g.p>0&&qf(q.v)<=14&&nice(g); })); return r?{r}:null; },
  p=>'that is the radius of the circle a bus’s outer front corner traces in a full turn; its inner back wheel traces a circle '+DS_r12auto6(p.r)+' m in radius round the same middle: find the width of the band it sweeps, in metres',
  (p,x)=>qa(x,qn(p.r)),
  (p,x)=>V3_r12auto6(qa(x,qn(p.r)),[[qa(x,p.r),'the radii are added'],[qm(qa(x,qn(p.r)),Q(2)),'the circles’ widths across are taken, doubling the band'],[p.r,'the inner circle’s radius is given as the band']]),{par:1});
/* tilt: the top deck's load to the loaded balance point's height, by turning effects about the road */
T('12·auto6.load','12·auto6','kilonewtons','metres','the tilt technique',
  (q,c)=>{ const m=pk([[120,Q(11,10),Q(3)],[120,Q(1),Q(3)],[100,Q(1),Q(3)],[150,Q(1),Q(3)]].filter(([W,h,H])=>{ const v=qd(qa(qm(Q(W),h),qm(q.v,H)),qa(Q(W),q.v)); return qf(q.v)<=200&&nice(v); })); return m?{W:m[0],h:m[1],H:m[2]}:null; },
  p=>'that is the weight standing in for riders on a double-decker’s top deck, its balance point '+DS_r12auto6(p.H)+' m up; the empty bus weighs '+p.W+' kN with its balance point '+DS_r12auto6(p.h)+' m up, and the loaded balance point is the sum of the turning effects about the road over the whole weight: find its height in metres',
  (p,x)=>qd(qa(qm(Q(p.W),p.h),qm(x,p.H)),qa(Q(p.W),x)),
  (p,x)=>{ const r=qd(qa(qm(Q(p.W),p.h),qm(x,p.H)),qa(Q(p.W),x)); return V3_r12auto6(r,[[qd(qa(p.h,p.H),Q(2)),'the two heights are averaged, whatever the weights'],[qd(qa(qm(Q(p.W),p.h),qm(x,p.H)),Q(p.W)),'the sum is divided by the empty weight alone'],[p.H,'the load’s own height is given'],[qd(qa(qm(Q(p.W),p.h),qm(x,p.H)),x),'the sum is divided by the load alone']]); });
//@src
const DS_s_r12auto6=v=>{ for(let k=0;k<=4;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
S('12·auto6.s_deck','12·auto6','kilonewtons','a tilt test',()=>{ const n=pk([24,30,40,60,80]), w=pk(WHO); return {v:Q(n),story:w+' loads weights on a double-decker’s top deck for a tilt test at '+AT()+': '+n+' kN in all.'}; });
S('12·auto6.s_pull','12·auto6','metres a second','a bus pulling away',()=>{ const n=pk([2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' pulls a bus away from a stop at '+AT()+' at '+n+' m/s.'}; });
S('12·auto6.s_ring','12·auto6','metres','a turning test',()=>{ const n=pk([Q(123,10),Q(62,5),Q(58,5),Q(25,2),Q(57,5),Q(12)]), w=pk(WHO); return {v:n,story:w+' drives a bus round a full circle at '+AT()+': its outer front corner traces a circle '+DS_s_r12auto6(n)+' m in radius.'}; });
