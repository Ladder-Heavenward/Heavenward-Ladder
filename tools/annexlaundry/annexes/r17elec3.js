/* 17·elec3 How Much Panel and Battery Does a Load Need? (electrical engineering, rung 17). Techniques: array, store, health,
   run-time, lifted-store, sun-share, last-year. Numbers only from the page: sun hours (3 in December) times a kept share of 3/4;
   3 days of cover, usable share 1/2 (or 4/5), 24 V; health 470/500, retired at 80 percent, a straight line in charges, shelf loss
   4√t percent; four fifths usable and nine tenths kept by the box, 216 Wh into 600 W; half speed keeps a quarter of a wheel's energy;
   a round trip of four fifths; the loss line 0.75 − 4ΔT/G; batteries giving back four fifths; sunlight as 1/r².
   Other loads, rates and shares are cases. New unit: amp hours (a battery's size as printed; no live unit means charge in that sense),
   left again by the store link walked back and by the run-time link to hours.
   No link: the lake's volume needs g = 9.8 times a kept share of 0.9 (never a short exact figure), the sun share's seasonal table is a
   sum read off a table, and the fading factor 0.975 to the tenth and the shadow share 0.35 are not exact. */
//@nl
const W3_r17elec3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* health: a straight-line fall in charges, so the charges to the 80 percent line are 20 over the loss a charge */
nl('17·elec3.retire',{cite:'the health technique',mk:()=>({c:pick([100,150,200,300])}),
  say:(p,x,nm)=>'a pack’s health falls in a straight line, by '+nm+' percent over its first '+p.c+' charges, and it is retired at 80 percent of new: give how many charges from new it lasts',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(20))) return null; const r=qm(Q(20*p.c),qi(x)); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W3_r17elec3(qm(Q(20*p.c),qi(x)),[['the charges already used are taken off',qsub(qm(Q(20*p.c),qi(x)),Q(p.c))],['the line is run down to 0, not to 80 percent',qm(Q(100*p.c),qi(x))],['the line is run down to 80 percent of what is left, not of new',qm(Q(16*p.c),qi(x))],['the loss is taken as the line’s fall to 80 percent, times the charges',qm(x,Q(p.c))]]),
  ln:(x,p,r)=>'loss a charge = '+qs(x)+' ÷ '+p.c+'; 20 ÷ ('+qs(x)+' ÷ '+p.c+') = '+r});
/* health: shelf loss grows as the square root of time, so it reaches 20 percent when √t = 20 over the first year's loss */
nl('17·elec3.shelf',{cite:'the health technique',mk:()=>({}),
  say:(p,x,nm)=>'a pack on a shelf loses '+nm+' percent of its capacity in its first year, and the loss grows as the square root of the time: give how many years it takes to lose 20 percent',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(20))) return null; const s=qm(Q(20),qi(x)), r=qm(s,s); return r.p<=999&&r.q<=12?r:null; },
  w:x=>{ const s=qm(Q(20),qi(x)); return W3_r17elec3(qm(s,s),[['the loss is taken to grow in step with the time',s],['the square root of the ratio is taken, not its square',s.q===1&&Number.isInteger(Math.sqrt(s.p))?Q(Math.sqrt(s.p)):null],['the ratio is doubled instead of squared',qm(s,Q(2))],['the first year is counted again on top',qa(qm(s,s),Q(1))]]); },
  ln:(x,p,r)=>qs(x)+'√t = 20, √t = '+qs(qm(Q(20),qi(x)))+', t = '+r});
/* run-time: a wheel slowed from full speed to a fraction of it gives up 1 − fraction² of its energy of motion */
nl('17·elec3.wheel',{cite:'the run-time technique',mk:()=>({n:pick([2,3,4])}),
  say:(p,x,nm)=>'a heavy wheel spinning at full speed holds '+nm+' megajoules of energy of motion, which goes as the speed squared; it is let slow to 1/'+p.n+' of its speed: give the megajoules it gives up',
  f:(x,p)=>qpos(x)?qm(x,Q(p.n*p.n-1,p.n*p.n)):null,
  w:(x,p)=>W3_r17elec3(qm(x,Q(p.n*p.n-1,p.n*p.n)),[['the energy is taken to fall in step with the speed',qm(x,Q(p.n-1,p.n))],['the energy left is given, not the energy given up',qm(x,Q(1,p.n*p.n))],['all of it is taken as given up',x]]),
  ln:(x,p,r)=>qs(x)+' × (1 − 1/'+p.n+'²) = '+qs(x)+' × '+(p.n*p.n-1)+'/'+(p.n*p.n)+' = '+r});
/* sun-share: a collector's efficiency in percent off its loss line, 75 − 400·ΔT/G */
nl('17·elec3.eff',{cite:'the sun-share technique',mk:()=>({G:pick([400,500,800,1000])}),
  say:(p,x,nm)=>'a collector’s loss line gives its efficiency as 0.75 − 4 × (water in − air) ÷ sunshine; the water comes in '+nm+' degrees warmer than the air and the sun gives '+p.G+' W on each square metre: give its efficiency in percent',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qsub(Q(75),qm(x,Q(400,p.G))); return qpos(r)&&r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W3_r17elec3(qsub(Q(75),qm(x,Q(400,p.G))),[['the loss is added, not taken off',qa(Q(75),qm(x,Q(400,p.G)))],['the top value is taken as 100 percent',qsub(Q(100),qm(x,Q(400,p.G)))],['the loss is given, not what is left',qm(x,Q(400,p.G))],['the 4 is left out of the loss',qsub(Q(75),qm(x,Q(100,p.G)))]]),
  ln:(x,p,r)=>'100 × (0.75 − 4 × '+qs(x)+' ÷ '+p.G+') = '+r});
/* last-year: the sunlit power is the load plus the refill for the shadow over the batteries' round trip of 4/5 */
nl('17·elec3.sunlit',{cite:'the last-year technique',mk:()=>pick([{s:Q(1,3),t:'a third'},{s:Q(1,2),t:'half'},{s:Q(1,5),t:'a fifth'},{s:Q(1,4),t:'a quarter'}]),
  say:(p,x,nm)=>'a satellite needs '+nm+' watts at all times and spends '+p.t+' of each orbit in shadow; its batteries give back four fifths of what they take, so in sunlight its panels run the load and refill the batteries: give the panels’ sunlit power in watts',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,qa(Q(1),qd(qd(p.s,qsub(Q(1),p.s)),Q(4,5)))); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>{ const g=qd(p.s,qsub(Q(1),p.s)); return W3_r17elec3(qm(x,qa(Q(1),qd(g,Q(4,5)))),[['the batteries’ loss is left out',qm(x,qa(Q(1),g))],['the shadow share is used, not shadow over sunlight',qm(x,qa(Q(1),qd(p.s,Q(4,5))))],['the round trip is multiplied in, not divided',qm(x,qa(Q(1),qm(g,Q(4,5))))],['only the load is counted',x]]); },
  ln:(x,p,r)=>qs(x)+' × (1 + ('+qs(p.s)+' ÷ '+qs(qsub(Q(1),p.s))+') ÷ 4/5) = '+r});
/* last-year: sunlight falls as 1/r², so a craft r times as far from the Sun needs r² the panel area */
nl('17·elec3.far',{cite:'the last-year technique',mk:()=>({}),
  say:(p,x,nm)=>'a craft goes '+nm+' times as far from the Sun as the Earth is, and sunlight spreads over a sphere’s area: give the factor by which its panel area must grow',
  f:x=>{ if(!qpos(x)||!qlt(Q(1),x)) return null; const r=qm(x,x); return r.p<=999&&r.q<=12?r:null; },
  w:x=>W3_r17elec3(qm(x,x),[['the sunlight is taken to fall as one over the distance',x],['the distance is doubled instead of squared',qm(x,Q(2))],['the area is made smaller, not larger',qi(qm(x,x))]]),
  ln:(x,p,r)=>'sunlight × 1/'+qs(x)+'², so area × '+qs(x)+'² = '+r});
sd('17·elec3.counts','17·elec3','percents, loads and distances',()=>pick([pick([2,3,4,5,6,10]),pick([6,12,24,30,60,90,120]),pick([Q(3,2),2,3,5])]));
//@st
const OK_r17elec3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u||'')), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    if(nice(v)&&v.q===1&&v.p>99999) return false;
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return nice(v)&&v.p<=60000; };
const V_r17elec3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17elec3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['amp hours']='amp hour';
const qsub100_r17elec3=a=>qa(Q(100),qn(a));
/* array: watt hours of a day's load to the array's label watts, over sun hours times a kept share of 3/4 */
T('17·elec3.array','17·elec3','watt hours','watts','the array technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>60000) return null; const h=pk([2,3,4,5,6].filter(h=>{ const r=qd(q.v,Q(3*h,4)); return OK_r17elec3(r,'watts')&&V_r17elec3(r,'watts',[[qd(q.v,Q(h)),''],[qm(qd(q.v,Q(h)),Q(3,4)),''],[qd(q.v,Q(3,4)),'']]).length>=3; })); return h?{h}:null; },
  p=>'that is the energy a load uses on a day of the month with least sun, where the sun hours are '+p.h+'; a panel never gives its label figure all day, and the kept share after heat, dust, wiring and the box is 3/4: find the array’s label watts',
  (p,x)=>qd(x,Q(3*p.h,4)),
  (p,x)=>V_r17elec3(qd(x,Q(3*p.h,4)),'watts',[[qd(x,Q(p.h)),'the kept share is left out, so the array comes up short every day'],[qm(qd(x,Q(p.h)),Q(3,4)),'the kept share is multiplied in, not divided'],[qd(x,Q(3,4)),'the sun hours are left out']]));
/* store: watt hours of a day's load to the store's watt hours, times the days of cover, over the usable share */
T('17·elec3.store','17·elec3','watt hours','watt hours','the store technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; const C=pk([[3,Q(1,2)],[2,Q(1,2)],[3,Q(4,5)],[4,Q(4,5)],[5,Q(1,2)],[2,Q(4,5)]].filter(([d,u])=>{ const r=qd(qm(q.v,Q(d)),u); return qf(r)<=60000&&OK_r17elec3(r,'watt hours')&&V_r17elec3(r,'watt hours',[[qm(q.v,Q(d)),''],[qd(q.v,u),''],[qm(qm(q.v,Q(d)),u),'']]).length>=3; })); return C?{d:C[0],u:C[1]}:null; },
  p=>'that is the energy a load uses in a day; its store must carry it alone for '+p.d+' days of cover, and only '+qs(p.u)+' of the store may be drawn before it is harmed: find the energy the store must hold, in watt hours',
  (p,x)=>qd(qm(x,Q(p.d)),p.u),
  (p,x)=>V_r17elec3(qd(qm(x,Q(p.d)),p.u),'watt hours',[[qm(x,Q(p.d)),'the usable share is left out, as if the store could be drawn empty'],[qd(x,p.u),'the days of cover are left out'],[qm(qm(x,Q(p.d)),p.u),'the usable share is multiplied in, not divided']]));
/* store: watt hours a store holds to its amp hours, over its voltage */
T('17·elec3.ah','17·elec3','watt hours','amp hours','the store technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>60000) return null; const V0=pk([12,24,48].filter(V0=>{ const r=qd(q.v,Q(V0)); return OK_r17elec3(r,'amp hours')&&V_r17elec3(r,'amp hours',[[qm(q.v,Q(V0)),''],[qd(q.v,Q(V0===12?24:12)),''],[q.v,'']]).length>=3; })); return V0?{V:V0}:null; },
  p=>'that is the energy a battery store must hold, and its batteries are joined to give '+p.V+' volts; a battery’s size is printed as current times hours, and that times its voltage is watt hours: find its size in amp hours',
  (p,x)=>qd(x,Q(p.V)),
  (p,x)=>V_r17elec3(qd(x,Q(p.V)),'amp hours',[[qm(x,Q(p.V)),'the watt hours are multiplied by the volts'],[qd(x,Q(p.V===12?24:12)),p.V===12?'the voltage of two batteries in a row is used':'the voltage of one 12 V battery is used, not of the row'],[x,'watt hours are taken as amp hours']]));
/* run-time: amp hours of a battery to the hours it carries a steady current */
T('17·elec3.ahrun','17·elec3','amp hours','hours','the run-time technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>10000) return null; const I=pk([2,4,5,10,20,25,50].filter(I=>{ const r=qd(q.v,Q(I)); return qf(r)<=1000&&OK_r17elec3(r,'hours')&&V_r17elec3(r,'hours',[[qm(q.v,Q(I)),''],[qd(Q(I),q.v),''],[qd(q.v,Q(2*I)),'']]).length>=3; })); return I?{I}:null; },
  p=>'that is the size of a battery as printed, and it feeds a steady current of '+p.I+' amps, drawn slowly enough that it gives its label: find how long it lasts, in hours',
  (p,x)=>qd(x,Q(p.I)),
  (p,x)=>V_r17elec3(qd(x,Q(p.I)),'hours',[[qm(x,Q(p.I)),'the amp hours are multiplied by the current'],[qd(Q(p.I),x),'the current is divided by the amp hours'],[qd(x,Q(2*p.I)),'the current is counted twice, in and out']]));
/* run-time: watt hours a store holds to the hours it carries a load, after the usable share and the box's kept share */
T('17·elec3.run','17·elec3','watt hours','hours','the run-time technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>60000) return null; const C=pk([[Q(4,5),Q(9,10),60],[Q(4,5),Q(9,10),120],[Q(4,5),Q(9,10),36],[Q(1,2),Q(9,10),90],[Q(4,5),Q(9,10),72],[Q(1,2),Q(4,5),40],[Q(4,5),Q(9,10),600]].filter(([u,b,P])=>{ const r=qd(qm(q.v,qm(u,b)),Q(P)); return qf(r)<=1000&&OK_r17elec3(r,'hours')&&V_r17elec3(r,'hours',[[qd(q.v,Q(P)),''],[qd(qm(q.v,u),Q(P)),''],[qm(qm(q.v,qm(u,b)),Q(P)),'']]).length>=3; })); return C?{u:C[0],b:C[1],P:C[2]}:null; },
  p=>'that is the energy a battery box holds; only '+qs(p.u)+' of it can be drawn, the box that turns battery current into mains current keeps '+qs(p.b)+', and the load is '+p.P+' watts: find how long it carries the load, in hours',
  (p,x)=>qd(qm(x,qm(p.u,p.b)),Q(p.P)),
  (p,x)=>V_r17elec3(qd(qm(x,qm(p.u,p.b)),Q(p.P)),'hours',[[qd(x,Q(p.P)),'every loss on the way is left out'],[qd(qm(x,p.u),Q(p.P)),'the box’s loss is left out'],[qm(qm(x,qm(p.u,p.b)),Q(p.P)),'the energy is multiplied by the load']]));
/* health: watt hours a pack holds now to its health in percent of new */
T('17·elec3.health','17·elec3','watt hours','percent','the health technique',
  q=>{ if(!(q.v.p>0)) return null; const N=pk([200,250,400,500,1000,2000].filter(N=>qf(q.v)<N&&qf(q.v)>=N/2&&OK_r17elec3(qm(q.v,Q(100,N)),'percent')&&V_r17elec3(qm(q.v,Q(100,N)),'percent',[[qsub100_r17elec3(qm(q.v,Q(100,N))),''],[qm(Q(N*100),qi(q.v)),''],[qm(q.v,Q(1,N)),'']]).length>=3)); return N?{N}:null; },
  p=>'that is what a battery pack holds now, and new it held '+p.N.toLocaleString('en-US')+' Wh; its health is its capacity now over its capacity new: find its health in percent',
  (p,x)=>qm(x,Q(100,p.N)),
  (p,x)=>V_r17elec3(qm(x,Q(100,p.N)),'percent',[[qsub100_r17elec3(qm(x,Q(100,p.N))),'the share lost is given, not the share kept'],[qm(Q(p.N*100),qi(x)),'capacity new is put over capacity now'],[qm(x,Q(1,p.N)),'the share is given, not the percent']]));
/* lifted-store: kilowatt-hours the pumps use at night to kilowatt-hours a lake pumped uphill sells back, a round trip of 4/5 */
T('17·elec3.round','17·elec3','kilowatt-hours','kilowatt-hours','the lifted-store technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>50000) return null; const r=qm(q.v,Q(4,5)); return OK_r17elec3(r,'kilowatt-hours')&&V_r17elec3(r,'kilowatt-hours',[[qm(q.v,Q(5,4)),''],[qm(q.v,Q(9,10)),''],[qm(q.v,Q(1,5)),''],[q.v,'']]).length>=3?{}:null; },
  ()=>'that is the energy the pumps of a pair of lakes use at night to lift water to the upper lake; running it back down through the same machines in the evening peak, pumping and generating together give back about four fifths of what the pumps used: find the energy sold back, in kilowatt-hours',
  (p,x)=>qm(x,Q(4,5)),
  (p,x)=>V_r17elec3(qm(x,Q(4,5)),'kilowatt-hours',[[qm(x,Q(5,4)),'the round-trip share is divided, not multiplied'],[qm(x,Q(9,10)),'only the turbines’ nine tenths is allowed for, the pumps’ loss forgotten'],[qm(x,Q(1,5)),'the fifth lost is given, not what comes back'],[x,'the round trip is taken as free']]));
//@src
S('17·elec3.s_load','17·elec3','watt hours','a cabin’s day of use',()=>{ const n=pk([1200,1500,2400,3000,3600,4800]), w=pk(WHO); return {v:Q(n),story:w+' adds up what the lights, fridge and pump of a cabin use on a December day at '+AT()+': '+n.toLocaleString('en-US')+' watt hours.'}; });
S('17·elec3.s_batt','17·elec3','amp hours','a battery’s printed size',()=>{ const n=pk([7,9,12,20,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' reads the label of a battery at '+AT()+': '+n+' amp hours.'}; });
S('17·elec3.s_pack','17·elec3','watt hours','a bike battery after use',()=>{ const n=pk([180,216,235,360,470,450]), w=pk(WHO); return {v:Q(n),story:w+' tests an old electric bike battery at '+AT()+': it now holds '+n+' watt hours.'}; });
