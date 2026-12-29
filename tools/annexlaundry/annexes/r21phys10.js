/* 21·phys10 What Can Surface Tension Move? (physics, rung 21). Techniques: bent-surface, uneven-pull, ring, hovering, peel, crack.
   Numbers only from the page: clean water pulls 72 mN on each metre of edge, soapy water about 30, so a strip is pushed by 42 mN/m times
   its width (2 cm: 0.84 mN); a wide puddle is 2 sin(θ/2) ℓ thick, a hovering drop behaving as θ = 180°, 2ℓ; peel pull per width
   G/(1 − cos θ): equal to G at a right angle, half folded back; a hanging weight at a right angle measures G = mg/b (100 g on 2 cm tape:
   49 N/m, g = 9.8); crack spacing in proportion to the layer's thickness. Edge and peel angles with exact cosines (60°, 120°, cosines
   4/5 and 3/5), tape widths, and the reference layer and spacing in the crack link are made-up cases.
   No link: the bent-surface technique's fall e^(−x/ℓ) and its length √(γ/ρg) are never exact rationals; the ring technique and the
   120° balance of the crack technique carry no amount to compute. All links are stations: no plain-number step on the page. */
//@st
const OK_r21phys10=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21phys10=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21phys10(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21phys10=a=>a.p/a.q, G_r21phys10=Q(49,5);
/* uneven-pull: millimetres of strip width to millinewtons of push, (72 − 30) mN a metre × width */
T('21·phys10.drag','21·phys10','millimetres','millinewtons','the uneven-pull technique',
  q=>F_r21phys10(q.v)>=1&&F_r21phys10(q.v)<=200&&OK_r21phys10(qd(qm(q.v,Q(42)),Q(1000)),'millinewtons')?{}:null,
  ()=>'that is the width of a strip of water skin with soapy water behind it, pulling about 30 mN on each metre of edge, and clean water in front, pulling 72; the two pulls are opposite, so the strip is pushed by their difference times its width: find the push in millinewtons',
  (p,x)=>qd(qm(x,Q(42)),Q(1000)),
  (p,x)=>V_r21phys10(qd(qm(x,Q(42)),Q(1000)),'millinewtons',[[qd(qm(x,Q(72)),Q(1000)),'the soapy side’s pull is forgotten'],[qd(qm(x,Q(102)),Q(1000)),'the two pulls are added, though they are opposite'],[qm(x,Q(42)),'the millimetres are not turned into metres']]));
/* hovering: millimetres of ℓ to millimetres of puddle thickness, 2 sin(θ/2) ℓ */
T('21·phys10.puddle','21·phys10','millimetres','millimetres','the hovering technique',
  q=>{ const c=pk([[Q(1),'180°, as for a drop hovering on its own vapour'],[Q(1),'180°, as for a drop hovering on its own vapour'],[Q(1,2),'60°'],[Q(4,5),'an angle whose half has sine 4/5'],[Q(3,5),'an angle whose half has sine 3/5']].filter(([s])=>F_r21phys10(q.v)<=20&&OK_r21phys10(qm(q.v,qm(Q(2),s)),'millimetres'))); return c?{s:c[0],as:c[1]}:null; },
  p=>'that is the length ℓ = √(γ/ρg) for a liquid, and a wide puddle of it is 2 sin(θ/2) ℓ thick, θ its edge angle; here the edge angle is '+p.as+': find the puddle’s thickness in millimetres',
  (p,x)=>qm(x,qm(Q(2),p.s)),
  (p,x)=>V_r21phys10(qm(x,qm(Q(2),p.s)),'millimetres',[[qm(x,p.s),'the 2 is left off'],[qm(x,Q(2)),'the sine is left out, as if every drop hovered'],[x,'the puddle is taken to be ℓ thick'],[qm(x,qm(Q(4),p.s)),'the 2 is counted twice']]));
/* peel: newtons that peel at a right angle to newtons at angle θ, ÷ (1 − cos θ) */
T('21·phys10.peel','21·phys10','newtons','newtons','the peel technique',
  q=>{ const c=pk([[Q(-1),'folded straight back, at 180°'],[Q(1,2),'60° from the surface'],[Q(4,5),'an angle from the surface whose cosine is 4/5'],[Q(3,5),'an angle from the surface whose cosine is 3/5'],[Q(-1,2),'120° from the surface']].filter(([c])=>F_r21phys10(q.v)<=200&&OK_r21phys10(qd(q.v,qa(Q(1),qm(c,Q(-1)))),'newtons'))); return c?{c:c[0],as:c[1]}:null; },
  p=>'that is the pull that peels a strip of tape held at a right angle to the surface, which is its bond energy times its width; pulled at '+p.as+', the strip’s pulling end moves 1 − cos θ for each length peeled, so the pull is the right-angle pull over 1 − cos θ: find that pull in newtons',
  (p,x)=>qd(x,qa(Q(1),qm(p.c,Q(-1)))),
  (p,x)=>V_r21phys10(qd(x,qa(Q(1),qm(p.c,Q(-1)))),'newtons',[[qm(x,qa(Q(1),qm(p.c,Q(-1)))),'the pull is multiplied by 1 − cos θ, not divided'],[x,'the pull is taken to be the same at every angle'],[qd(x,qa(Q(1),p.c)),'1 + cos θ is used'],[qd(x,p.c),'the pull is divided by the cosine']]));
/* peel: grams hung at a right angle to newtons a metre of bond energy, mg ÷ b */
T('21·phys10.bond','21·phys10','grams','newtons a metre','the peel technique',
  q=>{ const c=pk([[Q(1,50),'2 cm'],[Q(1,40),'2.5 cm'],[Q(1,20),'5 cm'],[Q(1,100),'1 cm'],[Q(1,25),'4 cm']].filter(([b])=>F_r21phys10(q.v)>=10&&F_r21phys10(q.v)<=5000&&OK_r21phys10(qd(qm(qd(q.v,Q(1000)),G_r21phys10),b),'newtons a metre'))); return c?{b:c[0],bs:c[1]}:null; },
  p=>'that is a weight hung straight down from a strip of tape '+p.bs+' wide that it peels slowly and steadily; at a right angle the pull per width equals the bond energy, the work to unstick a square metre, taking g as 9.8 m/s²: find the bond energy in newtons a metre',
  (p,x)=>qd(qm(qd(x,Q(1000)),G_r21phys10),p.b),
  (p,x)=>V_r21phys10(qd(qm(qd(x,Q(1000)),G_r21phys10),p.b),'newtons a metre',[[qd(qd(x,Q(1000)),p.b),'the mass is used for the weight, g left out'],[qm(qm(qd(x,Q(1000)),G_r21phys10),p.b),'the pull is multiplied by the width'],[qm(qd(x,Q(1000)),G_r21phys10),'the width is left out'],[qd(qm(x,G_r21phys10),p.b),'the grams are not turned into kilograms']]));
/* crack: centimetres of layer thickness to centimetres of crack spacing, in proportion */
T('21·phys10.crack','21·phys10','centimetres','centimetres','the crack technique',
  q=>{ const c=pk([[1,5],[2,10],[1,4],[2,6],[3,12],[1,3]].filter(([t,s])=>F_r21phys10(q.v)>=1/2&&F_r21phys10(q.v)<=40&&OK_r21phys10(qm(q.v,Q(s,t)),'centimetres'))); return c?{t:c[0],s:c[1]}:null; },
  p=>'that is the thickness of a drying mud layer; on the same ground a layer '+p.t+' cm thick cracked into pieces about '+p.s+' cm across, and since the ground holds a layer back over about its own thickness, the spacing grows in proportion to the thickness: find the spacing in centimetres',
  (p,x)=>qm(x,Q(p.s,p.t)),
  (p,x)=>V_r21phys10(qm(x,Q(p.s,p.t)),'centimetres',[[x,'the spacing is taken to equal the thickness'],[qd(Q(p.s*p.t),x),'a thicker layer is taken to crack finer'],[qm(x,Q(p.s*p.s,p.t*p.t)),'the spacing is taken to go as the square of the thickness']]));
//@src
S('21·phys10.s_tape','21·phys10','grams','a weight hung from tape',()=>{ const n=pk([50,100,150,200,250,500]), w=pk(WHO); return {v:Q(n),story:w+' hangs a weight from a strip of tape stuck under a shelf at '+AT()+': '+n+' grams.'}; });
S('21·phys10.s_boat','21·phys10','millimetres','a paper boat',()=>{ const n=pk([10,15,20,25,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' cuts a soap-driven paper boat at '+AT()+': its stern is '+n+' mm wide.'}; });
