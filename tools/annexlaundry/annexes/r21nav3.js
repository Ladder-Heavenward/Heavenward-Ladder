/* 21·nav3 How Far Away Is the Echo? (navigation, rung 21). Techniques: flash-ranging, range-rate, radar-screen, beam-height,
   time-slice, ghost, surface-bounce, slant-frequency, air-laser. Numbers only from the page: range is half the round trip times the
   speed; light 300 000 km a second, 0.3 km a microsecond, so 150 m of range a microsecond of round trip; sound about 340 m a second;
   full speed is the slope over the cosine of the slant; farthest true range is half light's speed times the time between pulses;
   shear is the gap of the two speeds over the beams' spacing; return times z² undoes the spreading; ghost delay times 0.3 km per µs is
   the extra path; quake depth = v Δt ÷ (2 cos i), 6 km/s; highest frequency fc sec θ; one hop 2h tan θ; points a square metre =
   pulse rate ÷ (speed × strip width). Angles are made-up cases with cosines, sines and tangents from whole-number right triangles (and
   60°), so the trig comes out exact; rates, strips and spacings in the number links are made-up cases.
   No link: the beam-height technique adds R²/(2kRₑ) with kRₑ = 8495 km, which never comes out exact on a card; the Moon's range,
   the storm heights and the radar mile carry the measured 299 792 km/s and 12.36 µs. */
//@nl
const W3_r21nav3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21nav3=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const pos_r21nav3=x=>!!x&&x.p>0&&x.q>=1;
/* radar-screen: the farthest range read true is half light's speed times the time between pulses */
nl('21·nav3.unamb',{cite:'the radar-screen technique',mk:()=>({}),
  say:(p,x,nm)=>'a radar sends '+nm+' pulses a second and listens between them, light covering three hundred thousand km a second; give the farthest range, in km, it reads true',
  f:x=>{ const n=wh(x); if(!(n>0)||n<100) return null; const r=Q(150000,n); return ok_r21nav3(r)?r:null; },
  w:x=>{ const n=wh(x); return W3_r21nav3(Q(150000,n),[['the time between pulses is not halved for the trip out and back',Q(300000,n)],['the time is halved twice',Q(75000,n)],['the range is taken as the light’s reach in one pulse’s thousandth of a second, whatever the rate',Q(150)]]); },
  ln:(x,p,r)=>'½ × 300 thousand km/s ÷ '+qs(x)+' a second = '+r+' km'});
/* weather radar: shear is the gap between a speed toward and a speed away over the spacing of the two beams */
nl('21·nav3.shear',{cite:'the time-slice technique',mk:()=>pick([{b:10,s:Q(1,2),ss:'half a kilometre'},{b:20,s:Q(1),ss:'1 kilometre'},{b:15,s:Q(2),ss:'2 kilometres'},{b:5,s:Q(1,2),ss:'half a kilometre'}]),
  say:(p,x,nm)=>'two weather-radar beams side by side read '+nm+' metres a second toward the radar and '+p.b+' metres a second away, and their spacing there is '+p.ss+'; give the shear, the gap between the speeds over the spacing, in metres a second for each kilometre',
  f:(x,p)=>{ if(!pos_r21nav3(x)) return null; const r=qd(qa(x,Q(p.b)),p.s); return ok_r21nav3(r)?r:null; },
  w:(x,p)=>W3_r21nav3(qd(qa(x,Q(p.b)),p.s),[['the speed away is taken off, as if both ran the same way',qlt(Q(p.b),x)?qd(qsub(x,Q(p.b)),p.s):qd(qsub(Q(p.b),x),p.s)],['the gap is multiplied by the spacing',qm(qa(x,Q(p.b)),p.s)],['only the speed toward is used',qd(x,p.s)]]),
  ln:(x,p,r)=>'shear = ('+qs(x)+' + '+p.b+') ÷ '+qs(p.s)+' = '+r});
/* time-slice: a slice k times as high has its return multiplied by k² to undo the spreading */
nl('21·nav3.spread',{cite:'the time-slice technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'an upward laser’s return from one slice of haze reads '+nm+' units, and the slice is '+p.k+' times as high as a slice used for reference; give the return with the spreading undone, in the reference slice’s terms, multiplying by the height ratio squared',
  f:(x,p)=>{ if(!pos_r21nav3(x)) return null; const r=qm(x,Q(p.k*p.k)); return ok_r21nav3(r)?r:null; },
  w:(x,p)=>W3_r21nav3(qm(x,Q(p.k*p.k)),[['the return is multiplied by the height ratio, not its square',qm(x,Q(p.k))],['the return is divided by the square, so a weak return high up is read as thin haze',qd(x,Q(p.k*p.k))],['the spreading is left in',x]]),
  ln:(x,p,r)=>qs(x)+' × '+p.k+'² = '+r});
/* air-laser: points a square metre = pulses a second ÷ (speed × strip width) */
nl('21·nav3.points',{cite:'the air-laser technique',mk:()=>pick([{R:12000,w:20},{R:24000,w:30},{R:6000,w:10},{R:18000,w:30}]),
  say:(p,x,nm)=>'a scanning laser on a drone sends '+p.R.toLocaleString('en-US')+' pulses a second across a strip '+p.w+' m wide while flying at '+nm+' m/s; give the points it lays on each square metre',
  f:(x,p)=>{ if(!pos_r21nav3(x)) return null; const r=qd(Q(p.R),qm(x,Q(p.w))); return ok_r21nav3(r)?r:null; },
  w:(x,p)=>W3_r21nav3(qd(Q(p.R),qm(x,Q(p.w))),[['the strip’s width is left out',qd(Q(p.R),x)],['the speed is left out',Q(p.R/p.w)],['the speed is multiplied in, not divided',qd(qm(Q(p.R),x),Q(p.w*p.w*p.w))],['only one pulse in ten is counted, as under trees',qd(Q(p.R/10),qm(x,Q(p.w)))]]),
  ln:(x,p,r)=>p.R.toLocaleString('en-US')+' ÷ ('+qs(x)+' × '+p.w+') = '+r});
sd('21·nav3.counts','21·nav3','pulse rates, speeds and returns',()=>pick([pick([200,250,300,500,600,750,1000]),pick([4,5,6,8,10,12,20,25]),pick([10,15,20,25,30])]));
//@st
const OK_r21nav3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav3=a=>a.p/a.q;
/* pick a case whose right answer the walk can show and that leaves three distinct slips */
const P_r21nav3=(cs,g,w,u,q,lo,hi)=>pk(cs.filter(c=>{ const x=q.v; if(!(x.p>0)||F_r21nav3(x)<lo||F_r21nav3(x)>hi) return false; const r=g(c,x); return OK_r21nav3(r,u)&&V_r21nav3(r,u,w(c,x)).length===3; }))||null;
const C_r21nav3=[{c:Q(4,5),s:Q(3,5),cs:'4/5'},{c:Q(3,5),s:Q(4,5),cs:'3/5'},{c:Q(1,2),s:null,cs:'1/2'},{c:Q(12,13),s:Q(5,13),cs:'12/13'}];
/* flash-ranging: microseconds of round trip to metres of range, 150 m a microsecond */
const fG_r21nav3=(p,x)=>qm(x,Q(150)), fW_r21nav3=(p,x)=>[[qm(x,Q(300)),'the round trip is not halved'],[qm(x,Q(75)),'the round trip is halved twice'],[qm(x,Q(3,20)),'light is taken to cover 0.3 metres, not 0.3 km, a microsecond'],[qd(x,Q(150)),'the time is divided by the speed']];
T('21·nav3.flash','21·nav3','microseconds','metres','the flash-ranging technique',
  q=>P_r21nav3([{}],fG_r21nav3,fW_r21nav3,'metres',q,0.1,600),
  p=>'that is the round trip of a pulse of light or radio from sending to echo; light covers 300 metres each microsecond, and the range is half the round trip times the speed: find the range in metres',
  fG_r21nav3,(p,x)=>V_r21nav3(fG_r21nav3(p,x),'metres',fW_r21nav3(p,x)));
/* range-rate: speed along the line of sight to full speed, over the cosine of the slant */
const rG_r21nav3=(p,x)=>qd(x,p.c), rW_r21nav3=(p,x)=>[[qm(x,p.c),'the speed is multiplied by the cosine, which makes a slant reading lower still'],[x,'the reading along the beam is taken as the full speed'],[p.s?qd(x,p.s):null,'the sine is used in place of the cosine'],[qd(x,qm(p.c,p.c)),'the cosine is divided out twice']];
T('21·nav3.rate','21·nav3','metres a second','metres a second','the range-rate technique',
  q=>P_r21nav3(C_r21nav3,rG_r21nav3,rW_r21nav3,'metres a second',q,1,300),
  p=>'that is a speed read as the slope of ranges in a row, the beam meeting the target’s path at an angle whose cosine is '+p.cs+'; the beam sees only the part along it, so the full speed is the reading over that cosine: find the full speed in metres a second',
  rG_r21nav3,(p,x)=>V_r21nav3(rG_r21nav3(p,x),'metres a second',rW_r21nav3(p,x)));
/* time-slice, with sound: seconds of round trip to metres of height, 340 m a second halved */
const sG_r21nav3=(p,x)=>qm(x,Q(170)), sW_r21nav3=(p,x)=>[[qm(x,Q(340)),'the round trip is not halved'],[qm(x,Q(85)),'the round trip is halved twice'],[qd(x,Q(170)),'the time is divided by the half speed'],[qm(x,Q(680)),'the round trip is doubled, not halved']];
T('21·nav3.sound','21·nav3','seconds','metres','the time-slice technique',
  q=>P_r21nav3([{}],sG_r21nav3,sW_r21nav3,'metres',q,0.1,20),
  p=>'that is the time from a sound pulse sent straight up to its echo off warm and cool patches of air; sound runs about 340 metres a second, and the height of the slice is half the round trip times the speed: find the height in metres',
  sG_r21nav3,(p,x)=>V_r21nav3(sG_r21nav3(p,x),'metres',sW_r21nav3(p,x)));
/* ghost: microseconds of delay to kilometres of extra path, 0.3 km a microsecond, one way */
const gG_r21nav3=(p,x)=>qm(x,Q(3,10)), gW_r21nav3=(p,x)=>[[qm(x,Q(3,20)),'the delay is halved, as if it were a round trip'],[qm(x,Q(3)),'0.3 is read as 3'],[qm(x,Q(300)),'the 300 metres a microsecond are taken as kilometres'],[qm(x,Q(3,5)),'the extra path is doubled, as if the bounce went there and back']];
T('21·nav3.ghost','21·nav3','microseconds','kilometres','the ghost technique',
  q=>P_r21nav3([{}],gG_r21nav3,gW_r21nav3,'kilometres',q,0.5,100),
  p=>'that is the delay of a ghost picture behind the true one on an old television, the extra time a signal bounced off a building takes; light covers 300 metres, three tenths of a kilometre, each microsecond, and the bounce’s extra path is the delay times that speed: find the extra path in kilometres',
  gG_r21nav3,(p,x)=>V_r21nav3(gG_r21nav3(p,x),'kilometres',gW_r21nav3(p,x)));
/* surface-bounce: seconds of delay to kilometres of depth, v Δt ÷ (2 cos i) */
const dG_r21nav3=(p,x)=>qd(qm(x,Q(p.v)),qm(Q(2),p.c)), dW_r21nav3=(p,x)=>[[qm(x,Q(p.v,2)),'the cosine is left out'],[qm(qm(x,Q(p.v,2)),p.c),'the path is multiplied by the cosine, not divided'],[qd(qm(x,Q(p.v)),p.c),'the 2 for the path up and back down is left out'],[qm(x,Q(p.v)),'the extra path is taken as the depth']];
T('21·nav3.depth','21·nav3','seconds','kilometres','the surface-bounce technique',
  q=>P_r21nav3([6,5,8].flatMap(v=>C_r21nav3.slice(0,3).map(c=>Object.assign({v},c))),dG_r21nav3,dW_r21nav3,'kilometres',q,1,40),
  p=>'that is the delay between a deep quake’s direct wave and its bounce off the ground just above it, the rock near the quake carrying the wave at '+p.v+' km/s and the rays leaving at an angle from straight down whose cosine is '+p.cs+'; the delay times the speed is twice the depth times that cosine: find the depth in kilometres',
  dG_r21nav3,(p,x)=>V_r21nav3(dG_r21nav3(p,x),'kilometres',dW_r21nav3(p,x)));
/* slant-frequency: megahertz returned straight up to megahertz returned at a slant, fc sec θ */
const fqG_r21nav3=(p,x)=>qd(x,p.c), fqW_r21nav3=(p,x)=>[[qm(x,p.c),'the frequency is multiplied by the cosine'],[x,'the same frequency is taken for every slant'],[p.s?qd(x,p.s):null,'the sine is used in place of the cosine'],[qa(x,qd(Q(1),p.c)),'the secant is added, not multiplied']];
T('21·nav3.slant','21·nav3','megahertz','megahertz','the slant-frequency technique',
  q=>P_r21nav3(C_r21nav3.slice(0,3),fqG_r21nav3,fqW_r21nav3,'megahertz',q,1,30),
  p=>'that is the highest frequency a high layer of the air sends back to a sounder pointing straight up; a wave meeting the layer at an angle from upright whose cosine is '+p.cs+' comes back up to that frequency times the secant of the angle: find the highest frequency that serves, in megahertz',
  fqG_r21nav3,(p,x)=>V_r21nav3(fqG_r21nav3(p,x),'megahertz',fqW_r21nav3(p,x)));
/* slant-frequency: kilometres of layer height to kilometres of one hop, 2h tan θ */
const hG_r21nav3=(p,x)=>qm(x,qm(Q(2),p.t)), hW_r21nav3=(p,x)=>[[qm(x,p.t),'the hop is not doubled: only the way up is counted'],[qd(qm(x,Q(2)),p.t),'the height is divided by the tangent'],[qm(x,qm(Q(2),p.s)),'the sine is used in place of the tangent'],[qm(x,Q(2)),'the slant is left out']];
T('21·nav3.hop','21·nav3','kilometres','kilometres','the slant-frequency technique',
  q=>P_r21nav3([{t:Q(3,4),s:Q(3,5),ts:'3/4'},{t:Q(4,3),s:Q(4,5),ts:'4/3'},{t:Q(5,12),s:Q(5,13),ts:'5/12'},{t:Q(12,5),s:Q(12,13),ts:'12/5'}],hG_r21nav3,hW_r21nav3,'kilometres',q,60,500),
  p=>'that is the height of a layer high in the air that bends radio waves back down; a wave meeting it at an angle from upright whose tangent is '+p.ts+' covers, on flat ground, one hop of twice the height times that tangent: find the hop in kilometres',
  hG_r21nav3,(p,x)=>V_r21nav3(hG_r21nav3(p,x),'kilometres',hW_r21nav3(p,x)));
//@src
S('21·nav3.s_echo','21·nav3','microseconds','an echo on a radar',()=>{ const n=pk([20,40,60,80,100,200]), w=pk(WHO); return {v:Q(n),story:w+' times a radar echo at '+AT()+': it comes back '+n+' microseconds after the pulse left.'}; });
S('21·nav3.s_layer','21·nav3','megahertz','a sounder pointing straight up',()=>{ const n=pk([4,5,6,7,8,9]), w=pk(WHO); return {v:Q(n),story:w+' reads a sounder pointing straight up at '+AT()+': the highest frequency the high layer sends back is '+n+' megahertz.'}; });
S('21·nav3.s_quake','21·nav3','seconds','two arrivals of one quake',()=>{ const n=pk([4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' reads a far station’s record of a deep quake at '+AT()+': the bounced wave comes '+n+' seconds after the direct one.'}; });
