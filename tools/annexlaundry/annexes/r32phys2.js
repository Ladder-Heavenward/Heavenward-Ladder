/* 32·phys2 Can a Lens Do a Fourier Transform? (light and optics, rung 32). Techniques: transform-plane, transform-mask, contrast-score,
   clear-thing, whole-wave, lost-turn. Numbers only from the page: spots fλ/d apart (633 nm, 0.1 mm, 200 mm: 1.27 mm); a pinhole near
   λf/D (633 nm × 25 mm ÷ 2 mm); the slit opening's score 1 − ξ/ξc, falling straight to its cutoff; scores in a chain multiply; a clear
   thing's brightness 1 + 2φ with the spot turned a quarter, φ² with it blocked; fringes λ/sin θ apart (633 nm, sine 0.5); four readings
   7, 3, 3, 7 give a turn of π/4 and a height (φ/2π)(λ/2). The other wavelengths, meshes, lenses, cutoffs and readings are made-up cases.
   All techniques linked. */
//@nl
const W3_r32phys2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* contrast-score: a slit-shaped opening's score falls in a straight line from 1 to nothing at its cutoff */
nl('32·phys2.score',{cite:'the contrast-score technique',mk:()=>({c:pick([200,250,300,400,500,600])}),
  say:(p,x,nm)=>'a lens held only by a slit-shaped opening passes stripes up to its cutoff of '+p.c+' cycles a mm, its contrast score falling in a straight line from 1 there; give the score for stripes '+nm+' cycles a mm fine',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.c))?qsub(Q(1),qd(x,Q(p.c))):null,
  w:(x,p)=>W3_r32phys2(qsub(Q(1),qd(x,Q(p.c))),[['the share of the way to the cutoff is given, not what is left',qd(x,Q(p.c))],['the score is taken as 1 everywhere below the cutoff',Q(1)],['the cutoff is taken twice as far',qsub(Q(1),qd(x,Q(2*p.c)))]]),
  ln:(x,p,r)=>'1 − '+qs(x)+'/'+p.c+' = '+r});
/* contrast-score: the scores of parts in a chain multiply */
nl('32·phys2.chain',{cite:'the contrast-score technique',mk:()=>({s:pick([Q(1,2),Q(3,4),Q(2,3),Q(4,5),Q(5,6)])}),
  say:(p,x,nm)=>'a lens passes stripes of one fineness with a contrast score of '+nm+', and the sensor behind it scores '+qs(p.s)+' at the same fineness; give the score of the two together',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qm(x,p.s):null,
  w:(x,p)=>W3_r32phys2(qm(x,p.s),[['the scores are averaged',qd(qa(x,p.s),Q(2))],['only the weaker part is counted',qlt(x,p.s)?x:p.s],['the scores are added',qa(x,p.s)],['the losses are added and taken from 1',qsub(qa(x,p.s),Q(1))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.s)+' = '+r});
/* clear-thing: with the straight light's spot turned a quarter, the brightness is about 1 + 2φ */
nl('32·phys2.ring',{cite:'the clear-thing technique',mk:()=>({}),
  say:(p,x,nm)=>'a clear flake turns the light through it by '+nm+' radians, a small turn; with the straight light’s spot in the transform plane shifted a quarter turn, give the flake’s brightness against a ground of 1',
  f:x=>qpos(x)&&qlt(x,Q(1,2))?qa(Q(1),qm(Q(2),x)):null,
  w:x=>W3_r32phys2(qa(Q(1),qm(Q(2),x)),[['the 2 of the cross term is left off',qa(Q(1),x)],['the blocked-spot brightness, φ², is given',qm(x,x)],['nothing is taken to change, as with no plate',Q(1)]]),
  ln:(x,p,r)=>'1 + 2 × '+qs(x)+' = '+r});
/* clear-thing: blocking the spot shows the detail as φ², turning it a quarter as a swing of 2φ, which is 2/φ times as much */
nl('32·phys2.dark',{cite:'the clear-thing technique',mk:()=>({}),
  say:(p,x,nm)=>'a clear flake turns the light through it by '+nm+' radians, a small turn; blocking the straight light’s spot shows it as φ² on black, while turning the spot a quarter makes its brightness swing 2φ from the ground: give how many times the swing is the blocked brightness',
  f:x=>qpos(x)&&qlt(x,Q(1,2))?qd(Q(2),x):null,
  w:x=>W3_r32phys2(qd(Q(2),x),[['the 2 of the swing is left off',qd(Q(1),x)],['the ratio is turned over',qd(x,Q(2))],['the swing is taken as 1 + 2φ',qd(qa(Q(1),qm(Q(2),x)),qm(x,x))]]),
  ln:(x,p,r)=>'2φ ÷ φ² = 2 ÷ '+qs(x)+' = '+r});
sd('32·phys2.counts','32·phys2','turns, scores and finenesses',()=>pick([pick([Q(1,4),Q(1,5),Q(1,10),Q(1,3),Q(1,6)]),pick([Q(1,4),Q(1,5),Q(1,10),Q(1,3)]),pick([50,100,150,200]),pick([Q(1,2),Q(3,4),Q(4,5),Q(2,3)])]));
//@st
const F_r32phys2=a=>a.p/a.q, sub_r32phys2=(a,b)=>qa(a,qn(b)), EQ_r32phys2=(a,b)=>a.p*b.q===b.p*a.q;
/* the walk writes an amount from rung 8 up as 1.0 to 999.9 with a front part (kilo, milli ...) where the unit takes one; other units must stay nice */
const OK_r32phys2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!isFinite(v.p/v.q)) return false; const B={metres:[-9,3],seconds:[-9,0],hertz:[0,9],grams:[-6,3]}, m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10);
  if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V3_r32phys2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r32phys2(v,u)||EQ_r32phys2(v,r)||o.some(z=>EQ_r32phys2(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* a station whose cases are listed by C(q); a case is kept only when the answer and three distinct slips can be written */
/* use: T(id, step, in, out, cite, ...ST_r32phys2(out, cases, say, f, slips, two)); two = 1 keeps the station from being walked back */
const ST_r32phys2=(ou,C,say,f,w,two)=>{ const chk=q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const P=C(q).filter(p=>{ const r=f(p,q.v); return OK_r32phys2(r,ou)&&V3_r32phys2(r,ou,w(p,q.v)).length===3; }); return P.length?pk(P):null; };
  return [two?((q,c)=>chk(q)):(q=>chk(q)),say,f,(p,x)=>V3_r32phys2(f(p,x),ou,w(p,x))]; };
const DEC_r32phys2=v=>{ for(let k=0;k<=5;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* transform-plane: a lens's focus to the spacing of a mesh's spots in its focal plane, fλ/d */
T('32·phys2.spots','32·phys2','millimetres','millimetres','the transform-plane technique',...ST_r32phys2('millimetres',
  q=>{ const o=[]; for(const l of [633,532,500,600]) for(const [d,s] of [[Q(1,10),'0.1'],[Q(1,5),'0.2'],[Q(1,4),'0.25'],[Q(1,2),'0.5'],[Q(1,20),'0.05']]) o.push({l,d,s,k:qd(Q(l,1000000),d)}); return o; },
  p=>'that is the focus of a lens with a wire mesh, wires '+p.s+' mm apart each way, at its front focus, lit by one flat wave '+p.l+' nm long; the first side beam leaves at a slant of about λ/d and lands fθ from the middle of the focal plane: find how far apart the spots are, in millimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>[[qm(x,qm(p.k,Q(1000))),'the nanometres are taken as micrometres'],[qd(qm(x,p.k),Q(2)),'the slant is halved, as if the beam went out and back'],[qm(x,qm(p.k,Q(2))),'the spots are measured across both sides of the middle'],[qd(x,qm(p.k,Q(1000000))),'the focus is divided by the slant']]));
/* transform-mask: a lens's focus to the width of a laser's spot, λf/D, which sets the pinhole that cleans the beam */
T('32·phys2.pin','32·phys2','millimetres','micrometres','the transform-mask technique',...ST_r32phys2('micrometres',
  q=>{ const o=[]; for(const l of [633,532,500,400,640]) for(const D of [1,2,4,5,8]) o.push({l,D,k:Q(l,1000*D)}); return o; },
  p=>'that is the focus of a lens that brings a laser beam of wavelength '+p.l+' nm, '+p.D+' mm wide, to a spot; the smooth beam’s spot is a box’s transform, about λf/D wide to its first dark place, and a pinhole a little wider passes it and stops the ripples: find that width in micrometres',
  (p,x)=>qm(x,p.k),
  (p,x)=>[[qm(x,qd(p.k,Q(p.D*p.D))),'the beam’s width is divided in twice'],[qm(x,qm(p.k,Q(p.D*p.D))),'the beam’s width multiplies instead of divides'],[qd(qm(x,p.k),Q(2)),'the spot is halved, as if to the middle'],[qm(x,qd(p.k,Q(1000))),'the nanometres are taken as micrometres the wrong way']]));
/* whole-wave: a laser's wavelength to the spacing of the fringes a plate must hold, λ/sin θ */
T('32·phys2.fringe','32·phys2','nanometres','nanometres','the whole-wave technique',...ST_r32phys2('nanometres',
  q=>[[Q(1,2),'0.5'],[Q(1,4),'0.25'],[Q(1,5),'0.2'],[Q(2,5),'0.4'],[Q(3,5),'0.6'],[Q(4,5),'0.8'],[Q(1,10),'0.1']].map(([s,t])=>({s,t})),
  p=>'that is the wavelength of a laser recording a whole wave on a plate, its reference meeting the plate at a slant whose sine is '+p.t+'; the brightness of the sum makes fringes λ/sin θ apart, which the plate must hold: find that spacing in nanometres',
  (p,x)=>qd(x,p.s),
  (p,x)=>[[qm(x,p.s),'the wavelength is multiplied by the sine'],[qd(x,qm(Q(2),p.s)),'the spacing is halved, as for a bounce there and back'],[x,'the fringes are taken one wavelength apart']]));
/* lost-turn: a wavelength to the height at one point from four stepped readings, the turn's share of a whole turn times λ/2 */
T('32·phys2.height','32·phys2','nanometres','nanometres','the lost-turn technique',...ST_r32phys2('nanometres',
  q=>[['7, 3, 3 and 7',Q(1,8),null,'an eighth'],['3, 3, 7 and 7',Q(3,8),Q(7,8),'three eighths'],['3, 7, 7 and 3',Q(5,8),Q(1,8),'five eighths'],['5, 3, 5 and 7',Q(1,4),Q(3,4),'a quarter']].map(([r,s,b,n])=>({r,s,b,n})),
  p=>'that is the wavelength in a test of a surface whose reference path is stepped by quarter turns; at one point the four brightnesses I₀ to I₃ read '+p.r+', so tan φ = (I₃ − I₁) ÷ (I₀ − I₂), placed in its quarter by the signs of the two differences, and the light goes there and back: find the height there, (φ/2π) × λ/2, in nanometres',
  (p,x)=>qm(x,qd(p.s,Q(2))),
  (p,x)=>[[qm(x,p.s),'there and back is forgotten, so the whole wavelength is used'],[qm(x,qd(p.s,Q(4))),'the halving for there and back is done twice'],[p.b?qm(x,qd(p.b,Q(2))):null,'the ratio alone is used, without the signs of the differences'],[qm(x,qd(qa(p.s,Q(1,2)),Q(2))),'a half turn too many is placed']]));
//@src
S('32·phys2.s_laser','32·phys2','nanometres','a laser’s wavelength',()=>{ const n=pk([633,532,500,640,400]), w=pk(WHO); return {v:Q(n),story:w+' sets up a laser on an optical bench at '+AT()+': its light is '+n+' nm in wavelength.'}; });
S('32·phys2.s_lens','32·phys2','millimetres','a lens’s focus',()=>{ const n=pk([25,50,100,200,250,300,500]), w=pk(WHO); return {v:Q(n),story:w+' picks a lens for a bench of two lenses at '+AT()+': its focus is '+n+' mm.'}; });
