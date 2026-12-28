/* 20·cvl2 How Big Must a Channel Be, and What Will It Wash Away? (civil engineering, rung 20). Techniques: steady-channel, best-section,
   backwater, sliding-frame, choke-point, stay-put, fast-water, wash-out, vanished-flood. Numbers only from the page: R = A/P, a
   rectangle's wetted edge b + 2y; v = (1/n) R^(2/3) S^(1/2), n about 0.013 for smooth concrete, 0.025 for clean earth, 0.03 for a
   river, 0.04 for a rough gorge; Q = vA; a rectangle is best at b = 2y, so A = 2y²; each backwater step's length is its change of
   energy over the bed slope less the mean friction slope (bed 1 in 1000); the weir rule q ≈ 1.70 H^(3/2) per metre of gap.
   Other widths, slopes and lengths are cases: R picked as a cube and S as a square so the powers come out exact.
   No link: stay-put and fast-water carry g = 9.81 and the measured 0.047, 0.86 and 1.20, never a short exact answer; the sliding-frame
   surge needs √(1 + 8F²) with F found by trial; choke-point takes the higher of two levels each worked with g; the vanished-flood rule
   75 V^0.67 is not exact (its check by the steady-channel technique is the manning link). */
//@st
const OK_r20cvl2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r20cvl2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r20cvl2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r20cvl2=(a,b)=>qa(a,qn(b));
/* whole k-th root of a rational, or null */
const rt_r20cvl2=(a,k)=>{ if(!a||!(a.p>0)) return null; const r=n=>{ const m=Math.round(Math.pow(n,1/k)); return Math.pow(m,k)===n?m:null; }; const p=r(a.p), q=r(a.q); return p&&q?Q(p,q):null; };
/* steady-channel: a rectangle's depth to its wet depth R = by/(b + 2y) */
T('20·cvl2.wet','20·cvl2','metres','metres','the steady-channel technique',
  (q,c)=>{ const b=pk([1,2,3,4,6,2].filter(b=>qf(q.v)>=0.1&&qf(q.v)<=4&&OK_r20cvl2(qd(qm(Q(b),q.v),qa(Q(b),qm(q.v,Q(2)))),'metres'))); return b?{b}:null; },
  p=>'that is the depth of water in a lined channel with a flat floor '+p.b+' m wide and upright walls; the wet depth is the flow’s area over its wetted edge, the floor and both walls up to the water: find the wet depth in metres',
  (p,x)=>qd(qm(Q(p.b),x),qa(Q(p.b),qm(x,Q(2)))),
  (p,x)=>V_r20cvl2(qd(qm(Q(p.b),x),qa(Q(p.b),qm(x,Q(2)))),'metres',[[x,'the wet depth is taken as the depth, as only a wide shallow channel allows'],[qd(qm(Q(p.b),x),qa(Q(p.b),x)),'one wall is left out of the wetted edge'],[qd(qm(Q(p.b),x),qa(Q(2*p.b),qm(x,Q(2)))),'the water’s top is counted as wetted edge too'],[qd(x,Q(2)),'half the depth is taken, as for the best rectangle whatever its width']]));
/* steady-channel: a wet depth R (a cube) to the speed, R^(2/3) S^(1/2) / n */
T('20·cvl2.manning','20·cvl2','metres','metres a second','the steady-channel technique',
  (q,c)=>{ const c3=rt_r20cvl2(q.v,3); if(!c3||qf(q.v)>30) return null; const R23=qm(c3,c3);
    const C=pk([[2500,50,'0.025',40,'a clean earth channel'],[10000,100,'0.025',40,'a clean earth channel'],[400,20,'0.04',25,'a rough gorge'],[2500,50,'0.02',50,'a smooth earth channel'],[1600,40,'0.04',25,'a rough gorge'],[10000,100,'0.02',50,'a smooth earth channel']].filter(([s,rs,ns,ni])=>OK_r20cvl2(qd(qm(R23,Q(ni)),Q(rs)),'metres a second')&&qf(qd(qm(R23,Q(ni)),Q(rs)))<=15)); return C?{s:C[0],rs:C[1],ns:C[2],ni:C[3],w:C[4],R23}:null; },
  p=>'that is the wet depth of '+p.w+' with a roughness number of '+p.ns+', falling 1 m in every '+p.s.toLocaleString('en-US')+' m; measured channels run at the wet depth to the power two thirds, times the root of the slope, over the roughness number: find the speed in metres a second',
  (p,x)=>qd(qm(p.R23,Q(p.ni)),Q(p.rs)),
  (p,x)=>V_r20cvl2(qd(qm(p.R23,Q(p.ni)),Q(p.rs)),'metres a second',[[qd(qm(x,Q(p.ni)),Q(p.rs)),'the power two thirds is left off'],[qd(qm(p.R23,Q(p.ni)),Q(p.s)),'the slope is used without its root'],[qd(p.R23,qm(Q(p.rs),Q(p.ni))),'the roughness number multiplies instead of dividing'],[qd(qm(qm(p.R23,p.R23),Q(p.ni)),Q(p.rs)),'the power is taken as four thirds']]));
/* steady-channel: the speed to the channel's carry, Q = vA */
T('20·cvl2.carry','20·cvl2','metres a second','cubic metres a second','the steady-channel technique',
  q=>{ const A=pk([Q(2),Q(3),Q(4),Q(6),Q(1,2),Q(8)].filter(A=>qf(q.v)>=0.2&&qf(q.v)<=15&&OK_r20cvl2(qm(q.v,A),'cubic metres a second'))); return A?{A}:null; },
  p=>'that is the speed of water in a channel whose flow area is '+qs(p.A)+' square metres; the carry is the speed times the area: find it in cubic metres a second',
  (p,x)=>qm(x,p.A),
  (p,x)=>V_r20cvl2(qm(x,p.A),'cubic metres a second',[[qd(x,p.A),'the speed is divided by the area'],[qa(x,p.A),'the area is added to the speed'],[qd(p.A,x),'the area is divided by the speed']]));
/* best-section: a set flow area to the best rectangle's depth, A = 2y² */
T('20·cvl2.best','20·cvl2','square metres','metres','the best-section technique',
  (q,c)=>{ const y=rt_r20cvl2(qd(q.v,Q(2)),2); return y&&qf(q.v)<=200&&OK_r20cvl2(y,'metres')?{y}:null; },
  ()=>'that is the flow area a rectangular channel must have; for a set area the channel that carries most has the least wetted edge, which a rectangle has when its width is twice its depth, so the area is twice the depth squared: find the best depth in metres',
  (p,x)=>p.y,
  (p,x)=>V_r20cvl2(p.y,'metres',[[qd(x,Q(2)),'the area is halved but not rooted'],[qm(p.y,Q(2)),'the width is given, not the depth'],[qd(p.y,Q(2)),'the wet depth of the best rectangle is given'],[qd(x,Q(4)),'the area is taken over four, as if width and depth both halved it']]));
/* backwater: a step's change of energy to its length, ΔE over (bed slope − mean friction slope), bed 1 in 1000 */
T('20·cvl2.backwater','20·cvl2','metres','metres','the backwater technique',
  (q,c)=>{ const f=pk([5000,2000,4000,10000].filter(f=>qf(q.v)>=0.05&&qf(q.v)<=1&&OK_r20cvl2(qd(q.v,sub_r20cvl2(Q(1,1000),Q(1,f))),'metres'))); return f?{f}:null; },
  p=>'that is the change in the energy of a river, as a height, over one step of its surface upstream of a weir; the bed falls 1 m in every 1,000 m and the mean friction slope over the step is 1 in '+p.f.toLocaleString('en-US')+', and the step’s length is the change of energy over the bed slope less the friction slope: find the length in metres',
  (p,x)=>qd(x,sub_r20cvl2(Q(1,1000),Q(1,p.f))),
  (p,x)=>V_r20cvl2(qd(x,sub_r20cvl2(Q(1,1000),Q(1,p.f))),'metres',[[qm(x,Q(1000)),'the friction slope is left out'],[qd(x,qa(Q(1,1000),Q(1,p.f))),'the friction slope is added to the bed slope'],[qm(x,Q(p.f)),'the change is divided by the friction slope alone']]));
/* wash-out: the head over a washed-out gap's sill to the flow through it, 1.70 H^(3/2) a metre of gap */
T('20·cvl2.weir','20·cvl2','metres','cubic metres a second','the wash-out technique',
  (q,c)=>{ const h=rt_r20cvl2(q.v,2); if(!h||qf(q.v)>4) return null; const H32=qm(q.v,h); const L=pk([10,20,30,40].filter(L=>OK_r20cvl2(qm(H32,Q(17*L,10)),'cubic metres a second'))); return L?{L,H32}:null; },
  p=>'that is the height of a lake above the sill of a bank that has washed out, leaving a gap '+p.L+' m long that works as a weir; the water passes its critical depth on the sill, and the weir rule gives about 1.70 times the head to the power three halves, in m² a second for each metre of gap: find the flow through the gap in cubic metres a second',
  (p,x)=>qm(p.H32,Q(17*p.L,10)),
  (p,x)=>V_r20cvl2(qm(p.H32,Q(17*p.L,10)),'cubic metres a second',[[qm(x,Q(17*p.L,10)),'the power three halves is left off'],[qm(p.H32,Q(17,10)),'the gap’s length is left out'],[qm(qm(x,x),Q(17*p.L,10)),'the head is squared, not raised to three halves'],[qm(p.H32,Q(p.L)),'the 1.70 is left out']]));
//@src
S('20·cvl2.s_area','20·cvl2','square metres','a channel’s flow area',()=>{ const n=pk([2,8,18,32,50]), w=pk(WHO); return {v:Q(n),story:w+' is told the flow area a new lined channel needs at '+AT()+': '+n+' square metres.'}; });
S('20·cvl2.s_river','20·cvl2','metres','a wide river’s depth',()=>{ const n=pk([[Q(1),'1'],[Q(8),'8'],[Q(27,8),'3.375'],[Q(1,8),'0.125']]), w=pk(WHO); return {v:n[0],story:w+' sounds a wide river at '+AT()+', where its wet depth is near its depth: '+n[1]+' metres.'}; });
S('20·cvl2.s_head','20·cvl2','metres','a lake over a sill',()=>{ const n=pk([[Q(1),'1'],[Q(9,4),'2.25'],[Q(1,4),'0.25'],[Q(4),'4']]), w=pk(WHO); return {v:n[0],story:w+' reads a lake’s height above a washed-out bank’s sill at '+AT()+': '+n[1]+' metres.'}; });
