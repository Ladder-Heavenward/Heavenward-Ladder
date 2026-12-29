/* 21·meas8 How Do You Weigh a Molecule or a Planet? (measuring instruments, rung 21). Techniques: magnet, turn-rate, ringing-disc,
   Kibble, torsion, orbit. Numbers only from the page: at fixed field and voltage r grows as the root of m (44, 45, 46 daltons);
   turn rate qB/(2πm), so m₁/m₂ = f₂/f₁ against carbon-12; a film's mass on a square centimetre is the rate's fall over the disc's
   scale (565 Hz over 56.6), and over the density it is a thickness (aluminium 2.70 g/cm³, 10 µg/cm² ≈ 37 nm); m = U I/(g v), so a
   moving voltage is m g v / I (0.980 V, 0.020 A, 9.8, 0.002 m/s for 1 kg); the spot moves four times the twist times the wall's
   distance (0.173 m over 4 × 5.0 m); G M = 4π²a³/T². Silver's 10.5 and gold's 19.3 g/cm³ are textbook constants; disc scales,
   ion masses and wall distances in links are made-up cases.
   All techniques linked (orbit only as a ratio of pull numbers, since 4π² is not rational). */
//@nl
const W_r21meas8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r21meas8=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* magnet: at a fixed field and voltage the radius goes as the root of the mass */
nl('21·meas8.root',{cite:'the magnet technique',mk:()=>({}),
  say:(p,x,nm)=>'two ions of one charge are bent by the same field after the same voltage, and one is '+nm+' times as heavy as the other; give how many times as large its circle is',
  f:x=>{ const n=wh(x); if(!n||n<4) return null; const s=Math.round(Math.sqrt(n)); return s*s===n?Q(s):null; },
  w:x=>{ const s=Math.round(Math.sqrt(x.p)); return W_r21meas8(Q(s),[['the radius is taken to grow as the mass',x],['the mass is halved, as in the energy’s half',qd(x,Q(2))],['the radius is taken to grow as the square of the mass',qm(x,x)],['the root is taken twice',Math.round(Math.sqrt(s))*Math.round(Math.sqrt(s))===s&&s>1?Math.round(Math.sqrt(s)):null]]); },
  ln:(x,p,r)=>'r goes as √m: √'+qs(x)+' = '+r});
/* orbit: G M = 4π²a³/T², so at one period the pull numbers go as the cube of the distance */
nl('21·meas8.pull',{cite:'the orbit technique',mk:()=>({}),
  say:(p,x,nm)=>'two moons of two planets go round in the same period, one '+nm+' times as far from its planet as the other; give how many times as large that planet’s pull number, G times its mass, is',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(n*n*n):null; },
  w:x=>{ const n=wh(x); return W_r21meas8(Q(n*n*n),[['the pull number is taken to grow as the square of the distance',n*n],['the pull number is taken to grow as the distance',n],['the period’s square is put on the distance too, as a fourth power',n*n*n*n]]); },
  ln:(x,p,r)=>'GM goes as a³ at one period: '+qs(x)+'³ = '+r});
sd('21·meas8.counts','21·meas8','mass and distance ratios',()=>pick([pick([4,9,16,25,36,49,64,81,100]),pick([2,3,4,5])]));
//@st
const B_r21meas8=BigInt, PR_r21meas8=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r21meas8={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r21meas8=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)||v.q>12) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r21meas8){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r21meas8[b]){ P={e,b}; break; } }
  if(!P) return v.p<=60000; const [lo,hi]=BS_r21meas8[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r21meas8(Math.round(v.p)), d=B_r21meas8(v.q); if(k>=0) n*=B_r21meas8(10)**B_r21meas8(k); else d*=B_r21meas8(10)**B_r21meas8(-k); if(n%d!==B_r21meas8(0)) continue; const t=n/d; if(t>=B_r21meas8(10)&&t<B_r21meas8(10000)) return true; } return false; };
const V_r21meas8=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21meas8(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r21meas8=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r21meas8(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?Object.assign({},pk(ok)):null; };
const sub_r21meas8=(a,b)=>qa(a,qn(b)), gt_r21meas8=(a,b)=>a.p*b.q>b.p*a.q;
SING['micrograms a square centimetre']='microgram a square centimetre';
/* turn-rate: two ions of one charge in one field turn at rates inversely as their masses */
const RW_r21meas8=(p,x)=>V_r21meas8(qm(x,Q(12,p.M)),[[qm(x,Q(p.M,12)),'the rates are taken to go as the masses'],[x,'the turn rate is taken to be the same for every mass'],[qm(x,Q(144,p.M*p.M)),'the rates are taken to go as the square of the masses']],'megahertz');
T('21·meas8.turn','21·meas8','megahertz','megahertz','the turn-rate technique',
  q=>PK_r21meas8([{M:4},{M:6},{M:16},{M:24},{M:28},{M:36},{M:48}],(p,x)=>qm(x,Q(12,p.M)),RW_r21meas8,'megahertz',q),
  p=>'that is the turn rate of a carbon-12 ion in a trap’s magnetic field; an ion of the same charge but '+p.M+' daltons is trapped in the same field, and the field cancels in the ratio: find its turn rate in megahertz',
  (p,x)=>qm(x,Q(12,p.M)), RW_r21meas8);
/* ringing-disc: the fall in a disc's rate over its scale is the film's mass on a square centimetre */
const GW_r21meas8=(p,x)=>V_r21meas8(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'the fall is multiplied by the scale'],[qd(x,Q(2*p.k)),'the fall is halved first, as for half a wave across the disc'],[qd(Q(p.k),x),'the scale is set over the fall'],[qd(qm(x,Q(2)),Q(p.k)),'the fall is doubled, as if the film sat on both faces'],[qd(x,Q(10*p.k)),'the scale is read as for ten micrograms']],'micrograms a square centimetre');
T('21·meas8.disc','21·meas8','hertz','micrograms a square centimetre','the ringing-disc technique',
  q=>PK_r21meas8([{k:25},{k:40},{k:50},{k:100}],(p,x)=>qd(x,Q(p.k)),GW_r21meas8,'micrograms a square centimetre',q),
  p=>'that is how far a ringing quartz disc’s rate has fallen as a thin hard film settles on it; the disc’s scale is '+p.k+' Hz for each microgram on a square centimetre: find the film’s mass on a square centimetre, in micrograms',
  (p,x)=>qd(x,Q(p.k)), GW_r21meas8);
/* ringing-disc: a film's mass on a square centimetre over its density is its thickness, 10 nm for each µg/cm² over g/cm³ */
const FW_r21meas8=(p,x)=>V_r21meas8(qd(qm(x,Q(10)),p.r),[[qd(x,p.r),'a power of ten is lost turning centimetres into nanometres'],[qd(qm(x,Q(100)),p.r),'a power of ten too many'],[qm(qm(x,Q(10)),p.r),'the mass is multiplied by the density'],[qd(qm(x,Q(5)),p.r),'the thickness is halved, as if the film were shared by two faces']],'nanometres');
T('21·meas8.film','21·meas8','micrograms a square centimetre','nanometres','the ringing-disc technique',
  q=>PK_r21meas8([{s:'aluminium,',r:Q(27,10)},{s:'a stuff of',r:Q(2)},{s:'a stuff of',r:Q(5,2)},{s:'a stuff of',r:Q(4)},{s:'a stuff of',r:Q(5)},{s:'a stuff of',r:Q(8)}],(p,x)=>qd(qm(x,Q(10)),p.r),FW_r21meas8,'nanometres',q),
  p=>'that is the mass on each square centimetre of a thin hard film of '+p.s+' '+(p.r.p/p.r.q)+' g a cubic centimetre; the thickness is the mass on an area over the density, and a millionth of a centimetre is 10 nm: find the film’s thickness in nanometres',
  (p,x)=>qd(qm(x,Q(10)),p.r), FW_r21meas8);
/* Kibble: the weighing mode's weight B L I = m g, the moving mode's voltage B L v, so U = weight × v / I */
const UW_r21meas8=(p,x)=>V_r21meas8(qm(x,qd(p.v,p.I)),[[qm(x,qd(p.I,p.v)),'the speed and the current are swapped'],[qm(x,qm(p.v,p.I)),'the current is multiplied, not divided'],[qm(x,p.v),'the current is left out'],[qm(x,qd(p.v,qm(p.I,Q(2)))),'the voltage is halved, as for the energy’s half']],'volts');
T('21·meas8.kibble','21·meas8','newtons','volts','the Kibble technique',
  q=>PK_r21meas8([{v:Q(1,500),I:Q(1,50),a:'0.002',b:'0.02'},{v:Q(1,500),I:Q(1,100),a:'0.002',b:'0.01'},{v:Q(1,200),I:Q(1,50),a:'0.005',b:'0.02'},{v:Q(1,1000),I:Q(1,100),a:'0.001',b:'0.01'}],(p,x)=>qm(x,qd(p.v,p.I)),UW_r21meas8,'volts',q),
  p=>'that is the weight a coil balance holds up with '+p.b+' A in its coil, B L I = m g; in its moving mode the same coil runs upright through the same gap at '+p.a+' m/s and makes a voltage B L v, so the magnet’s B L cancels: find that voltage in volts',
  (p,x)=>qm(x,qd(p.v,p.I)), UW_r21meas8);
/* torsion: a spot on a wall D away moves four times the twist times D, the mirror doubling and the swing to the far side doubling */
const SW_r21meas8=(p,x)=>V_r21meas8(qd(x,Q(4*p.D)),[[qd(x,Q(p.D)),'the mirror’s doubling and the swing to the other side are forgotten'],[qd(x,Q(2*p.D)),'the swing to the other side is forgotten'],[qd(qm(x,Q(4)),Q(p.D)),'the four is put on top']],'radians');
T('21·meas8.twist','21·meas8','metres','radians','the torsion technique',
  q=>PK_r21meas8([{D:2},{D:5},{D:10}],(p,x)=>qd(x,Q(4*p.D)),SW_r21meas8,'radians',q),
  p=>'that is how far a laser spot moves on a wall '+p.D+' m from a torsion balance’s mirror when the large balls are swung to the other side; a mirror turns its beam by twice its own turn, and the swing reverses the twist: find the twist in radians',
  (p,x)=>qd(x,Q(4*p.D)), SW_r21meas8);
//@src
S('21·meas8.s_mass','21·meas8','newtons','a test mass’s weight',()=>{ const n=pk([5,10,20,49,98]), w=pk(WHO); return {v:Q(n),story:w+' sets a test mass on a coil balance at '+AT()+': its weight there is '+n+' newtons.'}; });
S('21·meas8.s_fall','21·meas8','hertz','a disc’s fall in rate',()=>{ const n=pk([100,200,250,400,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' watches a quartz disc in a coating chamber at '+AT()+': its rate has fallen '+n+' hertz.'}; });
