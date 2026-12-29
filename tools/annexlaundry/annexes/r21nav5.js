/* 21·nav5 How Much Can a Small Angle Tell You? (navigation, rung 21). Techniques: one-in-sixty, hand-gauge, look-size, base-angle,
   height-off, level-angle, descent, glide-light, light-code, tail-limit. Numbers only from the page: one degree about one part in sixty
   (off by 2 after 30 of a 60-mile leg: 4° + 4° = 8°); drift 60 × wind over airspeed, the clock code taking a quarter at 15°, half at 30°,
   three quarters at 45° and all of it from 60°; a thumb jump times ten (eyes 6.5 cm apart, thumb 65 cm away); a thousandth spans one
   metre at a kilometre (30 m over 6 marks: 5000 m); doubling the distance halves the look size; base b over angle α, error D²Δα/b
   (Δα one ten-thousandth: 3 m with 6 cm windows gives 0.015 m, 30 m gives 1.5 m); clear angle h/R; 1000 feet each 3 nautical miles
   (9000 ft: 27 miles), feet a minute about five times the ground speed in knots; path-light bands in proportion to distance; tail limit
   h/d radians (2.0 m over 20 m: 0.1), squashed legs lowering h. Case numbers (runs, legs, marks, squash) are made-up teaching cases.
   No link: the level-angle technique compares angles read off a chart circle, with no amount to carry; the light-code technique is a
   table of colours read at a glance, not a sum. */
//@nl
const W3_r21nav5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21nav5=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* one-in-sixty: off by d after a of an L-mile leg, the turn that reaches the end is 60d/a + 60d/(L − a) */
nl('21·nav5.turn',{cite:'the one-in-sixty technique',mk:()=>pick([{a:30,L:60},{a:20,L:60},{a:40,L:60},{a:15,L:45},{a:30,L:90},{a:10,L:30},{a:20,L:50},{a:20,L:30}]),
  say:(p,x,nm)=>'a plane has flown '+p.a+' nautical miles of a leg of '+p.L+' and is '+nm+' nautical miles off its line; by one in sixty, give the turn in degrees that takes it to the end of the leg',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qa(qd(qm(x,Q(60)),Q(p.a)),qd(qm(x,Q(60)),Q(p.L-p.a))); return ok_r21nav5(r)&&r.p<=40*r.q?r:null; },
  w:(x,p)=>W3_r21nav5(qa(qd(qm(x,Q(60)),Q(p.a)),qd(qm(x,Q(60)),Q(p.L-p.a))),[['only the track error is turned, so the plane flies parallel to its line',qd(qm(x,Q(60)),Q(p.a))],['only the closing angle is turned',qd(qm(x,Q(60)),Q(p.L-p.a))],['the whole leg is taken as the distance run',qd(qm(x,Q(60)),Q(p.L))],['the distance run is put on top and the distance off below',qd(qm(x,Q(p.a)),Q(60))]]),
  ln:(x,p,r)=>'60 × '+qs(x)+' ÷ '+p.a+' + 60 × '+qs(x)+' ÷ '+(p.L-p.a)+' = '+r});
/* hand-gauge: eyes 6.5 cm apart over a thumb 65 cm away is a tenth, so the distance is ten times the jump */
nl('21·nav5.jump',{cite:'the hand-gauge technique',mk:()=>({}),
  say:(p,x,nm)=>'a thumb at arm’s length, about 65 cm from eyes 6.5 cm apart, jumps '+nm+' metres sideways against a far object as each eye is closed in turn; give the distance to the object in metres',
  f:x=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qm(x,Q(10)); return ok_r21nav5(r)?r:null; },
  w:x=>W3_r21nav5(qm(x,Q(10)),[['the jump is taken as the distance',x],['the jump is divided by ten, the ratio turned over',qd(x,Q(10))],['the jump is doubled for the two eyes, then taken ten times',qm(x,Q(20))]]),
  ln:(x,p,r)=>'distance = 65 ÷ 6.5 × '+qs(x)+' = 10 × '+qs(x)+' = '+r});
/* look-size: the look size goes as one over the distance */
nl('21·nav5.look',{cite:'the look-size technique',mk:()=>pick([{k:2,ks:'twice'},{k:3,ks:'three times'},{k:4,ks:'four times'}]),
  say:(p,x,nm)=>'a thing spans '+nm+' thousandths of a radian at the eye; give its look size in thousandths from '+p.ks+' as far away',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(x,Q(p.k)); return ok_r21nav5(r)?r:null; },
  w:(x,p)=>W3_r21nav5(qd(x,Q(p.k)),[['the look size is taken to grow with the distance',qm(x,Q(p.k))],['the distance is squared',qd(x,Q(p.k*p.k))],['the look size is taken to stay the same',x]]),
  ln:(x,p,r)=>'look size goes as 1/D: '+qs(x)+' ÷ '+p.k+' = '+r});
/* height-off: the clear angle for a distance R is h/R radians, here in thousandths */
nl('21·nav5.clear',{cite:'the height-off technique',mk:()=>({R:pick([500,1000,2000,2500,4000,5000])}),
  say:(p,x,nm)=>'a light stands '+nm+' metres above the sea, and a ship must stay at least '+p.R+' m from it; give the clear angle, the largest upright angle the light may span, in thousandths of a radian',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)||10*x.p>p.R*x.q) return null; const r=qd(qm(x,Q(1000)),Q(p.R)); return ok_r21nav5(r)?r:null; },
  w:(x,p)=>W3_r21nav5(qd(qm(x,Q(1000)),Q(p.R)),[['a thousandth is taken as a hundredth',qd(qm(x,Q(100)),Q(p.R))],['half the angle is taken, as for a look size',qd(qm(x,Q(500)),Q(p.R))],['the distance is put over the height',qd(Q(p.R),x)]]),
  ln:(x,p,r)=>'clear angle = h ÷ R = 1000 × '+qs(x)+' ÷ '+p.R+' = '+r});
/* descent: feet a minute down is about five times the ground speed in knots */
nl('21·nav5.rate',{cite:'the descent technique',mk:()=>({}),
  say:(p,x,nm)=>'a plane on a 3° path has a ground speed of '+nm+' knots; by the five times rule, give how fast it comes down, in feet a minute',
  f:x=>{ const n=wh(x); return n&&n>=40&&n<=190?Q(5*n):null; },
  w:x=>W3_r21nav5(qm(x,Q(5)),[['the three of three miles a thousand feet is used',qm(x,Q(3))],['the ground speed is taken as the rate',x],['the speed is divided by five instead of multiplied',qd(x,Q(5))]]),
  ln:(x,p,r)=>'rate ≈ 5 × '+qs(x)+' = '+r});
/* tail-limit: the nose may rise until the tail touches, at about (h − squash) ÷ d radians */
nl('21·nav5.tail',{cite:'the tail-limit technique',mk:()=>pick([{h:Q(11,5),hs:'2.2',s:Q(1,5),ss:'20 cm'},{h:Q(5,2),hs:'2.5',s:Q(1,2),ss:'50 cm'},{h:Q(33,10),hs:'3.3',s:Q(3,10),ss:'30 cm'},{h:Q(3,2),hs:'1.5',s:Q(1,2),ss:'50 cm'},{h:Q(21,5),hs:'4.2',s:Q(1,5),ss:'20 cm'},{h:Q(31,10),hs:'3.1',s:Q(1,10),ss:'10 cm'}]),
  say:(p,x,nm)=>'the lowest point of a plane’s tail stands '+p.hs+' m above the runway, '+nm+' metres behind the main wheels it pivots on, and the wheels’ legs squash by '+p.ss+' as it rotates; give the tail limit, the angle whose tangent is height over distance, in radians',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(qsub(p.h,p.s),x); return ok_r21nav5(r)&&r.p*3<=r.q?r:null; },
  w:(x,p)=>W3_r21nav5(qd(qsub(p.h,p.s),x),[['the squash of the legs is forgotten',qd(p.h,x)],['the squash is added to the height',qd(qa(p.h,p.s),x)],['the distance is put over the height',qd(x,qsub(p.h,p.s))]]),
  ln:(x,p,r)=>'tan θ ≈ θ = ('+p.hs+' − '+p.ss+') ÷ '+qs(x)+' = '+r});
sd('21·nav5.counts','21·nav5','miles off, jumps, distances, look sizes and speeds',()=>pick([pick([1,2,3,4]),pick([30,40,60,90]),pick([500,800,1000,2000,2500,4000,5000]),pick([4,6,8,9,12]),pick([90,100,120,140,150,160,180]),pick([6,8,9,10,12,15,16,18,20,24])]));
//@st
const OK_r21nav5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav5=a=>a.p/a.q, sub_r21nav5=(a,b)=>qa(a,qm(b,Q(-1)));
/* one-in-sixty: nautical miles off the line to degrees off, 60 × off ÷ run */
T('21·nav5.offline','21·nav5','nautical miles','degrees of angle','the one-in-sixty technique',
  q=>{ const a=pk([10,12,15,20,30,40,60].filter(a=>{ const v=qd(qm(q.v,Q(60)),Q(a)); return F_r21nav5(q.v)<=a/4&&F_r21nav5(v)>=1&&F_r21nav5(v)<=20&&OK_r21nav5(v,'degrees of angle'); })); return a?{a}:null; },
  p=>'that is how far a plane is found off its line after flying '+p.a+' nautical miles along it; a degree is about one part in sixty, so the angle off is the distance off times sixty over the distance run: find the track error in degrees',
  (p,x)=>qd(qm(x,Q(60)),Q(p.a)),
  (p,x)=>V_r21nav5(qd(qm(x,Q(60)),Q(p.a)),'degrees of angle',[[qd(qm(x,Q(p.a)),Q(60)),'the distance run is put on top and the distance off below'],[qd(x,Q(p.a)),'the ratio is left as it is, not turned into degrees by the sixty'],[qd(qm(x,Q(120)),Q(p.a)),'the closing angle is added, though only the track error is asked'],[qm(x,Q(60)),'the distance run is left out']]));
/* one-in-sixty, the clock code: knots of wind to degrees of drift, 60 × wind ÷ airspeed × the clock share */
T('21·nav5.drift','21·nav5','knots','degrees of angle','the one-in-sixty technique',
  q=>{ const c=pk([['straight across the path of',1,'all'],['60° off the nose of',1,'all'],['45° off the nose of',Q(3,4),'three quarters'],['30° off the nose of',Q(1,2),'half'],['15° off the nose of',Q(1,4),'a quarter']].flatMap(([a,s,ss])=>[60,80,90,100,120,150,180,240].map(v=>[a,Q(s),ss,v]))
      .filter(([a,s,ss,v])=>{ const r=qd(qm(qm(q.v,Q(60)),s),Q(v)); return F_r21nav5(q.v)<=v/3&&F_r21nav5(r)>=1&&F_r21nav5(r)<=20&&OK_r21nav5(r,'degrees of angle'); })); return c?{a:c[0],s:c[1],ss:c[2],v:c[3]}:null; },
  p=>'that is the speed of a wind blowing '+p.a+' a plane flying at '+p.v+' knots; the full drift is sixty times the wind over the airspeed, in degrees, and the clock code takes '+p.ss+' of it: find the drift in degrees',
  (p,x)=>qd(qm(qm(x,Q(60)),p.s),Q(p.v)),
  (p,x)=>V_r21nav5(qd(qm(qm(x,Q(60)),p.s),Q(p.v)),'degrees of angle',[[qd(qm(x,Q(60)),Q(p.v)),'the clock share is left out, so all the wind is taken as blowing across'],[qd(qm(x,p.s),Q(p.v)),'the sixty is left out'],[qd(qm(qm(x,Q(60)),sub_r21nav5(Q(1),p.s)),Q(p.v)),'the share left over on the clock face is taken'],[qd(qm(qm(x,Q(p.v)),p.s),Q(60)),'the airspeed is put on top']]));
/* hand-gauge: metres of a mark's height to metres off, the height × 1000 ÷ the marks in thousandths */
T('21·nav5.marks','21·nav5','metres','metres','the hand-gauge technique',
  q=>{ const k=pk([2,3,4,5,6,8,10,12,15,20,25,30].filter(k=>F_r21nav5(q.v)<=300&&OK_r21nav5(qd(qm(q.v,Q(1000)),Q(k)),'metres')&&F_r21nav5(q.v)*1000/k<=20000)); return k?{k}:null; },
  p=>'that is the height of a mark that spans '+p.k+' marks on a binocular scale in thousandths of a radian; a thousandth spans one metre at a kilometre, so the distance is the height times a thousand over the marks: find the distance in metres',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.k)),
  (p,x)=>V_r21nav5(qd(qm(x,Q(1000)),Q(p.k)),'metres',[[qd(qm(x,Q(p.k)),Q(1000)),'the marks are multiplied in and the thousand divided'],[qm(x,Q(1000)),'the marks are left out'],[qd(qm(x,Q(100)),Q(p.k)),'a thousandth is taken as a hundredth'],[qd(qm(x,Q(1000)),Q(2*p.k)),'half the angle is used, as in the exact sum']]));
/* base-angle: metres of distance to metres of distance error, D² × Δα ÷ b */
T('21·nav5.berror','21·nav5','metres','metres','the base-angle technique',
  (q,c)=>{ const m=pk([[Q(2),'a level bar 2 m long at the far end',200],[Q(6,100),'two windows 6 cm apart at the near end, as in a camera’s rangefinder',60]].filter(([b,s,mx])=>F_r21nav5(q.v)>=1&&F_r21nav5(q.v)<=mx&&OK_r21nav5(qd(qm(qm(q.v,q.v),Q(1,10000)),b),'metres'))); return m?{b:m[0],bs:m[1]}:null; },
  p=>'that is a distance found from '+p.bs+', square to the line of sight, read across a small angle; the angle is misread by one ten-thousandth of a radian, and since the slope of b/α is −b/α², the distance error is the distance squared over the base, times the angle error: find the distance error in metres',
  (p,x)=>qd(qm(qm(x,x),Q(1,10000)),p.b),
  (p,x)=>V_r21nav5(qd(qm(qm(x,x),Q(1,10000)),p.b),'metres',[[qd(qm(x,Q(1,10000)),p.b),'the distance is not squared'],[qm(qm(x,x),Q(1,10000)),'the base is left out'],[qm(qm(qm(x,x),Q(1,10000)),p.b),'the base is multiplied in, not divided'],[qd(qm(qm(x,x),Q(1,1000)),p.b),'the angle error is taken as a thousandth']]));
/* descent: feet to lose to nautical miles out, 3 miles each 1000 feet */
T('21·nav5.descent','21·nav5','feet','nautical miles','the descent technique',
  q=>F_r21nav5(q.v)>=1000&&F_r21nav5(q.v)<=45000&&OK_r21nav5(qd(qm(q.v,Q(3)),Q(1000)),'nautical miles')?{}:null,
  ()=>'that is the height a plane must lose to reach the runway; on a 3° path it drops about 1000 feet in each 3 nautical miles, so it starts down three times the height in thousands of feet out: find how far out it starts down, in nautical miles',
  (p,x)=>qd(qm(x,Q(3)),Q(1000)),
  (p,x)=>V_r21nav5(qd(qm(x,Q(3)),Q(1000)),'nautical miles',[[qd(x,Q(1000)),'one mile is taken for each thousand feet'],[qd(qm(x,Q(5)),Q(1000)),'the five of the rate rule is used'],[qd(x,Q(3000)),'the three is put below']]));
/* glide-light: metres of band at one distance to metres at another, in proportion to the distance */
T('21·nav5.glide','21·nav5','metres','metres','the glide-light technique',
  q=>{ const c=pk([[Q(1,2),'half'],[Q(1,3),'a third of'],[Q(1,4),'a quarter of'],[Q(2),'twice']].filter(([k])=>F_r21nav5(q.v)<=200&&OK_r21nav5(qm(q.v,k),'metres'))); return c?{k:c[0],ks:c[1]}:null; },
  p=>'that is the height of the band between two lamp edges of a row of path lights, seen from some distance; each edge stands at a height of d tan θ at distance d, so the band grows in proportion to the distance: find the band’s height at '+p.ks+' that distance, in metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21nav5(qm(x,p.k),'metres',[[x,'the band is taken to keep its height'],[qd(x,p.k),'the band is taken to widen as the runway nears'],[qm(x,qm(p.k,p.k)),'the band is taken to go as the square of the distance']]));
//@src
S('21·nav5.s_off','21·nav5','nautical miles','a plane off its line',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' checks a landmark from a light plane near '+AT()+': '+n+' nautical mile'+(n===1?'':'s')+' left of the line.'}; });
S('21·nav5.s_height','21·nav5','feet','height to lose before landing',()=>{ const n=pk([3000,4000,6000,8000,9000,10000,12000]), w=pk(WHO); return {v:Q(n),story:w+' is flying toward '+AT()+' with '+n.toLocaleString('en-US')+' feet to lose before the runway.'}; });
