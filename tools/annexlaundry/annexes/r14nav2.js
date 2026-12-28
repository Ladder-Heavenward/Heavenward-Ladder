/* 14·nav2 Can a Gentle Push Move Something in Space? (orbits and space traffic, rung 14). Techniques: hover, blow-out,
   sail-steering, gravity-tow. Numbers only from the page: a hovering mirror craft about 1.5 g on each square metre (half that for a
   black surface); the push ratio goes as one over the grain's size and its density, 1 at about 0.29 μm for 2000 kg a cubic metre, and
   a grain shed from a moving body leaves at a half, twice the size; a mirror sail's push F c² along its facing line, along the path
   F c² s; the tow G m ÷ d², the shift ½at² while towing and a·t·T after, 10 years of tow and 15 of coast. Other sizes, densities,
   sail pushes, distances and times are made-up cases.
   No link: the best tilt, s = 1 ÷ √3, is not exact; the push at a given tilt carries the technique. */
//@nl
const W_r14nav2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* blow-out: a grain x times the size whose push ratio is 1 has push ratio 1 ÷ x */
nl('14·nav2.ratio',{cite:'the blow-out technique',mk:()=>({}),
  say:(p,x,nm)=>'a dust grain is '+nm+' times the size of a grain of the same stuff whose push ratio, light’s push over the Sun’s pull, is 1; give its push ratio',
  f:x=>qpos(x)&&!qe(x,Q(1))?qd(Q(1),x):null,
  w:x=>W_r14nav2(qd(Q(1),x),[['the ratio is taken to grow with the size',x],['the push is taken to go with the size, not its shadow, against the volume',qd(Q(1),qm(x,x))],['the push is taken not to grow with the shadow at all',qd(Q(1),qm(x,qm(x,x)))]]),
  ln:(x,p,r)=>'push goes as s², pull as s³, so the ratio goes as 1/s: 1 ÷ '+qs(x)+' = '+r});
/* gravity-tow: the tow at x times the distance, as one over the distance squared */
nl('14·nav2.tow',{cite:'the gravity-tow technique',mk:()=>({}),
  say:(p,x,nm)=>'a towing craft hovers '+nm+' times as far from an asteroid’s centre as before; give the share of the old tow it now gives each kilogram of the asteroid',
  f:x=>qpos(x)&&!qe(x,Q(1))?qd(Q(1),qm(x,x)):null,
  w:x=>W_r14nav2(qd(Q(1),qm(x,x)),[['the tow is taken to fall as one over the distance',qd(Q(1),x)],['the tow is taken to grow with the distance squared',qm(x,x)],['the distance is cubed',qd(Q(1),qm(x,qm(x,x)))]]),
  ln:(x,p,r)=>'G m ÷ d²: 1 ÷ '+qs(x)+'² = '+r});
sd('14·nav2.sizes','14·nav2','sizes and distances, as multiples',()=>pick([2,3,4,5,10,Q(1,2),Q(1,3),Q(3,2),Q(5,2)]));
//@st
const V_r14nav2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!nice(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* hover: square metres of mirror to grams the whole craft may have, 1.5 g each square metre */
T('14·nav2.hover','14·nav2','square metres','grams','the hover technique',
  q=>q.v.p>0&&qf(q.v)<=40000&&nice(qm(q.v,Q(3,2)))?{}:null,
  ()=>'that is the area of a mirror facing the Sun on a craft meant to hover, and a mirror craft balances the Sun’s pull at about 1.5 g on each square metre, at any distance: find the most the whole craft may weigh, in grams',
  (p,x)=>qm(x,Q(3,2)),
  (p,x)=>V_r14nav2(qm(x,Q(3,2)),[[qm(x,Q(3,4)),'the mirror’s doubling is left out, as for a black surface'],[qm(x,Q(3)),'the doubling is counted twice'],[qd(Q(3,2),x),'the loading is divided by the area'],[qm(x,Q(80)),'ordinary paper’s 80 g a square metre is used']]));
/* blow-out: micrometres to micrometres, the size where a grain leaves, for another density or a grain shed from a moving body */
T('14·nav2.size','14·nav2','micrometres','micrometres','the blow-out technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>50) return null; const c=pk([[1000,1],[4000,1],[2500,1],[2000,2],[1000,2],[4000,2],[3000,2]].filter(([d,m])=>nice(qm(q.v,Q(2000*m,d))))); return c?{d:c[0],m:c[1]}:null; },
  p=>'that is the size at which grains of rock 2000 kg a cubic metre have a push ratio of 1; the ratio goes as one over the size and the density'+(p.d===2000?'':', and these grains are '+p.d.toLocaleString('en-US')+' kg a cubic metre')+(p.m===2?', and they are shed from a comet already moving fast, so they leave once the ratio passes a half':'')+': find the size below which they are blown out, in micrometres',
  (p,x)=>qm(x,Q(2000*p.m,p.d)),
  (p,x)=>V_r14nav2(qm(x,Q(2000*p.m,p.d)),[[qm(x,Q(p.d*p.m,2000)),'the density ratio is turned over'],[qm(x,Q(2000,p.d*p.m)),'the half is used the wrong way, halving the size'],[qm(x,Q(2000,p.d)),'the shedding from a moving body is left out'],[qm(x,Q(p.m)),'the density is left out']]));
/* sail-steering: newtons of full-on push to newtons along the path, F c² s */
T('14·nav2.tilt','14·nav2','newtons','newtons','the sail-steering technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[Q(1,2),Q(3,4),null],[Q(3,5),Q(16,25),Q(4,5)],[Q(4,5),Q(9,25),Q(3,5)]].filter(([s,c2])=>nice(qm(q.v,qm(c2,s))))); return c?{s:c[0],c2:c[1],c:c[2]}:null; },
  p=>'that is the push of a mirror sail facing the Sun full on; it is tilted so its facing line has a share '+qs(p.s)+' along its path and the rest toward the Sun, the squares of the two shares making 1: find the push along its path, in newtons',
  (p,x)=>qm(x,qm(p.c2,p.s)),
  (p,x)=>V_r14nav2(qm(x,qm(p.c2,p.s)),[[p.c?qm(x,qm(p.c,p.s)):null,'the share toward the Sun is counted once, not twice'],[qm(x,p.s),'the sail is taken to catch the full light whatever its tilt'],[qm(x,p.c2),'the whole push along the facing line is given'],[qm(x,qm(qa(Q(1),qn(p.s)),p.s)),'the share toward the Sun is taken as 1 less the share along the path']]));
/* gravity-tow: kilometres shifted while towing to kilometres shifted when towed k times as long, ½at² */
T('14·nav2.longer','14·nav2','kilometres','kilometres','the gravity-tow technique',
  q=>{ if(!(q.v.p>0)) return null; const k=pk([Q(2),Q(3),Q(3,2),Q(1,2)].filter(k=>nice(qm(q.v,qm(k,k))))); return k?{k}:null; },
  p=>'that is how far a craft’s gentle tow shifts an asteroid from rest while it tows; the same tow kept up '+(qe(p.k,Q(2))?'twice':qe(p.k,Q(1,2))?'half':qs(p.k)+' times')+' as long: find the shift while towing, in kilometres',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r14nav2(qm(x,qm(p.k,p.k)),[[qm(x,p.k),'the shift is taken to grow with the time'],[qm(x,qm(p.k,qm(p.k,p.k))),'the time is cubed'],[qd(x,qm(p.k,p.k)),'the square is turned the wrong way']]));
/* gravity-tow: kilometres shifted while towing for t years to the whole shift after T more years of coast, x(1 + 2T/t) */
T('14·nav2.drift','14·nav2','kilometres','kilometres','the gravity-tow technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[10,15],[5,10],[10,5],[4,6],[5,20],[2,3]].filter(([t,T])=>nice(qm(q.v,Q(t+2*T,t))))); return c?{t:c[0],T:c[1]}:null; },
  p=>'that is how far an asteroid shifts from rest during '+p.t+' years of steady tow, half its acceleration times the time squared; then it coasts '+p.T+' more years at the speed it gained: find the whole shift, in kilometres',
  (p,x)=>qm(x,Q(p.t+2*p.T,p.t)),
  (p,x)=>V_r14nav2(qm(x,Q(p.t+2*p.T,p.t)),[[qm(x,Q(p.t+p.T,p.t)),'the speed gained is taken as half its true size'],[qm(x,Q(2*p.T,p.t)),'the shift while towing is left out'],[qm(x,Q(p.t*p.t+p.T*p.T,p.t*p.t)),'the coast is taken to grow as the time squared too']]));
//@src
S('14·nav2.s_sail','14·nav2','newtons','a vast mirror sail',()=>{ const n=pk([8,16,32,40,80]), w=pk(WHO); return {v:Q(n),story:w+' works on a design for a vast mirror sail at '+AT()+': facing the Sun full on it is pushed with '+n+' newtons.'}; });
S('14·nav2.s_mirror','14·nav2','square metres','a hovering craft’s mirror',()=>{ const n=pk([100,400,1000,2000,10000]), w=pk(WHO); return {v:Q(n),story:w+' sketches a craft to hover on sunlight at '+AT()+', with a mirror of '+n.toLocaleString('en-US')+' square metres.'}; });
S('14·nav2.s_tow','14·nav2','kilometres','an asteroid nudged aside',()=>{ const n=pk([400,800,1000,1700]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' how far a gentle tow shifts an asteroid while it tows: '+n.toLocaleString('en-US')+' kilometres.'}; });
S('14·nav2.s_grain','14·nav2','micrometres','the size dust is blown out at',()=>{ const n=pk([[Q(29,100),'0.29'],[Q(3,10),'0.3']]), w=pk(WHO); return {v:n[0],story:w+' reads in a table at '+AT()+' that grains of rock 2000 kg a cubic metre have a push ratio of 1 at a radius of '+n[1]+' micrometres.'}; });
