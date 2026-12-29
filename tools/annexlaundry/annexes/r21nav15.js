/* 21·nav15 Can You Find Home by Adding Up Your Steps? (navigation, rung 21). Techniques: home-arrow, sun-compass, slant, stage, sketch,
   drifter. Numbers only from the page: a leg goes d sin θ east and d cos θ north, the home arrow is minus the running total, its length
   the root of the sum of the squares; the angle held to the sun changes by the sun's change of bearing (45° at 10:00, −53° at 13:00);
   tan I = 2 tan λ (λ = 45°: tan I = 2); one day's sail = the known span over the straight line in days (420 km over 5.83); minutes of
   latitude are nautical miles north, minutes of longitude times cos φ east; a velocity is the difference of two fixes over the time
   (3.34 nm in 6 h). Bearings and latitudes are taken where sines and cosines are exact (3-4-5 triangles, 60°); legs, totals, angles
   held and spans are cases.
   No link: the sketch technique says what a route sketch can be trusted for; its law-of-cosines line across uses cos 110°, never exact. */
//@nl
const W3_r21nav15=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* home-arrow: a running total in the ratio of a whole-sided right triangle gives an exact home arrow */
nl('21·nav15.home',{cite:'the home-arrow technique',mk:()=>pick([{k:Q(3,4),h:Q(5,4),ks:'three quarters as far'},{k:Q(4,3),h:Q(5,3),ks:'four thirds as far'},{k:Q(5,12),h:Q(13,12),ks:'five twelfths as far'}]),
  say:(p,x,nm)=>'the running total of a walk’s steps stands '+nm+' m east of the start and '+p.ks+' north; give the length of the home arrow, in metres',
  f:(x,p)=>x&&x.p>0&&x.q>=1?qm(x,p.h):null,
  w:(x,p)=>W3_r21nav15(qm(x,p.h),[['the east and north parts are added',qm(x,qa(Q(1),p.k))],['only the east part is taken',x],['the north part is taken off the east part',qm(x,qa(Q(1),qn(p.k)))],['the squares are added but not rooted',qm(qm(x,x),qa(Q(1),qm(p.k,p.k)))]]),
  ln:(x,p,r)=>'√('+qs(x)+'² + ('+qs(qm(x,p.k))+')²) = '+r});
/* sun-compass: to keep a ground bearing, the angle held to the sun changes by the sun's change of bearing */
nl('21·nav15.sun',{cite:'the sun-compass technique',mk:()=>({a:pick([60,90,120,150,170])}),
  say:(p,x,nm)=>'a heading is kept by holding an angle of '+p.a+'° clockwise from the sun; since the angle was set, the sun’s bearing has grown by '+nm+'°; give the angle, in degrees clockwise from the sun, that keeps the same ground bearing',
  f:(x,p)=>x&&x.p>0&&x.q>=1&&x.p<x.q*p.a?qa(Q(p.a),qn(x)):null,
  w:(x,p)=>W3_r21nav15(qa(Q(p.a),qn(x)),[['the sun’s move is added',qa(Q(p.a),x)],['the same angle is held all day',Q(p.a)],['the sun’s move is given as the angle',x]]),
  ln:(x,p,r)=>p.a+' − '+qs(x)+' = '+r});
/* slant: tan I = 2 tan λ */
nl('21·nav15.slant',{cite:'the slant technique',mk:()=>({}),
  say:(p,x,nm)=>'a place lies at a latitude from the magnetic equator whose tangent is '+nm+'; give the tangent of the field’s dip there, near twice the tangent of that latitude',
  f:x=>x&&x.p>0&&x.q>=1?qm(x,Q(2)):null,
  w:x=>W3_r21nav15(qm(x,Q(2)),[['the dip is taken to equal the latitude',x],['the tangent is halved',qm(x,Q(1,2))],['the tangent is squared',qm(x,x)],['the tangent is doubled twice',qm(x,Q(4))]]),
  ln:(x,p,r)=>'tan I = 2 × '+qs(x)+' = '+r});
/* stage: one day's sail is the known span over the straight line in days */
nl('21·nav15.stage',{cite:'the stage technique',mk:()=>({D:pick([210,240,300,360,420,480,600])}),
  say:(p,x,nm)=>'the stages of an old sailing list add, as arrows, to a straight line of '+nm+' days’ sail between the first and last ports, which are known to lie '+p.D+' km apart; give one day’s sail in kilometres',
  f:(x,p)=>x&&x.p>0&&x.q>=1?qd(Q(p.D),x):null,
  w:(x,p)=>W3_r21nav15(qd(Q(p.D),x),[['the span is multiplied by the days',qm(Q(p.D),x)],['the span is taken as one day',Q(p.D)],['the span is shared over twice the days',qd(Q(p.D),qm(x,Q(2)))]]),
  ln:(x,p,r)=>p.D+' ÷ '+qs(x)+' = '+r});
/* drifter: minutes of longitude times cos φ are nautical miles east */
nl('21·nav15.east',{cite:'the drifter technique',mk:()=>pick([{c:Q(1,2),s:null,lat:'60°'},{c:Q(4,5),s:Q(3,5),lat:'a latitude whose cosine is 4/5 and sine 3/5'},{c:Q(3,5),s:Q(4,5),lat:'a latitude whose cosine is 3/5 and sine 4/5'}]),
  say:(p,x,nm)=>'two fixes of a drifting buoy at '+p.lat+' north differ by '+nm+' minutes of longitude; give how many nautical miles east they lie apart',
  f:(x,p)=>x&&x.p>0&&x.q>=1?qm(x,p.c):null,
  w:(x,p)=>W3_r21nav15(qm(x,p.c),[['minutes of longitude are taken as nautical miles',x],[p.s?qm(x,p.s):null,'the sine of the latitude is used'],['the minutes are divided by the cosine',qd(x,p.c)]]),
  ln:(x,p,r)=>qs(x)+' × cos φ = '+qs(x)+' × '+qs(p.c)+' = '+r});
sd('21·nav15.counts','21·nav15','running totals, sun moves, tangents, days and minutes',()=>pick([pick([4,8,12,20]),pick([30,45,53,98]),pick([Q(1,2),1,Q(3,4)]),pick([5,6,7,Q(7,2)]),pick([2,3,4,6])]));
//@st
const OK_r21nav15=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav15=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav15(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav15=a=>a.p/a.q, D_r21nav15=(a,b)=>qa(a,qn(b));
/* home-arrow: metres of a leg to metres east or north, d sin θ or d cos θ */
T('21·nav15.leg','21·nav15','metres','metres','the home-arrow technique',
  (q,c)=>{ if(F_r21nav15(q.v)<1||F_r21nav15(q.v)>2000) return null; const C=pk([[Q(3,5),Q(4,5),'whose sine is 3/5 and cosine 4/5','east'],[Q(3,5),Q(4,5),'whose sine is 3/5 and cosine 4/5','north'],[Q(4,5),Q(3,5),'whose sine is 4/5 and cosine 3/5','east'],[Q(4,5),Q(3,5),'whose sine is 4/5 and cosine 3/5','north']].filter(([s,co,b,d])=>OK_r21nav15(qm(q.v,d==='east'?s:co),'metres')));
    return C?{s:C[0],c:C[1],b:C[2],d:C[3]}:null; },
  p=>'that is the length of one step of a walk kept as a running total, taken on a heading '+p.b+', measured from north turning toward east; the step adds its length times the sine of the heading to the east part and times the cosine to the north part: find what it adds to the '+p.d+' part, in metres',
  (p,x)=>qm(x,p.d==='east'?p.s:p.c),
  (p,x)=>{ const k=p.d==='east'?p.s:p.c, o=p.d==='east'?p.c:p.s; return V_r21nav15(qm(x,k),'metres',[[qm(x,o),'the sine and cosine are swapped'],[x,'the whole step is added'],[qd(x,k),'the step is divided by the '+(p.d==='east'?'sine':'cosine')],[qm(x,qa(p.s,p.c)),'the east and north parts are both added in']]); });
/* drifter: nautical miles between two fixes to knots, over the hours between them */
T('21·nav15.drift','21·nav15','nautical miles','knots','the drifter technique',
  q=>{ if(F_r21nav15(q.v)>500) return null; const t=pk([2,3,4,6,8,12,24].filter(t=>OK_r21nav15(qd(q.v,Q(t)),'knots'))); return t?{t}:null; },
  p=>'that is how far a drifting buoy moved between two satellite fixes taken '+p.t+' hours apart, a knot being a nautical mile an hour; its velocity is the difference of the fixes over the time between them: find its speed in knots',
  (p,x)=>qd(x,Q(p.t)),
  (p,x)=>V_r21nav15(qd(x,Q(p.t)),'knots',[[qm(x,Q(p.t)),'the distance is multiplied by the hours'],[x,'the distance is taken as the speed'],[qd(x,Q(60*p.t)),'the hours are turned into minutes'],[qd(Q(p.t),x),'the hours are divided by the distance'],[qd(x,Q(2*p.t)),'the time is doubled']]));
//@src
S('21·nav15.s_step','21·nav15','metres','a leg of a walk',()=>{ const n=pk([10,20,25,50,100,150]), w=pk(WHO); return {v:Q(n),story:w+' paces one leg of a walk across open ground at '+AT()+': '+n+' metres.'}; });
S('21·nav15.s_buoy','21·nav15','nautical miles','a drifting buoy',()=>{ const n=pk([3,6,9,12,18,24]), w=pk(WHO); return {v:Q(n),story:w+' compares two fixes of a drifting buoy at '+AT()+': they lie '+n+' nautical miles apart.'}; });
