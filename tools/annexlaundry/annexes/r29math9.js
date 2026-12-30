/* 29·math9 What Shape Does a Soap Film or Balloon Take? (mathematics, rung 29). Techniques: pinched-tube, unstretched-disc,
   rolled-conic, two-function. Numbers from the page: a square sealed bag holds about 0.19 w³ (tube guess 0.318 w³, end loss 0.128 w³);
   the foil balloon of two discs, a = 50 cm, holds about 152 litres, and a sphere as wide holds half as much again; an ellipse with
   half-axes α and b rolled along the axis traces a curve with H = 1/(2α) and neck and bulge α ∓ √(α² − b²), which add to 2α
   (α = 5, b = 4 mm: neck 2, bulge 8); Δp = 2γH with γ = 0.072 N/m for water, H = 100 a metre giving 14.4 Pa; φ₁² + φ₂² + φ₃² = 0 for
   f = 1, g = z. Bag widths other than 20 cm are made-up cases.
   No link: the unstretched-disc rim radius a/1.3110 and volume (2π/3) a r² come from root-of-four totals and π, never exact. */
//@nl
const F_r29math9=a=>a.p/a.q;
const W_r29math9=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r29math9=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* rolled-conic: H = 1/(2α), α in millimetres, H in bends a metre: 500/α */
nl('29·math9.bend',{cite:'the rolled-conic technique',mk:()=>({}),
  say:(p,x,nm)=>'an ellipse whose long half-axis α is '+nm+' mm is rolled along an axis, and its focus traces a spun surface of one average bend H = 1/(2α); give H in bends a metre',
  f:x=>x.p>0?G_r29math9(qd(Q(500),x)):null,
  w:x=>W_r29math9(qd(Q(500),x),[['the 2 is left out, H = 1/α',qd(Q(1000),x)],['α is used in metres but the 2 is put on top',qd(Q(2000),x)],['the millimetres are not turned into metres',qd(Q(1,2),x)],['the half-axis is doubled instead of halved in the bend',qd(Q(250),x)]]),
  ln:(x,p,r)=>'H = 1/(2α) = 1/(2 · '+qs(x)+' mm) = 1000/(2 · '+qs(x)+') a metre = '+r});
/* rolled-conic: the neck and the bulge are the two roots of y² − 2αy + b² = 0, so they add to 2α */
nl('29·math9.bulge',{cite:'the rolled-conic technique',mk:()=>({a:pick([5,10,13,15,17,25])}),
  say:(p,x,nm)=>'a spun surface of one average bend comes from an ellipse with long half-axis α = '+p.a+' mm; its neck radius is '+nm+' mm, and neck and bulge are α ∓ √(α² − b²): give the bulge radius in mm',
  f:(x,p)=>x.p>0&&F_r29math9(x)<p.a?G_r29math9(qa(Q(2*p.a),qn(x))):null,
  w:(x,p)=>W_r29math9(qa(Q(2*p.a),qn(x)),[['the neck is taken off α, not 2α',qa(Q(p.a),qn(x))],['the neck is added to α',qa(Q(p.a),x)],['the bulge is taken as twice α',Q(2*p.a)],['the neck is added to 2α',qa(Q(2*p.a),x)]]),
  ln:(x,p,r)=>'neck + bulge = 2α: bulge = 2 · '+p.a+' − '+qs(x)+' = '+r});
/* rolled-conic: the pressure step Δp = 2γH with γ = 0.072 N/m for water */
nl('29·math9.press',{cite:'the rolled-conic technique',mk:()=>({}),
  say:(p,x,nm)=>'a water surface, pull γ = 0.072 newtons a metre, has average bend H = '+nm+' a metre all over; give how many pascals the pressure inside beats the outside by, Δp = 2γH',
  f:x=>x.p>0?G_r29math9(qm(x,Q(18,125))):null,
  w:x=>W_r29math9(qm(x,Q(18,125)),[['the 2 is left out',qm(x,Q(9,125))],['the two main bends are each taken as H and added again, 4γH',qm(x,Q(36,125))],['γ is read as 0.72',qm(x,Q(36,25))]]),
  ln:(x,p,r)=>'Δp = 2 · 0.072 · '+qs(x)+' = '+r});
/* two-function: with f = 1 and g = t real, φ₁² + φ₃² must equal −φ₂² = ((1 + t²)/2)² */
nl('29·math9.squares',{cite:'the two-function technique',mk:()=>({}),
  say:(p,x,nm)=>'the two-function recipe with f = 1 and g = z is read at the real point z = '+nm+', where φ₁ = ½(1 − z²), φ₂ = ½i(1 + z²) and φ₃ = z; give φ₁² + φ₃², which must cancel φ₂²',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=5?G_r29math9(qm(qa(Q(1),qm(x,x)),qm(qa(Q(1),qm(x,x)),Q(1,4)))):null; },
  w:x=>{ const s=qm(x,x); return W_r29math9(qm(qm(qa(Q(1),s),qa(Q(1),s)),Q(1,4)),[['the squares are not taken: ½(1 + z²) is given',qm(qa(Q(1),s),Q(1,2))],['φ₃² is left out',qm(qm(qa(Q(1),qn(s)),qa(Q(1),qn(s))),Q(1,4))],['the ½ is not squared',qm(qm(qa(Q(1),s),qa(Q(1),s)),Q(1,2))],['φ₃ is added unsquared',qa(qm(qm(qa(Q(1),qn(s)),qa(Q(1),qn(s))),Q(1,4)),x)]]); },
  ln:(x,p,r)=>'¼(1 − '+qs(x)+'²)² + '+qs(x)+'² = ¼(1 + '+qs(x)+'²)² = '+r});
sd('29·math9.sizes','29·math9','half-axes, necks and points',()=>pick([1,2,3,4,5,Q(5,2),8,10]));
//@st
const S4_r29math9=v=>{ const f=qf(v); return f>0&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
/* the walk shows amounts as 1.0 to 999.9 with an SI prefix, so a value and its slips must fit one decimal there */
const D1_r29math9=v=>{ let f=qf(v); if(!(f>0)) return false; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r29math9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pinched-tube: centimetres of a square bag's side to millilitres held, about 0.19 w³ */
T('29·math9.bag','29·math9','centimetres','millilitres','the pinched-tube technique',
  (q,c)=>{ const w=q.v; if(!(w.p>0)||qf(w)>100) return null; const c3=qm(qm(w,w),w), v=qm(c3,Q(19,100)); return nice(v)&&S4_r29math9(v)&&[v,qm(c3,Q(159,500)),qm(c3,Q(16,125)),qm(qm(w,w),Q(19,100))].every(D1_r29math9)?{}:null; },
  ()=>'that is the side of a square bag of paper, sealed on all four edges and blown up; paper does not stretch, so its ends pinch flat, and the fitted rule gives about 0.19 w³: find about how much air it holds, in millilitres (a cubic centimetre is a millilitre)',
  (p,x)=>qm(qm(qm(x,x),x),Q(19,100)),
  (p,x)=>{ const c=qm(qm(x,x),x); return V_r29math9(qm(c,Q(19,100)),[[qm(c,Q(159,500)),'the tube guess, h w²/π, is used and the pinched ends are forgotten'],[qm(c,Q(16,125)),'only the end loss, 0.128 w³, is given'],[qm(qm(x,x),Q(19,100)),'the side is squared, not cubed']]); });
/* unstretched-disc: litres in the foil balloon to litres in a sphere as wide, half as much again */
T('29·math9.sphere','29·math9','litres','litres','the unstretched-disc technique',
  q=>{ const v=qm(q.v,Q(3,2)); return nice(v)&&S4_r29math9(v)&&qf(v)<=900?{}:null; },
  ()=>'that is how much gas a balloon of two flat foil discs holds when filled without stretching, flat in the middle and upright at the rim; a sphere as wide as its rim holds half as much again: find the sphere’s volume in litres',
  (p,x)=>qm(x,Q(3,2)),
  (p,x)=>V_r29math9(qm(x,Q(3,2)),[[qm(x,Q(2)),'half as much again is read as twice'],[qm(x,Q(2,3)),'the sphere is taken to hold less, the share turned over'],[qm(x,Q(1,2)),'only the half is given, not added on']]));
//@src
S('29·math9.s_bag','29·math9','centimetres','a sealed paper bag',()=>{ const n=10, w=pk(WHO); return {v:Q(n),story:w+' seals a small square paper bag on all four edges at '+AT()+': each side is '+n+' centimetres.'}; });
S('29·math9.s_foil','29·math9','litres','a foil party balloon',()=>{ const n=pk([2,4,6,10,20,40]), w=pk(WHO); return {v:Q(n),story:w+' fills a foil party balloon of two sealed discs at '+AT()+': it takes '+n+' litres of gas.'}; });
