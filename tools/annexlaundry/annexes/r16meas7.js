/* 16·meas7 How Do You Measure Surface Tension and Wetting? (measuring instruments, rung 16). Techniques: ring, plate,
   hanging-drop, meeting-angle, advancing. Numbers only from the page: a ring 60 mm round, its wall two faces, so the pull over
   0.120 m (9.39 mN to 78.3 mN/m), times the table's factor 0.930; a plate 19.9 mm wide and 0.1 mm thick, wetted round 40.0 mm,
   no factor (72.8 × 0.040 = 2.91 mN); advancing 118°, drawing back 92°, a gap of 26°. Other rings, factors, plates, pulls and
   angles are made-up cases.
   New unit: millinewtons a metre, the skin's pull on each metre of edge, as the page reads it. The live web has newtons a metre for
   the same quantity, but skin pulls such as 0.0728 N/m are not simple fractions the walk can carry, so the millinewton size is its own
   unit, as millimetres stand beside metres; the walk back to millinewtons leads out of it.
   The hanging-drop link is its curved skin's push, 2γ over r on a ball (in kilopascals); the
   drop's own reading is not linked (g = 9.81 and the shape length's square root give no simple fraction). No link: the meeting-angle
   technique (its reading is an angle judged above or below 90 degrees, and the balance behind it needs rung 21's cos). */
//@nl
const W_r16meas7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* advancing: the angle gap is the advancing angle less the drawing-back angle */
nl('16·meas7.gap',{cite:'the advancing technique',mk:()=>({b:pick([92,60,45,30,20,15])}),
  say:(p,x,nm)=>'a drop grown through a needle on a coated plate holds its edge until it moves out at '+nm+' degrees, and drawn back holds it until it moves in at '+p.b+' degrees; give the angle gap, in degrees',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.b&&n<180?Q(n-p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16meas7(Q(n-p.b),[['the two angles are added',n+p.b],['the two angles are averaged, as for a resting drop',Q(n+p.b,2)],['the drawing-back angle is given as the gap',p.b],['the advancing angle is given as the gap',n]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.b+' = '+r});
sd('16·meas7.angles','16·meas7','advancing angles in degrees',()=>pick([118,110,150,105,120,98,135,75,60]));
//@st
const OK_r16meas7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],watts:[-9,9],'watt-hours':[0,9],hertz:[0,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r16meas7=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16meas7(v,u)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r16meas7=a=>a.p/a.q;
const D_r16meas7=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
SING['millinewtons a metre']='millinewton a metre';
/* ring: the greatest pull over twice the ring's length, times the table's factor */
T('16·meas7.ring','16·meas7','millinewtons','millinewtons a metre','the ring technique',
  q=>{ if(F_r16meas7(q.v)>40||F_r16meas7(q.v)<1) return null; const k=pk([[60,Q(93,100)],[60,Q(47,50)],[40,Q(24,25)],[50,Q(93,100)],[80,Q(47,50)]].filter(([C,f])=>OK_r16meas7(qd(qm(qm(q.v,f),Q(1000)),Q(2*C)),'millinewtons a metre'))); return k?{C:k[0],f:k[1]}:null; },
  p=>'that is the greatest pull a flame-cleaned platinum ring '+p.C+' mm round feels before the wall of liquid it lifts tears away, and the wall has a face inside the ring and one outside; the table’s factor for this ring and liquid is '+D_r16meas7(p.f)+': find the skin’s pull, in millinewtons a metre',
  (p,x)=>qd(qm(qm(x,p.f),Q(1000)),Q(2*p.C)),
  (p,x)=>V_r16meas7(qd(qm(qm(x,p.f),Q(1000)),Q(2*p.C)),'millinewtons a metre',[[qd(qm(qm(x,p.f),Q(1000)),Q(p.C)),'only one face of the wall is counted'],[qd(qm(x,Q(1000)),Q(2*p.C)),'the table’s factor is left out'],[qd(qd(qm(x,Q(1000)),Q(2*p.C)),p.f),'the plain rule is divided by the factor, not multiplied'],[qd(qm(x,p.f),Q(2*p.C)),'the ring’s length is left in millimetres']]));
/* plate: the steady pull over the wetted length round the plate, twice width plus thickness, no factor */
T('16·meas7.plate','16·meas7','millinewtons','millinewtons a metre','the plate technique',
  q=>{ if(F_r16meas7(q.v)>20||F_r16meas7(q.v)<0.5) return null; const k=pk([[Q(199,10),40],[Q(249,10),50],[Q(99,10),20],[Q(149,10),30]].filter(([w,P])=>OK_r16meas7(qd(qm(q.v,Q(1000)),Q(P)),'millinewtons a metre'))); return k?{w:k[0],P:k[1]}:null; },
  p=>'that is the steady pull on a thin roughened platinum plate '+D_r16meas7(p.w)+' mm wide and 0.1 mm thick, hung edge down from a balance with its lower edge at the flat surface and wetted on both faces and both ends: find the skin’s pull, in millinewtons a metre',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.P)),
  (p,x)=>V_r16meas7(qd(qm(x,Q(1000)),Q(p.P)),'millinewtons a metre',[[qd(qm(x,Q(1000)),Q(p.P/2)),'only one face and one end are counted'],[qd(qm(qm(x,Q(93,100)),Q(1000)),Q(p.P)),'the ring’s table factor is applied to the plate'],[qd(x,Q(p.P)),'the wetted length is left in millimetres'],[qm(x,Q(p.P,1000)),'the pull is multiplied by the wetted length']]));
/* hanging-drop: a skin curved as a ball of radius r pushes inward with 2γ over r; millinewtons a metre over millimetres give pascals, a thousandth of a kilopascal */
T('16·meas7.push','16·meas7','millinewtons a metre','kilopascals','the hanging-drop technique',
  q=>{ if(F_r16meas7(q.v)>200||F_r16meas7(q.v)<5) return null; const r=pk([Q(1,10),Q(1,20),Q(1,100),Q(1,50),Q(1,5),Q(1,25)].filter(r=>OK_r16meas7(qd(qm(q.v,Q(2)),qm(r,Q(1000))),'kilopascals'))); return r?{r}:null; },
  p=>'that is the skin’s pull at the surface of a tiny drop curved like a ball '+D_r16meas7(p.r)+' mm in radius, and a skin curved as a ball pushes inward with twice its pull over the radius: find the extra pressure inside the drop, in kilopascals',
  (p,x)=>qd(qm(x,Q(2)),qm(p.r,Q(1000))),
  (p,x)=>V_r16meas7(qd(qm(x,Q(2)),qm(p.r,Q(1000))),'kilopascals',[[qd(x,qm(p.r,Q(1000))),'the 2 is left out, as for a skin curved one way only'],[qd(qm(x,Q(4)),qm(p.r,Q(1000))),'the diameter’s 2 is taken in as well, giving 4 over the radius'],[qd(qm(x,Q(2)),p.r),'the answer in pascals is read as kilopascals'],[qd(qm(x,Q(2)),qm(p.r,Q(1000000))),'the radius is turned into metres twice']]));
//@src
S('16·meas7.s_plate','16·meas7','millinewtons','a plate in rinse water',()=>{ const n=pk([[29,10],[6,5],[9,5],[12,5],[2,1],[8,5]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' hangs a thin platinum plate in a dish of rinse water at '+AT()+': the balance feels a pull of '+(n[0]/n[1])+' millinewtons.'}; });
S('16·meas7.s_ring','16·meas7','millinewtons','a ring pulled through a surface',()=>{ const n=pk([[48,5],[6,1],[9,1],[36,5],[12,1]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' lifts a platinum ring up through a water surface at '+AT()+': the greatest pull reads '+(n[0]/n[1])+' millinewtons.'}; });
