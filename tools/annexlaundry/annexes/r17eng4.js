/* 17·eng4 What Changes When You Scale a Design Up? (engineering, rung 17). Techniques: area-and-volume, log-paper, six-tenths,
   plant-multiple, merit-number, spun-model, city-power, leak-test. Numbers only from the page: lengths × k give areas × k², volumes and
   weights × k³, self-weight stress × k (0.18 MPa in the model, timber safe to about 10 MPa); the slope on log paper is the log of one
   ratio over the log of the other (16-fold over 100-fold); tanks bought by area and used by volume, cost as capacity to the 2/3;
   plant multiples 3.1, 3.6 and 4.7; a cost index now over then (640 over 400); the merit number E^½ over density (and E over density
   for a pulled rod); a model 1/N the size spun at N times gravity: forces and draining times over N²; air changes, the flow at 50 Pa
   over the volume (2,400 over 300). Other scales, prices and sizes are cases. Logs only at powers of 2 and 10.
   No link: the six-tenths power itself (4^0.6), the city powers 1.15 and 0.85 and the leak power 0.63 never give exact answers, and
   the hole size needs a square root of a non-square. */
//@nl
const W3_r17eng4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const LB_r17eng4=(x,b)=>{ let n=wh(x); if(!(n>=b)) return null; let k=0; while(n%b===0){ n/=b; k++; } return n===1?k:null; };
/* log-paper: the power is the log of one ratio over the log of the other, the slope on log paper */
nl('17·eng4.slope',{cite:'the log-paper technique',mk:()=>pick([{b:2,m:1,r:2},{b:2,m:2,r:4},{b:2,m:3,r:8},{b:2,m:4,r:16},{b:10,m:1,r:10},{b:10,m:2,r:100},{b:10,m:3,r:1000},{b:3,m:2,r:9},{b:3,m:1,r:3}]),
  say:(p,x,nm)=>'one quantity grows '+p.r.toLocaleString('en-US')+' fold while another grows '+nm+' fold, and the second is a power of the first: give the power, the slope on log paper',
  f:(x,p)=>{ const k=LB_r17eng4(x,p.b); return k&&k<=12?Q(k,p.m):null; },
  w:(x,p)=>{ const k=LB_r17eng4(x,p.b); return W3_r17eng4(Q(k,p.m),[['the ratios are divided, not their logs',qd(x,Q(p.r))],['the logs are divided the wrong way up',Q(p.m,k)],['the log of the second ratio is given alone',Q(k)],['the power is taken as the ratio of the ratios turned over',qd(Q(p.r),x)]]); },
  ln:(x,p,r)=>'log '+qs(x)+' ÷ log '+p.r+' = '+LB_r17eng4(x,p.b)+' log '+p.b+' ÷ '+p.m+' log '+p.b+' = '+r});
/* leak-test: air changes an hour, the flow at 50 Pa over the house's volume */
nl('17·eng4.ach',{cite:'the leak-test technique',mk:()=>({V:pick([150,200,240,300,400,500])}),
  say:(p,x,nm)=>'a fan in the front door of a house holding '+p.V+' cubic metres of air moves '+nm+' cubic metres an hour at 50 Pa: give the air changes an hour',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,Q(p.V)); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W3_r17eng4(qd(x,Q(p.V)),[['the volume is divided by the flow',qd(Q(p.V),x)],['the flow is divided by the 50 pascals',qd(x,Q(50))],['the flow is taken as a minute’s, so multiplied by 60',qd(qm(x,Q(60)),Q(p.V))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.V+' = '+r});
/* merit-number: for the lightest stiff beam of square section E^½ over density; for a rod that is only pulled, E over density */
nl('17·eng4.merit',{cite:'the merit-number technique',mk:()=>({r:pick([Q(1,2),Q(2),Q(5,2),Q(4),Q(8),Q(3,2)]),rod:pick([0,1])}),
  say:(p,x,nm)=>'a material has a stiffness of '+nm+' GPa and a density of '+qs(p.r)+' tonnes a cubic metre, and it is wanted for '+(p.rod?'a rod that is only pulled, where the merit is the stiffness over the density':'a stiff beam of square section, where the merit is the square root of the stiffness over the density')+': give its merit number',
  f:(x,p)=>{ if(!qpos(x)) return null; if(p.rod){ const r=qd(x,p.r); return r.p<=999&&r.q<=12?r:null; } const n=wh(x); if(!n) return null; const s=Math.sqrt(n); if(!Number.isInteger(s)) return null; const r=qd(Q(s),p.r); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>{ const rt=t=>{ const a=Math.sqrt(t.p), b=Math.sqrt(t.q); return Number.isInteger(a)&&Number.isInteger(b)?Q(a,b):null; };
    if(p.rod) return W3_r17eng4(qd(x,p.r),[['the beam’s merit, the square root of the stiffness, is used',rt(x)?qd(rt(x),p.r):null],['the stiffness is multiplied by the density',qm(x,p.r)],['the density is put over the stiffness',qd(p.r,x)],['the root is taken of stiffness over density',rt(qd(x,p.r))]]);
    const s=Math.sqrt(wh(x)); return W3_r17eng4(qd(Q(s),p.r),[['the merit of a pulled rod, stiffness over density, is used',qd(x,p.r)],['the root is multiplied by the density',qm(Q(s),p.r)],['the root is taken of stiffness over density',rt(qd(x,p.r))],['the stiffness is halved, not rooted',qd(qd(x,Q(2)),p.r)]]); },
  ln:(x,p,r)=>(p.rod?qs(x):'√'+qs(x))+' ÷ '+qs(p.r)+' = '+r});
/* area-and-volume: the largest copy, where self-weight stress growing as the scale reaches timber's 10 MPa */
nl('17·eng4.largest',{cite:'the area-and-volume technique',mk:()=>({}),
  say:(p,x,nm)=>'a timber model’s beams are stressed to '+nm+' megapascals by their own weight, and timber is safe to about 10; the stress grows in step with the scale: give the scale of the largest copy, with nothing left over for people',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(10))) return null; const r=qd(Q(10),x); return r.p<=999&&r.q<=12?r:null; },
  w:x=>W3_r17eng4(qd(Q(10),x),[['the stress is divided by the limit',qd(x,Q(10))],['the stress is taken off the limit',qsub(Q(10),x)],['the stress is taken to grow as the cube, so the cube root is wanted',(()=>{ const t=qd(Q(10),x); const a=Math.cbrt(t.p), b=Math.cbrt(t.q); return Number.isInteger(Math.round(a))&&Math.round(a)**3===t.p&&Math.round(b)**3===t.q?Q(Math.round(a),Math.round(b)):null; })()],['the stress is taken to grow as the square of the scale, so the limit over the square',qd(Q(10),qm(x,x))]]),
  ln:(x,p,r)=>'scale = 10 ÷ '+qs(x)+' = '+r});
sd('17·eng4.counts','17·eng4','ratios, flows, stiffnesses and stresses',()=>pick([pick([2,4,8,16,32,64,10,100,1000]),pick([600,1200,2400,3000]),pick([4,9,16,25,36,49,64,81,100,144,196]),pick([Q(1,5),Q(1,2),1,2,Q(5,2)])]));
//@st
const OK_r17eng4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u||'')), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    if(nice(v)&&v.q===1&&v.p>99999) return false;
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return nice(v)&&v.p<=60000; };
const qsub_r17eng4=(a,b)=>qa(a,qn(b));
const V_r17eng4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17eng4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* area-and-volume: megapascals of self-weight stress in a model to that in a copy k times larger in every length */
T('17·eng4.stress','17·eng4','megapascals','megapascals','the area-and-volume technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>100) return null; const k=pk([2,3,5,10].filter(k=>OK_r17eng4(qm(q.v,Q(k)),'megapascals')&&V_r17eng4(qm(q.v,Q(k)),'megapascals',[[qm(q.v,Q(k*k)),''],[qm(q.v,Q(k*k*k)),''],[q.v,'']]).length>=3)); return k?{k}:null; },
  p=>'that is the stress a model’s own weight puts in its beams; a copy '+p.k+' times larger in every length has its weight times '+p.k+'³ on a lever times '+p.k+', against a section whose resistance grows by '+p.k+'³: find the self-weight stress in the copy, in megapascals',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17eng4(qm(x,Q(p.k)),'megapascals',[[qm(x,Q(p.k*p.k)),'the stress is taken to grow as the area'],[qm(x,Q(p.k*p.k*p.k)),'the stress is taken to grow as the weight'],[x,'a copy of the same shape is taken to keep its stress']]));
/* area-and-volume: kilograms of a model to kilograms of a copy k times larger in every length */
T('17·eng4.weight','17·eng4','kilograms','kilograms','the area-and-volume technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>500) return null; const k=pk([2,3,4,5,10].filter(k=>OK_r17eng4(qm(q.v,Q(k*k*k)),'kilograms')&&V_r17eng4(qm(q.v,Q(k*k*k)),'kilograms',[[qm(q.v,Q(k)),''],[qm(q.v,Q(k*k)),''],[qm(q.v,Q(3*k)),'']]).length>=3)); return k?{k}:null; },
  p=>'that is the weight of a model; the full design is a copy '+p.k+' times larger in every length, and every volume is the product of three lengths: find the copy’s weight, in kilograms',
  (p,x)=>qm(x,Q(p.k*p.k*p.k)),
  (p,x)=>V_r17eng4(qm(x,Q(p.k*p.k*p.k)),'kilograms',[[qm(x,Q(p.k)),'the weight is taken to grow as the length'],[qm(x,Q(p.k*p.k)),'the weight is taken to grow as the area'],[qm(x,Q(3*p.k)),'the cube is read as three times the scale']]));
/* six-tenths: dollars for a tank to dollars for one k times the capacity, cost as capacity to the 2/3 (k a cube) */
T('17·eng4.tank','17·eng4','dollars','dollars','the six-tenths technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; const c=pk([2,3,4].filter(c=>OK_r17eng4(qm(q.v,Q(c*c)),'dollars')&&V_r17eng4(qm(q.v,Q(c*c)),'dollars',[[qm(q.v,Q(c*c*c)),''],[qm(q.v,Q(c)),''],[qd(q.v,Q(c)),'']]).length>=3)); return c?{c,k:c*c*c}:null; },
  p=>'that is the price of a steel tank; a tank holds by its volume but is bought by the steel in its walls, its area, so its cost goes as its capacity to the power two thirds; the new tank holds '+p.k+' times as much: find its price, in dollars',
  (p,x)=>qm(x,Q(p.c*p.c)),
  (p,x)=>V_r17eng4(qm(x,Q(p.c*p.c)),'dollars',[[qm(x,Q(p.k)),'the cost is taken to grow in step with the capacity'],[qm(x,Q(p.c)),'only the cube root is taken, as for a length'],[qd(x,Q(p.c)),'the cost for each unit of capacity is scaled, not the whole']]));
/* plant-multiple: dollars of equipment to dollars of the whole plant, by the multiple for its kind */
T('17·eng4.multiple','17·eng4','dollars','dollars','the plant-multiple technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; const C=pk([['solids',Q(31,10),Q(47,10)],['solids and liquids',Q(18,5),Q(31,10)],['liquids, like a creamery',Q(47,10),Q(18,5)]].filter(([s,m,o])=>OK_r17eng4(qm(q.v,m),'dollars')&&V_r17eng4(qm(q.v,m),'dollars',[[qm(q.v,qsub_r17eng4(m,Q(1))),''],[qm(q.v,o),''],[qd(q.v,m),'']]).length>=3)); return C?{s:C[0],m:C[1],o:C[2]}:null; },
  p=>'that is the suppliers’ price for the tanks, pumps and other equipment of a plant that handles '+p.s+'; foundations, pipework, wiring, buildings and engineering come to a steady multiple, and the built cost over the equipment cost is '+qs(p.m)+' for such plants: find the built cost, in dollars',
  (p,x)=>qm(x,p.m),
  (p,x)=>V_r17eng4(qm(x,p.m),'dollars',[[qm(x,qsub_r17eng4(p.m,Q(1))),'only the rest is counted, the equipment left out'],[qm(x,p.o),'the multiple for another kind of plant is used'],[qd(x,p.m),'the equipment is divided by the multiple']]));
/* plant-multiple: an old price to today's, by the cost index now over then */
T('17·eng4.index','17·eng4','dollars','dollars','the plant-multiple technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>30000) return null; const C=pk([[640,400],[600,400],[500,400],[750,500],[480,400],[560,400]].filter(([n,t])=>OK_r17eng4(qm(q.v,Q(n,t)),'dollars')&&V_r17eng4(qm(q.v,Q(n,t)),'dollars',[[qm(q.v,Q(t,n)),''],[qm(q.v,Q(n-t,t)),''],[qa(q.v,Q(n-t)),'']]).length>=3)); return C?{n:C[0],t:C[1]}:null; },
  p=>'that is what a piece of plant cost when it was built, when the cost index stood at '+p.t+'; the index now stands at '+p.n+': find the price today, in dollars',
  (p,x)=>qm(x,Q(p.n,p.t)),
  (p,x)=>V_r17eng4(qm(x,Q(p.n,p.t)),'dollars',[[qm(x,Q(p.t,p.n)),'the index is put the wrong way up'],[qm(x,Q(p.n-p.t,p.t)),'only the rise is given, not the new price'],[qa(x,Q(p.n-p.t)),'the rise in the index is added as dollars']]));
/* spun-model: years for full-size clay to drain to hours in a model 1/N the size spun at N times gravity */
T('17·eng4.spin','17·eng4','years','hours','the spun-model technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const N=pk([10,20].filter(N=>{ const r=qm(q.v,Q(8760,N*N)); return OK_r17eng4(r,'hours')&&V_r17eng4(r,'hours',[[qm(q.v,Q(8760,N)),''],[qm(q.v,Q(8640,N*N)),''],[qm(q.v,Q(525600,N*N)),''],[qm(q.v,Q(8760,N*N*N)),'']]).length>=3; })); return N?{N}:null; },
  p=>'that is how long a full-size layer of soft clay takes to settle as its water drains out; a model 1/'+p.N+' the size is spun at '+p.N+' times gravity, so it carries the same stresses, and draining time grows as the square of the thickness: find the model’s settling time, in hours, a year being 8,760 hours',
  (p,x)=>qm(x,Q(8760,p.N*p.N)),
  (p,x)=>V_r17eng4(qm(x,Q(8760,p.N*p.N)),'hours',[[qm(x,Q(8760,p.N)),'the time is scaled by the size once, not squared'],[qm(x,Q(8640,p.N*p.N)),'a year is taken as 360 days'],[qm(x,Q(525600,p.N*p.N)),'the years are turned into minutes, not hours'],[qm(x,Q(8760,p.N*p.N*p.N)),'the time is scaled by the cube, as a volume']]));
/* spun-model: newtons on a full-size part to newtons on the spun model, areas shrinking by N² */
T('17·eng4.force','17·eng4','newtons','newtons','the spun-model technique',
  q=>{ if(!(q.v.p>0)) return null; const N=pk([10,20,50,100].filter(N=>OK_r17eng4(qd(q.v,Q(N*N)),'newtons')&&V_r17eng4(qd(q.v,Q(N*N)),'newtons',[[qd(q.v,Q(N)),''],[qd(q.v,Q(N*N*N)),''],[q.v,'']]).length>=3)); return N?{N}:null; },
  p=>'that is a force at full size on a bank of soil; a model 1/'+p.N+' the size is spun at '+p.N+' times gravity, so it carries the same stresses on areas '+p.N+'² times smaller: find the force in the model, in newtons',
  (p,x)=>qd(x,Q(p.N*p.N)),
  (p,x)=>V_r17eng4(qd(x,Q(p.N*p.N)),'newtons',[[qd(x,Q(p.N)),'the force is scaled by the size once, as a length'],[qd(x,Q(p.N*p.N*p.N)),'the force is scaled as a weight, by the cube'],[x,'the same stress is taken to mean the same force']]));
//@src
S('17·eng4.s_quote','17·eng4','dollars','a quote for equipment',()=>{ const n=pk([10000,20000,25000,40000,50000]), w=pk(WHO); return {v:Q(n),story:w+' gets a quote at '+AT()+' for the tanks and pumps of a small plant: '+n.toLocaleString('en-US')+' dollars.'}; });
S('17·eng4.s_model','17·eng4','kilograms','a bench model',()=>{ const n=pk([2,3,4,5,8,10]), w=pk(WHO); return {v:Q(n),story:w+' weighs a timber model of a footbridge at '+AT()+': '+n+' kilograms.'}; });
