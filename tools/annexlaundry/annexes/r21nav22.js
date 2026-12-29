/* 21·nav22 How Do You Calculate With Scales and Tables? (navigation, rung 21). Techniques: slider, ratio-wheel, wind-face, log-trig,
   step-and-fold, copy-forward, remainder-table. Numbers only from the page: a slider scale of n lines over n − 1 divisions reads to an
   nth, line k meaning k nths; a screw of lead 0.5 mm with a drum of 50 marks moves 0.01 mm a mark; time = distance × 60 ÷ ground speed
   on one setting of the wheel (250 nm at 109 knots); the crosswind part is the wind times the sine of its angle to the course; a fold
   carries the overshoot back from the bound; the column repeats every 2(M − m)/d rows; the copy's leftover under a tenth of a day a
   round; a day count divided by 248 with remainder picks the row. Slider sizes, ground speeds, bounds, steps and wind angles are
   made-up cases, the angles with sines from whole-number right triangles (and 30°).
   No link: the log-trig technique runs on tangents and cosines of 20°, 30° and 50°, never exact; the remainder-table's step of
   27.74° a cycle and its rows are measured. */
//@nl
const W3_r21nav22=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21nav22=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const pos_r21nav22=x=>!!x&&x.p>0&&x.q>=1;
/* slider: line k of a slider of n lines means k nths of a main division */
nl('21·nav22.slider',{cite:'the slider technique',mk:()=>pick([{n:10},{n:5},{n:4},{n:12},{n:6}]),
  say:(p,x,nm)=>'a slider scale of '+p.n+' lines spans '+(p.n-1)+' main divisions, and its line number '+nm+' is the one that meets a main line; give the part of a main division past the last main mark',
  f:(x,p)=>{ const k=wh(x); return k>=1&&k<p.n?Q(k,p.n):null; },
  w:(x,p)=>{ const k=wh(x); return W3_r21nav22(Q(k,p.n),[['the line is read as tenths, whatever the slider',Q(k,10)],['the lines are counted from the wrong end',Q(p.n-k,p.n)],['the divisions spanned are used in place of the lines',Q(k,p.n-1)],['the line number is taken as whole divisions',x]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* slider: a screw of lead 0.5 mm with a drum of 50 marks moves 0.01 mm, ten micrometres, a mark */
nl('21·nav22.drum',{cite:'the slider technique',mk:()=>({}),
  say:(p,x,nm)=>'a screw of lead 0.5 mm carries a drum of 50 marks, so it moves 0.01 mm a mark, and the drum has turned '+nm+' marks; give how far the screw has moved, in micrometres',
  f:x=>{ const n=wh(x); return n>=1&&n<=99?Q(10*n):null; },
  w:x=>{ const n=wh(x); return W3_r21nav22(Q(10*n),[['each mark is taken as a micrometre',Q(n)],['each mark is taken as a tenth of a millimetre',Q(100*n)],['the lead is taken as a whole millimetre',Q(20*n)]]); },
  ln:(x,p,r)=>qs(x)+' × 0.01 mm = '+qs(x)+' × 10 µm = '+r});
/* step-and-fold: a row that would pass the top bound M has its overshoot carried back from M */
nl('21·nav22.fold',{cite:'the step-and-fold technique',mk:()=>({M:pick([12,20,24,30,36,60])}),
  say:(p,x,nm)=>'a column of a table adds a fixed step each row and has top bound '+p.M+'; one row’s sum comes to '+nm+', past the bound; give the row once the overshoot is folded back',
  f:(x,p)=>{ if(!pos_r21nav22(x)||!qlt(Q(p.M),x)||!qlt(x,Q(2*p.M))) return null; const r=qsub(Q(2*p.M),x); return ok_r21nav22(r)?r:null; },
  w:(x,p)=>W3_r21nav22(qsub(Q(2*p.M),x),[['the column is stopped at the bound',Q(p.M)],['the overshoot itself is given',qsub(x,Q(p.M))],['the overshoot is carried back twice',qsub(Q(3*p.M),qm(x,Q(2)))],['the sum is left unfolded',x]]),
  ln:(x,p,r)=>p.M+' − ('+qs(x)+' − '+p.M+') = '+r});
/* step-and-fold: the column repeats every twice the range over the step, in rows */
nl('21·nav22.period',{cite:'the step-and-fold technique',mk:()=>pick([{d:Q(1,2)},{d:Q(1)},{d:Q(2)},{d:Q(3)},{d:Q(1,3)}]),
  say:(p,x,nm)=>'a zigzag column adds a step of '+qs(p.d)+' each row between two bounds '+nm+' apart; give how many rows it takes to repeat',
  f:(x,p)=>{ if(!pos_r21nav22(x)) return null; const r=qd(qm(x,Q(2)),p.d); return ok_r21nav22(r)?r:null; },
  w:(x,p)=>W3_r21nav22(qd(qm(x,Q(2)),p.d),[['the range is covered once, not up and back',qd(x,p.d)],['the range is multiplied by the step',qm(qm(x,Q(2)),p.d)],['the step is doubled, not the range',qd(x,qm(p.d,Q(2)))]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' ÷ '+qs(p.d)+' = '+r});
/* copy-forward: the leftover grows by the same amount each round, a tenth of a day here */
nl('21·nav22.drift',{cite:'the copy-forward technique',mk:()=>({}),
  say:(p,x,nm)=>'an old sighting of Venus is copied forward '+nm+' rounds of eight years, the leftover growing by a tenth of a day each round; give the days the copy has drifted',
  f:x=>{ const n=wh(x); return n>=2?Q(n,10):null; },
  w:x=>{ const n=wh(x); return W3_r21nav22(Q(n,10),[['the leftover is counted once, not each round',Q(1,10)],['the rounds are multiplied by ten',Q(10*n)],['the fixed shift of 4 days is counted as the drift',Q(4*n)]]); },
  ln:(x,p,r)=>qs(x)+' × 1/10 = '+r});
/* remainder-table: the day count divided by the 248-day cycle with remainder; the remainder picks the row */
nl('21·nav22.row',{cite:'the remainder-table technique',mk:()=>({}),
  say:(p,x,nm)=>'the Moon’s speed pattern repeats every 248 days, stored as one row a day; give the row for day '+nm+' after the start day',
  f:x=>{ const n=wh(x); return n>248&&n%248!==0?Q(n%248):null; },
  w:x=>{ const n=wh(x); return W3_r21nav22(Q(n%248),[['the whole cycles are given, not the remainder',Q(Math.floor(n/248))],['one cycle only is taken off',Q(n-248)],['the remainder is counted back from the end of the cycle',Q(248-n%248)]]); },
  ln:(x,p,r)=>qs(x)+' = '+Math.floor(wh(x)/248)+' × 248 + '+r});
sd('21·nav22.counts','21·nav22','slider lines, drum marks, sums and day counts',()=>pick([pick([1,2,3,4,5,7,9]),pick([14,25,26,33,40,45]),pick([300,365,500,600,750,1000])]));
//@st
const OK_r21nav22=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav22=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav22(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav22=a=>a.p/a.q;
/* pick a case whose right answer the walk can show and that leaves three distinct slips */
const P_r21nav22=(cs,g,w,u,q,lo,hi)=>pk(cs.filter(c=>{ const x=q.v; if(!(x.p>0)||F_r21nav22(x)<lo||F_r21nav22(x)>hi) return false; const r=g(c,x); return OK_r21nav22(r,u)&&V_r21nav22(r,u,w(c,x)).length===3; }))||null;
/* ratio-wheel: nautical miles of a leg to minutes, × 60 ÷ ground speed in knots */
const wG_r21nav22=(p,x)=>qd(qm(x,Q(60)),Q(p.s)), wW_r21nav22=(p,x)=>[[qd(qm(x,Q(p.s)),Q(60)),'the setting is read the wrong way round'],[qd(x,Q(p.s)),'the 60 is left out, giving hours read as minutes'],[qd(Q(60*p.s),x),'the distance is put under the speed'],[qd(qm(x,Q(60)),Q(2*p.s)),'the time is halved']];
T('21·nav22.wheel','21·nav22','nautical miles','minutes','the ratio-wheel technique',
  q=>P_r21nav22([90,100,120,150,180,240].map(s=>({s})),wG_r21nav22,wW_r21nav22,'minutes',q,5,900),
  p=>'that is the length of a leg flown at a ground speed of '+p.s+' knots; on the ratio wheel the 60-minute mark set under '+p.s+' lines up every distance with its time: find the time for the leg in minutes',
  wG_r21nav22,(p,x)=>V_r21nav22(wG_r21nav22(p,x),'minutes',wW_r21nav22(p,x)));
/* wind-face: knots of wind to knots of crosswind, × sine of the wind's angle to the course */
const xG_r21nav22=(p,x)=>qm(x,p.s), xW_r21nav22=(p,x)=>[[p.c?qm(x,p.c):null,'the cosine is used, giving the headwind part'],[x,'the whole wind is taken as crosswind'],[qd(x,p.s),'the wind is divided by the sine'],[qm(x,qm(p.s,p.s)),'the sine is taken twice']];
T('21·nav22.cross','21·nav22','knots','knots','the wind-face technique',
  q=>P_r21nav22([{s:Q(1,2),c:null,ss:'1/2, 30°'},{s:Q(3,5),c:Q(4,5),ss:'3/5'},{s:Q(4,5),c:Q(3,5),ss:'4/5'}],xG_r21nav22,xW_r21nav22,'knots',q,2,100),
  p=>'that is the speed of a wind blowing at an angle to the course whose sine is '+p.ss+'; its crosswind part, which sets how far to turn into the wind, is the wind speed times that sine: find the crosswind in knots',
  xG_r21nav22,(p,x)=>V_r21nav22(xG_r21nav22(p,x),'knots',xW_r21nav22(p,x)));
//@src
S('21·nav22.s_leg','21·nav22','nautical miles','a leg to fly',()=>{ const n=pk([150,180,200,240,250,300,360]), w=pk(WHO); return {v:Q(n),story:w+' plans a leg from '+AT()+': '+n+' nautical miles.'}; });
S('21·nav22.s_wind','21·nav22','knots','the wind aloft',()=>{ const n=pk([10,15,20,25,30,40]), w=pk(WHO); return {v:Q(n),story:w+' reads the wind aloft at '+AT()+': '+n+' knots.'}; });
