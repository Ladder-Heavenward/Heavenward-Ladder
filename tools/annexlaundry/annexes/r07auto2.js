/* 7·auto2 How Does a Spark Get to the Right Cylinder? (road vehicles). Techniques: coil, distributor, fill, advance, two-reading,
   magneto. Numbers only from the page: a 12 V battery, a low side of about 3 Ω, 4 A, 48 W; a kick of about 300 V and about 100 turns
   on the high side for each on the low; 720 crank degrees a cycle, the shaft at half the crank's speed; the points closed 54 of 90
   shaft degrees, 3/5 of the gap; 3000 turns a minute gives a 10 ms gap with four cylinders; 6 crank degrees each ms at 1000 turns a
   minute, a burn of 4 ms there and 2.5 ms at three times the speed, the peak 15 degrees after the top. Other resistances, turns
   ratios, closed shares, speeds and burn times are made-up cases.
   No new units.
   No link: the two-reading technique adds a speed part and a load part the page gives only in words (little, some, most); the
   magneto technique gives a spark whose size the page does not put a number on. */
//@nl
const W3_r07auto2=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?Q(v0):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* distributor: each cylinder fires once in a cycle of 720 crank degrees, so the gap is 720 ÷ n */
nl('7·auto2.gap',{cite:'the distributor technique',mk:()=>({}),
  say:(p,x,nm)=>'an engine of '+nm+' cylinders fires each of them once in every two turns of the crank, evenly spaced; give the crank degrees between one firing and the next',
  f:x=>{ const n=wh(x); return n>=2&&n<=12&&720%n===0?Q(720/n):null; },
  w:x=>{ const n=wh(x); return W3_r07auto2(Q(720/n),[['one crank turn is taken as the whole cycle',360/n],['the gaps are counted as one fewer than the cylinders',720%(n-1)===0?720/(n-1):null],['the shaft’s degrees are given, not the crank’s',360/n],['the four-cylinder gap of 180 is shared among the cylinders',180%n===0?180/n:null],['the cycle is shared by half the cylinders',1440/n<=999?1440/n:null]]); },
  ln:(x,p,r)=>'720 ÷ '+qs(x)+' = '+r});
sd('7·auto2.counts','7·auto2','cylinder counts',()=>pick([2,3,4,5,6,8,10,12]));
//@st
const V3_r07auto2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* coil: the low side's resistance to its current from a 12 V battery */
T('7·auto2.amps','7·auto2','ohms','amps','the coil technique',
  q=>qf(q.v)>=1&&qf(q.v)<=24&&nice(qd(Q(12),q.v))?{}:null,
  ()=>'that is the resistance of the low side of an ignition coil fed from a 12 V battery, the current going as the push over the resistance: find the current while the points are closed, in amps',
  (p,x)=>qd(Q(12),x),
  (p,x)=>V3_r07auto2(qd(Q(12),x),[[qm(x,Q(12)),'the push is multiplied by the resistance'],[qd(x,Q(12)),'the resistance is divided by the push'],[qd(Q(24),x),'the battery is taken as 24 V']]));
/* coil: the current in the low side to the power it takes from the 12 V battery */
T('7·auto2.watts','7·auto2','amps','watts','the coil technique',
  q=>qf(q.v)<=50&&nice(qm(q.v,Q(12)))?{}:null,
  ()=>'that is the current in the low side of an ignition coil while the points are closed, fed from a 12 V battery: find the power it takes, in watts',
  (p,x)=>qm(x,Q(12)),
  (p,x)=>V3_r07auto2(qm(x,Q(12)),[[qd(x,Q(12)),'the current is divided by the push'],[qa(x,Q(12)),'the push is added to the current'],[qm(x,Q(144)),'the push is squared']]));
/* coil: the low side's kick to the high side's push, about the ratio of turns */
T('7·auto2.kick','7·auto2','volts','volts','the coil technique',
  q=>{ if(qf(q.v)<50||qf(q.v)>900) return null; const n=pk([60,80,100].filter(n=>nice(qm(q.v,Q(n)))&&qf(q.v)*n<=99999)); return n?{n}:null; },
  p=>'that is the kick on the low side of an ignition coil as the points open, and its high side has about '+p.n+' turns for every turn of the low side on the same iron: find the push on the high side, in volts',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V3_r07auto2(qm(x,Q(p.n)),[[qd(x,Q(p.n)),'the ratio of turns is turned round'],[x,'the high side is taken to get the same push'],[qa(x,Q(p.n)),'the ratio is added, not multiplied'],[qm(x,Q(12)),'the battery’s 12 V is taken as the ratio']]));
/* distributor: a crank angle to the distributor shaft's angle, the shaft at half the crank's speed */
T('7·auto2.shaft','7·auto2','degrees of angle','degrees of angle','the distributor technique',
  q=>qf(q.v)>0&&qf(q.v)<=720&&nice(qd(q.v,Q(2)))?{}:null,
  ()=>'that is an angle the crank of an engine turns, and the distributor shaft is geared to turn once in two crank turns: find the angle the shaft turns, in degrees',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V3_r07auto2(qd(x,Q(2)),[[qm(x,Q(2)),'the shaft is taken to turn twice as fast as the crank'],[x,'the shaft is taken to turn at the crank’s speed'],[qd(x,Q(4)),'the halving is done twice']]));
/* fill: engine speed to the time of one firing gap, two crank turns shared among n cylinders */
T('7·auto2.gaptime','7·auto2','turns a minute','milliseconds','the fill technique',
  (q,c)=>{ if(qf(q.v)<100||qf(q.v)>12000) return null; const n=pk([4,6,8].filter(n=>nice(qd(Q(120000),qm(q.v,Q(n)))))); return n?{n}:null; },
  p=>'that is the speed of an engine of '+p.n+' cylinders, each firing once in two turns of the crank, and a minute is 60,000 ms: find the time of one firing gap, in milliseconds',
  (p,x)=>qd(Q(120000),qm(x,Q(p.n))),
  (p,x)=>V3_r07auto2(qd(Q(120000),qm(x,Q(p.n))),[[qd(Q(60000),qm(x,Q(p.n))),'each cylinder is taken to fire once a crank turn'],[qd(Q(120000),x),'the cylinders are left out, as if the gap were the whole cycle'],[qd(Q(2000),qm(x,Q(p.n))),'the minute is taken as 1,000 ms']]));
/* fill: the firing gap's time to the time the coil gets to fill, the closed share of it */
T('7·auto2.fill','7·auto2','milliseconds','milliseconds','the fill technique',
  (q,c)=>{ if(qf(q.v)>100) return null; const s=pk([Q(3,5),Q(1,2),Q(2,3)].filter(s=>nice(qm(q.v,s)))); return s?{s}:null; },
  p=>'that is the time of one firing gap, and the distributor’s points are closed for '+qs(p.s)+' of each gap while the coil fills: find the time the coil gets to fill, in milliseconds',
  (p,x)=>qm(x,p.s),
  (p,x)=>V3_r07auto2(qm(x,p.s),[[qm(x,qa(Q(1),qm(p.s,Q(-1)))),'the open share is used, not the closed'],[qd(x,p.s),'the gap is divided by the share'],[x,'the coil is taken to fill for the whole gap']]));
/* advance: the flame's burning time to the advance, the crank angle turned meanwhile less the 15 degrees after the top */
T('7·auto2.adv','7·auto2','milliseconds','degrees of angle','the advance technique',
  (q,c)=>{ if(qf(q.v)<=0||qf(q.v)>20) return null; const k=pk([1,2,3].filter(k=>{ const v=qm(q.v,Q(6*k)); return nice(v)&&qf(v)>15&&qf(v)<=90; })); return k?{k}:null; },
  p=>'that is how long the flame in an engine turning '+(p.k*1000).toLocaleString('en-US')+' times a minute takes to build to its peak, and the peak should land 15 crank degrees after the top; at 1000 turns a minute the crank turns 6 degrees each ms'+(p.k>1?', and at '+p.k+' times the speed '+p.k+' times as far':'')+': find how many crank degrees before the top the plug must fire',
  (p,x)=>qa(qm(x,Q(6*p.k)),Q(-15)),
  (p,x)=>V3_r07auto2(qa(qm(x,Q(6*p.k)),Q(-15)),[[qm(x,Q(6*p.k)),'the 15 degrees after the top are left out'],[qa(qm(x,Q(6*p.k)),Q(15)),'the 15 degrees are added, not taken off'],[qa(qm(x,Q(3*p.k)),Q(-15)),'the shaft’s degrees are used, half the crank’s'],[qa(qm(x,Q(6)),Q(-15)),'the 6 degrees each ms at 1000 turns a minute are used at every speed']]),{par:1});
//@src
S('7·auto2.s_coil','7·auto2','ohms','an ignition coil',()=>{ const n=pk([2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' measures an old ignition coil’s low side at '+AT()+': '+n+' ohms.'}; });
S('7·auto2.s_rev','7·auto2','turns a minute','an engine on a test bench',()=>{ const n=pk([1000,1500,2000,3000,4000,6000]), w=pk(WHO); return {v:Q(n),story:w+' runs an engine on a test bench at '+AT()+': it turns '+n.toLocaleString('en-US')+' times a minute.'}; });
