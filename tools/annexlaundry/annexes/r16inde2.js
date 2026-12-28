/* 16·inde2 How Do Welding Robots Join a Car Body? (industrial engineering, rung 16). Techniques: spot-heat, heat-input, laser, stir,
   pressed-join. Numbers only from the page: a spot weld of about 10 kA for a fifth of a second (10⁸ A² × 110 µΩ × 0.2 s), resistance falling evenly 150 to 70 µΩ
   (average 110, 2,200 J); an arc of 24 V and 240 A, four fifths reaching the part, 8 mm/s; a 400 mm seam; a laser of 4 kW at 4 m a
   minute; a pressed join's force against stroke, read every 1 mm. Other currents, resistances, speeds, shares, seams and strokes are
   made-up cases said as such.
   New unit: joules a millimetre (heat per length), left again by the seam station (times the seam's length gives joules).
   No link: the stir technique's spindle power is 2π times turns a second times the turning effect, and π is not a rational. */
//@st
const SIB_r16inde2={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can write: SI units as 1.0 to 999.9 with a front part, other units nice (q ≤ 12, p ≤ 60,000) */
const OK_r16inde2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!SIB_r16inde2[b]) continue; const [lo,hi]=SIB_r16inde2[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r16inde2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r16inde2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pick a case whose answer the walk can write and that has three distinct slips; whole answers first */
const C_r16inde2=(cases,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const cs=cases.filter(p=>{ try{ return OK_r16inde2(F(p,q.v),u)&&W(p,q.v).length===3; }catch(e){ return false; } }); if(!cs.length) return null; const cw=cs.filter(p=>F(p,q.v).q===1); return pk(cw.length?cw:cs); };
const N_r16inde2=x=>x.p/x.q;
SING['joules a millimetre']='joule a millimetre';
/* spot-heat: the weld time to the heat, current squared times the average of a resistance falling evenly, times the time */
const RC_r16inde2=[[150,70],[200,100],[120,80],[180,60],[160,40]];
const F_r16inde2_spot=(p,x)=>qm(x,Q(p.I*p.I*(p.a+p.b),2)),
  W_r16inde2_spot=(p,x)=>V_r16inde2(F_r16inde2_spot(p,x),'joules',[[qm(x,Q(p.I*p.I*p.a)),'the starting resistance is used for the whole weld, not its average'],[qm(x,Q(p.I*(p.a+p.b),2000)),'the current is not squared'],[qm(x,Q(p.I*p.I*p.b)),'the end resistance is used for the whole weld'],[qm(x,Q(p.I*p.I*(p.a+p.b),2000000)),'the kiloamps are squared as they stand, not turned into amps first']]);
T('16·inde2.spot','16·inde2','seconds','joules','the spot-heat technique',
  q=>N_r16inde2(q.v)>=0.05&&N_r16inde2(q.v)<=2?C_r16inde2(RC_r16inde2.flatMap(([a,b])=>[8,9,10,12].map(I=>({a,b,I}))),F_r16inde2_spot,W_r16inde2_spot,'joules',q):null,
  p=>'that is the weld time of a spot weld through two sheets, a steady '+p.I+' kA flowing while the resistance falls evenly from '+p.a+' to '+p.b+' µΩ as the contact softens; the heat is the integral of current squared times resistance over the time: find the heat in joules',
  F_r16inde2_spot,W_r16inde2_spot);
/* heat-input: an arc's power to heat per length, power times the share reaching the part over the travel speed */
const F_r16inde2_arc=(p,x)=>qd(qm(x,p.e),Q(p.s)),
  W_r16inde2_arc=(p,x)=>V_r16inde2(F_r16inde2_arc(p,x),'joules a millimetre',[[qd(x,Q(p.s)),'the whole arc power is taken to reach the part'],[qd(qm(x,qa(Q(1),qn(p.e))),Q(p.s)),'the share lost is used instead of the share reaching the part'],[qm(qm(x,p.e),Q(p.s)),'the power is multiplied by the speed, not divided'],[qm(x,p.e),'the travel speed is left out']]);
T('16·inde2.arc','16·inde2','watts','joules a millimetre','the heat-input technique',
  q=>N_r16inde2(q.v)>=500&&N_r16inde2(q.v)<=20000?C_r16inde2([[Q(4,5),'four fifths'],[Q(3,4),'three quarters'],[Q(7,10),'seven tenths']].flatMap(([e,t])=>[4,5,6,8,10,12,16,20].map(s=>({e,t,s}))),F_r16inde2_arc,W_r16inde2_arc,'joules a millimetre',q):null,
  p=>'that is the power of a welding arc, voltage times current, of which '+p.t+' reaches the part, and the torch travels along the seam at '+p.s+' mm/s; heat per length is the power reaching the part over the travel speed: find it in joules a millimetre',
  F_r16inde2_arc,W_r16inde2_arc);
/* laser: absorbed power to heat per length, the travel given in metres a minute and turned to millimetres a second first */
const F_r16inde2_beam=(p,x)=>qd(x,Q(1000*p.m,60)),
  W_r16inde2_beam=(p,x)=>V_r16inde2(F_r16inde2_beam(p,x),'joules a millimetre',[[qd(x,Q(p.m)),'the metres a minute are used as if they were millimetres a second'],[qd(x,Q(1000*p.m)),'the minutes are not turned into seconds'],[qd(x,Q(p.m,60)),'the metres are not turned into millimetres']]);
T('16·inde2.beam','16·inde2','watts','joules a millimetre','the laser technique',
  q=>N_r16inde2(q.v)>=500&&N_r16inde2(q.v)<=20000?C_r16inde2([2,3,4,5,6,8,10,12].map(m=>({m})),F_r16inde2_beam,W_r16inde2_beam,'joules a millimetre',q):null,
  p=>'that is the power a laser seam absorbs, its focused spot carried along the seam at '+p.m+' metres a minute; heat per length is the absorbed power over the travel speed in millimetres a second: find it in joules a millimetre',
  F_r16inde2_beam,W_r16inde2_beam);
/* heat-input: heat per length to the seam's total, the integral along a seam welded steadily */
const F_r16inde2_seam=(p,x)=>qm(x,Q(p.L)),
  W_r16inde2_seam=(p,x)=>V_r16inde2(F_r16inde2_seam(p,x),'joules',[[qd(x,Q(p.L)),'the heat per length is divided by the length'],[qm(x,Q(p.L,1000)),'the seam is taken in metres against joules a millimetre'],[qm(x,Q(p.L,2)),'the seam’s total is taken as a triangle, half the steady product'],[qa(x,Q(p.L)),'the length is added, not multiplied']]);
T('16·inde2.seam','16·inde2','joules a millimetre','joules','the heat-input technique',
  q=>N_r16inde2(q.v)<1||N_r16inde2(q.v)>2000?null:C_r16inde2([100,150,200,250,300,400,500,600,800].map(L=>({L})),F_r16inde2_seam,W_r16inde2_seam,'joules',q),
  p=>'that is the heat per length a weld lays along a seam '+p.L+' mm long, held steady from end to end; the seam’s total heat is the integral of the heat per length along it: find the total in joules',
  F_r16inde2_seam,W_r16inde2_seam);
/* pressed-join: a force rising evenly to its peak over the stroke, the work the triangle under it, kN times mm = J */
const F_r16inde2_join=(p,x)=>qm(x,Q(p.s,2)),
  W_r16inde2_join=(p,x)=>V_r16inde2(F_r16inde2_join(p,x),'joules',[[qm(x,Q(p.s)),'the peak force times the stroke is taken as the work'],[qm(x,Q(500*p.s)),'kilonewtons times millimetres are taken as kilojoules'],[qm(x,Q(p.s,4)),'the triangle is halved twice']]);
T('16·inde2.join','16·inde2','kilonewtons','joules','the pressed-join technique',
  q=>N_r16inde2(q.v)>=1&&N_r16inde2(q.v)<=200?C_r16inde2([2,3,4,5,6,8].map(s=>({s})),F_r16inde2_join,W_r16inde2_join,'joules',q):null,
  p=>'that is the peak force a press on a robot’s wrist reaches as it clinches two sheets, the force rising evenly from nothing over a stroke of '+p.s+' mm; the work of the join is the area under force against stroke, and a kilonewton times a millimetre is a joule: find the work in joules',
  F_r16inde2_join,W_r16inde2_join);
//@src
S('16·inde2.s_spot','16·inde2','seconds','a spot weld’s time',()=>{ const c=pk([[Q(1,5),'0.2'],[Q(1,4),'0.25'],[Q(1,10),'0.1'],[Q(3,10),'0.3']]), w=pk(WHO); return {v:c[0],story:w+' sets a weld head on a body line at '+AT()+' to pass its current for '+c[1]+' seconds.'}; });
S('16·inde2.s_arc','16·inde2','watts','an arc’s power',()=>{ const c=pk([[20,200],[24,240],[25,200],[30,200],[20,150]]), w=pk(WHO); return {v:Q(c[0]*c[1]),story:w+' sets a welding robot at '+AT()+' to '+c[0]+' volts and '+c[1]+' amps, an arc of '+(c[0]*c[1]).toLocaleString('en-US')+' watts.'}; });
S('16·inde2.s_press','16·inde2','kilonewtons','a clinching press',()=>{ const n=pk([20,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' reads the peak of a clinching press’s force at '+AT()+': '+n+' kilonewtons.'}; });
