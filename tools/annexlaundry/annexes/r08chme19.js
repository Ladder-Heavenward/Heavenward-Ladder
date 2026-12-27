/* 8·chme19 How Does a Lump Burn or Roast From the Outside In? (reactors and catalysis, rung 8). Techniques: shrinking-core,
   shell-slow, lime, shaft, rotary, roaster. Numbers only from the page: stone left = (core ÷ lump)³; with a slow shell, 1 h at 20 mm
   grows as the size squared; CaCO₃ 100 g → CaO 56 g + CO₂ 44 g; 178 kJ a mole; 3.2 GJ a tonne of lime against 3.6 GJ of fuel
   (89%), a long rotary kiln 6 to 9 and with a preheater about 5 GJ.
   No link: the roaster technique gives no figures; the rotary technique's grain sum (1000² = a million) is the shell-slow square
   rule at a size too large for a card, and its fuel figures are dealt as cases in the shaft link's share. */
//@nl
const W3_r08chme19=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* shaft: the share of a kiln's fuel that drives the change, 3.2 GJ a tonne of lime over the fuel used */
nl('8·chme19.share',{cite:'the shaft technique',mk:()=>({}),
  say:(p,x,nm)=>'a lime kiln burns '+nm+' GJ of fuel for each tonne of lime, and the change itself takes at least 3.2 GJ a tonne; give the share of the fuel that drives the change',
  f:x=>qpos(x)&&!qlt(x,Q(16,5))&&qlt(x,Q(21))?qd(Q(16,5),x):null,
  w:x=>W3_r08chme19(qd(Q(16,5),x),[['the share is turned upside down',qd(x,Q(16,5))],['the share lost is given, not the share used',qsub(Q(1),qd(Q(16,5),x))],['the heat a tonne is taken off the fuel instead of divided',qsub(x,Q(16,5))]]),
  ln:(x,p,r)=>'3.2 ÷ '+qs(x)+' = '+r});
sd('8·chme19.fuel','8·chme19','fuel burned for each tonne of lime, in GJ',()=>pick([Q(18,5),Q(4),Q(5),Q(32,5),Q(8),Q(6),Q(16,3)]));
//@st
const V3_r08chme19=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const qsub_r08chme19=(a,b)=>qa(a,qm(b,Q(-1)));
/* shrinking-core: a lump's weight to the weight of stone still unburnt, × (core ÷ lump)³ */
T('8·chme19.core','8·chme19','grams','grams','the shrinking-core technique',
  q=>{ const f=q.v.p/q.v.q; if(f<=0||f>20000) return null; const k=pk([Q(1,2),Q(1,3),Q(2,3),Q(3,4),Q(1,4)].filter(k=>nice(qm(q.v,qm(k,qm(k,k)))))); return k?{k}:null; },
  p=>'that is the weight of a round lump of limestone burning from its skin inward, and a cut shows a core of stone whose radius is '+qs(p.k)+' of the lump’s; the share still unreacted is the cube of that ratio: find the weight of stone still unburnt in grams',
  (p,x)=>qm(x,qm(p.k,qm(p.k,p.k))),
  (p,x)=>V3_r08chme19(qm(x,qm(p.k,qm(p.k,p.k))),[[qm(x,p.k),'the share left is taken as the radius ratio'],[qm(x,qm(p.k,p.k)),'the ratio is squared, as for an area'],[qm(x,qsub_r08chme19(Q(1),qm(p.k,qm(p.k,p.k)))),'the share done is given, not the share left']]));
/* shell-slow: a lump's size to its time to finish, 1 h at 20 mm and the square of the size */
T('8·chme19.time','8·chme19','millimetres','hours','the shell-slow technique',
  (q,c)=>{ const f=q.v.p/q.v.q; if(f<=0||f>200) return null; const v=qd(qm(q.v,q.v),Q(400)); return nice(v)?{}:null; },
  p=>'that is the size of a lump of a limestone whose lumps of 20 mm take 1 hour to burn through, and timings show crossing the shell is the slow step, so the time grows with the square of the size: find the time to finish in hours',
  (p,x)=>qd(qm(x,x),Q(400)),
  (p,x)=>V3_r08chme19(qd(qm(x,x),Q(400)),[[qd(x,Q(20)),'the time is taken in proportion to the size, as when the core’s face is slow'],[qd(qm(x,x),Q(20)),'the size is squared but not the 20'],[qd(qm(x,qm(x,x)),Q(8000)),'the time is taken to grow as the cube, as the volume does']]));
/* lime: grams of pure limestone to moles, 100 g a mole */
T('8·chme19.mol','8·chme19','grams','moles','the lime technique',
  (q,c)=>{ const v=qd(q.v,Q(100)); return qf(q.v)<=100000&&nice(v)?{}:null; },
  p=>'that is a weight of pure limestone, CaCO₃, and with calcium 40, carbon 12 and oxygen 16 a mole of it weighs 100 g: find the moles',
  (p,x)=>qd(x,Q(100)),
  (p,x)=>V3_r08chme19(qd(x,Q(100)),[[qd(x,Q(56)),'the weight of a mole of quicklime is used'],[qm(x,Q(100)),'the weight is multiplied by a mole’s weight'],[qd(x,Q(68)),'the oxygen is counted once, as if it were CaCO']]));
/* lime: moles of limestone burned to grams of quicklime or carbon dioxide given off */
T('8·chme19.lime','8·chme19','moles','grams','the lime technique',
  q=>{ const m=q.sub?[['quicklime',56],['carbon dioxide',44]].find(a=>a[0]===q.sub):pk([['quicklime',56],['carbon dioxide',44]]); if(!m||qf(q.v)>1000) return null; return {s:m[0],k:m[1],dealt:!q.sub}; },
  p=>'that is the moles of limestone burned, each mole of CaCO₃ giving a mole of CaO, 56 g, and a mole of CO₂, 44 g: find the grams of '+p.s+' it gives',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V3_r08chme19(qm(x,Q(p.k)),[[qm(x,Q(100)),'the weight of the stone itself is given'],[qm(x,Q(p.k===56?44:56)),'the other product’s weight is used'],[qd(x,Q(p.k)),'the moles are divided by a mole’s weight']]));
/* lime: moles of limestone burned to the heat taken in, 178 kJ a mole */
T('8·chme19.heat','8·chme19','moles','kilojoules','the lime technique',
  q=>{ const f=q.v.p/q.v.q; return f>0&&f<=500&&nice(qm(q.v,Q(178)))?{}:null; },
  p=>'that is the moles of limestone given up to quicklime, a change that takes in about 178 kJ for each mole: find the least heat it takes in kilojoules',
  (p,x)=>qm(x,Q(178)),
  (p,x)=>V3_r08chme19(qm(x,Q(178)),[[qd(x,Q(178)),'the moles are divided by the heat a mole'],[qm(x,Q(178*56)),'the heat a mole is taken as a gram of lime and multiplied by 56'],[qa(x,Q(178)),'the heat a mole is added']]));
//@src
S('8·chme19.s_lump','8·chme19','millimetres','a lump of limestone',()=>{ const n=pk([10,20,30,40,60,80]), w=pk(WHO); return {v:Q(n),story:w+' sorts stone for a kiln at '+AT()+': the lumps are '+n+' mm across.'}; });
S('8·chme19.s_stone','8·chme19','grams','a sample of limestone',()=>{ const n=pk([100,200,250,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' weighs a sample of pure limestone at '+AT()+': '+n.toLocaleString('en-US')+' grams.'}; });
S('8·chme19.s_mol','8·chme19','moles','a charge of limestone in a test furnace',()=>{ const n=pk([2,5,10,20,50]), w=pk(WHO); return {v:Q(n),story:w+' loads a test furnace at '+AT()+' with '+n+' moles of pure limestone.'}; });
