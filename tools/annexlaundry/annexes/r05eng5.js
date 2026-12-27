/* 5·eng5 How Does Shape Get More From the Same Material? (engineering, rung 5). Techniques: shape, depth, shape-ratio, scale.
   Numbers only from the page: 4 litres in a pan 20 cm a side (1/10 per cm) or a tray 40 × 100 cm (1 per cm), a layer of depth d
   shows 1/d; a strip 30 by 3 mm, flat or on edge, 10 times the depth; inlet half of D, casing one and a half D (D 80 or 160 mm);
   a copy k times longer: areas k², volumes and weights k³, weight on each cm² k times; a cube shows 6/s.
   Other depths, sizes and scale factors are stated cases. No new units. All techniques linked. */
//@nl
const W_r05eng5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r05eng5=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* shape: a layer's surface per volume is one over its depth */
nl('5·eng5.layer',{cite:'the shape technique',mk:()=>({}),
  say:(p,x,nm)=>'a liquid is spread in a layer '+nm+' cm deep, heat and steam passing through its top face; give its surface per volume, per cm',
  f:x=>qpos(x)&&x.p<=12?OK_r05eng5(qd(Q(1),x)):null,
  w:x=>W_r05eng5(qd(Q(1),x),[['the depth itself is given',x],['both faces are counted, as for a sheet in air',qd(Q(2),x)],['the depth is squared',qd(Q(1),qm(x,x))]]),
  ln:(x,p,r)=>'surface per volume = A ÷ (A × d) = 1 ÷ '+qs(x)+' = '+r});
/* depth: a strip turned from flat to on edge, its depth goes from its thickness to its width */
nl('5·eng5.depth',{cite:'the depth technique',mk:()=>({t:pick([1,2,3])}),
  say:(p,x,nm)=>'a strip '+nm+' mm wide and '+p.t+' mm thick is turned from lying flat to standing on its edge; give how many times its depth grows',
  f:(x,p)=>qpos(x)&&qlt(Q(p.t),x)&&x.q<=12&&qlt(x,Q(200))?OK_r05eng5(qd(x,Q(p.t))):null,
  w:(x,p)=>W_r05eng5(qd(x,Q(p.t)),[['the thickness is put over the width',qd(Q(p.t),x)],['the depth’s gain is squared, a stiffness sum that waits for rung 16',qm(qd(x,Q(p.t)),qd(x,Q(p.t)))],['the thickness is taken off the width',qsub(x,Q(p.t))]]),
  ln:(x,p,r)=>'depth on edge ÷ depth flat = '+qs(x)+' ÷ '+p.t+' = '+r});
/* scale: a cube of side s shows 6s² over s³, that is 6/s */
nl('5·eng5.cube',{cite:'the scale technique',mk:()=>({}),
  say:(p,x,nm)=>'a cube has sides '+nm+' cm long; give its surface per volume, per cm',
  f:x=>qpos(x)&&x.p<=60&&x.q<=12?OK_r05eng5(qd(Q(6),x)):null,
  w:x=>W_r05eng5(qd(Q(6),x),[['one face is counted, not six',qd(Q(1),x)],['the volume is put over the surface',qd(x,Q(6))],['the side is squared, as if area were over length',qd(Q(6),qm(x,x))]]),
  ln:(x,p,r)=>'6s² ÷ s³ = 6 ÷ '+qs(x)+' = '+r});
/* scale: the weight on each unit of a supporting area grows k times */
nl('5·eng5.press',{cite:'the scale technique',mk:()=>({k:pick([2,3,5,10])}),
  say:(p,x,nm)=>'the weight on each square centimetre of a model’s legs is '+nm+', and a copy keeps every shape ratio with every length '+p.k+' times longer; give the weight on each square centimetre of the copy’s legs, in the same unit',
  f:(x,p)=>qpos(x)&&x.q<=12?OK_r05eng5(qm(x,Q(p.k))):null,
  w:(x,p)=>W_r05eng5(qm(x,Q(p.k)),[['the weight’s growth is used alone, as if the area held',qm(x,Q(p.k*p.k*p.k))],['the area’s growth is used, not volume over area',qm(x,Q(p.k*p.k))],['a scaled copy is taken to need no new check',x]]),
  ln:(x,p,r)=>p.k+'³ ÷ '+p.k+'² = '+p.k+': '+qs(x)+' × '+p.k+' = '+r});
sd('5·eng5.sizes','5·eng5','depths, sides and widths',()=>pick([1,2,3,4,5,6,10,30,Q(1,2)]));
//@st
const V_r05eng5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* shape: litres spread in a layer d cm deep to the square centimetres of surface it shows */
T('5·eng5.spread','5·eng5','litres','square centimetres','the shape technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const d=pk([Q(1),Q(2),Q(1,2),Q(5),Q(10)].filter(d=>{ const v=qd(qm(q.v,Q(1000)),d); return nice(v)&&qf(v)<=99999&&qf(v)>=1; })); return d?{d}:null; },
  p=>'that is the volume of a liquid spread in a layer '+qs(p.d)+' cm deep, and a litre is 1,000 cubic centimetres: find the surface it shows, in square centimetres',
  (p,x)=>qd(qm(x,Q(1000)),p.d),
  (p,x)=>V_r05eng5(qd(qm(x,Q(1000)),p.d),[[qd(x,p.d),'the litres are not turned into cubic centimetres'],[qm(qm(x,Q(1000)),p.d),'the volume is multiplied by the depth'],[qd(qm(x,Q(100)),p.d),'a litre is taken as 100 cubic centimetres']]));
/* shape-ratio: millimetres of a pump wheel's width D to millimetres of a part written as a share of D */
T('5·eng5.ratio','5·eng5','millimetres','millimetres','the shape-ratio technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; if(qf(q.v)>20000) return null; const m=pk([[Q(1,2),'inlet'],[Q(3,2),'casing']].filter(([s])=>nice(qm(q.v,s)))); return m?{s:m[0],n:m[1]}:null; },
  p=>'that is the width D of a pump’s spinning wheel, and the design sheet writes the '+p.n+' as '+qs(p.s)+' of D, a shape ratio with no units: find the '+p.n+' in millimetres',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r05eng5(qm(x,p.s),[[qd(x,p.s),'the width is divided by the ratio'],[x,'the wheel’s width is taken for the part'],[qm(x,qm(p.s,p.s)),'the ratio is squared, as for an area']]));
/* scale: kilograms of a model to kilograms of a copy k times longer, k³ */
T('5·eng5.weigh','5·eng5','kilograms','kilograms','the scale technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const k=pk([2,3,5,10].filter(k=>nice(qm(q.v,Q(k*k*k)))&&qf(q.v)*k*k*k<=99999)); return k?{k}:null; },
  p=>'that is the weight of a scale model, and the full copy keeps every shape ratio with every length '+p.k+' times longer, so every volume is '+p.k+' × '+p.k+' × '+p.k+' times as big: find the copy’s weight in kilograms',
  (p,x)=>qm(x,Q(p.k*p.k*p.k)),
  (p,x)=>V_r05eng5(qm(x,Q(p.k*p.k*p.k)),[[qm(x,Q(p.k)),'the weight is taken to grow as the length'],[qm(x,Q(p.k*p.k)),'the weight is taken to grow as the area'],[qm(x,Q(3*p.k)),'the power is read as times three']]));
//@src
S('5·eng5.s_juice','5·eng5','litres','juice to boil down',()=>{ const n=pk([2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' boils down apple juice at '+AT()+': '+n+' litres.'}; });
S('5·eng5.s_model','5·eng5','kilograms','a scale model',()=>{ const n=pk([1,2,3,5]), w=pk(WHO); return {v:Q(n),story:w+' builds a scale model of a garden bench at '+AT()+'; it weighs '+n+' kilogram'+(n===1?'':'s')+'.'}; });
S('5·eng5.s_wheel','5·eng5','millimetres','a pump wheel',()=>{ const n=pk([80,120,160,200,240]), w=pk(WHO); return {v:Q(n),story:w+' draws a pump at '+AT()+' whose spinning wheel is '+n+' mm wide.'}; });
