/* 17·chem12 How Do Pressure and Heat Move a Boiling Point? (chemistry, rung 17). Techniques: fitted-curve, boiling-point rule,
   solution-line, drying, flash, steam-ratio, end-point, scaled-state. Numbers only from the page: about 88 J/(mol·K) times the boiling
   point in kelvin (hexane 342 K); a caustic soda solution boiling at 117 °C where water boils at 100 and 74 where water boils at 60;
   a pigment cake from 0.40 kg of water a kg of pigment down to 0.03, air rising in load from 0.010 to 0.016 (0.006 a kg of air);
   2.4 MJ a cubic metre for each degree, as much again lost, warmed 200 degrees, steam giving up 1.9 MJ a kg; a third of the bed pore
   space, three quarters of that oil, six tenths of the oil out; the corrected law's end point at a volume of 3b. Other solution lines,
   moistures, loads, warmings and end-point temperatures are made-up cases.
   No link: the fitted-curve technique needs the log of a real pressure, which does not come out exact; the flash technique traps its
   root by halving, with no closed form to link; the falling stage of drying is a natural log of a ratio of moistures, not exact. */
//@nl
const W_r17chem12=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* end-point: the corrected law's end point sits at a volume of three times b */
nl('17·chem12.endvol',{cite:'the end-point technique',mk:()=>({}),
  say:(p,x,nm)=>'a gas’s corrected law has b = '+nm+' hundredths of a litre a mole; set the slope and the slope of the slope of its pressure curve to zero and give the end-point volume of one mole, in hundredths of a litre',
  f:x=>qpos(x)&&qlt(x,Q(300))?qm(x,Q(3)):null,
  w:x=>W_r17chem12(qm(x,Q(3)),[['b itself, the room the molecules fill, is taken as the end-point volume',x],['V − b = 2V/3 is solved as V = 3b/2',qm(x,Q(3,2))],['V − b = 2V/3 is turned over to V = 2b/3',qm(x,Q(2,3))],['the level condition alone is taken to give twice b',qm(x,Q(2))]]),
  ln:(x,p,r)=>'V − b = 2V/3, so V = 3b = 3 × '+qs(x)+' = '+r});
sd('17·chem12.bs','17·chem12','b values, in hundredths of a litre a mole',()=>pick([4,3,5,6,2,8,Q(9,2)]));
//@st
const SI_r17chem12=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chem12=v=>nice(v)&&SI_r17chem12(v);
const V_r17chem12=(r,c,ok)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!(ok||OK_r17chem12)(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['kilojoules a mole']=SING['kilojoules a mole']||'kilojoule a mole';
const SL_r17chem12=x=>V_r17chem12(qm(x,Q(88,1000)),[[qm(x,Q(88)),'the joules are not turned into kilojoules'],[qm(x,Q(88,100)),'a kilojoule is taken as a hundred joules'],[qm(x,Q(109,1000)),'water’s 109, for liquids that cling by their hydrogens, is used'],[qm(x,Q(88,10000)),'the 88 is read as 8.8'],[qm(qa(x,Q(-273)),Q(88,1000)),'the boiling point is taken in degrees Celsius']]);
/* boiling-point rule: a boiling point in kelvin to the heat of boiling, about 88 J/(mol·K) times it */
T('17·chem12.trout','17·chem12','kelvin','kilojoules a mole','the boiling-point rule technique',
  (q,c)=>{ const t=qf(q.v); if(!(t>=50&&t<=2500)) return null; const v=qm(q.v,Q(88,1000)); return OK_r17chem12(v)&&SL_r17chem12(q.v).length>=2?{}:null; },
  ()=>'that is the boiling point of a liquid under the usual air, a liquid whose molecules do not cling by their hydrogens; its heat of boiling per mole is about 88 J/(mol·K) times its boiling point in kelvin: find that heat in kilojoules a mole',
  (p,x)=>qm(x,Q(88,1000)),
  (p,x)=>SL_r17chem12(x));
/* boiling-point rule: a heat of boiling per mole to the heat to boil some moles of the liquid at its boiling point */
T('17·chem12.boil','17·chem12','kilojoules a mole','kilojoules','the boiling-point rule technique',
  (q,c)=>{ if(!(qf(q.v)<=200)) return null; const n=pk([2,5,10,4,Q(1,2),20,3,Q(1,4)].map(v=>typeof v==='number'?Q(v):v).filter(n=>OK_r17chem12(qm(q.v,n)))); return n?{n}:null; },
  p=>'that is a liquid’s heat of boiling per mole, and '+qs(p.n)+' mole'+(p.n.p>p.n.q?'s':'')+' of it, already at its boiling point, are boiled away: find the heat it takes, in kilojoules',
  (p,x)=>qm(x,p.n),
  (p,x)=>V_r17chem12(qm(x,p.n),[[qd(x,p.n),'the heat is divided by the moles'],[x,'the heat of one mole is given'],[qm(qm(x,p.n),Q(1000)),'the kilojoules are turned into joules but still called kilojoules'],[qa(x,p.n),'the moles are added, not multiplied']]));
/* solution-line: water's boiling point under some pressure to the solution's, on a straight line through two readings */
T('17·chem12.duhring','17·chem12','degrees','degrees','the solution-line technique',
  (q,c)=>{ const t=qf(q.v); if(!(t>=40&&t<=100)) return null; const m=pk([[117,74,60],[110,68,60],[108,66,60],[112,71,60],[106,65,60]].filter(([a,b,w])=>nice(qa(Q(b),qm(Q(a-b,100-w),qa(q.v,Q(-w))))))); return m?{a:m[0],b:m[1],w:m[2]}:null; },
  p=>'that is the temperature at which pure water boils under some pressure; a salt solution of fixed strength boils at '+p.a+' °C where water boils at 100 °C and at '+p.b+' °C where water boils at '+p.w+' °C, and its boiling point lies on a straight line against water’s: find the solution’s boiling point under the same pressure, in degrees',
  (p,x)=>qa(Q(p.b),qm(Q(p.a-p.b,100-p.w),qa(x,Q(-p.w)))),
  (p,x)=>{ const r=qa(Q(p.b),qm(Q(p.a-p.b,100-p.w),qa(x,Q(-p.w)))); return V_r17chem12(r,[[x,'the solution is taken to boil where water does'],[qa(x,Q(p.a-100)),'the rise under the usual air is taken as the rise at every pressure'],[Q(p.a),'the reading under the usual air is used whatever the pressure'],[qa(x,Q(p.b-p.w)),'the rise at the lower reading is used at every pressure']],nice); },{par:1});
/* drying: the dry solid to the water a drying takes out, from moisture X0 down to X1 a kilogram */
T('17·chem12.water','17·chem12','kilograms','kilograms','the drying technique',
  (q,c)=>{ if(!(qf(q.v)<=2000)) return null; const m=pk([[[2,5],[3,100]],[[2,5],[1,20]],[[1,2],[1,10]],[[3,10],[1,20]],[[1,4],[1,20]],[[3,5],[1,10]]].filter(([a,b])=>OK_r17chem12(qm(q.v,qa(Q(a[0],a[1]),Q(-b[0],b[1])))))); return m?{a:Q(m[0][0],m[0][1]),b:Q(m[1][0],m[1][1])}:null; },
  p=>'that is the dry solid in a wet cake on a dryer’s trays, holding '+qs(p.a)+' kg of water for each kilogram of solid, to be dried down to '+qs(p.b)+': find the water the drying takes out, in kilograms',
  (p,x)=>qm(x,qa(p.a,qn(p.b))),
  (p,x)=>V_r17chem12(qm(x,qa(p.a,qn(p.b))),[[qm(x,p.a),'all the water is taken out, as if dried bone dry'],[qm(x,qa(p.a,p.b)),'the water left is added, not taken off'],[qm(x,p.b),'the water left is given, not the water taken out'],[qd(x,qa(p.a,qn(p.b))),'the solid is divided by the change in moisture']]));
/* drying: the water taken out to the dry air that carries it, over the rise in the air's water load */
T('17·chem12.air','17·chem12','kilograms','kilograms','the drying technique',
  (q,c)=>{ if(!(qf(q.v)<=200)) return null; const k=pk([[6,1000],[1,200],[1,250],[1,125],[1,100],[1,500]].filter(([a,b])=>OK_r17chem12(qd(q.v,Q(a,b))))); return k?{r:Q(k[0],k[1])}:null; },
  p=>'that is the water a dryer takes out of a solid, and each kilogram of dry air going through it carries '+qs(p.r)+' kg more water out than it brought in: find the dry air the dryer needs, in kilograms',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r17chem12(qd(x,p.r),[[qm(x,p.r),'the water is multiplied by the rise in load'],[x,'each kilogram of air is taken to carry a kilogram of water'],[qd(x,qm(p.r,Q(10))),'the rise in load is read ten times too big'],[qd(x,Q(16,1000)),'the air’s load on leaving is used, not its rise']]));
/* steam-ratio: a volume of oil sand to the heat that warms it and pays its losses, 2.4 MJ a cubic metre a degree, twice */
T('17·chem12.bed','17·chem12','cubic metres','megajoules','the steam-ratio technique',
  (q,c)=>{ if(!(qf(q.v)<=5000)) return null; const d=pk([200,190,95,150].filter(d=>OK_r17chem12(qm(q.v,Q(24*d*2,10))))); return d?{d}:null; },
  p=>'that is a volume of oil sand to be warmed by steam through '+p.d+' degrees; sand and its fluids take 2.4 MJ a cubic metre for each degree, and about as much heat again is lost to the rock above and below: find the heat to send down, in megajoules',
  (p,x)=>qm(x,Q(48*p.d,10)),
  (p,x)=>V_r17chem12(qm(x,Q(48*p.d,10)),[[qm(x,Q(24*p.d,10)),'the heat lost to the rock is left out'],[qm(x,Q(48,10)),'the warming is left out, one degree used'],[qm(x,Q(24*(p.d+10)*2,10)),'the end temperature is used, not the warming']]));
/* steam-ratio: heat to the water boiled to steam to carry it, 1.9 MJ a kilogram */
T('17·chem12.steam','17·chem12','megajoules','kilograms','the steam-ratio technique',
  (q,c)=>{ if(!(qf(q.v)<=1000000)) return null; return OK_r17chem12(qd(q.v,Q(19,10)))?{}:null; },
  ()=>'that is the heat to be carried down into an oil sand bed by steam, and each kilogram of steam gives up its heat of boiling, about 1.9 MJ at the pressure used, as it condenses: find the water to be boiled, in kilograms',
  (p,x)=>qd(x,Q(19,10)),
  (p,x)=>V_r17chem12(qd(x,Q(19,10)),[[qm(x,Q(19,10)),'the heat is multiplied by the heat of boiling'],[qd(x,Q(19)),'1.9 is read as 19'],[qd(x,Q(38,10)),'the losses are allowed for a second time']]));
/* steam-ratio: a volume of oil sand to the oil it yields, a third pore space, three quarters of that oil, six tenths out */
T('17·chem12.oil','17·chem12','cubic metres','cubic metres','the steam-ratio technique',
  (q,c)=>{ if(!(qf(q.v)<=50000)) return null; return OK_r17chem12(qm(q.v,Q(3,20)))?{}:null; },
  ()=>'that is a volume of oil sand; a third of it is pore space, three quarters of that pore space is oil, and about six tenths of the oil comes out: find the oil recovered, in cubic metres',
  (p,x)=>qm(x,Q(3,20)),
  (p,x)=>V_r17chem12(qm(x,Q(3,20)),[[qm(x,Q(1,4)),'all the oil is taken to come out'],[qm(x,Q(3,4)),'only the oil’s share of the pores is used'],[qm(x,Q(1,5)),'six tenths of the pore space is taken, not of the oil']]));
/* scaled-state: a gas's temperature in kelvin to its scaled temperature, over its end-point temperature */
T('17·chem12.scaled','17·chem12','kelvin','plain numbers','the scaled-state technique',
  (q,c)=>{ const t=qf(q.v); if(!(t>=280&&t<=1500)) return null; const k=pk([150,200,250,300,400,500,120].filter(k=>nice(qd(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the temperature of a gas whose end point sits at '+p.k+' K; its scaled temperature is its temperature over its end-point temperature, both in kelvin, the number read with the scaled pressure on the one chart: find the scaled temperature, as a plain number',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r17chem12(qd(x,Q(p.k)),[[qd(Q(p.k),x),'the end point is divided by the temperature'],[qd(qa(x,Q(-273)),Q(p.k)),'the gas’s temperature is taken in degrees Celsius'],[qd(x,Q(p.k-273)),'the end-point temperature is taken in degrees Celsius'],[qd(qa(x,Q(-p.k)),Q(p.k)),'the end point is taken off before dividing']],nice));
//@src
S('17·chem12.s_vac','17·chem12','degrees','water boiling under low pressure',()=>{ const n=pk([50,60,70,80,40]), w=pk(WHO); return {v:Q(n),story:w+' runs an evaporator at '+AT()+' with its space pumped down until pure water would boil there at '+n+' degrees.'}; });
S('17·chem12.s_bed','17·chem12','cubic metres','a block of oil sand',()=>{ const n=pk([100,200,500,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' marks out a block of oil sand to be steamed at '+AT()+': '+n.toLocaleString('en-US')+' cubic metres.'}; });
S('17·chem12.s_bp','17·chem12','kelvin','a new solvent’s boiling point',()=>{ const n=pk([300,375,400,500,250]), w=pk(WHO); return {v:Q(n),story:w+' finds that a new solvent made at '+AT()+' boils under the usual air at '+n+' kelvin.'}; });
S('17·chem12.s_still','17·chem12','kelvin','a liquid boiled off in a still',()=>{ const n=pk([325,350,425,450,475]), w=pk(WHO); return {v:Q(n),story:w+' boils off a solvent from a still at '+AT()+'; under the usual air it boils at '+n+' kelvin.'}; });
S('17·chem12.s_cake','17·chem12','kilograms','a wet cake for drying',()=>{ const n=pk([20,40,50,100]), w=pk(WHO); return {v:Q(n),story:w+' loads a dryer at '+AT()+' with a wet pigment cake holding '+n+' kilograms of dry pigment.'}; });
