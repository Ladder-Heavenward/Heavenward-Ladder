/* 29·phys9 How Do Spinning Stars and Galaxies Keep Their Shape? (physics, rung 29). Techniques: spin-flattening, inertia-factor,
   darkening, rosette, winding, keep-step.
   Numbers from the page: f = (3/2)J₂ + q/2; all the mass at the middle f = q/2, an even body f = 5q/4; Earth q ≈ 0.00346 (3.46
   thousandths), f ≈ 1/298; with a point pull the pole and equator level give R_e/R_p = 1 + q/2 (q = 1/2 gives 1.25); surface warmth as
   the push to the one-quarter power (0.32 gives about 0.75; poles 8000 K); a flat turning curve makes the inner star go round k times
   as often at 1/k the radius (89 turns against 45); κ² = R dΩ²/dR + 4Ω², κ = Ω for one heavy middle; keep-step radii where
   m(Ω − Ω_p) = ±κ. Push ratios that are fourth powers, spin ratios and model planets are cases.
   No link: the inertia-factor rule's root √(5q/(2f) − 1) comes out exact only for made-up pairs, and the rosette's turning rate is a
   sum of 1/sin(πk/n), not exact for any ring of more than two; the pitch cot i = Ωt needs Ω in radians a million years, 2π a turn. */
//@nl
const W_r29phys9=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const ok_r29phys9=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* spin-flattening: flattening from the spin ratio, for an even body or all the mass at the middle */
nl('29·phys9.flat',{cite:'the spin-flattening technique',mk:()=>pick([{e:1,t:'of even density all through',k:Q(5,4),o:Q(1,2)},{e:0,t:'with almost all its mass at the middle',k:Q(1,2),o:Q(5,4)}]),
  say:(p,x,nm)=>'a slowly spinning body of fluid '+p.t+' has spin ratio '+nm+' thousandths; give its flattening, in thousandths',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,p.k); return ok_r29phys9(r)?r:null; },
  w:(x,p)=>W_r29phys9(qm(x,p.k),[['the rule for the other inside is used',qm(x,p.o)],['the flattening is taken to equal the spin ratio',x],['the bulge’s own pull is counted with the even body’s, (3/2) on top of 5/4',qm(x,Q(3,2))],['the spin ratio is doubled',qm(x,Q(2))]]),
  ln:(x,p,r)=>'f = '+qs(p.k)+' q = '+qs(p.k)+' × '+qs(x)+' = '+r});
/* spin-flattening: J₂ from the flattening and the spin ratio, J₂ = (2/3)(f − q/2) */
nl('29·phys9.j2',{cite:'the spin-flattening technique',mk:()=>({q:pick([2,3,4,6])}),
  say:(p,x,nm)=>'a slowly spinning body of fluid has flattening '+nm+' thousandths and spin ratio '+p.q+' thousandths; give its J₂, in thousandths, from f = (3/2)J₂ + q/2',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(Q(2,3),qsub(x,Q(p.q,2))); return r.p>0&&ok_r29phys9(r)?r:null; },
  w:(x,p)=>W_r29phys9(qm(Q(2,3),qsub(x,Q(p.q,2))),[['the spin ratio’s share is left out',qm(Q(2,3),x)],['the 3/2 multiplies instead of dividing',qm(Q(3,2),qsub(x,Q(p.q,2)))],['the spin ratio’s half is added, not taken away',qm(Q(2,3),qa(x,Q(p.q,2)))],['the whole spin ratio is taken away',qm(Q(2,3),qsub(x,Q(p.q)))]]),
  ln:(x,p,r)=>'J₂ = (2/3)(f − q/2) = (2/3)('+qs(x)+' − '+qs(Q(p.q,2))+') = '+r});
/* spin-flattening with a point pull: pole and equator on one level, R_e/R_p = 1 + q/2 */
nl('29·phys9.squash',{cite:'the spin-flattening technique',mk:()=>({}),
  say:(p,x,nm)=>'a star with nearly all its mass at the middle spins with spin ratio '+nm+' at its equator; with pole and equator on one level surface, give its equator radius over its pole radius',
  f:x=>{ if(!(x.p>0)||!(x.p<x.q)) return null; const r=qa(Q(1),qm(x,Q(1,2))); return ok_r29phys9(r)?r:null; },
  w:x=>W_r29phys9(qa(Q(1),qm(x,Q(1,2))),[['the half in ½ω²R² is forgotten',qa(Q(1),x)],['the ratio is turned over, pole over equator',qi(qa(Q(1),qm(x,Q(1,2))))],['the bulge is taken to be the spin ratio itself',x],['the even body’s 5/4 is used',qa(Q(1),qm(x,Q(5,4)))]]),
  ln:(x,p,r)=>'GM/R_p = GM/R_e + ½ω²R_e² ⇒ R_e/R_p = 1 + q/2 = 1 + '+qs(x)+' ÷ 2 = '+r});
/* winding: on a flat turning curve a star at 1/k the radius goes round k times as often: extra wraps (k − 1) times the outer turns */
nl('29·phys9.wind',{cite:'the winding technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'on a galaxy’s flat turning curve, a star far out goes round '+nm+' times while a star at 1/'+p.k+' of its distance goes round too; give how many extra wraps an arm of those same stars gains',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n*(p.k-1)<=999?Q(n*(p.k-1)):null; },
  w:(x,p)=>W_r29phys9(Q(x.p*(p.k-1)),[['the inner star’s turns are given, not the difference',Q(x.p*p.k)],['the turning rate is taken to go as 1/R², as round a heavy middle',Q(x.p*(p.k*p.k-1))],['the inner star is taken to go round less often',x.p%p.k===0?Q(x.p/p.k):null],['the same speed is taken to mean the same turns',Q(x.p)]]),
  ln:(x,p,r)=>'inner turns = '+p.k+' × '+qs(x)+', extra wraps = ('+p.k+' − 1) × '+qs(x)+' = '+r});
/* keep-step: the in-and-out rate from κ² = R dΩ²/dR + 4Ω² */
nl('29·phys9.swing',{cite:'the keep-step technique',mk:()=>pick([{t:'round one heavy middle body, so Ω² goes as 1/R³',k:1,a:-3},{t:'turning as one solid, so Ω is the same at every radius',k:2,a:0}]),
  say:(p,x,nm)=>'a star on a nearly circular path turns at rate '+nm+', '+p.t+'; give its in-and-out rate κ in the same units',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,Q(p.k)); return ok_r29phys9(r)?r:null; },
  w:(x,p)=>W_r29phys9(qm(x,Q(p.k)),[['the root is not taken, so κ² is read as κ',qm(x,Q(p.k*p.k))],['the slope term is left out, so κ = 2Ω',qm(x,Q(2))],['the 4Ω² is left out, so only the slope counts',p.a?null:x],['the star’s own turning rate is given',x],['κ is taken as half the turning rate',qm(x,Q(1,2))]].filter(z=>z[1])),
  ln:(x,p,r)=>'κ² = R dΩ²/dR + 4Ω² = '+(p.a?'(−3 + 4)':'(0 + 4)')+'Ω², κ = '+p.k+' × '+qs(x)+' = '+r});
/* keep-step: round a heavy middle κ = Ω, so a pattern of m arms keeps step at the inner radius when Ω_p = Ω(1 − 1/m) */
nl('29·phys9.step',{cite:'the keep-step technique',mk:()=>({m:pick([2,3,4])}),
  say:(p,x,nm)=>'a star round one heavy middle body turns at rate '+nm+', so its in-and-out rate κ equals it; give the turning rate of a pattern of '+p.m+' arms that pushes it in step at the inner keep-step radius, m(Ω − Ω_p) = κ',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,Q(p.m-1,p.m)); return ok_r29phys9(r)?r:null; },
  w:(x,p)=>W_r29phys9(qm(x,Q(p.m-1,p.m)),[['the outer keep-step radius’s rate, Ω(1 + 1/m), is given',qm(x,Q(p.m+1,p.m))],['κ/m alone is given',qm(x,Q(1,p.m))],['the star is taken to turn with the pattern',x],['m is left out',null]].filter(z=>z[1])),
  ln:(x,p,r)=>'Ω_p = Ω − κ/m = '+qs(x)+' − '+qs(x)+'/'+p.m+' = '+r});
sd('29·phys9.rates','29·phys9','spin ratios, turns and turning rates',()=>pick([pick([2,3,4,Q(7,2),6,8]),pick([Q(1,2),Q(1,3),Q(1,4)]),pick([10,20,24,30,45])]));
//@st
const SI_r29phys9=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; const T=BigInt(10); for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=pe-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n=n*(T**BigInt(k)); else d=d*(T**BigInt(-k)); if(n%d===BigInt(0)){ const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } } return false; };
const KM_r29phys9=v=>SI_r29phys9(v,3,-9,3);
const RAW_r29phys9=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000;
const V_r29phys9=(r,c,ok)=>{ const o=[]; for(const [v,why] of c){ if(!v||!ok(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* spin-flattening: an even fluid body's equator bulges past its pole radius by 5q/4 of the equator radius */
const BU_r29phys9=(x,q)=>{ const r=qm(x,qm(q,Q(5,4))); return [r,V_r29phys9(r,[[qm(x,qm(q,Q(1,2))),'the rule for all the mass at the middle, q/2, is used'],[qm(x,q),'the flattening is taken to equal the spin ratio'],[qm(x,qm(q,Q(5,2))),'the even body’s rule is doubled'],[qm(x,qm(q,Q(2))),'the bulge’s own pull is added twice']],KM_r29phys9)]; };
T('29·phys9.bulge','29·phys9','kilometres','kilometres','the spin-flattening technique',
  q=>{ const v=q.v.p/q.v.q; if(v<500||v>100000) return null; const s=pk([Q(1,100),Q(1,50),Q(1,20),Q(1,40),Q(1,25)].filter(s=>{ const [r,w]=BU_r29phys9(q.v,s); return KM_r29phys9(r)&&w.length===3; })); return s?{q:s}:null; },
  p=>'that is the equator radius of a slowly spinning model planet of fluid of even density all through, whose spin ratio is '+qs(p.q)+'; its flattening is 5q/4: find how much longer its equator radius is than its pole radius, in kilometres',
  (p,x)=>BU_r29phys9(x,p.q)[0],
  (p,x)=>BU_r29phys9(x,p.q)[1]);
/* darkening: surface warmth goes as the local push to the one-quarter power */
const DK_r29phys9=[{g:Q(16,81),t:Q(2,3),h:Q(4,9)},{g:Q(1,16),t:Q(1,2),h:Q(1,4)},{g:Q(81,256),t:Q(3,4),h:Q(9,16)},{g:Q(256,625),t:Q(4,5),h:Q(16,25)}];
const DW_r29phys9=(x,c)=>{ const r=qm(x,c.t); return [r,V_r29phys9(r,[[qm(x,c.g),'the warmth is taken to go as the push itself'],[qm(x,c.h),'the square root of the push ratio is used, not the fourth root'],[qd(x,c.t),'the equator is taken to be the hotter part'],[x,'the surface is taken to glow the same all over']],RAW_r29phys9)]; };
T('29·phys9.dark','29·phys9','kelvin','kelvin','the darkening technique',
  q=>{ const v=q.v.p/q.v.q; if(v<2000||v>40000) return null; const c=pk(DK_r29phys9.filter(c=>{ const [r,w]=DW_r29phys9(q.v,c); return RAW_r29phys9(r)&&w.length===3; })); return c?{c}:null; },
  p=>'that is the surface warmth at the pole of a fast-spinning star, and the push a body feels at its equator is '+qs(p.c.g)+' of the push at its pole; warmth goes as the push to the one-quarter power: find the warmth at the equator, in kelvin',
  (p,x)=>DW_r29phys9(x,p.c)[0],
  (p,x)=>DW_r29phys9(x,p.c)[1]);
//@src
S('29·phys9.s_pole','29·phys9','kelvin','a fast-spinning star’s pole',()=>{ const n=pk([6000,8000,9000,10000,12000]), w=pk(WHO); return {v:Q(n),story:w+' builds a model of a fast-spinning star at '+AT()+' that puts its poles at '+n.toLocaleString('en-US')+' kelvin.'}; });
S('29·phys9.s_planet','29·phys9','kilometres','a model planet',()=>{ const n=pk([3200,4000,6400,8000,12000]), w=pk(WHO); return {v:Q(n),story:w+' builds a model planet of fluid at '+AT()+' with an equator radius of '+n.toLocaleString('en-US')+' kilometres.'}; });
