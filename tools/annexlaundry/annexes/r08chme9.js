/* 8·chme9 How Is Milk or Coffee Turned Into Powder? (chemical engineering, rung 8). Techniques: mist-dryer, drying-air,
   floating-bed, vapour-drying. Numbers only from the page: thick milk half water dried to a powder 96% dry; a drop cut a tenth as
   wide makes 10³ drops; 2400 kJ to boil a kilogram near 50 °C; air 1 kJ a kilogram for each degree, 200 °C in and 90 °C out;
   10 N a kilogram over the plate's area (400 kg on 2 m²); 334 kJ to melt and 2500 to boil a kilogram of ice. Other dry shares,
   air temperatures and plate areas are made-up cases. All techniques linked. */
//@nl
const W_r08chme9=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* mist-dryer: a drop cut into drops 1/n as wide makes n³ of them */
nl('8·chme9.drops',{cite:'the mist-dryer technique',mk:()=>({}),
  say:(p,x,nm)=>'a mist maker cuts one drop of milk into drops '+nm+' times narrower, the milk the same; give how many drops it makes from one',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(n*n*n):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r08chme9(Q(n*n*n),[['the width ratio is squared, not cubed',Q(n*n)],['the width ratio is tripled, not cubed',Q(3*n)],['one drop is taken for each step of the ratio',x]]); },
  ln:(x,p,r)=>'drops from one = '+qs(x)+'³ = '+r});
sd('8·chme9.ratios','8·chme9','how many times narrower the drops are',()=>pick([2,3,4,5,6]));
//@st
const qsub_r08chme9=(a,b)=>qa(a,qn(b)), F_r08chme9=a=>a.p/a.q, qlt_r08chme9=(a,b)=>a.p*b.q<b.p*a.q;
const V_r08chme9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r08chme9(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* mist-dryer: kilograms of liquid fed to the water removed, by a balance on the dry part; powder 96% dry */
T('8·chme9.water','8·chme9','kilograms','kilograms','the mist-dryer technique',
  q=>{ const d=pk([48,60,40,50,72].filter(d=>nice(qm(q.v,Q(96-d,96)))&&F_r08chme9(q.v)<=20000)); return d?{d}:null; },
  p=>'that is the thick liquid fed to a mist dryer, '+p.d+'% of it the dry part, which keeps its mass; the powder leaves 96% dry: find the water removed, in kilograms',
  (p,x)=>qm(x,Q(96-p.d,96)),
  (p,x)=>V_r08chme9(qm(x,Q(96-p.d,96)),[[qm(x,Q(100-p.d,100)),'the powder is taken to leave bone dry'],[qm(x,Q(p.d,96)),'the powder is given, not the water removed'],[qm(x,Q(96-p.d,100)),'the two shares are taken away as if both were of the feed']]));
/* drying-air: kilograms of water removed to the heat it takes, 2400 kJ a kilogram near 50 °C */
T('8·chme9.heat','8·chme9','kilograms','kilojoules of heat','the drying-air technique',
  q=>nice(q.v)&&F_r08chme9(q.v)<=40?{}:null,
  ()=>'that is the water a mist dryer removes, and each kilogram takes about 2400 kilojoules to boil off near 50 °C, the drops’ own warmth: find the heat it needs, in kilojoules',
  (p,x)=>qm(x,Q(2400)),
  (p,x)=>V_r08chme9(qm(x,Q(2400)),[[qm(x,Q(2734)),'the heat to melt ice is added, as if the water were frozen'],[qm(x,Q(110)),'the air’s drop in degrees is used for the heat a kilogram'],[qm(x,Q(50)),'the drops’ 50 °C is used for the heat a kilogram']]));
/* drying-air: kilojoules the air must bring to the kilograms of air, heat over the air drop */
T('8·chme9.air','8·chme9','kilojoules of heat','kilograms','the drying-air technique',
  q=>{ const c=pk([[200,90],[180,80],[200,80],[160,80],[220,100]].filter(([a,b])=>nice(qd(q.v,Q(a-b)))&&F_r08chme9(qd(q.v,Q(a-b)))>=1)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the heat a dryer’s air must bring in; the air enters at '+p.a+' °C and leaves at '+p.b+' °C, and each kilogram of air gives about 1 kilojoule for each degree it cools: find the air needed, in kilograms',
  (p,x)=>qd(x,Q(p.a-p.b)),
  (p,x)=>V_r08chme9(qd(x,Q(p.a-p.b)),[[qd(x,Q(p.a)),'the inlet temperature is used, not the drop'],[qd(x,Q(p.b)),'the outlet temperature is used, not the drop'],[qd(x,Q(p.a+p.b)),'the two temperatures are added, not taken away']]));
/* floating-bed: kilograms of grains on the plate to the push lost across the layer, weight over area */
T('8·chme9.bed','8·chme9','kilograms','kilopascals','the floating-bed technique',
  q=>{ const A=pk([Q(1),Q(2),Q(4),Q(5),Q(1,2)].filter(A=>nice(qd(q.v,qm(A,Q(100))))&&F_r08chme9(q.v)<=5000)); return A?{A}:null; },
  p=>'that is the layer of grains floating on rising air over a perforated plate of '+qs(p.A)+' square metre'+(qe(p.A,Q(1))||qlt_r08chme9(p.A,Q(1))?'':'s')+'; the push the air loses across the layer is its weight, 10 newtons a kilogram, over the plate’s area: find it in kilopascals',
  (p,x)=>qd(x,qm(p.A,Q(100))),
  (p,x)=>V_r08chme9(qd(x,qm(p.A,Q(100))),[[qd(x,qm(p.A,Q(1000))),'the 10 newtons a kilogram is left out'],[qd(x,p.A),'the pascals are taken as kilopascals'],[qd(qm(x,p.A),Q(100)),'the weight is multiplied by the area']]));
/* vapour-drying: kilograms of ice to the heat to turn it straight to vapour, 334 + 2500 kJ a kilogram */
T('8·chme9.ice','8·chme9','kilograms','kilojoules of heat','the vapour-drying technique',
  q=>nice(q.v)&&F_r08chme9(q.v)<=35?{}:null,
  ()=>'that is the ice in frozen food on the shelves of a vapour dryer, and it leaves as vapour without melting, taking its heat of melting, 334 kilojoules a kilogram, and its heat to boil, 2500, together: find the heat it needs, in kilojoules',
  (p,x)=>qm(x,Q(2834)),
  (p,x)=>V_r08chme9(qm(x,Q(2834)),[[qm(x,Q(2500)),'the heat of melting is forgotten'],[qm(x,Q(334)),'only the heat of melting is counted'],[qm(x,Q(2166)),'the heat of melting is taken off, not added']]));
//@src
S('8·chme9.s_milk','8·chme9','kilograms','thick milk for a mist dryer',()=>{ const n=pk([480,600,960,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' reads the thick milk fed to a mist dryer at '+AT()+': '+n.toLocaleString('en-US')+' kg in an hour.'}; });
S('8·chme9.s_ice','8·chme9','kilograms','frozen coffee on a dryer’s trays',()=>{ const n=pk([10,12,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' weighs the frozen coffee granules spread on a vapour dryer’s trays at '+AT()+': '+n+' kg.'}; });
