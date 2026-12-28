/* 16·rail How Does a Rail Car Ride? (trains, rung 16). Techniques: two-stage, air-spring, damper, buffer, slack.
   Numbers only from the page: a secondary spring carries 88 kN and sinks 200 mm (0.44 kN a mm), a primary 52 kN and 52 mm (1.0 kN a mm),
   sags in a stack add; an air spring's stiffness is p A²/V (0.2 m², 0.1 m³; 460 and 650 kPa from a vacuum; 72 and 110 kN carried);
   a damper's energy is the area between push and pull, (2 − (−2)) × 0.05; two coaches of 40 t meeting at 1.5 m/s bring 2 × ½ m (v/2)²,
   shared by four buffers, each a straight-line spring taking ½ F × stroke within 105 mm; 25 mm of slack a coupling, the snatch growing as √k.
   Other stiffnesses, areas, volumes, strokes, masses and loads are made-up cases. All techniques linked. */
//@nl
const W_r16rail=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const RT_r16rail=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* slack: the car picked up after k couplings is snatched to a speed that grows as √k, so √k times the first car's */
nl('16·rail.snatch',{cite:'the slack technique',mk:()=>({}),
  say:(p,x,nm)=>'on a loose-coupled train the front takes up the slack in each coupling at a steady rate, so the car picked up after '+nm+' couplings is snatched to a speed that grows as the square root of that count; give how many times faster it is snatched than the car picked up after one coupling',
  f:x=>{ const n=wh(x); if(!n||n<4||n>400) return null; const r=RT_r16rail(n); return r?Q(r):null; },
  w:x=>{ const n=wh(x), r=RT_r16rail(n); return W_r16rail(Q(r),[['the snatch is taken to grow as the count itself',n],['the count is halved, as if the speed squared were halved',n%2===0?n/2:null],['the count is taken to grow as its square root and one more coupling is counted',r+1],['the square root is doubled, from the 2 in v² = 2a(ks)',2*r],['the first coupling is left out of the count',n-1],['the count is squared',n*n]]); },
  ln:(x,p,r)=>'snatch ∝ √k: √'+qs(x)+' = '+r});
/* slack: after k couplings the front has moved k times the 25 mm of play */
nl('16·rail.play',{cite:'the slack technique',mk:()=>({s:pick([25,25,20,30])}),
  say:(p,x,nm)=>'each knuckle coupler of a freight train has about '+p.s+' mm of free play; give how far the front has moved, in mm, when it has taken up the slack in '+nm+' couplings',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.s<=999?Q(n*p.s):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16rail(Q(n*p.s),[['the first coupling is left out',(n-1)*p.s],['the play is added once, not for each coupling',n+p.s],['the play is halved, as if it were shared by the two cars',Q(n*p.s,2)],['the play is counted on both cars of each coupling',2*n*p.s],['one coupling too many is counted',(n+1)*p.s]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.s+' mm = '+r});
sd('16·rail.couplings','16·rail','couplings taken up along a train',()=>pick([4,9,16,25,36,49,64,100,10,20,30]));
//@st
const T0_r16rail=T;
const F_r16rail=a=>a.p/a.q;
const SI_r16rail=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16rail=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r16rail(v);
const V_r16rail=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r16rail(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16rail=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const M_r16rail=(a,b)=>qa(a,qm(b,Q(-1)));
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r16rail(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* two-stage: kilonewtons a spring carries to millimetres it sinks, the load over the stiffness in kN a mm */
T('16·rail.sag','16·rail','kilonewtons','millimetres','the two-stage technique',
  q=>{ if(F_r16rail(q.v)<2||F_r16rail(q.v)>300) return null; const k=pk([Q(11,25),Q(1),Q(1,2),Q(2),Q(4,5),Q(1,4),Q(3,2)].filter(k=>{ const v=qd(q.v,k); return OK_r16rail(v)&&F_r16rail(v)>=2&&F_r16rail(v)<=600; })); return k?{k}:null; },
  p=>'that is the load one spring under a rail coach carries, and the spring sinks a millimetre for every '+D_r16rail(p.k)+' kilonewtons; a spring is read by how far it sinks, the load over the stiffness: find the sag in millimetres',
  (p,x)=>qd(x,p.k),
  (p,x)=>V_r16rail(qd(x,p.k),[[qm(x,p.k),'the load is multiplied by the stiffness'],[qd(p.k,x),'the stiffness is divided by the load'],[qm(qd(x,p.k),Q(1000)),'the load is put in newtons over a stiffness in kilonewtons'],[qd(x,qm(p.k,Q(2))),'the load is shared between the two stages, though each stage carries it all']]));
/* two-stage: the secondary sag plus the primary sag, stages in a stack add */
T('16·rail.stack','16·rail','millimetres','millimetres','the two-stage technique',
  (q,c)=>{ if(F_r16rail(q.v)<60||F_r16rail(q.v)>500||!nice(q.v)) return null; const s=pk([52,40,50,30,60].filter(s=>OK_r16rail(qa(q.v,Q(s))))); return s?{s}:null; },
  p=>'that is how far the soft secondary springs of a coach sink under its body, and the stiff primary springs below them sink '+p.s+' mm; the body sits on both stages, one above the other: find the body’s whole sag in millimetres',
  (p,x)=>qa(x,Q(p.s)),
  (p,x)=>V_r16rail(qa(x,Q(p.s)),[[x,'the primary stage is left out'],[M_r16rail(x,Q(p.s)),'the primary sag is taken off, not added'],[qd(qa(x,Q(p.s)),Q(2)),'the two sags are averaged, as if the stages stood side by side'],[qm(Q(p.s),Q(2)),'the primary sag is counted for both stages']]),{par:1});
/* air-spring: kilopascals in the bag, from a vacuum, to its stiffness p A²/V */
T('16·rail.air','16·rail','kilopascals','kilonewtons a metre','the air-spring technique',
  q=>{ if(F_r16rail(q.v)<150||F_r16rail(q.v)>1000) return null; const c=pk([[Q(1,5),Q(1,10)],[Q(1,5),Q(1,5)],[Q(1,4),Q(1,8)],[Q(1,5),Q(2,5)],[Q(3,10),Q(1,10)]].filter(([A,V])=>OK_r16rail(qd(qm(q.v,qm(A,A)),V)))); return c?{A:c[0],V:c[1]}:null; },
  p=>'that is the pressure, counted from a full vacuum, in a coach’s air spring of working area '+D_r16rail(p.A)+' m², whose bag and joined tank hold '+D_r16rail(p.V)+' m³ of air; its stiffness is the pressure times the area squared over the volume: find it in kilonewtons a metre',
  (p,x)=>qd(qm(x,qm(p.A,p.A)),p.V),
  (p,x)=>V_r16rail(qd(qm(x,qm(p.A,p.A)),p.V),[[qd(qm(x,p.A),p.V),'the area is used once, not squared'],[qm(x,qm(p.A,p.A)),'the volume is left out'],[qd(qm(M_r16rail(x,Q(100)),qm(p.A,p.A)),p.V),'the outside air is taken off, as for the push'],[qd(qm(x,p.V),qm(p.A,p.A)),'the volume and the area squared are swapped']]));
/* air-spring: kilonewtons a metre to the sag that sets the bounce, push over stiffness */
T('16·rail.airsag','16·rail','kilonewtons a metre','metres','the air-spring technique',
  (q,c)=>{ if(F_r16rail(q.v)<5||F_r16rail(q.v)>3000) return null; const P=pk([72,110,60,80,90,100,120,40,50,36,45,30,24,48,20,10,12,15,16,18].filter(P=>{ const v=qd(Q(P),q.v); return OK_r16rail(v)&&F_r16rail(v)>=0.02&&F_r16rail(v)<=3; })); return P?{P}:null; },
  p=>'that is the stiffness of a coach’s air spring that carries a push of '+p.P+' kilonewtons; the sag that sets the body’s bounce is the push over the stiffness: find it in metres',
  (p,x)=>qd(Q(p.P),x),
  (p,x)=>V_r16rail(qd(Q(p.P),x),[[qm(Q(p.P),x),'the push is multiplied by the stiffness'],[qd(x,Q(p.P)),'the stiffness is divided by the push'],[qd(Q(p.P),qm(x,Q(2))),'the push is shared between the bag and its tank'],[qd(Q(1000*p.P),x),'the sag is found in millimetres and written as metres']]));
/* damper: kilonewtons each way over a stroke to the energy taken each cycle, the area between push and pull */
T('16·rail.damp','16·rail','kilonewtons','kilojoules','the damper technique',
  q=>{ if(F_r16rail(q.v)<0.1||F_r16rail(q.v)>100) return null; const s=pk([50,40,100,80,60,25].filter(s=>OK_r16rail(qm(q.v,Q(2*s,1000))))); return s?{s}:null; },
  p=>'that is the force a test damper pushes back with as it is pushed in '+p.s+' mm at a steady speed, and it pulls with the same force as it is drawn back out at that speed; the energy it takes each cycle is the area between the two graphs of force against travel: find it in kilojoules',
  (p,x)=>qm(x,Q(2*p.s,1000)),
  (p,x)=>V_r16rail(qm(x,Q(2*p.s,1000)),[[qm(x,Q(p.s,1000)),'only the push going in is counted'],[qm(x,Q(2*p.s)),'the stroke is left in millimetres'],[qm(x,Q(p.s,2000)),'the area is taken as a triangle, as for a spring'],[qm(x,Q(4*p.s,1000)),'the two forces are each counted twice']]));
/* buffer: closing speed of two equal coaches to the energy in the zero-total frame, 2 × ½ m (v/2)² = m v²/4 */
T('16·rail.meet','16·rail','metres a second','kilojoules','the buffer technique',
  (q,c)=>{ if(F_r16rail(q.v)<0.1||F_r16rail(q.v)>5) return null; const m=pk([40,30,50,20,60].filter(m=>OK_r16rail(qm(Q(m,4),qm(q.v,q.v))))); return m?{m}:null; },
  p=>'that is the speed at which a coach of '+p.m+' tonnes rolls into a standing coach of the same mass; seen from the frame where their total motion is zero, each comes in at half that speed, and the energy the buffers must take is the sum of the two ½mv²: find it in kilojoules',
  (p,x)=>qm(Q(p.m,4),qm(x,x)),
  (p,x)=>V_r16rail(qm(Q(p.m,4),qm(x,x)),[[qm(Q(p.m,2),qm(x,x)),'the moving coach’s whole ½mv² is counted against the buffers'],[qm(Q(p.m,8),qm(x,x)),'only one coach’s share in the zero-total frame is counted'],[qm(Q(p.m,4),x),'the speed is not squared'],[qm(Q(p.m),qm(x,x)),'the halves are dropped']]));
/* buffer: kilojoules brought together, shared by four buffers, each taking ½ F × stroke */
T('16·rail.buffer','16·rail','kilojoules','kilonewtons','the buffer technique',
  q=>{ if(F_r16rail(q.v)<1||F_r16rail(q.v)>200) return null; const s=pk([100,125,120,150,80].filter(s=>{ const v=qd(q.v,Q(2*s,1000)); return OK_r16rail(v)&&F_r16rail(v)<=999; })); return s?{s}:null; },
  p=>'that is the energy two cars bring together in the frame where their total motion is zero, shared equally by the four buffers that meet; each buffer is a straight-line spring that takes its share within a stroke of '+p.s+' mm, the area under its graph being half its top force times the stroke: find the top force on each buffer in kilonewtons',
  (p,x)=>qd(x,Q(2*p.s,1000)),
  (p,x)=>V_r16rail(qd(x,Q(2*p.s,1000)),[[qd(x,Q(4*p.s,1000)),'the half is left off, the energy taken as top force times stroke'],[qd(x,Q(p.s,2000)),'the energy is not shared among the four buffers'],[qd(x,Q(2*p.s)),'the stroke is left in millimetres'],[qd(x,Q(p.s,1000)),'each buffer is given half the energy, as if only two met']]));
}
//@src
S('16·rail.s_spring','16·rail','kilonewtons','a coach spring’s load',()=>{ const n=pk([88,52,72,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' weighs what one spring under a rail coach carries at '+AT()+': '+n+' kilonewtons.'}; });
S('16·rail.s_roll','16·rail','metres a second','a coach rolling in a yard',()=>{ const n=pk([Q(3,2),Q(1),Q(2),Q(1,2)]), w=pk(WHO); return {v:n,story:w+' times a coach rolling into a standing one in a yard at '+AT()+': it meets it at '+(n.q===1?n.p:n.p/n.q)+' metre'+(qe(n,Q(1))?'':'s')+' a second.'}; });
