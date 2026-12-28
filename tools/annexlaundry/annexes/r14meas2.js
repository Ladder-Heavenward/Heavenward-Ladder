/* 14·meas2 How Does Light Measure a Distance? (measuring instruments, rung 14). Techniques: two-window, flicker-share, meter-check,
   tracker, scanner. Numbers only from the page: range step about distance² over the base times the turn (base 0.05 m, the eye sees
   0.0003; twice as far, four times as coarse); unit length half the flicker's length, light about 300 million metres a second (15 million
   flickers a second give 10 m); one part in a million a degree warmer and 0.3 a hectopascal lower (15 degrees, 13 hPa); along the beam
   about half a micrometre a metre, across about ten times worse, one part in a million a degree; d = ct/2, 0.15 m a nanosecond; a return
   rising straight in 1 ns crosses a level at 1/10 ns when ten times it, 1/2 ns when twice it; the beam leaves 3 mm across and grows 0.3 mm
   a metre. Other bases, temperatures and pressures are made-up cases. All techniques linked. */
//@nl
const W_r14meas2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* two-window: k times as far, the range step k² times as coarse */
nl('14·meas2.coarse',{cite:'the two-window technique',mk:()=>({}),
  say:(p,x,nm)=>'a rangefinder’s windows are a fixed base apart, and a post is moved to '+nm+' times as far away; give how many times as coarse its range step becomes',
  f:x=>qpos(x)&&!qe(x,Q(1))?qm(x,x):null,
  w:x=>W_r14meas2(qm(x,x),[['the step is taken to grow as the distance',x],['the distance is doubled, not squared',qm(x,Q(2))],['the step is taken to shrink with distance',qi(qm(x,x))],['the distance is cubed',qm(x,qm(x,x))]]),
  ln:(x,p,r)=>'the step goes as the distance squared: '+qs(x)+'² = '+r});
/* scanner: a return rising straight to its peak in 1 ns, k times the set level, crosses the level after 1/k ns */
nl('14·meas2.cross',{cite:'the scanner technique',mk:()=>({}),
  say:(p,x,nm)=>'a scanner’s return rises along a straight line to its peak in 1 ns, and its peak is '+nm+' times the set level the clock waits for; give after how many nanoseconds it crosses that level',
  f:x=>qpos(x)&&qlt(Q(1),x)?qi(x):null,
  w:x=>W_r14meas2(qi(x),[['the times the level is taken as the nanoseconds',x],['the time left from the crossing to the peak is given',qsub(Q(1),qi(x))],['the half-peak crossing is given, as if the clock stopped at half the peak',Q(1,2)],['the peak is taken as twice as high again',qi(qm(x,Q(2)))]]),
  ln:(x,p,r)=>'1 ns × 1/'+qs(x)+' = '+r});
sd('14·meas2.counts','14·meas2','times as far and times the set level',()=>pick([2,3,4,5,10,Q(3,2),Q(5,2),Q(4,3)]));
//@st
const PS_r14meas2=u=>{ const BS={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)(.*)$/.exec(String(u||'')); if(!m) return null; for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['centi',-2],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS[b]&&w!=='centi') return {e,lo:BS[b][0],hi:BS[b][1]}; } return null; };
const OK_r14meas2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const P=PS_r14meas2(u); if(!P) return !!nice(v);
  for(const E of [9,6,3,0,-3,-6,-9]){ if(E<P.lo||E>P.hi) continue; const k=P.e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=BigInt(10)**BigInt(k); else d*=BigInt(10)**BigInt(-k); if(n%d===BigInt(0)){ const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } } return false; };
const V_r14meas2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14meas2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r14meas2=a=>a.p/a.q;
/* two-window: metres to a post to the range step in millimetres, distance² over the base times the smallest turn */
T('14·meas2.step','14·meas2','metres','millimetres','the two-window technique',
  q=>{ if(!(q.v.p>0)||F_r14meas2(q.v)>40) return null; const b=pk([[Q(1,20),'0.05'],[Q(1,10),'0.1'],[Q(3,50),'0.06'],[Q(3,40),'0.075']].filter(b=>OK_r14meas2(qm(qm(q.v,q.v),qd(Q(3,10),b[0])),'millimetres'))); return b?{b:b[0],t:b[1]}:null; },
  p=>'that is the distance to a post focused by a rangefinder whose two windows are '+p.t+' m apart; the eye can see a turn of 0.0003, and the range step is about the distance squared over the base, times that turn: find the range step in millimetres',
  (p,x)=>qm(qm(x,x),qd(Q(3,10),p.b)),
  (p,x)=>V_r14meas2(qm(qm(x,x),qd(Q(3,10),p.b)),'millimetres',[[qm(x,qd(Q(3,10),p.b)),'the distance is not squared'],[qm(qm(x,x),qm(Q(3,10),p.b)),'the base multiplies instead of divides'],[qm(qm(x,x),qd(Q(3,10000),p.b)),'the metres are not turned into millimetres'],[qm(qm(x,x),qd(Q(3,5),p.b)),'the step is doubled for the two windows']]));
/* flicker-share: hertz of flicker to the unit length in metres, half the flicker's length in air */
T('14·meas2.unit','14·meas2','hertz','metres','the flicker-share technique',
  q=>{ if(!(q.v.p>0)) return null; return OK_r14meas2(qd(Q(150000000),q.v),'metres')&&V_r14meas2(qd(Q(150000000),q.v),'metres',[[qd(Q(300000000),q.v),''],[qd(Q(75000000),q.v),''],[qd(Q(150000),q.v),'']]).length===3?{}:null; },
  ()=>'that is how often a distance meter’s beam brightens and dims; light covers about 300 million metres a second, and the meter’s unit length is half the flicker’s length in air, the speed of light over twice the rate: find the unit length in metres',
  (p,x)=>qd(Q(150000000),x),
  (p,x)=>V_r14meas2(qd(Q(150000000),x),'metres',[[qd(Q(300000000),x),'the whole flicker length is taken, though the light goes there and back'],[qd(Q(75000000),x),'the length is halved twice'],[qd(Q(150000),x),'the speed of light is taken in kilometres a second']]));
/* meter-check: metres read to the air's correction in millimetres, a part in a million a degree and 0.3 a hectopascal */
T('14·meas2.air','14·meas2','metres','millimetres','the meter-check technique',
  q=>{ if(!(q.v.p>0)||F_r14meas2(q.v)>20000) return null; const c=pk([[15,13],[10,0],[5,10],[20,20],[15,0],[10,20]].filter(([t,h])=>OK_r14meas2(qm(q.v,Q(10*t+3*h,10000)),'millimetres'))); return c?{t:c[0],h:c[1]}:null; },
  p=>'that is a distance read by a meter set for 12 °C and 1013 hectopascals, on a day '+p.t+' degrees warmer'+(p.h?' and '+p.h+' hectopascals lower':' at the same pressure')+'; warm or thin air leaves the reading short by one part in a million for each degree and three tenths of one for each hectopascal: find the correction to add, in millimetres',
  (p,x)=>qm(x,Q(10*p.t+3*p.h,10000)),
  (p,x)=>V_r14meas2(qm(x,Q(10*p.t+3*p.h,10000)),'millimetres',[[qm(x,Q(p.t+p.h,1000)),'the hectopascals are counted as whole parts'],[qm(x,Q(p.t,1000)),'the pressure is left out'],[qm(x,Q(3*p.h,10000)),'the temperature is left out'],[qm(x,Q(10*p.t+3*p.h,10)),'the parts in a million are taken as parts in a thousand']]));
/* tracker: metres of range to micrometres of error, along or across the beam or from the air */
T('14·meas2.track','14·meas2','metres','micrometres','the tracker technique',
  q=>{ if(!(q.v.p>0)||F_r14meas2(q.v)>60) return null; const c=pk([[Q(1,2),'along the beam, where the band count is good to about half a micrometre for each metre of range',Q(5),'the error across the beam is used'],[Q(5),'across the beam, about ten times worse than the half micrometre a metre along it',Q(1,2),'the error along the beam is used'],[Q(2),'from air 2 degrees warmer than allowed for, at a part in a million a degree',Q(1),'one degree is taken, not two']].filter(c=>OK_r14meas2(qm(q.v,c[0]),'micrometres'))); return c?{k:c[0],t:c[1],o:c[2],ow:c[3]}:null; },
  p=>'that is the range from a laser tracker to its ball; take its error '+p.t+': find that error in micrometres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r14meas2(qm(x,p.k),'micrometres',[[qm(x,p.o),p.ow],[qm(x,qm(p.k,Q(1000))),'a part in a million of a metre is taken as a millimetre'],[qd(x,p.k),'the range is divided by the figure'],[qm(x,qm(p.k,Q(1,1000))),'a part in a million of a metre is taken as a nanometre']]));
/* scanner: nanoseconds of flight to metres of range, ct/2 */
T('14·meas2.flight','14·meas2','nanoseconds','metres','the scanner technique',
  q=>{ if(!(q.v.p>0)) return null; return OK_r14meas2(qm(q.v,Q(3,20)),'metres')?{}:null; },
  ()=>'that is a laser pulse’s flight from a scanner to a wall and back; light covers 0.3 m a nanosecond, and the range is the speed of light times the time, halved for there and back: find the range in metres',
  (p,x)=>qm(x,Q(3,20)),
  (p,x)=>V_r14meas2(qm(x,Q(3,20)),'metres',[[qm(x,Q(3,10)),'the time is not halved for there and back'],[qm(x,Q(3,40)),'the time is halved twice'],[qd(x,Q(3,20)),'the time is divided by the 0.15'],[qm(x,Q(3,2)),'the light is taken to cover 3 m a nanosecond']]));
/* scanner: metres of range to the spot's width in millimetres, 3 mm and 0.3 mm a metre more */
T('14·meas2.spot','14·meas2','metres','millimetres','the scanner technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r14meas2(q.v)>300) return null; const v=qa(Q(3),qm(q.v,Q(3,10))); return OK_r14meas2(v,'millimetres')&&V_r14meas2(v,'millimetres',[[qm(q.v,Q(3,10)),''],[qm(q.v,Q(33,10)),''],[qa(Q(3),qm(q.v,Q(3))),'']]).length===3?{}:null; },
  ()=>'that is the range to a wall from a scanner whose beam leaves it 3 mm across and widens 0.3 mm for each metre: find the spot’s width on the wall, in millimetres',
  (p,x)=>qa(Q(3),qm(x,Q(3,10))),
  (p,x)=>V_r14meas2(qa(Q(3),qm(x,Q(3,10))),'millimetres',[[qm(x,Q(3,10)),'the 3 mm the beam starts with is left out'],[qm(x,Q(33,10)),'the start width is multiplied by the range too'],[qa(Q(3),qm(x,Q(3))),'0.3 is read as 3']]),{par:1});
//@src
S('14·meas2.s_valley','14·meas2','metres','a distance across a valley',()=>{ const n=pk([Q(1000),Q(2000),Q(500),Q(1500),Q(3000)]), w=pk(WHO); return {v:n,story:w+' measures across a valley to a glass reflector at '+AT()+': '+n.p.toLocaleString('en-US')+' metres.'}; });
S('14·meas2.s_post','14·meas2','metres','a post to focus on',()=>{ const n=pk([3,4,5,6,10]), w=pk(WHO); return {v:Q(n),story:w+' paces out the distance to a post to focus a rangefinder camera on at '+AT()+': '+n+' metres.'}; });
S('14·meas2.s_pulse','14·meas2','nanoseconds','a pulse’s flight',()=>{ const n=pk([20,40,60,100,200]), w=pk(WHO); return {v:Q(n),story:w+' reads one pulse’s flight to a wall and back from a scanner’s log at '+AT()+': '+n+' nanoseconds.'}; });
S('14·meas2.s_flicker','14·meas2','hertz','a distance meter’s flicker',()=>{ const n=pk([[15000000,'15 million'],[30000000,'30 million'],[1500000,'1.5 million'],[150000,'150 thousand']]), w=pk(WHO); return {v:Q(n[0]),story:w+' reads a distance meter’s sheet at '+AT()+': its beam brightens and dims '+n[1]+' times a second.'}; });
