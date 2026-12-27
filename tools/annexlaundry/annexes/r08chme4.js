/* 8·chme4 How Are Melts and Powders Turned Into Beads and Pellets? (chemical engineering, rung 8). Techniques: bead-tower, layering,
   balling, die, granulating-drum, blending. Numbers only from the page: drops falling about 6 m/s against air rising 1 m/s down 50 m;
   granules 3 times the seed's width, seed mass the product over 27; damp balls 9% water; holes 6 mm wide and 30 mm long, sawdust
   160 and pellets 650 kg a cubic metre as piled; a loop of 4 t sent back for each tonne of product; urea 46-0-0, phosphate 0-46-0,
   potash 0-0-60, a grade the percent of each nutrient by mass. Other speeds, size ratios, water shares and loops are made-up cases.
   No link: the drum's riding speed (42.3 over the square root of its width) gives no exact number at this rung. */
//@nl
const W_r08chme4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* die: the channel ratio, a hole's length over its width */
nl('8·chme4.channel',{cite:'the die technique',mk:()=>({d:pick([6,6,4,8])}),
  say:(p,x,nm)=>'a die mill’s holes are '+p.d+' mm wide and '+nm+' mm long; give the channel ratio, the hole’s length over its width',
  f:(x,p)=>{ if(!qpos(x)||x.p>300) return null; const r=qd(x,Q(p.d)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r08chme4(qd(x,Q(p.d)),[['the width is divided by the length',qd(Q(p.d),x)],['the length is multiplied by the width',qm(x,Q(p.d))],['the width is taken off the length',qpos(qsub(x,Q(p.d)))?qsub(x,Q(p.d)):null],['the width is doubled, as if it were a radius',qd(x,Q(2*p.d))]]),
  ln:(x,p,r)=>'channel ratio = '+qs(x)+' ÷ '+p.d+' = '+r});
/* blending: a grade's percent of a nutrient to the kilograms of it in a tonne */
nl('8·chme4.grade',{cite:'the blending technique',mk:()=>({}),
  say:(p,x,nm)=>'a plant food’s grade gives its nitrogen as '+nm+' percent of its mass; give the kilograms of nitrogen in a tonne of it',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=60?Q(10*n):null; },
  w:x=>{ const n=wh(x); return W_r08chme4(Q(10*n),[['the percent is read as kilograms',Q(n)],['the tonne is taken as 100 kg, so the percent is divided by ten',Q(n,10)],['the rest of the tonne is given',Q(1000-10*n)],['the percent is taken of 10,000 kg',Q(100*n)]]); },
  ln:(x,p,r)=>qs(x)+'% of 1000 kg = '+r});
sd('8·chme4.counts','8·chme4','hole lengths and grades',()=>pick([pick([12,18,24,30,36,48]),pick([10,15,20,46,60])]));
//@st
const V_r08chme4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* bead-tower: metres fallen to seconds, the height over the net speed */
T('8·chme4.tower','8·chme4','metres','seconds','the bead-tower technique',
  q=>{ const c=pk([[6,1],[5,1],[7,2],[6,2]].filter(([d,a])=>nice(qd(q.v,Q(d-a)))&&qf(q.v)<=200)); return c?{d:c[0],a:c[1]}:null; },
  p=>'that is the height drops of melt fall down a bead tower, at about '+p.d+' m/s against cool air rising at '+p.a+' m/s: find the fall time in seconds, the height over the net speed',
  (p,x)=>qd(x,Q(p.d-p.a)),
  (p,x)=>V_r08chme4(qd(x,Q(p.d-p.a)),[[qd(x,Q(p.d)),'the rising air is left out'],[qd(x,Q(p.d+p.a)),'the two speeds are added'],[qm(x,Q(p.d-p.a)),'the height is multiplied by the speed']]));
const qsub_r08chme4=(a,b)=>qa(a,qm(b,Q(-1)));
/* layering: tonnes of product to tonnes of seed, over the cube of the size ratio */
T('8·chme4.seed','8·chme4','tonnes','tonnes','the layering technique',
  q=>{ const k=pk([2,3].filter(k=>nice(qd(q.v,Q(k*k*k)))&&qf(q.v)<=20000)); return k?{k}:null; },
  p=>'that is the product of a layering plant, granules grown to '+p.k+' times the width of the seed each grew from, one seed to a granule: find the seed mass needed, in tonnes',
  (p,x)=>qd(x,Q(p.k*p.k*p.k)),
  (p,x)=>V_r08chme4(qd(x,Q(p.k*p.k*p.k)),[[qd(x,Q(p.k)),'the mass is taken to go as the width'],[qd(x,Q(p.k*p.k)),'the mass is taken to go as the square of the width'],[qsub_r08chme4(x,qd(x,Q(p.k*p.k*p.k))),'the melt laid on is given, not the seeds']]));
/* balling: tonnes of dry powder to tonnes of water to dry off again, s% of the damp ball */
T('8·chme4.ball','8·chme4','tonnes','tonnes','the balling technique',
  q=>{ const s=pk([9,10,20,25].filter(s=>nice(qm(q.v,Q(s,100-s)))&&qf(q.v)<=20000)); return s?{s}:null; },
  p=>'that is the dry powder rolled into balls on a balling pan, and the damp balls are '+p.s+'% water by mass: find the water to be driven off again, in tonnes',
  (p,x)=>qm(x,Q(p.s,100-p.s)),
  (p,x)=>V_r08chme4(qm(x,Q(p.s,100-p.s)),[[qm(x,Q(p.s,100)),'the percent is taken of the dry powder, not of the damp ball'],[qm(x,Q(100,100-p.s)),'the damp balls are given, not the water'],[qm(x,Q(100-p.s,100)),'the dry share is taken of the powder']]));
/* die: cubic metres of a load to kilograms, by its bulk density; the stuff rides as q.sub */
T('8·chme4.load','8·chme4','cubic metres','kilograms','the die technique',
  (q,c)=>{ const D=[['sawdust',160,650],['wood pellets',650,160]]; const m=q.sub?D.find(a=>a[0]===q.sub):pk(D); if(!m) return null; const v=qm(q.v,Q(m[1])); return nice(v)&&qf(v)<=60000?{sub:m[0],k:m[1],o:m[2],dealt:!q.sub}:null; },
  p=>(p.dealt?'the load is '+p.sub+'; ':'')+'that is the space a load fills as piled, and '+p.sub+' weighs '+p.k+' kg a cubic metre as piled: find the load’s mass in kilograms',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r08chme4(qm(x,Q(p.k)),[[qm(x,Q(p.o)),'the other bulk density is used'],[qd(x,Q(p.k)),'the volume is divided by the bulk density'],[qm(x,Q(1000)),'the load is taken to weigh a tonne a cubic metre, as water does']]));
/* granulating-drum: tonnes of product to tonnes through the drum, product times one plus the loop ratio */
T('8·chme4.drum','8·chme4','tonnes','tonnes','the granulating-drum technique',
  q=>{ const L=pk([4,4,3,5,2].filter(L=>qf(q.v)*(1+L)<=60000&&nice(q.v))); return L?{L}:null; },
  p=>'that is the product a granulating drum makes, and for each tonne of it about '+p.L+' tonnes of crushed oversize and fines go round again: find what the drum and dryer must handle, in tonnes',
  (p,x)=>qm(x,Q(1+p.L)),
  (p,x)=>V_r08chme4(qm(x,Q(1+p.L)),[[qm(x,Q(p.L)),'only the loop is counted'],[x,'the dryer is sized for the product alone'],[qa(x,Q(p.L)),'the loop ratio is added as tonnes']]));
/* blending: kilograms of a nutrient wanted to kilograms of the straight granule carrying it; the nutrient rides as q.sub */
T('8·chme4.blend','8·chme4','kilograms','kilograms','the blending technique',
  (q,c)=>{ const G=[['nitrogen','urea granules',46,60],['phosphate','phosphate granules',46,60],['potash','potash granules',60,46]]; const m=q.sub?G.find(a=>a[0]===q.sub):pk(G.filter(a=>nice(qm(q.v,Q(100,a[2]))))); if(!m||qf(q.v)>600) return null; const v=qm(q.v,Q(100,m[2])); return nice(v)?{sub:m[0],g:m[1],s:m[2],o:m[3],dealt:!q.sub}:null; },
  p=>'that is the '+p.sub+' wanted in a tonne of a bulk blend, and '+p.g+' carry '+p.s+'% of their mass as '+p.sub+', counted in its fixed form: find the '+p.g+' needed, in kilograms',
  (p,x)=>qm(x,Q(100,p.s)),
  (p,x)=>V_r08chme4(qm(x,Q(100,p.s)),[[qm(x,Q(p.s,100)),'the share is multiplied, not divided into'],[qm(x,Q(100,p.o)),'the other granule’s share is used'],[x,'the granules are taken to be all '+p.sub]]));
//@src
S('8·chme4.s_truck','8·chme4','cubic metres','a truckload of dried sawdust',()=>{ const n=pk([20,30,40,60,80]), w=pk(WHO); return {v:Q(n),sub:'sawdust',story:w+' tips a truckload of dried sawdust at a pellet mill at '+AT()+': '+n+' cubic metres as piled.'}; });
S('8·chme4.s_plant','8·chme4','tonnes','a granule plant’s hourly product',()=>{ const n=pk([16,20,25,40,54,80]), w=pk(WHO); return {v:Q(n),story:w+' reads the screened product leaving a plant-food line at '+AT()+': '+n+' tonnes in an hour.'}; });
S('8·chme4.s_need','8·chme4','kilograms','a nutrient wanted in a tonne',()=>{ const s=pk(['nitrogen','potash','phosphate']), n=s==='potash'?pk([60,90,120,150,300]):pk([46,92,138,230]), w=pk(WHO); return {v:Q(n),sub:s,story:w+' works out a blend at '+AT()+': a tonne of it must carry '+n+' kilograms of '+s+'.'}; });
