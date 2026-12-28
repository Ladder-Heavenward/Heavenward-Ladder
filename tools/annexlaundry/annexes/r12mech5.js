/* 12·mech5 How Do You Shape Metal and Clay to Size? (mechanical engineering, rung 12). Techniques: same-volume, press, rolling,
   striking, fired-shrink, glaze-fit, fast-cooled. Numbers only from the page: a bar 30 mm thick at 1.5 m/s, then 15, 8 and 2 mm;
   flow stress 100 N/mm² hot, 300 soft coin metal, 500 cold hard strip; a face of 30,000 mm², friction factor 1 + grip share × width
   ÷ (3 × thickness) with grip 0.3, width 200 mm, 20 or 10 mm thick; each die leaves two thirds of the area; rolls touch along the root
   of radius × cut, strip 1 m wide, friction factor 1.2, bite up to grip share² × radius (0.1 cold and oiled); striking three times the
   flow stress, blank face 500 mm²; a cast wall 3 mm in 9 minutes, growing as the root of the time; glaze figures in millionths a
   degree, pot 6.0; glass 70,000 N/mm², 9 millionths a degree, two thirds reaching the face.
   Other radii, cuts, faces and length shares are made-up cases, said as such (roots and cube roots only where they come out exact).
   No link: the glaze-fit's weighted mean of five oxides is linked only through its last step, the glaze's growth set against its pot's;
   the fired-shrink cube root of a density ratio has no exact case among real clays, so the link starts from the share each length keeps. */
//@nl
const W3_r12mech5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* press: the friction factor of a forged disc from its width over its thickness, 1 + 0.3 × ratio ÷ 3 */
nl('12·mech5.factor',{cite:'the press technique',mk:()=>({}),
  say:(p,x,nm)=>'a disc to be forged is '+nm+' times as wide as it is thick, between dies with a grip share of 0.3; give its friction factor, one plus the grip share times the width over three times the thickness',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=100?qa(Q(1),Q(n,10)):null; },
  w:x=>{ const n=wh(x); return W3_r12mech5(qa(Q(1),Q(n,10)),[['the one is left off',Q(n,10)],['the three is left out',qa(Q(1),Q(3*n,10))],['the grip share is left out',qa(Q(1),Q(n,3))]]); },
  ln:(x,p,r)=>'factor = 1 + 0.3 × '+qs(x)+' ÷ 3 = '+r});
/* glaze-fit: a glaze's growth figure against its pot's 6, over a cooling of 100 degrees */
nl('12·mech5.craze',{cite:'the glaze-fit technique',mk:()=>({}),
  say:(p,x,nm)=>'a glaze grows with heat by '+nm+' millionths a degree and its pot by 6; as both cool 100 degrees, give how many millionths the glaze would shrink past the pot',
  f:x=>qpos(x)&&qlt(Q(6),x)&&qlt(x,Q(16))&&x.q<=4?qm(qa(x,Q(-6)),Q(100)):null,
  w:x=>W3_r12mech5(qm(qa(x,Q(-6)),Q(100)),[['the pot’s own shrink is left out',qm(x,Q(100))],['the degrees are left out',qa(x,Q(-6))],['the pot’s figure is added, not taken off',qm(qa(x,Q(6)),Q(100))]]),
  ln:(x,p,r)=>'('+qs(x)+' − 6) × 100 = '+r});
sd('12·mech5.figures','12·mech5','width-to-thickness ratios and glaze growth figures',()=>pick([pick([5,10,15,20,30]),pick([Q(15,2),7,Q(13,2),8,Q(17,2)])]));
//@st
const OK_r12mech5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12mech5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12mech5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DS_r12mech5=v=>{ for(let k=0;k<=4;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* same-volume: a strip's speed into a pair of rolls to its speed out, × thickness in ÷ thickness out */
T('12·mech5.speed','12·mech5','metres a second','metres a second','the same-volume technique',
  q=>{ const c=pk([[30,15],[15,8],[8,2],[30,20],[10,8],[20,15],[30,2]].filter(([a,b])=>qf(q.v)<=40&&OK_r12mech5(qm(q.v,Q(a,b)),'metres a second'))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the speed of hot steel strip entering a pair of rolls '+p.a+' mm thick; the pair squeezes it to '+p.b+' mm, its width held and its volume kept: find its speed leaving the pair, in metres a second',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V_r12mech5(qm(x,Q(p.a,p.b)),'metres a second',[[qm(x,Q(p.b,p.a)),'the thicknesses are turned over, as if thinner went slower'],[x,'the strip is taken to leave as fast as it enters'],[qm(x,Q(p.a-p.b,p.b)),'the thickness lost is used, not the thickness in']]));
/* press: a metal's flow stress to the force to forge a disc, × face area × friction factor */
T('12·mech5.forge','12·mech5','newtons a square millimetre','newtons','the press technique',
  q=>{ const c=pk([[30000,20,2],[30000,10,3],[20000,20,2],[12000,15,2]].filter(([A,t,k])=>OK_r12mech5(qm(q.v,Q(A*k)),'newtons'))); return c&&qf(q.v)<=1000?{A:c[0],t:c[1],k:c[2]}:null; },
  p=>'that is the flow stress of the metal of a disc '+p.t+' mm thick with a face of '+p.A.toLocaleString('en-US')+' mm²; friction on the dies holds the middle back, and the forge rule gives this disc a friction factor of '+p.k+': find the force the press must give, in newtons',
  (p,x)=>qm(x,Q(p.A*p.k)),
  (p,x)=>V_r12mech5(qm(x,Q(p.A*p.k)),'newtons',[[qm(x,Q(p.A)),'the friction factor is left out'],[qm(x,Q(p.A*(p.k-1))),'only the friction part of the factor is used'],[qm(x,Q(p.A*p.k,100)),'the face is taken in square centimetres with the stress in square millimetres']]));
/* press: a wire's area through k dies in a row, each leaving two thirds */
T('12·mech5.wire','12·mech5','square millimetres','square millimetres','the press technique',
  q=>{ const k=pk([1,2,3].filter(k=>qm(q.v,Q(Math.pow(2,k),Math.pow(3,k))).q<=12&&qm(q.v,Q(Math.pow(2,k),Math.pow(3,k))).p<=60000&&qf(q.v)<=5000)); return k?{k}:null; },
  p=>'that is the area across a wire drawn through '+(p.k===1?'one die':p.k+' dies in a row')+', each die leaving two thirds of the area it is given, so that the wire already through is not stretched: find the area left, in square millimetres',
  (p,x)=>qm(x,Q(Math.pow(2,p.k),Math.pow(3,p.k))),
  (p,x)=>V_r12mech5(qm(x,Q(Math.pow(2,p.k),Math.pow(3,p.k))),'square millimetres',[[qm(x,Q(1,Math.pow(3,p.k))),'each die is taken to leave a third'],[qa(x,qn(qm(x,Q(p.k,3)))),'a third of the first area is taken off at every die'],[qm(x,Q(2,3)),'only the first die is counted']]));
/* rolling: a strip's flow stress to the rolling force, × width 1000 mm × root of (radius × cut) × friction factor 1.2 */
T('12·mech5.roll','12·mech5','newtons a square millimetre','newtons','the rolling technique',
  q=>{ const c=pk([[250,'0.4',10],[200,'0.5',10],[125,'0.2',5],[320,'0.2',8],[45,'0.2',3],[80,'0.2',4]].filter(([R,d,L])=>OK_r12mech5(qm(q.v,Q(1200*L)),'newtons'))); return c&&qf(q.v)<=1000?{R:c[0],d:c[1],L:c[2]}:null; },
  p=>'that is the flow stress of strip 1 m wide rolled by rolls of '+p.R+' mm radius taking a cut of '+p.d+' mm (a made-up case); they touch it along about the root of the radius times the cut, and the friction factor is 1.2: find the rolling force, in newtons',
  (p,x)=>qm(x,Q(1200*p.L)),
  (p,x)=>V_r12mech5(qm(x,Q(1200*p.L)),'newtons',[[qm(x,Q(1000*p.L)),'the friction factor is left out'],[qm(x,Q(1200*p.L*p.L)),'the radius times the cut is not rooted'],[qm(x,Q(6*p.L,5)),'the width is taken as 1 mm, not 1000']]));
/* rolling: a roll's radius to the largest cut it can bite, grip share squared × radius */
T('12·mech5.bite','12·mech5','millimetres','millimetres','the rolling technique',
  q=>{ const g=pk([[Q(1,10),'cold, oiled'],[Q(3,10),'hot, rough'],[Q(1,5),'warm, dry']].filter(([g])=>qf(q.v)>=10&&qf(q.v)<=1000&&OK_r12mech5(qm(q.v,qm(g,g)),'millimetres'))); return g?{g:g[0],w:g[1]}:null; },
  p=>'that is the radius of a pair of '+p.w+' rolls with a grip share of '+DS_r12mech5(p.g)+'; they pull strip in only up to a cut of about the grip share squared times the radius: find the largest cut they bite, in millimetres',
  (p,x)=>qm(x,qm(p.g,p.g)),
  (p,x)=>V_r12mech5(qm(x,qm(p.g,p.g)),'millimetres',[[qm(x,p.g),'the grip share is not squared'],[qd(x,qm(p.g,p.g)),'the radius is divided by the grip share squared'],[qm(x,qm(Q(2),p.g)),'the grip share is doubled, not squared']]));
/* striking: a coin metal's flow stress to the force to fill the dies, 3 × flow stress × face area */
T('12·mech5.strike','12·mech5','newtons a square millimetre','newtons','the striking technique',
  q=>{ const A=pk([500,400,300,600,250].filter(A=>OK_r12mech5(qm(q.v,Q(3*A)),'newtons'))); return A&&qf(q.v)<=1000?{A}:null; },
  p=>'that is the flow stress of a soft coin metal; a blank with a face of '+p.A+' mm² sits between dies cut with the design, and to flow into every corner while held on all sides it needs about three times its flow stress: find the force to strike it, in newtons',
  (p,x)=>qm(x,Q(3*p.A)),
  (p,x)=>V_r12mech5(qm(x,Q(3*p.A)),'newtons',[[qm(x,Q(p.A)),'the three is left out, which only starts it flowing'],[qm(x,Q(p.A,3)),'the force is divided by three'],[qm(x,Q(3)),'the face area is left out']]));
/* fired-shrink: a fired size to the size of the mould, ÷ the share of each length a piece keeps in the kiln */
T('12·mech5.mould','12·mech5','centimetres','centimetres','the fired-shrink technique',
  q=>{ const s=pk([[Q(9,10),'0.9'],[Q(4,5),'0.8'],[Q(24,25),'0.96'],[Q(19,20),'0.95']].filter(([s])=>{ const v=qd(q.v,s); return qf(q.v)<=200&&v.q<=12&&v.p<=60000; })); return s?{s:s[0],w:s[1]}:null; },
  p=>'that is the size a fired piece must have; its clay keeps '+p.w+' of each length through drying and firing (the cube root of its green over its fired density, a made-up case): find the size of the mould, in centimetres',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r12mech5(qd(x,p.s),'centimetres',[[qm(x,p.s),'the share is taken off the fired size, so the mould is too small'],[qm(x,qa(Q(2),qn(p.s))),'the shrink is added to the fired size, not divided out'],[qd(x,qm(p.s,qm(p.s,p.s))),'the shrink in volume is used for each length']]));
/* fired-shrink: a cast wall's thickness to the time it takes, growing as the root of the time: 3 mm in 9 minutes (q,c: a square) */
T('12·mech5.wall','12·mech5','millimetres','minutes','the fired-shrink technique',
  (q,c)=>{ const t=qm(q.v,q.v); return qf(q.v)>=1&&qf(q.v)<=12&&t.q<=12&&t.p<=600?{}:null; },
  ()=>'that is the wall a liquid clay must build in a plaster mould; the wall grows as the root of the time, and was 3 mm after 9 minutes: find the time for this wall, in minutes',
  (p,x)=>qm(x,x),
  (p,x)=>V_r12mech5(qm(x,x),'minutes',[[qm(x,Q(3)),'the wall is taken to grow in step with the time'],[qm(qm(x,x),Q(3)),'the wall is squared but the 9 minutes for 3 mm is not scaled'],[qm(x,Q(9)),'the 9 minutes is used for each millimetre']]));
/* fast-cooled: the face-to-middle difference to the squeeze in each face, 2/3 × 70,000 × 9 millionths a degree */
T('12·mech5.temper','12·mech5','degrees','newtons a square millimetre','the fast-cooled technique',
  q=>qf(q.v)>=10&&qf(q.v)<=400&&OK_r12mech5(qm(q.v,Q(21,50)),'newtons a square millimetre')?{}:null,
  ()=>'that is how much cooler the faces of a glass sheet are than its middle when they set; glass has a stiffness of about 70,000 N/mm² and grows 9 millionths a degree, and about two thirds of their product times the difference reaches the face: find the squeeze in each face, in newtons a square millimetre',
  (p,x)=>qm(x,Q(21,50)),
  (p,x)=>V_r12mech5(qm(x,Q(21,50)),'newtons a square millimetre',[[qm(x,Q(63,100)),'the two thirds are left out'],[qm(x,Q(21,100)),'one third is taken, not two'],[qm(x,Q(21,500)),'the millionths are read a place out']]));
//@src
S('12·mech5.s_steel','12·mech5','newtons a square millimetre','a metal’s flow stress',()=>{ const n=pk([100,150,200,300,400,500]), w=pk(WHO); return {v:Q(n),story:w+' reads from a forge’s tests at '+AT()+' that a metal flows at '+n+' newtons a square millimetre.'}; });
S('12·mech5.s_rod','12·mech5','square millimetres','a rod to be drawn into wire',()=>{ const n=pk([9,18,27,36,45,54,81]), w=pk(WHO); return {v:Q(n),story:w+' measures a copper rod to be drawn into wire at '+AT()+': its area across is '+n+' mm².'}; });
