/* 21·phys4 How Do You Map the Round Sky Onto a Flat Picture? (physics, rung 21). Techniques: lens-rule, tracker, blink, ruled-disc,
   crossing, standard-rate, sunshine. Numbers only from the page: the ordinary rule f tan θ and the equal-angle rule f θ; the
   photographers' 500 seconds over f, and c over f ω cos δ for a star off the sky's equator; the slide rate 0.9856° a day times
   (1 − a^(−1/2))/(a − 1); a spot's daily change of longitude gives the turn seen, 360 over it; the dot crosses at 240″ an hour on a
   sun 960″ in radius; standard rate = count ÷ hours ÷ clear share × r^(classes short) ÷ sin(radiant's height); clearness ≈ 0.25 +
   0.50 × share of possible sun, times the top-of-air sunlight (41 MJ a square metre on the page's day). Angles with tangents 3/4,
   4/3 and 5/12, cosines 3/5, 4/5 and 1/2, half-chords 3/5, 4/5, 5/13, 12/13 and 8/17 of a drawn radius, radiant heights of 30° and 90°, and r = 2 or 3 are made-up exact cases.
   No link: the tracker's screw distance and its arctangent error carry 2π over 1436 minutes; the equal-area and flip-through rules
   and the true turn (adding 0.99° a day) are not exact; the day length cos H = −tan φ tan δ needs tangents of 50° and 20°. */
//@nl
const W3_r21phys4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21phys4=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const qf_r21phys4=a=>a.p/a.q;
const isq_r21phys4=n=>{ const s=Math.round(Math.sqrt(n)); return s*s===n?s:null; };
/* lens-rule: an equal-angle lens draws a direction θ at f θ, so the angle in radians is the distance over f */
nl('21·phys4.angle',{cite:'the lens-rule technique',mk:()=>({f:pick([4,6,8,10,12])}),
  say:(p,x,nm)=>'an equal-angle fisheye lens of focal length '+p.f+' mm draws a cloud edge '+nm+' mm from the middle of the picture; run the rule backwards and give the edge’s angle from the middle of the view, in radians',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(x,Q(p.f)); return ok_r21phys4(r)&&r.p<=2*r.q?r:null; },
  w:(x,p)=>W3_r21phys4(qd(x,Q(p.f)),[['the rule is run forwards, distance times f',qm(x,Q(p.f))],['the equal-area or flip-through 2f is used',qd(x,Q(2*p.f))],['f is set over the distance',qd(Q(p.f),x)]]),
  ln:(x,p,r)=>'θ = distance ÷ f = '+qs(x)+' ÷ '+p.f+' = '+r});
/* blink: for a body a = s² earth-sun distances out, the Earth's daily 0.9856° over the slide rate is (a − 1) ÷ (1 − 1/√a) = s(s + 1) */
nl('21·phys4.blink',{cite:'the blink technique',mk:()=>({}),
  say:(p,x,nm)=>'a body goes round the sun at a distance a that is '+nm+' squared earth-sun distances, and near the point opposite the sun it slides backwards at 0.9856° a day times (1 − a^(−1/2)) ÷ (a − 1); give how many times its daily slide goes into 0.9856°',
  f:x=>{ const s=wh(x); return s&&s>=2&&s<=30?Q(s*(s+1)):null; },
  w:x=>{ const s=wh(x); return W3_r21phys4(Q(s*(s+1)),[['the square root is left off, so the factor is taken as 1 ÷ a',s*s],['the 1 − a^(−1/2) is left out',s*s-1],['the root is taken the wrong way round, a − √a',s*s-s]]); },
  ln:(x,p,r)=>'(a − 1) ÷ (1 − 1/√a) = √a(√a + 1) = '+qs(x)+' · ('+qs(x)+' + 1) = '+r});
/* ruled-disc: a spot whose longitude grows by d degrees a day, as seen from the Earth, turns once in 360 ÷ d days */
nl('21·phys4.turn',{cite:'the ruled-disc technique',mk:()=>({}),
  say:(p,x,nm)=>'read on a ruled disc day after day, a spot on the sun moves '+nm+' degrees of longitude a day; give how many days the sun takes to turn once as seen from the Earth',
  f:x=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(Q(360),x); return ok_r21phys4(r)&&r.p>=2*r.q?r:null; },
  w:x=>W3_r21phys4(qd(Q(360),x),[['half a turn, 180°, is taken as a turn',qd(Q(180),x)],['the Earth’s 1° a day round the sun is added, which gives the true turn, not the one seen',qd(Q(360),qa(x,Q(1)))],['the degrees are taken as days',x]]),
  ln:(x,p,r)=>'days for a turn = 360 ÷ '+qs(x)+' = '+r});
/* crossing: the dot crosses at 240″ an hour, so its half-chord in seconds of arc is 120 times the hours */
nl('21·phys4.chord',{cite:'the crossing technique',mk:()=>({}),
  say:(p,x,nm)=>'a dark planet takes '+nm+' hours to cross the sun’s face, moving 240 seconds of arc an hour; give the half-chord of its path, in seconds of arc',
  f:x=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qm(x,Q(120)); return ok_r21phys4(r)&&qf_r21phys4(r)<960?r:null; },
  w:x=>W3_r21phys4(qm(x,Q(120)),[['the whole chord is given, not half',qm(x,Q(240))],['the time is halved twice',qm(x,Q(60))],['the hours are read as minutes',qm(x,Q(4))]]),
  ln:(x,p,r)=>'half-chord = 240 × '+qs(x)+' ÷ 2 = '+r});
/* crossing: a chord whose half is h times the radius R runs R√(1 − h²) from the centre (exact on a right triangle with whole sides) */
nl('21·phys4.offset',{cite:'the crossing technique',mk:()=>pick([[Q(3,5),Q(4,5),'3/5'],[Q(4,5),Q(3,5),'4/5'],[Q(5,13),Q(12,13),'5/13'],[Q(12,13),Q(5,13),'12/13'],[Q(8,17),Q(15,17),'8/17']]),
  say:(p,x,nm)=>'a dark dot’s path is drawn across a picture of the sun’s face '+nm+' mm in radius, and its half-chord is '+p[2]+' of the radius; give how far the chord runs from the centre, in mm',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qm(x,p[1]); return ok_r21phys4(r)?r:null; },
  w:(x,p)=>W3_r21phys4(qm(x,p[1]),[['the half-chord is taken off the radius, not squared',qm(x,qa(Q(1),qn(p[0])))],['the half-chord itself is given',qm(x,p[0])],['the square root is not taken',qm(x,qa(Q(1),qn(qm(p[0],p[0]))))]]),
  ln:(x,p,r)=>qs(x)+' × √(1 − ('+p[2]+')²) = '+r});
/* standard-rate: count ÷ hours ÷ clear share × r^k ÷ sin(radiant's height) */
nl('21·phys4.zhr',{cite:'the standard-rate technique',mk:()=>pick([{h:1},{h:2},{h:Q(3,2)},{h:Q(1,2)}].map(o=>Object.assign(o,{c:pick([[Q(9,10),'a tenth'],[Q(4,5),'a fifth'],[Q(3,4),'a quarter'],[Q(1,2),'half'],[Q(1),'none']]),r:pick([2,3]),k:pick([0,1,2]),s:pick([[Q(1,2),'stands 30° high'],[Q(1),'stands overhead, 90° high']])}))),
  say:(p,x,nm)=>'a watcher counts '+nm+' meteors in '+qs(Q(p.h))+' hours; '+(p.c[1]==='none'?'no sky is':p.c[1]+' of the sky is')+' cloud, '+(p.k===0?'the faintest stars seen reach the standard class 6.5':'the faintest stars seen are '+p.k+' class'+(p.k===1?'':'es')+' short of the standard 6.5')+', the shower’s r is '+p.r+', and the radiant '+p.s[1]+'; give the standard rate, meteors an hour',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(qm(qd(qd(x,Q(p.h)),p.c[0]),Q(Math.pow(p.r,p.k))),p.s[0]); return ok_r21phys4(r)?r:null; },
  w:(x,p)=>{ const b=qd(qd(x,Q(p.h)),p.c[0]), R=Q(Math.pow(p.r,p.k)), r=qd(qm(b,R),p.s[0]); return W3_r21phys4(r,[['the rate is multiplied by the sine, not divided',qm(qm(b,R),p.s[0])],['r is multiplied by the classes, not raised to them',qd(qm(b,Q(p.r*p.k)),p.s[0])],['the clouded share is not added back',qd(qm(qd(x,Q(p.h)),R),p.s[0])],['the count is not divided by the hours',qd(qm(qd(x,p.c[0]),R),p.s[0])]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(Q(p.h))+' ÷ '+qs(p.c[0])+' × '+p.r+'^'+p.k+' ÷ '+qs(p.s[0])+' = '+r});
/* sunshine: hours of burnt card over the possible hours, then the place's line 1/4 + 1/2 × share */
nl('21·phys4.clear',{cite:'the sunshine technique',mk:()=>({N:pick([8,10,12,15,16])}),
  say:(p,x,nm)=>'a sunshine card burns for '+nm+' hours on a day the sun could shine '+p.N+' hours, at a place whose fitted line is clearness = 0.25 + 0.50 × share of possible sun; give the day’s clearness',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)||x.p>p.N*x.q) return null; const r=qa(Q(1,4),qm(Q(1,2),qd(x,Q(p.N)))); return ok_r21phys4(r)?r:null; },
  w:(x,p)=>{ const s=qd(x,Q(p.N)); return W3_r21phys4(qa(Q(1,4),qm(Q(1,2),s)),[['the share of possible sun is given as the clearness',s],['the two numbers of the line are swapped',qa(Q(1,2),qm(Q(1,4),s))],['the line is left at its 0.25 and the share is added whole',qa(Q(1,4),s)]]); },
  ln:(x,p,r)=>'0.25 + 0.50 × '+qs(x)+'/'+p.N+' = '+r});
sd('21·phys4.counts','21·phys4','sky readings: distances, hours, degrees a day and meteor counts',()=>pick([pick([2,3,4,6,8,9,12]),pick([4,9,16,25,36]),pick([12,15,18,20,24,30]),pick([25,50,65,85,100,Q(24,5),Q(32,5)]),pick([30,45,60,90]),pick([6,8,9,10,12])]));
//@st
const OK_r21phys4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21phys4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21phys4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21phys4=a=>a.p/a.q;
/* lens-rule: an ordinary lens draws a direction θ at f tan θ; the angle is a made-up case with an exact tangent */
T('21·phys4.flat','21·phys4','millimetres','millimetres','the lens-rule technique',
  q=>{ const c=pk([[Q(3,4),Q(3,5),Q(4,5),'3/4'],[Q(4,3),Q(4,5),Q(3,5),'4/3'],[Q(5,12),Q(5,13),Q(12,13),'5/12']].filter(([t])=>F_r21phys4(q.v)>=2&&F_r21phys4(q.v)<=200&&OK_r21phys4(qm(q.v,t),'millimetres'))); return c?{t:c[0],s:c[1],co:c[2],ts:c[3]}:null; },
  p=>'that is the focal length of an ordinary lens, which draws a star at angle θ from the middle of the view at f tan θ from the middle of the picture; the star’s angle has tangent '+p.ts+': find how far out it is drawn, in millimetres',
  (p,x)=>qm(x,p.t),
  (p,x)=>V_r21phys4(qm(x,p.t),'millimetres',[[qd(x,p.t),'the tangent is divided by, not multiplied'],[qm(x,p.s),'the sine is used instead of the tangent'],[qm(x,p.co),'the cosine is used instead of the tangent'],[qm(x,qm(p.t,Q(2))),'2f is used, as in the fisheye rules']]));
/* tracker: with no tracker a star drifts f ω t cos δ; for blur 0.036 mm the longest still exposure is 500 ÷ (f cos δ) seconds */
T('21·phys4.still','21·phys4','millimetres','seconds','the tracker technique',
  (q,c)=>{ const k=pk([[Q(1),'on the sky’s equator, cosine 1'],[Q(4,5),'whose angle from the sky’s equator has cosine 4/5'],[Q(3,5),'whose angle from the sky’s equator has cosine 3/5'],[Q(1,2),'60° from the sky’s equator, cosine 1/2']].filter(([k])=>F_r21phys4(q.v)>=8&&F_r21phys4(q.v)<=300&&OK_r21phys4(qd(Q(500),qm(q.v,k)),'seconds'))); return k?{k:k[0],ks:k[1]}:null; },
  p=>'that is the focal length of a camera on a fixed stand, aimed at a star '+p.ks+'; for a blur of 0.036 mm the longest still exposure is 500 seconds over f in millimetres times the cosine: find it in seconds',
  (p,x)=>qd(Q(500),qm(x,p.k)),
  (p,x)=>V_r21phys4(qd(Q(500),qm(x,p.k)),'seconds',[[qd(qm(Q(500),p.k),x),'the cosine is multiplied, not divided'],[qd(Q(500),x),'the cosine is left out'],[qd(Q(1000),qm(x,p.k)),'the allowed blur is doubled'],[qd(Q(250),qm(x,p.k)),'500 is halved for the round trip of the sky']]));
/* sunshine: top-of-air sunlight to sunlight on the ground, by clearness = 1/4 + 1/2 × share of possible sun */
T('21·phys4.ground','21·phys4','megajoules','megajoules','the sunshine technique',
  q=>{ const c=pk([[3,4],[3,5],[2,5],[1,2],[4,5],[1,4],[2,3],[5,6],[3,10],[7,10],[9,10]].filter(([a,b])=>F_r21phys4(q.v)>=1&&F_r21phys4(q.v)<=200&&OK_r21phys4(qm(q.v,qa(Q(1,4),Q(a,2*b))),'megajoules'))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the sunlight reaching the top of the air above one square metre in a day; the sun shone for '+qs(Q(p.a,p.b))+' of the hours it could, and the place’s fitted line gives clearness = 0.25 + 0.50 × that share: find the sunlight on the ground, in megajoules',
  (p,x)=>qm(x,qa(Q(1,4),Q(p.a,2*p.b))),
  (p,x)=>V_r21phys4(qm(x,qa(Q(1,4),Q(p.a,2*p.b))),'megajoules',[[qm(x,Q(p.a,p.b)),'the share of possible sun is used as the clearness'],[qm(x,qa(Q(1,2),Q(p.a,4*p.b))),'the two numbers of the line are swapped'],[qm(x,Q(1,4)),'the share is left out of the line'],[qm(x,qa(Q(1,4),Q(p.a,p.b))),'the 0.50 is left off the share']]));
//@src
S('21·phys4.s_lens','21·phys4','millimetres','a camera lens',()=>{ const n=pk([8,16,20,24,40,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' sets up a camera to photograph the night sky at '+AT()+', with a lens of focal length '+n+' mm.'}; });
S('21·phys4.s_top','21·phys4','megajoules','sunlight at the top of the air',()=>{ const n=pk([20,24,30,36,40,41]), w=pk(WHO); return {v:Q(n),story:w+' reads from a table at '+AT()+' that the sunlight reaching the top of the air above each square metre that day is '+n+' megajoules.'}; });
