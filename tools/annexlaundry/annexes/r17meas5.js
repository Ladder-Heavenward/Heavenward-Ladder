/* 17·meas5 How Do You Measure Nearly Nothing? (measuring instruments, rung 17). Techniques: range, diaphragm, hot-wire, charged-current,
   glow, leak. Numbers only from the page: the open air 100,000 Pa; free path about 6.6 mm at 1 Pa, going as one over the pressure;
   a warm head reads high by the root of its temperature over the chamber's; expansions by the share of the volume the gas started in;
   12 mW in high vacuum and 0.6 mW more a pascal; sensitivity 0.075 a pascal for nitrogen, gas shares hydrogen 0.46, helium 0.18,
   argon 1.3; the glow's power found from two points; floor = V × rise ÷ time ÷ S (the page's 100 L and 300 L a second; the cases here make the factor a tenth, a fifth or a quarter); helium time scale V/S, held
   about three time scales (95%). A head at 363 K on a chamber at 300 K (ratio 11 to 10 after the root), vessel sizes and pump speeds are cases.
   Logs only where exact: tenfolds of powers of ten, the glow's power from factors that are powers of 2.
   No link: the leak technique's choice between a leak and the walls reads the shape of a rise, not an amount. */
//@nl
const W3_r17meas5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L10_r17meas5=x=>{ let n=wh(x); if(!(n>1)) return null; let k=0; while(n%10===0){ n/=10; k++; } return n===1?k:null; };
const L2_r17meas5=x=>{ let n=wh(x); if(!(n>1)) return null; let k=0; while(n%2===0){ n/=2; k++; } return n===1?k:null; };
/* range: tenfolds below the open air's 100,000 Pa, the log to base ten of the ratio */
nl('17·meas5.tenfolds',{cite:'the range technique',mk:()=>({}),
  say:(p,x,nm)=>'a vacuum is at one part in '+nm+' of a pascal, a power of ten; give how many tenfolds it lies below the open air’s 100,000 Pa',
  f:x=>{ const k=L10_r17meas5(x); return k&&k<=9?Q(5+k):null; },
  w:x=>{ const k=L10_r17meas5(x); return W3_r17meas5(Q(5+k),[['the open air’s five tenfolds above a pascal are left out',k],['the tenfolds are multiplied, not added',5*k],['one tenfold too few is counted',k+4],['the tenfolds are taken off the open air’s, not added',5-k]]); },
  ln:(x,p,r)=>'log₁₀ (100,000 × '+qs(x)+') = 5 + '+L10_r17meas5(x)+' = '+r});
/* charged-current: a reading scaled on nitrogen, divided by the gas's listed share; the gas is the one whose share the reading suits */
const G_r17meas5=x=>{ const n=wh(qm(x,Q(1))); const C=[['argon',Q(13,10),Q(23,50)],['helium',Q(9,50),Q(13,10)],['hydrogen',Q(23,50),Q(9,50)]]; return (n&&C.find(c=>n%c[1].p===0))||C[0]; };
nl('17·meas5.gas',{cite:'the charged-current technique',mk:()=>({}),
  say:(p,x,nm)=>{ const g=G_r17meas5(x); return 'a hot-filament gauge scaled on nitrogen reads '+nm+' millipascals in a chamber holding only '+g[0]+', whose listed share is '+qs(g[1])+'; give the true pressure in millipascals'; },
  f:x=>qpos(x)?qd(x,G_r17meas5(x)[1]):null,
  w:x=>{ const g=G_r17meas5(x); return W3_r17meas5(qd(x,g[1]),[['the reading is multiplied by the share, not divided',qm(x,g[1])],['the reading is taken as true, as for nitrogen',x],['another gas’s share is used',qd(x,g[2])]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(G_r17meas5(x)[1])+' = '+r});
/* glow: the power of the current law from two points, the log of the current's factor over the log of the pressure's */
nl('17·meas5.power',{cite:'the glow technique',mk:()=>({m:pick([2,3,4])}),
  say:(p,x,nm)=>'against a calibrated gauge, a glow gauge’s current grows by a factor of '+nm+' while the pressure grows by a factor of '+Math.pow(2,p.m)+'; give the power of the pressure the current goes as',
  f:(x,p)=>{ const k=L2_r17meas5(x); return k&&k>p.m&&k<=2*p.m?Q(k,p.m):null; },
  w:(x,p)=>{ const k=L2_r17meas5(x); return W3_r17meas5(Q(k,p.m),[['the current is taken as going as the pressure',1],['the power is turned over',Q(p.m,k)],['the factors are divided, not their logs',qd(x,Q(Math.pow(2,p.m)))],['the log of the current’s factor alone is taken',k],['the logs are taken away, not divided',k-p.m]]); },
  ln:(x,p,r)=>'log '+qs(x)+' ÷ log '+Math.pow(2,p.m)+' = '+L2_r17meas5(x)+' ÷ '+p.m+' = '+r});
sd('17·meas5.counts','17·meas5','readings and factors',()=>pick([10,100,1000,10000,100000,16,32,64,8,13,26,39,9,18,23,46]));
//@st
const OK_r17meas5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-9,9],hertz:[0,9],'watt-hours':[0,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17meas5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17meas5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r17meas5=(a,b)=>qa(a,qn(b));
/* range: kilopascals to the free path in millimetres, 6.6 mm at 1 Pa, going as one over the pressure */
T('17·meas5.path','17·meas5','kilopascals','millimetres','the range technique',
  (q,c)=>q.v.p>0&&qf(q.v)<=1&&OK_r17meas5(qd(Q(33,5000),q.v),'millimetres')?{}:null,
  ()=>'that is the pressure of room air in a pumped chamber; a molecule there flies about 6.6 mm between meetings with others at 1 Pa, and that free path goes as one over the pressure: find the free path, in millimetres',
  (p,x)=>qd(Q(33,5000),x),
  (p,x)=>V_r17meas5(qd(Q(33,5000),x),'millimetres',[[qm(x,Q(6600)),'the free path is taken to grow with the pressure'],[qd(Q(33,5),x),'the kilopascals are read as pascals'],[qd(Q(33,5000000),x),'the 6.6 mm is read as 6.6 micrometres'],[qd(Q(33,500),x),'the 6.6 is read as 66']]));
/* diaphragm: a chamber's true pressure to what a warm head reads, higher by the root of the temperature ratio (300 K and 363 K, a case) */
T('17·meas5.warm','17·meas5','kilopascals','kilopascals','the diaphragm technique',
  (q,c)=>qf(q.v)<=Math.pow(10,-3)&&OK_r17meas5(qm(q.v,Q(11,10)),'kilopascals')?{}:null,
  ()=>'that is the true pressure in a chamber at 300 K, so low that the free path is longer than the tube to a diaphragm gauge whose head is held at 363 K; the two sides settle at pressures in the ratio of the square roots of their temperatures, here 11 to 10: find what the warm head reads, in kilopascals',
  (p,x)=>qm(x,Q(11,10)),
  (p,x)=>V_r17meas5(qm(x,Q(11,10)),'kilopascals',[[qm(x,Q(121,100)),'the temperatures are used without the square root'],[x,'the head is taken to read true at any pressure'],[qm(x,Q(10,11)),'the ratio is turned over, as if the warm side read low'],[qm(x,Q(221,200)),'the root is taken as one plus half the excess, 1.105']]));
/* diaphragm: a read pressure to a known lower one, by n expansions from a small vessel into an empty large one */
T('17·meas5.expand','17·meas5','kilopascals','kilopascals','the diaphragm technique',
  (q,c)=>{ const C=pk([[Q(1),Q(9),1,10],[Q(1),Q(9),2,10],[Q(1),Q(9),3,10],[Q(1,10),Q(99,10),1,100],[Q(1,10),Q(99,10),2,100]].filter(([a,b,n,k])=>qf(q.v)<=1&&OK_r17meas5(qm(q.v,Q(1,Math.pow(k,n))),'kilopascals'))); return C?{a:C[0],b:C[1],n:C[2],k:C[3]}:null; },
  p=>'that is a pressure read by a diaphragm gauge in a small vessel of '+qs(p.a)+' L; it is opened into an empty one of '+qs(p.b)+' L, and the pressure falls by the share of the volume the gas started in'+(p.n>1?'; the large one is pumped out and shut, and this is done '+p.n+' times in all':'')+': find the known pressure left, in kilopascals',
  (p,x)=>qm(x,Q(1,Math.pow(p.k,p.n))),
  (p,x)=>V_r17meas5(qm(x,Q(1,Math.pow(p.k,p.n))),'kilopascals',[[qm(x,Q(1,p.k)),'only one expansion is counted'],[qm(x,Q(1,Math.pow(p.k,p.n+1))),'one expansion too many is counted'],[qm(x,qm(p.a,qi(p.b))),'the share is taken over the large vessel alone, not the two together'],[qm(x,Q(1,p.k*p.n)),'the shares are multiplied by the count, not raised to it']]));
/* hot-wire: the power a bridge-held wire takes to the pressure, 12 mW at high vacuum and 0.6 mW more a pascal */
T('17·meas5.wire','17·meas5','milliwatts','kilopascals','the hot-wire technique',
  (q,c)=>qf(q.v)>12.05&&qf(q.v)<=192&&OK_r17meas5(qm(sub_r17meas5(q.v,Q(12)),Q(1,600)),'kilopascals')?{}:null,
  ()=>'that is the power a hot wire takes when a balance bridge holds it at a steady temperature; it takes 12 mW in high vacuum and 0.6 mW more for each pascal in its straight part: find the pressure, in kilopascals',
  (p,x)=>qm(sub_r17meas5(x,Q(12)),Q(1,600)),
  (p,x)=>V_r17meas5(qm(sub_r17meas5(x,Q(12)),Q(1,600)),'kilopascals',[[qm(x,Q(1,600)),'the high-vacuum power is not taken off'],[qm(sub_r17meas5(x,Q(12)),Q(3,5000)),'the power above the zero is multiplied by 0.6, not divided'],[qm(qa(x,Q(12)),Q(1,600)),'the high-vacuum power is added, not taken off'],[qm(sub_r17meas5(x,Q(12)),Q(1,6000)),'the 0.6 is read as 6']]));
/* charged-current: a pressure to the collector's current, sensitivity times electron current times pressure */
T('17·meas5.ion','17·meas5','kilopascals','amps','the charged-current technique',
  (q,c)=>{ const e=pk([4,10,1,2].filter(e=>qf(q.v)<=Math.pow(10,-4)&&OK_r17meas5(qm(q.v,Q(3*e,40)),'amps'))); return e?{e}:null; },
  p=>'that is the nitrogen pressure in a chamber read by a hot-filament gauge; its electron current is '+p.e+' mA and its sensitivity 0.075 for each pascal, so the collector’s current is the sensitivity times the electron current times the pressure: find the collector’s current, in amps',
  (p,x)=>qm(x,Q(3*p.e,40)),
  (p,x)=>V_r17meas5(qm(x,Q(3*p.e,40)),'amps',[[qm(x,Q(75)),'the electron current is left out'],[qm(x,Q(p.e)),'the sensitivity is left out'],[qm(x,Q(3*p.e,40000)),'the pressure is used in kilopascals, not pascals'],[qm(x,Q(3*p.e*23,2000)),'the hydrogen share is put in though the gas is nitrogen']]));
/* leak: the rise each minute with the pump shut, to the floor the pump can reach, V × rise ÷ 60 s ÷ S */
T('17·meas5.floor','17·meas5','kilopascals','kilopascals','the leak technique',
  (q,c)=>{ const C=pk([[600,100],[300,50],[600,50],[1200,100],[300,20],[1000,100]].filter(([V,S])=>qf(q.v)<=0.01&&OK_r17meas5(qm(q.v,Q(V,60*S)),'kilopascals'))); return C?{V:C[0],S:C[1]}:null; },
  p=>'that is how much the pressure in a '+p.V+' L chamber climbs each minute, in a straight line, with the valve to its pump shut, so a leak; the leak flow is the volume times that rise over 60 seconds, and the pump, at '+p.S+' L a second, holds the chamber at the leak flow over its speed: find that floor, in kilopascals',
  (p,x)=>qm(x,Q(p.V,60*p.S)),
  (p,x)=>V_r17meas5(qm(x,Q(p.V,60*p.S)),'kilopascals',[[qm(x,Q(p.V,p.S)),'the minute is not turned into seconds'],[qm(x,Q(1,60)),'the volume and the pump speed are left out'],[qm(x,Q(60*p.S,p.V)),'the volume and the pump speed are swapped'],[qm(x,Q(p.V*60,p.S)),'the minute is multiplied in, not divided']]));
/* leak: litres of chamber to how long helium is held on each spot, three time scales V/S */
T('17·meas5.helium','17·meas5','litres','seconds','the leak technique',
  (q,c)=>{ const S=pk([5,10,2,20].filter(S=>qf(q.v)<=1000&&OK_r17meas5(qm(q.v,Q(3,S)),'seconds'))); return S?{S}:null; },
  p=>'that is the volume of a chamber searched for a leak with a jet of helium; its pump takes helium at '+p.S+' L a second, the meter builds up toward its level with the volume over the pump speed as time scale, and three time scales bring it to about 95%: find how long to hold the jet on each spot, in seconds',
  (p,x)=>qm(x,Q(3,p.S)),
  (p,x)=>V_r17meas5(qm(x,Q(3,p.S)),'seconds',[[qm(x,Q(1,p.S)),'one time scale is taken, about 63%'],[qm(x,Q(3*p.S)),'the volume is multiplied by the pump speed'],[qm(x,Q(1,3*p.S)),'the three time scales are divided, not multiplied'],[qm(x,Q(2,p.S)),'two time scales are taken as enough']]));
//@src
S('17·meas5.s_vac','17·meas5','kilopascals','a pumped chamber',()=>{ const C=pk([[Q(1,100000),'0.01'],[Q(1,10000),'0.1'],[Q(1,20000),'0.05'],[Q(1,1000000),'0.001'],[Q(1,250000),'0.004']]), w=pk(WHO); return {v:C[0],story:w+' pumps down a chamber for coating lenses at '+AT()+': the gauge reads '+C[1]+' pascals.'}; });
S('17·meas5.s_vol','17·meas5','litres','a vacuum chamber to search for a leak',()=>{ const n=pk([100,40,60,200,300]), w=pk(WHO); return {v:Q(n),story:w+' searches a vacuum chamber for a leak at '+AT()+': it holds '+n+' litres.'}; });
