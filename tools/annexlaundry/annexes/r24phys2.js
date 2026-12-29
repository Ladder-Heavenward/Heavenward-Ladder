/* 24·phys2 What Else Swings Like a Pendulum? (physics, rung 24). Techniques: load, matching-length, squeeze-ratio, carried-mass,
   bubble-pitch, fall-in, keeping-number, free-and-slave, throw, equal-area.
   Numbers from the page: 0.200 kg, fifty swings 25.0 s then 25.5 s, period share 0.02, mass share 0.04, 8 g; stick hung from its end,
   I = mL²/3, d = L/2, matching length 2L/3; bottle excess 200 mm of water recovering to 57 mm, γ ≈ h₁/(h₁ − h₂); carried mass half the
   displaced water, a bubble starts at 2g, glass of density 2.5 at 0.5g; a 1 mm bubble rings at about 3.3 kHz, pitch as one over the
   radius; a 1 mm cavity falls in in about 0.09 ms, time in proportion to the radius; a 40.0 μC pulse throws the spot 80 mm.
   No link: the keeping-number shares 2π/Q, 1/(8Q²) and s/(2Q) carry π or come out as tiny shares beyond twelfths; the free-and-slave
   reckoning works in parts in ten thousand and a hundred thousand of tiny swings; the equal-area angles need cos and sin of angles
   that are not exact, and its times come out as roots. */
//@nl
const W_r24phys2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r24phys2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* load: the period's share of change to the mass's, twice it */
nl('24·phys2.mass',{cite:'the load technique',mk:()=>({}),
  say:(p,x,nm)=>'a small load clipped onto a weight on a spring makes each timed swing '+nm+' percent longer; the period goes as the root of the mass, so the mass’s share of change is twice the period’s: give the percent the mass went up by',
  f:x=>x.p>0&&x.p<=20*x.q?G_r24phys2(qm(x,Q(2))):null,
  w:x=>W_r24phys2(qm(x,Q(2)),[['the mass is taken to grow by the same share as the period',x],['the share is halved, as the frequency’s is',qm(x,Q(1,2))],['the period’s share is doubled twice',qm(x,Q(4))]]),
  ln:(x,p,r)=>'mass share = 2 × period share = 2 × '+qs(x)+' = '+r});
/* squeeze-ratio: pumped, released for an instant, warmed back: γ ≈ h₁/(h₁ − h₂) */
nl('24·phys2.gamma',{cite:'the squeeze-ratio technique',mk:()=>({h:pick([10,20,40,50,60])}),
  say:(p,x,nm)=>'a closed bottle pumped a little above the air outside shows an excess of '+nm+' mm of water; opened for an instant and closed again, it climbs back to '+p.h+' mm as it warms; give the gas’s squeeze ratio, about h₁/(h₁ − h₂)',
  f:(x,p)=>{ const h=wh(x); if(h===null||h>999||2*h<5*p.h) return null; return G_r24phys2(Q(h,h-p.h)); },
  w:(x,p)=>{ const h=wh(x); return W_r24phys2(Q(h,h-p.h),[['the recovered excess is put on the bottom',Q(h,p.h)],['the ratio is put the wrong way up',Q(h-p.h,h)],['the fall is set against the recovered excess',Q(h-p.h,p.h)],['the two readings are added on the bottom',Q(h,h+p.h)]]); },
  ln:(x,p,r)=>'γ ≈ h₁/(h₁ − h₂) = '+qs(x)+'/('+qs(x)+' − '+p.h+') = '+r});
/* carried-mass: a ball let go under water starts at |ρ − 1|/(ρ + ½) g, ρ its density over the water's */
nl('24·phys2.carry',{cite:'the carried-mass technique',mk:()=>({}),
  say:(p,x,nm)=>'a ball '+nm+' times as dense as water is let go from rest under water; the push on it, its weight less the water’s lift, is shared over the ball and a carried mass of half the water it displaces: give how many g it starts off at, up or down',
  f:x=>{ if(!(x.p>0)||x.p===x.q||x.p>20*x.q) return null; const d=x.p>x.q?Q(x.p-x.q,x.q):Q(x.q-x.p,x.q); return G_r24phys2(qd(d,qa(x,Q(1,2)))); },
  w:x=>{ const d=x.p>x.q?Q(x.p-x.q,x.q):Q(x.q-x.p,x.q); return W_r24phys2(qd(d,qa(x,Q(1,2))),[['the carried mass is left out',qd(d,x)],['the whole displaced water is carried, not half',qd(d,qa(x,Q(1)))],['the lift is forgotten, so the push is the whole weight',qd(x,qa(x,Q(1,2)))],['the half is put on the ball, not on the water',qd(d,qa(qm(x,Q(1,2)),Q(1)))]]); },
  ln:(x,p,r)=>{ const d=x.p>x.q?Q(x.p-x.q,x.q):Q(x.q-x.p,x.q); return '|ρ − 1| ÷ (ρ + ½) = '+qs(d)+' ÷ '+qs(qa(x,Q(1,2)))+' = '+r; }});
/* throw: a slow coil meter's first throw is in proportion to the charge, scaled by a known pulse */
nl('24·phys2.throw',{cite:'the throw technique',mk:()=>pick([{c:40,t:80},{c:20,t:50},{c:30,t:60},{c:40,t:100},{c:10,t:40}]),
  say:(p,x,nm)=>'a slow coil meter is set to scale by a known pulse of '+p.c+' microcoulombs, which throws its spot '+p.t+' mm; a short pulse throws it '+nm+' mm: give that pulse’s charge in microcoulombs, the first throw being in proportion to the charge',
  f:(x,p)=>x.p>0&&x.p<=300*x.q?G_r24phys2(qm(x,Q(p.c,p.t))):null,
  w:(x,p)=>W_r24phys2(qm(x,Q(p.c,p.t)),[['the scale is turned upside down',qm(x,Q(p.t,p.c))],['the throw in millimetres is read as the charge',x],['the known charge is given',Q(p.c)],['the scale is halved, as if the throw counted the swing out and back',qm(x,Q(p.c,2*p.t))]]),
  ln:(x,p,r)=>qs(x)+' mm × '+p.c+'/'+p.t+' microcoulombs a mm = '+r});
sd('24·phys2.readings','24·phys2','throws, excesses, shares and densities',()=>pick([pick([1,2,3,4,5]),pick([120,150,160,200,240,300]),pick([120,150,200,240,300]),pick([Q(5,2),Q(2),Q(1,2),Q(1,4),Q(3),Q(8)]),pick([20,40,60,80])]));
//@st
const SI_r24phys2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24phys2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24phys2(v);
const V_r24phys2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24phys2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r24phys2=v=>v.p/v.q;
/* matching-length: a thin stick hung from one end keeps time with a plain pendulum of two thirds its length */
const WS_r24phys2=x=>V_r24phys2(qm(x,Q(2,3)),[[x,'the stick is taken to swing like a string of its own length'],[qm(x,Q(1,2)),'the balance point’s distance from the hole is taken as the matching length'],[qm(x,Q(1,3)),'the spin sum is divided by m alone, not by md, and L taken as 1'],[qm(x,Q(4,3)),'the balance point is put at a quarter of the length']]);
T('24·phys2.stick','24·phys2','centimetres','centimetres','the matching-length technique',
  q=>{ const L=F_r24phys2(q.v); return L>=10&&L<=300&&OK_r24phys2(qm(q.v,Q(2,3)))&&WS_r24phys2(q.v).length===3?{}:null; },
  ()=>'that is the length of a thin stick hung from a hole at one end and swinging a little; its spin sum about the end is mL²/3 and its balance point is L/2 below the hole, so it keeps time with a plain pendulum of length I/(md): find that matching length in centimetres',
  (p,x)=>qm(x,Q(2,3)),
  (p,x)=>WS_r24phys2(x));
/* bubble-pitch: an air bubble in water rings at about 3,300 hertz over its radius in mm */
const WP_r24phys2=x=>V_r24phys2(qd(Q(3300),x),[[qd(Q(1650),x),'the bubble’s width is put in for its radius'],[qm(Q(3300),x),'the pitch is taken to rise with the size'],[qd(Q(3300),qm(x,x)),'the pitch is taken as one over the radius squared, as ω² is']]);
T('24·phys2.pitch','24·phys2','millimetres','hertz','the bubble-pitch technique',
  (q,c)=>{ const R=F_r24phys2(q.v); return R>=0.25&&R<=20&&OK_r24phys2(qd(Q(3300),q.v))&&WP_r24phys2(q.v).length===3?{}:null; },
  ()=>'that is the radius of an air bubble ringing in water at ordinary pressure; the gas is the spring and the water round it the mass, so the pitch goes as one over the radius, about 3,300 hertz for a radius of 1 mm: find its pitch in hertz',
  (p,x)=>qd(Q(3300),x),
  (p,x)=>WP_r24phys2(x));
/* fall-in: an empty cavity in water at air pressure closes in about 90 microseconds for each mm of radius */
const WF_r24phys2=x=>V_r24phys2(qm(x,Q(90)),[[qm(qm(x,x),Q(90)),'the time is taken to go as the radius squared'],[qd(Q(90),x),'a smaller cavity is taken to take longer'],[qm(x,Q(45)),'the radius is taken as a width and halved']]);
T('24·phys2.fall','24·phys2','millimetres','microseconds','the fall-in technique',
  q=>{ const R=F_r24phys2(q.v); return R>0&&R<=50&&OK_r24phys2(qm(q.v,Q(90)))&&WF_r24phys2(q.v).length===3?{}:null; },
  ()=>'that is the radius of an empty cavity torn in water and carried back to ordinary air pressure; the time to close is about 0.915 R₀√(ρ/p), some 90 microseconds for each millimetre of radius: find its time to fall in, in microseconds',
  (p,x)=>qm(x,Q(90)),
  (p,x)=>WF_r24phys2(x));
/* load: a weight on a spring to the small load that lengthens its period by s percent, 2s percent of the weight */
const WL_r24phys2=(x,s)=>V_r24phys2(qm(x,Q(2*s,100)),[[qm(x,Q(s,100)),'the mass is taken to grow by the same share as the period'],[qm(x,Q(s,200)),'the share is halved, as the frequency’s is'],[qm(x,Q(4*s,100)),'the period’s share is doubled twice']]);
T('24·phys2.load','24·phys2','grams','grams','the load technique',
  q=>{ const m=F_r24phys2(q.v); if(m<20||m>5000) return null; const s=pk([1,2,3,4,5].filter(s=>OK_r24phys2(qm(q.v,Q(2*s,100)))&&WL_r24phys2(q.v,s).length===3)); return s?{s}:null; },
  p=>'that is a weight on a spring, and with a small unknown load clipped on, its timed swings take '+p.s+' percent longer; the period goes as the root of the mass, so the mass went up by twice that share: find the load in grams',
  (p,x)=>qm(x,Q(2*p.s,100)),
  (p,x)=>WL_r24phys2(x,p.s));
//@src
S('24·phys2.s_mass','24·phys2','grams','a weight on a spring',()=>{ const n=pk([100,150,200,250,300,400,500]), w=pk(WHO); return {v:Q(n),story:w+' hangs a weight on a spring at '+AT()+' to time its swings: '+n+' grams.'}; });
S('24·phys2.s_bubble','24·phys2','millimetres','a bubble on film',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' films a bubble let go at the bottom of a tank at '+AT()+': its radius is '+n+' mm.'}; });
S('24·phys2.s_stick','24·phys2','centimetres','a stick to swing',()=>{ const n=pk([30,60,90,100,120,150]), w=pk(WHO); return {v:Q(n),story:w+' cuts a thin stick to swing from a nail at '+AT()+': it is '+n+' cm long.'}; });
