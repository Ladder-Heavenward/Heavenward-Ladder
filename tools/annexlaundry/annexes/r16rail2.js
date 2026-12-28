/* 16·rail2 How Does a Rail Carry a Wheel? (trains, rung 16). Techniques: rail-section, bed, contact, joint, grinding, gauge-change.
   Numbers only from the page: a 60 kg rail, bending sum 30 million mm⁴, foot 81 mm below the balance line; M = ¼ P L between sleepers
   600 mm apart (1200 with one hanging); bed stiffness 30 N a mm per mm, sag P/(2kL), sleeper's share k s × spacing; a patch's peak 3/2 of
   the average, its sides growing as the cube root of the load, its area as the load to the two thirds; rails 20 m long, steel growing
   12 millionths a degree; a free end sinks four times as far; 12 mm of allowance, 1 mm of wear and some grinding each 25 million tonnes;
   ripples 50 mm apart at 25 m/s give 500 a second; each wheel moves half the gauges' difference (1520 − 1435 = 85, 42.5).
   Other loads, spreading lengths, bed stiffnesses, patches, rail lengths, grinding depths and ripple spacings are made-up cases.
   All techniques linked. */
//@nl
const W_r16rail2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const CB_r16rail2=n=>{ const r=Math.round(Math.cbrt(n)); return r*r*r===n?r:null; };
/* contact: the peak pressure grows as the cube root of the load */
nl('16·rail2.press',{cite:'the contact technique',mk:()=>({}),
  say:(p,x,nm)=>'the load on a steel wheel is made '+nm+' times as large; the patch’s length and width each grow as the cube root of the load, so its pressure grows only as the cube root too: give how many times the pressure in the patch becomes',
  f:x=>{ const n=wh(x); if(!n||n<8||n>1000) return null; const r=CB_r16rail2(n); return r?Q(r):null; },
  w:x=>{ const n=wh(x), r=CB_r16rail2(n); return W_r16rail2(Q(r),[['the pressure is taken to grow as the load',n],['the area’s growth, the cube root squared, is given instead',r*r],['the square root of the load is taken, as if the patch grew one way only',Math.round(Math.sqrt(n))*Math.round(Math.sqrt(n))===n?Math.sqrt(n):null],['the pressure is taken to grow as half the load',Q(n,2)],['the load factor is shared over the patch’s three directions',Q(n,3)],['one more than the cube root is taken',r+1]]); },
  ln:(x,p,r)=>'pressure ∝ load^⅓: ∛'+qs(x)+' = '+r});
/* contact: the patch's area grows as the load to the power two thirds */
nl('16·rail2.patcharea',{cite:'the contact technique',mk:()=>({}),
  say:(p,x,nm)=>'the load on a steel wheel is made '+nm+' times as large; the patch’s length and width each grow as the cube root of the load: give how many times the patch’s area becomes',
  f:x=>{ const n=wh(x); if(!n||n<8||n>1000) return null; const r=CB_r16rail2(n); return r?Q(r*r):null; },
  w:x=>{ const n=wh(x), r=CB_r16rail2(n); return W_r16rail2(Q(r*r),[['the area is taken to grow as the load',n],['only one side’s growth is counted',r],['the sides are added, not multiplied',2*r],['the area is taken to shrink as the pressure rises',Q(1,r)],['the area is taken to grow as half the load',Q(n,2)]]); },
  ln:(x,p,r)=>'area ∝ load^⅔: (∛'+qs(x)+')² = '+r});
/* grinding: millions of tonnes a rail lasts, 25 × allowance over (wear + grinding) a 25 million tonnes */
nl('16·rail2.last',{cite:'the grinding technique',mk:()=>({g:pick([Q(1,4),Q(1,2),Q(1,5),Q(1)])}),
  say:(p,x,nm)=>'a rail head has '+nm+' mm of metal it may lose; each 25 million tonnes of traffic wears off 1 mm and grinding takes off '+qs(p.g)+' mm more; give how many million tonnes it lasts',
  f:(x,p)=>{ const n=wh(x); return n&&n>=3&&n<=30?qd(Q(25*n),qa(Q(1),p.g)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16rail2(qd(Q(25*n),qa(Q(1),p.g)),[['the grinding is left out of the count',25*n],['the grinding is taken off the wear, not added',qe(p.g,Q(1))?null:qd(Q(25*n),qsub(Q(1),p.g))],['the 25 million tonnes for each millimetre is left out',qd(Q(n),qa(Q(1),p.g))],['only the grinding is counted against the allowance',qd(Q(25*n),p.g)],['the grinding is counted twice',qd(Q(25*n),qa(Q(1),qm(p.g,Q(2))))]]); },
  ln:(x,p,r)=>'25 × '+qs(x)+' ÷ (1 + '+qs(p.g)+') = '+r});
/* gauge-change: each wheel moves by half the difference of the gauges */
nl('16·rail2.half',{cite:'the gauge-change technique',mk:()=>({}),
  say:(p,x,nm)=>'two railways’ gauges differ by '+nm+' mm, and a wagon crossing between them keeps its middle over the middle of the track; give how far each wheel must slide along its axle, in mm',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=499?Q(n,2):null; },
  w:x=>{ const n=wh(x); return W_r16rail2(Q(n,2),[['the whole difference is put on each wheel',n],['the difference is shared by four wheels of a bogie',Q(n,4)],['each wheel is moved twice the difference',2*n]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
sd('16·rail2.counts','16·rail2','load factors, gauge gaps and allowances in mm',()=>pick([pick([8,27,64,125,216]),pick([8,27,64,1000]),pick([85,40,60,233,241]),pick([6,8,10,12,15,20])]));
//@st
const T0_r16rail2=T;
const F_r16rail2=a=>a.p/a.q;
const SI_r16rail2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16rail2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r16rail2(v);
const V_r16rail2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r16rail2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r16rail2(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* rail-section: kilonewtons midway between two sleepers to megapascals at the foot, (¼ P L) × 81 ÷ 30 million */
T('16·rail2.foot','16·rail2','kilonewtons','megapascals','the rail-section technique',
  q=>{ if(F_r16rail2(q.v)<10||F_r16rail2(q.v)>300) return null; const L=pk([600,1200,500,750].filter(L=>{ const v=qm(q.v,Q(27*L,40000)); return OK_r16rail2(v)&&F_r16rail2(v)<=400; })); return L?{L}:null; },
  p=>'that is a wheel’s load standing midway between two sleepers '+p.L.toLocaleString('en-US')+' mm apart on a 60 kg rail, whose bending sum is 30 million mm⁴ and whose foot is 81 mm below its balance line; as a beam on those two sleepers its bending is a quarter of the load times the span, and the stress at the foot is the bending times 81 over the bending sum: find that stress in megapascals',
  (p,x)=>qm(x,Q(27*p.L,40000)),
  (p,x)=>V_r16rail2(qm(x,Q(27*p.L,40000)),[[qm(x,Q(27*p.L,10000)),'the quarter is left off the bending'],[qm(x,Q(27*p.L,20000)),'half the load times the span is taken'],[qm(x,Q(172*p.L,120000)),'the rail’s whole height, 172 mm, is used for the distance'],[qm(x,Q(27*p.L,40)),'the load is left in kilonewtons against millimetres']]));
/* bed: kilonewtons of wheel to millimetres of deepest sag, P over 2kL */
T('16·rail2.sink','16·rail2','kilonewtons','millimetres','the bed technique',
  q=>{ if(F_r16rail2(q.v)<10||F_r16rail2(q.v)>300) return null; const c=pk([[30,1000],[25,800],[40,1000],[20,1000],[50,800],[30,960]].filter(([k,L])=>{ const v=qd(Q(1000),Q(2*k*L)); const s=qm(q.v,v); return OK_r16rail2(s)&&F_r16rail2(s)<=12; })); return c?{k:c[0],L:c[1]}:null; },
  p=>'that is a wheel’s load on a rail laid on a springy bed that pushes back '+p.k+' newtons for each millimetre of rail length and each millimetre of sag, rail and bed together spreading the wheel over a length of '+p.L+' mm; the deepest sag is the load over twice the bed stiffness times that length: find it in millimetres',
  (p,x)=>qm(x,Q(1000,2*p.k*p.L)),
  (p,x)=>V_r16rail2(qm(x,Q(1000,2*p.k*p.L)),[[qm(x,Q(1000,p.k*p.L)),'the 2 below the line is left out'],[qm(x,Q(1000,4*p.k*p.L)),'the load is shared four ways, as if a quarter of P L'],[qm(x,Q(4000,2*p.k*p.L)),'a free end’s four times the sag is used under a whole rail'],[qm(x,Q(1,2*p.k*p.L)),'the load is left in kilonewtons']]));
/* bed: millimetres of sag to kilonewtons on the sleeper under the wheel, k s × spacing */
T('16·rail2.seat','16·rail2','millimetres','kilonewtons','the bed technique',
  q=>{ if(F_r16rail2(q.v)<0.2||F_r16rail2(q.v)>10) return null; const c=pk([[30,600],[20,600],[40,600],[25,600],[30,650],[30,700]].filter(([k,a])=>OK_r16rail2(qm(q.v,Q(k*a,1000))))); return c?{k:c[0],a:c[1]}:null; },
  p=>'that is the deepest sag of a rail under a wheel, on a bed that pushes back '+p.k+' newtons for each millimetre of rail length and each millimetre of sag, with sleepers '+p.a+' mm apart; the sleeper under the wheel takes the bed’s push over one spacing: find it in kilonewtons',
  (p,x)=>qm(x,Q(p.k*p.a,1000)),
  (p,x)=>V_r16rail2(qm(x,Q(p.k*p.a,1000)),[[qm(x,Q(p.k,1000)),'the spacing is left out'],[qm(x,Q(p.k*p.a,2000)),'the push is shared with the next sleeper'],[qm(x,Q(2*p.k*p.a,1000)),'both rails are put on one sleeper end'],[qm(x,Q(p.k*p.a)),'the newtons are written as kilonewtons']]));
/* joint: degrees of warming to millimetres of gap, 12 millionths of the length a degree */
T('16·rail2.gap','16·rail2','degrees','millimetres','the joint technique',
  q=>{ if(F_r16rail2(q.v)<5||F_r16rail2(q.v)>70) return null; const L=pk([20,25,18,30].filter(L=>OK_r16rail2(qm(q.v,Q(12*L,1000))))); return L?{L}:null; },
  p=>'that is the warming from the cold day a jointed rail is laid to the hottest day it will see; steel grows by 12 millionths of its length for each degree, and each rail is '+p.L+' m long: find the gap to leave at each joint, in millimetres',
  (p,x)=>qm(x,Q(12*p.L,1000)),
  (p,x)=>V_r16rail2(qm(x,Q(12*p.L,1000)),[[qm(x,Q(12*p.L,1000000)),'the length is left in metres'],[qm(x,Q(6*p.L,1000)),'the gap is shared by the two rail ends it meets'],[qm(x,Q(24*p.L,1000)),'both rails’ growth is put into one gap'],[qm(x,Q(12*p.L,100)),'steel is taken to grow 12 hundred-thousandths a degree']]));
/* joint: millimetres of sag mid-rail to the sag at a free rail end, four times */
T('16·rail2.free','16·rail2','millimetres','millimetres','the joint technique',
  (q,c)=>{ if(F_r16rail2(q.v)<0.5||F_r16rail2(q.v)>6||!OK_r16rail2(qm(q.v,Q(4)))) return null; return {}; },
  ()=>'that is how far a continuous rail sinks under a wheel; at a bolted joint without its fishplates the wheel stands on a free rail end, which sinks four times as far: find the sag at the free end in millimetres',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>V_r16rail2(qm(x,Q(4)),[[qm(x,Q(2)),'the free end is taken to sink twice as far'],[qa(x,Q(4)),'4 mm is added instead of four times'],[qd(x,Q(4)),'the free end is taken as four times stiffer'],[qm(x,Q(16)),'the four is squared']]));
/* contact: kilonewtons of wheel to megapascals of peak pressure, 3/2 of load over area */
T('16·rail2.peak','16·rail2','kilonewtons','megapascals','the contact technique',
  q=>{ if(F_r16rail2(q.v)<10||F_r16rail2(q.v)>200) return null; const A=pk([100,120,125,150,80,200].filter(A=>OK_r16rail2(qm(q.v,Q(1500,A))))); return A?{A}:null; },
  p=>'that is a wheel’s load pressed onto a rail head through an oval contact patch of '+p.A+' mm²; the average pressure is the load over the patch’s area and the peak, at its middle, is half as much again: find the peak in megapascals',
  (p,x)=>qm(x,Q(1500,p.A)),
  (p,x)=>V_r16rail2(qm(x,Q(1500,p.A)),[[qm(x,Q(1000,p.A)),'the average is given, not the peak'],[qm(x,Q(2000,p.A)),'the peak is taken as twice the average'],[qm(x,Q(3,2*p.A)),'the load is left in kilonewtons'],[qm(x,Q(500,p.A)),'half the average is taken off, not added']]));
/* grinding: metres a second over a corrugated head to the pitch of the roar, speed over ripple spacing */
T('16·rail2.roar','16·rail2','metres a second','hertz','the grinding technique',
  q=>{ if(F_r16rail2(q.v)<5||F_r16rail2(q.v)>90) return null; const l=pk([50,40,60,80,30].filter(l=>OK_r16rail2(qm(q.v,Q(1000,l))))); return l?{l}:null; },
  p=>'that is the speed of a train over a rail head worn into short ripples '+p.l+' mm apart; each ripple passes under a wheel once, so the roar’s pitch is the speed over the ripple spacing: find it in hertz',
  (p,x)=>qm(x,Q(1000,p.l)),
  (p,x)=>V_r16rail2(qm(x,Q(1000,p.l)),[[qm(x,Q(1,p.l)),'the spacing is left in millimetres'],[qm(x,Q(p.l,1000)),'the speed is multiplied by the spacing'],[qm(x,Q(500,p.l)),'each ripple is taken to pass two wheels as one beat']]));
}
//@src
S('16·rail2.s_wheel','16·rail2','kilonewtons','a wheel’s load on the rail',()=>{ const n=pk([100,80,120,60,90,75]), w=pk(WHO); return {v:Q(n),story:w+' reads a wheel’s load on the rail from a weighbridge at '+AT()+': '+n+' kilonewtons.'}; });
S('16·rail2.s_warm','16·rail2','degrees','a jointed line’s summer',()=>{ const n=pk([40,30,50,25,45]), w=pk(WHO); return {v:Q(n),story:w+' looks up how much a jointed line warms from its coldest to its hottest days at '+AT()+': '+n+' degrees.'}; });
