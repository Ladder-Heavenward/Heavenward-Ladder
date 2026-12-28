/* 19·mech2 How Long Must a Heat Exchanger Be? (heat machines, rung 19). Techniques: two-streams, gap-decay, log-mean, counterflow,
   effectiveness. Numbers only from the page: oil 120 to 60 °C, water in at 20 °C; the oil's C half the water's, so the water warms
   30 for the oil's 60; the gap falls by the same fraction each metre, from 100; Q = U A times the log-mean gap, A = Q ÷ (U × gap);
   Q_max = C_min (T_hot in − T_cold in), effectiveness 60 over 100. Capacity ratios, fractions kept a metre, U values, gaps and
   duties are cases (said as cases; the gap left after each metre is a fraction chosen to stay exact).
   No link: the counterflow gain is the ratio of two log-mean gaps, and a log of a ratio of end gaps never comes out exact. */
//@st
const OK_r19mech2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.p/v.q<=99999; };
const V_r19mech2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r19mech2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const qsub_r19mech2=(a,b)=>qa(a,qn(b));
const pw_r19mech2=(a,n)=>n<=0?Q(1):qm(a,pw_r19mech2(a,n-1));
/* two-streams: the same heat drops a stream by Q/C, so the water warms by the oil's drop times C_oil / C_water */
T('19·mech2.warm','19·mech2','degrees','degrees','the two-streams technique',
  q=>{ const m=pk([Q(2),Q(3),Q(3,2),Q(4),Q(5,4)].filter(m=>OK_r19mech2(qd(q.v,m),'degrees')&&qf(q.v)<=300)); return m?{m}:null; },
  p=>'that is how far a stream of oil cools in an exchanger; the water beside it carries '+qs(p.m)+' times as much heat per degree each second, and the same heat drops a stream by the heat over its capacity: find how far the water warms, in degrees',
  (p,x)=>qd(x,p.m),
  (p,x)=>V_r19mech2(qd(x,p.m),'degrees',[[qm(x,p.m),'the capacity ratio is used the wrong way up'],[x,'the water is taken to warm as far as the oil cools'],[qd(x,qa(p.m,Q(1))),'the drop is shared between the two streams']]));
/* gap-decay: the gap keeps the same fraction of itself each metre, so after L metres it is the gap times that fraction to the L */
T('19·mech2.decay','19·mech2','degrees','degrees','the gap-decay technique',
  (q,c)=>{ const C=pk([[Q(1,2),2],[Q(1,2),3],[Q(2,3),2],[Q(3,4),2],[Q(4,5),2],[Q(3,5),2],[Q(1,2),4]].filter(([f,L])=>OK_r19mech2(qm(q.v,pw_r19mech2(f,L)),'degrees')&&qf(q.v)<=300)); return C?{f:C[0],L:C[1]}:null; },
  p=>'that is the gap in temperature where two streams enter an exchanger side by side; in this case the gap keeps '+qs(p.f)+' of itself over each metre, falling by the same fraction each metre: find the gap '+p.L+' '+(p.L===1?'metre':'metres')+' along, in degrees',
  (p,x)=>qm(x,pw_r19mech2(p.f,p.L)),
  (p,x)=>V_r19mech2(qm(x,pw_r19mech2(p.f,p.L)),'degrees',[[qm(x,qsub_r19mech2(Q(1),qm(qsub_r19mech2(Q(1),p.f),Q(p.L)))),'the gap is taken to fall by the same amount each metre'],[qm(x,p.f),'the fraction is used once, for one metre'],[qm(x,pw_r19mech2(qsub_r19mech2(Q(1),p.f),p.L)),'the share lost each metre is used as the share kept'],[qm(x,qm(p.f,Q(p.L))),'the fraction is multiplied by the metres, not raised to them']]));
/* log-mean: the area is the heat over U times the log-mean gap */
T('19·mech2.area','19·mech2','watts','square metres','the log-mean technique',
  (q,c)=>{ const C=pk([[100,10],[100,20],[200,25],[250,40],[500,20],[500,40],[1000,50],[200,50]].filter(([U,g])=>{ const a=qd(q.v,Q(U*g)); return OK_r19mech2(a,'square metres')&&qf(a)>=1/2&&qf(a)<=500; })); return C?{U:C[0],g:C[1]}:null; },
  p=>'that is the heat an exchanger must pass; its wall passes '+p.U+' watts a square metre for each degree of gap, and the log-mean gap of its end temperatures is '+p.g+' degrees: find the area it needs, in square metres',
  (p,x)=>qd(x,Q(p.U*p.g)),
  (p,x)=>V_r19mech2(qd(x,Q(p.U*p.g)),'square metres',[[qd(x,Q(p.U)),'the gap is left out'],[qd(x,Q(p.g)),'the wall’s U is left out'],[qd(Q(p.U*p.g),x),'the ratio is turned over'],[qd(x,Q(p.U*p.g*2)),'the log-mean gap is doubled, as if it were half the end gaps added']]));
/* effectiveness: the heat passed over the most any exchanger could pass, read off the smaller-capacity stream */
T('19·mech2.eff','19·mech2','degrees','percent','the effectiveness technique',
  (q,c)=>{ const D=pk([50,60,80,90,100,120].filter(D=>qf(q.v)<D&&OK_r19mech2(qm(qd(q.v,Q(D)),Q(100)),'percent'))); return D?{D}:null; },
  p=>'that is how far the stream with the smaller heat capacity changes in an exchanger whose two streams enter '+p.D+' degrees apart, the most that stream could change: find the effectiveness in percent',
  (p,x)=>qm(qd(x,Q(p.D)),Q(100)),
  (p,x)=>V_r19mech2(qm(qd(x,Q(p.D)),Q(100)),'percent',[[qm(qd(Q(p.D),x),Q(100)),'the ratio is turned over'],[qm(qd(x,qsub_r19mech2(Q(p.D),x)),Q(100)),'the change is set against the gap still left, not the whole inlet gap'],[x,'the degrees are read as percent'],[qm(qd(qsub_r19mech2(Q(p.D),x),Q(p.D)),Q(100)),'the share not passed is given']]));
//@src
S('19·mech2.s_oil','19·mech2','degrees','oil cooled in an exchanger',()=>{ const n=pk([20,30,40,50,60,80]), w=pk(WHO); return {v:Q(n),story:w+' reads the oil in and out of an exchanger at '+AT()+': it cools by '+n+' degrees.'}; });
S('19·mech2.s_duty','19·mech2','watts','heat an exchanger must pass',()=>{ const n=pk([10000,12000,20000,25000,40000,50000]), w=pk(WHO); return {v:Q(n),story:w+' works out the heat a new exchanger must pass at '+AT()+': '+n.toLocaleString('en-US')+' watts.'}; });
