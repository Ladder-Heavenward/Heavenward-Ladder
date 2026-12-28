/* 19·mech3 How Does a Fridge Move Heat From Cold to Hot? (heat machines, rung 19). Techniques: fridge-table, stage, surge,
   boiling-pipe, evaporating-cooler, heat-driven, cold-store. Numbers only from the page: 387, 428, 256 kJ per kg, 131 taken from the
   food for 41 of work, 172 = 131 + 41 to the kitchen; intake 1 bar (100 kPa), stages of equal ratio, the root of the whole (1 to 3 to
   9 bar); water's latent heat about 2.4 × 10⁶ J per kg (2,400 J or 2.4 kJ a gram), 40 W boiling about 1 g a minute; an absorption chiller
   moving about 0.7 of its driving heat, heat from the food plus the flame given out to the air; liquid nitrogen 199 kJ per kg
   (161 a litre), helium 20.7 kJ per kg (2.6 a litre), a 25-litre flask. Other moving ratios, delivery pressures, heats and masses are cases.
   No link: the surge technique compares two slopes to keep a running point on the safe side, with no amount to carry. */
//@st
const OK_r19mech3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.p/v.q<=99999; };
const V_r19mech3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r19mech3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r19mech3=(a,b)=>qa(a,qn(b));
const rt_r19mech3=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* fridge-table: the heat taken from the cold side is the pump's work times the moving ratio */
T('19·mech3.cold','19·mech3','kilojoules','kilojoules of heat','the fridge-table technique',
  (q,c)=>{ const m=pk([Q(2),Q(3),Q(4),Q(5,2),Q(7,2)].filter(m=>OK_r19mech3(qm(q.v,m),'kilojoules')&&qf(q.v)<=20000)); return m?{m}:null; },
  p=>'that is the work a fridge’s pump puts into its fluid, and in this case its moving ratio, the heat taken from the cold side over the work put in, is '+qs(p.m)+': find the heat taken from the cold side, in kilojoules',
  (p,x)=>qm(x,p.m),
  (p,x)=>V_r19mech3(qm(x,p.m),'kilojoules',[[qd(x,p.m),'the ratio is read as work over heat moved'],[qm(x,qa(p.m,Q(1))),'the heat given out at the warm side is given, the work counted in'],[qm(x,sub_r19mech3(p.m,Q(1))),'the work is taken off the heat moved'],[qa(x,p.m),'the ratio is added to the work']]));
/* stage: with cooling between, two equal stages each squeeze by the root of the whole ratio, so the middle pressure is √(P₁P₂) */
T('19·mech3.mid','19·mech3','kilopascals','kilopascals','the stage technique',
  (q,c)=>{ const P=pk([100,100,200,400,50].filter(P=>{ const m=rt_r19mech3(qm(q.v,Q(P))); return m&&qf(q.v)>P&&qf(q.v)<=20000&&OK_r19mech3(m,'kilopascals'); })); return P?{P}:null; },
  p=>'that is the pressure a two-stage compressor delivers, drawing its air in at '+p.P+' kilopascals and cooling it back to the intake temperature between stages; the work is least when each stage squeezes by the same ratio, the root of the whole: find the pressure between the stages, in kilopascals',
  (p,x)=>rt_r19mech3(qm(x,Q(p.P))),
  (p,x)=>V_r19mech3(rt_r19mech3(qm(x,Q(p.P))),'kilopascals',[[qd(qa(x,Q(p.P)),Q(2)),'the pressures are split halfway, not by equal ratios'],[qd(x,Q(2)),'the delivery pressure is halved'],[qm(qd(x,Q(p.P)),Q(1,2)),'half the whole ratio is taken, as a pressure'],[sub_r19mech3(x,Q(p.P)),'the rise is given, not the middle pressure']]));
/* boiling-pipe: the water boiled is the heat carried over water's latent heat, 2,400 joules a gram */
T('19·mech3.boil','19·mech3','joules','grams','the boiling-pipe technique',
  q=>{ const v=qd(q.v,Q(2400)); return OK_r19mech3(v,'grams')&&qf(q.v)<=99999?{}:null; },
  ()=>'that is the heat a boiling pipe carries from a chip to its fan; the water inside boils at the warm end and condenses at the cool end, and its latent heat is 2,400 joules a gram: find the water boiled, in grams',
  (p,x)=>qd(x,Q(2400)),
  (p,x)=>V_r19mech3(qd(x,Q(2400)),'grams',[[qd(x,Q(4800)),'the heat is counted twice, at the boiling end and again at the condensing end'],[qd(x,Q(240)),'the latent heat is taken as 240 joules a gram'],[qd(x,Q(12,5)),'the latent heat is taken as 2.4 joules a gram, the thousand dropped'],[qm(x,Q(2400)),'the heat is multiplied by the latent heat']]));
/* evaporating-cooler: the water evaporated is the heat removed over the latent heat, 2,400 kilojoules a kilogram, 2.4 a gram */
T('19·mech3.evap','19·mech3','kilojoules','grams','the evaporating-cooler technique',
  q=>{ const v=qd(q.v,Q(12,5)); return OK_r19mech3(v,'grams')&&qf(q.v)<=99999?{}:null; },
  ()=>'that is the heat a cooling tower sheds from the water sprayed through it; the water that evaporates takes its latent heat, 2,400 kilojoules a kilogram or 2.4 kilojoules a gram, from the rest: find how much water is lost to the air, in grams',
  (p,x)=>qd(x,Q(12,5)),
  (p,x)=>V_r19mech3(qd(x,Q(12,5)),'grams',[[qm(x,Q(12,5)),'the heat is multiplied by the latent heat'],[qd(x,Q(24)),'the latent heat is taken ten times too big, 24 kilojoules a gram'],[qd(x,Q(6,5)),'the latent heat is halved, as if the vapour gave half of it back in the tower'],[qd(x,Q(6,25)),'the latent heat is taken ten times too small']]));
/* heat-driven: heat in from the food plus heat in from the flame is the heat given out to the air */
T('19·mech3.flame','19·mech3','kilojoules of heat','kilojoules of waste heat','the heat-driven technique',
  (q,c)=>{ const m=pk([Q(7,10),Q(1,2),Q(3,5),Q(3,4)].filter(m=>OK_r19mech3(qm(q.v,qa(Q(1),m)),'kilojoules')&&qf(q.v)<=20000)); return m?{m}:null; },
  p=>'that is the heat a flame puts into an absorption fridge to drive the vapour out of its liquid; in this case its moving ratio, the heat taken from the cold side over that driving heat, is '+qs(p.m)+', and the heat from the cold side and from the flame both leave at the warm side: find the heat given out to the air, in kilojoules',
  (p,x)=>qm(x,qa(Q(1),p.m)),
  (p,x)=>V_r19mech3(qm(x,qa(Q(1),p.m)),'kilojoules',[[qm(x,p.m),'only the heat from the cold side is given'],[x,'only the flame’s heat is given'],[qm(x,sub_r19mech3(Q(1),p.m)),'the heat from the cold side is taken off, not added'],[qd(x,p.m),'the ratio is used the wrong way up']]));
/* cold-store: the heat to boil a stored cold liquid away is its amount times its latent heat, here a litre at a time (nitrogen 161,
   helium 2.6 kilojoules a litre); the liquid comes in as q.sub or is dealt, and is not handed on */
T('19·mech3.store','19·mech3','litres','kilojoules','the cold-store technique',
  (q,c)=>{ const L=[['liquid nitrogen',Q(161),Q(199),'161','199'],['liquid helium',Q(13,5),Q(207,10),'2.6','20.7']];
    const m=q.sub?L.find(a=>a[0]===q.sub):pk(L.filter(a=>OK_r19mech3(qm(q.v,a[1]),'kilojoules'))); if(!m) return null; const v=qm(q.v,m[1]); return OK_r19mech3(v,'kilojoules')&&qf(q.v)<=500?{liq:m[0],k:m[1],kk:m[2],ks:m[3],kks:m[4]}:null; },
  p=>'that is the volume of '+p.liq+' in a store; its latent heat comes to '+p.ks+' kilojoules a litre ('+p.kks+' a kilogram), and the heat leaking in boils it away: find the heat it takes to boil it all, in kilojoules',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r19mech3(qm(x,p.k),'kilojoules',[[qm(x,p.kk),'the latent heat a kilogram is used for a litre'],[qd(x,p.k),'the volume is divided by the latent heat'],[qm(x,qe(p.k,Q(161))?Q(13,5):Q(161)),'the other liquid’s latent heat is used'],[qa(x,p.k),'the latent heat is added to the volume'],[qm(x,qd(p.k,Q(1000))),'the litres are taken as millilitres'],[qm(x,qd(p.k,Q(2))),'only half the liquid is taken to boil']]));
//@src
S('19·mech3.s_pump','19·mech3','kilojoules','a fridge pump’s work',()=>{ const n=pk([20,30,40,41,50,60]), w=pk(WHO); return {v:Q(n),story:w+' reads from a fluid’s table at '+AT()+' that a fridge’s pump puts '+n+' kilojoules of work into each kilogram of its fluid.'}; });
S('19·mech3.s_flask','19·mech3','litres','a flask of cold liquid',()=>{ const s=pk(['liquid nitrogen','liquid helium']), n=s==='liquid helium'?pk([5,10,25,50,100]):pk([1,2,3,4,5,6]), w=pk(WHO); return {v:Q(n),sub:s,story:w+' fills a flask with '+s+' at '+AT()+': '+n+(n===1?' litre.':' litres.')}; });
S('19·mech3.s_line','19·mech3','kilopascals','a compressor’s delivery',()=>{ const n=pk([400,900,1600,2500]), w=pk(WHO); return {v:Q(n),story:w+' sets a workshop compressor at '+AT()+' to deliver its air at '+n.toLocaleString('en-US')+' kilopascals.'}; });
