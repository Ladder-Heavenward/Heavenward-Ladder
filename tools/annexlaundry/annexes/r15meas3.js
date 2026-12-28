/* 15·meas3 How Is a Sensor Calibrated and Its Drift Caught? (measuring instruments, rung 15). Techniques: zero-and-span, curve,
   straightness, drift, check-standard. Numbers only from the page: a loop of 4 mA at no pressure and 20 mA at 10 bar (1,000 kPa);
   the bead's table, 0, 25, 50, 75 and 100 degrees against 33.6, 10.0, 3.6, 1.5 and 0.7 kΩ, read by a straight chord between points;
   drift no faster than 0.06% of span a year, allowance 0.25%, as-left up to 0.05%, so 0.20 over 0.06, about 3.3 years; a check
   standard's limits at three spreads each side of its mean. Other ranges, drift rates, allowances and spreads are made-up cases;
   the bead readings dealt are ones whose chord lands on a tenth of a degree.
   No link: straightness, since its errors are hundredths of a percent of span, finer than the walk shows or a number link may hold. */
//@nl
const W_r15meas3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* drift: the longest gap between calibrations, (allowance − as-left) over the drift rate, all in hundredths of a percent of span */
nl('15·meas3.gap',{cite:'the drift technique',mk:()=>pick([{A:25,L:5},{A:50,L:10},{A:30,L:6},{A:20,L:4},{A:40,L:10},{A:25,L:1}]),
  say:(p,x,nm)=>'a sensor’s error drifts no faster than '+nm+' hundredths of a percent of span a year; its allowance is '+p.A+' hundredths and it is left after calibration with an error of up to '+p.L+'; give the longest gap between calibrations that keeps it inside, in years',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=40?Q(p.A-p.L,n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r15meas3(Q(p.A-p.L,n),[['the as-left error is forgotten',Q(p.A,n)],['the as-left error is added to the allowance',Q(p.A+p.L,n)],['the sum is turned over, rate over room',Q(n,p.A-p.L)],['the room is multiplied by the rate',Q((p.A-p.L)*n)]]); },
  ln:(x,p,r)=>'('+p.A+' − '+p.L+') ÷ '+qs(x)+' = '+r});
/* check-standard: limits at three spreads each side of the check standard's mean; how far apart they are */
nl('15·meas3.limits',{cite:'the check-standard technique',mk:()=>({}),
  say:(p,x,nm)=>'a check weight’s daily readings on a balance spread by '+nm+' milligrams about their mean; the limits are set three spreads each side of the mean: give how far apart the upper and lower limits are, in milligrams',
  f:x=>qpos(x)&&qlt(x,Q(100))?qm(x,Q(6)):null,
  w:x=>W_r15meas3(qm(x,Q(6)),[['only one side of the mean is counted',qm(x,Q(3))],['the limits are set one spread each side',qm(x,Q(2))],['three spreads are taken as the whole width',qm(x,Q(3,2))]]),
  ln:(x,p,r)=>'2 × 3 × '+qs(x)+' = '+r});
sd('15·meas3.rates','15·meas3','drift rates and spreads',()=>pick([pick([6,4,5,8,10,2,3]),pick([1,2,3,Q(1,2),Q(3,2)])]));
//@st
const F_r15meas3=a=>a.p/a.q;
const SI_r15meas3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15meas3=v=>nice(v)&&SI_r15meas3(v);
const V_r15meas3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15meas3(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r15meas3=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const RG_r15meas3=[[1000,'10 bar'],[1600,'16 bar'],[400,'4 bar'],[2000,'20 bar'],[600,'6 bar']];
/* zero-and-span: kilopascals on a sensor to the milliamps it sends, 4 mA at no pressure and 20 mA at the top of its range */
T('15·meas3.loop','15·meas3','kilopascals','milliamps','the zero-and-span technique',
  (q,c)=>{ const R=pk(RG_r15meas3.filter(([R])=>F_r15meas3(q.v)<=R&&OK_r15meas3(qa(Q(4),qm(q.v,Q(16,R)))))); return R?{R:R[0],b:R[1]}:null; },
  p=>'that is the pressure on a sensor set to send 4 mA at no pressure and 20 mA at '+p.R.toLocaleString('en-US')+' kPa ('+p.b+'), the top of its range, in a straight line: find the current it sends, in milliamps',
  (p,x)=>qa(Q(4),qm(x,Q(16,p.R))),
  (p,x)=>V_r15meas3(qa(Q(4),qm(x,Q(16,p.R))),[[qm(x,Q(16,p.R)),'the 4 mA at the bottom of the range is left out'],[qa(Q(4),qm(x,Q(20,p.R))),'the top current is taken as the span'],[qm(x,Q(20,p.R)),'the line is drawn through no current at no pressure']]));
/* zero-and-span: milliamps from a sensor back to the kilopascals it reads */
T('15·meas3.read','15·meas3','milliamps','kilopascals','the zero-and-span technique',
  (q,c)=>{ if(!(F_r15meas3(q.v)>4)||F_r15meas3(q.v)>20) return null; const R=pk(RG_r15meas3.filter(([R])=>OK_r15meas3(qm(qa(q.v,Q(-4)),Q(R,16))))); return R?{R:R[0],b:R[1]}:null; },
  p=>'that is the current from a pressure sensor set to send 4 mA at no pressure and 20 mA at '+p.R.toLocaleString('en-US')+' kPa ('+p.b+'), in a straight line: find the pressure it reads, in kilopascals',
  (p,x)=>qm(qa(x,Q(-4)),Q(p.R,16)),
  (p,x)=>V_r15meas3(qm(qa(x,Q(-4)),Q(p.R,16)),[[qm(x,Q(p.R,16)),'the 4 mA zero is not taken off'],[qm(qa(x,Q(-4)),Q(p.R,20)),'the top current is taken as the span'],[qm(x,Q(p.R,20)),'the current is taken as a share of 20 mA']]));
/* curve: a bead's kilohms to degrees, by a straight chord between the two calibration points either side */
const TB_r15meas3=[[0,Q(168,5)],[25,Q(10)],[50,Q(18,5)],[75,Q(3,2)],[100,Q(7,10)]];
T('15·meas3.chord','15·meas3','kilohms','degrees','the curve technique',
  (q,c)=>{ for(let i=0;i<4;i++){ const [t0,R0]=TB_r15meas3[i], [t1,R1]=TB_r15meas3[i+1]; if(F_r15meas3(q.v)<F_r15meas3(R0)&&F_r15meas3(q.v)>F_r15meas3(R1)){ const r=qa(Q(t0),qm(Q(25),qd(qa(R0,qn(q.v)),qa(R0,qn(R1))))); return OK_r15meas3(r)?{i,t0,t1,R0,R1}:null; } } return null; },
  p=>'that is the reading of a temperature bead calibrated in a water bath at '+p.t0+' degrees, where it read '+D_r15meas3(p.R0)+' kΩ, and at '+p.t1+' degrees, where it read '+D_r15meas3(p.R1)+' kΩ; its curve is run backwards by a straight chord between those two points: find the temperature, in degrees',
  (p,x)=>qa(Q(p.t0),qm(Q(25),qd(qa(p.R0,qn(x)),qa(p.R0,qn(p.R1))))),
  (p,x)=>V_r15meas3(qa(Q(p.t0),qm(Q(25),qd(qa(p.R0,qn(x)),qa(p.R0,qn(p.R1))))),[[qa(Q(p.t0),qm(Q(25),qd(qa(x,qn(p.R1)),qa(p.R0,qn(p.R1))))),'the share of the way is measured from the wrong end'],[qm(Q(25),qd(qa(p.R0,qn(x)),qa(p.R0,qn(p.R1)))),'the lower temperature is not added to the share of the 25 degrees'],[Q(qf(qa(p.R0,qn(x)))<qf(qa(x,qn(p.R1)))?p.t0:p.t1),'the nearest calibration point is read'],[qa(Q(p.t0),qd(qa(p.R0,qn(x)),qa(p.R0,qn(p.R1)))),'the share of the way is added as degrees, not as a share of 25']]));
//@src
S('15·meas3.s_main','15·meas3','kilopascals','a water main’s pressure',()=>{ const n=pk([250,400,500,750,600,200]), w=pk(WHO); return {v:Q(n),story:w+' reads the pressure in a water main at '+AT()+' on a test gauge: '+n+' kilopascals.'}; });
S('15·meas3.s_bead','15·meas3','kilohms','a temperature bead',()=>{ const n=pk([Q(109,5),Q(34,5),Q(11,10),Q(47,50),Q(43,50),Q(39,50)]), w=pk(WHO); return {v:n,story:w+' reads a temperature bead in a tank at '+AT()+': '+(n.q===1?n.p:(n.p/n.q).toFixed(n.q===50?2:1))+' kilohms.'}; });
S('15·meas3.s_pipe','15·meas3','kilohms','a bead on a hot-water pipe',()=>{ const n=pk([Q(109,5),Q(34,5),Q(11,10),Q(47,50),Q(43,50),Q(39,50)]), w=pk(WHO); return {v:n,story:w+' reads a temperature bead clipped to a hot-water pipe at '+AT()+': '+(n.q===1?n.p:(n.p/n.q).toFixed(n.q===50?2:1))+' kilohms.'}; });
S('15·meas3.s_loop','15·meas3','milliamps','a sensor’s loop current',()=>{ const n=pk([12,8,10,16,6,14]), w=pk(WHO); return {v:Q(n),story:w+' clips a meter into a pressure sensor’s loop at '+AT()+': it carries '+n+' milliamps.'}; });
