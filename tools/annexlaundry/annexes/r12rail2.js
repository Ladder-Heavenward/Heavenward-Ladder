/* 12·rail2 How Does a Steam Locomotive Push? (railways, rung 12). Techniques: boiler, steam-cylinder, quartering, slide-valve,
   expansion, valve-gear, rated-pull. Numbers only from the page: a tonne of coal boils about 7 tonnes of water; 25 t in the tender,
   10.5 t an hour; steam at 1.5 million N a square metre (1,500 kPa) on a piston of about 0.196 m² (piston areas of 0.15 to 0.3 m² are
   made-up cases, the disc's own area needing π); each cylinder pushes on both strokes, two cylinders four pushes a turn; four valve
   events a stroke; a cut off lets in that share of the steam; four fillings a turn of 0.196 × 0.7 m³ at full stroke; rated pull
   0.85 × p × d² × s ÷ D (cylinder, stroke and wheel sizes other than 0.5, 0.7 and 1.8 m are made-up cases, chosen to come out exact);
   grip share 0.25 on dry rail, g 9.8.
   Every technique linked. */
//@nl
const W3_r12rail2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* quartering: cylinders pushing on both strokes give two pushes each in every turn of the wheel */
nl('12·rail2.pushes',{cite:'the quartering technique',mk:()=>({}),
  say:(p,x,nm)=>'a steam engine has '+nm+' cylinders, each pushing on both strokes, their cranks set at even gaps round the turn; give how many pushes the engine makes in each turn of its wheels',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=8?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W3_r12rail2(Q(2*n),[['each cylinder is taken to push on one stroke only',Q(n)],['each cylinder is given four pushes, the two sides counted again',Q(4*n)],['the cylinders’ pushes are added to the two strokes, not multiplied',Q(n+2)]]); },
  ln:(x,p,r)=>qs(x)+' cylinders × 2 strokes = '+r});
/* slide-valve: admission, cut off, release and cushion, four events in every stroke */
nl('12·rail2.events',{cite:'the slide-valve technique',mk:()=>({}),
  say:(p,x,nm)=>'a slide valve times the steam into one cylinder for '+nm+' strokes; give how many valve events it makes, admission, cut off, release and cushion in each stroke',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=240?Q(4*n):null; },
  w:x=>{ const n=wh(x); return W3_r12rail2(Q(4*n),[['only steam in and steam out are counted',Q(2*n)],['the events are counted for each turn, not each stroke',Q(2*n)],['the two ends of the cylinder are counted again',Q(8*n)],['one event is counted for each stroke',Q(n)]]); },
  ln:(x,p,r)=>qs(x)+' strokes × 4 events = '+r});
/* expansion: steam shut off at a cut off c takes that share of a full stroke's steam */
nl('12·rail2.cutoff',{cite:'the expansion technique',mk:()=>({c:pick([Q(1,4),Q(3,4),Q(1,5),Q(1,6)])}),
  say:(p,x,nm)=>'a full stroke of a steam engine takes '+nm+' kg of steam; at a cut off of '+qs(p.c)+' the steam is shut off at that share of the stroke and left to expand; give the steam one such stroke takes, in kg',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qm(x,p.c); return v.p<=999&&v.q<=12?v:null; },
  w:(x,p)=>W3_r12rail2(qm(x,p.c),[['the steam is taken to fill the whole stroke anyway',x],['the share after cut off is taken',qm(x,qa(Q(1),qn(p.c)))],['the cut off is divided, not multiplied',qd(x,p.c)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.c)+' = '+r});
sd('12·rail2.counts','12·rail2','cylinders, strokes and kilograms of steam',()=>pick([pick([1,2,3,4]),pick([2,4,10,20,60,100]),pick([1,2,3,4,6,12])]));
//@st
const OK_r12rail2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12rail2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12rail2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DS_r12rail2=v=>{ for(let k=0;k<=4;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* boiler: coal burned to the water it boils, about 7 tonnes a tonne */
T('12·rail2.boil','12·rail2','tonnes','tonnes','the boiler technique',
  q=>qf(q.v)<=5000&&OK_r12rail2(qm(q.v,Q(7)),'tonnes')?{}:null,
  ()=>'that is the coal a locomotive burns in its firebox, the hot gases running through tubes laid in the water of its barrel; each tonne of coal boils about 7 tonnes of water: find the water boiled, in tonnes',
  (p,x)=>qm(x,Q(7)),
  (p,x)=>V_r12rail2(qm(x,Q(7)),'tonnes',[[qd(x,Q(7)),'the coal is divided by 7'],[x,'a tonne of coal is taken to boil a tonne of water'],[qa(x,Q(7)),'the 7 is added']]));
/* boiler: the water in the tender to the hours between water stops, ÷ the water boiled an hour */
T('12·rail2.stop','12·rail2','tonnes','hours','the boiler technique',
  q=>{ const r=pk([[Q(21,2),'1.5'],[Q(7),'1'],[Q(14),'2'],[Q(21,4),'0.75']].filter(([r])=>{ const v=qd(q.v,r); return qf(q.v)<=500&&v.q<=12&&v.p<=60000; })); return r?{r:r[0],c:r[1]}:null; },
  p=>'that is the water carried in a locomotive’s tender; it burns '+p.c+' t of coal an hour, each tonne boiling about 7 t of water: find the hours between water stops',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r12rail2(qd(x,p.r),'hours',[[qm(x,p.r),'the water is multiplied by the rate'],[qd(x,qd(p.r,Q(7))),'the coal burned an hour is used, not the water boiled'],[qd(p.r,x),'the rate is divided by the water carried']]));
/* steam-cylinder: the steam's pressure to the push on a piston, × its area */
T('12·rail2.piston','12·rail2','kilopascals','kilonewtons','the steam-cylinder technique',
  q=>{ const A=pk([Q(1,5),Q(1,4),Q(3,20),Q(3,10)].filter(A=>qf(q.v)<=5000&&OK_r12rail2(qm(q.v,A),'kilonewtons'))); return A?{A}:null; },
  p=>'that is the pressure of the steam let into a cylinder whose piston has an area of '+DS_r12rail2(p.A)+' m² (a made-up case); the push is the pressure times the area, on each stroke: find the push on the piston, in kilonewtons',
  (p,x)=>qm(x,p.A),
  (p,x)=>V_r12rail2(qm(x,p.A),'kilonewtons',[[qm(x,qm(p.A,Q(2))),'the two strokes are added into one push'],[qd(x,p.A),'the pressure is divided by the area'],[qm(x,qd(p.A,Q(1000))),'the kilopascals are taken as pascals']]));
/* rated-pull: the boiler pressure to the rated pull, 0.85 × p × d² × s ÷ D */
T('12·rail2.pull','12·rail2','kilopascals','kilonewtons','the rated-pull technique',
  q=>{ const c=pk([[Q(1,2),Q(3,5),Q(3,2)],[Q(1,2),Q(4,5),Q(2)],[Q(2,5),Q(3,5),Q(6,5)],[Q(1,2),Q(7,10),Q(7,4)]].filter(([d,s,D])=>qf(q.v)<=4000&&OK_r12rail2(qm(q.v,qd(qm(Q(17,20),qm(qm(d,d),s)),D)),'kilonewtons'))); return c?{d:c[0],s:c[1],D:c[2]}:null; },
  p=>'that is the boiler pressure of a two-cylinder engine with cylinders '+DS_r12rail2(p.d)+' m across, a stroke of '+DS_r12rail2(p.s)+' m and driving wheels '+DS_r12rail2(p.D)+' m across (a made-up engine); setting the work of one turn equal to the pull times the rim’s length, and taking 0.85 of the pressure: find its rated pull, in kilonewtons',
  (p,x)=>qm(x,qd(qm(Q(17,20),qm(qm(p.d,p.d),p.s)),p.D)),
  (p,x)=>V_r12rail2(qm(x,qd(qm(Q(17,20),qm(qm(p.d,p.d),p.s)),p.D)),'kilonewtons',[[qm(x,qd(qm(qm(p.d,p.d),p.s),p.D)),'the full boiler pressure is taken to reach the piston'],[qm(x,qd(qm(Q(17,20),qm(qm(p.d,p.d),p.D)),p.s)),'the stroke and the wheel’s width are swapped'],[qm(x,qd(qm(Q(17,20),qm(p.d,p.s)),p.D)),'the cylinder’s width is not squared']]));
/* rated-pull: the mass on the driving wheels to the most pull before they spin, × 9.8 × grip share */
T('12·rail2.grip','12·rail2','tonnes','kilonewtons','the rated-pull technique',
  q=>{ const g=pk([[Q(1,4),'0.25, dry rail'],[Q(1,5),'0.2'],[Q(3,10),'0.3, sanded rail']].filter(([g])=>qf(q.v)<=500&&OK_r12rail2(qm(q.v,qm(Q(49,5),g)),'kilonewtons'))); return g?{g:g[0],s:g[1]}:null; },
  p=>'that is the mass a locomotive carries on its coupled driving wheels, with a grip share of '+p.s+', and g is 9.8: find the most pull the wheels give before they spin, in kilonewtons',
  (p,x)=>qm(x,qm(Q(49,5),p.g)),
  (p,x)=>V_r12rail2(qm(x,qm(Q(49,5),p.g)),'kilonewtons',[[qm(x,Q(49,5)),'the grip share is left out'],[qm(x,p.g),'g is left out, tonnes taken as kilonewtons'],[qd(qm(x,Q(49,5)),p.g),'the weight is divided by the grip share']]));
/* valve-gear: the wheels' turns a second to the steam let in, 4 fillings a turn × a full filling × the cut off */
T('12·rail2.steam','12·rail2','turns a second','cubic metres a second','the valve-gear technique',
  q=>{ const c=pk([[Q(3,20),Q(1,4)],[Q(3,20),Q(3,4)],[Q(1,10),Q(1,4)],[Q(1,5),Q(1,4)],[Q(3,20),Q(1,6)],[Q(1,5),Q(3,4)],[Q(1,10),Q(3,4)]].filter(([V,k])=>{ const v=qm(q.v,qm(Q(4),qm(V,k))); return qf(q.v)<=10&&v.q<=12&&v.p<=60000; })); return c?{V:c[0],k:c[1]}:null; },
  p=>'that is how fast a two-cylinder engine’s driving wheels turn; each turn wants four fillings of a cylinder, a full filling being '+DS_r12rail2(p.V)+' m³ (a made-up case), and the reverser holds the cut off at '+qs(p.k)+': find the steam let in, in cubic metres a second',
  (p,x)=>qm(x,qm(Q(4),qm(p.V,p.k))),
  (p,x)=>V_r12rail2(qm(x,qm(Q(4),qm(p.V,p.k))),'cubic metres a second',[[qm(x,qm(Q(4),p.V)),'the cut off is left out: full gear at speed'],[qm(x,qm(p.V,p.k)),'one filling a turn is counted, not four'],[qm(x,qm(Q(2),qm(p.V,p.k))),'one filling for each cylinder is counted, not one for each stroke']]));
//@src
S('12·rail2.s_coal','12·rail2','tonnes','coal for a run',()=>{ const n=pk([1,2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' loads coal onto a tank engine for a run at '+AT()+': '+n+' tonne'+(n===1?'':'s')+'.'}; });
S('12·rail2.s_wheels','12·rail2','turns a second','driving wheels at speed',()=>{ const n=pk([2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' counts the driving wheels of an engine running fast at '+AT()+': they turn '+n+' times a second.'}; });
