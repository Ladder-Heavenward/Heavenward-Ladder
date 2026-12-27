/* 9·chem5 What Can a Gas's Volume and Speed Tell You? (chemistry). Techniques: weighed-bulb, paired-share, over-water,
   gas-from-a-charge, cavern, pinhole. Numbers only from the page: a bulb's vapour weighed and divided by the moles the gas law gives;
   ethanoic acid 60 g a mole, the bulb's mass over 1 − α/2; water's vapour push 2.3 kPa at 20 °C and 7.4 kPa at 40 °C; carbide about
   64 g a mole (64.1), sold about four fifths pure, one acetylene for each carbide and two waters; a jet burning 7 L an hour; a
   flashing light on one tenth of each cycle uses one tenth of the gas; cavern 93 and 29 million m³, drawn at 4 million a day;
   pinhole rates as one over the square root of the molar mass, oxygen 32, helium 4, air 29; the mass as a known mass times the
   time ratio squared.
   Bulb moles, other jets, stores and gases are said as cases (nitrogen 28 is a textbook mass).
   New unit: grams a mole (a molar mass; leads out by walking the bulb back to grams).
   No link: the grip K of the paired-share technique needs a quadratic past the rung's exact arithmetic for any second crowd; the
   squeeze-factor step of the cavern technique runs on 18000/101.3 × 288.15/320 ÷ 0.86, nothing that stays a small fraction. */
//@nl
const W3_r09chem5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r09chem5=v=>v&&v.p>0&&v.p<=999&&v.q<=12;
/* paired-share: the true mass over the bulb's is one less half the paired share, so the bulb gives F/(1 − α/2) */
nl('9·chem5.pair',{cite:'the paired-share technique',mk:()=>pick([{a:Q(4,5),t:'four fifths'},{a:Q(1,2),t:'half'},{a:Q(2,5),t:'two fifths'},{a:Q(2,3),t:'two thirds'}]),
  say:(p,x,nm)=>'a vapour’s formula gives '+nm+' g a mole, and in the bulb '+p.t+' of its single molecules have joined into pairs; give the molar mass the bulb shows, in g a mole',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,qsub(Q(1),qd(p.a,Q(2)))); return OK_r09chem5(r)?r:null; },
  w:(x,p)=>W3_r09chem5(qd(x,qsub(Q(1),qd(p.a,Q(2)))),[['the half is forgotten, so every paired single is taken away',qd(x,qsub(Q(1),p.a))],['the formula’s mass is multiplied by one less half the share',qm(x,qsub(Q(1),qd(p.a,Q(2))))],['the share is added on as if each pair were a third piece',qm(x,qa(Q(1),qd(p.a,Q(2))))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(p.a)+'/2) = '+r});
/* pinhole: a gas taking t times as long as a known gas through the same hole has the known mass times t squared */
nl('9·chem5.pin',{cite:'the pinhole technique',mk:()=>pick([{g:'oxygen',M:32},{g:'nitrogen',M:28},{g:'helium',M:4}]),
  say:(p,x,nm)=>'an unknown gas takes '+nm+' times as long as '+p.g+', '+p.M+' g a mole, to leak out of the same vessel through the same pinhole; give its molar mass in grams a mole',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(Q(p.M),qm(x,x)); return OK_r09chem5(r)&&!qe(x,Q(1))?r:null; },
  w:(x,p)=>W3_r09chem5(qm(Q(p.M),qm(x,x)),[['the time ratio is not squared',qm(Q(p.M),x)],['the square is divided in, as if slower meant lighter',qd(Q(p.M),qm(x,x))],['the mass is taken to go as the time, then halved',qd(qm(Q(p.M),x),Q(2))]]),
  ln:(x,p,r)=>'M = '+p.M+' × '+qs(x)+'² = '+r});
/* pinhole: rates compare as the root of the masses the other way up, so the masses compare as the rate ratio squared */
nl('9·chem5.fast',{cite:'the pinhole technique',mk:()=>({}),
  say:(p,x,nm)=>'a light gas leaks through a pinhole '+nm+' times as fast as a heavier one at the same temperature and pressure; give how many times the light gas’s molar mass the heavier one’s is',
  f:x=>{ if(!qpos(x)||!qlt(Q(1),x)) return null; const r=qm(x,x); return OK_r09chem5(r)?r:null; },
  w:x=>W3_r09chem5(qm(x,x),[['the masses are taken to go as the rates, so twice as fast means half the mass',x],['the rate ratio is doubled, not squared',qm(x,Q(2))],['the square is turned upside down',qi(qm(x,x))]]),
  ln:(x,p,r)=>qs(x)+'² = '+r});
/* cavern: the drawable gas over the rate of drawing is the days of supply */
nl('9·chem5.days',{cite:'the cavern technique',mk:()=>pick([{c:29,r:4},{c:20,r:2},{c:30,r:5},{c:24,r:3}]),
  say:(p,x,nm)=>'a salt-cavern store holds '+nm+' million m³ of gas in place when full, '+p.c+' million of which must stay to hold the walls, and gas is drawn at '+p.r+' million m³ a day; give the days of supply',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.c),x)) return null; const r=qd(qsub(x,Q(p.c)),Q(p.r)); return OK_r09chem5(r)?r:null; },
  w:(x,p)=>W3_r09chem5(qd(qsub(x,Q(p.c)),Q(p.r)),[['all the gas in place is taken as drawable',qd(x,Q(p.r))],['the gas that must stay is drawn and the rest kept',qd(Q(p.c),Q(p.r))],['the gas that must stay is added on',qd(qa(x,Q(p.c)),Q(p.r))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.c+') ÷ '+p.r+' = '+r});
/* gas-from-a-charge: a light on for one k-th of each cycle makes a cylinder's gas last k times as long */
nl('9·chem5.flash',{cite:'the gas-from-a-charge technique',mk:()=>({k:pick([2,4,5,10])}),
  say:(p,x,nm)=>'a cylinder of acetylene would keep a lighthouse jet burning '+nm+' hours as a steady light; the light now flashes, burning for one '+(p.k===2?'half':p.k===4?'quarter':p.k===5?'fifth':'tenth')+' of each cycle; give the hours the cylinder now lasts',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(p.k)); return OK_r09chem5(r)?r:null; },
  w:(x,p)=>W3_r09chem5(qm(x,Q(p.k)),[['the hours are divided by the share, the wrong way',qd(x,Q(p.k))],['the dark part of the cycle is counted as burning',qm(x,Q(p.k,p.k-1))],['the flashing is taken to add, not multiply',qa(x,Q(p.k))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r+' hours'});
sd('9·chem5.counts','9·chem5','molar masses, time ratios and stores',()=>pick([pick([50,56,69,75,80,90,100,120]),pick([Q(3,2),2,Q(5,4),Q(4,3),3]),pick([50,64,72,128,93,61])]));
//@st
SING['grams a mole']='gram a mole';
['kilopascals','kilopascals of gas','moles of gas','litres of gas','grams','hours'].forEach(u=>{ if(!SING[u]) SING[u]=u.replace(/^(\w+?)s\b/,'$1'); });
const V3_r09chem5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sb_r09chem5=(a,b)=>qa(a,qn(b));
/* weighed-bulb: the grams of vapour a bulb held over the moles the gas law gives */
T('9·chem5.molar','9·chem5','grams','grams a mole','the weighed-bulb technique',
  q=>{ const n=pk([Q(1,100),Q(1,50),Q(1,40),Q(1,20),Q(1,10)].filter(n=>{ const v=qd(q.v,n); return nice(v)&&qf(v)>=16&&qf(v)<=300; })); return n?{n}:null; },
  p=>'that is the vapour a bulb held, filled with nothing but the vapour at a boiling bath’s temperature and the open air’s pressure, then sealed, cooled and weighed; for that bulb the gas law gives '+qs(p.n)+' of a mole: find the molar mass in grams a mole',
  (p,x)=>qd(x,p.n),
  (p,x)=>V3_r09chem5(qd(x,p.n),[[qm(x,p.n),'the mass is multiplied by the moles'],[qd(p.n,x),'the moles are divided by the mass'],[qd(qd(x,p.n),Q(2)),'the vapour is taken as pairs, so the mass is halved']]));
/* pinhole: a known gas's molar mass to an unknown one taking k times as long, the mass times k squared */
T('9·chem5.leak','9·chem5','grams a mole','grams a mole','the pinhole technique',
  q=>{ const k=pk([Q(3,2),Q(2),Q(1,2),Q(3),Q(4,3)].filter(k=>{ const v=qm(q.v,qm(k,k)); return nice(v)&&qf(v)>=2&&qf(v)<=400; })); return k?{k}:null; },
  p=>'that is the molar mass of a known gas, and an unknown gas takes '+qs(p.k)+' times as long to leak out of the same vessel through the same pinhole at the same temperature and pressure: find the unknown gas’s molar mass in grams a mole',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V3_r09chem5(qm(x,qm(p.k,p.k)),[[qm(x,p.k),'the time ratio is not squared'],[qd(x,qm(p.k,p.k)),'the square divides, as if slower meant lighter'],[qd(x,p.k),'the mass is divided by the time ratio']]));
/* over-water: the open air's pressure less water's vapour push is the caught gas's own pressure */
T('9·chem5.dry','9·chem5','kilopascals of gas','kilopascals of gas','the over-water technique',
  q=>{ if(qf(q.v)<20||qf(q.v)>400) return null; const c=pk([[20,'2.3',Q(23,10)],[40,'7.4',Q(37,5)]].filter(c=>nice(sb_r09chem5(q.v,c[2])))); return c?{t:c[0],s:c[1],v:c[2],o:c[0]===20?Q(37,5):Q(23,10)}:null; },
  p=>'that is the whole pressure in a jar of gas caught over water at '+p.t+' °C, the caught gas and water vapour together; water’s own vapour push at '+p.t+' °C is '+p.s+' kPa: find the caught gas’s own pressure in kilopascals',
  (p,x)=>sb_r09chem5(x,p.v),
  (p,x)=>V3_r09chem5(sb_r09chem5(x,p.v),[[x,'the air’s whole pressure is used for the gas'],[qa(x,p.v),'the vapour push is added, not taken off'],[sb_r09chem5(x,p.o),'the vapour push at the other temperature is taken off']]),{par:1});
/* gas-from-a-charge: grams of carbide to moles of acetylene, about 64 g a mole, four fifths pure, one gas for each carbide */
T('9·chem5.carbide','9·chem5','grams','moles of gas','the gas-from-a-charge technique',
  q=>{ const c=pk([[Q(4,5),'sold carbide, about four fifths pure'],[Q(1),'pure carbide']].filter(c=>{ const v=qd(qm(q.v,c[0]),Q(64)); return nice(v)&&qf(v)<=500; })); return c?{u:c[0],t:c[1]}:null; },
  p=>'that is a charge of '+p.t+', calcium carbide of about 64 g a mole, dripped on with water so that each carbide gives one acetylene: find the acetylene, in moles',
  (p,x)=>qd(qm(x,p.u),Q(64)),
  (p,x)=>V3_r09chem5(qd(qm(x,p.u),Q(64)),[[qd(x,Q(64)),'the purity is forgotten'],[qd(x,qm(Q(64),p.u)),'the purity divides instead of multiplies'],[qd(qm(x,qm(p.u,Q(2))),Q(64)),'the two waters are counted as two gases for each carbide'],[qm(qm(x,p.u),Q(64)),'the mass is multiplied by the molar mass']]));
/* gas-from-a-charge: two waters for each carbide, so 36 g of water for each mole of acetylene */
T('9·chem5.water','9·chem5','moles of gas','grams','the gas-from-a-charge technique',
  q=>{ const v=qm(q.v,Q(36)); return nice(v)&&qf(v)<=20000?{}:null; },
  ()=>'that is the acetylene a carbide lamp is to make, one for each carbide, and each carbide takes two waters of 18 g a mole: find the least water the drip must give, in grams',
  (p,x)=>qm(x,Q(36)),
  (p,x)=>V3_r09chem5(qm(x,Q(36)),[[qm(x,Q(18)),'one water is counted for each carbide'],[qm(x,Q(2)),'the moles of water are given as grams'],[qd(x,Q(36)),'the moles are divided by 36']]));
/* gas-from-a-charge: litres of gas over a jet's litres an hour is the hours of light */
T('9·chem5.hours','9·chem5','litres of gas','hours','the gas-from-a-charge technique',
  q=>{ const r=pk([5,6,7,8,10].filter(r=>{ const v=qd(q.v,Q(r)); return nice(v)&&qf(v)<=500; })); return r?{r}:null; },
  p=>'that is the acetylene a charge of carbide gives at the burner’s temperature and pressure, and the lamp’s jet burns '+p.r+' litres an hour: find the hours of light',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V3_r09chem5(qd(x,Q(p.r)),[[qm(x,Q(p.r)),'the litres are multiplied by the rate'],[qd(Q(p.r),x),'the rate is divided by the litres'],[qd(x,Q(60*p.r)),'the litres an hour are taken as litres a minute']]));
//@src
S('9·chem5.s_lamp','9·chem5','grams','a carbide lamp’s charge',()=>{ const n=pk([80,100,160,200,240,320,400]), w=pk(WHO); return {v:Q(n),story:w+' loads an old cave lamp with calcium carbide at '+AT()+': '+n+' grams.'}; });
S('9·chem5.s_baro','9·chem5','kilopascals of gas','a jar of gas over water',()=>{ const n=pk([[Q(1013,10),'101.3'],[Q(100),'100'],[Q(99),'99'],[Q(1023,10),'102.3']]), w=pk(WHO); return {v:n[0],story:w+' catches hydrogen in a jar over water at '+AT()+' and levels the water inside and out, so the jar stands at the open air’s '+n[1]+' kilopascals.'}; });
S('9·chem5.s_bulb','9·chem5','grams','a bulb of vapour',()=>{ const n=pk([[Q(29,50),'0.58'],[Q(23,50),'0.46'],[Q(8,25),'0.32'],[Q(39,50),'0.78'],[Q(37,50),'0.74']]), w=pk(WHO); return {v:n[0],story:w+' weighs a sealed bulb of cooled vapour at '+AT()+': the vapour weighs '+n[1]+' grams.'}; });
