/* 12·space How Do Astronauts Breathe? (spacecraft, rung 12). Techniques: cabin-oxygen, canister, trading-salt, cell-water, condensing,
   suit-push, steady-volume, airlock. Numbers only from the page: 0.84 kg of oxygen a person a day, 32 g a mole; oxygen’s own push 0.21
   of air’s (101 kPa → 21 kPa); 1.09 kg of lithium hydroxide a person a day if every grain reacts, three quarters reacting; the salt
   trades 3 moles of oxygen for 2 of carbon dioxide (26.25 mol O₂ → 35 mol salt, 17.5 mol CO₂), 71 g a mole; two moles of electrons
   for each mole of water, 18 g a mole; 1.8 kg of water breathed out a person a day, 2260 J a gram given up; T = P r at 30 kPa and 0.06 m
   (1800 N a metre); work = push × volume, 30 kPa and 0.4 L (12 J); 300 passes of an airlock, pumped down to a tenth (101 to 10 kPa).
   Crews, trip lengths, shares that react, radii, volumes and pump-down pushes besides these are made-up cases of the same rules.
   No new units.
   No link: the swing-bed side of the canister technique (a crossing of two lines needs the bed’s own mass, a second input); the
   cell-water step from charge to electrons (96,500 coulombs a mole gives no exact small answer); the dew temperature (read from a table
   of vapour pushes, a choice, not a step on an amount). */
//@st
const OK_r12space=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,6],metres:[-9,3],newtons:[-6,9],joules:[-9,9],pascals:[-3,9],moles:[-6,3],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12space=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12space(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r12space=a=>a.p/a.q;
const G_r12space=(r,u,c)=>OK_r12space(r,u)&&V_r12space(r,u,c).length>=2;
/* cabin-oxygen: a trip's days to the oxygen a crew breathes, crew × days × 0.84 kg */
const O_r12space=(p,x)=>qm(x,Q(21*p.n,25)), WO_r12space=(p,x)=>[[qm(x,Q(21,25)),'the crew is left out, as if one person flew'],[qd(x,Q(21*p.n,25)),'the days are divided by the daily oxygen'],[qm(x,Q(21*p.n,250)),'0.84 is read as 0.084'],[qm(x,Q(p.n*21,50)),'each person’s day is halved, as if they slept off the rest']];
T('12·space.oxygen','12·space','days','kilograms','the cabin-oxygen technique',
  q=>{ if(F_r12space(q.v)>200) return null; const n=pk([2,3,4,5,6].filter(n=>G_r12space(O_r12space({n},q.v),'kilograms',WO_r12space({n},q.v)))); return n?{n}:null; },
  p=>'that is the length of a trip for a crew of '+p.n+'; each person breathes about 0.84 kg of oxygen a day: find the oxygen the crew breathe in kilograms',
  O_r12space,(p,x)=>V_r12space(O_r12space(p,x),'kilograms',WO_r12space(p,x)));
/* cabin-oxygen: kilograms of oxygen to moles, 32 grams a mole */
T('12·space.omoles','12·space','kilograms','moles','the cabin-oxygen technique',
  (q,c)=>(!q.sub||q.sub==='oxygen')&&F_r12space(q.v)<=500&&G_r12space(qm(q.v,Q(125,4)),'moles',[[qm(q.v,Q(1,32)),''],[qm(q.v,Q(125,2)),''],[qm(q.v,Q(32000)),'']])?{}:null,
  ()=>'that is a mass of oxygen gas, whose molecule weighs 32 grams a mole: find how many moles it is',
  (p,x)=>qm(x,Q(125,4)),
  (p,x)=>V_r12space(qm(x,Q(125,4)),'moles',[[qm(x,Q(1,32)),'the kilograms are not turned into grams'],[qm(x,Q(125,2)),'oxygen is taken as single atoms of 16 grams a mole'],[qm(x,Q(32000)),'the grams are multiplied by 32 instead of divided']]));
/* cabin-oxygen: a cabin's total push to oxygen's own push, its share of the whole */
T('12·space.share','12·space','kilopascals','kilopascals','the cabin-oxygen technique',
  q=>{ if(F_r12space(q.v)>400) return null; const m=pk([['air',Q(21,100)],['air',Q(21,100)],['pure oxygen',Q(1)]].filter(m=>G_r12space(qm(q.v,m[1]),'kilopascals',[[qd(q.v,Q(21,100)),''],[qm(q.v,Q(79,100)),''],[m[1].p===1?qm(q.v,Q(21,100)):q.v,'']]))); return m?{g:m[0],s:m[1]}:null; },
  p=>'that is the total push of a cabin filled with '+p.g+', and a crew breathes by oxygen’s own push, its share of the whole'+(p.g==='air'?', 0.21 in air':', the whole of it in pure oxygen')+': find oxygen’s own push in kilopascals',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r12space(qm(x,p.s),'kilopascals',p.s.p===1?[[qm(x,Q(21,100)),'oxygen is given air’s share though the cabin holds pure oxygen'],[qm(x,Q(79,100)),'the share of the rest of air is taken'],[qm(x,Q(1,2)),'oxygen is taken as half of any cabin gas']]:[[x,'the cabin is judged by its total push'],[qm(x,Q(79,100)),'the share of nitrogen is taken instead of oxygen’s'],[qd(x,Q(21,100)),'the push is divided by the share']]));
/* canister: lithium hydroxide if every grain reacted to what must be carried, over the share that reacts */
T('12·space.lioh','12·space','kilograms','kilograms','the canister technique',
  q=>{ if(F_r12space(q.v)>200) return null; const s=pk([Q(3,4),Q(2,3),Q(4,5),Q(3,5)].filter(s=>G_r12space(qd(q.v,s),'kilograms',[[qm(q.v,s),''],[q.v,''],[qa(q.v,qm(q.v,qa(Q(1),qn(s)))),'']]))); return s?{s}:null; },
  p=>'that is the lithium hydroxide a crew’s carbon dioxide needs if every grain reacts; in a real canister the air finds paths through the bed and only '+qs(p.s)+' of the grains react before the gas comes through: find the mass to carry in kilograms',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r12space(qd(x,p.s),'kilograms',[[qm(x,p.s),'the mass is multiplied by the share that reacts instead of divided'],[x,'every grain is taken to react'],[qa(x,qm(x,qa(Q(1),qn(p.s)))),'the share left unreacted is added on, not divided out']]));
/* canister: a trip's days to the lithium hydroxide used, crew × days × 1.09 kg if every grain reacts */
T('12·space.cans','12·space','days','kilograms','the canister technique',
  q=>{ if(F_r12space(q.v)>100) return null; const n=pk([2,3,4,5,6].filter(n=>G_r12space(qm(q.v,Q(109*n,100)),'kilograms',[[qm(q.v,Q(109,100)),''],[qm(q.v,Q(109*n,75)),''],[qm(q.v,Q(109*n,200)),''],[qm(q.v,Q(109*n,50)),''],[qm(q.v,Q(n)),'']]))); return n?{n}:null; },
  p=>'that is the length of a trip for a crew of '+p.n+'; if every grain reacts, each person’s carbon dioxide takes 1.09 kg of lithium hydroxide a day: find the absorbent the crew use, before any allowance for grains that do not react, in kilograms',
  (p,x)=>qm(x,Q(109*p.n,100)),
  (p,x)=>V_r12space(qm(x,Q(109*p.n,100)),'kilograms',[[qm(x,Q(109,100)),'the crew is left out'],[qm(x,Q(109*p.n,75)),'the three quarters that react is divided out, though the ask is for every grain reacting'],[qm(x,Q(109*p.n,200)),'the canister swapped twice a day is taken to halve the need'],[qm(x,Q(109*p.n,50)),'the canister swapped twice a day is taken to double the need'],[qm(x,Q(p.n)),'each person is taken to need one kilogram a day']]));
/* trading-salt: moles of oxygen the crew use to moles of salt, 4 of salt for 3 of oxygen */
T('12·space.salt','12·space','moles','moles','the trading-salt technique',
  q=>F_r12space(q.v)<=5000&&G_r12space(qm(q.v,Q(4,3)),'moles',[[qm(q.v,Q(3,4)),''],[qm(q.v,Q(2,3)),''],[qm(q.v,Q(3,2)),'']])?{}:null,
  ()=>'those are the moles of oxygen a crew use; a cartridge of potassium superoxide gives three moles of oxygen for every four moles of salt, and is sized to the oxygen: find the moles of salt',
  (p,x)=>qm(x,Q(4,3)),
  (p,x)=>V_r12space(qm(x,Q(4,3)),'moles',[[qm(x,Q(3,4)),'the ratio is turned over'],[qm(x,Q(2,3)),'the carbon dioxide ratio, two for three, is used'],[qm(x,Q(3,2)),'the salt is sized to the carbon dioxide, three for two']]));
/* trading-salt: moles of oxygen the salt gives to the moles of carbon dioxide it takes, 2 for 3 */
T('12·space.takes','12·space','moles','moles','the trading-salt technique',
  q=>F_r12space(q.v)<=5000&&G_r12space(qm(q.v,Q(2,3)),'moles',[[qm(q.v,Q(3,2)),''],[q.v,''],[qm(q.v,Q(4,3)),'']])?{}:null,
  ()=>'those are the moles of oxygen a cartridge of potassium superoxide gives; the salt trades three moles of oxygen for two of carbon dioxide: find the moles of carbon dioxide it takes',
  (p,x)=>qm(x,Q(2,3)),
  (p,x)=>V_r12space(qm(x,Q(2,3)),'moles',[[qm(x,Q(3,2)),'the trade is turned over'],[x,'one mole of carbon dioxide is taken for each mole of oxygen'],[qm(x,Q(4,3)),'the salt’s own moles are given']]));
/* trading-salt: moles of salt to grams, 71 grams a mole */
T('12·space.saltg','12·space','moles','grams','the trading-salt technique',
  (q,c)=>F_r12space(q.v)<=500&&G_r12space(qm(q.v,Q(71)),'grams',[[qd(q.v,Q(71)),''],[qm(q.v,Q(39)),''],[qm(q.v,Q(55)),'']])?{}:null,
  ()=>'those are the moles of potassium superoxide, KO₂, in a cartridge; potassium is about 39 and oxygen 16 on the scale of grams a mole: find the salt’s mass in grams',
  (p,x)=>qm(x,Q(71)),
  (p,x)=>V_r12space(qm(x,Q(71)),'grams',[[qd(x,Q(71)),'the moles are divided by the grams a mole'],[qm(x,Q(39)),'only the potassium is weighed'],[qm(x,Q(55)),'one oxygen atom is counted, not two']]));
/* cell-water: moles of electrons driven round a power cell's wire to moles of water made, one for every two */
T('12·space.cell','12·space','moles of electrons','moles','the cell-water technique',
  q=>F_r12space(q.v)<=5000&&G_r12space(qm(q.v,Q(1,2)),'moles',[[q.v,''],[qm(q.v,Q(2)),''],[qm(q.v,Q(1,4)),'']])?{}:null,
  ()=>'those are the electrons a hydrogen and oxygen power cell drives round its wire; each molecule of oxygen takes four electrons and makes two molecules of water: find the moles of water made',
  (p,x)=>qm(x,Q(1,2)),
  (p,x)=>V_r12space(qm(x,Q(1,2)),'moles',[[x,'one mole of water is taken for each mole of electrons'],[qm(x,Q(2)),'two moles of water are taken for each electron'],[qm(x,Q(1,4)),'the four electrons of an oxygen molecule are counted for each water']]));
/* condensing: a trip's days to the water a crew breathe and sweat into the air, crew × days × 1.8 kg */
T('12·space.damp','12·space','days','kilograms','the condensing technique',
  q=>{ if(F_r12space(q.v)>100) return null; const n=pk([2,3,4,5,6].filter(n=>G_r12space(qm(q.v,Q(9*n,5)),'kilograms',[[qm(q.v,Q(9,5)),''],[qm(q.v,Q(9*n,10)),''],[qm(q.v,Q(18*n,5)),'']]))); return n?{n}:null; },
  p=>'that is how long a crew of '+p.n+' live in a cabin; each breathes and sweats about 1.8 kg of water into the air a day, all of which must be taken out: find that water in kilograms',
  (p,x)=>qm(x,Q(9*p.n,5)),
  (p,x)=>V_r12space(qm(x,Q(9*p.n,5)),'kilograms',[[qm(x,Q(9,5)),'the crew is left out'],[qm(x,Q(9*p.n,10)),'only the breath is counted, taken as half'],[qm(x,Q(18*p.n,5)),'the water is counted once when breathed and again when it forms on the fins']]));
/* condensing: kilograms of water formed on the fins to the heat given up, 2260 J a gram */
T('12·space.fins','12·space','kilograms','kilojoules of heat','the condensing technique',
  q=>F_r12space(q.v)<=100&&G_r12space(qm(q.v,Q(2260)),'kilojoules of heat',[[qm(q.v,Q(226,100)),''],[qm(q.v,Q(418)),''],[qm(q.v,Q(2260000)),'']])?{}:null,
  ()=>'that is the water that forms on the cold fins of a cabin’s heat exchanger; each gram gives up 2260 joules as it turns from vapour to drops, carried off by the coolant: find the heat in kilojoules',
  (p,x)=>qm(x,Q(2260)),
  (p,x)=>V_r12space(qm(x,Q(2260)),'kilojoules of heat',[[qm(x,Q(226,100)),'the kilograms are not turned into grams'],[qm(x,Q(418)),'the heat to warm water a hundred degrees is used instead of the boiling heat'],[qm(x,Q(2260000)),'the joules are not turned into kilojoules']]));
/* suit-push: a suit's push to the pull its holding layer carries along each metre of seam, T = P r */
T('12·space.seam','12·space','kilopascals','kilonewtons a metre','the suit-push technique',
  q=>{ if(F_r12space(q.v)>200) return null; const r=pk([Q(3,50),Q(1,20),Q(2,25),Q(1,10),Q(1,25)].filter(r=>G_r12space(qm(q.v,r),'kilonewtons a metre',[[qm(q.v,qm(Q(2),r)),''],[qm(q.v,qd(r,Q(2))),''],[qd(q.v,r),'']]))); return r?{r}:null; },
  p=>'that is the push a suit is held at; an arm of it is a tube of radius '+String(+(p.r.p/p.r.q).toFixed(4))+' m, and cut along its length, each seam of the holding layer carries the push times the radius for each metre: find that pull in kilonewtons a metre',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r12space(qm(x,p.r),'kilonewtons a metre',[[qm(x,qm(Q(2),p.r)),'the push times the width is put on one seam, though two seams share it'],[qm(x,qd(p.r,Q(2))),'the radius is halved as well'],[qd(x,p.r),'the push is divided by the radius']]));
/* steady-volume: the volume a bend squeezes out to the work it costs, push × volume */
T('12·space.bendwork','12·space','litres','joules','the steady-volume technique',
  q=>{ if(F_r12space(q.v)>5) return null; const P=pk([30,34,40,25].filter(P=>G_r12space(qm(q.v,Q(P)),'joules',[[qm(q.v,Q(1000*P)),''],[qm(q.v,Q(P,1000)),''],[qm(q.v,Q(101)),'']]))); return P?{P}:null; },
  p=>'that is the volume a bent sleeve of a suit held at '+p.P+' kilopascals squeezes out; the work of the bend is the push times the volume squeezed, a litre being a thousandth of a cubic metre: find the work in joules',
  (p,x)=>qm(x,Q(p.P)),
  (p,x)=>V_r12space(qm(x,Q(p.P)),'joules',[[qm(x,Q(1000*p.P)),'the litres are taken as cubic metres'],[qm(x,Q(p.P,1000)),'the kilopascals are not turned into pascals'],[qm(x,Q(101)),'the ground’s full push is used, not the suit’s']]));
/* airlock: the air in a full lock to the air left after pumping down, the share of the push left */
T('12·space.pump','12·space','kilograms','kilograms','the airlock technique',
  q=>{ if(F_r12space(q.v)>200) return null; const p=pk([5,10,20,25].filter(p=>G_r12space(qm(q.v,Q(p,100)),'kilograms',[[qm(q.v,Q(100-p,100)),''],[qd(q.v,Q(p)),''],[qm(q.v,Q(p,10)),'']]))); return p?{p}:null; },
  p=>'that is the air in an airlock full at 100 kilopascals; pumps move air back to the cabin until the lock is at '+p.p+' kilopascals, at the same volume and temperature, so the moles left go as the push: find the air lost when the outer door opens, in kilograms',
  (p,x)=>qm(x,Q(p.p,100)),
  (p,x)=>V_r12space(qm(x,Q(p.p,100)),'kilograms',[[qm(x,Q(100-p.p,100)),'the air pumped back is taken as the air lost'],[qd(x,Q(p.p)),'the air is divided by the low push'],[qm(x,Q(p.p,10)),'the share left is read a place out']]));
/* airlock: the air lost on one pass to the air lost over many passes */
T('12·space.passes','12·space','kilograms','kilograms','the airlock technique',
  q=>{ if(F_r12space(q.v)>20) return null; const n=pk([100,150,200,300,50].filter(n=>G_r12space(qm(q.v,Q(n)),'kilograms',[[qd(q.v,Q(n)),''],[qm(q.v,Q(2*n)),''],[qa(q.v,Q(n)),'']]))); return n?{n}:null; },
  p=>'that is the air an airlock loses on one pass outside, what is left in it after pumping down; the crew make '+p.n+' passes a year: find the air lost in a year in kilograms',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r12space(qm(x,Q(p.n)),'kilograms',[[qd(x,Q(p.n)),'the air is divided by the passes'],[qm(x,Q(2*p.n)),'each pass is counted out and back again'],[qa(x,Q(p.n)),'the passes are added, not multiplied']]));
//@src
S('12·space.s_trip','12·space','days','a capsule’s trip',()=>{ const n=pk([5,10,12,14,20,30]), w=pk(WHO); return {v:Q(n),story:w+' plans a capsule’s trip at '+AT()+': it will last '+n+' days.'}; });
S('12·space.s_o2','12·space','moles','a crew’s oxygen for a day',()=>{ const k=pk([4,8,12]), w=pk(WHO); return {v:Q(105*k,4),story:w+' counts the oxygen a crew of '+k+' use in a day at '+AT()+': '+(105*k/4)+' moles.'}; });
S('12·space.s_suit','12·space','kilopascals','a suit’s push',()=>{ const n=pk([25,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' sets a suit for a walk outside at '+AT()+': it is held at '+n+' kilopascals of pure oxygen.'}; });
