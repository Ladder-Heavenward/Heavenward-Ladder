/* 13·aero Where Must the Weight Sit for a Plane to Fly Straight? (aircraft, rung 13). Techniques: datum, fuel-burn, neutral-point,
   margin, envelope. Numbers only from the page: arms behind the firewall, front seats 0.95 m, back seats 1.85 m, bags 2.40 m, fuel
   1.20 m, main wheels 1.45 m; empty plane 7000 N, loaded 11,200 N; mean chord 1.60 m starting at 0.70 m (1.155 m → about 28 percent);
   the fuel-burn slope, balance arm less fuel arm over the weight (about 4 mm forward for each 1000 N); wing gain 2800 N a degree at
   1.10 m, tail 200 N at 5.90 m, neutral point 1.42 m; slope of the turning effect = total gain × (balance arm − neutral arm), 3000 N
   and 0.265 m → 795 N m a degree. Other weights, gains and gaps are made-up cases of the same rules.
   No new units.
   No link: the envelope technique (checking a balance point against front and back limits is a judgement; its amounts come from the
   datum links at take-off and at landing). */
//@nl
const D_r13aero=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!qpos(q)||!sm(q)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fuel-burn: the balance point moves away from the fuel's arm by (balance arm − fuel arm) ÷ weight for each newton burned */
nl('13·aero.drift',{cite:'the fuel-burn technique',mk:()=>({d:pick([5,10,15,20,30])}),
  say:(p,x,nm)=>'a plane weighs '+nm+' thousand newtons, and its balance point sits '+p.d+' cm ahead of the arm of its fuel; give how many millimetres the balance point moves forward for each 1000 N of fuel burned',
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&n<=60?Q(p.d*10,n):null; },
  w:(x,p)=>{ const n=wh(x); return D_r13aero(Q(p.d*10,n),[['the gap is multiplied by the weight, not divided',Q(p.d*10*n)],['the gap is left in centimetres',Q(p.d,n)],['the gap is taken in metres as if they were millimetres, a hundred times too big',Q(p.d*100,n)],['the gap itself is given, as if the whole of it were crossed',Q(p.d*10)]]); },
  ln:(x,p,r)=>p.d+' cm = '+(p.d*10)+' mm; '+(p.d*10)+' ÷ '+qs(x)+' = '+r});
sd('13·aero.weights','13·aero','plane weights in thousands of newtons',()=>pick([5,6,7,8,9,10,11,12,14,15,20]));
//@st
const OK_r13aero=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={metres:[-9,3],newtons:[-6,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r13aero=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13aero(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r13aero=a=>a.p/a.q, DS_r13aero=a=>String(+(a.p/a.q).toFixed(4)), SB_r13aero=(a,b)=>qa(a,qn(b));
const G_r13aero=(r,u,c)=>OK_r13aero(r,u)&&V_r13aero(r,u,c).length>=2;
/* datum: a weight to its moment about the datum, weight × arm */
const A_r13aero=[['two people in the front seats',Q(19,20)],['two people in the back seats',Q(37,20)],['bags in the locker',Q(12,5)],['fuel in the wing tanks',Q(6,5)],['the two main wheels',Q(29,20)]];
T('13·aero.moment','13·aero','newtons','newton metres','the datum technique',
  q=>{ if(F_r13aero(q.v)>20000) return null; const a=pk(A_r13aero.filter(a=>G_r13aero(qm(q.v,a[1]),'newton metres',[[qd(q.v,a[1]),''],[q.v,''],[qm(q.v,SB_r13aero(a[1],Q(7,10))),'']]))); return a?{w:a[0],a:a[1]}:null; },
  p=>'that is the weight of '+p.w+' of a light plane, which stand '+DS_r13aero(p.a)+' m behind its datum, the front face of the firewall: find their moment, the weight times the arm, in newton metres',
  (p,x)=>qm(x,p.a),
  (p,x)=>V_r13aero(qm(x,p.a),'newton metres',[[qd(x,p.a),'the weight is divided by the arm'],[x,'the arm is left out'],[qm(x,SB_r13aero(p.a,Q(7,10))),'the arm is measured from the start of the mean chord, not from the datum']]));
/* datum: a total moment to the balance point's arm, total moment ÷ total weight */
T('13·aero.balance','13·aero','newton metres','metres','the datum technique',
  (q,c)=>{ if(F_r13aero(q.v)>40000) return null; const W=pk([7000,8000,9000,10000,11200,12000,8400].filter(W=>{ const r=qd(q.v,Q(W)); return F_r13aero(r)>=0.05&&F_r13aero(r)<=5&&G_r13aero(r,'metres',[[qd(Q(W),q.v),''],[qd(q.v,Q(7000)),''],[qd(q.v,Q(2*W)),''],[qd(q.v,Q(W,1000)),'']]); })); return W?{W}:null; },
  p=>'that is the total moment of a loaded plane’s weights about its datum, every arm measured from that one face, and its weights add to '+p.W.toLocaleString('en-US')+' N: find the arm of its balance point in metres',
  (p,x)=>qd(x,Q(p.W)),
  (p,x)=>V_r13aero(qd(x,Q(p.W)),'metres',[[qd(Q(p.W),x),'the weight is divided by the moment'],[p.W===7000?null:qd(x,Q(7000)),'the empty plane’s 7000 N is used, not the loaded weight'],[qd(x,Q(2*p.W)),'the moment is halved, as if the balance point sat midway to it'],[qd(x,Q(p.W,1000)),'the weight is taken in kilonewtons']]));
/* datum: a balance point's arm to its place as a share of the mean chord, (arm − 0.70) ÷ 1.60, in percent */
const C_r13aero=x=>qm(SB_r13aero(x,Q(7,10)),Q(125,2));
T('13·aero.chord','13·aero','metres','percent','the datum technique',
  (q,c)=>F_r13aero(q.v)>0.75&&F_r13aero(q.v)<2.25&&G_r13aero(C_r13aero(q.v),'percent',[[qm(q.v,Q(125,2)),''],[qm(SB_r13aero(q.v,Q(7,10)),Q(100)),''],[qm(qa(q.v,Q(7,10)),Q(125,2)),'']])?{}:null,
  ()=>'that is the arm of a light plane’s balance point behind its datum; the book gives limits as shares of the mean chord, 1.60 m long and starting at an arm of 0.70 m: find the balance point’s place behind the chord’s start, as a percent of the chord',
  (p,x)=>C_r13aero(x),
  (p,x)=>V_r13aero(C_r13aero(x),'percent',[[qm(x,Q(125,2)),'the arm is not measured from the chord’s start'],[qm(SB_r13aero(x,Q(7,10)),Q(100)),'the distance is not divided by the chord'],[qm(qa(x,Q(7,10)),Q(125,2)),'the chord’s start is added, not taken off']]),{par:1});
/* neutral-point: the tail's gain of lift a degree to the neutral point's arm, the gains' balance point */
const N_r13aero=(p,x)=>qa(Q(11,10),qd(qm(x,Q(24,5)),Q(p.G)));
T('13·aero.neutral','13·aero','newtons','metres','the neutral-point technique',
  (q,c)=>{ if(F_r13aero(q.v)>1500||F_r13aero(q.v)<20) return null; const G=pk([1200,1600,2000,2400,2500,3000,3200,4000,4800,6000].filter(G=>{ const p={G}; return G>=4*F_r13aero(q.v)&&G_r13aero(N_r13aero(p,q.v),'metres',[[Q(7,2),''],[Q(11,10),''],[qa(Q(59,10),qn(qd(qm(q.v,Q(24,5)),Q(G)))),''],[qd(qa(qm(qa(Q(G),qn(q.v)),Q(11,10)),qm(q.v,Q(59,10))),qa(Q(G),qn(q.v))),''],[qd(qa(qm(qa(Q(G),qn(q.v)),Q(11,10)),qm(q.v,Q(24,5))),Q(G)),'']]); })); return G?{G}:null; },
  p=>'that is the lift a plane’s tailplane gains for one degree more angle, acting at an arm of 5.90 m; its wing gains the rest of a total of '+p.G.toLocaleString('en-US')+' N a degree, acting at an arm of 1.10 m: find the neutral point, where the two gains together act, as an arm in metres',
  N_r13aero,
  (p,x)=>V_r13aero(N_r13aero(p,x),'metres',[[Q(7,2),'the two arms are averaged, each counted alike'],[Q(11,10),'the tail’s gain is left out, so the wing’s point is given'],[qa(Q(59,10),qn(qd(qm(x,Q(24,5)),Q(p.G)))),'the gains are swapped between the two arms'],[qd(qa(qm(qa(Q(p.G),qn(x)),Q(11,10)),qm(x,Q(59,10))),qa(Q(p.G),qn(x))),'the tail’s gain is left out of the total'],[qd(qa(qm(qa(Q(p.G),qn(x)),Q(11,10)),qm(x,Q(24,5))),Q(p.G)),'the tail’s 4.80 m behind the wing’s point is used as its arm from the datum']]));
/* margin: the total gain a degree to the nose-down turning effect each degree brings, gain × gap from balance point to neutral point */
T('13·aero.slope','13·aero','newtons','newton metres of turning push','the margin technique',
  (q,c)=>{ if(F_r13aero(q.v)>10000) return null; const g=pk([Q(53,200),Q(1,5),Q(1,4),Q(1,10),Q(3,10),Q(3,20)].filter(g=>G_r13aero(qm(q.v,g),'newton metres of turning push',[[qd(q.v,g),''],[qm(q.v,qd(g,Q(8,5))),''],[qm(q.v,qm(Q(2),g)),'']]))); return g?{g}:null; },
  p=>'that is the lift a plane gains in all for one degree more angle, acting at its neutral point, '+DS_r13aero(p.g)+' m behind the balance point; the slope of the turning effect about the balance point is the gain times that arm, and it turns the nose down: find the turn each degree brings, in newton metres',
  (p,x)=>qm(x,p.g),
  (p,x)=>V_r13aero(qm(x,p.g),'newton metres of turning push',[[qd(x,p.g),'the gain is divided by the arm'],[qm(x,qd(p.g,Q(8,5))),'the arm is taken as a share of the 1.60 m chord'],[qm(x,qm(Q(2),p.g)),'the arm is doubled']]));
/* (the margin is the neutral point's place on the chord, 45 percent on the page's plane, less the balance point's) */
T('13·aero.margin','13·aero','percent','percent','the margin technique',
  (q,c)=>F_r13aero(q.v)>0&&F_r13aero(q.v)<45&&G_r13aero(SB_r13aero(Q(45),q.v),'percent',[[qa(Q(45),q.v),''],[qd(SB_r13aero(Q(45),q.v),Q(8,5)),''],[qm(SB_r13aero(Q(45),q.v),Q(8,5)),'']])?{}:null,
  ()=>'that is the place of a plane’s balance point behind the start of its mean chord, as a percent of the chord, and its neutral point sits at 45 percent; the margin is the distance from the balance point back to the neutral point as a share of the chord: find the margin in percent',
  (p,x)=>SB_r13aero(Q(45),x),
  (p,x)=>V_r13aero(SB_r13aero(Q(45),x),'percent',[[qa(Q(45),x),'the two places are added'],[qd(SB_r13aero(Q(45),x),Q(8,5)),'the gap is divided by the chord’s 1.60 m again, though both are already shares of it'],[qm(SB_r13aero(Q(45),x),Q(8,5)),'the gap is multiplied by the chord’s 1.60 m']]),{par:1});
//@src
S('13·aero.s_tail','13·aero','newtons','a tailplane’s gain of lift',()=>{ const n=pk([100,150,200,250,300,400]), w=pk(WHO); return {v:Q(n),story:w+' tests a light plane’s tailplane in a wind tunnel at '+AT()+': it gains '+n+' newtons of lift for each degree more angle.'}; });
S('13·aero.s_seat','13·aero','newtons','two passengers',()=>{ const n=pk([1200,1400,1500,1600,1800]), w=pk(WHO); return {v:Q(n),story:w+' weighs two passengers for a light plane at '+AT()+': together '+n.toLocaleString('en-US')+' newtons.'}; });
S('13·aero.s_sheet','13·aero','newton metres','a loading sheet’s moments',()=>{ const n=pk([7000,8800,10450,12000,13200]), w=pk(WHO); return {v:Q(n),story:w+' adds the moments on a light plane’s loading sheet at '+AT()+': they come to '+n.toLocaleString('en-US')+' newton metres.'}; });
S('13·aero.s_arm','13·aero','metres','a loading sheet',()=>{ const n=pk([Q(1),Q(11,10),Q(6,5),Q(5,4),Q(23,20)]), w=pk(WHO); return {v:n,story:w+' fills in a light plane’s loading sheet at '+AT()+': its balance point is '+String(+(n.p/n.q).toFixed(2))+' m behind the datum.'}; });
