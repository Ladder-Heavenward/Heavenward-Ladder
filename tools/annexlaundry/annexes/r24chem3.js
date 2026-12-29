/* 24·chem3 Why Does a Flame Spread at the Speed It Does? (chemistry, rung 24). Techniques: flame-speed, stopping-gap, limit, drop,
   hot-NO, feed-plan. Numbers only from the page: S = U sin θ (a 30° cone, sin 30° = 1/2, is a made-up case; the page's 14° is not
   exact); gauze holes a quarter of the stopping gap (2 mm to 0.5 mm); lower limit times heat of burning about fixed; drop life d₀²/K,
   K = 0.8 mm² a second, twice the size four times the life; NO made at twice the slow step's rate; pump power = pressure added times
   volume a second over efficiency (15 MPa, pumps that waste 30%); about 0.6 MJ to the turbine for each kilogram; 300 kg a second of
   propellant in all. Other pressures, efficiencies and energies are made-up cases.
   New unit: kilograms a second (propellant through the turbine), as no live unit is a mass flow; it leads out to percent here, and
   24·cvl2 leads into and out of it too.
   No link: the warming layer α/S and reaction time α/S² need a new unit for α (m²/s) and the page's numbers are not exact; the ×1.38 and
   ×3.1 rate rises come from e to a power and are not exact; the warming-beforehand share 33ΔT/802 000 is not exact. */
//@nl
const W_r24chem3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* limit: the lower limit times the heat of burning is about the same for many fuels */
nl('24·chem3.limit',{cite:'the limit technique',mk:()=>pick([{k:Q(2),t:'twice the heat'},{k:Q(1,2),t:'half the heat'},{k:Q(3),t:'three times the heat'},{k:Q(3,2),t:'one and a half times the heat'},{k:Q(5,2),t:'two and a half times the heat'}]),
  say:(p,x,nm)=>'a fuel burns in air down to a lower limit of '+nm+' per cent; a second fuel gives '+p.t+' a mole when it burns, and the lower limit times the heat of burning is about the same for many fuels: give the second fuel’s lower limit in per cent',
  f:(x,p)=>qpos(x)&&qlt(x,Q(21))?qd(x,p.k):null,
  w:(x,p)=>W_r24chem3(qd(x,p.k),[['the limit is taken to grow with the heat of burning',qm(x,p.k)],['the limits are taken to be the same for every fuel',x],['the heat ratio is squared',qd(x,qm(p.k,p.k))]]),
  ln:(x,p,r)=>'limit × heat of burning fixed: '+qs(x)+' ÷ '+qs(p.k)+' = '+r});
/* drop: a drop's life goes as its diameter squared */
nl('24·chem3.dropk',{cite:'the drop technique',mk:()=>pick([{k:Q(2),t:'twice as wide'},{k:Q(3),t:'three times as wide'},{k:Q(1,2),t:'half as wide'}]),
  say:(p,x,nm)=>'a burning drop of fuel lasts '+nm+' milliseconds in hot air; give, in milliseconds, the life of a drop '+p.t+' in the same air',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?qm(x,qm(p.k,p.k)):null,
  w:(x,p)=>W_r24chem3(qm(x,qm(p.k,p.k)),[['the life is taken to go as the diameter',qm(x,p.k)],['the life is taken to go as the mass, the diameter cubed',qm(x,qm(p.k,qm(p.k,p.k)))],['the square is put the wrong way up',qd(x,qm(p.k,p.k))]]),
  ln:(x,p,r)=>'life goes as d²: '+qs(x)+' × '+qs(p.k)+'² = '+r});
/* hot-NO: N held in balance, each turn of the slow first step gives two NO */
nl('24·chem3.no',{cite:'the hot-NO technique',mk:()=>({}),
  say:(p,x,nm)=>'in a hot flame the slow step N₂ + O → NO + N runs '+nm+' times a microsecond in a small parcel of gas, and the loose N it makes is used at once by the fast step N + O₂ → NO + O, so it is held in balance; give how many NO are made a microsecond in the parcel',
  f:x=>{ const n=wh(x); return n&&n>0&&n<=400?Q(2*n):null; },
  w:x=>W_r24chem3(qm(x,Q(2)),[['only the NO of the slow step is counted',x],['the two steps are taken to share one NO between them',qm(x,Q(1,2))],['the O the fast step frees is counted as a third NO',qm(x,Q(3))]]),
  ln:(x,p,r)=>'each turn of the slow step gives two NO: 2 × '+qs(x)+' = '+r});
sd('24·chem3.counts','24·chem3','lower limits, drop lives and step counts',()=>pick([pick([5,2,4,6,3,8]),pick([2,3,4,8,12,18]),pick([10,20,25,50,100,150])]));
//@st
SING['kilograms a second']='kilogram a second';
const SI_r24chem3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24chem3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24chem3(v);
const V_r24chem3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24chem3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* flame-speed: a standing cone of half-angle 30°, S = U sin θ = U/2 */
T('24·chem3.cone','24·chem3','metres a second','metres a second','the flame-speed technique',
  q=>q.v.p>0&&qf(q.v)>=0.2&&qf(q.v)<=20&&OK_r24chem3(qm(q.v,Q(1,2)))?{}:null,
  ()=>'that is the speed of a gas and air mixture leaving a burner tube, and its flame stands on it as a cone whose half-angle is 30°, so sin θ = 1/2; only the part of the gas speed square to the flame’s face balances the flame: find the flame’s speed in metres a second',
  (p,x)=>qm(x,Q(1,2)),
  (p,x)=>V_r24chem3(qm(x,Q(1,2)),[[x,'the whole gas speed is taken as the flame’s speed'],[qm(x,Q(2)),'the gas speed is divided by the sine, not multiplied'],[qm(x,Q(1,4)),'the sine is squared']]));
/* stopping-gap: a cool gauze with holes a quarter of the stopping gap is safe */
T('24·chem3.gauze','24·chem3','millimetres','millimetres','the stopping-gap technique',
  q=>q.v.p>0&&qf(q.v)>=0.2&&qf(q.v)<=12&&OK_r24chem3(qm(q.v,Q(1,4)))?{}:null,
  ()=>'that is the stopping gap of a gas mixture, the widest gap its flame cannot pass; a gauze, while it stays cool, is safe for that gas with holes a quarter of the stopping gap: find the widest safe hole in millimetres',
  (p,x)=>qm(x,Q(1,4)),
  (p,x)=>V_r24chem3(qm(x,Q(1,4)),[[x,'any hole below the stopping gap is taken as safe'],[qm(x,Q(4)),'the gap is multiplied by four, not divided'],[qm(x,Q(1,2)),'half the gap is taken as safe']]));
/* drop: diameter in micrometres to life d₀²/K in milliseconds, K = 0.8 mm² a second */
T('24·chem3.drop','24·chem3','micrometres','milliseconds','the drop technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<20||qf(q.v)>400) return null; const v=qm(qm(q.v,q.v),Q(1,800)); return OK_r24chem3(v)?{}:null; },
  ()=>'that is the diameter of a drop of oil sprayed into hot air, where it burns with a burning constant K of 0.8 square millimetres a second, and its diameter squared falls in a straight line, d² = d₀² − Kt: find its life, d₀²/K, in milliseconds',
  (p,x)=>qm(qm(x,x),Q(1,800)),
  (p,x)=>V_r24chem3(qm(qm(x,x),Q(1,800)),[[qm(x,Q(5,4)),'the diameter is not squared'],[qm(qm(x,x),Q(1,3200)),'the radius is squared, not the diameter'],[qm(qm(x,x),Q(1,1250)),'the diameter squared is multiplied by K, not divided'],[qm(qm(x,qm(x,x)),Q(1,800000)),'the life is taken to go as the mass, the diameter cubed']]));
/* feed-plan: volume a second to the pump's power, pressure added times volume a second over efficiency */
T('24·chem3.pump','24·chem3','cubic metres a second','kilowatts','the feed-plan technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<0.01) return null; const c=pk([[15,Q(7,10),30],[15,Q(3,4),25],[10,Q(4,5),20],[20,Q(4,5),20],[10,Q(1,2),50]].filter(([dp,e])=>{ const v=qd(qm(q.v,Q(dp*1000)),e); return OK_r24chem3(v)&&qf(v)<=60000; })); return c?{dp:c[0],e:c[1],w:c[2]}:null; },
  p=>'that is the volume of liquid propellant a rocket’s feed pump moves each second, raising its pressure by '+p.dp+' megapascals, and the pump wastes '+p.w+' per cent of the power it takes; the power it gives is the pressure added times the volume a second: find the power it needs, in kilowatts',
  (p,x)=>qd(qm(x,Q(p.dp*1000)),p.e),
  (p,x)=>V_r24chem3(qd(qm(x,Q(p.dp*1000)),p.e),[[qm(x,Q(p.dp*1000)),'the waste is left out'],[qm(qm(x,Q(p.dp*1000)),p.e),'the power is multiplied by the efficiency, not divided'],[qd(qm(x,Q(p.dp)),p.e),'megapascals are taken as kilopascals'],[qd(qm(x,Q(p.dp*1000000)),p.e),'the pressure in pascals is put against kilowatts']]));
/* feed-plan: the pumps' power to the propellant burned and thrown away through the turbine */
T('24·chem3.turbine','24·chem3','kilowatts','kilograms a second','the feed-plan technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<100) return null; const e=pk([600,500,800].filter(e=>OK_r24chem3(qd(q.v,Q(e)))&&qf(qd(q.v,Q(e)))<=50)); return e?{e}:null; },
  p=>'that is the power a rocket’s feed pumps need, and the engine gets it by burning a little propellant, fuel-rich, in a small burner, running a turbine on the gas and throwing it away; each kilogram gives the turbine about '+p.e+' kilojoules: find the propellant through the turbine, in kilograms a second',
  (p,x)=>qd(x,Q(p.e)),
  (p,x)=>V_r24chem3(qd(x,Q(p.e)),[[qm(x,Q(p.e,1000)),'the power is multiplied by the megajoules a kilogram, not divided'],[qd(x,Q(p.e*1000)),'kilowatts are taken as watts'],[qd(qm(x,Q(7,10)),Q(p.e)),'the pumps’ waste is taken off again'],[qd(x,Q(p.e/2)),'the energy a kilogram is halved, as if half the gas did the work']]));
/* feed-plan: propellant through the turbine to the share burned for no thrust */
T('24·chem3.waste','24·chem3','kilograms a second','percent','the feed-plan technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<0.5) return null; const t=pk([300,200,250,400,500].filter(t=>qf(q.v)<t/5&&OK_r24chem3(qm(q.v,Q(100,t))))); return t?{t}:null; },
  p=>'that is the propellant a rocket engine burns through its pump turbine and throws away, out of '+p.t+' kilograms a second of propellant the engine burns in all: find the share burned for no thrust, in per cent',
  (p,x)=>qm(x,Q(100,p.t)),
  (p,x)=>V_r24chem3(qm(x,Q(100,p.t)),[[qm(x,Q(1000,p.t)),'the point is moved one place too far'],[qd(x,Q(p.t)),'the share is left as a fraction, not made per cent'],[qd(qm(x,Q(100)),qa(Q(p.t),qn(x))),'the turbine’s flow is set against the rest, not the whole'],[qm(x,Q(p.t,100)),'the share is put the wrong way up']]));
//@src
S('24·chem3.s_pump','24·chem3','cubic metres a second','a feed pump’s flow',()=>{ const c=pk([['0.1',Q(1,10)],['0.2',Q(1,5)],['0.3',Q(3,10)],['0.05',Q(1,20)],['0.4',Q(2,5)]]), w=pk(WHO); return {v:c[1],story:w+' reads the design of a test engine’s oxygen pump at '+AT()+': it moves '+c[0]+' cubic metres of liquid a second.'}; });
S('24·chem3.s_drop','24·chem3','micrometres','a drop in a spray',()=>{ const n=pk([40,60,80,100,120,200]), w=pk(WHO); return {v:Q(n),story:w+' measures the drops from a burner’s spray nozzle at '+AT()+': they are '+n+' micrometres across.'}; });
