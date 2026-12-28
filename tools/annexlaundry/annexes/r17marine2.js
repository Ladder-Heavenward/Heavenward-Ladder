/* 17·marine2 What Turns the Propeller? (boats and ships, rung 17). Techniques: direct-drive, staged-turbine, reduction-gear,
   shaft-line, power-station, pod, waterjet, blade-disc. Numbers only from the page: 10,000 kW at 90 turns a minute, power as the cube
   of the turns, fuel a mile as the square of the speed (0.81 at nine tenths); a jet of √(2h), so a fall of v²/2 for a jet of v, blades best at half the jet, n stages
   each slower by √n (16 stages, 1550 to 387 m/s); 5,000 to 100 turns a minute in two stages that multiply, each passing on 0.98;
   thrust-block pads 2 MPa (1,500 kN on 0.75 m²); sets run = load over four fifths of one set, rounded up (6 sets of 8 MW, 25 MW
   takes 4); waterjet push = water thrown a second times the gain in speed, useful share 2 over one plus jet speed over craft speed,
   power in = push times craft speed over that share (200 kN, 18 and 27 m/s, 4,500 kW). Other turns, ratios, falls, loads and speeds
   are cases. No link: the shaft's diameter (a cube root with π) and the turning effect from power (power over 2π times the turns)
   leave π in the answer; the pod's comparison uses rounded shares (1.03 ÷ 0.62), not exact; the blade disc has no amount to work. */
//@nl
const W3_r17marine2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* direct-drive: on the propeller's curve power goes as the cube of the turns */
nl('17·marine2.curve',{cite:'the direct-drive technique',mk:()=>({k:pick([Q(1,2),Q(3,4),Q(2,3),Q(4,5),Q(1,3)])}),
  say:(p,x,nm)=>'a slow two-stroke bolted to a fixed propeller gives '+nm+' thousand kilowatts at full turns; on the propeller’s curve power goes as the cube of the turns: give its power at '+qs(p.k)+' of those turns, in thousands of kilowatts',
  f:(x,p)=>qpos(x)?qm(x,qm(p.k,qm(p.k,p.k))):null,
  w:(x,p)=>W3_r17marine2(qm(x,qm(p.k,qm(p.k,p.k))),[['power is taken to go as the turns',qm(x,p.k)],['the turns are squared, not cubed',qm(x,qm(p.k,p.k))],['the ratio is turned over',qd(x,qm(p.k,qm(p.k,p.k)))],['the turns lost are cubed, not the turns kept',qm(x,qpow(qsub(Q(1),p.k),3))]]),
  ln:(x,p,r)=>qs(x)+' × ('+qs(p.k)+')³ = '+r});
/* power-station: sets to run = the load over four fifths of one set, rounded up */
nl('17·marine2.sets',{cite:'the power-station technique',mk:()=>pick([{S:8,N:6},{S:6,N:6},{S:10,N:4},{S:5,N:8},{S:12,N:4}]),
  say:(p,x,nm)=>'a diesel-electric ship has '+p.N+' generator sets of '+p.S+' MW each and runs as many as the load over four fifths of one set, rounded up, so each works near its best; give the sets to run for a load of '+nm+' MW',
  f:(x,p)=>{ const n=wh(x); if(!(n>=1)) return null; const r=Math.ceil(5*n/(4*p.S)); return r<=p.N?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), r=Math.ceil(5*n/(4*p.S)); return W3_r17marine2(Q(r),[['the four fifths is left out, each set run to full load',Math.ceil(n/p.S)],['the count is not rounded up',Math.floor(5*n/(4*p.S))],['every set is run all the time',p.N],['one set too many is run',r+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ (0.8 × '+p.S+') = '+qs(Q(5*wh(x),4*p.S))+', rounded up: '+r});
/* waterjet: the useful share is 2 over one plus the jet's speed over the craft's */
nl('17·marine2.share',{cite:'the waterjet technique',mk:()=>({}),
  say:(p,x,nm)=>'a waterjet throws water out at '+nm+' times the craft’s speed; its useful share is 2 over one plus that ratio: give the share',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(11))?qd(Q(2),qa(Q(1),x)):null,
  w:x=>W3_r17marine2(qd(Q(2),qa(Q(1),x)),[['the share is taken as one over the ratio',qd(Q(1),x)],['the one is left out',qd(Q(2),x)],['the 2 is left out',qd(Q(1),qa(Q(1),x))],['the share is turned over',qd(qa(Q(1),x),Q(2))]]),
  ln:(x,p,r)=>'2 ÷ (1 + '+qs(x)+') = '+r});
/* waterjet: the water thrown each second is the push over the jet's gain in speed */
nl('17·marine2.flow',{cite:'the waterjet technique',mk:()=>pick([{v:18,j:27},{v:10,j:15},{v:12,j:20},{v:20,j:30},{v:15,j:20},{v:16,j:24}]),
  say:(p,x,nm)=>'a fast craft at '+p.v+' m/s needs a push of '+nm+' kilonewtons from waterjets throwing water out at '+p.j+' m/s; the push is the water thrown each second times the jet’s gain in speed: give the water thrown, in tonnes a second',
  f:(x,p)=>qpos(x)?qd(x,Q(p.j-p.v)):null,
  w:(x,p)=>W3_r17marine2(qd(x,Q(p.j-p.v)),[['the push is divided by the jet’s whole speed',qd(x,Q(p.j))],['the push is divided by the craft’s speed',qd(x,Q(p.v))],['the push is multiplied by the gain',qm(x,Q(p.j-p.v))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.j+' − '+p.v+') = '+r});
sd('17·marine2.loads','17·marine2','loads, powers and speed ratios',()=>pick([pick([10,16,20,25,30,38]),pick([Q(3,2),Q(5,3),2,3,Q(5,2)]),pick([90,100,180,200,240])]));
//@st
const B_r17marine2=BigInt, PR_r17marine2=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r17marine2={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r17marine2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17marine2){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17marine2[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r17marine2[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17marine2(Math.round(v.p)), d=B_r17marine2(v.q); if(k>=0) n*=B_r17marine2(10)**B_r17marine2(k); else d*=B_r17marine2(10)**B_r17marine2(-k); if(n%d!==B_r17marine2(0)) continue; const t=n/d; if(t>=B_r17marine2(10)&&t<B_r17marine2(10000)) return true; } return false; };
const V_r17marine2=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17marine2(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17marine2=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ok=cs.filter(p=>{ try{ return OK_r17marine2(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
/* direct-drive: a voyage's fuel at full speed to its fuel at k of the speed, as the speed squared */
const F_r17marine2_fuel=(p,x)=>qm(x,qm(p.k,p.k)),
  W_r17marine2_fuel=(p,x)=>V_r17marine2(F_r17marine2_fuel(p,x),[[qm(x,qm(p.k,qm(p.k,p.k))),'the power’s cube is used, forgetting the voyage takes longer'],[qm(x,p.k),'the fuel is taken to go as the speed'],[x,'the fuel for the voyage is taken not to change'],[qd(x,qm(p.k,p.k)),'the slower voyage is taken to cost more']],'tonnes');
T('17·marine2.fuel','17·marine2','tonnes','tonnes','the direct-drive technique',
  q=>PK_r17marine2([Q(9,10),Q(4,5),Q(3,4),Q(1,2),Q(2,3)].map(k=>({k})),F_r17marine2_fuel,W_r17marine2_fuel,'tonnes',q),
  p=>'that is the fuel a ship with a slow two-stroke on a fixed propeller burns over a voyage at full speed; on the propeller’s curve power goes as the cube of the speed and the voyage takes longer by one over the speed, so the fuel for the voyage goes as the speed squared: find the fuel for the same voyage at '+qs(p.k)+' of the speed, in tonnes',
  F_r17marine2_fuel,W_r17marine2_fuel);
/* staged-turbine: a jet's speed to the steam fall that made it, h = v²/2 (the jet is √(2h)) */
const F_r17marine2_fall=(p,x)=>qd(qm(x,x),Q(2)),
  W_r17marine2_fall=(p,x)=>V_r17marine2(F_r17marine2_fall(p,x),[[qm(x,x),'the half in the energy of motion is forgotten'],[qd(x,Q(2)),'the speed is halved, not squared'],[qd(qm(x,x),Q(4)),'the jet is taken at the blades’ speed, half its own'],[qm(x,Q(2)),'the speed is doubled, not squared']],'joules a kilogram');
T('17·marine2.fall','17·marine2','metres a second','joules a kilogram','the staged-turbine technique',
  (q,c)=>q.v&&qf(q.v)<=2000?PK_r17marine2([{}],F_r17marine2_fall,W_r17marine2_fall,'joules a kilogram',q):null,
  ()=>'that is the speed of a steam jet leaving a ring of nozzles; each kilogram’s energy of motion, half its speed squared, is the heat it gave up in its fall: find that fall, in joules a kilogram',
  F_r17marine2_fall,W_r17marine2_fall);
/* staged-turbine: blades that turn a jet straight back do best at half its speed */
const F_r17marine2_blade=(p,x)=>qd(x,Q(2)),
  W_r17marine2_blade=(p,x)=>V_r17marine2(F_r17marine2_blade(p,x),[[x,'the blades are taken to do best at the jet’s own speed'],[qd(x,Q(4)),'the half is taken twice'],[qm(x,Q(2)),'the blades are taken to run twice as fast as the jet']],'metres');
T('17·marine2.blade','17·marine2','metres a second','metres a second','the staged-turbine technique',
  q=>PK_r17marine2([{}],F_r17marine2_blade,W_r17marine2_blade,'metres',q),
  ()=>'that is the speed of a steam jet striking curved blades that turn it straight back; the power for each kilogram a second is twice the blade speed times the jet’s speed less the blade speed, and its slope is zero at the best blade speed: find that blade speed, in metres a second',
  F_r17marine2_blade,W_r17marine2_blade);
/* staged-turbine: a whole fall's jet to each stage's jet, slower by √n over n equal stages */
const F_r17marine2_stage=(p,x)=>qd(x,Q(p.r)),
  W_r17marine2_stage=(p,x)=>V_r17marine2(F_r17marine2_stage(p,x),[[qd(x,Q(p.r*p.r)),'the jet is divided by the stages, not their square root'],[qm(x,Q(p.r)),'the stages are taken to speed the jet up'],[x,'splitting the fall is taken to leave each jet as fast'],[qd(x,Q(2*p.r)),'the blade speed, half each jet, is given']],'metres');
T('17·marine2.stage','17·marine2','metres a second','metres a second','the staged-turbine technique',
  q=>PK_r17marine2([2,3,4,5].map(r=>({r})),F_r17marine2_stage,W_r17marine2_stage,'metres',q),
  p=>'that is the speed of the jet a whole steam fall would make at once; the fall is split equally over '+(p.r*p.r)+' stages, and since a jet goes as the square root of its fall, each stage’s jet is slower by the square root of the stages: find each stage’s jet speed, in metres a second',
  F_r17marine2_stage,W_r17marine2_stage);
/* reduction-gear: an engine's turns a minute to the propeller's, through two stages that multiply */
const F_r17marine2_gear=(p,x)=>qd(x,Q(p.a*p.b)),
  W_r17marine2_gear=(p,x)=>V_r17marine2(F_r17marine2_gear(p,x),[[qd(x,Q(p.a+p.b)),'the stage ratios are added, not multiplied'],[qd(x,Q(p.a)),'only the first pair is counted'],[qm(x,Q(p.a*p.b)),'the gears are taken to speed the propeller up'],[qd(x,Q(p.b)),'only the second pair is counted']],'turns a minute');
T('17·marine2.gear','17·marine2','turns a minute','turns a minute','the reduction-gear technique',
  q=>PK_r17marine2([[5,10],[4,5],[6,8],[3,4],[5,6],[4,10],[7,7]].map(([a,b])=>({a,b})),F_r17marine2_gear,W_r17marine2_gear,'turns a minute',q),
  p=>'that is the speed of a fast engine; it reaches the propeller through two pairs of gears in turn, of '+p.a+' to 1 and '+p.b+' to 1, and gears in turn multiply: find the propeller’s turns a minute',
  F_r17marine2_gear,W_r17marine2_gear);
/* reduction-gear: the turning effect in to the turning effect at the propeller, times the ratio and 0.98 a stage */
const F_r17marine2_torque=(p,x)=>{ let v=qm(x,Q(p.R)); for(let i=0;i<p.s;i++) v=qm(v,Q(49,50)); return v; },
  W_r17marine2_torque=(p,x)=>{ let l=x; for(let i=0;i<p.s;i++) l=qm(l,Q(49,50)); return V_r17marine2(F_r17marine2_torque(p,x),[[qm(x,Q(p.R)),'the losses in the gears are left out'],[qd(x,Q(p.R)),'the turning effect is taken to fall with the turns'],[l,'the turning effect is taken to pass through unchanged, like the power'],p.s===2?[qm(qm(x,Q(p.R)),Q(49,50)),'only one stage’s loss is taken']:[qm(qm(x,Q(p.R)),Q(48,50)),'the loss is taken twice']],'newton metres of turning push'); };
T('17·marine2.torque','17·marine2','newton metres of turning push','newton metres of turning push','the reduction-gear technique',
  q=>PK_r17marine2([{R:5,s:1},{R:10,s:1},{R:4,s:1},{R:8,s:1},{R:20,s:2},{R:50,s:2},{R:25,s:2}],F_r17marine2_torque,W_r17marine2_torque,'newton metres of turning push',q),
  p=>'that is the turning effect a fast engine puts into its reduction gears; the gears turn the propeller '+p.R+' times slower in '+(p.s===1?'one stage':'two stages')+', each stage passing on 0.98 of the power, so the turning effect grows by the ratio less the losses: find the turning effect at the propeller',
  F_r17marine2_torque,W_r17marine2_torque);
/* shaft-line: the propeller's push to the thrust block's pad area, push over the allowed pressure */
const F_r17marine2_pads=(p,x)=>qd(x,Q(1000*p.m)),
  W_r17marine2_pads=(p,x)=>V_r17marine2(F_r17marine2_pads(p,x),[[qd(x,Q(p.m)),'the megapascals are taken as kilonewtons a square metre'],[qm(x,Q(p.m,1000)),'the push is multiplied by the pressure'],[qd(x,Q(100*p.m)),'a megapascal is taken as a hundred kilonewtons a square metre'],[qd(x,Q(2000*p.m)),'the push is shared between two blocks']],'square metres');
T('17·marine2.pads','17·marine2','kilonewtons','square metres','the shaft-line technique',
  q=>PK_r17marine2([2,3,4,5].map(m=>({m})),F_r17marine2_pads,W_r17marine2_pads,'square metres',q),
  p=>'that is the push a propeller drives into its shaft; a thrust block hands it to the hull through tilting pads allowed '+p.m+' MPa, a thousand kilonewtons a square metre for each megapascal: find the pad area, in square metres',
  F_r17marine2_pads,W_r17marine2_pads);
/* waterjet: the push a fast craft needs to the power put into its jets, push times craft speed over the useful share */
const F_r17marine2_jetpow=(p,x)=>qd(qm(x,Q(p.v)),Q(2*p.v,p.v+p.j)),
  W_r17marine2_jetpow=(p,x)=>V_r17marine2(F_r17marine2_jetpow(p,x),[[qm(x,Q(p.v)),'the useful share is left out'],[qm(x,Q(p.j)),'the jet’s speed is used, not the craft’s'],[qm(qm(x,Q(p.v)),Q(2*p.v,p.v+p.j)),'the share is multiplied in, not divided out']],'kilowatts');
T('17·marine2.jetpow','17·marine2','kilonewtons','kilowatts','the waterjet technique',
  q=>PK_r17marine2([{v:18,j:27},{v:10,j:15},{v:12,j:20},{v:20,j:30},{v:15,j:20},{v:16,j:24}],F_r17marine2_jetpow,W_r17marine2_jetpow,'kilowatts',q),
  p=>'that is the push a fast craft needs at '+p.v+' m/s from waterjets throwing water out at '+p.j+' m/s; the jets’ useful share is 2 over one plus the jet’s speed over the craft’s, and the power put in is the push times the craft’s speed over that share: find it, in kilowatts',
  F_r17marine2_jetpow,W_r17marine2_jetpow);
//@src
S('17·marine2.s_torque','17·marine2','newton metres of turning push','a turbine’s turning effect',()=>{ const n=pk([500,1000,1250,2500,5000,7500]), w=pk(WHO); return {v:Q(n),story:w+' reads the turning effect a small turbine puts into its gears at '+AT()+': '+n.toLocaleString('en-US')+' newton metres.'}; });
S('17·marine2.s_engine','17·marine2','turns a minute','a fast engine’s speed',()=>{ const n=pk([1500,3000,3600,4000,5000,6000]), w=pk(WHO); return {v:Q(n),story:w+' reads a ship’s turbine at '+AT()+': '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('17·marine2.s_voyage','17·marine2','tonnes','a voyage’s fuel',()=>{ const n=pk([200,300,400,500,800,1000]), w=pk(WHO); return {v:Q(n),story:w+' totals the fuel a bulk carrier burned on a voyage at full speed at '+AT()+': '+n+' tonnes.'}; });
S('17·marine2.s_ferry','17·marine2','kilonewtons','a fast ferry’s push',()=>{ const n=pk([100,150,200,240,300]), w=pk(WHO); return {v:Q(n),story:w+' finds the push a fast ferry needs at full speed at '+AT()+': '+n+' kilonewtons.'}; });
