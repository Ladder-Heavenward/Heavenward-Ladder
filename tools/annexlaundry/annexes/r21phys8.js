/* 21·phys8 How Do Pressure Waves Run and Bounce in a Tube or a Bar? (physics, rung 21). Techniques: open-tube, stopped-tube,
   still-point, two-level, valve, squeeze, ringing-pipe. Numbers only from the page: sound 343 m/s in air; an open tube sounds n v/2L,
   from one rung to the next the step (n + 1)/n; a stopped tube the odd multiples of v/4L; still points half a wavelength apart, v = f
   × twice the gap (850 Hz); two booming levels λ/4 − e and 3λ/4 − e (16.0 and 49.5 cm, 512 Hz); a rod clamped at its middle rings with
   wavelength twice its length, v_rod = v_air × 2L ÷ λ_air (dust 9.8 cm apart, rod 1.0 m); c = √(K/ρ), water 1000 kg a cubic metre;
   a pipe stopped at a valve rings with period 4L/c (600 m, 1200 m/s). Other lengths, gaps, speeds and stiffnesses are made-up cases.
   No link: the valve technique's lengths go by twelfth roots of two, and the bubbles' softnesses by 1/K_air, never exact. */
//@nl
const W3_r21phys8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21phys8=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* open-tube: from the n-th note of an open tube's ladder to the next the step is (n + 1)/n */
nl('21·phys8.step',{cite:'the open-tube technique',mk:()=>({}),
  say:(p,x,nm)=>'a horn without valves plays note number '+nm+' of an open tube’s ladder; give the step up to the next note, as a ratio of frequencies',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=11?Q(n+1,n):null; },
  w:x=>{ const n=wh(x); return W3_r21phys8(Q(n+1,n),[['the ratio is turned over',Q(n,n+1)],['the step is taken as one whole multiple added to 1',Q(2)],['the ladder is taken to go up by twos',Q(n+2,n)]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1) ÷ '+qs(x)+' = '+r});
/* stopped-tube: the k-th note up a stopped tube's ladder is the (2k − 1)-th multiple of v/4L */
nl('21·phys8.odd',{cite:'the stopped-tube technique',mk:()=>({}),
  say:(p,x,nm)=>'a tube shut at one end sounds note number '+nm+' of its ladder, counting the lowest as number 1; give which multiple of v/4L it is',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=400?Q(2*k-1):null; },
  w:x=>{ const k=wh(x); return W3_r21phys8(Q(2*k-1),[['every multiple is taken to fit, as in an open tube',k],['the even multiples are taken',2*k],['the next odd multiple is taken',2*k+1]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' − 1 = '+r});
/* two-level: booms at L₁ and L₂ cm: e = (L₂ − L₁)/2 − L₁, the end allowance */
nl('21·phys8.allow',{cite:'the two-level technique',mk:()=>({L:pick([Q(99,2),51,52,60,66,70,80,100])}),
  say:(p,x,nm)=>'a tuning fork over a glass tube standing in water booms loudly with '+nm+' cm of air above the water and again with '+qs(Q(p.L))+' cm; give the end allowance, in centimetres',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const L=Q(p.L), r=qa(qd(qa(L,qn(x)),Q(2)),qn(x)); return r.p>0&&x.p>=4*x.q&&qlt(r,qd(x,Q(2)))&&ok_r21phys8(r)?r:null; },
  w:(x,p)=>{ const L=Q(p.L), h=qd(qa(L,qn(x)),Q(2)); return W3_r21phys8(qa(h,qn(x)),[['the gap between the levels is taken as a quarter wave',qa(qd(qa(L,qn(x)),Q(1)),qn(x))],['the quarter wave is given, not the part beyond the rim',h],['the gap is taken as a whole wave',qa(qd(qa(L,qn(x)),Q(4)),qn(x))]]); },
  ln:(x,p,r)=>'λ/4 = ('+qs(Q(p.L))+' − '+qs(x)+') ÷ 2; e = λ/4 − '+qs(x)+' = '+r});
sd('21·phys8.counts','21·phys8','tube readings: note numbers and column lengths',()=>pick([pick([1,2,3,4,5,6,7,8]),pick([16,17,15,20,21])]));
//@st
const OK_r21phys8=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21phys8=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21phys8(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21phys8=a=>a.p/a.q;
const isq_r21phys8=n=>{ const s=Math.round(Math.sqrt(n)); return n>0&&s*s===n?s:null; };
/* open-tube: a tube open at both ends, L long, sounds n v/2L */
T('21·phys8.open','21·phys8','metres','hertz','the open-tube technique',
  (q,c)=>{ const n=pk([1,2,3,4,5].filter(n=>F_r21phys8(q.v)>=0.05&&F_r21phys8(q.v)<=10&&OK_r21phys8(qd(Q(343*n),qm(Q(2),q.v)),'hertz'))); return n?{n}:null; },
  p=>'that is the length of a pipe open at both ends; sound runs 343 m/s in the air, and a push comes back to itself after one round trip with a flip at each end: find '+(p.n===1?'its lowest note':'note number '+p.n+' of its ladder, n v/2L,')+' in hertz',
  (p,x)=>qd(Q(343*p.n),qm(Q(2),x)),
  (p,x)=>V_r21phys8(qd(Q(343*p.n),qm(Q(2),x)),'hertz',[[qd(Q(343*p.n),x),'the trip is taken one way, not there and back'],[qd(Q(343*p.n),qm(Q(4),x)),'the stopped tube’s v/4L is used'],[qd(Q(343),qm(Q(2),x)),'the lowest note is given for every rung'],[qm(Q(343*p.n),qm(Q(2),x)),'v is multiplied by 2L']].filter((a,i)=>p.n>1||i!==2)));
/* stopped-tube: a tube shut at one end, L long, sounds the odd multiples of v/4L */
T('21·phys8.stopped','21·phys8','metres','hertz','the stopped-tube technique',
  (q,c)=>{ const k=pk([1,2,3,4,5].filter(k=>F_r21phys8(q.v)>=0.05&&F_r21phys8(q.v)<=10&&OK_r21phys8(qd(Q(343*(2*k-1)),qm(Q(4),q.v)),'hertz'))); return k?{k}:null; },
  p=>'that is the length of a pipe shut at one end and open at the other; sound runs 343 m/s in the air, and a push comes back flipped after one round trip and is itself only after two: find '+(p.k===1?'its lowest note':'note number '+p.k+' of its ladder, counting the lowest as 1,')+' in hertz',
  (p,x)=>qd(Q(343*(2*p.k-1)),qm(Q(4),x)),
  (p,x)=>V_r21phys8(qd(Q(343*(2*p.k-1)),qm(Q(4),x)),'hertz',[[qd(Q(343*(2*p.k-1)),qm(Q(2),x)),'the open tube’s v/2L is used'],[qd(Q(343*p.k),qm(Q(4),x)),'every multiple is taken to fit, as in an open tube'],[qd(Q(343*2*p.k),qm(Q(4),x)),'the even multiples are taken'],[qd(Q(343),qm(Q(2),x)),'the open tube’s lowest note is given']]));
/* still-point: still points g cm apart at f hertz: v = f × 2g */
T('21·phys8.still','21·phys8','centimetres','metres a second','the still-point technique',
  q=>{ const f=pk([850,512,440,1000,500,680,1700].filter(f=>F_r21phys8(q.v)>=2&&F_r21phys8(q.v)<=100&&OK_r21phys8(qm(q.v,Q(f,50)),'metres a second')&&F_r21phys8(qm(q.v,Q(f,50)))>=100&&F_r21phys8(qm(q.v,Q(f,50)))<=6000)); return f?{f}:null; },
  p=>'that is the gap between still points of the sound in a long tube driven at a steady '+p.f+' Hz; two equal waves running opposite ways leave still points half a wavelength apart: find the speed of the sound in metres a second',
  (p,x)=>qm(x,Q(p.f,50)),
  (p,x)=>V_r21phys8(qm(x,Q(p.f,50)),'metres a second',[[qm(x,Q(p.f,100)),'the gap is taken as a whole wavelength'],[qm(x,Q(p.f,25)),'the gap is taken as a quarter wavelength'],[qm(x,Q(p.f,200)),'the gap is halved, not doubled']]));
/* two-level: speed in air to speed in a rod L m long clamped at its middle, with dust heaps g cm apart: × 2L ÷ (2g) */
T('21·phys8.rod','21·phys8','metres a second','metres a second','the two-level technique',
  q=>{ const c=pk([[1,Q(49,5),'9.8'],[1,Q(10),'10'],[1,Q(8),'8'],[Q(1,2),Q(5),'5'],[1,Q(25,2),'12.5'],[Q(3,2),Q(14),'14'],[1,Q(7),'7'],[1,Q(5),'5'],[1,Q(4),'4'],[1,Q(16),'16'],[1,Q(20),'20'],[Q(1,2),Q(4),'4']].filter(([L,g])=>F_r21phys8(q.v)>=100&&F_r21phys8(q.v)<=2000&&OK_r21phys8(qd(qm(q.v,qm(Q(100),Q(L))),g),'metres a second')&&F_r21phys8(qd(qm(q.v,qm(Q(100),Q(L))),g))>=1000&&F_r21phys8(qd(qm(q.v,qm(Q(100),Q(L))),g))<=6500)); return c?{L:Q(c[0]),g:c[1],gs:c[2]}:null; },
  p=>'that is the speed of sound in the air of a dusty glass tube; a brass rod '+qs(p.L)+' m long, clamped at its middle, rings with one end in the tube, its wavelength twice its length, and the dust heaps '+p.gs+' cm apart, half the air’s wavelength: find the speed of sound in the rod, in metres a second',
  (p,x)=>qd(qm(x,qm(Q(100),p.L)),p.g),
  (p,x)=>V_r21phys8(qd(qm(x,qm(Q(100),p.L)),p.g),'metres a second',[[qd(qm(x,qm(Q(50),p.L)),p.g),'the gap between heaps is taken as a whole wavelength'],[qd(qm(x,qm(Q(200),p.L)),p.g),'the rod’s wavelength is taken as four times its length'],[qd(qm(x,p.g),qm(Q(100),p.L)),'the ratio is turned over']]));
/* squeeze: squeeze stiffness in gigapascals to sound's speed, √(K/ρ), for an exact case */
T('21·phys8.speed','21·phys8','gigapascals','metres a second','the squeeze technique',
  (q,c)=>{ const r=pk([1000,900,1250,1600,2500,4000,8000].filter(r=>{ if(F_r21phys8(q.v)<0.1||F_r21phys8(q.v)>500) return false; const t=qm(q.v,Q(1000000000,r)); if(t.q!==1) return false; const s=isq_r21phys8(t.p); return s&&OK_r21phys8(Q(s),'metres a second'); })); if(!r) return null; return {r,s:Q(isq_r21phys8(qm(q.v,Q(1000000000,r)).p))}; },
  p=>'that is the squeeze stiffness of a material whose density is '+p.r.toLocaleString('en-US')+' kg a cubic metre; sound runs in it at the square root of the stiffness over the density: find that speed in metres a second',
  (p,x)=>p.s,
  (p,x)=>V_r21phys8(p.s,'metres a second',[[qd(qm(p.s,p.s),Q(1000)),'the square root is not taken, and the stiffness over the density is read in thousands'],[Q(isq_r21phys8(qm(x,Q(1000000000,1000)).p)||1),'water’s density, 1000, is used whatever the material'],[qd(p.s,Q(2)),'the speed is halved, as if for there and back'],[qm(p.s,Q(2)),'the speed is doubled, as if for there and back']]));
/* ringing-pipe: a pipe L m long, stopped at a valve and open at a tank, rings with period 4L/c */
T('21·phys8.ring','21·phys8','metres','seconds','the ringing-pipe technique',
  q=>{ const c=pk([1200,1000,1500,1310,375,400,800].filter(c=>F_r21phys8(q.v)>=20&&F_r21phys8(q.v)<=5000&&OK_r21phys8(qd(qm(Q(4),q.v),Q(c)),'seconds'))); return c?{c}:null; },
  p=>'that is the length of a water pipe from an open tank to a tap snapped shut, and the surge runs along it at '+p.c+' m/s; the pipe rings as a stopped tube, high for 2L/c and low for 2L/c: find one whole period in seconds',
  (p,x)=>qd(qm(Q(4),x),Q(p.c)),
  (p,x)=>V_r21phys8(qd(qm(Q(4),x),Q(p.c)),'seconds',[[qd(qm(Q(2),x),Q(p.c)),'one round trip, 2L/c, is taken as the period'],[qd(x,Q(p.c)),'one trip along the pipe is taken'],[qd(qm(Q(8),x),Q(p.c)),'the period is counted twice']]));
//@src
S('21·phys8.s_stiff','21·phys8','gigapascals','a liquid squeezed on a rig',()=>{ const n=pk([[Q(9,4),'2.25'],[Q(4),'4'],[Q(9),'9'],[Q(1,4),'0.25']]), w=pk(WHO); return {v:n[0],story:w+' squeezes a sample of liquid on a test rig at '+AT()+' and finds its squeeze stiffness: '+n[1]+' gigapascals.'}; });
S('21·phys8.s_pipe','21·phys8','metres','a pipe to blow across',()=>{ const n=pk([[Q(1,2),'0.5'],[Q(1,4),'0.25'],[Q(7,10),'0.7'],[Q(7,20),'0.35'],[Q(49,100),'0.49'],[Q(3,2),'1.5']]), w=pk(WHO); return {v:n[0],story:w+' cuts a plastic pipe to blow across at '+AT()+': it is '+n[1]+' metres long.'}; });
S('21·phys8.s_gap','21·phys8','centimetres','still points in a flame tube',()=>{ const n=pk([10,15,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' lights a flame tube at '+AT()+', and the flames rise and fall in a pattern that repeats every '+n+' cm.'}; });
