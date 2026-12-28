/* 17·aero2 How Far and How Long Can a Jet Fly? (aircraft, rung 17). Techniques: least-drag, thrust-balance, endurance, range,
   best-cruise, hand-off. Numbers only from the page: least drag is the weight over the best lift-to-drag (637.7 kN over 17.3, about
   36.9 kN), and there the two parts are equal; rate of climb = spare thrust × speed ÷ weight ((50 − 36.9) × 185 ÷ 637.7 ≈ 3.8 m/s);
   the weight falls by the factor e over each (L/D)/c hours (17 over 0.6 an hour) or each (v/c)(L/D) kilometres (875 km/h over 0.55,
   times 15, about 23,900 km); at the best-cruise speed the rubbing part is three times the lift part; the tanker gives its weight at the
   meeting place less the weight it needs there to get home (219.8 − 136.1 ≈ 84 t), less what it burns waiting. Other weights,
   speeds, ratios and fuel rates are cases.
   No link: the log of a starting over an ending weight is never exact for rational weights, so the endurance and range links stop at
   the e-fold time and the range factor, and the tanker link starts from the weights the range sum gives. The best-cruise speed,
   3^¼ times the least-drag speed, is not rational; its drag split is linked. */
//@nl
const W3_r17aero2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* endurance: the time over which the weight falls by the factor e, (L/D)/c */
nl('17·aero2.efold',{cite:'the endurance technique',mk:()=>({c:pick([Q(3,5),Q(1,2),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'a jet flies level with a lift-to-drag of '+nm+', and its engines burn '+qs(p.c)+' of a newton of fuel each hour for each newton of thrust; its weight falls by the factor e over each lift-to-drag over fuel rate hours: give that time in hours',
  f:(x,p)=>qlt(Q(4),x)&&x.q<=2&&qlt(x,Q(31))?qd(x,p.c):null,
  w:(x,p)=>W3_r17aero2(qd(x,p.c),[['the fuel rate multiplies the lift-to-drag',qm(x,p.c)],['the fuel rate is left out',x],['the lift-to-drag is left out',qd(Q(1),p.c)],['the lift-to-drag is halved first, as if only the rubbing part counted',qd(qm(x,Q(1,2)),p.c)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.c)+' = '+r});
/* range: the range factor (v/c)(L/D), with the cruise speed and fuel rate stated, in thousands of kilometres */
nl('17·aero2.factor',{cite:'the range technique',mk:()=>pick([{v:800,c:Q(1,2)},{v:900,c:Q(3,5)},{v:840,c:Q(3,5)},{v:750,c:Q(1,2)},{v:880,c:Q(11,20)}]),
  say:(p,x,nm)=>'a jet cruises at '+p.v+' km/h with a lift-to-drag of '+nm+' and a fuel rate of '+qs(p.c)+' an hour; its range factor, the distance over which the weight falls by the factor e, is the speed over the fuel rate times the lift-to-drag: give it in thousands of kilometres',
  f:(x,p)=>wh(x)&&wh(x)>=8&&wh(x)<=25?qd(qm(Q(p.v,1000),x),p.c):null,
  w:(x,p)=>W3_r17aero2(qd(qm(Q(p.v,1000),x),p.c),[['the fuel rate multiplies',qm(qm(Q(p.v,1000),x),p.c)],['the lift-to-drag is left out',qd(Q(p.v,1000),p.c)],['the fuel rate is left out',qm(Q(p.v,1000),x)],['the speed is divided by the lift-to-drag',qd(qd(Q(p.v,1000),x),p.c)]]),
  ln:(x,p,r)=>p.v+' ÷ '+qs(p.c)+' × '+qs(x)+' = '+(qs(qd(qm(Q(p.v),x),p.c)))+' km = '+r+' thousand km'});
/* best-cruise: at the farthest-going speed the rubbing part is three times the lift part, so the drag is four lift parts */
nl('17·aero2.cruise',{cite:'the best-cruise technique',mk:()=>({}),
  say:(p,x,nm)=>'a jet flies at its farthest-going speed, where the rubbing part of its drag is three times the lift part, and the lift part is '+nm+' kN: give the whole drag in kN',
  f:x=>qpos(x)&&qlt(x,Q(200))?qm(x,Q(4)):null,
  w:x=>W3_r17aero2(qm(x,Q(4)),[['only the rubbing part is given',qm(x,Q(3))],['the two parts are taken as equal, as at the least-drag speed',qm(x,Q(2))],['the lift part is taken as three times the rubbing part',qm(x,Q(4,3))]]),
  ln:(x,p,r)=>qs(x)+' + 3 × '+qs(x)+' = '+r});
sd('17·aero2.counts','17·aero2','lift-to-drag ratios and drag parts',()=>pick([15,16,17,18,12,10,20,Q(21,2),Q(25,2)]));
//@st
const OK_r17aero2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17aero2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17aero2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r17aero2=(a,b)=>qa(a,qn(b));
/* least-drag: a jet's weight to its least drag, the weight over its best lift-to-drag */
T('17·aero2.least','17·aero2','kilonewtons','kilonewtons','the least-drag technique',
  q=>{ const k=pk([15,16,17,18,20,12].filter(k=>OK_r17aero2(qd(q.v,Q(k)),'kilonewtons')&&V_r17aero2(qd(q.v,Q(k)),'kilonewtons',[[qm(q.v,Q(k)),''],[qd(q.v,Q(2*k)),''],[qd(q.v,Q(k,2)),'']]).length>=3)); return k?{k}:null; },
  p=>'that is the weight of a jet in level flight, whose best lift-to-drag is '+p.k+'; its drag is least where the rubbing part and the lift part are equal, and that least drag is the weight over the best lift-to-drag at any height: find the least drag, in kilonewtons',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r17aero2(qd(x,Q(p.k)),'kilonewtons',[[qm(x,Q(p.k)),'the weight is multiplied by the lift-to-drag'],[qd(x,Q(2*p.k)),'only one of the two equal parts is given'],[qd(x,Q(p.k,2)),'each part is taken as the least drag, so it is counted twice']]));
/* thrust-balance: spare thrust to rate of climb, spare thrust times speed over weight */
T('17·aero2.climb','17·aero2','kilonewtons','metres a second','the thrust-balance technique',
  (q,c)=>{ const C=pk([[200,500],[250,625],[200,400],[240,600],[180,600],[200,800],[185,740],[250,500],[150,600],[240,800],[200,1000]].filter(([v,W])=>qf(q.v)<=200&&OK_r17aero2(qm(q.v,Q(v,W)),'metres a second'))); return C?{v:C[0],W:C[1]}:null; },
  p=>'that is the spare thrust of a jet flying at '+p.v+' m/s, the thrust on hand less the thrust needed, and the jet weighs '+p.W+' kN; spare thrust times speed is spare power, and over the weight it is the rate of climb: find the rate of climb, in metres a second',
  (p,x)=>qm(x,Q(p.v,p.W)),
  (p,x)=>V_r17aero2(qm(x,Q(p.v,p.W)),'metres a second',[[qd(x,Q(p.W)),'the speed is left out'],[qm(x,Q(p.W,p.v)),'the speed and the weight are swapped'],[qm(x,Q(p.v,2*p.W)),'the spare thrust is halved, as if shared between two engines'],[qm(x,Q(p.v,10*p.W)),'the kilonewtons are taken as ten times too small']]));
/* hand-off: the weight at the meeting place to the fuel a tanker can give, less the weight to get home and the waiting burn */
T('17·aero2.give','17·aero2','tonnes','tonnes','the hand-off technique',
  (q,c)=>{ const A=[[136,10,Q(1,10)],[130,20,Q(1,10)],[120,15,Q(1,5)],[140,10,Q(1,5)],[136,30,Q(1,10)],[150,10,Q(1,10)],[170,20,Q(1,10)],[180,10,Q(1,5)],[160,15,Q(1,5)]].filter(([N,m,b])=>{ const v=sub_r17aero2(sub_r17aero2(q.v,Q(N)),qm(Q(m),b)); return qf(q.v)<=400&&qf(v)>=5&&OK_r17aero2(v,'tonnes'); }), S=A.filter(([N,m,b])=>qf(sub_r17aero2(sub_r17aero2(q.v,Q(N)),qm(Q(m),b)))<=60), C=pk(S.length&&Math.random()<0.7?S:A); return C?{N:C[0],m:C[1],b:C[2]}:null; },
  p=>'that is a tanker’s weight when it reaches the meeting place, found by running the range sum forward from take-off; run backward from its least landing weight, it needs '+p.N+' t there to get home, and it waits '+p.m+' minutes burning '+qs(p.b)+' t a minute: find the fuel it can give, in tonnes',
  (p,x)=>sub_r17aero2(sub_r17aero2(x,Q(p.N)),qm(Q(p.m),p.b)),
  (p,x)=>V_r17aero2(sub_r17aero2(sub_r17aero2(x,Q(p.N)),qm(Q(p.m),p.b)),'tonnes',[[sub_r17aero2(x,Q(p.N)),'the fuel burned while waiting is left out'],[qa(sub_r17aero2(x,Q(p.N)),qm(Q(p.m),p.b)),'the fuel burned while waiting is added'],[sub_r17aero2(x,qm(Q(p.m),p.b)),'the weight needed to get home is left out'],[sub_r17aero2(sub_r17aero2(x,Q(p.N)),Q(p.m)),'each minute is taken to burn a whole tonne']]),{par:1});
//@src
S('17·aero2.s_jet','17·aero2','kilonewtons','a jet’s weight',()=>{ const n=pk([480,540,600,640,680,720]), w=pk(WHO); return {v:Q(n),story:w+' looks up a narrow-body jet’s weight in cruise at '+AT()+': '+n+' kilonewtons.'}; });
S('17·aero2.s_tank','17·aero2','tonnes','a tanker at the meeting place',()=>{ const n=pk([200,210,220,230,240]), w=pk(WHO); return {v:Q(n),story:w+' works out a tanker’s weight at the meeting place at '+AT()+': '+n+' tonnes.'}; });
