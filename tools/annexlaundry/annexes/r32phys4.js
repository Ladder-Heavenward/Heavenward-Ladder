/* 32·phys4 What Do Diffraction Patterns Say About Their Maker? (light and optics, rung 32). Techniques: drop-ring, backward-glow,
   blaze, sound-grating, change-of-wave, helix. Numbers only from the page: d ≈ 1.22 λ/θ (0.55 μm, 0.035 rad: 19 μm); a ball lens
   focuses (2 − n)D/(4(n − 1)) behind its back face (water, about D/2); 2d sin θ_B = mλ; each order spans λ/m; Λ = v/F (5960 m/s,
   80 MHz: 74.5 μm); |q| = 1/d; P/h units a turn; a second strand slid 3P/8 darkens layer 4. Water's 4/3 and glass's 3/2 are textbook
   bend numbers; the ring slants, orders, frequencies, slides and spacings are made-up cases.
   No link: the backward-glow rings need a full wave calculation for a sphere; the helix radius from tan α ≈ P/(2πr) holds π; the
   units a turn are the layer number itself, so a link would hand its input back unchanged. */
//@nl
const W3_r32phys4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* blaze: the order on the blaze for light sent back the way it came, 2d sin θ_B ÷ λ */
nl('32·phys4.order',{cite:'the blaze technique',mk:()=>pick([{s:Q(1,2),t:'0.5'},{s:Q(4,5),t:'0.8'},{s:Q(3,5),t:'0.6'},{s:Q(9,10),t:'0.9'}]),
  say:(p,x,nm)=>'a coarse grating has grooves '+nm+' micrometres apart, their faces tilted so that the tilt’s sine is '+p.t+', and light of half a micrometre is sent back the way it came; give the order on the blaze, 2d sin θ_B over λ',
  f:(x,p)=>{ if(!qpos(x)) return null; const m=qd(qm(qm(Q(2),x),p.s),Q(1,2)); return m.q===1&&m.p>=1&&m.p<=999?m:null; },
  w:(x,p)=>W3_r32phys4(qd(qm(qm(Q(2),x),p.s),Q(1,2)),[['the 2 for there and back is left off',qd(qm(x,p.s),Q(1,2))],['the tilt’s sine is left out',qd(qm(Q(2),x),Q(1,2))],['the wavelength multiplies instead of divides',qm(qm(Q(2),x),qm(p.s,Q(1,2)))]]),
  ln:(x,p,r)=>'m = 2 × '+qs(x)+' × '+p.t+' ÷ 0.5 = '+r});
/* change-of-wave: every wave puts a spacing d at the same change of wave, 1/d */
nl('32·phys4.q',{cite:'the change-of-wave technique',mk:()=>({}),
  say:(p,x,nm)=>'planes in a crystal are '+nm+' nm apart; give the size of the change of wave, in per nm, at which X-rays, neutrons and electrons all put their bright line',
  f:x=>qpos(x)&&qlt(x,Q(50))?qd(Q(1),x):null,
  w:x=>W3_r32phys4(qd(Q(1),x),[['the spacing itself is given',x],['twice one over the spacing is given, the 2 of 2 sin θ kept',qd(Q(2),x)],['one over twice the spacing is given',qd(Q(1),qm(Q(2),x))]]),
  ln:(x,p,r)=>'|q| = 1 ÷ '+qs(x)+' = '+r});
/* helix: a second strand slid a share a/b of the pitch darkens first the layer line b/2, where l·a/b is a whole number and a half */
nl('32·phys4.dark',{cite:'the helix technique',mk:()=>({}),
  say:(p,x,nm)=>'a second strand of a helix is slid '+nm+' of the pitch along the first; give the first layer line it darkens, where 1 + e^(2πi l s) is 0, s being the slide',
  f:x=>qpos(x)&&qlt(x,Q(1))&&x.p%2===1&&x.q%2===0?Q(x.q/2):null,
  w:x=>W3_r32phys4(Q(x.q/2),[['the layer where the slide makes a whole turn is given',Q(x.q)],['the slide’s top number is read as the layer',Q(x.p)],['one over the slide is given',qd(Q(1),x)],['the next dark layer is given, not the first',Q(x.q*3/2)]]),
  ln:(x,p,r)=>'l × '+qs(x)+' = 1/2 + a whole number: l = '+r});
sd('32·phys4.counts','32·phys4','slides, spacings and groove gaps',()=>pick([pick([Q(3,8),Q(1,2),Q(1,4),Q(3,10),Q(1,6),Q(1,10)]),pick([Q(1,2),Q(1,4),2,4,Q(2,5)]),pick([5,10,15,20,25,30])]));
//@st
const F_r32phys4=a=>a.p/a.q, sub_r32phys4=(a,b)=>qa(a,qn(b)), EQ_r32phys4=(a,b)=>a.p*b.q===b.p*a.q;
/* the walk writes an amount from rung 8 up as 1.0 to 999.9 with a front part (kilo, milli ...) where the unit takes one; other units must stay nice */
const OK_r32phys4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!isFinite(v.p/v.q)) return false; const B={metres:[-9,3],seconds:[-9,0],hertz:[0,9],grams:[-6,3]}, m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10);
  if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V3_r32phys4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r32phys4(v,u)||EQ_r32phys4(v,r)||o.some(z=>EQ_r32phys4(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* a station whose cases are listed by C(q); a case is kept only when the answer and three distinct slips can be written */
/* use: T(id, step, in, out, cite, ...ST_r32phys4(out, cases, say, f, slips, two)); two = 1 keeps the station from being walked back */
const ST_r32phys4=(ou,C,say,f,w,two)=>{ const chk=q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const P=C(q).filter(p=>{ const r=f(p,q.v); return OK_r32phys4(r,ou)&&V3_r32phys4(r,ou,w(p,q.v)).length===3; }); return P.length?pk(P):null; };
  return [two?((q,c)=>chk(q)):(q=>chk(q)),say,f,(p,x)=>V3_r32phys4(f(p,x),ou,w(p,x))]; };
const DEC_r32phys4=v=>{ for(let k=0;k<=5;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* drop-ring: a colour's wavelength to the width of the drops whose corona's first dark ring lies at θ, 1.22 λ/θ */
T('32·phys4.drop','32·phys4','nanometres','micrometres','the drop-ring technique',...ST_r32phys4('micrometres',
  q=>[['0.0305',40],['0.061',20],['0.0244',50],['0.0122',100],['0.0488',25]].map(([t,k])=>({t,k})),
  p=>'that is the wavelength of a colour seen through thin cloud ringed by a corona whose first dark ring of that colour lies '+p.t+' radians from the middle; a drop gives the rings of a hole its size, the first dark one at a slant of about 1.22 λ/d: find the drops’ width in micrometres',
  (p,x)=>qm(x,Q(p.k,1000)),
  (p,x)=>[[qm(x,Q(p.k,1220)),'the 1.22 of a round opening is left out'],[qm(x,Q(p.k,2000)),'the drop’s radius is given, not its width'],[qm(x,Q(p.k)),'the nanometres are not turned into micrometres'],[qm(x,Q(2*p.k,1000)),'the ring’s slant is halved, as if read across both sides']]));
/* backward-glow: a ball's width to how far behind its back face it focuses the sun, (2 − n)D/(4(n − 1)) */
T('32·phys4.glow','32·phys4','millimetres','millimetres','the backward-glow technique',...ST_r32phys4('millimetres',
  q=>F_r32phys4(q.v)>20?[]:[['a dew drop of water','4/3, about 1.33',Q(1,2),Q(1)],['a glass bead','1.5',Q(1,4),Q(3,4)]].map(([m,n,k,c])=>({m,n,k,c})),
  p=>'that is the width of '+p.m+', bend number '+p.n+', sitting just off a leaf; as a ball lens it focuses the sun (2 − n)D/(4(n − 1)) behind its back face: find that distance in millimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>[[qm(x,p.c),'the focus is measured from the ball’s centre, nD/(4(n − 1))'],[qm(x,qa(p.c,Q(1,2))),'the radius is added to the focus from the centre instead of taken off'],[qm(x,qm(p.k,Q(2))),'the 4 below is taken as 2'],[x,'the focus is put a whole width behind']]));
/* blaze: a wavelength to the span of one order, λ/m */
T('32·phys4.span','32·phys4','nanometres','nanometres','the blaze technique',...ST_r32phys4('nanometres',
  q=>[20,25,40,50,100].map(m=>({m})),
  p=>'that is the wavelength sent back the way it came by a coarse grating with steeply tilted faces, used in order '+p.m+'; the next orders land on top of it, each order spanning only λ/m: find that span in nanometres',
  (p,x)=>qd(x,Q(p.m)),
  (p,x)=>[[qd(x,Q(p.m+1)),'the next order’s wavelength is divided in'],[qd(x,Q(2*p.m)),'the span is halved, as if split either side'],[qd(x,Q(p.m-1)),'the order below is used'],[qm(x,Q(2,p.m)),'the 2 of there and back is put in']]));
/* sound-grating: the speed of sound in a clear block to the spacing of its moving grating, Λ = v/F */
T('32·phys4.sound','32·phys4','metres a second','micrometres','the sound-grating technique',...ST_r32phys4('micrometres',
  q=>F_r32phys4(q.v)<1000||F_r32phys4(q.v)>12000?[]:[40,50,60,80,100,200].map(F=>({F})),
  p=>'that is the speed of sound in a clear block whose shaker is driven at '+p.F+' MHz; the sound’s squeezes and stretches make a moving grating of spacing Λ = v/F: find the spacing in micrometres',
  (p,x)=>qd(x,Q(p.F)),
  (p,x)=>[[qd(x,Q(1000*p.F)),'the megahertz are taken as gigahertz'],[qd(x,Q(2*p.F)),'the spacing is halved, as from crest to trough'],[qd(x,Q(p.F,1000)),'the megahertz are taken as kilohertz'],[qd(qm(x,Q(2)),Q(p.F)),'the speed is doubled, as for an echo']]));
//@src
S('32·phys4.s_light','32·phys4','nanometres','a colour round the moon',()=>{ const n=pk([450,500,550,600,650]), w=pk(WHO); return {v:Q(n),story:w+' sees coloured rings round the moon at '+AT()+' and picks out one colour: '+n+' nm.'}; });
S('32·phys4.s_sound','32·phys4','metres a second','sound in a clear block',()=>{ const n=pk([5960,4000,3600,6000,4200]), w=pk(WHO); return {v:Q(n),story:w+' reads off a sheet for a clear block at '+AT()+' that sound runs through it at '+n.toLocaleString('en-US')+' m a second.'}; });
S('32·phys4.s_drop','32·phys4','millimetres','a drop on a leaf',()=>{ const n=pk([1,2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' looks at dew on a lawn at '+AT()+': a drop '+n+' mm wide.'}; });
