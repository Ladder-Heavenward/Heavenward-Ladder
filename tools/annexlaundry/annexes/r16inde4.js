/* 16·inde4 How Does a Strip of Steel Become a Part at Every Stroke? (industrial engineering, rung 16). Techniques: slitting,
   cut-to-length, progressive-die, fineblanking, roll-forming. Numbers only from the page: mild steel's shear strength 300 MPa
   (300 N/mm²); the knife's force rising to τt for each metre of cut and falling to nothing at half the thickness, so τt²/4 joules a
   metre (300 J at 2 mm); nine cut lines; a blade slanted 1 in 50 over a strip 1.25 m wide; 450 N per mm of cut at 1.5 mm; fineblanking
   with ring 150 and counterpunch 60 kN on 300 kN of blanking. Other thicknesses, lengths, speeds, widths, slants and ring and
   counterpunch shares are made-up cases.
   No link: roll-forming's work per metre is the yielded turning effect times the angle bent, a quarter turn being π/2, and π is not a
   rational. */
//@st
const SIB_r16inde4={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can write: SI units as 1.0 to 999.9 with a front part, other units nice (q ≤ 12, p ≤ 60,000) */
const OK_r16inde4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!SIB_r16inde4[b]) continue; const [lo,hi]=SIB_r16inde4[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r16inde4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r16inde4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pick a case whose answer the walk can write and that has three distinct slips; whole answers first */
const C_r16inde4=(cases,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const cs=cases.filter(p=>{ try{ return OK_r16inde4(F(p,q.v),u)&&W(p,q.v).length===3; }catch(e){ return false; } }); if(!cs.length) return null; const cw=cs.filter(p=>F(p,q.v).q===1); return pk(cw.length?cw:cs); };
const N_r16inde4=x=>x.p/x.q;
/* slitting: the strip's thickness to the work of cutting it over a length, τt²/4 a metre, the triangle under force against travel */
const F_r16inde4_slit=(p,x)=>qm(qm(x,x),Q(300*p.L,4)),
  W_r16inde4_slit=(p,x)=>V_r16inde4(F_r16inde4_slit(p,x),'joules',[[qm(qm(x,x),Q(300*p.L)),'the peak force is multiplied by the whole thickness, as if the knife pushed at its peak all the way'],[qm(qm(x,x),Q(300*p.L,2)),'the force is taken to fall to nothing only when the knife is through, a triangle over the whole thickness'],[qm(x,Q(300*p.L,4)),'the thickness is not squared, as if twice the thickness took twice the work'],[qm(qm(x,x),Q(300000*p.L,4)),'the millimetres are not turned into metres']]);
T('16·inde4.slit','16·inde4','millimetres','joules','the slitting technique',
  (q,c)=>qm(q.v,Q(2)).q===1&&N_r16inde4(q.v)>=0.5&&N_r16inde4(q.v)<=10?C_r16inde4([1,2,3,4,5,10,20].map(L=>({L})),F_r16inde4_slit,W_r16inde4_slit,'joules',q):null,
  p=>'that is the thickness of a mild steel strip, shear strength 300 newtons a square millimetre, slit by a pair of round knives along '+p.L+' m; for each metre of cut the force rises evenly to the shear strength times the thickness and falls to nothing at half the thickness: find the work in joules',
  F_r16inde4_slit,W_r16inde4_slit);
/* slitting: the work for a metre of cut to the cutting power, times the cut lines and the line speed */
const F_r16inde4_lines=(p,x)=>qm(qm(x,Q(p.n)),p.s),
  W_r16inde4_lines=(p,x)=>V_r16inde4(F_r16inde4_lines(p,x),'watts',[[qm(qm(x,Q(p.n-1)),p.s),'the strips are counted, not the cut lines, which are one more'],[qm(x,p.s),'the work of one cut line is taken for the whole slitter'],[qm(x,Q(p.n)),'the line speed is left out'],[qd(qm(x,Q(p.n)),p.s),'the work is divided by the speed, not multiplied']]);
T('16·inde4.lines','16·inde4','joules','watts','the slitting technique',
  q=>N_r16inde4(q.v)>=1&&N_r16inde4(q.v)<=5000?C_r16inde4([3,5,7,9,11].flatMap(n=>[Q(1),Q(2),Q(3),Q(1,2),Q(3,2)].map(s=>({n,s}))),F_r16inde4_lines,W_r16inde4_lines,'watts',q):null,
  p=>'that is the work to slit one metre of a strip; the slitter cuts it into '+(p.n-1)+' strips with an edge trim each side, so '+p.n+' cut lines, while the strip runs at '+String(N_r16inde4(p.s))+' m/s: find the cutting power in watts',
  F_r16inde4_lines,W_r16inde4_lines);
/* cut-to-length: the work of one cut to the slanted shear's average force, the work over a travel of half the thickness and the blade's fall */
const SH_r16inde4=[[2,6,5,50],[4,3,2,50],[10,5,4,50],[8,6,5,75],[6,11,10,50]];
const F_r16inde4_shear=(p,x)=>qd(x,Q(p.tr,1000)),
  W_r16inde4_shear=(p,x)=>V_r16inde4(F_r16inde4_shear(p,x),'newtons',[[qd(x,Q(p.t,2000)),'the blade is taken as flat, the travel only half the thickness'],[qd(x,Q(p.tr-p.t/2,1000)),'the half thickness is left off the travel'],[qd(x,Q(p.tr+p.t/2,1000)),'the whole thickness is added to the fall'],[qd(x,Q(p.tr)),'the millimetres of travel are not turned into metres']]);
T('16·inde4.shear','16·inde4','joules','newtons','the cut-to-length technique',
  q=>N_r16inde4(q.v)>=10&&N_r16inde4(q.v)<=20000?C_r16inde4(SH_r16inde4.map(([t,a,b,n])=>({t,w:String(a/b),tr:t/2+1000*a/(b*n),n})),F_r16inde4_shear,W_r16inde4_shear,'newtons',q):null,
  p=>'that is the work of one cut across a strip '+p.t+' mm thick and '+p.w+' m wide, by a shear whose blade is slanted 1 in '+p.n+', so it falls '+qs(Q(p.tr-p.t/2))+' mm across the width; the cut ends half a thickness after the blade’s far end meets the strip, and the average force is the work over the whole travel: find it in newtons',
  F_r16inde4_shear,W_r16inde4_shear);
/* progressive-die: the length of a station's cut to its force, length times thickness times shear strength */
const F_r16inde4_die=(p,x)=>qm(x,qm(p.t,Q(300,1000))),
  W_r16inde4_die=(p,x)=>V_r16inde4(F_r16inde4_die(p,x),'kilonewtons',[[qm(x,Q(300,1000)),'the thickness is left out'],[qm(x,qm(p.t,Q(300))),'the newtons are not turned into kilonewtons'],[qm(x,qm(p.t,Q(300,2000))),'only half the thickness is sheared, as if the cracks ended the force'],[qm(x,qm(p.t,Q(300,100))),'the newtons are turned into kilonewtons by a hundred']]);
T('16·inde4.die','16·inde4','millimetres','kilonewtons','the progressive-die technique',
  q=>N_r16inde4(q.v)>=10&&N_r16inde4(q.v)<=2000?C_r16inde4([Q(1),Q(3,2),Q(2),Q(5,2),Q(3)].map(t=>({t})),F_r16inde4_die,W_r16inde4_die,'kilonewtons',q):null,
  p=>'that is the total length of the cuts one station of a progressive die makes in mild steel strip '+String(N_r16inde4(p.t))+' mm thick, shear strength 300 newtons a square millimetre; the force to cut is the length times the thickness times the shear strength: find it in kilonewtons',
  F_r16inde4_die,W_r16inde4_die);
/* fineblanking: the blanking force to the press's force, with the ring and the counterpunch pushing at the same time */
const RC_r16inde4=[[Q(1,2),Q(1,5)],[Q(1,2),Q(1,4)],[Q(2,5),Q(1,5)],[Q(1,3),Q(1,6)],[Q(1,2),Q(1,10)]];
const F_r16inde4_fine=(p,x)=>qm(x,qa(Q(1),qa(p.r,p.c))),
  W_r16inde4_fine=(p,x)=>V_r16inde4(F_r16inde4_fine(p,x),'kilonewtons',[[x,'the press is rated for the blanking alone'],[qm(x,qa(Q(1),p.c)),'the ring’s grip is forgotten'],[qm(x,qa(Q(1),p.r)),'the counterpunch is forgotten']]);
T('16·inde4.fine','16·inde4','kilonewtons','kilonewtons','the fineblanking technique',
  q=>N_r16inde4(q.v)>=10&&N_r16inde4(q.v)<=5000?C_r16inde4(RC_r16inde4.map(([r,c])=>({r,c})),F_r16inde4_fine,W_r16inde4_fine,'kilonewtons',q):null,
  p=>'that is the blanking force of a fineblanking tool; the toolmaker sets the V-ridged ring to press with '+qs(p.r)+' of it and the counterpunch with '+qs(p.c)+' of it, all three at once: find the force the press must give, in kilonewtons',
  F_r16inde4_fine,W_r16inde4_fine);
//@src
S('16·inde4.s_strip','16·inde4','millimetres','a steel strip’s thickness',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' measures a mild steel strip off a master coil at '+AT()+': it is '+n+' mm thick.'}; });
S('16·inde4.s_blank','16·inde4','kilonewtons','a blanking force',()=>{ const n=pk([100,150,200,300,400]), w=pk(WHO); return {v:Q(n),story:w+' works out the blanking force for a gear blank at '+AT()+': '+n+' kilonewtons.'}; });
