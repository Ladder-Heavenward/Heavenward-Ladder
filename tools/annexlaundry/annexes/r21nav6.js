/* 21·nav6 How Close Will the Other Ship Come? (navigation, rung 21). Techniques: nearest-pass, seen-triangle, two-leg, echo-moving,
   storm-half. Numbers only from the page: the seen track's perpendicular from the centre gives the nearest pass, reached at the seen
   speed; true velocity = seen + own ((−6, −4) + (0, 8)); two legs at 6 knots each way change the across speed by 12, bearing rates
   drifting opposite ways add, distance = change in across speed ÷ change in bearing rate in radians (12 ÷ 4.0 = 3 miles); a shower
   moving (5, 2) km in 10 minutes moves (30, 12) km an hour, 1 hour from the club; storm's own motion adds on the hard half (50 + 15 = 65)
   and takes away on the easier half; the forecast track widened 100 miles a day ahead, 200 at two, 300 at three, plus the radius of
   strong winds. Angles with sines 3/5, 4/5, 5/13, 12/13 and whole-number right triangles keep the trig and roots exact. */
//@nl
const W3_r21nav6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21nav6=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* nearest-pass: the time to nearest is the run along the seen track to the perpendicular's foot over the seen speed */
nl('21·nav6.tcpa',{cite:'the nearest-pass technique',mk:()=>({s:pick([4,5,6,8,10,12,15,20])}),
  say:(p,x,nm)=>'an echo on a screen centred on your own ship is '+nm+' nautical miles along its seen track from the foot of the perpendicular from the centre, and moves along it at '+p.s+' knots; give the time to nearest, in minutes',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(qm(x,Q(60)),Q(p.s)); return ok_r21nav6(r)?r:null; },
  w:(x,p)=>W3_r21nav6(qd(qm(x,Q(60)),Q(p.s)),[['the distance is multiplied by the speed',qd(qm(x,Q(p.s)),Q(60))],['the time in hours is given as minutes',qd(x,Q(p.s))],['an hour is taken as 100 minutes',qd(qm(x,Q(100)),Q(p.s))]]),
  ln:(x,p,r)=>'time to nearest = 60 × '+qs(x)+' ÷ '+p.s+' = '+r});
/* storm-half: the 1-2-3 rule, 100 miles a day ahead plus the radius of strong winds, each side of the forecast track */
nl('21·nav6.band',{cite:'the storm-half technique',mk:()=>({r:pick([50,60,80,100,120,150])}),
  say:(p,x,nm)=>'a storm’s centre is forecast '+nm+' days ahead, and its strong winds reach '+p.r+' miles from the centre; by the mariner’s rule of 100 miles a day, give how far each side of the forecast track to keep clear, in miles',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=3?Q(100*n+p.r):null; },
  w:(x,p)=>W3_r21nav6(Q(100*x.p+p.r),[['the radius of the strong winds is left out',Q(100*x.p)],['one day’s widening is used whatever the day',Q(100+p.r)],['the radius is counted twice',Q(100*x.p+2*p.r)],['the widening is doubled, as if for both sides',Q(200*x.p+p.r)]]),
  ln:(x,p,r)=>'100 × '+qs(x)+' + '+p.r+' = '+r});
sd('21·nav6.counts','21·nav6','miles along a track and days ahead',()=>pick([pick([1,2,3]),pick([1,2,3,4,5,6])]));
//@st
const OK_r21nav6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav6(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav6=a=>a.p/a.q, sub_r21nav6=(a,b)=>qa(a,qm(b,Q(-1))), isq_r21nav6=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* nearest-pass: nautical miles of range to nautical miles of nearest pass, range × the sine of the track's angle to the line of sight */
T('21·nav6.nearest','21·nav6','nautical miles','nautical miles','the nearest-pass technique',
  q=>{ const c=pk([[Q(3,5),Q(4,5),'3/5'],[Q(4,5),Q(3,5),'4/5'],[Q(5,13),Q(12,13),'5/13'],[Q(12,13),Q(5,13),'12/13']].filter(([s])=>F_r21nav6(q.v)<=30&&OK_r21nav6(qm(q.v,s),'nautical miles'))); return c?{s:c[0],c:c[1],ss:c[2]}:null; },
  p=>'that is the range to an echo on a screen centred on your own ship; its seen track meets the line from you at an angle whose sine is '+p.ss+', and the perpendicular from the centre to the track is the range times that sine: find the nearest pass in nautical miles',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r21nav6(qm(x,p.s),'nautical miles',[[qm(x,p.c),'the cosine is used, giving the run along the track to the foot'],[x,'the range now is taken as the nearest pass'],[qd(x,p.s),'the range is divided by the sine']]));
/* seen-triangle: knots of an echo running straight across the screen to the other ship's true speed, √(seen² + own²) */
T('21·nav6.truespeed','21·nav6','knots','knots','the seen-triangle technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<3||q.v.p>40) return null; const s=q.v.p, v=pk([3,4,5,6,8,9,10,12,15,16,20,24].filter(v=>isq_r21nav6(s*s+v*v)&&v!==s)); return v?{s,v,t:isq_r21nav6(s*s+v*v)}:null; },
  p=>'that is the speed of an echo running straight west across a screen centred on your own ship, which steers north at '+p.v+' knots; the true velocity is the seen velocity plus your own, part by part, and its size comes from the right triangle: find the other ship’s true speed in knots',
  (p,x)=>Q(p.t),
  (p,x)=>V_r21nav6(Q(p.t),'knots',[[Q(p.s+p.v),'the two speeds are added as plain numbers'],[Q(Math.abs(p.s-p.v)),'your own speed is taken away'],[x,'the seen speed is taken as the true speed']]),{par:1});
/* two-leg: knots of change in across speed to nautical miles off, ÷ the change in bearing rate (rates drifting opposite ways add) */
T('21·nav6.tworange','21·nav6','knots','nautical miles','the two-leg technique',
  q=>{ const c=pk([[1,3],[1,2],[2,4],[1,5],[2,6],[3,5],[1,7],[2,10],[3,9],[1,11],[2,3],[3,4]].filter(([a,b])=>F_r21nav6(q.v)<=60&&OK_r21nav6(qd(q.v,Q(a+b)),'nautical miles'))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the change in a boat’s own speed across the line of sight to another vessel, from one quick leg to the next; the bearing drifted one way at '+p.a+' radian'+(p.a===1?'':'s')+' an hour on the first leg and the other way at '+p.b+' radians an hour on the second, and the distance is the change in speed across over the change in bearing rate: find the distance in nautical miles',
  (p,x)=>qd(x,Q(p.a+p.b)),
  (p,x)=>V_r21nav6(qd(x,Q(p.a+p.b)),'nautical miles',[[qd(x,Q(p.b-p.a)),'the rates are taken away though the bearing drifts opposite ways'],[qd(qd(x,Q(2)),Q(p.a+p.b)),'only one leg’s speed across, half the change, is used'],[qm(x,Q(p.a+p.b)),'the speed is multiplied by the change in rate']]));
/* echo-moving: kilometres moved between two radar frames to kilometres an hour, × 60 ÷ the minutes between */
T('21·nav6.echo','21·nav6','kilometres','kilometres an hour','the echo-moving technique',
  q=>{ const t=pk([5,6,10,12,15,20,30].filter(t=>{ const v=qd(qm(q.v,Q(60)),Q(t)); return F_r21nav6(v)>=5&&F_r21nav6(v)<=120&&OK_r21nav6(v,'kilometres an hour'); })); return t?{t}:null; },
  p=>'that is how far a rain cell’s centre moved between two weather radar frames taken '+p.t+' minutes apart; its velocity is the displacement over the time between the frames: find its speed in kilometres an hour',
  (p,x)=>qd(qm(x,Q(60)),Q(p.t)),
  (p,x)=>V_r21nav6(qd(qm(x,Q(60)),Q(p.t)),'kilometres an hour',[[qd(qm(x,Q(p.t)),Q(60)),'the minutes are multiplied in and the hour divided'],[qd(x,Q(p.t)),'the kilometres a minute are given as kilometres an hour'],[qm(x,Q(60)),'the frames are taken to be a minute apart']]));
/* echo-moving: kilometres away to minutes until the rain arrives, distance ÷ speed */
T('21·nav6.arrive','21·nav6','kilometres','minutes','the echo-moving technique',
  q=>{ const v=pk([20,24,30,36,40,45,48,60].filter(v=>{ const r=qd(qm(q.v,Q(60)),Q(v)); return F_r21nav6(r)>=5&&F_r21nav6(r)<=120&&OK_r21nav6(r,'minutes'); })); return v?{v}:null; },
  p=>'that is how far a rain cell is from a place it heads straight for, carried forward at the '+p.v+' kilometres an hour found from its last frames: find in how many minutes the rain arrives',
  (p,x)=>qd(qm(x,Q(60)),Q(p.v)),
  (p,x)=>V_r21nav6(qd(qm(x,Q(60)),Q(p.v)),'minutes',[[qd(qm(x,Q(p.v)),Q(60)),'the distance is multiplied by the speed'],[qd(x,Q(p.v)),'the hours are given as minutes'],[qd(qm(x,Q(100)),Q(p.v)),'an hour is taken as 100 minutes']]));
/* storm-half: knots of circling wind to knots on the hard half, the storm's own speed added */
T('21·nav6.storm','21·nav6','knots','knots','the storm-half technique',
  q=>{ const s=pk([5,8,10,12,15,20].filter(s=>F_r21nav6(q.v)>s&&F_r21nav6(q.v)<=150&&OK_r21nav6(qa(q.v,Q(s)),'knots'))); return s?{s}:null; },
  p=>'that is the circling wind of a tropical storm north of the equator, whose centre moves at '+p.s+' knots; on the right of its track the circling wind blows the same way as the storm moves, and the two add: find the wind on the hard half, in knots',
  (p,x)=>qa(x,Q(p.s)),
  (p,x)=>V_r21nav6(qa(x,Q(p.s)),'knots',[[sub_r21nav6(x,Q(p.s)),'the storm’s speed is taken away, as on the easier half'],[x,'both halves are taken to blow alike'],[qa(x,Q(2*p.s)),'the storm’s speed is added twice']]),{par:1});
//@src
S('21·nav6.s_shower','21·nav6','kilometres','a shower on the radar',()=>{ const n=pk([5,6,10,12,15,20,30,40]), w=pk(WHO); return {v:Q(n),story:w+' watches a heavy shower on the weather radar at '+AT()+': between two frames its centre moves '+n+' km.'}; });
S('21·nav6.s_echo','21·nav6','knots','an echo crossing the screen',()=>{ const n=pk([3,5,6,8,9,12,15]), w=pk(WHO); return {v:Q(n),story:w+' times an echo crossing the radar screen off '+AT()+': it runs at '+n+' knots.'}; });
