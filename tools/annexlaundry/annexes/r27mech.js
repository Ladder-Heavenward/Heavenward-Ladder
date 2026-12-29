/* 27·mech How Does a Machine Keep Its Balance? (mechanical, rung 27). Techniques: rate-feedback, cart-under, root-placing, spin-hold,
   steer-under, widest-arc, no-tip-point, stride.
   Numbers from the page: g = 9.8; y″ + Dy′ + (K − k)y = 0 with k = g/L for a rod of length L on a cart; roots placed by matching
   (λ + r)² = λ² + 2rλ + r², so for a 1 m rod K − g = r²; the tipping push mghφ (1200 × 9.8 × 0.6 × 0.05 = 353 N m); the frame swings
   by itself at Ω = push ÷ Iω (4.5 × 314); the rimless wheel's step u′ = cos²2α (u + gain), resting where u = cos²2α · gain ÷ (1 − cos²2α)
   (0.75 × 0.884 ÷ 0.25 = 2.65). The cars' heights and leans and the wheels' spins in the stations are made-up cases.
   No link: the steer-under bound gw/v², the widest arc’s radius with its √2 and speed √(μgr), and the no-tip shift h/g with g = 9.8 do
   not come out in twelfths or better. */
//@nl
const W_r27mech=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r27mech=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* cart-under: a rod of length L held by a lean gain K obeys Lθ″ + Dθ′ + (K − g)θ = 0; its spring number is K − g */
nl('27·mech.spring',{cite:'the cart-under technique',mk:()=>({}),
  say:(p,x,nm)=>'a rod 1 m long stands on a hinge over a cart that chases its lean with a lean gain of '+nm+'; with g = 9.8, give the spring number K − g that pulls the held rod back',
  f:x=>{ const d=qa(x,Q(-49,5)); return d.p>0?G_r27mech(d):null; },
  w:x=>W_r27mech(qa(x,Q(-49,5)),[['gravity’s tipping is forgotten',x],['gravity is taken as helping, added',qa(x,Q(49,5))],['g is taken as 10',qa(x,Q(-10))],['gravity is halved, as if the mass sat half way up',qa(x,Q(-49,10))]]),
  ln:(x,p,r)=>'K − g = '+qs(x)+' − 9.8 = '+r});
/* root-placing: to put both roots of λ² + Dλ + (K − g) at −r, match (λ + r)²: K = g + r² */
nl('27·mech.place',{cite:'the root-placing technique',mk:()=>({}),
  say:(p,x,nm)=>'a rod 1 m long on a cart obeys θ″ + Dθ′ + (K − 9.8)θ = 0 when held; both roots are wanted at minus '+nm+': give the lean gain K',
  f:x=>x.p>0?G_r27mech(qa(qm(x,x),Q(49,5))):null,
  w:x=>W_r27mech(qa(qm(x,x),Q(49,5)),[['gravity’s part is forgotten',qm(x,x)],['the rate gain D = 2r is given',qm(x,Q(2))],['the root is not squared',qa(x,Q(49,5))],['g is taken off, not added',qa(qm(x,x),Q(-49,5))]]),
  ln:(x,p,r)=>'(λ + '+qs(x)+')²: K − 9.8 = '+qs(x)+'², K = '+r});
/* rate-feedback: the swings of y″ + Dy′ + (K − k)y = 0 fade at the rate D/2, the real part of the roots taken as positive */
nl('27·mech.fade',{cite:'the rate-feedback technique',mk:()=>({}),
  say:(p,x,nm)=>'a beam holds a ball with lean feedback and rate feedback, so the ball obeys y″ + '+nm+'y′ + (K − k)y = 0 and swings; give how fast the swings fade, the size of the real part of the roots',
  f:x=>x.p>0?G_r27mech(qd(x,Q(2))):null,
  w:x=>W_r27mech(qd(x,Q(2)),[['the rate gain itself is taken as the fade',x],['the rate gain is squared',qm(x,x)],['the rate gain is shared over four, as in the root rule’s 4ac',qd(x,Q(4))]]),
  ln:(x,p,r)=>'λ = −D/2 ± …: '+qs(x)+' ÷ 2 = '+r});
/* stride: the step map u′ = s(u + gain) rests at u* = s · gain ÷ (1 − s), s = cos²2α */
nl('27·mech.stride',{cite:'the stride technique',mk:()=>pick([{a:30,s:Q(3,4),c:'¾'},{a:45,s:Q(1,2),c:'½'},{a:60,s:Q(1,4),c:'¼'}]),
  say:(p,x,nm)=>'a rimless wheel has spokes '+p.a+'° apart, so each landing keeps cos² '+p.a+'° = '+p.c+' of its squared spin, and each step’s drop adds '+nm+' to it before landing; give the squared spin of its steady stride',
  f:(x,p)=>x.p>0?G_r27mech(qd(qm(p.s,x),qa(Q(1),qn(p.s)))):null,
  w:(x,p)=>{ const r=qd(qm(p.s,x),qa(Q(1),qn(p.s))); return W_r27mech(r,[['the share kept is left off the top',qd(x,qa(Q(1),qn(p.s)))],['one step is taken, not the resting place',qm(p.s,x)],['the gain is divided by the share kept',qd(x,p.s)],['the gain is taken as the resting place',x]]); },
  ln:(x,p,r)=>'u* = '+p.c+' · '+qs(x)+' ÷ (1 − '+p.c+') = '+r});
sd('27·mech.counts','27·mech','gains, roots and rates',()=>pick([1,2,3,4,5,10,12,15,20]));
//@st
const D_r27mech=v=>{ let d=v.q; while(d%2===0) d/=2; while(d%5===0) d/=5; return d===1?String(+(v.p/v.q).toFixed(6)):qs(v); };
const S4_r27mech=v=>{ const f=qf(v); return f>=0.001&&f<1000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
/* spin-hold: kilograms of a one-track car to its tipping push, mghφ (not walked back: the car's case is picked to suit its mass) */
T('27·mech.tip','27·mech','kilograms','newton metres of turning push','the spin-hold technique',
  (q,c0)=>{ const c=pk([[Q(1,2),Q(1,20)],[Q(3,5),Q(1,20)],[Q(4,5),Q(1,20)],[Q(1),Q(1,20)],[Q(1,2),Q(1,50)],[Q(3,5),Q(1,50)],[Q(1),Q(1,50)],[Q(1,2),Q(1,10)],[Q(4,5),Q(1,10)]].filter(([h,f])=>{ const b=qm(q.v,qm(h,f)), v=qm(b,Q(49,5)); return nice(v)&&[v,b,qm(b,Q(10)),qm(qm(q.v,f),Q(49,5))].every(S4_r27mech); })); return c?{h:c[0],f:c[1]}:null; },
  p=>'that is the mass of a car that runs on one track of wheels, its mass centre '+D_r27mech(p.h)+' m up, leaning by '+D_r27mech(p.f)+' of a radian; the tipping push is mass times g times height times lean, with g = 9.8: find the tipping push in newton metres',
  (p,x)=>qm(qm(x,qm(p.h,p.f)),Q(49,5)),
  (p,x)=>[[qm(x,qm(p.h,p.f)),'g is left out'],[qm(qm(x,qm(p.h,p.f)),Q(10)),'g is taken as 10'],[qm(qm(x,p.f),Q(49,5)),'the height of the mass centre is left out']]);
/* spin-hold: the tipping push to the rate the frame swings by itself, push ÷ Iω */
T('27·mech.swing','27·mech','newton metres of turning push','radians a second','the spin-hold technique',
  q=>{ const c=pk([[2,100],[2,250],[4,100],[4,250],[5,100],[5,200],[5,300],[8,125],[10,100],[4,200]].filter(([I,w])=>{ const v=qd(q.v,Q(I*w)); return nice(v)&&[v,qd(q.v,Q(I)),qd(q.v,Q(w))].every(S4_r27mech); })); return c?{I:c[0],w:c[1]}:null; },
  p=>'that is the tipping push on a car that runs on one track of wheels; inside it a wheel of spin number '+p.I+' kilogram square metres spins at '+p.w+' radians a second, and the push swings the wheel’s frame by itself at the push over spin number times spin rate, a rate the motor must beat: find that swing rate in radians a second',
  (p,x)=>qd(x,Q(p.I*p.w)),
  (p,x)=>[[qd(x,Q(p.I)),'the spin rate is left out'],[qd(x,Q(p.w)),'the spin number is left out'],[qd(x,Q(p.I*p.w*2)),'the push is shared between the wheel and the car']]);
//@src
S('27·mech.s_car','27·mech','kilograms','a car on one track of wheels',()=>{ const n=pk([600,800,1000,1200,1500]), w=pk(WHO); return {v:Q(n),story:w+' weighs a car built to run on one track of wheels at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
