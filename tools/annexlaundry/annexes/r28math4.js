/* 28·math4 Which Slopes Stand In for Others? (mathematics, rung 28). Techniques: three-slopes, level-equation, departure, scaling,
   whole-vector, whole-grid, slicing, three-shadows.
   Numbers from the page: water's (∂P/∂T)_V = α/κ ≈ 4.5 × 10⁵ Pa per K; air squeezed with no heat, C_V = 2.5R, T V^0.4 kept (a 32nd of
   the volume gives 4 times the temperature, since 32^0.4 = 4); carbon dioxide's a = 0.364, so U − U° = −a/V, 364 J in a 1 litre bottle;
   Y = 3K^(1/3)L^(2/3): the kilns get a third, the potters two thirds; three springs of 100 N per m, push 10 N on the first cart,
   x = (1/15, 1/30) m, so the first cart moves 2f/(3k); the sheet with rows (2, 1), (0, 1.5); shadows 12, 15, 20 cm², V ≤ 60 cm³.
   Bottles other than 1 litre, stiffer springs and other shadow sets are made-up cases.
   No link: the slicing technique's land between contours is 1000π square metres, never exact. */
//@nl
const W_r28math4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r28math4=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* scaling: a function that scales with power k has Σ xᵢ ∂f/∂xᵢ = k f; the kilns' pay is K Y_K = Y/3 */
nl('28·math4.share',{cite:'the scaling technique',mk:()=>pick([{w:'the kiln hours',k:Q(1,3),c:'a third'},{w:'the potters’ hours',k:Q(2,3),c:'two thirds'}]),
  say:(p,x,nm)=>'a pottery makes Y = 3K^(1/3)L^(2/3) pots a week, which doubles when both inputs double, and this week Y = '+nm+'; each input is paid its partial slope times its amount, at 1 a pot: give the pots paid to '+p.w,
  f:(x,p)=>x.p>0?G_r28math4(qm(x,p.k)):null,
  w:(x,p)=>W_r28math4(qm(x,p.k),[['the other input’s share is given',qm(x,qa(Q(1),qn(p.k)))],['the inputs are taken to share the pots equally',qd(x,Q(2))],['the whole output is paid to one input',x],['the power is read as the share of the other input, then doubled',qm(x,qm(p.k,Q(2)))]]),
  ln:(x,p,r)=>'power 1: each pays its power’s share, '+qs(p.k)+' · '+qs(x)+' = '+r});
/* whole-grid: the slope of ln det A by the entry a₁₁ is entry (1, 1) of (A⁻¹)ᵀ, d / det A */
nl('28·math4.logdet',{cite:'the whole-grid technique',mk:()=>pick([{b:1,c:0,d:Q(3,2)},{b:2,c:0,d:2},{b:1,c:0,d:3},{b:1,c:1,d:2},{b:2,c:1,d:3},{b:1,c:2,d:4},{b:1,c:1,d:1}]),
  say:(p,x,nm)=>'a straight map has a grid A with rows ('+nm+', '+p.b+') and ('+p.c+', '+qs(p.d)+'); give the slope of ln det A as its top-left entry is nudged, the matching entry of (A⁻¹)ᵀ',
  f:(x,p)=>{ const det=qa(qm(x,p.d),Q(-p.b*p.c)); return x.p>0&&det.p>0?G_r28math4(qd(p.d,det)):null; },
  w:(x,p)=>{ const det=qa(qm(x,p.d),Q(-p.b*p.c)); return W_r28math4(qd(p.d,det),[['the slope of det A itself, its stand-in, is given',p.d],['1 over the entry is taken, as if A were a single number',qd(Q(1),x)],['the cross part bc is added, not taken off, in the determinant',qd(p.d,qa(qm(x,p.d),Q(p.b*p.c)))],['the off-corner entry is put on top',p.b?qd(Q(p.b),det):null],['the slope of 1 over det A is taken as 1 over det A',qd(Q(1),det)],['det A itself is given',det]]); },
  ln:(x,p,r)=>'det A = '+qs(x)+' · '+qs(p.d)+' − '+p.b+' · '+p.c+'; slope = '+qs(p.d)+' ÷ det A = '+r});
sd('28·math4.counts','28·math4','outputs and grid entries',()=>pick([1,2,3,4,6,9,12,27,54]));
//@st
const S4_r28math4=v=>{ const f=qf(v); return f>0&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
/* three-slopes: kelvin of warming of a sealed vessel brim-full of water to kilopascals of pressure climb, α/κ ≈ 450 kPa a kelvin */
T('28·math4.climb','28·math4','kelvin','kilopascals','the three-slopes technique',
  q=>qf(q.v)<=12&&nice(qm(q.v,Q(450)))&&S4_r28math4(qm(q.v,Q(450)))?{}:null,
  ()=>'that is how much a sealed steel vessel filled to the brim with water near 20 °C is warmed; water swells by 2.07 ten-thousandths of its volume a kelvin and shrinks by 4.59 ten-thousand-millionths a pascal, and with the volume held the pressure climbs by α/κ, about 450 kilopascals a kelvin: find the climb in kilopascals',
  (p,x)=>qm(x,Q(450)),
  (p,x)=>[[qm(x,Q(45,10)),'four and a half atmospheres a degree is read as four and a half kilopascals'],[qm(x,Q(45)),'a power of ten is lost in α/κ'],[qm(x,Q(4500)),'a power of ten is gained in α/κ']]);
/* level-equation: kelvin of air before to kelvin after a no-heat squeeze to a 32nd of its volume, T V^0.4 kept */
T('28·math4.squeeze','28·math4','kelvin','kelvin','the level-equation technique',
  q=>qf(q.v)>=10&&qf(q.v)<=2000&&nice(q.v)&&S4_r28math4(qm(q.v,Q(4)))?{}:null,
  ()=>'that is the temperature of a mole of air squeezed slowly in a cylinder that passes no heat to a 32nd of its volume; the factor 1/T makes its step exact, so T V^0.4 stays fixed, with C_V = 2.5R, and 32^0.4 = 4: find its temperature after the squeeze in kelvin',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>[[qm(x,Q(32)),'the temperature is taken to grow as the volume shrinks, as if the pressure were held'],[qd(x,Q(4)),'the gas is taken to cool when squeezed'],[qm(x,Q(2)),'the power 0.4 is read as a fifth of the volume ratio’s two-fifths, 32 to the power 0.2']]);
/* departure: litres of bottle holding a mole of carbon dioxide to joules its energy sits below the ideal, a/V with a = 0.364 (not walked back) */
T('28·math4.depart','28·math4','litres','joules','the departure technique',
  (q,c)=>{ const v=qd(Q(364),q.v); return qf(q.v)>=0.25&&qf(q.v)<=40&&nice(v)&&S4_r28math4(v)?{}:null; },
  ()=>'that is the size of a bottle holding one mole of carbon dioxide; its molecules pull on one another, so the gas law has the term a/V² with a = 0.364 in metre units, and its energy sits a/V below the ideal gas’s at the same temperature and volume, which is 364 joules in a 1 litre bottle: find how many joules below the ideal its energy sits',
  (p,x)=>qd(Q(364),x),
  (p,x)=>[[qm(Q(364),x),'the departure is taken to grow with the bottle, not shrink'],[qd(Q(364,1000),x),'a is used with the volume in litres, so the 1000 from litres to cubic metres is lost'],[qd(Q(182),x),'the total of a/V² is taken as a/(2V)']]);
/* whole-vector: newtons of steady push on the first of two carts held by three equal springs to millimetres it moves, 2f/(3k) */
T('28·math4.carts','28·math4','newtons','millimetres','the whole-vector technique',
  q=>{ const k=pk([100,200,500,1000].filter(k=>{ const v=qd(qm(q.v,Q(2000)),Q(3*k)); return nice(v)&&S4_r28math4(v)&&qf(v)<=900&&qf(v)>=1; })); return k?{k}:null; },
  p=>'that is a steady push on the first of two carts held on a track between two walls by three equal springs of '+p.k+' newtons a metre, wall to cart, cart to cart, cart to wall; setting every partial slope of the energy to 0 gives Kx = f with K = '+p.k+'(2, −1; −1, 2), so the first cart moves 2f/(3k): find that move in millimetres',
  (p,x)=>qd(qm(x,Q(2000)),Q(3*p.k)),
  (p,x)=>[[qd(qm(x,Q(1000)),Q(p.k)),'only the spring next to the cart is counted'],[qd(qm(x,Q(1000)),Q(3*p.k)),'the second cart’s move, f/(3k), is given'],[qd(qm(x,Q(1000)),Q(2*p.k)),'the second cart is held still, so two springs share the push']]);
/* three-shadows: one shadow's square centimetres to the most volume, √(A₁A₂A₃), read in millilitres (not walked back) */
T('28·math4.shadows','28·math4','square centimetres','millilitres','the three-shadows technique',
  (q,c)=>{ const R=v=>{ const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
    const m=pk([[15,20],[12,15],[12,20],[6,24],[8,18],[10,40],[20,45],[12,27]].filter(([a,b])=>{ const v=R(qm(q.v,Q(a*b))); return v&&nice(v)&&S4_r28math4(v)&&qf(v)<=900; })); return m?{a:m[0],b:m[1],v:R(qm(q.v,Q(m[0]*m[1])))}:null; },
  p=>'that is the area of a carved block’s shadow from straight above, and its shadows from the front and from the side are '+p.a+' and '+p.b+' square centimetres; its volume squared is at most the product of the three, with a box along the camera directions reaching it: find that most volume in millilitres, a cubic centimetre being a millilitre',
  (p,x)=>p.v,
  (p,x)=>[[qm(x,Q(p.a*p.b)),'the root of the product is not taken'],[qa(qa(x,Q(p.a)),Q(p.b)),'the three areas are added'],[qd(p.v,Q(2)),'each shadow is taken as twice the face it shows']]);
//@src
S('28·math4.s_warm','28·math4','kelvin','a sealed vessel warmed',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' warms a sealed steel vessel brim-full of water at '+AT()+' by '+n+' kelvin.'}; });
S('28·math4.s_bottle','28·math4','litres','a bottle of carbon dioxide',()=>{ const n=pk([1,2,4,7,13]), w=pk(WHO); return {v:Q(n),story:w+' fills a bottle with one mole of carbon dioxide at '+AT()+': the bottle holds '+n+' litre'+(n===1?'':'s')+'.'}; });
S('28·math4.s_shadow','28·math4','square centimetres','a carved block photographed from above',()=>{ const n=pk([12,15,20,24,30]), w=pk(WHO); return {v:Q(n),story:w+' photographs a carved block straight from above at '+AT()+': its shadow is '+n+' square centimetres.'}; });
