/* 15·chme3 How Long Does a Filter Take to Fill With Cake? (chemical engineering, rung 15). Techniques: cake-and-cloth, leaf,
   filter-press, drum. Numbers only from the page: the leaf at 50 kPa, k/2 = 40,000 s per m² and b = 1,000 s per m (150 s at 0.05 and
   500 s at 0.10 m³/m²); the press at 500 kPa, ten times the pressure, k/2 = 4,000 and b = 100; the drum's leaf, k/2 = 2,000 and b = 100,
   200 kg of solids a cubic metre of filtrate, a third dipped, 30 turns an hour, forming 40 s; the press slurry leaves about 50 kg a cubic
   metre. Cloth areas, other pressures and other dipped shares are made-up cases.
   No station for the press's best batch (v from the cake part equal to the turnaround needs a square root, exact only for rare
   turnarounds) nor for the drum's filtrate a turn (a quadratic's root); the cake-and-cloth station walks the same area rule forwards. */
//@st
const SIB_r15chme3={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can write: SI units as 1.0 to 999.9 with a front part, other units nice (q ≤ 12, p ≤ 60,000) */
const OK_r15chme3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!SIB_r15chme3[b]) continue; const [lo,hi]=SIB_r15chme3[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r15chme3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r15chme3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const C_r15chme3=(cases,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const cs=cases.filter(p=>{ try{ return OK_r15chme3(F(p,q.v),u)&&W(p,q.v).length===3; }catch(e){ return false; } }); if(!cs.length) return null; const cw=cs.filter(p=>F(p,q.v).q===1); return pk(cw.length?cw:cs); }; /* whole answers first, so the walk can go on from them */
/* cake-and-cloth: filtrate passed through A m² of cloth to the time, the area under k v + b, (k/2)v² + b v with v = V/A */
const KB_r15chme3=[{k:4000,b:100,t:'a filter press run at 500 kPa, whose leaf test gives k/2 = 4,000 s per m² and b = 100 s per m'},{k:2000,b:100,t:'a drum filter’s cloth at its suction, whose leaf test gives k/2 = 2,000 s per m² and b = 100 s per m'},{k:40000,b:1000,t:'a cloth at 50 kPa, whose leaf test gives k/2 = 40,000 s per m² and b = 1,000 s per m'}];
const F_r15chme3_time=(p,x)=>{ const v=qd(x,Q(p.A)); return qa(qm(Q(p.k),qm(v,v)),qm(Q(p.b),v)); },
  W_r15chme3_time=(p,x)=>{ const v=qd(x,Q(p.A)); return V_r15chme3(F_r15chme3_time(p,x),'seconds',[[qm(Q(p.k),qm(v,v)),'the cloth’s part is left out'],[qa(qm(Q(2*p.k),qm(v,v)),qm(Q(p.b),v)),'the time per filtrate at the end is used for all of it, not the area under the line'],[qa(qm(Q(p.k),v),qm(Q(p.b),v)),'the cake part is not squared, as if twice the filtrate took twice the time'],[qa(qm(Q(p.k),qm(x,x)),qm(Q(p.b),x)),'the cloth’s area is left out, so the filtrate is not taken per square metre'],[qa(qm(Q(p.k,2),qm(v,v)),qm(Q(p.b),v)),'the half is taken twice, k/2 halved again']]); };
T('15·chme3.time','15·chme3','cubic metres','seconds','the cake-and-cloth technique',
  (q,c)=>C_r15chme3(KB_r15chme3.flatMap(z=>[10,20,25,40,50,100,200].map(A=>Object.assign({A},z))),F_r15chme3_time,W_r15chme3_time,'seconds',q),
  p=>'that is the filtrate passed from the start through '+p.A+' m² of '+p.t+'; the time per further filtrate is the straight line k v + b in the filtrate per square metre v already passed, so the time is the area under it, (k/2)v² + b v: find that time in seconds',
  F_r15chme3_time,W_r15chme3_time);
/* cake-and-cloth: each cubic metre of filtrate leaves the same mass of solids, so filtrate to cake */
const F_r15chme3_cake=(p,x)=>qm(x,Q(p.c)),
  W_r15chme3_cake=(p,x)=>V_r15chme3(F_r15chme3_cake(p,x),'kilograms',[[qm(x,Q(1000)),'the filtrate’s own mass, a tonne a cubic metre, is given instead of the solids it leaves'],[qd(x,Q(p.c)),'the filtrate is divided by the solids a cubic metre'],[qa(x,Q(p.c)),'the solids a cubic metre are added, not multiplied'],[qm(x,Q(2*p.c)),'the cake is counted once on each face of the cloth']]);
T('15·chme3.cake','15·chme3','cubic metres','kilograms','the cake-and-cloth technique',
  q=>C_r15chme3([{c:50,t:'a pigment slurry that leaves 50 kg of solids'},{c:200,t:'a heavy mineral slurry that leaves 200 kg of solids'}],F_r15chme3_cake,W_r15chme3_cake,'kilograms',q),
  p=>'that is the filtrate a filter has passed from '+p.t+' on the cloth for each cubic metre of filtrate, the cake thickening in step with the liquid passed: find the mass of solids in the cake, in kilograms',
  F_r15chme3_cake,W_r15chme3_cake);
/* leaf: for a cake that does not squash, k and b scale as one over the pressure, and with them the time for the same filtrate */
const F_r15chme3_press=(p,x)=>qm(x,Q(50,p.P)),
  W_r15chme3_press=(p,x)=>V_r15chme3(F_r15chme3_press(p,x),'seconds',[[qm(x,Q(p.P,50)),'the time is multiplied by the rise in pressure, not divided'],[qm(x,qm(Q(50,p.P),Q(50,p.P))),'the time is taken to fall as the square of the pressure'],[x,'the time is taken not to change with the pressure'],[qd(x,Q(2)),'any rise in pressure is taken to halve the time']]);
T('15·chme3.press','15·chme3','seconds','seconds','the leaf technique',
  q=>C_r15chme3([100,200,250,500].map(P=>({P})),F_r15chme3_press,W_r15chme3_press,'seconds',q),
  p=>'that is the time a leaf test at 50 kPa takes to pass some filtrate through a cake that does not squash; at '+p.P+' kPa both k and b fall to 50/'+p.P+' of themselves, and so does the time for the same filtrate: find the time at '+p.P+' kPa, in seconds',
  F_r15chme3_press,W_r15chme3_press);
/* drum: the drum's speed to the forming time, the dipped share of one turn */
const F_r15chme3_form=(p,x)=>qd(qm(Q(60),p.s),x),
  W_r15chme3_form=(p,x)=>V_r15chme3(F_r15chme3_form(p,x),'seconds',[[qd(Q(60),x),'the whole turn is taken as forming time'],[qm(qm(Q(60),p.s),x),'the turns a minute multiply instead of divide'],[qd(qm(Q(60),qa(Q(1),qn(p.s))),x),'the share out of the slurry is used'],[qd(p.s,x),'the minutes are not changed to seconds']]);
T('15·chme3.form','15·chme3','turns a minute','seconds','the drum technique',
  (q,c)=>qf(q.v)<=60&&C_r15chme3([[Q(1,3),'a third'],[Q(1,4),'a quarter'],[Q(2,5),'two fifths']].map(([s,t])=>({s,t})),F_r15chme3_form,W_r15chme3_form,'seconds',q),
  p=>'that is the speed of a rotary vacuum drum filter with '+p.t+' of its face dipped in the slurry, and each strip forms cake only while it is dipped: find the forming time of each turn, in seconds',
  F_r15chme3_form,W_r15chme3_form);
//@src
S('15·chme3.s_batch','15·chme3','cubic metres','filtrate from a press batch',()=>{ const n=pk([1,2,4,5,8,10]), w=pk(WHO); return {v:Q(n),story:w+' runs one batch of a filter press at '+AT()+' and draws off '+n+' cubic metre'+(n===1?'':'s')+' of filtrate.'}; });
S('15·chme3.s_drum','15·chme3','turns a minute','a drum filter’s speed',()=>{ const c=pk([[Q(1,2),'once every 2 minutes'],[Q(1),'once a minute'],[Q(1,3),'once every 3 minutes'],[Q(2),'twice a minute']]), w=pk(WHO); return {v:c[0],story:w+' sets a rotary vacuum drum filter at '+AT()+' to turn '+c[1]+'.'}; });
S('15·chme3.s_leaf','15·chme3','seconds','a leaf test',()=>{ const n=pk([150,300,500,600]), w=pk(WHO); return {v:Q(n),story:w+' times a leaf test at 50 kPa at '+AT()+': the filtrate takes '+n+' seconds to pass.'}; });
