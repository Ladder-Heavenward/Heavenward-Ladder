/* 8·meas6 What Is in a Weather Station? (measuring instruments, rung 8). Techniques: rain-gauge, tipping-counter, wind, screen,
   barometer, sunshine. Numbers only from the page: a funnel mouth of 200 cm², a tube a tenth of it; a tip set at 0.2 mm, checked by
   400 cm³ dripped in for 96 tips (5/24 mm a tip); speed = 0.25 + 0.75 × turns a second (fed the logger's turns a minute); directions averaged from a cut opposite the
   readings; a hectopascal is a hundred pascals, about one less for every eight metres of climb; sunshine as a share of the hours the
   sun was up. Mouths of 100 and 400 cm² and days of 8 to 16 hours are made-up cases, said as cases.
   No link: the screen technique reads dampness off a printed table, not by a rule; the sonic head's half-path times a difference of
   reciprocals of times needs path and times that are not small rationals. */
//@nl
const W3_r08meas6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* wind: two vane readings either side of north, averaged from a cut opposite them */
nl('8·meas6.vane',{cite:'the wind technique',mk:()=>({n:pick([320,330,340,350])}),
  say:(p,x,nm)=>'a wind vane gives two readings round from true north, '+p.n+' degrees and '+nm+' degrees, either side of north; count from a cut placed opposite the readings and give the mean direction, in degrees round from north',
  f:(x,p)=>{ const d=wh(x); if(d===null||d<1||d>80||(p.n+d)%2) return null; const m=(p.n+d)/2+180; return Q(m>360?m-360:m); },
  w:(x,p)=>{ const d=wh(x), m0=(p.n+d)/2+180, r=m0>360?m0-360:m0; return W3_r08meas6(Q(r),[['the raw numbers are averaged, which puts the mean in the south',(p.n+d)/2],['the gap between the readings is halved and given as the direction',(360-p.n+d)/2],['the first reading alone is taken',p.n],['the second reading alone is taken',d]]); },
  ln:(x,p,r)=>{ const d=wh(x), h=(p.n+d)/2; return 'from the cut at 180: '+(p.n-180)+' and '+(d+180)+', mean '+h+'; back past the cut: '+h+' + 180'+(h+180>360?' − 360':'')+' = '+r; }});
sd('8·meas6.dirs','8·meas6','vane readings, in degrees from north',()=>pick([10,20,30,40,50]));
//@st
const V3_r08meas6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['tips of the bucket']='tip of the bucket';
/* rain-gauge: the water caught to the rainfall, volume over the mouth's area */
T('8·meas6.rain','8·meas6','millilitres','millimetres','the rain-gauge technique',
  q=>{ const A=pk([200,200,100,400].filter(A=>{ const v=qm(q.v,Q(10,A)); return q.v.p>0&&nice(v)&&qf(v)<=200; })); return A?{A}:null; },
  p=>'that is the rain water a gauge caught in a day, its sharp-rimmed funnel having a mouth of '+p.A+' square centimetres; a millilitre is a cubic centimetre, and the rainfall is the volume over the mouth’s area: find the rainfall, in millimetres',
  (p,x)=>qm(x,Q(10,p.A)),
  (p,x)=>V3_r08meas6(qm(x,Q(10,p.A)),[[qd(x,Q(p.A)),'the depth is left in centimetres'],[qm(x,Q(100,p.A)),'the volume is spread over a tube a tenth of the mouth, and the tube’s depth taken as the rainfall'],[qm(x,Q(1,p.A*10)),'the centimetres are divided by ten, not multiplied'],[qd(Q(p.A),x),'the area is divided by the volume']]));
/* tipping-counter: tips counted to the rainfall, each tip a fixed amount */
T('8·meas6.tips','8·meas6','tips of the bucket','millimetres','the tipping-counter technique',
  q=>{ if(q.v.q!==1||q.v.p<2||q.v.p>2000) return null; const m=pk([[Q(1,5),'the maker’s 0.2 mm'],[Q(5,24),'5/24 mm, found by dripping in 400 millilitres slowly and counting 96 tips under a mouth of 200 square centimetres']].filter(m=>nice(qm(q.v,m[0])))); return m?{k:m[0],t:m[1]}:null; },
  p=>'those are the tips counted by a tipping counter, a little seesaw of two buckets under a funnel, each tip worth '+p.t+' of rain: find the rainfall, in millimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r08meas6(qm(x,p.k),[[x,'each tip is taken as a millimetre'],[qd(x,p.k),'the tips are divided by a tip’s worth'],p.k.q===24?[qm(x,Q(1,5)),'the maker’s 0.2 mm is used, not the checked worth']:[qm(x,Q(2)),'the 0.2 mm is read as 2 mm'],[qm(x,Q(1,50)),'a tip is taken in centimetres and left so']]));
/* wind: the cups' count of turns to the wind's speed, by a calibrated straight rule with a starting offset */
T('8·meas6.cups','8·meas6','turns a minute','metres a second','the wind technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>2400) return null; return nice(qa(Q(1,4),qm(q.v,Q(3,240))))?{}:null; },
  ()=>'that is how fast the cups of a cup counter on a weather mast turn, a minute being 60 seconds; the counter was calibrated in a stream of air of known speed to the straight rule speed = 0.25 + 0.75 × turns a second, a rule that does not pass through zero: find the wind’s speed, in metres a second',
  (p,x)=>qa(Q(1,4),qm(x,Q(3,240))),
  (p,x)=>V3_r08meas6(qa(Q(1,4),qm(x,Q(3,240))),[[qm(x,Q(3,240)),'the starting offset is left out'],[qa(Q(1,4),qm(x,Q(3,4))),'the turns a minute are put in the rule as turns a second'],[qm(qa(qd(x,Q(60)),Q(1,4)),Q(3,4)),'the offset is added before multiplying'],[qa(qm(qd(x,Q(60)),Q(1,4)),Q(3,4)),'the two numbers of the rule are swapped']]));
/* barometer: hectopascals to kilopascals, a change of size */
T('8·meas6.hpa','8·meas6','hectopascals','kilopascals','the barometer technique',
  q=>q.v.p>0&&nice(qd(q.v,Q(10)))?{}:null,
  ()=>'that is an air pressure in hectopascals, the weather’s unit, each a hundred pascals, and a kilopascal is a thousand pascals: find it in kilopascals',
  (p,x)=>qd(x,Q(10)),
  (p,x)=>V3_r08meas6(qd(x,Q(10)),[[qm(x,Q(10)),'the ten is multiplied, not divided'],[qd(x,Q(1000)),'the hectopascals are read as pascals'],[x,'a hectopascal is taken as a kilopascal']]));
/* barometer: a station's surveyed height to the hectopascals it adds to carry its reading down to sea level */
T('8·meas6.sea','8·meas6','metres','hectopascals','the barometer technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<8||qf(q.v)>800) return null; return nice(qd(q.v,Q(8)))?{}:null; },
  ()=>'that is a weather station’s surveyed height above sea level; near the ground the air’s push falls by about one hectopascal for every eight metres of climb, and the station adds that much before its reading goes on the map: find how many hectopascals it adds',
  (p,x)=>qd(x,Q(8)),
  (p,x)=>V3_r08meas6(qd(x,Q(8)),[[qm(x,Q(8)),'the metres are multiplied by eight'],[qm(x,Q(25,2)),'the answer is left in pascals, 12.5 a metre'],[qd(x,Q(80)),'eight metres are read as eighty']]));
/* sunshine: hours burnt on the card to the share of the possible sunshine */
T('8·meas6.sun','8·meas6','hours','percent','the sunshine technique',
  q=>{ const h=pk([8,10,12,15,16].filter(h=>q.v.p>0&&qf(q.v)<h&&nice(qm(q.v,Q(100,h))))); return h?{h}:null; },
  p=>'that is the sunshine a burning glass recorded in one day, the length of its burnt track read along the middle, on a day the sun was up '+p.h+' hours: find the share of the possible sunshine, in percent',
  (p,x)=>qm(x,Q(100,p.h)),
  (p,x)=>V3_r08meas6(qm(x,Q(100,p.h)),[[qm(x,Q(100,24)),'the share is taken of the whole 24-hour day'],[qd(Q(100*p.h),x),'the share is turned upside down'],[qd(x,Q(p.h)),'the share is left as a fraction, not made a percent']]));
//@src
S('8·meas6.s_mast','8·meas6','turns a minute','a cup counter on a mast',()=>{ const n=pk([120,240,360,480,600]), w=pk(WHO); return {v:Q(n),story:w+' reads the logger of the cup counter on the weather mast at '+AT()+': '+n+' turns a minute.'}; });
S('8·meas6.s_gauge','8·meas6','millilitres','a morning’s rain gauge',()=>{ const n=pk([20,40,50,68,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' empties the rain gauge’s bottle at '+AT()+' at the morning hour: '+n+' millilitres.'}; });
S('8·meas6.s_tips','8·meas6','tips of the bucket','a tipping counter’s day',()=>{ const n=pk([24,48,96,120,144]), w=pk(WHO); return {v:Q(n),story:w+' reads the logger of a tipping rain counter at '+AT()+': '+n+' tips in the day.'}; });
