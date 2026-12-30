/* 30·inde5 Where on a Line Should Parts Be Checked, and by What Machine? (industrial engineering, rung 30). Techniques: camera-station,
   cut-setting, camera-guidance, vision-measuring, leak-station, check-point. Numbers from the page: a line at a metre a second, pixels of
   a tenth of a millimetre, so 100 microseconds at most; the nozzle 600 mm on; 2400 belt counts of 0.05 mm, 120 mm; pins allowed 0.05 mm
   either way, a repeat spread of 0.004 mm, 6S over the band 24%; a leak of 5 × 10⁻⁴ Pa m³ a second in 5 × 10⁻⁴ m³ for 4 s, a drop of
   4 Pa, 2 Pa in 2 s; 2% faulty, 0.98 caught, an escape costing 40, so 0.78 saved a part.
   No link: cut-setting reads its two errors off bell tails (0.006, 0.048) the page states, not values a learner can make exact from a
   dealt amount, and a good part's chance of passing many checks is a product of decimals near 1. */
//@nl
const W_r30inde5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* camera-guidance: belt travel since the picture is the counts times the length of one count */
nl('30·inde5.belt',{cite:'the camera-guidance technique',mk:()=>pick([{k:20,s:'0.05'},{k:10,s:'0.1'},{k:40,s:'0.025'}]),
  say:(p,x,nm)=>'a counting wheel on a moving belt gives one count for each '+p.s+' mm of travel and has counted '+nm+' since a camera took a part’s picture; give how far the part has moved since, in mm, the travel the robot must add',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1) return null; const r=Q(n,p.k); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r30inde5(Q(n,p.k),[['the counts are multiplied by '+p.k+' instead of divided by it',Q(n*p.k)],['the point is slipped one place',Q(n,p.k*10)],['the travel is counted twice, to the picture and to the pick',Q(2*n,p.k)],['the counts are taken as millimetres',Q(n)]]); },
  ln:(x,p,r)=>'travel = '+qs(x)+' × '+p.s+' mm = '+r});
/* leak-station: the drop allowed is the largest leak allowed times the test time over the volume */
nl('30·inde5.drop',{cite:'the leak-station technique',mk:()=>pick([{l:5,v:5},{l:5,v:10},{l:10,v:5},{l:2,v:4},{l:3,v:6}]),
  say:(p,x,nm)=>'a leak station tests a housing that holds '+p.v+' × 10⁻⁴ cubic metres of air for '+nm+' seconds, and the largest leak allowed is '+p.l+' × 10⁻⁴ pascal cubic metres a second; give the pressure drop that leak makes in the test, Q t ÷ V, in pascals',
  f:(x,p)=>{ const t=wh(x); if(t===null||t<1||t>120) return null; const r=Q(t*p.l,p.v); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const t=wh(x); return W_r30inde5(Q(t*p.l,p.v),[['the volume is put over the leak',Q(t*p.v,p.l)],['the test time is left out',Q(p.l,p.v)],['the leak is divided by the time, not multiplied',Q(p.l,p.v*t)],['the leak is multiplied by the volume',Q(t*p.l*p.v)]]); },
  ln:(x,p,r)=>'Δp = Q t ÷ V = '+p.l+' × 10⁻⁴ × '+qs(x)+' ÷ ('+p.v+' × 10⁻⁴) = '+r});
sd('30·inde5.counts','30·inde5','belt counts and test seconds',()=>pick([2,4,6,8,10,20,40,60,120,400,800,1200,2400]));
//@st
const OK_r30inde5=v=>{ if(!v||!(v.p>0)||!nice(v)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30inde5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30inde5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* camera-station: the longest exposure is the pixel's size over the line's speed; a speed in metres a second is millimetres a millisecond */
T('30·inde5.expose','30·inde5','metres a second','microseconds','the camera-station technique',
  (q,c)=>{ if(!(qf(q.v)>=0.1&&qf(q.v)<=20)) return null; const m=pk([[10,'0.1'],[20,'0.05'],[5,'0.2'],[50,'0.02']].filter(([d])=>OK_r30inde5(qd(Q(1000,d),q.v)))); return m?{d:m[0],s:m[1]}:null; },
  p=>'that is the speed of a line past a camera whose pixels each cover '+p.s+' mm of the part; a metre a second is a millimetre a millisecond, and the smear, speed times exposure, must stay under one pixel: find the longest exposure in microseconds',
  (p,x)=>qd(Q(1000,p.d),x),
  (p,x)=>V_r30inde5(qd(Q(1000,p.d),x),[[qd(Q(1,p.d),x),'the answer is left in milliseconds'],[qm(x,Q(1000,p.d)),'the speed is multiplied by the pixel size, not divided into it'],[qd(Q(100,p.d),x),'the point is slipped one place in turning milliseconds into microseconds'],[qd(Q(10000,p.d),x),'the point is slipped one place the other way']]));
/* camera-station: the smear is speed times exposure; the speed rides in the sentence as millimetres a millisecond */
T('30·inde5.smear','30·inde5','microseconds','millimetres','the camera-station technique',
  q=>{ if(!(qf(q.v)>=1&&qf(q.v)<=10000)) return null; const m=pk([[1,'1'],[2,'2'],[3,'3'],[Q(1,2),'0.5']].map(([v,s])=>[typeof v==='number'?Q(v):v,s]).filter(([v])=>OK_r30inde5(qm(q.v,qd(v,Q(1000)))))); return m?{v:m[0],s:m[1]}:null; },
  p=>'that is the exposure of a picture of a part that moves past the camera at '+p.s+' metre'+(p.s==='1'?'':'s')+' a second, which is '+p.s+' millimetre'+(p.s==='1'?'':'s')+' a millisecond, and a microsecond is a thousandth of a millisecond; the smear is speed times exposure: find the smear in millimetres',
  (p,x)=>qm(x,qd(p.v,Q(1000))),
  (p,x)=>V_r30inde5(qm(x,qd(p.v,Q(1000))),[[qm(x,p.v),'the microseconds are taken as milliseconds'],[qd(x,qm(p.v,Q(1000))),'the exposure is divided by the speed'],[qm(x,qd(p.v,Q(1000000))),'the speed is taken in metres, so the answer is in metres'],[qm(x,qd(p.v,Q(100))),'the point is slipped one place']]));
/* camera-station: each verdict rides in memory while the part travels from the camera to the rejecter */
T('30·inde5.ride','30·inde5','millimetres','milliseconds','the camera-station technique',
  q=>{ if(!(qf(q.v)>=10&&qf(q.v)<=5000)) return null; const m=pk([[1,'1'],[2,'2'],[Q(1,2),'0.5'],[Q(5,2),'2.5']].map(([v,s])=>[typeof v==='number'?Q(v):v,s]).filter(([v])=>OK_r30inde5(qd(q.v,v)))); return m?{v:m[0],s:m[1]}:null; },
  p=>'that is the distance along a belt from a camera to the air nozzle that throws out bad parts, and the belt runs at '+p.s+' metre'+(p.s==='1'?'':'s')+' a second, '+p.s+' millimetre'+(p.s==='1'?'':'s')+' a millisecond; each part’s verdict rides along in memory until the part reaches the nozzle: find how long it rides, in milliseconds',
  (p,x)=>qd(x,p.v),
  (p,x)=>V_r30inde5(qd(x,p.v),[[qm(x,p.v),'the distance is multiplied by the speed'],[qd(x,qm(p.v,Q(1000))),'the speed is taken in millimetres a second, so the answer is in seconds'],[qd(qm(x,Q(2)),p.v),'the distance is counted there and back'],[qd(x,qm(p.v,Q(10))),'the point is slipped one place']]));
/* vision-measuring: the gauge share is six times the repeat spread over the width of the allowed band */
T('30·inde5.gauge','30·inde5','micrometres','percent','the vision-measuring technique',
  (q,c)=>{ const b=pk([100,50,200,40,60].filter(b=>{ const v=qd(qm(q.v,Q(600)),Q(b)); return OK_r30inde5(v)&&qf(v)>=1&&qf(v)<=100; })); return b?{b}:null; },
  p=>'that is the repeat spread S of a camera station that measures pins allowed a band '+p.b+' micrometres wide, '+(p.b/2)+' either way; the gauge share is six times the spread over the band: find it in percent',
  (p,x)=>qd(qm(x,Q(600)),Q(p.b)),
  (p,x)=>V_r30inde5(qd(qm(x,Q(600)),Q(p.b)),[[qd(qm(x,Q(100)),Q(p.b)),'the six is left out'],[qd(qm(x,Q(1200)),Q(p.b)),'the band is taken one side only, as '+(p.b/2)+' micrometres'],[qd(qm(x,Q(300)),Q(p.b)),'three spreads are taken, one side of the average only'],[qd(qm(x,Q(6)),Q(p.b)),'the share is left as a fraction, not made a percent']]));
/* check-point: the average saved a part is the share faulty times the share caught times the cost of an escape */
T('30·inde5.pays','30·inde5','dollars','cents','the check-point technique',
  q=>{ if(!(qf(q.v)>=1&&qf(q.v)<=5000)) return null; const m=pk([[Q(1,50),Q(49,50),'0.02','0.98'],[Q(1,50),Q(9,10),'0.02','0.9'],[Q(1,20),Q(9,10),'0.05','0.9'],[Q(1,10),Q(1,2),'0.1','0.5'],[Q(1,100),Q(49,50),'0.01','0.98']].filter(([f,k])=>OK_r30inde5(qm(qm(q.v,qm(f,k)),Q(100))))); return m?{f:m[0],k:m[1],fs:m[2],ks:m[3]}:null; },
  p=>'that is what one faulty part costs if it escapes down the line; a share '+p.fs+' of parts are faulty and the check catches a share '+p.ks+' of those: find the average saved on each part checked, share faulty × share caught × cost of an escape, in cents',
  (p,x)=>qm(qm(x,qm(p.f,p.k)),Q(100)),
  (p,x)=>V_r30inde5(qm(qm(x,qm(p.f,p.k)),Q(100)),[[qm(qm(x,p.f),Q(100)),'every faulty part is taken to be caught'],[qm(x,qm(p.f,p.k)),'the dollars are not turned into cents'],[qm(qm(x,p.k),Q(100)),'the share faulty is left out, as if every part were faulty']]));
//@src
S('30·inde5.s_line','30·inde5','metres a second','a bottling line’s speed',()=>{ const n=pk([1,2,3]), w=pk(WHO); return {v:Q(n),story:w+' times a bottling line at '+AT()+': bottles pass the camera at '+n+' metre'+(n===1?'':'s')+' a second.'}; });
S('30·inde5.s_escape','30·inde5','dollars','the cost of a faulty part that escapes',()=>{ const n=pk([25,40,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' what a faulty housing costs if it goes on to be built into a pump: '+n+' dollars.'}; });
