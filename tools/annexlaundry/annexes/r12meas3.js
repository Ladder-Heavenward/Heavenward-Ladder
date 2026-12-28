/* 12·meas3 How Does a Load Cell Weigh a Truck or a Grain? (measuring instruments, rung 12). Techniques: load-cell, summing, holding,
   check-weigh, classes. Numbers only from the page: gauge factor about 2, stretch 1/1000 at full load, 350 Ω gauges move 0.7 Ω,
   10 V supply gives 20 mV, rated 2 mV per V; a 60 t range in steps of 20 kg is three thousand steps; built-in 100 g needs 400 mA, the dye
   0.1 mA, 25 mg; belt 0.30 m, bag 0.20 m, 0.50 m/s, 0.2 s; 500 g marked, 15 g allowed shortfall, none under 470 g; reference, test,
   test, reference: b − a = half of (B1 + B2) − (A1 + A2). Other stretches, capacities, built-in weights, belts and shortfalls are
   made-up cases of the same rules.
   No link: the classes technique's grading (each class's allowed error is read off a table, not worked from an amount; its
   drift-cancelling comparison is linked). */
//@nl
const D_r12meas3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!qpos(q)||!sm(q)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* summing: a weighbridge's range shown in steps of s kilograms */
nl('12·meas3.steps',{cite:'the summing technique',mk:()=>({s:pick([20,50,100])}),
  say:(p,x,nm)=>'the weighing box of a weighbridge shows its range of '+nm+' tonnes in steps of '+p.s+' kg; give how many steps it shows',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n*1000%p.s===0&&n*1000/p.s<=999?Q(n*1000/p.s):null; },
  w:(x,p)=>D_r12meas3(Q(x.p*1000/p.s),[['the tonnes are not turned into kilograms',qm(x,Q(1,p.s))],['a tonne is taken as 100 kg',qm(x,Q(100,p.s))],['the step is taken as a tonne’s worth of steps',qm(x,Q(p.s))],['the steps are counted from both ends of the range',Q(x.p*2000/p.s)]]),
  ln:(x,p,r)=>qs(x)+' × 1000 ÷ '+p.s+' = '+r});
/* classes: reference, test, test, reference; the test readings less the reference readings, halved */
nl('12·meas3.drift',{cite:'the classes technique',mk:()=>({}),
  say:(p,x,nm)=>'a comparator reads a reference mass, the test mass twice, then the reference again, while its zero drifts steadily; the two test readings add to '+nm+' micrograms more than the two reference readings; give how much heavier the test mass is, in micrograms',
  f:x=>qpos(x)&&x.q===1&&x.p<=999?qm(x,Q(1,2)):null,
  w:x=>D_r12meas3(qm(x,Q(1,2)),[['the sum is not halved',x],['the sum is shared over all four readings',qm(x,Q(1,4))],['the sum is doubled',qm(x,Q(2))]]),
  ln:(x,p,r)=>'b − a = ½ · '+qs(x)+' = '+r});
/* load-cell: a cell's output at full load over its supply, its rated output in millivolts a volt */
nl('12·meas3.rated',{cite:'the load-cell technique',mk:()=>({V:pick([5,10,12])}),
  say:(p,x,nm)=>'a load cell’s bridge gives '+nm+' millivolts at its full load on a '+p.V+' V supply; give its rated output, in millivolts for each volt of supply',
  f:(x,p)=>qpos(x)&&x.q===1&&x.p<=999?qm(x,Q(1,p.V)):null,
  w:(x,p)=>D_r12meas3(qm(x,Q(1,p.V)),[['the output is multiplied by the supply',qm(x,Q(p.V))],['the supply is left out',x],['the output is shared over the four arms as well',qm(x,Q(1,4*p.V))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.V+' = '+r});
sd('12·meas3.counts','12·meas3','tonnes of range, micrograms and millivolts',()=>pick([pick([10,12,15,18,20,30,40,60]),pick([8,12,20,24,30,36])]));
//@st
const OK_r12meas3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12meas3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12meas3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r12meas3=a=>a.p/a.q;
/* load-cell: a gauge's resistance to how far it moves at full load, twice the stretch as a share */
T('12·meas3.gauge','12·meas3','ohms','ohms','the load-cell technique',
  q=>{ const f=F_r12meas3(q.v); if(f<10||f>100000) return null; const s=pk([[1000,'a thousandth'],[2000,'half a thousandth'],[500,'two thousandths']].filter(s=>OK_r12meas3(qm(q.v,Q(2,s[0])),'ohms'))); return s?{s:s[0],w:s[1]}:null; },
  p=>'that is the resistance of a foil stretch gauge glued to the thin part of a load cell, which at full load stretches by '+p.w+' of its length; the gauge’s resistance changes by about twice its stretch, as a share: find how many ohms it moves',
  (p,x)=>qm(x,Q(2,p.s)),
  (p,x)=>V_r12meas3(qm(x,Q(2,p.s)),'ohms',[[qm(x,Q(1,p.s)),'the gauge factor of 2 is left out'],[qm(x,Q(8,p.s)),'all four arms’ changes are put on one gauge'],[qm(x,Q(2000,p.s)),'the stretch is taken in thousandths and the thousand left in'],[qm(x,Q(1,2*p.s)),'the stretch is halved instead of doubled']]));
/* load-cell: a cell's output to the load, in proportion: 20 mV (2 mV per V on 10 V) at its full load */
T('12·meas3.load','12·meas3','millivolts','kilograms','the load-cell technique',
  q=>{ if(F_r12meas3(q.v)>20) return null; const c=pk([50,100,200,500].filter(c=>OK_r12meas3(qm(q.v,Q(c,20)),'kilograms'))); return c?{c}:null; },
  p=>'that is the output of a load cell rated at 2 mV for each volt of supply, on a 10 V supply, so 20 mV at its full load of '+p.c+' kg; the output is in proportion to the load: find the load, in kilograms',
  (p,x)=>qm(x,Q(p.c,20)),
  (p,x)=>V_r12meas3(qm(x,Q(p.c,20)),'kilograms',[[qm(x,Q(p.c,2)),'the rated output is used without the supply'],[qm(x,Q(p.c,200)),'the supply is counted twice'],[qm(x,Q(p.c,10)),'the gauge factor is taken off again'],[qm(x,Q(p.c,40)),'the output is taken to come from half the bridge']]));
/* holding: the current that holds the pan still to the load, in proportion to the current a built-in weight needs */
T('12·meas3.hold','12·meas3','milliamps','grams','the holding technique',
  q=>{ const m=pk([[100,400],[50,250],[200,500]].filter(([M,I])=>F_r12meas3(q.v)<=I&&OK_r12meas3(qm(q.v,Q(M,I)),'grams'))); return m?{M:m[0],I:m[1]}:null; },
  p=>'that is the current a holding balance sends through its coil to keep its pan still under a sample, and its built-in '+p.M+' g weight needs '+p.I+' mA; the current is in proportion to the load: find the sample’s mass, in grams',
  (p,x)=>qm(x,Q(p.M,p.I)),
  (p,x)=>V_r12meas3(qm(x,Q(p.M,p.I)),'grams',[[qm(x,Q(p.I,p.M)),'the ratio is turned over'],[qm(x,Q(1000*p.M,p.I)),'the milliamps are taken as amps'],[qm(x,Q(p.M,10*p.I)),'the ratio is read a place out'],[qa(Q(p.M),qm(x,Q(p.M,p.I))),'the built-in weight is added to the sample']]));
/* check-weigh: the belt's speed to the time a bag is wholly on it, (belt − bag) over the speed */
T('12·meas3.belt','12·meas3','metres a second','seconds','the check-weigh technique',
  (q,c)=>{ if(F_r12meas3(q.v)>3) return null; const m=pk([[Q(3,10),Q(1,5),'0.30','0.20'],[Q(2,5),Q(1,4),'0.40','0.25'],[Q(1,2),Q(3,10),'0.50','0.30']].filter(m=>OK_r12meas3(qd(qa(m[0],qn(m[1])),q.v),'seconds'))); return m?{L:m[0],b:m[1],Ls:m[2],bs:m[3]}:null; },
  p=>'that is the speed of a check weigher’s weighing belt, '+p.Ls+' m long, carrying bags '+p.bs+' m long; a bag is weighed only while it is wholly on the belt: find how long that lasts, in seconds',
  (p,x)=>qd(qa(p.L,qn(p.b)),x),
  (p,x)=>V_r12meas3(qd(qa(p.L,qn(p.b)),x),'seconds',[[qd(p.L,x),'the bag’s own length is forgotten'],[qd(qa(p.L,p.b),x),'the bag’s length is added'],[qm(qa(p.L,qn(p.b)),x),'the length is multiplied by the speed'],[qd(p.b,x),'the time the bag takes to pass a point is given']]));
/* check-weigh: a marked weight to the least any pack may weigh, marked less twice the allowed shortfall */
T('12·meas3.limit','12·meas3','grams','grams','the check-weigh technique',
  q=>{ const s=pk([[15,'15'],[9,'9'],[Q(9,2),'4.5']].map(s=>[typeof s[0]==='number'?Q(s[0]):s[0],s[1]]).filter(s=>F_r12meas3(qm(s[0],Q(4)))<F_r12meas3(q.v)&&OK_r12meas3(qa(q.v,qn(qm(s[0],Q(2)))),'grams'))); return s?{s:s[0],ss:s[1]}:null; },
  p=>'that is the marked weight of a pack whose allowed shortfall is '+p.ss+' g, and no pack may fall short by twice the allowed shortfall: find the least any pack may weigh, in grams',
  (p,x)=>qa(x,qn(qm(p.s,Q(2)))),
  (p,x)=>V_r12meas3(qa(x,qn(qm(p.s,Q(2)))),'grams',[[qa(x,qn(p.s)),'the push-off limit, one shortfall, is given'],[x,'the marked weight is taken as the least'],[qa(x,qm(p.s,Q(2))),'the shortfall is added'],[qa(x,qn(qm(p.s,Q(4)))),'the shortfall is doubled twice']]),{par:1});
//@src
S('12·meas3.s_bag','12·meas3','grams','a bag off the filler',()=>{ const n=pk([250,500,750,1000]), w=pk(WHO); return {v:Q(n),story:w+' watches bags of flour leave the filler at '+AT()+': each is marked '+n+' g.'}; });
S('12·meas3.s_gauge','12·meas3','ohms','a stretch gauge',()=>{ const n=pk([120,350,1000]), w=pk(WHO); return {v:Q(n),story:w+' reads the packet of a foil stretch gauge at '+AT()+': '+n.toLocaleString('en-US')+' ohms.'}; });
