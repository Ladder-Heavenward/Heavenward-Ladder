/* 17·chme3 How Does a Plate Exchanger Pack So Much Area, and How Is It Cleaned? (chemical engineering, rung 17). Techniques:
   plate-pack, rolled-channel, scraped-tube, shut-clean, hygienic-design, flash-heat.
   Numbers only from the page: milk 3.9 and water 4.18 kJ a kg a degree, 2 kg of milk a second, 4 of water; plate packs 3000 to 7000
   W a square metre a degree; side-by-side flow shares as one over the root of the resistance (4 times the resistance, half the flow);
   scrapes a second = blades times turns (2 blades at 5 turns, 0.1 s), the coefficient going as the root of the scrapes; caustic 1.5 in
   a hundred in a 2000 kg tank, made from stock of 50 in a hundred; pipes sloped 1 in 100; keeping tenfold every 10 °C above 121.1 °C,
   browning tenfold every 28 °C; 12 kg of steam for each 100 kg of milk. Other gaps, flows, speeds and strengths are made-up cases.
   No link: the log-mean gap itself, the difference over ln of the ratio, is never exact for whole end gaps, so the area link is
   handed the log mean; the scraped-tube coefficient's root of k ρ c over π t is not exact. */
//@nl
const W_r17chme3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const SQ_r17chme3=n=>{ if(!(n>=1)||n>400) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const RT_r17chme3=x=>{ if(!qpos(x)||!qlt(Q(1),x)) return null; const a=SQ_r17chme3(x.p), b=SQ_r17chme3(x.q); return a&&b?Q(a,b):null; };
/* rolled-channel: two tubes side by side, one fouled to n times the resistance; flow shares as one over the root of the resistance */
nl('17·chme3.foul',{cite:'the rolled-channel technique',mk:()=>({}),
  say:(p,x,nm)=>'two tubes side by side share one flow with equal loss across both, and one has fouled to '+nm+' times the other’s resistance; flow shares as one over the root of the resistance: give the share of the whole flow the fouled tube now carries',
  f:x=>{ const r=RT_r17chme3(x); return r?qd(Q(1),qa(Q(1),r)):null; },
  w:x=>{ const r=RT_r17chme3(x); if(!r) return []; return W_r17chme3(qd(Q(1),qa(Q(1),r)),[['the root is not taken, flow shared as one over the resistance',qd(Q(1),qa(Q(1),x))],['the flow is taken to stay shared evenly',Q(1,2)],['the share against the clean tube is given, not of the whole flow',qd(Q(1),r)],['the clean tube’s share is given',qd(r,qa(Q(1),r))]]); },
  ln:(x,p,r)=>'shares 1 : 1/√'+qs(x)+' = 1 : 1/'+qs(RT_r17chme3(x))+', so the fouled tube takes 1 ÷ (1 + '+qs(RT_r17chme3(x))+') = '+r});
/* scraped-tube: the coefficient goes as the root of the scrapes a second */
nl('17·chme3.scraped',{cite:'the scraped-tube technique',mk:()=>({k:pick([2,3,Q(1,2)])}),
  say:(p,x,nm)=>'a scraped tube’s scraped side passes '+nm+' hundred W a square metre a degree, and the scrapes a second are made '+qs(qm(Q(p.k),Q(p.k)))+' times as many; give the new coefficient, in hundreds, the coefficient going as the root of the scrapes a second',
  f:(x,p)=>qpos(x)?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r17chme3(qm(x,Q(p.k)),[['the root is not taken',qm(x,qm(Q(p.k),Q(p.k)))],['the coefficient is taken to stay the same',x],['the coefficient is taken to fall as the scrapes rise',qd(x,Q(p.k))]]),
  ln:(x,p,r)=>qs(x)+' × √'+qs(qm(Q(p.k),Q(p.k)))+' = '+qs(x)+' × '+qs(Q(p.k))+' = '+r});
sd('17·chme3.ratios','17·chme3','resistance ratios and coefficients in hundreds',()=>pick([4,9,16,25,36,47,12,24,Q(9,4),Q(16,9)]));
//@st
const DS_r17chme3=v=>String(Math.round(v.p/v.q*1000)/1000);
const SI_r17chme3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chme3=v=>!!v&&v.p>0&&nice(v)&&SI_r17chme3(v);
const V_r17chme3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chme3(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r17chme3=q=>q&&q.v&&q.v.p>0&&q.v.q>=1;
/* plate-pack: the degrees a stream warms or cools to the duty, flow times heat a kg a degree */
T('17·chme3.duty','17·chme3','degrees','kilowatts','the plate-pack technique',
  q=>{ if(!P_r17chme3(q)||qf(q.v)>150) return null; const c=pk([[2,'milk',Q(39,10),Q(209,50)],[4,'water',Q(209,50),Q(39,10)],[1,'milk',Q(39,10),Q(209,50)],[5,'water',Q(209,50),Q(39,10)]].filter(c=>OK_r17chme3(qm(q.v,qm(Q(c[0]),c[2]))))); return c?{m:c[0],s:c[1],c:c[2],o:c[3]}:null; },
  p=>'that is how many degrees a stream of '+p.s+' changes through a plate pack, '+p.m+' kg a second of it, and '+p.s+' takes '+DS_r17chme3(p.c)+' kJ a kilogram for each degree: find the heat passed, in kilowatts',
  (p,x)=>qm(x,qm(Q(p.m),p.c)),
  (p,x)=>V_r17chme3(qm(x,qm(Q(p.m),p.c)),[[qm(x,Q(p.m)),'the heat a kilogram a degree is left out'],[qm(x,p.c),'the flow is left out'],[qm(x,qm(Q(p.m),p.o)),(p.s==='milk'?'water’s':'milk’s')+' heat a kilogram is used'],[qd(qm(x,Q(p.m)),p.c),'the flow is divided by the heat a kilogram']]));
/* plate-pack: duty to area, duty over coefficient times the log-mean gap */
T('17·chme3.area','17·chme3','kilowatts','square metres','the plate-pack technique',
  q=>{ if(!P_r17chme3(q)||qf(q.v)>5000) return null; const c=pk([[4000,10,12],[5000,8,10],[3000,10,13],[4000,5,6],[6000,10,12],[5000,4,5]].filter(c=>OK_r17chme3(qd(qm(q.v,Q(1000)),Q(c[0]*c[1]))))); return c?{u:c[0],g:c[1],a:c[2]}:null; },
  p=>'that is the heat a plate pack must pass with the streams running opposite ways, at '+p.u.toLocaleString('en-US')+' W a square metre a degree; its end gaps give a log-mean gap of '+p.g+' degrees, though their plain average is '+p.a+': find the area, in square metres',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.u*p.g)),
  (p,x)=>V_r17chme3(qd(qm(x,Q(1000)),Q(p.u*p.g)),[[qd(qm(x,Q(1000)),Q(p.u*p.a)),'the plain average gap is used'],[qd(x,Q(p.u*p.g)),'the kilowatts are not turned into watts'],[qd(qm(x,Q(1000)),Q(p.u)),'the gap is left out'],[qm(qm(x,Q(1000)),Q(p.g,p.u)),'the duty is multiplied by the gap']]));
/* scraped-tube: turns a second of the shaft to the seconds between scrapes, one over blades times turns */
T('17·chme3.scrape','17·chme3','turns a second','seconds','the scraped-tube technique',
  (q,c)=>{ if(!P_r17chme3(q)||qf(q.v)>20) return null; const b=pk([2,3,4].filter(b=>OK_r17chme3(qd(Q(1),qm(q.v,Q(b)))))); return b?{b}:null; },
  p=>'that is the speed of a scraped tube’s shaft, which carries '+p.b+' blades, each scraping the whole wall once a turn: find the time the fresh layer sits still between scrapes, in seconds',
  (p,x)=>qd(Q(1),qm(x,Q(p.b))),
  (p,x)=>V_r17chme3(qd(Q(1),qm(x,Q(p.b))),[[qd(Q(1),x),'the blades are left out'],[qm(x,Q(p.b)),'the scrapes a second are given, not the time between'],[qd(Q(p.b),x),'the blades are divided by the turns'],[qd(Q(60),qm(x,Q(p.b))),'the turns are taken a minute']]));
/* shut-clean: kilograms of cleaning liquid to the stock needed, strength over the stock's 50 in a hundred */
T('17·chme3.stock','17·chme3','kilograms','kilograms','the shut-clean technique',
  q=>{ if(!P_r17chme3(q)||qf(q.v)>50000) return null; const s=pk([[Q(3,200),'1.5'],[Q(1,100),'1'],[Q(1,50),'2']].filter(s=>OK_r17chme3(qm(q.v,qm(s[0],Q(2)))))); return s?{s:s[0],t:s[1]}:null; },
  p=>'that is the liquid in a shut-clean caustic tank, to hold '+p.t+' parts in a hundred of caustic soda, made up from a stock of 50 parts in a hundred: find the stock needed, in kilograms',
  (p,x)=>qm(x,qm(p.s,Q(2))),
  (p,x)=>V_r17chme3(qm(x,qm(p.s,Q(2))),[[qm(x,p.s),'the caustic soda itself is given, not the stock'],[qm(x,qd(p.s,Q(2))),'the stock’s strength is multiplied in, not divided'],[qm(x,qm(p.s,Q(200))),'the parts in a hundred are read as whole parts'],[qd(x,Q(2)),'the stock is taken as half the tank']]));
/* hygienic-design: metres of pipe to the fall that drains it, 1 in 100 */
T('17·chme3.slope','17·chme3','metres','millimetres','the hygienic-design technique',
  q=>P_r17chme3(q)&&qf(q.v)<=500&&OK_r17chme3(qm(q.v,Q(10)))?{}:null,
  ()=>'that is a run of product pipe that must drain when a shut clean ends, sloped about 1 in 100: find how far it falls along its run, in millimetres',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>V_r17chme3(qm(x,Q(10)),[[qd(x,Q(100)),'the fall is found in metres but called millimetres'],[qm(x,Q(100)),'the slope is read as 1 in 10'],[qm(x,Q(1000)),'the metres are turned into millimetres but the slope is left out'],[qm(x,Q(100000)),'the run is multiplied by 100, not divided']]));
/* flash-heat: seconds held above 121.1 °C to the seconds at 121.1 that give the same count, tenfold for each z degrees */
T('17·chme3.keep','17·chme3','seconds','seconds','the flash-heat technique',
  q=>{ if(!P_r17chme3(q)||qf(q.v)>60) return null; const c=pk([['keeping',10,10,1],['keeping',10,20,2],['keeping',10,30,3],['browning',28,28,1],['browning',28,56,2]].filter(c=>OK_r17chme3(qm(q.v,Q(Math.pow(10,c[3])))))); return c?{s:c[0],z:c[1],r:c[2],n:c[3]}:null; },
  p=>'that is how long milk is held '+p.r+' degrees above 121.1 °C; the '+p.s+' count rises tenfold for each '+p.z+' degrees: find the seconds at 121.1 °C that give the same '+p.s+', in seconds',
  (p,x)=>qm(x,Q(Math.pow(10,p.n))),
  (p,x)=>V_r17chme3(qm(x,Q(Math.pow(10,p.n))),[[qm(x,Q(p.r/p.z*10)),'the count is taken to rise in a straight line, ten for each '+p.z+' degrees'],[qd(x,Q(Math.pow(10,p.n))),'the hotter hold is taken to count for less'],[qm(x,Q(Math.pow(10,p.n+1))),'one tenfold too many is counted'],[qm(x,Q(p.r)),'the degrees above are multiplied in']]));
/* flash-heat: kilograms of milk to the clean steam injected, about 12 kg for each 100 kg */
T('17·chme3.steam','17·chme3','kilograms','kilograms','the flash-heat technique',
  q=>P_r17chme3(q)&&qf(q.v)<=100000&&OK_r17chme3(qm(q.v,Q(3,25)))?{}:null,
  ()=>'that is milk heated far above boiling by clean steam injected straight into it, about 12 kg of steam for each 100 kg of milk, later flashed off under a vacuum: find the steam injected, in kilograms',
  (p,x)=>qm(x,Q(3,25)),
  (p,x)=>V_r17chme3(qm(x,Q(3,25)),[[qm(x,Q(12)),'the 12 for each hundred is taken for each kilogram'],[qm(x,Q(28,25)),'the milk and steam together are given'],[qd(x,Q(12)),'the milk is divided by 12'],[qm(x,Q(3,250)),'the 12 is read as 1.2']]));
//@src
S('17·chme3.s_chill','17·chme3','degrees','milk chilled in a plate pack',()=>{ const n=pk([31,20,30,25,15]), w=pk(WHO); return {v:Q(n),story:w+' reads the thermometers on a milk chiller at '+AT()+': the milk falls '+n+' degrees.'}; });
S('17·chme3.s_tank','17·chme3','kilograms','a cleaning tank filled',()=>{ const n=pk([2000,1000,3000,4000,500]), w=pk(WHO); return {v:Q(n),story:w+' fills the caustic tank of a cleaning set at '+AT()+': '+n.toLocaleString('en-US')+' kilograms of liquid.'}; });
S('17·chme3.s_hold','17·chme3','seconds','a hold above boiling',()=>{ const n=pk([4,2,3,5,6]), w=pk(WHO); return {v:Q(n),story:w+' sets the holding tube of a milk plant at '+AT()+' to hold the hot milk for '+n+' seconds.'}; });
S('17·chme3.s_shaft','17·chme3','turns a second','a scraped tube’s shaft',()=>{ const n=pk([5,4,2,5,4]), w=pk(WHO); return {v:Q(n),story:w+' times the bladed shaft of a scraped tube freezing ice cream at '+AT()+': '+n+' turns a second.'}; });
