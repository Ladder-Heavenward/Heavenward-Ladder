/* 16·meas2 How Does a Compass or Gyro Find North? (measuring instruments, rung 16). Techniques: compass, deviation, fluxgate,
   gyrocompass, north-finding. Numbers only from the page: variation 3° W changing 8′ E a year, a minute a sixtieth of a degree; true =
   compass + deviation + variation, east plus; deviations over eight headings averaged (0.5° E); a fluxgate part swinging −14 to 26, its
   own share the middle, 6; each half-swing a third of the last (30°, 10°, 3.3°, …); about a degree of error for every 16 knots north or
   south at the equator; the three-point mean (a₁ + 2a₂ + a₃)/4 (12.0, −9.6, 11.6 to 1.1); a rate sensor turned half round, the Earth's
   part half the difference and the false rate half the sum. Other years, headings, swings, speeds and readings are made-up cases.
   No link: the star day's 15.04 degrees an hour is no exact fraction, so the gyrocompass's drift is not linked. */
//@nl
const W_r16meas2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* deviation: the mean deviation over a swing through equally spaced headings, the fixed part such as a crooked lubber line */
nl('16·meas2.mean',{cite:'the deviation technique',mk:()=>({n:pick([8,4,8,12])}),
  say:(p,x,nm)=>'a compass is swung through '+p.n+' equally spaced headings, and its deviations, east counted plus and west minus, add to '+nm+' degrees east; give the part that is the same on every heading, the mean over the turn, in degrees',
  f:(x,p)=>qpos(x)&&qlt(x,Q(6*p.n))?qd(x,Q(p.n)):null,
  w:(x,p)=>W_r16meas2(qd(x,Q(p.n)),[['the sum is taken as the fixed part',x],['the sum is divided by the headings less one',qd(x,Q(p.n-1))],['the sum is halved, as if east and west were counted apart',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* fluxgate: the vehicle's own share of one part, the middle of that part's swing in a full turn */
nl('16·meas2.middle',{cite:'the fluxgate technique',mk:()=>({b:pick([14,22,10,30,8,18])}),
  say:(p,x,nm)=>'as an aircraft turns through a full circle on the ground, one part of its fluxgate’s reading swings between a top of '+nm+' and a bottom of −'+p.b+'; give the aircraft’s own share of that part, the middle of the swing',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.b&&n<=400?Q(n-p.b,2):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16meas2(Q(n-p.b,2),[['half the swing is given, which is the Earth’s part',Q(n+p.b,2)],['the top and bottom are added but not halved',n-p.b],['the top is halved alone',Q(n,2)]]); },
  ln:(x,p,r)=>'('+qs(x)+' + (−'+p.b+')) ÷ 2 = '+r});
/* gyrocompass: half-swings shrink each by a fixed share; the whole path swung is the geometric sum a/(1 − r) */
nl('16·meas2.path',{cite:'the gyrocompass technique',mk:()=>({k:pick([3,2,3,4])}),
  say:(p,x,nm)=>'a gyrocompass first swings '+nm+' degrees past north, and damping makes each half-swing '+(p.k===2?'a half':p.k===3?'a third':'a quarter')+' of the last; give the degrees its axle swings in all as it settles, the sum of every half-swing',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qm(x,Q(p.k,p.k-1)):null,
  w:(x,p)=>W_r16meas2(qm(x,Q(p.k,p.k-1)),[['only the first half-swing is counted',x],['the sum is taken as the first over the share, not over one less the share',qm(x,Q(p.k))],['the share left is used as the ratio, so the sum is the first times one less the share',qm(x,Q(p.k-1,p.k))],['only the first two half-swings are counted',qm(x,Q(p.k+1,p.k))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − 1/'+p.k+') = '+r});
/* north-finding: the three-point mean of a shrinking swing, (a₁ + 2a₂ + a₃)/4 */
nl('16·meas2.three',{cite:'the north-finding technique',mk:()=>{ const m=pick([Q(12,5),Q(2),Q(3),Q(4),Q(5,2)]), n=pick([Q(2,5),Q(1),Q(1,2),Q(2)]); return {m,n}; },
  say:(p,x,nm)=>'a hanging gyro’s mark turns back at '+nm+' on its scale, then at '+qs(qsub(p.m,x||Q(0)))+', then at '+qs(qsub(x||Q(0),p.n))+', its swing shrinking a little each time; give north on the scale by the three-point mean, the middle reading counted twice',
  f:(x,p)=>{ if(!qpos(x)||qlt(x,qa(p.m,Q(2)))||qlt(Q(60),x)) return null; const a2=qsub(p.m,x), a3=qsub(x,p.n), r=qd(qa(qa(x,qm(Q(2),a2)),a3),Q(4)); return qpos(r)?r:null; },
  w:(x,p)=>{ const a2=qsub(p.m,x), a3=qsub(x,p.n), r=qd(qa(qa(x,qm(Q(2),a2)),a3),Q(4)); return W_r16meas2(r,[['the first two turning points are averaged, pulled toward the wider swing',qd(qa(x,a2),Q(2))],['the three points are averaged plainly',qd(qa(qa(x,a2),a3),Q(3))],['the middle point is counted once and the sum still taken over four',qd(qa(qa(x,a2),a3),Q(4))]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 2 × ('+qs(qsub(p.m,x))+') + '+qs(qsub(x,p.n))+') ÷ 4 = '+r});
/* north-finding: a rate sensor read, turned half round and read again; the Earth's part is half the difference */
nl('16·meas2.flip',{cite:'the north-finding technique',mk:()=>({b:pick([Q(1,50),Q(1,10),Q(1,5),Q(1,2),Q(1,4)])}),
  say:(p,x,nm)=>'a rate sensor on a turntable reads '+nm+' degrees an hour, and turned half round it reads '+qs(qn(qsub(x||Q(0),qm(Q(2),p.b))))+'; give the Earth’s part along its axis, half the difference of the two readings, in degrees an hour',
  f:(x,p)=>qpos(x)&&qlt(qm(Q(2),p.b),x)&&qlt(x,Q(16))?qsub(x,p.b):null,
  w:(x,p)=>W_r16meas2(qsub(x,p.b),[['half the sum is given, which is the sensor’s false rate',p.b],['the difference is not halved',qm(Q(2),qsub(x,p.b))],['the first reading is taken as the Earth’s part',x]]),
  ln:(x,p,r)=>'('+qs(x)+' − ('+qs(qn(qsub(x,qm(Q(2),p.b))))+')) ÷ 2 = '+r});
sd('16·meas2.reads','16·meas2','scale readings, swings and sums of deviations',()=>pick([pick([4,6,8,12,16]),pick([30,24,12,9,18]),pick([Q(301,50),Q(6),Q(8),Q(10)])]));
//@st
const F_r16meas2=a=>a.p/a.q;
const SI_r16meas2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16meas2=v=>nice(v)&&SI_r16meas2(v);
const ON_r16meas2=v=>nice(v); /* units the walk never writes with a front part (tonnes, square or cubic metres, degrees, hours, bending): plain nice() is enough */
const V_r16meas2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16meas2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const VN_r16meas2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!ON_r16meas2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r16meas2=(a,b)=>qa(a,qn(b));
const D_r16meas2=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* compass: years since a chart was printed to the degrees its variation has changed, m minutes a year, sixty minutes a degree */
T('16·meas2.drift','16·meas2','years','degrees of angle','the compass technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p>60) return null; const m=pk([8,6,10,12,5,15,9].filter(m=>ON_r16meas2(qm(q.v,Q(m,60))))); return m?{m}:null; },
  p=>'that is the time since a chart was printed, and its compass rose gives the variation’s yearly change as '+p.m+' minutes, a minute being a sixtieth of a degree: find the variation’s change since then, in degrees',
  (p,x)=>qm(x,Q(p.m,60)),
  (p,x)=>VN_r16meas2(qm(x,Q(p.m,60)),[[qm(x,Q(p.m)),'the minutes are taken as degrees'],[qm(x,Q(p.m,100)),'a minute is taken as a hundredth of a degree'],[Q(p.m,60),'the change for one year is given']]));
/* deviation: a compass heading to the true heading, deviation and variation added, east plus and west minus */
T('16·meas2.true','16·meas2','degrees of angle','degrees of angle','the deviation technique',
  (q,c)=>{ if(q.v.q>2||F_r16meas2(q.v)<20||F_r16meas2(q.v)>340) return null; const k=pk([[3,Q(-17,10)],[2,Q(-3)],[-2,Q(4)],[4,Q(-5,2)],[-1,Q(-3,2)],[1,Q(2)]]); const r=qa(q.v,qa(Q(k[0]),k[1])); return ON_r16meas2(r)?{d:k[0],v:k[1]}:null; },
  p=>{ const dv=Math.abs(p.d)+'° '+(p.d>0?'E':'W'), vv=D_r16meas2(p.v.p>0?p.v:qn(p.v))+'° '+(p.v.p>0?'E':'W'); return 'that is a compass heading; the deviation card gives '+dv+' on it and the chart, brought up to date, a variation of '+vv+'; compass plus deviation gives magnetic, plus variation gives true, east plus and west minus: find the true heading in degrees'; },
  (p,x)=>qa(x,qa(Q(p.d),p.v)),
  (p,x)=>VN_r16meas2(qa(x,qa(Q(p.d),p.v)),[[sub_r16meas2(x,qa(Q(p.d),p.v)),'both are taken off, not added'],[qa(x,Q(p.d)),'the variation is left out'],[qa(x,p.v),'the deviation is left out'],[qa(x,sub_r16meas2(Q(p.d),p.v)),'the variation’s sign is turned round']]),{par:1});
/* gyrocompass: knots of north or south speed to degrees of settling error at the equator, a degree for every 16 knots */
T('16·meas2.speed','16·meas2','knots','degrees of angle','the gyrocompass technique',
  (q,c)=>{ if(F_r16meas2(q.v)>40) return null; const v=qd(q.v,Q(16)); return ON_r16meas2(v)?{}:null; },
  ()=>'that is a ship’s speed due north near the equator, and the north a gyrocompass settles on is tipped by about a degree for every 16 knots of north or south speed there: find the error the corrector takes off, in degrees',
  (p,x)=>qd(x,Q(16)),
  (p,x)=>VN_r16meas2(qd(x,Q(16)),[[qm(x,Q(16)),'the speed is multiplied by 16'],[qd(x,Q(32)),'the error is halved, as if shared east and west'],[qd(x,Q(8)),'the error is doubled, as if counted both ways of the swing']]));
//@src
S('16·meas2.s_chart','16·meas2','years','an old chart',()=>{ const n=pk([5,6,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' finds an old chart at '+AT()+': it was printed '+n+' years ago.'}; });
S('16·meas2.s_north','16·meas2','knots','a ship heading north',()=>{ const n=pk([8,12,16,20,24,32]), w=pk(WHO); return {v:Q(n),story:w+' steers a ship due north near the equator from '+AT()+': '+n+' knots.'}; });
