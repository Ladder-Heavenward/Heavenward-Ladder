/* 17·mech5 How Long Will a Bearing Last? (mechanical, rung 17). Techniques: bush, film, running-curve, life, one-load,
   unsupported-area, throttle, groove. Numbers only from the page: a bush's pressure is load over length times width (2,000 N on
   25 by 25 mm, 3.2 MPa), its wear in proportion to load and distance, so halving the load doubles the life; oil drag μU/c (μ = 0.01,
   gap 0.03 mm); tenth-fail life (C/P)³ million turns, 14/1.4 gives 1,000, double the load an eighth the life; one load P = 0.56F_r + 1.6F_a
   once F_a/F_r passes e = 0.3; packing pressure p·D²/(D² − d²), 20 and 8 mm; n knife edges leak as one over √n, 4 edges half, 16 a quarter;
   squeeze (section − depth)/section, 10 to 30 per cent. Other sizes, oils, gaps and loads are cases.
   No link: the bearing number (r/c)²μN/P and the friction share 2π²S carry π; the rub speed πdN and pv carry π; the running curve is
   read as a shape, not a number; the 10/3 power for rollers is never exact. */
//@nl
const W3_r17mech5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* life: the rated load over the load carried, cubed, is the tenth-fail life in millions of turns */
nl('17·mech5.life',{cite:'the life technique',mk:()=>({}),
  say:(p,x,nm)=>'a ball bearing’s rated load is '+nm+' times the load it carries; its tenth-fail life is that ratio cubed, in millions of turns: give the life, in millions of turns',
  f:x=>qpos(x)&&x.q<=2&&qlt(Q(1),x)&&qlt(x,Q(10))?qm(x,qm(x,x)):null,
  w:x=>W3_r17mech5(qm(x,qm(x,x)),[['the ratio is squared, not cubed',qm(x,x)],['the life is taken in step with the ratio',x],['the ratio is tripled, not cubed',qm(x,Q(3))],['the roller power is rounded to 4',qm(qm(x,x),qm(x,x))]]),
  ln:(x,p,r)=>'L = (C/P)³ = '+qs(x)+'³ = '+r});
/* throttle: a row of n knife edges leaks as one gap over √n, so cutting the leak by a factor k takes k² edges */
nl('17·mech5.edges',{cite:'the throttle technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of knife edges round a fast shaft leaks as one edge over the root of how many there are, each taking an equal share of the drop in pressure squared; the leak is to be cut by a factor of '+nm+' from one edge’s: give how many edges it takes',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=31?Q(k*k):null; },
  w:x=>{ const k=wh(x); return W3_r17mech5(Q(k*k),[['the edges are taken to cut the leak in step, one edge for each time',k],['the factor is doubled, not squared',2*k],['one edge more than the square is counted, for the first gap',k*k+1],['the factor is cubed',k*k*k]]); },
  ln:(x,p,r)=>'n = k² = '+qs(x)+'² = '+r});
sd('17·mech5.ratios','17·mech5','load ratios and leak factors',()=>pick([2,3,4,5,Q(5,2),Q(3,2),6,8,10]));
//@st
const OK_r17mech5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17mech5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17mech5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r17mech5=a=>a.p/a.q;
const G3_r17mech5=(f,w,u)=>q=>{ const r=f(q.v); return OK_r17mech5(r,u)&&V_r17mech5(r,u,w(q.v)).length>=3; };
/* bush: newtons on a plain bush to its pressure, load over length times width (N/mm² = MPa) */
T('17·mech5.bush','17·mech5','newtons','megapascals','the bush technique',
  q=>{ const C=pk([[25,25],[20,20],[30,25],[40,25],[50,40],[20,25]].filter(([l,d])=>F_r17mech5(q.v)<=50000&&G3_r17mech5(x=>qd(x,Q(l*d)),x=>[[qd(x,Q(l)),''],[qd(x,Q(l+d)),''],[qd(x,Q(2*l*d)),'']],'megapascals')(q))); return C?{l:C[0],d:C[1]}:null; },
  p=>'that is the load on a plain bronze bush '+p.d+' mm across and '+p.l+' mm long; its pressure is the load over its shadow area, length times width, and a newton a square millimetre is a megapascal: find the pressure, in megapascals',
  (p,x)=>qd(x,Q(p.l*p.d)),
  (p,x)=>V_r17mech5(qd(x,Q(p.l*p.d)),'megapascals',[[qd(x,Q(p.l)),'the width is left out of the area'],[qd(x,Q(p.l+p.d)),'the length and width are added, not multiplied'],[qd(x,Q(2*p.l*p.d)),'the load is shared over two faces']]));
/* bush: hours a bush lasts to the hours at k times the load, wear in step with the load */
T('17·mech5.wear','17·mech5','hours','hours','the bush technique',
  q=>{ const k=pk([Q(2),Q(3),Q(4),Q(1,2),Q(3,2)].filter(k=>F_r17mech5(q.v)<=60000&&G3_r17mech5(x=>qd(x,k),x=>[[qd(x,qm(k,qm(k,k))),''],[qm(x,k),''],[qd(x,qm(k,k)),'']],'hours')(q))); return k?{k}:null; },
  p=>'that is how long a plain bush lasts before its face wears to the limit; the depth worn grows in step with its pressure and the distance slid, and its load is multiplied by '+qs(p.k)+' at the same speed: find how long it lasts then, in hours',
  (p,x)=>qd(x,p.k),
  (p,x)=>V_r17mech5(qd(x,p.k),'hours',[[qd(x,qm(p.k,qm(p.k,p.k))),'the ball bearing’s cube rule is used for a plain bush'],[qm(x,p.k),'more load is taken to give more life'],[qd(x,qm(p.k,p.k)),'the wear is taken to grow as the load squared']]));
/* life: hours of tenth-fail life of a ball bearing to the hours at k times the load, (C/P)³ */
T('17·mech5.load','17·mech5','hours','hours','the life technique',
  q=>{ const k=pk([Q(2),Q(1,2),Q(3,2),Q(5,4),Q(3)].filter(k=>F_r17mech5(q.v)<=60000&&G3_r17mech5(x=>qd(x,qm(k,qm(k,k))),x=>[[qd(x,k),''],[qd(x,qm(k,k)),''],[qm(x,qm(k,qm(k,k))),'']],'hours')(q))); return k?{k}:null; },
  p=>'that is the tenth-fail life of a ball bearing, which goes as its rated load over the load it carries, cubed; the load is multiplied by '+qs(p.k)+' at the same turns a minute: find the life then, in hours',
  (p,x)=>qd(x,qm(p.k,qm(p.k,p.k))),
  (p,x)=>V_r17mech5(qd(x,qm(p.k,qm(p.k,p.k))),'hours',[[qd(x,p.k),'the life is taken to fall in step with the load, as a bush’s wear does'],[qd(x,qm(p.k,p.k)),'the ratio is squared, not cubed'],[qm(x,qm(p.k,qm(p.k,p.k))),'the life is multiplied by the cube, not divided']]));
/* one-load: newtons of end load to the one load the life rule takes, 0.56F_r + 1.6F_a once F_a/F_r passes 0.3 */
T('17·mech5.one','17·mech5','newtons','newtons','the one-load technique',
  (q,c)=>{ const r=pk([10,20,25,50,100,200,250,400,500,600,800,1000,1200,1500,2000,2500,3000,4000,5000,6000,8000,10000].filter(r=>F_r17mech5(q.v)>r*3/10&&F_r17mech5(q.v)<r&&G3_r17mech5(x=>qa(Q(r*14,25),qm(x,Q(8,5))),x=>[[qa(Q(r),x),''],[Q(r),''],[qa(Q(r*14,25),x),''],[qm(x,Q(8,5)),'']],'newtons')(q))); return r?{r}:null; },
  p=>'that is the load along the shaft of a ball bearing that also carries '+p.r.toLocaleString('en-US')+' N across it; the end load is more than 0.3 of the load across, so the one load is 0.56 times the load across plus 1.6 times the end load: find the one load, in newtons',
  (p,x)=>qa(Q(p.r*14,25),qm(x,Q(8,5))),
  (p,x)=>V_r17mech5(qa(Q(p.r*14,25),qm(x,Q(8,5))),'newtons',[[qa(Q(p.r),x),'the two loads are simply added'],[Q(p.r),'the end load is ignored, as if under the maker’s figure'],[qa(Q(p.r*14,25),x),'the end load is not weighted'],[qm(x,Q(8,5)),'the load across is left out']]),{par:1});
/* unsupported-area: megapascals of fluid to the packing's pressure, p·D²/(D² − d²) */
T('17·mech5.pack','17·mech5','megapascals','megapascals','the unsupported-area technique',
  q=>{ const C=pk([[20,8],[20,10],[10,5],[30,10],[30,20],[20,12],[25,15]].filter(([D,d])=>F_r17mech5(q.v)<=2000&&G3_r17mech5(x=>qm(x,Q(D*D,D*D-d*d)),x=>[[x,''],[qm(x,Q(D*D-d*d,D*D)),''],[qm(x,Q(D,D-d)),'']],'megapascals')(q))); return C?{D:C[0],d:C[1]}:null; },
  p=>'that is the pressure of the oil in a press whose piston head is '+p.D+' mm across, with soft packing behind the head round a stem '+p.d+' mm across; the fluid pushes on the whole head and the packing presses back only on the ring left round the stem: find the packing’s pressure, in megapascals',
  (p,x)=>qm(x,Q(p.D*p.D,p.D*p.D-p.d*p.d)),
  (p,x)=>V_r17mech5(qm(x,Q(p.D*p.D,p.D*p.D-p.d*p.d)),'megapascals',[[x,'the packing is taken to carry the fluid’s own pressure'],[qm(x,Q(p.D*p.D-p.d*p.d,p.D*p.D)),'the areas are turned over'],[qm(x,Q(p.D,p.D-p.d)),'the widths are used, not squared as areas']]));
/* film: metres a second of journal face to the oil's drag per square metre, μU/c */
T('17·mech5.film','17·mech5','metres a second','kilopascals','the film technique',
  q=>{ const C=pk([[Q(1,100),3,'0.01'],[Q(1,50),4,'0.02'],[Q(3,100),5,'0.03'],[Q(1,100),2,'0.01'],[Q(1,25),4,'0.04']].filter(([m,c])=>F_r17mech5(q.v)<=40&&G3_r17mech5(x=>qm(x,qd(m,Q(c,100))),x=>[[qm(x,qd(m,Q(c,100000))),''],[qm(x,qd(m,Q(c*10))),''],[qm(qm(x,x),qd(m,Q(c,100))),'']],'kilopascals')(q))); return C?{m:C[0],c:C[1],s:C[2]}:null; },
  p=>'that is the face speed of a journal turning in a shell with a gap of 0.0'+p.c+' mm all round, filled with oil of viscosity '+p.s+' kg a metre a second; the drag on each square metre of film is the viscosity times the sliding speed over the gap: find it, in kilopascals',
  (p,x)=>qm(x,qd(p.m,Q(p.c,100))),
  (p,x)=>V_r17mech5(qm(x,qd(p.m,Q(p.c,100))),'kilopascals',[[qm(x,qd(p.m,Q(p.c,100000))),'the pascals are taken as kilopascals'],[qm(x,qd(p.m,Q(p.c*10))),'the gap in millimetres is put in as metres'],[qm(qm(x,x),qd(p.m,Q(p.c,100))),'the speed is squared, as in a drag of the air']]));
/* groove: millimetres of an O-ring's section to its squeeze in a groove of depth g, as a percent of the section */
T('17·mech5.ring','17·mech5','millimetres','percent','the groove technique',
  (q,c)=>{ const g=pk([Q(14,5),Q(3),Q(2),Q(5,2),Q(4),Q(6),Q(9,2)].filter(g=>{ const s=qd(qa(q.v,qn(g)),q.v), f=F_r17mech5(s); return f>=0.1&&f<=0.3&&G3_r17mech5(x=>qm(s,Q(100)),x=>[[qd(qm(g,Q(100)),x),''],[qd(qm(qa(x,qn(g)),Q(100)),g),''],[qm(qa(x,qn(g)),Q(10)),'']],'percent')(q); })); return g?{g}:null; },
  p=>'that is the section of a rubber O-ring set in a groove '+String(p.g.p/p.g.q)+' mm deep; its squeeze is how much the groove flattens it, as a share of its section: find the squeeze, in percent',
  (p,x)=>qm(qd(qa(x,qn(p.g)),x),Q(100)),
  (p,x)=>V_r17mech5(qm(qd(qa(x,qn(p.g)),x),Q(100)),'percent',[[qd(qm(p.g,Q(100)),x),'the depth is given as a share of the section, not the flattening'],[qd(qm(qa(x,qn(p.g)),Q(100)),p.g),'the flattening is taken over the depth, not the section'],[qm(qa(x,qn(p.g)),Q(10)),'the flattening in millimetres is read as tenths']]),{par:1});
//@src
S('17·mech5.s_roll','17·mech5','newtons','a conveyor roller',()=>{ const n=pk([1000,1200,1500,2000,2500,3000]), w=pk(WHO); return {v:Q(n),story:w+' weighs up the load on a conveyor roller’s shaft at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
S('17·mech5.s_life','17·mech5','hours','a bearing’s life',()=>{ const n=pk([8000,12000,16000,20000,24000]), w=pk(WHO); return {v:Q(n),story:w+' looks up a pulley bearing’s tenth-fail life at '+AT()+': '+n.toLocaleString('en-US')+' hours.'}; });
