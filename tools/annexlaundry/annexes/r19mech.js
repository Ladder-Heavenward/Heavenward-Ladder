/* 19·mech What Limits an Engine’s Work per Turn? (engines, rung 19). Techniques: work-as-area, fast-squeeze, cycle-area,
   squeeze-ratio, heat-pump, working-pressure. Numbers only from the page: W = P(V₂ − V₁) at a fixed pressure (a kilopascal times a
   litre is a joule); air squeezed r times ends r^0.4 times hotter, γ = 1.4, intake 300 K; work per turn the area inside the loop, out
   less back; η = 1 − r^(−0.4), the temperatures cancel, a real car about half as well; 2,500 J a cycle from 2.0 L is 1.25 MPa; power
   is pressure times swept volume times cycles a second, 2 turns a cycle in four strokes. The squeeze of 32 times, where r^0.4 is
   exactly 4, is a case chosen so the answer stays exact; other volumes, speeds and works are cases.
   No link: the heat-pump technique gives only a range, two to four times the work, with no rule to carry. */
//@nl
const W3_r19mech=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* squeeze-ratio: the fast squeeze heats the air t = r^0.4 times; the four strokes turn 1 − 1/t of the heat into work */
nl('19·mech.cap',{cite:'the squeeze-ratio technique',mk:()=>({}),
  say:(p,x,nm)=>'in a four-stroke loop the fast squeeze leaves the air '+nm+' times hotter than it came in, r to the 0.4; give the share of the fuel’s heat the strokes turn into work at best',
  f:x=>qpos(x)&&qlt(Q(1),x)&&x.q<=6&&x.p<=60?qsub(Q(1),qi(x)):null,
  w:x=>W3_r19mech(qsub(Q(1),qi(x)),[['the share let out at the bottom is given',qi(x)],['a real car’s half is given, not the cap',qd(qsub(Q(1),qi(x)),Q(2))],['the rise in temperature over the start is taken as the share',qsub(x,Q(1))],['the squeeze is taken to square the heating',qsub(Q(1),qi(qm(x,x)))]]),
  ln:(x,p,r)=>'η = 1 − 1/'+qs(x)+' = '+r});
sd('19·mech.ratios','19·mech','how many times hotter a fast squeeze leaves the air',()=>pick([Q(2),Q(3),Q(4),Q(3,2),Q(5,2),Q(5,4)]));
//@st
const OK_r19mech=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.p/v.q<=99999; };
const V_r19mech=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r19mech(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r19mech=(a,b)=>qa(a,qn(b));
/* work-as-area: a fixed pressure in kilopascals times the litres swept is the work in joules */
T('19·mech.area','19·mech','kilopascals','joules','the work-as-area technique',
  (q,c)=>{ const V=pk([Q(1,2),Q(1),Q(2),Q(3),Q(4),Q(5),Q(3,2)].filter(V=>OK_r19mech(qm(q.v,V),'joules')&&qf(qm(q.v,V))<=99999)); return V?{V}:null; },
  p=>'that is the pressure of a gas that pushes a piston out at that fixed pressure while its volume grows by '+qs(p.V)+' '+(qe(p.V,Q(1))?'litre':'litres')+'; the work is the area under the pressure against the volume, and a kilopascal times a litre is a joule: find the work in joules',
  (p,x)=>qm(x,p.V),
  (p,x)=>V_r19mech(qm(x,p.V),'joules',[[qm(x,qm(p.V,Q(1000))),'the litres are taken as cubic metres'],[qd(qm(x,p.V),Q(1000)),'the kilopascals are taken as pascals'],[qd(x,p.V),'the pressure is divided by the volume'],[qa(x,p.V),'the pressure and the volume are added']]));
/* fast-squeeze: air squeezed 32 times without losing heat ends 32^0.4 = 4 times hotter */
T('19·mech.hot','19·mech','kelvin','kelvin','the fast-squeeze technique',
  q=>OK_r19mech(qm(q.v,Q(4)),'kelvin')&&qf(q.v)>=50&&qf(q.v)<=500?{}:null,
  ()=>'that is the temperature of air a piston squeezes 32 times so fast that no heat leaves, and 32 to the power 0.4 is exactly 4: find the temperature it ends at, in kelvin',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>V_r19mech(qm(x,Q(4)),'kelvin',[[qm(x,Q(32)),'the temperature is taken to rise as the squeeze, as at a fixed pressure'],[qm(x,Q(128)),'the pressure’s rise, 32 to the 1.4, is used'],[qm(x,Q(64,5)),'the 0.4 is used as a times, not a power'],[qa(x,Q(4)),'the 4 is added']]));
/* cycle-area: the work out along the high curve less the work back along the low one is the area inside the loop */
T('19·mech.inside','19·mech','joules','joules','the cycle-area technique',
  (q,c)=>{ const w=pk([50,100,200,300,500,1000,1500].filter(w=>qf(q.v)>w&&OK_r19mech(sub_r19mech(q.v,Q(w)),'joules')&&qf(q.v)<=99999)); return w?{w}:null; },
  p=>'that is the work a gas does going out along the high curve of its loop, and pushing it back along the low curve takes '+p.w.toLocaleString('en-US')+' joules: find the work per turn, the area inside the loop, in joules',
  (p,x)=>sub_r19mech(x,Q(p.w)),
  (p,x)=>V_r19mech(sub_r19mech(x,Q(p.w)),'joules',[[qa(x,Q(p.w)),'the work back is added, not taken off'],[Q(p.w),'the work back alone is given'],[x,'the way back is left out'],[qd(sub_r19mech(x,Q(p.w)),Q(2)),'the loop is taken as a triangle and halved']]),{par:1});
/* working-pressure: the work of a cycle over the volume swept; a joule over a litre is a kilopascal */
T('19·mech.mean','19·mech','joules','kilopascals','the working-pressure technique',
  (q,c)=>{ const V=pk([Q(1,2),Q(1),Q(2),Q(3,2),Q(4),Q(5)].filter(V=>OK_r19mech(qd(q.v,V),'kilopascals')&&qf(qd(q.v,V))<=5000&&qf(qd(q.v,V))>=50)); return V?{V}:null; },
  p=>'that is the work of one cycle of an engine whose pistons sweep '+qs(p.V)+' '+(qe(p.V,Q(1))?'litre':'litres')+'; the average working pressure is the work over the volume swept, and a joule over a litre is a kilopascal: find it in kilopascals',
  (p,x)=>qd(x,p.V),
  (p,x)=>V_r19mech(qd(x,p.V),'kilopascals',[[qm(x,p.V),'the work is multiplied by the volume'],[qd(x,qm(p.V,Q(2))),'the 2 turns of a cycle are divided in'],[qd(x,qm(p.V,Q(1000))),'the litres are turned into cubic metres but the pressure is read in kilopascals'],[x,'the work is read as the pressure']]));
/* working-pressure: power is that pressure times the swept volume times the cycles each second, 2 turns a cycle */
T('19·mech.power','19·mech','kilopascals','watts','the working-pressure technique',
  (q,c)=>{ const C=pk([[Q(1),20],[Q(1),40],[Q(2),20],[Q(2),50],[Q(1,2),40],[Q(3,2),20],[Q(2),30]].filter(([V,n])=>{ const r=qm(qm(q.v,V),Q(n,2)); return OK_r19mech(r,'watts')&&qf(r)<=900000&&qf(q.v)<=5000; })); return C?{V:C[0],n:C[1]}:null; },
  p=>'that is the average working pressure of a four-stroke engine whose pistons sweep '+qs(p.V)+' '+(qe(p.V,Q(1))?'litre':'litres')+', its crank turning '+p.n+' times a second and each cycle taking 2 turns; a kilopascal times a litre is a joule: find its power in watts',
  (p,x)=>qm(qm(x,p.V),Q(p.n,2)),
  (p,x)=>V_r19mech(qm(qm(x,p.V),Q(p.n,2)),'watts',[[qm(qm(x,p.V),Q(p.n)),'every turn is taken as a cycle'],[qm(x,p.V),'one cycle’s work is given as the power'],[qm(qm(x,p.V),Q(2*p.n)),'the 2 turns a cycle are multiplied in, not divided'],[qm(x,Q(p.n,2)),'the swept volume is left out']]));
//@src
S('19·mech.s_air','19·mech','kelvin','air drawn into an engine',()=>{ const n=pk([250,280,290,300,310,320]), w=pk(WHO); return {v:Q(n),story:w+' reads the air drawn into a test engine at '+AT()+': '+n+' kelvin.'}; });
S('19·mech.s_bed','19·mech','joules','work per cycle on a test bed',()=>{ const n=pk([120,500,1000,1200,2000,2500]), w=pk(WHO); return {v:Q(n),story:w+' traces an engine’s loop on a test bed at '+AT()+': its area gives '+n.toLocaleString('en-US')+' joules a cycle.'}; });
S('19·mech.s_gauge','19·mech','kilopascals','a pressure in a cylinder',()=>{ const n=pk([200,400,800,1000,1200,1250]), w=pk(WHO); return {v:Q(n),story:w+' reads a pressure in an engine’s cylinder at '+AT()+': '+n.toLocaleString('en-US')+' kilopascals.'}; });
