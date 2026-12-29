/* 21·phys6 How Do You See Under the Ground? (physics, rung 21). Techniques: quake-slab, stripe-clock, frozen-dip, slab, widening,
   radar-echo, bent-line, flattening, swing-back, depth, arc-depth. Numbers only from the page: slope = rise over run, the dip the
   angle with that tangent; spreading rate = distance ÷ age, km a million years being mm a year; tan I = 2 tan λ; +3.08 gravity
   steps a metre for height, −1.12 a metre for the slab; radar speed 0.3 ÷ √ε metres a billionth of a second, ε = 4 dry sand, 25
   wet; h = v₁tᵢ ÷ (2 cos θ) with sin θ = v₁/v₂; t² = t₀² + x²/v² (1 s and 1.25 s); plotted slope tan β = sin α; thickness = speed
   × half the echo time (1800 and 2600 m/s); top delay h(1/600 − 1/2000); depth along a stretch L cos I. Speed pairs with sines 3/5
   and 4/5, ε = 9 and 16, the other times and slants are made-up exact cases.
   No link: the widening technique's seeming resistance carries 2π; the arc-depth factor F = (2/β) tan(β/2) is never exact, so only
   the straight stretch is linked. */
//@nl
const W3_r21phys6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21phys6=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* quake-slab: quakes d km deeper over a run of R km inland: the slope, the tangent of the plate's dip */
nl('21·phys6.slab',{cite:'the quake-slab technique',mk:()=>({R:pick([50,60,80,100,120,200,300,400])}),
  say:(p,x,nm)=>'under an island arc the line through the quake depths goes '+nm+' km deeper over '+p.R+' km farther inland from the trench; give the tangent of the angle at which the plate sinks',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)||x.p>700*x.q) return null; const r=qd(x,Q(p.R)); return ok_r21phys6(r)?r:null; },
  w:(x,p)=>W3_r21phys6(qd(x,Q(p.R)),[['run over rise is taken',qd(Q(p.R),x)],['the rise is halved, as if it were measured both ways',qd(x,Q(2*p.R))],['the rise is given as the slope, the run left out',x]]),
  ln:(x,p,r)=>'tan(dip) = '+qs(x)+' ÷ '+p.R+' = '+r});
/* stripe-clock: an edge d km from the ridge where the field flipped a million years ago spreads d ÷ a km a million years = mm a year */
nl('21·phys6.spread',{cite:'the stripe-clock technique',mk:()=>pick([[Q(1,2),'half a million'],[Q(1),'one million'],[Q(2),'2 million'],[Q(3),'3 million'],[Q(4),'4 million'],[Q(3,2),'1.5 million']]).concat([]),
  say:(p,x,nm)=>'a stripe edge on the sea floor lies '+nm+' km from the ridge, matched to a flip of the field '+p[1]+' years ago; give the spreading rate on that side, in millimetres a year',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(x,p[0]); return ok_r21phys6(r)?r:null; },
  w:(x,p)=>W3_r21phys6(qd(x,p[0]),[['the age is set over the distance',qd(p[0],x)],['the rate is doubled for both sides',qm(qd(x,p[0]),Q(2))],['the rate is given in centimetres a year, ten times too small',qd(qd(x,p[0]),Q(10))]]),
  ln:(x,p,r)=>qs(x)+' km ÷ '+qs(p[0])+' million years = '+r+' mm a year'});
/* frozen-dip: tan λ = ½ tan I */
nl('21·phys6.lat',{cite:'the frozen-dip technique',mk:()=>({}),
  say:(p,x,nm)=>'the field frozen in an old lava flow dips below level at an angle whose tangent is '+nm+'; give the tangent of the latitude where it cooled',
  f:x=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(x,Q(2)); return ok_r21phys6(r)?r:null; },
  w:x=>W3_r21phys6(qd(x,Q(2)),[['the tangent is doubled, the dipole rule turned round',qm(x,Q(2))],['the dip’s tangent is taken as the latitude’s',x],['the 2 sin λ is read as a 2 on the cosine',qm(x,Q(1,4))]]),
  ln:(x,p,r)=>'tan λ = ½ × '+qs(x)+' = '+r});
/* slab: carried h m up and reading d steps less, add 3.08 h for height, take 1.12 h for the slab: 1.96 h − d */
nl('21·phys6.left',{cite:'the slab technique',mk:()=>({d:pick([5,10,20,30,40,70])}),
  say:(p,x,nm)=>'a gravity meter carried from a base station onto a hill '+nm+' m higher reads '+p.d+' gravity steps less; adding 3.08 steps a metre for height and taking away 1.12 a metre for the slab of rock, give the gravity steps left over',
  f:(x,p)=>{ const h=wh(x); if(!(h>0)||h%5) return null; const r=qa(Q(49*h,25),Q(-p.d)); return ok_r21phys6(r)?r:null; },
  w:(x,p)=>{ const h=wh(x); return W3_r21phys6(qa(Q(49*h,25),Q(-p.d)),[['the slab is not taken away',qa(Q(77*h,25),Q(-p.d))],['the slab is added along with the height',qa(Q(105*h,25),Q(-p.d))],['the reading’s drop is added, not taken away',qa(Q(49*h,25),Q(p.d))]]); },
  ln:(x,p,r)=>'−'+p.d+' + 3.08 × '+qs(x)+' − 1.12 × '+qs(x)+' = '+r});
/* swing-back: a layer plotted with slope s = sin α; over a run of x m the true layer goes x tan α deeper (exact on a right triangle) */
nl('21·phys6.swing',{cite:'the swing-back technique',mk:()=>pick([[Q(3,5),Q(3,4),Q(4,5),'3/5'],[Q(4,5),Q(4,3),Q(3,5),'4/5'],[Q(5,13),Q(5,12),Q(12,13),'5/13'],[Q(12,13),Q(12,5),Q(5,13),'12/13'],[Q(8,17),Q(8,15),Q(15,17),'8/17']]),
  say:(p,x,nm)=>'on an echo section a slanting layer plots with slope '+p[3]+', and the plotted slope is the sine of the true slant; give how much deeper the true layer goes over '+nm+' m of run, in metres',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qm(x,p[1]); return ok_r21phys6(r)?r:null; },
  w:(x,p)=>W3_r21phys6(qm(x,p[1]),[['the plotted slope is taken as the true one',qm(x,p[0])],['the cosine of the slant is used',qm(x,p[2])],['the tangent is turned over',qd(x,p[1])]]),
  ln:(x,p,r)=>'sin α = '+p[3]+', tan α = '+qs(p[1])+': '+qs(x)+' × '+qs(p[1])+' = '+r});
sd('21·phys6.counts','21·phys6','survey readings: depths, distances, heights and slopes',()=>pick([pick([70,140,210,280,350]),pick([15,25,40,50,75,100]),pick([3,4,6,8,12,16,30,40]),pick([Q(3,2),Q(4,3),2,3]),pick([19,25,44,49,65,50])]));
//@st
const OK_r21phys6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21phys6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21phys6(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21phys6=a=>a.p/a.q;
/* radar-echo: echo time in billionths of a second to depth, c/√ε × t/2 with c = 0.3 m a billionth */
T('21·phys6.radar','21·phys6','nanoseconds','metres','the radar-echo technique',
  q=>{ const e=pk([[4,2,'dry sand'],[9,3,'damp ground'],[16,4,'damper ground'],[25,5,'wet sand']].filter(([E,s])=>F_r21phys6(q.v)>=2&&F_r21phys6(q.v)<=400&&OK_r21phys6(qm(q.v,Q(3,20*s)),'metres'))); return e?{e:e[0],s:e[1],g:e[2]}:null; },
  p=>'that is the time a radar pulse takes to come back from a buried pipe, through '+p.g+' with a gap factor of '+p.e+'; radio waves go 0.3 m a nanosecond in empty space, slower by the square root of the gap factor, and the pulse goes there and back: find the depth in metres',
  (p,x)=>qm(x,Q(3,20*p.s)),
  (p,x)=>V_r21phys6(qm(x,Q(3,20*p.s)),'metres',[[qm(x,Q(3,10*p.s)),'the time is not halved for there and back'],[qm(x,Q(3,20*p.e)),'the speed is divided by the gap factor, not its square root'],[qm(x,Q(3,20)),'the speed in empty space is used'],[qm(x,Q(3*p.s,20)),'the square root is multiplied, not divided']]));
/* bent-line: the later line's time at x = 0 to the top layer's thickness, v₁tᵢ ÷ (2 cos θ), sin θ = v₁/v₂ */
T('21·phys6.layer','21·phys6','seconds','metres','the bent-line technique',
  q=>{ const c=pk([[600,1000,Q(4,5)],[900,1500,Q(4,5)],[1200,2000,Q(4,5)],[800,1000,Q(3,5)],[1200,1500,Q(3,5)],[1600,2000,Q(3,5)]].filter(([a,b,co])=>F_r21phys6(q.v)>=0.001&&F_r21phys6(q.v)<=2&&OK_r21phys6(qd(qm(q.v,Q(a)),qm(Q(2),co)),'metres'))); return c?{a:c[0],b:c[1],co:c[2]}:null; },
  p=>'that is where the later line of first arrivals meets the time axis, over a top layer that carries sound at '+p.a+' m/s on rock that carries it at '+p.b+' m/s; the skimming slant has sine '+p.a+'/'+p.b+' = '+qs(Q(p.a,p.b))+', and the thickness is v₁tᵢ ÷ (2 cos θ): find it in metres',
  (p,x)=>qd(qm(x,Q(p.a)),qm(Q(2),p.co)),
  (p,x)=>V_r21phys6(qd(qm(x,Q(p.a)),qm(Q(2),p.co)),'metres',[[qd(qm(x,Q(p.a)),Q(2)),'the cosine is left out'],[qd(qm(x,Q(p.a)),qm(Q(2),qd(Q(p.a),Q(p.b)))),'the sine is used for the cosine'],[qd(qm(x,Q(p.b)),qm(Q(2),p.co)),'the rock’s speed is used, not the top layer’s'],[qm(qm(x,Q(p.a)),p.co),'the cosine and the 2 are put on top']]));
/* flattening: spread x with echo times t₀ and t to the speed, x ÷ √(t² − t₀²), exact on a 3-4-5 triangle */
T('21·phys6.flat','21·phys6','metres','metres a second','the flattening technique',
  q=>{ const c=pk([[Q(1),Q(5,4),Q(3,4),'1','1.25'],[Q(4,5),Q(1),Q(3,5),'0.8','1'],[Q(3,5),Q(1),Q(4,5),'0.6','1'],[Q(2),Q(5,2),Q(3,2),'2','2.5'],[Q(6,5),Q(3,2),Q(9,10),'1.2','1.5']].filter(c=>F_r21phys6(q.v)>=100&&F_r21phys6(q.v)<=6000&&OK_r21phys6(qd(q.v,c[2]),'metres a second')&&F_r21phys6(qd(q.v,c[2]))>=300&&F_r21phys6(qd(q.v,c[2]))<=8000)); return c?{t0:c[3],t:c[4],s:c[2],a:c[0],b:c[1]}:null; },
  p=>'that is the spread between a source and a listener over a flat layer whose echo comes at '+p.t0+' s straight down and at '+p.t+' s across that spread; by t² = t₀² + x²/v², find the speed in metres a second',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r21phys6(qd(x,p.s),'metres a second',[[qd(x,qa(p.b,qm(p.a,Q(-1)))),'the times are taken off each other, not their squares'],[qd(x,p.b),'the later time alone is used'],[qd(x,qm(p.s,p.s)),'the square root is not taken'],[qd(qm(x,Q(2)),p.s),'the spread is doubled for there and back']]));
/* depth: an echo time there and back through a layer to its thickness, speed × half the time */
T('21·phys6.depth','21·phys6','seconds','metres','the depth technique',
  q=>{ const v=pk([1800,2600,2000,2400,3000,1500].filter(v=>F_r21phys6(q.v)>=0.01&&F_r21phys6(q.v)<=4&&OK_r21phys6(qm(q.v,Q(v,2)),'metres'))); return v?{v}:null; },
  p=>'that is the echo time, there and back, through one layer under a point of a section, and sound runs through the layer at '+p.v+' m/s: find the layer’s thickness in metres',
  (p,x)=>qm(x,Q(p.v,2)),
  (p,x)=>V_r21phys6(qm(x,Q(p.v,2)),'metres',[[qm(x,Q(p.v)),'the time is not halved for there and back'],[qm(x,Q(2*p.v)),'the time is doubled, not halved'],[qm(x,Q(p.v,4)),'the time is halved twice']]));
/* depth: weathered top thickness h to its top delay, h(1/v_w − 1/v_r), in milliseconds */
T('21·phys6.delay','21·phys6','metres','milliseconds','the depth technique',
  q=>{ const c=pk([[600,2000],[500,2000],[800,2400],[600,1800],[500,1500]].filter(([a,b])=>F_r21phys6(q.v)>=1&&F_r21phys6(q.v)<=60&&OK_r21phys6(qm(q.v,qa(Q(1000,a),Q(-1000,b))),'milliseconds'))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the thickness of the slow, weathered top of the ground under a listener, where sound runs at '+p.a+' m/s against '+p.b+' m/s in the rock below; the top delay is the thickness times (1/'+p.a+' − 1/'+p.b+'): find it in milliseconds',
  (p,x)=>qm(x,qa(Q(1000,p.a),Q(-1000,p.b))),
  (p,x)=>V_r21phys6(qm(x,qa(Q(1000,p.a),Q(-1000,p.b))),'milliseconds',[[qm(x,Q(1000,p.a)),'the rock’s time over the same thickness is not taken off'],[qm(x,qa(Q(1000,p.a),Q(1000,p.b))),'the two times are added'],[qm(x,Q(1000,p.b)),'only the rock’s time is used']]));
/* arc-depth: a stretch of hole L m long at a slant I from straight down drops L cos I (taken straight; the arc's F is left out) */
T('21·phys6.drop','21·phys6','metres','metres','the arc-depth technique',
  q=>{ const c=pk([[Q(4,5),'3/5'],[Q(3,5),'4/5'],[Q(12,13),'5/13']].filter(([co])=>F_r21phys6(q.v)>=10&&F_r21phys6(q.v)<=900&&OK_r21phys6(qm(q.v,co),'metres'))); return c?{co:c[0],s:c[1]}:null; },
  p=>'that is the length of one stretch of a steered well, along the hole, slanting from straight down at an angle whose sine is '+p.s+'; taken as straight, the stretch drops its length times the cosine of its slant: find the depth it adds, in metres',
  (p,x)=>qm(x,p.co),
  (p,x)=>V_r21phys6(qm(x,p.co),'metres',[[qm(x,Q(p.s.split('/')[0]*1,p.s.split('/')[1]*1)),'the sine is used, which gives the reach sideways'],[qd(x,p.co),'the length is divided by the cosine'],[x,'the length along the hole is taken as the depth']]));
//@src
S('21·phys6.s_echo','21·phys6','nanoseconds','a radar echo',()=>{ const n=pk([10,20,30,40,60,80]), w=pk(WHO); return {v:Q(n),story:w+' pushes a ground radar over a lawn at '+AT()+', and an echo from a buried pipe comes back after '+n+' nanoseconds.'}; });
S('21·phys6.s_well','21·phys6','metres','a stretch of a well',()=>{ const n=pk([25,30,50,60,65,100,130]), w=pk(WHO); return {v:Q(n),story:w+' logs a steered well at '+AT()+' between two slant readings '+n+' metres apart along the hole.'}; });
