/* 21·elec Where Does the Lost Power Go in a Circuit? (electrical engineering, rung 21). Techniques: heating-value, shape-factor,
   wave-shaping, stacking, always-on, conduction-share, regulator, safe-area, self-switching. Numbers only from the page: mean of sin²
   is 1/2, so a sine's average heat is V_p²/(2R); a silicon diode's 0.6 V; the ladder 2n(V_p − 0.6) with no load (12 V to 22.8 V and
   68.4 V), its fall I/(fC) × (2/3 n³ + 1/2 n² − 1/6 n), that is 1, 7 and 22 for 1, 2 and 3 stages (1 mA, 50 Hz, 100 µF: 0.2 V);
   regulator heat (12 − 5) × 0.5 = 3.5 W, efficiency 5/12, case 60 °C a watt bare and 10 on a fin; always-on at best 1/4 with a
   resistor and 1/2 through a transformer; the load line's top at half the supply, V²/(4R) (20 V, 8 Ω: 12.5 W); 40 W at 25 °C falling
   in a straight line to nothing at 150 °C; on-time L I_p / V_in (100 µH, 0.1 A, 1.5 V: 6.7 µs). Other parts are made-up cases.
   No link: shape-factor (the factors π/(2√2) and √3 are not rational, and the 1.11 meter correction gives no short exact value);
   conduction-share (the half-cycle pair's mean current V_p/(πR) and its best π/4 carry π). */
//@nl
const W3_r21elec=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* always-on: the supply's steady power whatever the music; the best sound is a quarter of it, or a half through a transformer */
nl('21·elec.classa',{cite:'the always-on technique',mk:()=>pick([{s:'a speaker taken as a plain resistor',k:Q(1,4),o:Q(1,2)},{s:'a speaker fed through a transformer',k:Q(1,2),o:Q(1,4)}]),
  say:(p,x,nm)=>'an amplifier whose one transistor conducts the whole cycle draws '+nm+' watts from its supply whether loud or silent, driving '+p.s+'; give the most sound power it can give, in watts',
  f:(x,p)=>qpos(x)?qm(x,p.k):null,
  w:(x,p)=>W3_r21elec(qm(x,p.k),[['the other way of feeding the speaker is used',qm(x,p.o)],['all the supply’s power is taken to reach the sound',x],['the sound is taken as the silent transistor’s heat, half the supply',p.k.q===2?qm(x,Q(3,4)):qm(x,Q(1,2))],['the share is turned into the power wasted',qm(x,qsub(Q(1),p.k))]]),
  ln:(x,p,r)=>'best sound = '+qs(x)+' × '+qs(p.k)+' = '+r});
/* safe-area: the allowed heat falls in a straight line from its 25 °C value to nothing at 150 °C */
nl('21·elec.derate',{cite:'the safe-area technique',mk:()=>({T:pick([50,75,100,125])}),
  say:(p,x,nm)=>'a transistor may turn '+nm+' watts into heat with its case at 25 °C, and the allowed heat falls in a straight line to nothing at a case temperature of 150 °C; give the watts allowed with the case at '+p.T+' °C',
  f:(x,p)=>qpos(x)?qm(x,Q(150-p.T,125)):null,
  w:(x,p)=>W3_r21elec(qm(x,Q(150-p.T,125)),[['the fall is counted from 0 °C, not from 25 °C',qm(x,Q(150-p.T,150))],['the drop is given, not what is left',qm(x,Q(p.T-25,125))],['the limit is not shrunk for the hot case',x]]),
  ln:(x,p,r)=>qs(x)+' × (150 − '+p.T+') ÷ 125 = '+r});
sd('21·elec.powers','21·elec','watts of supply and heat',()=>pick([10,20,25,40,50,60,100]));
//@st
const OK_r21elec=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r21elec=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21elec(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r21elec=(a,b)=>qa(a,qn(b)), gt_r21elec=(a,b)=>a.p*b.q>b.p*a.q;
/* heating-value: a sine of peak V_p heats a resistor R at V_p²/(2R) on average, the mean of sin² being 1/2 */
T('21·elec.heat','21·elec','volts','watts','the heating-value technique',
  (q,c)=>{ const R=pk([2,4,5,8,10,25,50].filter(R=>qf(q.v)<=400&&OK_r21elec(qd(qm(q.v,q.v),Q(2*R)),'watts'))); return R?{R}:null; },
  p=>'that is the peak of a voltage swinging as a sine across a resistor of '+p.R+' ohms; at each instant the resistor turns V²/R into heat, and the mean of sin² over a cycle is 1/2: find the average heat in watts',
  (p,x)=>qd(qm(x,x),Q(2*p.R)),
  (p,x)=>V_r21elec(qd(qm(x,x),Q(2*p.R)),'watts',[[qd(qm(x,x),Q(p.R)),'the peak is used as if it were a steady voltage'],[qd(qm(x,x),Q(4*p.R)),'the peak is halved before squaring, not the square'],[qd(x,Q(2*p.R)),'the voltage is not squared']]));
/* wave-shaping: a diode with a steady voltage in series cuts a wave flat at that voltage plus 0.6 */
T('21·elec.clip','21·elec','volts','volts','the wave-shaping technique',
  (q,c)=>qf(q.v)>=1&&qf(q.v)<=50&&OK_r21elec(qa(q.v,Q(3,5)),'volts')?{}:null,
  ()=>'that is a steady voltage set in series with a silicon diode from a signal’s output to ground, and the diode conducts once 0.6 V stands across it: find the voltage at which the wave is cut flat, in volts',
  (p,x)=>qa(x,Q(3,5)),
  (p,x)=>V_r21elec(qa(x,Q(3,5)),'volts',[[x,'the diode’s own 0.6 V is forgotten'],[sub_r21elec(x,Q(3,5)),'the diode’s 0.6 V is taken off, not added'],[qa(x,Q(6,5)),'two diodes’ drops are counted']]),{par:1});
/* stacking: a ladder of n stages charges to 2n times the peak less 2n diode drops */
T('21·elec.stack','21·elec','volts','volts','the stacking technique',
  (q,c)=>{ const n=pk([1,2,3].filter(n=>gt_r21elec(q.v,Q(2))&&qf(q.v)<=100&&OK_r21elec(qm(Q(2*n),sub_r21elec(q.v,Q(3,5))),'volts'))); return n?{n}:null; },
  p=>'that is the peak of a winding swinging fifty times a second, feeding a ladder of '+p.n+' stage'+(p.n===1?'':'s')+' of diodes and capacitors with no load; n stages give 2n times the peak less one 0.6 V drop for each of the 2n diodes: find the output in volts',
  (p,x)=>qm(Q(2*p.n),sub_r21elec(x,Q(3,5))),
  (p,x)=>V_r21elec(qm(Q(2*p.n),sub_r21elec(x,Q(3,5))),'volts',[[qm(x,Q(2*p.n)),'the diode drops are forgotten'],[sub_r21elec(qm(x,Q(2*p.n)),Q(3,5)),'only one diode drop is taken off'],[qm(Q(p.n),sub_r21elec(x,Q(3,5))),'each stage is taken to add the peak once, not twice']]));
/* stacking: under a load I the ladder falls by I/(fC) times 2/3 n³ + 1/2 n² − 1/6 n, that is 1, 7, 22 */
T('21·elec.fall','21·elec','milliamps','volts','the stacking technique',
  (q,c)=>{ const o=[]; [[50,100],[50,1000],[1000,100],[50,200]].forEach(([f,C])=>[[1,1],[2,7],[3,22]].forEach(([n,s])=>{ const v=qm(q.v,Q(1000*s,f*C)); if(qf(q.v)<=50&&OK_r21elec(v,'volts')&&qf(v)<=100) o.push({f,C,n,s}); })); return pk(o)||null; },
  p=>'that is the current a ladder of '+p.n+' stage'+(p.n===1?'':'s')+' of diodes and capacitors feeds, swung '+p.f+' times a second with capacitors of '+p.C+' µF; each cycle a capacitor loses I/f of charge and falls by that over C, and the accepted estimate multiplies I/(fC) by 2/3 n³ + 1/2 n² − 1/6 n: find the fall in volts',
  (p,x)=>qm(x,Q(1000*p.s,p.f*p.C)),
  (p,x)=>V_r21elec(qm(x,Q(1000*p.s,p.f*p.C)),'volts',[[qm(x,Q(1000*p.n,p.f*p.C)),'the fall is taken to grow as the stages, not their cube'],[qm(x,Q(1000,p.f*p.C)),'the stages are left out, as for one doubler'],[qm(x,Q(p.s,p.f*p.C)),'the milliamps are read as microamps']]));
/* regulator: the volts held back times the current is heat */
T('21·elec.reg','21·elec','amps','watts','the regulator technique',
  q=>{ const C=pk([[12,5],[9,5],[15,12],[24,12],[12,9],[5,3]].filter(([a,b])=>qf(q.v)<=20&&OK_r21elec(qm(q.v,Q(a-b)),'watts'))); return C?{a:C[0],b:C[1]}:null; },
  p=>'that is the current a series regulator passes, taking it in at '+p.a+' V and handing it on at a steady '+p.b+' V; the same current flows in and out: find the heat it turns out, in watts',
  (p,x)=>qm(x,Q(p.a-p.b)),
  (p,x)=>V_r21elec(qm(x,Q(p.a-p.b)),'watts',[[qm(x,Q(p.b)),'the power handed on is given'],[qm(x,Q(p.a)),'the power taken in is given'],[qm(x,Q(p.a+p.b)),'the voltages are added, not taken one from the other']]));
/* regulator: the case's rise is the heat times its leak figure in degrees a watt */
T('21·elec.fin','21·elec','watts','degrees','the regulator technique',
  q=>{ const k=pk([5,10,20,60].filter(k=>qf(q.v)<=20&&nice(qm(q.v,Q(k)))&&qf(q.v)*k<=400)); return k?{k}:null; },
  p=>'that is the heat a regulator must shed through its case, and the case '+(p.k===60?'with no fin':'on its fin')+' leaks heat at '+p.k+' °C for each watt: find how far it rises above the air, in degrees',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r21elec(qm(x,Q(p.k)),'degrees',[[qd(x,Q(p.k)),'the heat is divided by the figure'],[qa(x,Q(p.k)),'the heat is added to the figure'],[qm(x,Q(p.k===60?10:60)),p.k===60?'the fin’s figure is used for the bare case':'the bare case’s figure is used']]));
/* regulator: its efficiency is at most the output voltage over the input voltage */
T('21·elec.eff','21·elec','volts','percent','the regulator technique',
  (q,c)=>{ const b=pk([3,5,12].filter(b=>gt_r21elec(q.v,Q(b))&&qf(q.v)<=100&&nice(qd(Q(100*b),q.v)))); return b?{b}:null; },
  p=>'that is the input voltage of a series regulator holding its output at '+p.b+' V; it passes the load current at the input voltage, so its efficiency is at most out over in: find that efficiency in percent',
  (p,x)=>qd(Q(100*p.b),x),
  (p,x)=>V_r21elec(qd(Q(100*p.b),x),'percent',[[qd(qm(Q(100),sub_r21elec(x,Q(p.b))),x),'the share lost is given'],[qd(qm(Q(100),sub_r21elec(x,Q(p.b))),Q(p.b)),'the volts held back are set over the output'],[qd(Q(100*p.b),qa(x,Q(p.b))),'the two voltages are added below the line']]));
/* safe-area: on a resistor's load line the greatest heat is at half the supply, V²/(4R) */
T('21·elec.top','21·elec','volts','watts','the safe-area technique',
  (q,c)=>{ const R=pk([2,4,8,16].filter(R=>qf(q.v)<=200&&OK_r21elec(qd(qm(q.v,q.v),Q(4*R)),'watts'))); return R?{R}:null; },
  p=>'that is the supply feeding a transistor in series with a speaker taken as '+p.R+' ohms, so its current and voltage move along the load line I = (supply − V)/'+p.R+'; its heat V × I is greatest where the slope is zero, at half the supply: find that greatest heat in watts',
  (p,x)=>qd(qm(x,x),Q(4*p.R)),
  (p,x)=>V_r21elec(qd(qm(x,x),Q(4*p.R)),'watts',[[qd(qm(x,x),Q(p.R)),'the whole supply is taken across the transistor with the full current'],[qd(qm(x,x),Q(2*p.R)),'the heat is taken at half the supply, but with the full current'],[qd(qm(x,x),Q(8*p.R)),'the half is applied twice to each factor']]));
/* self-switching: the on-time is L times the peak current over the input voltage */
T('21·elec.ton','21·elec','milliamps','microseconds','the self-switching technique',
  q=>{ const C=pk([[100,Q(3,2)],[150,Q(3,2)],[100,Q(1)],[200,Q(3,2)],[300,Q(3)]].filter(([L,V])=>qf(q.v)<=500&&OK_r21elec(qd(qm(q.v,Q(L,1000)),V),'microseconds'))); return C?{L:C[0],V:C[1]}:null; },
  p=>'that is the peak current at which a self-switching converter’s transistor lets go; its main coil is '+p.L+' µH and its cell gives '+qs(p.V).replace('3/2','1.5')+' V, so the current ramps up at V/L: find the on-time, L I_p over V, in microseconds',
  (p,x)=>qd(qm(x,Q(p.L,1000)),p.V),
  (p,x)=>V_r21elec(qd(qm(x,Q(p.L,1000)),p.V),'microseconds',[[qm(x,Q(p.L,1000)),'the cell’s voltage is left out'],[qm(qm(x,Q(p.L,1000)),p.V),'the voltage is multiplied, not divided'],[qd(qm(x,Q(p.L)),p.V),'the milliamps are taken as amps']]));
//@src
S('21·elec.s_wind','21·elec','volts','a winding’s peak',()=>{ const n=pk([6,10,12,20,24,30]), w=pk(WHO); return {v:Q(n),story:w+' looks at a transformer winding on a scope at '+AT()+': it swings with a peak of '+n+' volts.'}; });
S('21·elec.s_load','21·elec','amps','a board’s current',()=>{ const n=pk([[Q(1,2),'0.5'],[Q(1),'1'],[Q(2),'2'],[Q(1,4),'0.25'],[Q(3,2),'1.5']]), w=pk(WHO); return {v:n[0],story:w+' measures the current a small board draws at '+AT()+': '+n[1]+' amps.'}; });
