/* 21·space How Much Room Is There in Orbit? (spaceflight, rung 21). Techniques: slot, beam-size, drop-off, parking, beam-count.
   Numbers only from the page: the ring holds a full turn over the slot spacing (2 degrees: 180 slots; half the spacing, dishes twice as
   wide); transmitter width × receiver width ≥ wavelength × distance, 35,790 km down (taken as about 36,000 km in the station); a tug worked back from its empty mass, each leg
   multiplying the mass by its mass ratio and each satellite added back where it is released (300 and 50 kg on a 200 kg tug); a satellite
   parked lower gains about one and a half times the drop's share of the radius of a turn each lap (50 km below 6871 km, 90 ÷ 3.9 laps);
   a still beam's width at a range is the range times its width in radians, and crossings ÷ (window area × time) is the crossing rate.
   The page's own mass ratio e^0.1 and 0.5° beam are not exact, so the ratios (6/5, 5/4, ..., a doubling where a leg costs the exhaust
   speed times ln 2), radii (6750 km) and beam widths (a hundredth of a radian) are cases; wavelengths of 5 to 25 cm are cases.
   No link: the slot technique's gap round the ring and least dish run through π. */
//@nl
const W_r21space=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r21space=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12?v:null;
/* slot: the ring holds a full turn over the spacing */
nl('21·space.slots',{cite:'the slot technique',mk:()=>({}),
  say:(p,x,nm)=>'satellites on one band of the ring are spaced '+nm+' degrees apart, seen from the earth’s centre; give how many slots the band holds',
  f:x=>{ if(!qpos(x)) return null; const s=qd(Q(360),x); return s.q===1&&s.p>=2?R_r21space(s):null; },
  w:x=>W_r21space(qd(Q(360),x),[['half a turn is taken for the ring',qd(Q(180),x)],['the turn is multiplied by the spacing',qm(Q(360),x)],['a slot is left out for the gap at the end, though a ring has no end',qa(qd(Q(360),x),Q(-1))],['a full turn is taken as 100 degrees',qd(Q(100),x)]]),
  ln:(x,p,r)=>'360 ÷ '+qs(x)+' = '+r});
/* slot: the least dish goes as one over the spacing */
nl('21·space.dish',{cite:'the slot technique',mk:()=>({}),
  say:(p,x,nm)=>'the slot spacing on the ring is made '+nm+' times as wide; give the factor by which the width of the smallest ground dish that can tell neighbours apart changes',
  f:x=>qpos(x)&&!qe(x,Q(1))&&x.p<=12&&x.q<=12?R_r21space(qd(Q(1),x)):null,
  w:x=>W_r21space(qd(Q(1),x),[['the dish is taken to grow with the spacing',x],['the dish is taken to go as one over the square of the spacing',qd(Q(1),qm(x,x))],['the dish is taken not to change',Q(1)],['the dish is halved whatever the spacing',Q(1,2)]]),
  ln:(x,p,r)=>'dish ∝ 1/spacing: 1 ÷ '+qs(x)+' = '+r});
/* drop-off: legs each costing the exhaust speed times ln 2 multiply the mass by 2 each */
nl('21·space.legs',{cite:'the drop-off technique',mk:()=>({}),
  say:(p,x,nm)=>'a tug’s trip is split into legs, their count '+nm+', with nothing dropped off, each leg needing a change of speed of its exhaust speed times ln 2; give the mass ratio, full over empty, for the whole trip',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r21space(Q(Math.pow(2,n)),[['the legs’ ratios are added, not multiplied',2*n],['the count of legs is squared',n*n],['one leg is left out',n>1?Math.pow(2,n-1):null],['each leg is taken to multiply the mass by e',null],['one leg too many is counted',Math.pow(2,n+1)]]); },
  ln:(x,p,r)=>'e^(n ln 2) = 2^'+qs(x)+' = '+r});
/* parking: laps to open a gap, the gap over the gain each lap */
nl('21·space.laps',{cite:'the parking technique',mk:()=>({g:pick([90,120,180,60])}),
  say:(p,x,nm)=>'a satellite parked lower gains '+nm+' degrees on its partners each lap; give how many laps it must stay parked to open a gap of '+p.g+' degrees',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.g))?R_r21space(qd(Q(p.g),x)):null,
  w:(x,p)=>W_r21space(qd(Q(p.g),x),[['the gain is divided by the gap',qd(x,Q(p.g))],['the gap is measured the other way round the orbit',qd(Q(360-p.g),x)],['a full turn is divided by the gain',qd(Q(360),x)],['the gain and the gap are multiplied',qm(x,Q(p.g))]]),
  ln:(x,p,r)=>p.g+' ÷ '+qs(x)+' = '+r});
/* beam-count: crossings in a day over the window's area and the hours */
nl('21·space.rate',{cite:'the beam-count technique',mk:()=>({A:pick([500,600,720,750,800,1000])}),
  say:(p,x,nm)=>'the crossing window of a still radar beam in one band of heights is '+p.A+' square kilometres, and the count of debris pieces crossing it in a day is '+nm+'; give the crossings per thousand square kilometres per hour',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?R_r21space(Q(1000*n,24*p.A)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r21space(Q(1000*n,24*p.A),[['the hours are left out: crossings a day',Q(1000*n,p.A)],['the area is left out',Q(n,24)],['the day is taken as 12 hours',Q(1000*n,12*p.A)],['the hours are multiplied, not divided',Q(24000*n,p.A)]]); },
  ln:(x,p,r)=>'1000 × '+qs(x)+' ÷ ('+p.A+' × 24) = '+r});
sd('21·space.counts','21·space','spacings, legs, gains and crossings',()=>pick([pick([1,2,3,4,5,6,Q(1,2),Q(3,2)]),pick([2,3,4,5]),pick([12,15,18,20,30,36,45]),pick([18,36,72,90])]));
//@st
const F_r21space=a=>a.p/a.q, sub_r21space=(a,b)=>qa(a,qn(b));
/* the walk writes an amount from rung 8 up as 1.0 to 999.9 with a front part (kilo, mega ...): keep amounts that can be so written */
const OK_r21space=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>60000) return false; for(const E of [-9,-6,-3,0,3,6,9]){ let n=v.p*10, d=v.q; if(E<0) n*=Math.pow(10,-E); else d*=Math.pow(10,E); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r21space=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21space(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* beam-size: metres of transmitter width to metres of least receiver width, λd/Dt */
const LA_r21space=[[Q(1,10),'10 cm'],[Q(1,20),'5 cm'],[Q(1,5),'20 cm'],[Q(1,4),'25 cm'],[Q(1,8),'12.5 cm'],[Q(3,25),'12 cm']];
T('21·space.receiver','21·space','metres','metres','the beam-size technique',
  (q,c)=>{ const D=F_r21space(q.v); if(D<1||D>20000) return null; const l=pk(LA_r21space.filter(a=>{ const v=qd(qm(a[0],Q(36000000)),q.v); return OK_r21space(v)&&F_r21space(v)<=50000; })); return l?{l:l[0],ls:l[1]}:null; },
  p=>'that is the width of a transmitter on the ring sending power down as radio waves '+p.ls+' long to the ground about 36,000 km below; the beam spreads by about the wavelength over the width, so the receiver must be at least the wavelength times the distance over the transmitter’s width: find the least receiver width in metres',
  (p,x)=>qd(qm(p.l,Q(36000000)),x),
  (p,x)=>V_r21space(qd(qm(p.l,Q(36000000)),x),[[qd(qm(p.l,Q(36000)),x),'the distance is left in kilometres'],[x,'the receiver is taken to be as wide as the transmitter'],[qd(qm(p.l,Q(18000000)),x),'half the distance is used'],[qd(qm(p.l,Q(72000000)),x),'the beam is taken to spread by twice the wavelength over the width']]));
/* drop-off: kilograms of empty tug to kilograms of propellant, heavy satellite released first */
const DR_r21space=[[300,50,Q(6,5)],[200,100,Q(5,4)],[400,100,Q(6,5)],[300,50,Q(5,4)],[100,50,Q(3,2)],[200,50,Q(2)],[300,100,Q(11,10)]];
const PR_r21space=(E,a,b,k)=>sub_r21space(qm(qa(qm(qa(E,Q(b)),k),Q(a)),k),qa(E,Q(a+b)));
T('21·space.drop','21·space','kilograms','kilograms','the drop-off technique',
  (q,c)=>{ const E=F_r21space(q.v); if(E<50||E>2000) return null; const k=pk(DR_r21space.filter(([a,b,k])=>OK_r21space(PR_r21space(q.v,a,b,k)))); return k?{a:k[0],b:k[1],k:k[2]}:null; },
  p=>'that is the empty mass of a tug that carries a '+p.a+' kg satellite and a '+p.b+' kg satellite to two drop-off points, the heavier released first; on each leg the mass before is '+qs(p.k)+' times the mass after, and the trip is worked back from the empty tug, each satellite added back where it is released: find the propellant needed, in kilograms',
  (p,x)=>PR_r21space(x,p.a,p.b,p.k),
  (p,x)=>V_r21space(PR_r21space(x,p.a,p.b,p.k),[[PR_r21space(x,p.b,p.a,p.k),'the lighter satellite is released first'],[qm(qa(qm(qa(x,Q(p.b)),p.k),Q(p.a)),p.k),'the starting mass is given, not the propellant'],[sub_r21space(qm(x,qm(p.k,p.k)),x),'the satellites are left out of the sum'],[sub_r21space(qm(qa(x,Q(p.a+p.b)),qm(p.k,p.k)),qa(x,Q(p.a+p.b))),'the full load is carried over both legs, worked forward']]));
/* parking: kilometres parked below to degrees gained each lap, 3/2 × drop ÷ r of a turn */
T('21·space.gain','21·space','kilometres','degrees of angle','the parking technique',
  q=>{ const h=F_r21space(q.v); if(h>500) return null; const r=pk([6750,7200,6480,7500,6000,7020,6912].filter(r=>{ const v=qm(q.v,Q(540,r)); return OK_r21space(v)&&F_r21space(v)<=90; })); return r?{r}:null; },
  p=>'that is how far below its partners one satellite is parked, round an orbit of radius '+p.r.toLocaleString('en-US')+' km; the lap time goes as the radius to the three halves, so each lap it gains about one and a half times the drop’s share of the radius, as a share of a full turn: find the gain each lap in degrees',
  (p,x)=>qm(x,Q(540,p.r)),
  (p,x)=>V_r21space(qm(x,Q(540,p.r)),[[qm(x,Q(360,p.r)),'the one and a half is left out'],[qm(x,Q(240,p.r)),'two thirds is used in place of three halves'],[qm(x,Q(1080,p.r)),'the power three is taken in place of three halves'],[qm(x,Q(180,p.r)),'half a turn is used for a full turn']]));
/* beam-count: kilometres of height to kilometres of beam width there, the range times the beam's width in radians */
const BW_r21space=[[Q(1,100),'a hundredth'],[Q(1,200),'a two-hundredth'],[Q(1,50),'a fiftieth']];
T('21·space.width','21·space','kilometres','kilometres','the beam-count technique',
  q=>{ const h=F_r21space(q.v); if(h<100||h>3000) return null; const b=pk(BW_r21space.filter(a=>OK_r21space(qm(q.v,a[0])))); return b?{b:b[0],bs:b[1]}:null; },
  p=>'that is the height of a band of debris above a radar whose beam points straight up and is '+p.bs+' of a radian wide; the beam’s width at a range is the range times its width in radians: find the beam’s width at that height, in kilometres',
  (p,x)=>qm(x,p.b),
  (p,x)=>V_r21space(qm(x,p.b),[[qd(x,qd(Q(1),p.b)),'the range is divided by the angle written as one over a number, the wrong way round'],[qm(x,qd(p.b,Q(2))),'the beam is taken as half its width'],[qm(x,qm(p.b,Q(2))),'the width is doubled for both sides'],[qm(x,qm(p.b,Q(1000))),'the range is turned into metres but the answer kept in kilometres']]));
//@src
S('21·space.s_tug','21·space','kilograms','an empty tug',()=>{ const n=pk([100,150,200,250,300,400]), w=pk(WHO); return {v:Q(n),story:w+' weighs an empty space tug before fuelling at '+AT()+': '+n+' kg.'}; });
S('21·space.s_dish','21·space','metres','a power transmitter',()=>{ const n=pk([500,1000,1500,2000,2500]), w=pk(WHO); return {v:Q(n),story:w+' sketches a power station for the ring at '+AT()+': its transmitter is '+n.toLocaleString('en-US')+' m wide.'}; });
S('21·space.s_band','21·space','kilometres','a band of debris',()=>{ const n=pk([600,700,800,850,900,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' picks a band of heights to count debris in at '+AT()+': '+n.toLocaleString('en-US')+' km up.'}; });
