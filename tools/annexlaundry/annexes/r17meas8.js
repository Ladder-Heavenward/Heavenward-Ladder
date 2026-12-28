/* 17·meas8 How Do You Measure a Magnetic Field? (measuring instruments, rung 17). Techniques: across-voltage, null-coil, proton,
   quantum-ring, chain-of-checks. Numbers only from the page: a Hall probe's field is the reading less its offset (0.40 mV) over its span
   (62.5 mV a tesla); a null coil of 20,000 nT a mA (1.067 mA gives 21,340 nT); turned end for end the offset is half the sum and the field
   half the difference (+21,350 and −21,330 give 10 and 21,340); protons turn about 0.0426 times a second for each nanotesla; 2000 swings
   timed on a gate; the flux quantum about 2.07 × 10⁻¹⁵ T m², over a loop of a square centimetre about 20.7 pT; two loops wound opposite
   ways keep a near field (2.00 − 0.25 = 1.75 pT). Other offsets, spans, coil constants and shares are cases.
   New unit: nanoteslas (the web has no unit of magnetic field); the coil and proton links walk back out of it to milliamps and turns a
   second, and the proton link leads out to turns a second.
   No link: the chain-of-checks technique orders instruments and is carried by the proton link, which sets the others; the proton
   counting window 1.5 ln 10 s and the Hall voltage IB/(nqt) give no exact amount a card can show. */
//@nl
const W3_r17meas8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* across-voltage: a Hall probe's reading less its offset, over its span, in thousandths of a tesla */
nl('17·meas8.hall',{cite:'the across-voltage technique',mk:()=>pick([{o:Q(1,2),s:'50',k:20},{o:Q(2,5),s:'62.5',k:16},{o:Q(1),s:'100',k:10}]),
  say:(p,x,nm)=>'a Hall probe reads '+nm+' mV in a field; its offset, read in a zero chamber, is '+qs(p.o)+' mV, and its span, read in a known field, is '+p.s+' mV for each tesla; give the field in thousandths of a tesla',
  f:(x,p)=>qpos(x)&&qlt(p.o,x)?qm(qsub(x,p.o),Q(p.k)):null,
  w:(x,p)=>W3_r17meas8(qm(qsub(x,p.o),Q(p.k)),[['the offset is not taken off',qm(x,Q(p.k))],['the offset is added, not taken off',qm(qa(x,p.o),Q(p.k))],['the field is given in teslas, not thousandths',qm(qsub(x,p.o),Q(p.k,1000))],['the offset is taken off after the span',qsub(qm(x,Q(p.k)),p.o)]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+qs(p.o)+') ÷ '+p.s+' × 1000 = '+r});
/* quantum-ring: a count of flux quanta through a loop of a square centimetre, each about 20.7 pT */
nl('17·meas8.quanta',{cite:'the quantum-ring technique',mk:()=>({}),
  say:(p,x,nm)=>'the flux through a cold pickup loop of one square centimetre grows by '+nm+' flux quanta of about 2.07 × 10⁻¹⁵ T m² each; the field is the flux over the area, so give the field’s change in picoteslas',
  f:x=>{ const n=wh(x); return n&&n<=40?qm(x,Q(207,10)):null; },
  w:x=>{ const n=wh(x); return W3_r17meas8(qm(x,Q(207,10)),[['each quantum is taken as a picotesla',x],['the quanta are counted with one too few',qm(Q(n-1),Q(207,10))],['the quanta are counted with one too many',qm(Q(n+1),Q(207,10))],['the field of a single quantum is given whatever the count',Q(207,10)]]); },
  ln:(x,p,r)=>qs(x)+' × 2.07 × 10⁻¹⁵ ÷ 10⁻⁴ T = '+qs(x)+' × 20.7 pT = '+r});
/* quantum-ring: two loops wound opposite ways keep the near field, the far loop's share of it taken off */
nl('17·meas8.pair',{cite:'the quantum-ring technique',mk:()=>({s:pick([Q(1,8),Q(1,4),Q(1,9),Q(1,2)])}),
  say:(p,x,nm)=>'a sample gives '+nm+' pT in the near pickup loop and '+qs(p.s)+' of that in the far one, and a distant field is the same in both; the loops are wound opposite ways, so give what they read together, in pT',
  f:(x,p)=>qpos(x)?qm(x,qsub(Q(1),p.s)):null,
  w:(x,p)=>W3_r17meas8(qm(x,qsub(Q(1),p.s)),[['the far loop is forgotten',x],['the loops are added, as if wound the same way',qm(x,qa(Q(1),p.s))],['only the far loop’s share is given',qm(x,p.s)]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(x)+' × '+qs(p.s)+' = '+r});
sd('17·meas8.readings','17·meas8','readings and counts',()=>pick([pick([5,8,10,13,3,6]),pick([1,2,3,4,10,20]),pick([2,4,8,16,9,18])]));
//@st
const OK_r17meas8=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-9,9],hertz:[0,9],'watt-hours':[0,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17meas8=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17meas8(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r17meas8=(a,b)=>qa(a,qn(b));
SING['nanoteslas']='nanotesla';
/* null-coil: the current that holds a fluxgate's core at zero, times the coil's field for each milliampere */
T('17·meas8.coil','17·meas8','milliamps','nanoteslas','the null-coil technique',
  q=>{ const k=pk([20000,10000,25000,40000].filter(k=>qf(q.v)<=5&&OK_r17meas8(qm(q.v,Q(k)),'nanoteslas')&&qf(qm(q.v,Q(k)))<=60000)); return k?{k}:null; },
  p=>'that is the current a fluxgate magnetometer feeds its null coil to hold the core’s signal at zero; the coil makes '+p.k.toLocaleString('en-US')+' nanoteslas for each milliampere, so the outside field along the core is that times the current: find the field, in nanoteslas',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17meas8(qm(x,Q(p.k)),'nanoteslas',[[qd(Q(p.k),x),'the coil’s figure is divided by the current'],[qm(x,Q(p.k,1000)),'the coil’s figure is taken for each ampere'],[Q(p.k),'the current is taken as one milliampere'],[qa(x,Q(p.k)),'the current is added to the coil’s figure']]));
/* null-coil: a reading and the reading turned end for end; the field is half the difference, the offset half the sum */
T('17·meas8.turn','17·meas8','nanoteslas','nanoteslas','the null-coil technique',
  (q,c)=>{ const o=pk([10,5,20,15].filter(o=>qf(q.v)>4*o&&qf(q.v)<=60000&&OK_r17meas8(sub_r17meas8(q.v,Q(o)),'nanoteslas'))); return o?{o}:null; },
  (p,c)=>'that is a fluxgate axis’s reading; turned end for end the sensor reads '+p.o*2+' nanoteslas less in size, with the sign changed; the offset does not change sign, so the offset is half the sum and the field half the difference: find the field, in nanoteslas',
  (p,x)=>sub_r17meas8(x,Q(p.o)),
  (p,x)=>V_r17meas8(sub_r17meas8(x,Q(p.o)),'nanoteslas',[[Q(p.o),'the offset and the field are swapped: half the sum is taken as the field'],[sub_r17meas8(qm(x,Q(2)),Q(2*p.o)),'the difference is not halved'],[x,'the first reading is taken'],[sub_r17meas8(x,Q(2*p.o)),'the turned reading’s size is taken']]),{par:1});
/* proton: a field's size to the protons' turning rate, about 0.0426 turns a second for each nanotesla */
T('17·meas8.proton','17·meas8','nanoteslas','turns a second','the proton technique',
  q=>qf(q.v)>=1000&&qf(q.v)<=99999&&OK_r17meas8(qm(q.v,Q(213,5000)),'turns a second')?{}:null,
  ()=>'that is the size of a field through a bottle of water whose protons, lined up and let go, swing round it at about 0.0426 turns a second for each nanotesla, a rate fixed by the proton itself: find the turning rate, in turns a second',
  (p,x)=>qm(x,Q(213,5000)),
  (p,x)=>V_r17meas8(qm(x,Q(213,5000)),'turns a second',[[qm(x,Q(213,500)),'0.0426 is read as 0.426'],[qm(x,Q(213,50000)),'the rate is taken for each ten nanoteslas'],[qm(x,Q(213,2500)),'each turn is counted as two swings past the coil'],[qd(x,Q(213*1000,5000)),'the field is divided by the rate, not multiplied']]));
/* proton: seconds on a gate timer for n swings, to the turning rate */
T('17·meas8.gate','17·meas8','seconds','turns a second','the proton technique',
  (q,c)=>{ const n=pk([2000,1000,500].filter(n=>qf(q.v)>=0.1&&qf(q.v)<=5&&OK_r17meas8(qd(Q(n),q.v),'turns a second'))); return n?{n}:null; },
  p=>'that is the time a gate timer counts for '+p.n.toLocaleString('en-US')+' swings of the protons in a bottle of water round the field: find the turning rate, in turns a second',
  (p,x)=>qd(Q(p.n),x),
  (p,x)=>V_r17meas8(qd(Q(p.n),x),'turns a second',[[qm(x,Q(p.n)),'the swings are multiplied by the time'],[qd(Q(p.n),qm(x,Q(2))),'each swing is counted as two crossings'],[qd(x,Q(p.n)),'the time is divided by the swings, giving the seconds a swing'],[qd(Q(p.n*60),x),'the swings are counted a minute']]));
//@src
S('17·meas8.s_obs','17·meas8','nanoteslas','a field at a magnetic observatory',()=>{ const n=pk([20000,15000,25000,35000,45000,30000]), w=pk(WHO); return {v:Q(n),story:w+' reads the size of the field over a quiet stretch of ground at '+AT()+': '+n.toLocaleString('en-US')+' nanoteslas.'}; });
S('17·meas8.s_field','17·meas8','nanoteslas','a field over buried foundations',()=>{ const n=pk([50000,48000,45000,20000,25000]), w=pk(WHO); return {v:Q(n),story:w+' surveys a field for buried foundations at '+AT()+': the field there is '+n.toLocaleString('en-US')+' nanoteslas.'}; });
