/* 17·chme5 How Are Very Pure Silicon and Metal Powders Made? (chemical engineering, rung 17). Techniques: freezing, zone, silicon,
   pulling, powder, press-and-bake.
   Numbers only from the page: freezing shares 0.1 (the acid's cousin), 0.8 (boron) and 0.35 (phosphorus) in silicon; the layer frozen
   at share g holds k C0 (1 − g)^(k − 1); rod mass as the width squared and glowing surface as the width, 40 to 60 kWh a kilogram;
   crystals grown about a millimetre a minute (2 m in about 33 hours); surface a kilogram as one over the grain size (ten times finer,
   ten times the surface); pressing at about 600 MPa on 0.0015 m², 900 kN. The freezing share 1/2, other speeds, sizes and faces are
   made-up cases.
   No link: the zone technique's 1 − (1 − k) e^(−kx/l) is not exact past x = 0; the press-and-bake shrink, one less the cube root of a
   density ratio, is not exact for the page's densities. */
//@nl
const W_r17chme5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* freezing: the first solid holds k times the melt's strength */
nl('17·chme5.first',{cite:'the freezing technique',mk:()=>pick([{k:Q(1,10),s:'an impurity'},{k:Q(4,5),s:'boron, in molten silicon'},{k:Q(7,20),s:'phosphorus, in molten silicon'}]),
  say:(p,x,nm)=>'a stirred melt holds '+nm+' parts per million of '+p.s+', whose freezing share is '+qs(p.k)+'; give the parts per million in the first solid to freeze',
  f:(x,p)=>qpos(x)?qm(x,p.k):null,
  w:(x,p)=>W_r17chme5(qm(x,p.k),[['the strength is divided by the share',qd(x,p.k)],['the share left in the liquid is used',qm(x,qsub(Q(1),p.k))],['the solid is taken to freeze at the melt’s own strength',x]]),
  ln:(x,p,r)=>qs(p.k)+' × '+qs(x)+' = '+r});
/* freezing: with k = 1/2 the layer frozen at share g holds half the start over the root of one less g */
nl('17·chme5.layer',{cite:'the freezing technique',mk:()=>pick([{g:Q(8,9),r:3},{g:Q(15,16),r:4},{g:Q(24,25),r:5},{g:Q(35,36),r:6}]),
  say:(p,x,nm)=>'a melt holding '+nm+' parts per million of an impurity whose freezing share is 1/2 is frozen slowly from one end; give the parts per million in the layer that freezes when '+qs(p.g)+' of it is solid, k C₀ (1 − g)^(k − 1)',
  f:(x,p)=>qpos(x)?qm(x,Q(p.r,2)):null,
  w:(x,p)=>W_r17chme5(qm(x,Q(p.r,2)),[['every layer is taken to be as pure as the first',qm(x,Q(1,2))],['the k in front is left off',qm(x,Q(p.r))],['the power’s sign is turned, so the layer looks cleaner',qd(x,Q(2*p.r))],['the root is not taken',qm(x,Q(p.r*p.r,2))]]),
  ln:(x,p,r)=>'1/2 × '+qs(x)+' × ('+qs(qsub(Q(1),p.g))+')^(−1/2) = 1/2 × '+qs(x)+' × '+p.r+' = '+r});
/* silicon: a rod's heat lost for each kilogram falls as one over its width, mass going as the width squared */
nl('17·chme5.rods',{cite:'the silicon technique',mk:()=>({r:pick([2,3,4,Q(3,2)])}),
  say:(p,x,nm)=>'a run of silicon rods loses '+nm+' kWh of glow for each kilogram grown, and the next run is carried to rods '+qs(Q(p.r))+' times as thick; their glowing surface goes as the width and their mass as its square: give the kWh lost for each kilogram then',
  f:(x,p)=>qpos(x)?qd(x,Q(p.r)):null,
  w:(x,p)=>W_r17chme5(qd(x,Q(p.r)),[['the loss is divided by the width squared',qd(x,qm(Q(p.r),Q(p.r)))],['the loss is taken to grow with the surface',qm(x,Q(p.r))],['the loss for each kilogram is taken to stay the same',x]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(Q(p.r))+' ÷ '+qs(Q(p.r))+'² = '+r});
/* powder: the surface a kilogram goes as one over the grain size */
nl('17·chme5.finer',{cite:'the powder technique',mk:()=>({k:pick([10,2,5,4])}),
  say:(p,x,nm)=>'an atomised iron powder has '+nm+' square metres of surface a kilogram, and a finer cut has grains '+p.k+' times smaller; give the finer powder’s surface a kilogram, which goes as one over the grain size',
  f:(x,p)=>qpos(x)?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r17chme5(qm(x,Q(p.k)),[['the surface is taken to grow as the size squared',qm(x,Q(p.k*p.k))],['finer grains are taken to have less surface',qd(x,Q(p.k))],['the volume’s cube is used',qm(x,Q(p.k*p.k*p.k))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r});
sd('17·chme5.ppm','17·chme5','impurity strengths, losses and surfaces',()=>pick([100,1000,200,15,50,60,40,12]));
//@st
const DS_r17chme5=v=>String(Math.round(v.p/v.q*1000)/1000);
const SI_r17chme5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chme5=v=>!!v&&v.p>0&&nice(v)&&SI_r17chme5(v);
const V_r17chme5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chme5(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r17chme5=q=>q&&q.v&&q.v.p>0&&q.v.q>=1;
/* silicon: kilograms grown on hot rods to the electricity, 40 to 60 kWh a kilogram */
T('17·chme5.si','17·chme5','kilograms','kilowatt-hours','the silicon technique',
  q=>{ if(!P_r17chme5(q)||qf(q.v)>5000) return null; const k=pk([40,50,60].filter(k=>OK_r17chme5(qm(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is pure silicon grown on rods heated by current in a bell-jar reactor, most of the power glowing away to the cold walls; this plant uses about '+p.k+' kWh for each kilogram: find the electricity, in kilowatt-hours',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17chme5(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the kilograms are divided by the energy a kilogram'],[qm(x,Q(p.k===60?40:60)),'the other end of the 40 to 60 range is used'],[qm(x,Q(p.k,1000)),'the kilowatt-hours are turned into megawatt-hours but still called kilowatt-hours'],[qa(x,Q(p.k)),'the energy a kilogram is added once']]));
/* pulling: millimetres of crystal to the hours of pulling, at the pull speed in mm a minute */
T('17·chme5.pull','17·chme5','millimetres','hours','the pulling technique',
  q=>{ if(!P_r17chme5(q)||qf(q.v)>5000) return null; const v=pk([Q(1),Q(1,2),Q(2),Q(3,2)].filter(v=>OK_r17chme5(qd(q.v,qm(v,Q(60)))))); return v?{v}:null; },
  p=>'that is the length of a silicon crystal pulled slowly from its melt at about '+DS_r17chme5(p.v)+' mm a minute once it has widened to full size: find the time it takes to grow, in hours',
  (p,x)=>qd(x,qm(p.v,Q(60))),
  (p,x)=>V_r17chme5(qd(x,qm(p.v,Q(60))),[[qd(x,p.v),'the minutes are not turned into hours'],[qm(x,qd(p.v,Q(60))),'the length is multiplied by the speed'],[qd(x,qm(p.v,Q(3600))),'an hour is taken as 3600 minutes'],[qd(x,qm(p.v,Q(100))),'an hour is taken as 100 minutes']]));
/* press-and-bake: the pressing pressure to the press force, pressure times the face area */
T('17·chme5.press','17·chme5','megapascals','kilonewtons','the press-and-bake technique',
  q=>{ if(!P_r17chme5(q)||qf(q.v)>2000) return null; const a=pk([1500,1000,2000,500,800,1200].filter(a=>OK_r17chme5(qm(q.v,Q(a,1000))))); return a?{a}:null; },
  p=>'that is the pressure that presses iron powder in a hardened die into a green part whose face is '+p.a.toLocaleString('en-US')+' mm²; a megapascal on a square millimetre is a newton: find the press force, in kilonewtons',
  (p,x)=>qm(x,Q(p.a,1000)),
  (p,x)=>V_r17chme5(qm(x,Q(p.a,1000)),[[qm(x,Q(p.a)),'the newtons are not turned into kilonewtons'],[qm(x,Q(p.a,1000000)),'the newtons are turned into meganewtons but called kilonewtons'],[qd(x,Q(p.a,1000)),'the pressure is divided by the area'],[qm(x,Q(p.a,100)),'a kilonewton is taken as a hundred newtons']]));
//@src
S('17·chme5.s_rods','17·chme5','kilograms','a bell-jar run of silicon',()=>{ const n=pk([206,400,600,1000,100]), w=pk(WHO); return {v:Q(n),story:w+' weighs the silicon rods from one bell-jar run at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
S('17·chme5.s_crystal','17·chme5','millimetres','a pulled crystal',()=>{ const n=pk([2000,1500,1200,1800,900]), w=pk(WHO); return {v:Q(n),story:w+' measures a silicon crystal pulled at '+AT()+': '+n.toLocaleString('en-US')+' millimetres long.'}; });
S('17·chme5.s_press','17·chme5','megapascals','a powder press setting',()=>{ const n=pk([600,400,500,800,700]), w=pk(WHO); return {v:Q(n),story:w+' sets a powder press at '+AT()+' to '+n+' megapascals.'}; });
