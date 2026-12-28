/* 15·rail2 How Do You Know the Track Is True? (trains, rung 15). Techniques: gauge-cant-twist, chord, recording-car, ballast,
   rail-wear. Numbers only from the page: cant 40 and 58 mm, 18 mm in 3 m, 1 in 167 against 1 in 200; offset = c²/(8R), a 20 m
   chord on a 500 m curve 100 mm; the offset grows as the chord squared; a steady 0.5 m/s² down for 0.2 s, up for 0.4 s and down for
   0.2 s, a dip of 20 mm; 125 kN on a sleeper 0.28 m wide packed over 1.7 m, stone 300 mm deep spreading half the depth each side,
   (0.28 + 0.3)(1.7 + 0.3) = 1.16 m²; top wear 1 mm for every 25 million tonnes, limit 12 mm, 4 mm gone, about 200 million tonnes
   left. Other lengths, chords, sleepers, depths and wear rates are made-up cases.
   No link: the gauge itself (a reading against 1435 mm, with nothing to work), and the rail-wear strip sum, whose eight readings do
   not ride on one number. */
//@nl
const W_r15rail2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* gauge-cant-twist: the twist as 1 in N, the fixed length over the change in cant */
nl('15·rail2.twist',{cite:'the gauge, cant and twist technique',mk:()=>({L:pick([3,2,4,5])}),
  say:(p,x,nm)=>'the cant of a track changes by '+nm+' mm over '+p.L+' m; give the twist as 1 in how many',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qd(Q(1000*p.L),x):null,
  w:(x,p)=>W_r15rail2(qd(Q(1000*p.L),x),[['the twist is taken over one metre, not '+p.L,qd(Q(1000),x)],['the metres are turned into millimetres with 100',qd(Q(100*p.L),x)],['the length is left in metres',qd(Q(p.L),x)],['the cant change is multiplied by the length',qm(x,Q(p.L))]]),
  ln:(x,p,r)=>p.L*1000+' ÷ '+qs(x)+' = '+r});
/* chord: a middle offset read on one chord, read again on a chord of another length, as the chord squared */
nl('15·rail2.longer',{cite:'the chord technique',mk:()=>pick([{a:10,b:20},{a:20,b:10},{a:10,b:30},{a:20,b:30},{a:20,b:40},{a:30,b:20}]),
  say:(p,x,nm)=>'a chord '+p.a+' m long reads a middle offset of '+nm+' mm on a steady curve; give the offset a chord '+p.b+' m long reads on the same curve, in mm',
  f:(x,p)=>qpos(x)&&qlt(x,Q(500))?qm(x,Q(p.b*p.b,p.a*p.a)):null,
  w:(x,p)=>W_r15rail2(qm(x,Q(p.b*p.b,p.a*p.a)),[['the offset is taken to grow as the chord, not its square',qm(x,Q(p.b,p.a))],['the offset is taken to stay the same',x],['the ratio is turned over',qm(x,Q(p.a*p.a,p.b*p.b))]]),
  ln:(x,p,r)=>qs(x)+' × ('+p.b+'/'+p.a+')² = '+r});
/* rail-wear: the traffic a rail can still carry, the wear still allowed over the wear per tonne */
nl('15·rail2.life',{cite:'the rail-wear technique',mk:()=>({k:pick([25,20,30,15,40])}),
  say:(p,x,nm)=>'a rail’s top has worn '+nm+' mm, the limit is 12 mm, and it wears 1 mm for every '+p.k+' million tonnes carried; give the traffic it can still carry, in millions of tonnes',
  f:(x,p)=>qpos(x)&&qlt(x,Q(12))?qm(qsub(Q(12),x),Q(p.k)):null,
  w:(x,p)=>W_r15rail2(qm(qsub(Q(12),x),Q(p.k)),[['the wear already gone is not taken off',Q(12*p.k)],['the wear gone is taken as the wear left',qm(x,Q(p.k))],['the wear left is divided by the rate',qd(qsub(Q(12),x),Q(p.k))]]),
  ln:(x,p,r)=>'(12 − '+qs(x)+') × '+p.k+' = '+r});
sd('15·rail2.counts','15·rail2','cant changes, offsets and wear in mm',()=>pick([pick([18,12,15,9,24,6,10]),pick([25,100,50,40,80]),pick([4,3,6,8,2,Q(9,2)])]));
//@st
const F_r15rail2=a=>a.p/a.q;
const SI_r15rail2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15rail2=v=>nice(v)&&SI_r15rail2(v);
const V_r15rail2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15rail2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r15rail2=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* chord: metres of curve radius to the millimetres of middle offset on a chord of c metres, c² ÷ (8R) */
T('15·rail2.chord','15·rail2','metres','millimetres','the chord technique',
  (q,c)=>{ if(F_r15rail2(q.v)<50||F_r15rail2(q.v)>5000) return null; const k=pk([20,10,30,40].filter(c=>OK_r15rail2(qd(Q(1000*c*c),qm(Q(8),q.v))))); return k?{c:k}:null; },
  p=>'that is the radius of a railway curve laid with a steady bend, one over the radius; a cord '+p.c+' m long is held with both ends on the rail, and the gap at its middle is the bend times the cord’s length squared over eight: find that gap in millimetres',
  (p,x)=>qd(Q(1000*p.c*p.c),qm(Q(8),x)),
  (p,x)=>V_r15rail2(qd(Q(1000*p.c*p.c),qm(Q(8),x)),[[qd(Q(1000*p.c),qm(Q(8),x)),'the cord’s length is not squared'],[qd(Q(1000*p.c*p.c),qm(Q(2),x)),'the whole cord is used where the half belongs'],[qd(Q(p.c*p.c),qm(Q(8),x)),'the metres are not turned into millimetres']]));
/* recording-car: metres a second each second, down t, up 2t, down t, to the dip's depth, a t², added twice */
T('15·rail2.dip','15·rail2','metres a second each second','millimetres','the recording-car technique',
  q=>{ if(F_r15rail2(q.v)>20) return null; const t=pk([Q(1,5),Q(1,10),Q(1,4),Q(3,10),Q(2,5),Q(1,2)].filter(t=>OK_r15rail2(qm(q.v,qm(Q(1000),qm(t,t)))))); return t?{t}:null; },
  p=>'that is the steady acceleration a sensor on a recording car’s axle box reads, down for '+D_r15rail2(p.t)+' s, up for '+D_r15rail2(qm(Q(2),p.t))+' s and down again for '+D_r15rail2(p.t)+' s; the area under it is the vertical speed and the area under that the height: find the depth of the dip, in millimetres',
  (p,x)=>qm(x,qm(Q(1000),qm(p.t,p.t))),
  (p,x)=>V_r15rail2(qm(x,qm(Q(1000),qm(p.t,p.t))),[[qm(x,qm(Q(1000),p.t)),'the acceleration is added up once, giving a speed, not a height'],[qm(x,qm(Q(500),qm(p.t,p.t))),'the speed triangle is halved twice'],[qm(x,qm(Q(4000),qm(p.t,p.t))),'the greatest speed is taken as held over the whole stretch']]));
/* ballast: kilonewtons on a sleeper to the kilopascals on the soil, over the area spread by the stone */
T('15·rail2.ballast','15·rail2','kilonewtons','kilopascals','the ballast technique',
  q=>{ if(F_r15rail2(q.v)>1000) return null; const k=pk([[Q(7,25),Q(17,10),Q(3,10)],[Q(1,4),Q(7,4),Q(1,4)],[Q(3,10),Q(17,10),Q(3,10)],[Q(3,10),Q(17,10),Q(1,5)],[Q(1,4),Q(7,4),Q(7,20)],[Q(1,5),Q(9,5),Q(3,10)],[Q(3,10),Q(3,2),Q(3,10)]].filter(([w,l,d])=>OK_r15rail2(qd(q.v,qm(qa(w,d),qa(l,d)))))); return k?{w:k[0],l:k[1],d:k[2]}:null; },
  p=>'that is the load on one sleeper '+D_r15rail2(p.w)+' m wide, packed firm over '+D_r15rail2(p.l)+' m of its length, on stone '+D_r15rail2(p.d)+' m deep that spreads the push by half its depth on each side: find the pressure on the soil beneath, in kilopascals',
  (p,x)=>qd(x,qm(qa(p.w,p.d),qa(p.l,p.d))),
  (p,x)=>V_r15rail2(qd(x,qm(qa(p.w,p.d),qa(p.l,p.d))),[[qd(x,qm(p.w,p.l)),'the spread is left out: that is the pressure on top of the stone'],[qd(x,qm(qa(p.w,qm(Q(2),p.d)),qa(p.l,qm(Q(2),p.d)))),'the whole depth is added on each side'],[qd(x,qm(qa(p.w,qd(p.d,Q(2))),qa(p.l,qd(p.d,Q(2))))),'only half the depth is added in all']]));
//@src
S('15·rail2.s_curve','15·rail2','metres','a railway curve',()=>{ const n=pk([500,400,250,1000,800,200]), w=pk(WHO); return {v:Q(n),story:w+' reads the plan of a freight line at '+AT()+': one curve is laid at a radius of '+n.toLocaleString('en-US')+' metres.'}; });
S('15·rail2.s_axle','15·rail2','metres a second each second','a recording car’s sensor',()=>{ const n=pk([Q(1,2),Q(1),Q(2),Q(3,2),Q(5,2)]), w=pk(WHO); return {v:n,story:w+' reads the sensor on a recording car’s axle box at '+AT()+': a steady '+D_r15rail2(n)+' metres a second each second, down.'}; });
S('15·rail2.s_sleeper','15·rail2','kilonewtons','the load on a sleeper',()=>{ const n=pk([125,100,116,150,120,90]), w=pk(WHO); return {v:Q(n),story:w+' works out the load on one sleeper of a loaded ore line at '+AT()+': '+n+' kilonewtons.'}; });
