/* 8·chme12 How Much of a Furnace’s Fuel Becomes Useful Heat? (chemical engineering, rung 8). Techniques: stack-loss, economizer,
   air-preheat, glow, seen-share. Numbers only from the page: methane 50 MJ/kg; 17 kg of air a kilogram, 15% or 50% extra (10, 20
   and 25 are cases), so 20.6 or 26.5 kg of stack gas; stack gas 1.1 kJ/kg a degree above air at 20 °C, stack at 200 °C (150 and 250
   are cases); casing about 1%; economizer cooling the stack from 350 °C to 150 °C; air 1.0 kJ/kg a degree, 19.6 kg of air a
   kilogram of fuel (20 and 25 are cases); glow as the fourth power of the kelvin temperature, doubling it multiplies by sixteen;
   gas glowing at a fifth to a third of a perfect glower, the face toward the fire about 1.8 times the tube's average. */
//@nl
const W_r08chme12=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* stack-loss: kilograms of air to burn a kilogram exactly, with e% extra, to kilograms of stack gas: air × (1 + e/100) + 1 */
nl('8·chme12.gas',{cite:'the stack-loss technique',mk:()=>({e:pick([10,20,25,50])}),
  say:(p,x,nm)=>'a fuel needs '+nm+' kilograms of air for each kilogram to burn it exactly, and the burner runs with '+p.e+'% extra air; give the kilograms of stack gas that leave for each kilogram of fuel',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?qa(qm(x,Q(100+p.e,100)),Q(1)):null,
  w:(x,p)=>W_r08chme12(qa(qm(x,Q(100+p.e,100)),Q(1)),[['the fuel’s own kilogram is left out of the gas',qm(x,Q(100+p.e,100))],['the extra air is left out',qa(x,Q(1))],['the extra is put on the fuel as well as the air',qm(qa(x,Q(1)),Q(100+p.e,100))],['only the extra air and the fuel are counted',qa(qm(x,Q(p.e,100)),Q(1))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(Q(100+p.e,100))+' + 1 = '+r});
/* stack-loss: efficiency = 100% less the stack loss less about 1% through the casing */
nl('8·chme12.eff',{cite:'the stack-loss technique',mk:()=>({}),
  say:(p,x,nm)=>'a boiler’s stack loss is '+nm+' per cent of the fuel’s heat and its casing loses about 1% more; give its efficiency, in per cent',
  f:x=>qpos(x)&&qlt(x,Q(99))?qsub(Q(99),x):null,
  w:x=>W_r08chme12(qsub(Q(99),x),[['the casing loss is forgotten',qsub(Q(100),x)],['the losses are given, not the efficiency',qa(x,Q(1))],['the casing loss is added, not taken off',qsub(Q(101),x)]]),
  ln:(x,p,r)=>'100 − '+qs(x)+' − 1 = '+r});
/* glow: the glow goes as the fourth power of the kelvin temperature */
nl('8·chme12.glow',{cite:'the glow technique',mk:()=>({k:pick([2,3,2])}),
  say:(p,x,nm)=>'a perfect glower sends out '+nm+' kilowatts from each square metre; its kelvin temperature is made '+(p.k===2?'twice':'three times')+' as high; give the kilowatts it sends from each square metre now',
  f:(x,p)=>qpos(x)?qm(x,Q(Math.pow(p.k,4))):null,
  w:(x,p)=>W_r08chme12(qm(x,Q(Math.pow(p.k,4))),[['the glow is taken to grow in step with the temperature',qm(x,Q(p.k))],['the temperature is squared, not taken to the fourth power',qm(x,Q(p.k*p.k))],['the temperature is cubed',qm(x,Q(p.k*p.k*p.k))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.k+'⁴ = '+qs(x)+' × '+Math.pow(p.k,4)+' = '+r});
/* seen-share: the most a perfect glower could give, times how strongly the gas glows, times 1.8 on the face toward the fire */
nl('8·chme12.face',{cite:'the seen-share technique',mk:()=>({e:pick([3,4,5])}),
  say:(p,x,nm)=>'a perfect glower at a firebox gas’s temperature would put '+nm+' kilowatts into each square metre of wall tube; the gas glows at '+(p.e===3?'a third':p.e===4?'a quarter':'a fifth')+' of a perfect glower, and the tube’s face toward the fire takes about 1.8 times its average; give the kilowatts a square metre on the face, which the tubes are rated on',
  f:(x,p)=>qpos(x)?qm(x,Q(9,5*p.e)):null,
  w:(x,p)=>W_r08chme12(qm(x,Q(9,5*p.e)),[['the average is given, not the face',qm(x,Q(1,p.e))],['the gas is taken to glow as a perfect glower',qm(x,Q(9,5))],['the average is divided by 1.8, not multiplied',qm(x,Q(5,9*p.e))]]),
  ln:(x,p,r)=>qs(x)+' × 1/'+p.e+' × 1.8 = '+r});
sd('8·chme12.counts','8·chme12','air to burn, stack losses and glows',()=>pick([17,16,15,8,9,10,Q(21,2),190,150,100,50,20]));
//@st
const qsub_r08chme12=(a,b)=>qa(a,qm(b,Q(-1)));
const V_r08chme12=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qf(v)>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* stack-loss: kilograms of stack gas for each kilogram of fuel to the heat it carries out, mass × 1.1 × (stack − 20) */
T('8·chme12.stack','8·chme12','kilograms','kilojoules of heat','the stack-loss technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>300) return null; const T=pk([150,200,250].filter(T=>{ const v=qm(q.v,Q(11*(T-20),10)); return nice(v)&&qf(v)<=90000; })); return T?{T}:null; },
  p=>'that is the stack gas that leaves a boiler for each kilogram of fuel it burns; the stack is at '+p.T+' °C, the air came in at 20 °C, and stack gas holds about 1.1 kilojoules a kilogram for each degree above the air: find the heat it carries out, in kilojoules',
  (p,x)=>qm(x,Q(11*(p.T-20),10)),
  (p,x)=>V_r08chme12(qm(x,Q(11*(p.T-20),10)),[[qm(x,Q(11*p.T,10)),'the stack’s temperature is used, not its rise above the air'],[qm(x,Q(p.T-20)),'the 1.1 kilojoules a degree is left out'],[qm(x,Q(11*(p.T+20),10)),'the air’s 20 °C is added, not taken off'],[qm(x,Q(p.T)),'the 1.1 is left out and the stack’s temperature used, not its rise']]));
/* stack-loss: kilojoules carried out for each kilogram of methane to the stack loss in per cent, over 50,000 kJ */
T('8·chme12.loss','8·chme12','kilojoules of heat','percent','the stack-loss technique',
  q=>q.v.p>0&&qf(q.v)<=45000&&nice(qd(q.v,Q(500)))?{}:null,
  ()=>'that is the heat the stack gas carries out for each kilogram of methane a boiler burns, and each kilogram gives out about 50 megajoules, 50,000 kilojoules, as it burns: find the stack loss, as a per cent of the fuel’s heat',
  (p,x)=>qd(x,Q(500)),
  (p,x)=>V_r08chme12(qd(x,Q(500)),[[qd(x,Q(50)),'the kilojoules are divided by the 50 megajoules as if both were kilojoules'],[qsub_r08chme12(Q(100),qd(x,Q(500))),'the efficiency is given, not the loss, and the casing forgotten'],[qd(x,Q(5)),'the per cent is taken twice']]));
/* economizer: degrees the stack is cooled to the heat kept for each kilogram of fuel, stack gas × 1.1 × drop */
T('8·chme12.econ','8·chme12','degrees','kilojoules of heat','the economizer technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>400) return null; const g=pk([[103,5,'20.6'],[20,1,'20'],[53,2,'26.5']].filter(([a,b])=>{ const v=qm(q.v,Q(11*a,10*b)); return nice(v)&&qf(v)<=90000; })); return g?{a:g[0],b:g[1],s:g[2]}:null; },
  p=>'that is how far an economizer cools a boiler’s stack gas by warming the feedwater with it; the fuel leaves '+p.s+' kilograms of stack gas for each kilogram burned, and stack gas holds about 1.1 kilojoules a kilogram for each degree: find the heat kept for each kilogram of fuel, in kilojoules',
  (p,x)=>qm(x,Q(11*p.a,10*p.b)),
  (p,x)=>V_r08chme12(qm(x,Q(11*p.a,10*p.b)),[[qm(x,Q(p.a,p.b)),'the 1.1 kilojoules a degree is left out'],[qm(x,Q(11,10)),'the stack gas’s mass is left out'],[qm(x,Q(11*(p.a-p.b),10*p.b)),'the fuel’s own kilogram is taken off the gas']]));
/* air-preheat: kilojoules the stack gas gives up for each kilogram of fuel to the degrees the burner air warms, heat ÷ (air × 1.0) */
T('8·chme12.preheat','8·chme12','kilojoules of heat','degrees','the air-preheat technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>99999) return null; const g=pk([[98,5,'19.6'],[20,1,'20'],[25,1,'25']].filter(([a,b])=>{ const v=qd(q.v,Q(a,b)); return nice(v)&&qf(v)>=5&&qf(v)<=600; })); return g?{a:g[0],b:g[1],s:g[2]}:null; },
  p=>'that is the heat the stack gas gives up in an air preheater for each kilogram of fuel, all of it taken up by the burner’s air; '+p.s+' kilograms of air go in with each kilogram of fuel, and air holds about 1.0 kilojoule a kilogram for each degree: find how many degrees the air warms',
  (p,x)=>qd(x,Q(p.a,p.b)),
  (p,x)=>V_r08chme12(qd(x,Q(p.a,p.b)),[[qd(x,qa(Q(p.a,p.b),Q(1))),'the stack gas’s mass, air and fuel together, is used for the air'],[qd(x,Q(11*p.a,10*p.b)),'the stack gas’s 1.1 is used for the air'],[qm(x,Q(p.a,p.b)),'the heat is multiplied by the air, not divided']]));
//@src
S('8·chme12.s_gas','8·chme12','kilograms','stack gas from a kilogram of methane',()=>{ const c=pk([[Q(103,5),'20.6','15%'],[Q(53,2),'26.5','50%']]), w=pk(WHO); return {v:c[0],story:w+' works out a boiler’s stack gas at '+AT()+': burning methane with '+c[2]+' extra air, each kilogram of fuel leaves as '+c[1]+' kilograms of stack gas.'}; });
S('8·chme12.s_drop','8·chme12','degrees','an economizer cooling a stack',()=>{ const n=pk([100,150,200]), w=pk(WHO); return {v:Q(n),story:w+' reads the thermometers either side of an economizer at '+AT()+': it cools the stack gas by '+n+' degrees.'}; });
