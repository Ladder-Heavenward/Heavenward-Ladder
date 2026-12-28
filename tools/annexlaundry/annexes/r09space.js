/* 9·space Is It Worth Reusing It in Space? (spacecraft, rung 9). Techniques: price-per-kilogram, reuse, made-in-place, closed-loop,
   balance, radiator, hot-and-cold.
   Numbers only from the page: 50 million for 20,000 kg, 2,500 a kg; reuse 40 million to build, a step of 15 against 37.5 million a
   flight; 6 kg launched for each kg landed on the Moon; 4 kg of water a person a day, a crew of four, a 1,500 kg cleaner getting back 90
   parts in 100; 1,000 W to shed at about 413 W a square metre; hot and cold cases tested 10 K past each. Other costs, masses, crews,
   shares, glows and predicted temperatures are made-up cases. No new units (kilograms to orbit and square metres of radiator are live).
   No link: the balance technique's temperature is a fourth root, which the engine cannot keep exact. */
//@nl
const W_r09space=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* price-per-kilogram: a flight costing x million dollars that carries m thousand kg: thousands of dollars a kg, x ÷ m */
nl('9·space.perkg',{cite:'the price-per-kilogram technique',mk:()=>({m:pick([4,5,8,10,12,15,20])}),
  say:(p,x,nm)=>'a launch costs '+nm+' million dollars and carries '+p.m+' thousand kg; give its price per kilogram, in thousands of dollars',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1000))?qd(x,Q(p.m)):null,
  w:(x,p)=>W_r09space(qd(x,Q(p.m)),[['the mass is put over the cost',qd(Q(p.m),x)],['the cost is multiplied by the mass',qm(x,Q(p.m))],['the price is given in millions, a thousand times too small',qd(x,Q(1000*p.m))],['the price is worked out for a full rocket of twice the load',qd(x,Q(2*p.m))]]),
  ln:(x,p,r)=>'price per kg = '+qs(x)+' million ÷ '+p.m+' thousand kg = '+r+' thousand dollars'});
/* reuse: the lines a + s·n and t·n cross at n = build cost ÷ saving per flight */
nl('9·space.cross',{cite:'the reuse technique',mk:()=>pick([{s:15,t:20},{s:15,t:25},{s:10,t:20},{s:12,t:15},{s:20,t:24}]),
  say:(p,x,nm)=>'a reused rocket costs '+nm+' million dollars to build and '+p.s+' million a flight after, against '+p.t+' million a flight for one thrown away, for the same mass; give the number of flights at which the two lines cross',
  f:(x,p)=>qpos(x)?qd(x,Q(p.t-p.s)):null,
  w:(x,p)=>W_r09space(qd(x,Q(p.t-p.s)),[['the build cost is divided by the reused rocket’s step, not the saving',qd(x,Q(p.s))],['the build cost is divided by the throw-away price',qd(x,Q(p.t))],['the saving is divided by the build cost',qd(Q(p.t-p.s),x)],['the steps are added, not taken one from the other',qd(x,Q(p.t+p.s))]]),
  ln:(x,p,r)=>'n = build ÷ (throw-away step − reuse step) = '+qs(x)+' ÷ ('+p.t+' − '+p.s+') = '+r});
sd('9·space.costs','9·space','build costs in millions of dollars',()=>pick([30,40,50,60,80,100,120]));
//@st
const F_r09space=a=>a.p/a.q;
const V_r09space=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q<1||v.q>12||F_r09space(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* made-in-place: kilograms to be landed on the Moon to kilograms launched to low orbit, about 6 for each */
T('9·space.moon','9·space','kilograms','kilograms to orbit','the made-in-place technique',
  q=>q.v.p>0&&F_r09space(q.v)<=15000&&nice(qm(q.v,Q(6)))?{}:null,
  ()=>'that is a mass to be landed on the Moon, and each kilogram landed there needs about 6 kg launched to a low orbit, the rest being fuel and tanks to carry it: find the mass to launch in kilograms',
  (p,x)=>qm(x,Q(6)),
  (p,x)=>V_r09space(qm(x,Q(6)),[[qd(x,Q(6)),'the mass is divided by 6'],[qm(x,Q(5)),'only the fuel and tanks are counted, not the load itself'],[qa(x,Q(6)),'6 kg is added, not multiplied'],[x,'the landed mass is taken as what is launched']]));
/* closed-loop: days of a mission to the water to carry, rate × crew × days */
T('9·space.carry','9·space','days','kilograms','the closed-loop technique',
  q=>{ if(!(q.v.p>0)||F_r09space(q.v)>3000) return null; const c=pk([2,3,4,6]); return nice(qm(q.v,Q(4*c)))?{c}:null; },
  p=>'that is the length of a mission for a crew of '+p.c+', each person using about 4 kg of water a day: find the water to carry in kilograms',
  (p,x)=>qm(x,Q(4*p.c)),
  (p,x)=>V_r09space(qm(x,Q(4*p.c)),[[qm(x,Q(4)),'the crew is left out'],[qm(x,Q(p.c)),'the rate a person is left out'],[qm(x,Q(4+p.c)),'the rate and the crew are added'],[qd(x,Q(4*p.c)),'the days are divided by the daily use']]));
/* closed-loop: a water cleaner's mass to the days beyond which it pays, mass ÷ the water it saves a day */
T('9·space.loop','9·space','kilograms','days','the closed-loop technique',
  q=>{ if(!(q.v.p>0)||F_r09space(q.v)>20000) return null; const c=pk([[4,'nine tenths',Q(9,10)],[2,'nine tenths',Q(9,10)],[3,'nine tenths',Q(9,10)],[4,'three quarters',Q(3,4)],[4,'four fifths',Q(4,5)],[4,'half',Q(1,2)],[3,'two thirds',Q(2,3)],[5,'three fifths',Q(3,5)]].filter(([n,t,s])=>{ const v=qd(q.v,qm(Q(4*n),s)); return nice(v)&&F_r09space(v)>=1; })); return c?{n:c[0],t:c[1],s:c[2]}:null; },
  p=>'that is the mass of a water cleaner, spares included, for a crew of '+p.n+' each using 4 kg of water a day; it gets back '+p.t+' of the water, so each day it saves that share of the water carried: find the mission length, in days, beyond which it pays',
  (p,x)=>qd(x,qm(Q(4*p.n),p.s)),
  (p,x)=>V_r09space(qd(x,qm(Q(4*p.n),p.s)),[[qd(x,Q(4*p.n)),'the share it fails to get back is forgotten, as if it saved all the water'],[qd(x,qm(Q(4*p.n),qa(Q(1),qn(p.s)))),'the water it loses is used, not the water it saves'],[qd(x,Q(4)),'the crew is left out'],[qm(x,qm(Q(4*p.n),p.s)),'the mass is multiplied by the daily saving']]));
/* radiator: watts to shed to the radiator's area, heat ÷ the glow from each square metre */
T('9·space.rad','9·space','watts','square metres of radiator','the radiator technique',
  q=>{ if(!(q.v.p>0)||F_r09space(q.v)>20000) return null; const g=pk([250,300,400,450,500,600].filter(g=>{ const v=qd(q.v,Q(g)); return nice(v)&&F_r09space(v)>=1/4; })); return g?{g}:null; },
  p=>'that is the heat a satellite’s electronics make, to be shed by a radiator in shade that glows about '+p.g+' watts from each square metre at its running temperature: find the radiator’s area in square metres',
  (p,x)=>qd(x,Q(p.g)),
  (p,x)=>V_r09space(qd(x,Q(p.g)),[[qd(Q(p.g),x),'the glow is divided by the heat'],[qd(x,Q(p.g*2)),'both faces are taken to glow, though one faces the craft'],[qd(x,Q(p.g/2)),'the radiator is taken to glow only half as well as stated'],[qd(x,Q(1000)),'a square metre is taken to shed a kilowatt']]));
/* hot-and-cold: a predicted hot or cold case in kelvin to the level the chamber is taken to, 10 K past it */
T('9·space.test','9·space','kelvin','kelvin','the hot-and-cold technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r09space(q.v)<40||F_r09space(q.v)>600) return null; return {hot:pk([true,false])}; },
  p=>'that is the temperature predicted for a satellite’s '+(p.hot?'hot case, full sun, full power and aged paint':'cold case, in shadow with the power low')+'; the vacuum chamber is taken 10 K past each predicted level: find the '+(p.hot?'hot':'cold')+' level of the test in kelvin',
  (p,x)=>qa(x,Q(p.hot?10:-10)),
  (p,x)=>V_r09space(qa(x,Q(p.hot?10:-10)),[[x,'the test is run only at the predicted level'],[qa(x,Q(p.hot?-10:10)),'the margin is taken the wrong way, inside the predicted range'],[qa(x,Q(p.hot?20:-20)),'the margin is counted twice']]),{par:1});
//@src
S('9·space.s_mission','9·space','days','a crewed mission',()=>{ const n=pk([30,60,90,100,180,365]), w=pk(WHO); return {v:Q(n),story:w+' plans a crewed mission at '+AT()+': it will last '+n+' days.'}; });
S('9·space.s_heat','9·space','watts','electronics in a satellite',()=>{ const n=pk([600,900,1000,1200,1500,1800]), w=pk(WHO); return {v:Q(n),story:w+' adds up the electronics of a small satellite at '+AT()+': they make '+n.toLocaleString('en-US')+' watts of heat.'}; });
S('9·space.s_moon','9·space','kilograms','a load for the Moon',()=>{ const n=pk([100,200,500,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' books a load for the Moon at '+AT()+': '+n.toLocaleString('en-US')+' kg to be landed.'}; });
