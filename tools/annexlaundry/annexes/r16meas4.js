/* 16·meas4 How Do You Measure Heat Itself? (measuring instruments, rung 16). Techniques: heat-per-degree, leak, sealed-vessel,
   gross-and-net, heat-plate, average-ratio, two-pan, calibrating. Numbers only from the page: 12.0 V × 2.50 A × 240 s = 7200 J, rise
   1.800, 4000 J a degree; 800 g of water at 4.18 J a gram a degree; creep 0.0006 a second at a gap of 1.50 (k = 0.0004); every gram
   of hydrogen makes nine of water, 9 × 0.05 + 0.08; condensing 2.44 kJ a gram; a plate of 8 microvolts for each W/m²; summed heat 2520
   W h a square metre over 1440 degree hours; heat resistance 0.01 degrees a milliwatt (0.05 degrees, 5 mW); indium 28.6 J a gram.
   Other heaters, vessels, plates, pans, fuels and runs are made-up cases.
   No link: the sealed-vessel technique (benzoic acid's 26,434 J a gram and the wire's 50 J give five-figure joules the walk cannot
   show; its heat per degree is the heat-per-degree link); the sapphire ratio of the calibrating technique (three readings in one
   step, no single amount handed on). */
//@nl
const W_r16meas4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const D4_r16meas4=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* gross-and-net: grams of water leaving for each 100 g of fuel, nine times the hydrogen and the fuel's own water */
nl('16·meas4.water',{cite:'the gross-and-net technique',mk:()=>({w:pick([8,2,5,10,3])}),
  say:(p,x,nm)=>'a fuel is '+nm+' percent hydrogen and '+p.w+' percent water by mass, and every gram of hydrogen burns to nine grams of water; give the grams of water that leave for each 100 grams burned, the hydrogen’s and the fuel’s own',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<=30?Q(9*n+p.w):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16meas4(Q(9*n+p.w),[['the hydrogen’s own mass is counted as the water it makes',n+p.w],['the fuel’s own water is left out',9*n],['eight, oxygen’s grams for each gram of hydrogen, is used instead of nine',8*n+p.w],['the fuel’s own water is multiplied by nine too',9*(n+p.w)]]); },
  ln:(x,p,r)=>'9 × '+qs(x)+' + '+p.w+' = '+r});
/* leak: the leak rate is the creep over the gap to the jacket */
nl('16·meas4.leak',{cite:'the leak technique',mk:()=>({g:pick([Q(3,2),Q(2),Q(3),Q(5,2),Q(1,2),Q(3,4)])}),
  say:(p,x,nm)=>'before a reading, a calorimeter '+D4_r16meas4(p.g)+' degrees below its jacket creeps up by '+nm+' ten-thousandths of a degree each second; give the leak rate k, the share of the gap it moves by each second, in ten-thousandths a second',
  f:(x,p)=>qpos(x)&&x.q<=4&&x.p<=200?qd(x,p.g):null,
  w:(x,p)=>W_r16meas4(qd(x,p.g),[['the creep is multiplied by the gap',qm(x,p.g)],['the creep is taken as the leak rate',x],['the gap is divided by the creep',qd(p.g,x)],['the gap is measured from the jacket’s own temperature, taken as zero',qd(x,Q(22))]]),
  ln:(x,p,r)=>'k = creep ÷ gap = '+qs(x)+' ÷ '+D4_r16meas4(p.g)+' = '+r});
/* average-ratio: a wall's pass rate is the summed heat over the summed gap, taken over days */
nl('16·meas4.uval',{cite:'the average-ratio technique',mk:()=>pick([{D:1440,n:3},{D:720,n:3},{D:960,n:4},{D:1200,n:5},{D:1680,n:7},{D:240,n:1},{D:480,n:2},{D:120,n:1}]),
  say:(p,x,nm)=>'a plate on a heavy wall sums '+nm+' watt hours a square metre over '+p.n+' day'+(p.n===1?'':'s')+', while the gap between the air inside and out sums '+p.D.toLocaleString('en-US')+' degree hours; give the wall’s pass rate, in watts a square metre for each degree',
  f:(x,p)=>{ const n=wh(x); if(!n||n<10||n>9999) return null; const r=Q(n,p.D); return r.q<=12&&r.p<=999&&qlt(Q(1,10),r)&&qlt(r,Q(10))?r:null; },
  w:(x,p)=>W_r16meas4(qd(x,Q(p.D)),[['the gap is divided by the heat',qd(Q(p.D),x)],['the summed heat is divided by the hours of the run, not the degree hours',qd(x,Q(24*p.n))],['the gap’s sum is taken in degree days',qd(x,Q(p.D,24))],['the heat is divided by the days of the run',qd(x,Q(p.n))]]),
  ln:(x,p,r)=>'U = '+qs(x)+' ÷ '+p.D+' = '+r});
sd('16·meas4.reads','16·meas4','hydrogen percents, creeps and summed heats',()=>pick([pick([5,10,12,4,8,25]),pick([6,3,4,9,12,2]),pick([2520,1260,1680,2160,1440,840])]));
//@st
const OK_r16meas4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],watts:[-9,9],'watt-hours':[0,9],hertz:[0,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r16meas4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16meas4(v,u)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r16meas4=a=>a.p/a.q;
const D_r16meas4=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* heat-per-degree: a corrected rise to joules, by the whole filled vessel's heat per degree */
T('16·meas4.cal','16·meas4','degrees risen','joules','the heat-per-degree technique',
  q=>{ if(F_r16meas4(q.v)>20||F_r16meas4(q.v)<0.1) return null; const C=pk([4000,10000,2500,5000,3000].filter(C=>OK_r16meas4(qm(q.v,Q(C)),'joules'))); return C?{C}:null; },
  p=>'that is the corrected rise of a calorimeter holding 800 g of water, whose whole filled vessel, can, stirrer, probe and water, was found by a known electric heat to take '+p.C.toLocaleString('en-US')+' joules a degree, and is filled as it was then: find the heat given out, in joules',
  (p,x)=>qm(x,Q(p.C)),
  (p,x)=>V_r16meas4(qm(x,Q(p.C)),'joules',[[qm(x,Q(3344)),'only the water is counted, 800 grams at 4.18 joules a gram a degree'],[qd(Q(p.C),x),'the heat per degree is divided by the rise'],[qm(x,Q(p.C,1000)),'the heat per degree is taken in kilojoules and read as joules'],[qa(x,Q(p.C)),'the rise is added to the heat per degree']]));
/* heat-per-degree: seconds of a heater to the known heat, volts times amps times seconds */
T('16·meas4.elec','16·meas4','seconds','joules','the heat-per-degree technique',
  q=>{ if(F_r16meas4(q.v)>3600||F_r16meas4(q.v)<10) return null; const k=pk([[12,Q(5,2)],[6,Q(2)],[12,Q(2)],[24,Q(3,2)],[9,Q(2)],[10,Q(3)]].filter(k=>OK_r16meas4(qm(q.v,qm(Q(k[0]),k[1])),'joules'))); return k?{V:k[0],I:k[1]}:null; },
  p=>'that is how long a small heater in a calorimeter’s water ran, at '+p.V+' volts and '+D_r16meas4(p.I)+' amps; voltage times current is joules each second: find the known heat put in, in joules',
  (p,x)=>qm(x,qm(Q(p.V),p.I)),
  (p,x)=>V_r16meas4(qm(x,qm(Q(p.V),p.I)),'joules',[[qm(Q(p.V),p.I),'the seconds are left out, giving the joules each second'],[qm(x,Q(p.V)),'the current is left out'],[qm(x,qa(Q(p.V),p.I)),'the voltage and current are added, not multiplied'],[qd(qm(x,Q(p.V)),p.I),'the voltage is divided by the current']]));
/* gross-and-net: grams of water formed to the heat of condensing it, 2.44 kJ a gram */
T('16·meas4.cond','16·meas4','grams','joules','the gross-and-net technique',
  q=>{ if(F_r16meas4(q.v)>20||F_r16meas4(q.v)<0.1) return null; const v=qm(q.v,Q(2440)); return OK_r16meas4(v,'joules')?{}:null; },
  ()=>'that is the water formed by burning a fuel, which in a sealed vessel ends up liquid and gives back about 2.44 kilojoules a gram as it condenses, heat a furnace sends up its chimney: find the heat of condensing, the gap between gross and net, in joules',
  (p,x)=>qm(x,Q(2440)),
  (p,x)=>V_r16meas4(qm(x,Q(2440)),'joules',[[qm(x,Q(61,25)),'the kilojoules are read as joules'],[qm(x,Q(209,50)),'the heat to warm a gram of water a degree, 4.18 joules, is used'],[qm(x,Q(21960)),'the nine grams of water a gram of hydrogen makes is applied again'],[qd(Q(2440),x),'the heat a gram is divided by the grams']]));
/* heat-plate: watts a square metre through a plate to its voltage, by its sensitivity in microvolts for each W/m² */
T('16·meas4.plate','16·meas4','watts a square metre','millivolts','the heat-plate technique',
  q=>{ if(F_r16meas4(q.v)>2000||F_r16meas4(q.v)<5) return null; const s=pk([8,10,4,5].filter(s=>OK_r16meas4(qm(q.v,Q(s,1000)),'millivolts'))); return s?{s}:null; },
  p=>'that is the heat passing each square metre through a thin heat plate taped to a wall, a plate whose junction pairs in a row give '+p.s+' microvolts for each watt a square metre: find its voltage in millivolts',
  (p,x)=>qm(x,Q(p.s,1000)),
  (p,x)=>V_r16meas4(qm(x,Q(p.s,1000)),'millivolts',[[qm(x,Q(p.s)),'the microvolts are read as millivolts'],[qm(x,Q(p.s,10)),'the hundred junction pairs are multiplied in again'],[qd(x,Q(p.s*1000)),'the heat is divided by the sensitivity'],[qm(x,Q(p.s,1000000)),'the microvolts are turned into volts, not millivolts']]));
/* two-pan: millikelvin across the disc to the extra heat flow, over its heat resistance */
T('16·meas4.pan','16·meas4','millikelvin','milliwatts','the two-pan technique',
  q=>{ if(F_r16meas4(q.v)>2000||F_r16meas4(q.v)<1) return null; const R=pk([10,20,5,25].filter(R=>OK_r16meas4(qd(q.v,Q(R)),'milliwatts'))); return R?{R}:null; },
  p=>'that is how much cooler a sample’s spot runs than the empty pan’s on the disc of a two-pan instrument, whose heat resistance is '+D_r16meas4(Q(p.R,1000))+' degrees, '+p.R+' millikelvin, for each milliwatt of extra flow: find the extra heat flow the sample takes, in milliwatts',
  (p,x)=>qd(x,Q(p.R)),
  (p,x)=>V_r16meas4(qd(x,Q(p.R)),'milliwatts',[[qm(x,Q(p.R)),'the difference is multiplied by the heat resistance'],[x,'each millikelvin is taken as a milliwatt'],[qd(x,Q(p.R,1000)),'the millikelvin are divided by the resistance in degrees'],[qd(Q(p.R),x),'the heat resistance is divided by the difference']]));
/* calibrating: milligrams of indium to the certified heat of its melting, 28.6 J a gram */
T('16·meas4.indium','16·meas4','milligrams','millijoules','the calibrating technique',
  q=>{ if(F_r16meas4(q.v)>30||F_r16meas4(q.v)<1) return null; const v=qm(q.v,Q(143,5)); return OK_r16meas4(v,'millijoules')?{}:null; },
  ()=>'that is a sample of pure indium sealed in a pan, whose melting takes a certified 28.6 joules for each gram: find the heat of its melting peak, which sets the instrument’s heat scale, in millijoules',
  (p,x)=>qm(x,Q(143,5)),
  (p,x)=>V_r16meas4(qm(x,Q(143,5)),'millijoules',[[qd(x,Q(143,5)),'the mass is divided by the heat a gram'],[qm(x,Q(143,50)),'the point of 28.6 slips a place'],[qa(x,Q(143,5)),'the heat a gram is added to the mass'],[qm(x,Q(143,5000)),'the milligrams are turned into grams and the joules read as millijoules']]));
//@src
S('16·meas4.s_rise','16·meas4','degrees risen','a calorimeter run',()=>{ const n=pk([[9,5],[12,5],[3,2],[2,1],[4,5],[6,5]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' mixes two solutions in a calorimeter at '+AT()+': corrected for the leak, it rises '+(n[0]/n[1])+' degrees.'}; });
S('16·meas4.s_indium','16·meas4','milligrams','indium for a two-pan instrument',()=>{ const n=pk([5,10,4,2,6,8]), w=pk(WHO); return {v:Q(n),story:w+' weighs pure indium into a small pan at '+AT()+': '+n+' milligrams.'}; });
S('16·meas4.s_wall','16·meas4','watts a square metre','heat through a wall',()=>{ const n=pk([25,50,75,100,125,40]), w=pk(WHO); return {v:Q(n),story:w+' reads the heat passing out through a house wall at '+AT()+': '+n+' watts a square metre.'}; });
