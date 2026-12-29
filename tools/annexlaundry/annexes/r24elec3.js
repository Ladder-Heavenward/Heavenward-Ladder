/* 24·elec3 How Does a Generator Stay in Step With the Grid? (electrical engineering, rung 24). Techniques: flyball, droop-sharing,
   in-step, equal-area, ride-through, area-error. Numbers only from the page: balls hang g/ω² below the hinge (g taken as 9.8 metres a
   second each second, a textbook constant); a droop of 5% raises output by the whole rating for a 2.5 Hz fall on 50 Hz, so 300 and
   600 MW machines take 90 MW as 30 and 60 with a fall of 0.25 Hz; lamps dark every 5 s mean a drift of 0.2 Hz; the first fall is the
   loss share times 50 Hz over 2H (0.05 × 50 / 10 = 0.25 Hz a second); with the spare used up the frequency heads 50 × (loss − spare)
   low (2.5 Hz). Other ratings, droops, speeds, stores and losses are made-up cases. Megawatts stay in number links, beyond a station.
   No link: equal-area needs π and an angle from its cosine (79.6°) and a square root for the clearing time; area-error gives the
   loss itself for the area with the loss and 0 for the other, a copy or nothing, and its fall is the droop-sharing fall again. */
//@nl
const W_r24elec3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const M_r24elec3=()=>pick([[300,5,600,5],[300,4,600,6],[400,5,400,10],[200,5,600,5],[500,4,500,5]]);
/* droop-sharing: each machine takes its rating over its droop's part of a new load */
nl('24·elec3.part',{cite:'the droop-sharing technique',mk:()=>{ const [a,ra,b,rb]=M_r24elec3(); return {a,ra,b,rb}; },
  say:(p,x,nm)=>'a '+p.a+' MW machine with a droop of '+p.ra+'% and a '+p.b+' MW machine with a droop of '+p.rb+'% feed one grid in lockstep, and '+nm+' MW more load comes on; give the first machine’s part, in MW',
  f:(x,p)=>qpos(x)&&x.p<=999?qm(x,Q(p.a*p.rb,p.a*p.rb+p.b*p.ra)):null,
  w:(x,p)=>W_r24elec3(qm(x,Q(p.a*p.rb,p.a*p.rb+p.b*p.ra)),[['the load is shared by rating alone, the droops left out',qm(x,Q(p.a,p.a+p.b))],['the load is split equally',qm(x,Q(1,2))],['the other machine’s part is given',qm(x,Q(p.b*p.ra,p.a*p.rb+p.b*p.ra))],['the machine with the larger droop is given the larger part',qm(x,Q(p.a*p.ra,p.a*p.ra+p.b*p.rb))]]),
  ln:(x,p,r)=>'slopes '+p.a+'/'+p.ra+'% and '+p.b+'/'+p.rb+'%: '+qs(x)+' × '+(p.a*p.rb)+'/('+(p.a*p.rb)+' + '+(p.b*p.ra)+') = '+r});
/* droop-sharing: the fall of frequency, 50 Hz times the load over the sum of rating over droop, in millihertz */
nl('24·elec3.fall',{cite:'the droop-sharing technique',mk:()=>{ const [a,ra,b,rb]=M_r24elec3(); return {a,ra,b,rb,S:a*100/ra+b*100/rb}; },
  say:(p,x,nm)=>'a '+p.a+' MW machine with a droop of '+p.ra+'% and a '+p.b+' MW machine with a droop of '+p.rb+'% hold a 50 Hz grid, and '+nm+' MW more load comes on; each moves its output by its rating over its droop times the share by which the frequency falls: give the fall in millihertz',
  f:(x,p)=>qpos(x)?qm(x,Q(50000,p.S)):null,
  w:(x,p)=>W_r24elec3(qm(x,Q(50000,p.S)),[['the 50 Hz is left out',qm(x,Q(1000,p.S))],['only the larger machine is counted',qm(x,Q(50000,Math.max(p.a*100/p.ra,p.b*100/p.rb)))],['the slopes are averaged, not added',qm(x,Q(100000,p.S))]]),
  ln:(x,p,r)=>'50 000 × '+qs(x)+' ÷ ('+p.a+'/'+(p.ra/100)+' + '+p.b+'/'+(p.rb/100)+') = 50 000 × '+qs(x)+' ÷ '+p.S+' = '+r});
/* ride-through: the first fall rate, the loss share times 50 Hz over 2H */
nl('24·elec3.first',{cite:'the ride-through technique',mk:()=>({L:pick([Q(1,20),Q(1,10),Q(1,25),Q(3,100)])}),
  say:(p,x,nm)=>'a 50 Hz grid whose spin store is '+nm+' seconds suddenly loses a share '+qs(p.L)+' of the supply its load needs; give how fast the frequency first falls, before any governor moves, in hertz a second',
  f:(x,p)=>qpos(x)&&qlt(x,Q(31))?qd(qm(p.L,Q(25)),x):null,
  w:(x,p)=>W_r24elec3(qd(qm(p.L,Q(25)),x),[['the 2 is left out',qd(qm(p.L,Q(50)),x)],['the store is multiplied, not divided',qm(qm(p.L,Q(25)),x)],['the 50 Hz is left out',qd(p.L,qm(x,Q(2)))]]),
  ln:(x,p,r)=>qs(p.L)+' × 50 ÷ (2 × '+qs(x)+') = '+r});
/* ride-through: with the spare used up only the load's easing is left, so the frequency heads 50 × (loss − spare) low */
nl('24·elec3.spare',{cite:'the ride-through technique',mk:()=>({s:pick([2,4,5,10])}),
  say:(p,x,nm)=>'a 50 Hz grid loses '+nm+'% of the supply its load needs, but its governors keep only '+p.s+'% spare; once the spare is used up only the load’s easing, one share of load for each share of frequency, is left: give how many hertz low the frequency heads',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.s&&n<=40?Q(n-p.s,2):null; },
  w:(x,p)=>W_r24elec3(Q(x.p-p.s,2),[['the spare is forgotten',Q(x.p,2)],['the spare is added to the loss',Q(x.p+p.s,2)],['the frequency it heads to is given, not its fall',Q(100-x.p+p.s,2)]]),
  ln:(x,p,r)=>'50 × ('+qs(x)+'% − '+p.s+'%) = '+r});
sd('24·elec3.loads','24·elec3','new loads in megawatts, spin stores in seconds and losses in per cent',()=>pick([pick([30,60,90,120,180,45,150]),pick([2,4,5,8,10]),pick([6,8,10,15,20])]));
//@st
const SI_r24elec3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24elec3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24elec3(v);
const V_r24elec3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24elec3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* flyball: the spindle's speed to the balls' height below the hinge, g/ω², in centimetres */
T('24·elec3.balls','24·elec3','radians a second','centimetres','the flyball technique',
  (q,c)=>{ const w2=qm(q.v,q.v), h=qd(Q(980),w2); return qf(q.v)>=2&&qf(q.v)<=40&&OK_r24elec3(h)?{}:null; },
  ()=>'that is the speed of a governor’s spindle, whose balls hang on hinged arms long enough for them to stand out; each ball needs a pull of ω²r toward the spindle and the arm also holds up its weight, so the balls hang g/ω² below the hinge, with g 9.8 metres a second each second: find that height in centimetres',
  (p,x)=>qd(Q(980),qm(x,x)),
  (p,x)=>V_r24elec3(qd(Q(980),qm(x,x)),[[qd(Q(980),x),'the speed is not squared'],[qd(Q(1960),qm(x,x)),'the height is doubled, as if the arm’s pull counted twice'],[qd(qm(x,x),Q(98,10)),'g and ω² are put the other way up'],[qd(Q(98,10),qm(x,x)),'the metres are not turned into centimetres']]));
/* in-step: the time between darks of the lamps to the step drift |f₁ − f₂| */
T('24·elec3.drift','24·elec3','seconds','hertz','the in-step technique',
  (q,c)=>{ const v=qd(Q(1),q.v); return qf(q.v)>=1&&qf(q.v)<=60&&OK_r24elec3(v)?{}:null; },
  ()=>'that is the time between one dark of the lamps across an open generator switch and the next; each lamp sees the difference of two near waves, a wave inside a slow outline that goes bright and dark once each time the two come back into step: find the step drift |f₁ − f₂| in hertz',
  (p,x)=>qd(Q(1),x),
  (p,x)=>V_r24elec3(qd(Q(1),x),[[qd(Q(2),x),'the bright and the dark are each counted as a drift cycle'],[qd(Q(1),qm(x,Q(2))),'from dark to dark is taken as two drift cycles'],[x,'the time is given as the drift']]));
//@src
S('24·elec3.s_lamps','24·elec3','seconds','lamps across a switch',()=>{ const n=pk([2,4,5,8,10]), w=pk(WHO); return {v:Q(n),story:w+' runs up a small generator at '+AT()+' and watches the lamps across the open switch: they go dark every '+n+' seconds.'}; });
