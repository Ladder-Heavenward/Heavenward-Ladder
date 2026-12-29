/* 21·nav8 How Tight Can a Turn Be? (navigation, rung 21). Techniques: turn-radius, turn-load, ball, unfelt-bank, holding, circuit,
   wheel-over, look-ahead, least-turn. Numbers only from the page: ω = v/r; r = v²/(g tan φ), so a fixed bank turns a craft k times as
   fast round a circle k² as wide; a two-minute turn is 3° a second; load n = 1/cos φ, stall speed × √n, the wing's most load (v/vs)²;
   extra lift splits into ΔL cos φ up and ΔL sin φ inward; outbound time 60 (v − 3w)/(v + w) seconds; time past the runway end at the
   ground speed, 1000/(40 + 8); wheel over the run-on plus R tan(θ/2) before the crossing (300 m run-on, R = 300 m); look-ahead radius
   ℓ/(2 sin α). Banks with cosines 4/5, 3/5, 16/25, 9/25, 1/4, 1/9, half-angles with tangents 1/2 and 3/4, and look-ahead angles with
   sines 3/5, 4/5, 5/13 are made-up cases that keep the trig exact.
   No link: the ball technique judges slip or skid by which way the ball sits (its angle needs g = 9.81 and an arctangent, never exact
   here); the least-turn technique compares lengths with π in them. */
//@nl
const W3_r21nav8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21nav8=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* turn-load: on the speed-load chart the wing's most load is (v/vs)² */
nl('21·nav8.most',{cite:'the turn-load technique',mk:()=>({}),
  say:(p,x,nm)=>'an aircraft flies at '+nm+' times its level stall speed; lift goes as the square of the speed, so give the most load its wing can make there',
  f:x=>{ if(!(x.p>0)||!(x.q>=1)||x.p<=x.q) return null; const r=qm(x,x); return ok_r21nav8(r)&&r.p<=12*r.q?r:null; },
  w:x=>W3_r21nav8(qm(x,x),[['the load is taken to grow as the speed',x],['the speed ratio is doubled, not squared',qm(x,Q(2))],['the square root is taken, as for the stall speed',x.q===1&&[4,9,16].includes(x.p)?Q(Math.sqrt(x.p)):null],['the speed ratio is cubed',qm(x,qm(x,x))]]),
  ln:(x,p,r)=>'n = (v/vs)² = '+qs(x)+'² = '+r});
/* turn-radius: a two-minute turn swings the heading 3° a second */
nl('21·nav8.secs',{cite:'the turn-radius technique',mk:()=>({}),
  say:(p,x,nm)=>'a plane turns at the two-minute rate, 3° a second; give how many seconds a turn through '+nm+' degrees takes',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=360?Q(n,3):null; },
  w:x=>W3_r21nav8(Q(x.p,3),[['the degrees are multiplied by three',Q(3*x.p)],['a full circle is taken as one minute',Q(x.p,6)],['the degrees are taken as seconds',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ 3 = '+r});
sd('21·nav8.counts','21·nav8','speed ratios and turns in degrees',()=>pick([pick([Q(3,2),2,Q(5,4),Q(4,3),3,Q(7,4)]),pick([30,45,60,90,120,180,270,360])]));
//@st
const OK_r21nav8=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav8=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav8(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav8=a=>a.p/a.q, sub_r21nav8=(a,b)=>qa(a,qm(b,Q(-1)));
/* turn-radius: metres a second to radians a second of heading swing, v ÷ r */
T('21·nav8.rate','21·nav8','metres a second','radians a second','the turn-radius technique',
  q=>{ const r=pk([10,12,15,20,25,30,40,50,60,80,100,120,150,200,250,300,400,500,600,800,1000,1200,1500].filter(r=>F_r21nav8(q.v)>=2&&F_r21nav8(q.v)<=300&&F_r21nav8(q.v)<=r/2&&OK_r21nav8(qd(q.v,Q(r)),'radians a second'))); return r?{r}:null; },
  p=>'that is the speed of a craft in a level turn round a circle of radius '+p.r+' m; its heading swings at the speed over the radius: find the rate of turn in radians a second',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V_r21nav8(qd(x,Q(p.r)),'radians a second',[[qd(Q(p.r),x),'the radius is put over the speed'],[qd(x,Q(2*p.r)),'the diameter is used for the radius'],[qd(qm(x,x),Q(p.r)),'the pull toward the centre, v²/r, is taken for the rate']]));
/* turn-radius: metres of radius at one speed to metres at k times the speed, same bank: × k² */
T('21·nav8.wider','21·nav8','metres','metres','the turn-radius technique',
  q=>{ const c=pk([[Q(2),'twice'],[Q(3),'three times'],[Q(3,2),'one and a half times'],[Q(1,2),'half'],[Q(4,3),'four thirds of']].filter(([k])=>F_r21nav8(q.v)>=50&&F_r21nav8(q.v)<=3000&&OK_r21nav8(qm(q.v,qm(k,k)),'metres'))); return c?{k:c[0],ks:c[1]}:null; },
  p=>'that is the radius of a level turn at some bank; a craft flying at '+p.ks+' the speed holds the same bank, and the radius is v²/(g tan φ): find its turn radius in metres',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r21nav8(qm(x,qm(p.k,p.k)),'metres',[[qm(x,p.k),'the radius is taken to grow as the speed'],[qd(x,qm(p.k,p.k)),'the faster craft is taken to turn tighter'],[x,'the same bank is taken to give the same circle']]));
/* turn-load: newtons of weight to newtons of lift in a level turn, W ÷ cos φ */
T('21·nav8.lift','21·nav8','newtons','newtons','the turn-load technique',
  q=>{ const c=pk([[Q(1,2),'a 60° bank'],[Q(4,5),'a bank whose cosine is 4/5'],[Q(3,5),'a bank whose cosine is 3/5']].filter(([c])=>F_r21nav8(q.v)>=100&&OK_r21nav8(qd(q.v,c),'newtons'))); return c?{c:c[0],cs:c[1]}:null; },
  p=>'that is the weight of an aircraft held at constant height in a level turn with '+p.cs+'; the up part of the lift, its size times the cosine of the bank, holds the weight: find the lift in newtons',
  (p,x)=>qd(x,p.c),
  (p,x)=>V_r21nav8(qd(x,p.c),'newtons',[[qm(x,p.c),'the load is taken as the cosine, not one over it'],[x,'the lift is taken to equal the weight in a turn too'],[qd(x,qm(p.c,p.c)),'the cosine is divided in twice']]));
/* turn-load: metres a second of level stall speed to the stall speed in the turn, × √(1 ÷ cos φ) */
T('21·nav8.stall','21·nav8','metres a second','metres a second','the turn-load technique',
  q=>{ const c=pk([['1/4',Q(2)],['16/25',Q(5,4)],['9/25',Q(5,3)],['1/9',Q(3)]].filter(([cs,k])=>F_r21nav8(q.v)>=10&&F_r21nav8(q.v)<=80&&OK_r21nav8(qm(q.v,k),'metres a second'))); return c?{cs:c[0],k:c[1]}:null; },
  p=>'that is the speed below which a wing stops lifting in level flight; in a level turn at a bank whose cosine is '+p.cs+' the load is one over that cosine, and the stall speed grows as the square root of the load: find the stall speed in the turn, in metres a second',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21nav8(qm(x,p.k),'metres a second',[[qm(x,qm(p.k,p.k)),'the root is forgotten, so the speed grows as the load'],[qd(x,p.k),'the stall speed is taken to fall in the turn'],[x,'the stall speed is taken to stay the same']]));
/* unfelt-bank: newtons of extra lift to newtons that tighten the turn, ΔL × sin φ */
T('21·nav8.pull','21·nav8','newtons','newtons','the unfelt-bank technique',
  q=>{ const c=pk([[Q(4,5),Q(3,5),'3/5'],[Q(3,5),Q(4,5),'4/5'],[Q(12,13),Q(5,13),'5/13']].filter(([s])=>F_r21nav8(q.v)>=10&&OK_r21nav8(qm(q.v,s),'newtons'))); return c?{s:c[0],c:c[1],cs:c[2]}:null; },
  p=>'that is the extra lift a pilot adds by pulling back in a bank whose cosine is '+p.cs+'; the lift leans with the wings, its cosine part lifting and its sine part pulling the plane round tighter: find the part that tightens the turn, in newtons',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r21nav8(qm(x,p.s),'newtons',[[qm(x,p.c),'the cosine part, which lifts, is given'],[x,'all of the extra lift is taken to tighten the turn'],[qm(x,qd(p.s,p.c)),'the tangent is used for the sine']]));
/* holding: knots of wind against the inbound leg to seconds outbound, 60 (v − 3w) ÷ (v + w) */
T('21·nav8.hold','21·nav8','knots','seconds','the holding technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r21nav8(q.v)>40) return null; const v=pk([80,90,100,110,120,130,140,150,160,170,180,200,210,220,240].filter(v=>{ const n=sub_r21nav8(Q(v),qm(q.v,Q(3))); if(!(n.p>0)) return false; const r=qd(qm(Q(60),n),qa(Q(v),q.v)); return F_r21nav8(r)>=10&&OK_r21nav8(r,'seconds'); })); return v?{v}:null; },
  p=>'that is a wind blowing straight against the inbound leg of a hold flown at '+p.v+' knots; the inbound leg must take one minute, and both half turns, a minute each, drift with the wind, so the outbound time is 60 × (v − 3w)/(v + w) seconds: find it',
  (p,x)=>qd(qm(Q(60),sub_r21nav8(Q(p.v),qm(x,Q(3)))),qa(Q(p.v),x)),
  (p,x)=>V_r21nav8(qd(qm(Q(60),sub_r21nav8(Q(p.v),qm(x,Q(3)))),qa(Q(p.v),x)),'seconds',[[qd(qm(Q(60),sub_r21nav8(Q(p.v),x)),qa(Q(p.v),x)),'the drift in the two half turns is forgotten'],[Q(60),'the outbound leg is flown for a minute, as with no wind'],[qd(qm(Q(60),sub_r21nav8(Q(p.v),qm(x,Q(2)))),qa(Q(p.v),x)),'only one half turn’s drift is counted']]),{par:1});
/* circuit: metres past the runway end to seconds before the base turn, at the ground speed v + w downwind */
T('21·nav8.base','21·nav8','metres','seconds','the circuit technique',
  q=>{ const c=pk([30,40,50,60].flatMap(v=>[4,5,8,10].map(w=>[v,w])).filter(([v,w])=>F_r21nav8(q.v)>=100&&F_r21nav8(q.v)<=5000&&OK_r21nav8(qd(q.v,Q(v+w)),'seconds'))); return c?{v:c[0],w:c[1]}:null; },
  p=>'that is how far past the runway end a plane flies on the downwind leg of the circuit at '+p.v+' m/s through the air, with a wind of '+p.w+' m/s behind it on that leg; each leg is timed at the ground speed: find the time to the base turn, in seconds',
  (p,x)=>qd(x,Q(p.v+p.w)),
  (p,x)=>V_r21nav8(qd(x,Q(p.v+p.w)),'seconds',[[qd(x,Q(p.v)),'the airspeed is used, the wind forgotten'],[qd(x,Q(p.v-p.w)),'the wind is taken as against the plane'],[qd(x,Q(p.w)),'the wind’s speed is used for the ground speed']]));
/* wheel-over: metres of turning radius to metres before the crossing, run-on + R tan(θ/2) */
T('21·nav8.wheel','21·nav8','metres','metres','the wheel-over technique',
  (q,c)=>{ const m=pk([[Q(1),'90°'],[Q(1,2),'an angle whose half has tangent 1/2'],[Q(3,4),'an angle whose half has tangent 3/4']].flatMap(([t,ts])=>[100,150,200,250,300,400].map(r0=>[t,ts,r0]))
      .filter(([t,ts,r0])=>F_r21nav8(q.v)>=100&&F_r21nav8(q.v)<=2000&&OK_r21nav8(qa(Q(r0),qm(q.v,t)),'metres'))); return m?{t:m[0],ts:m[1],r0:m[2]}:null; },
  p=>'that is the radius of a ship’s steady turning arc with the helm hard over, about her trial transfer; she runs on '+p.r0+' m as the rudder bites before the arc begins, and must change course by '+p.ts+'; the arc starts R tan(θ/2) before the crossing of the old and new tracks: find how far before the crossing to put the helm over, in metres',
  (p,x)=>qa(Q(p.r0),qm(x,p.t)),
  (p,x)=>V_r21nav8(qa(Q(p.r0),qm(x,p.t)),'metres',[[qm(x,p.t),'the run-on is forgotten'],[qa(Q(p.r0),x),'the tangent of the half angle is left out'],[qa(Q(p.r0),qd(x,p.t)),'the radius is divided by the tangent'],[qa(Q(p.r0),qm(qm(x,Q(2)),p.t)),'the tactical diameter is used for the radius']]),{par:1});
/* look-ahead: metres of look-ahead distance to metres of steering radius, ℓ ÷ (2 sin α) */
T('21·nav8.look','21·nav8','metres','metres','the look-ahead technique',
  q=>{ const c=pk([[Q(1,2),null,'30°'],[Q(3,5),Q(4,5),'an angle whose sine is 3/5'],[Q(4,5),Q(3,5),'an angle whose sine is 4/5'],[Q(5,13),Q(12,13),'an angle whose sine is 5/13']].filter(([s])=>F_r21nav8(q.v)>=1&&F_r21nav8(q.v)<=50&&OK_r21nav8(qd(q.v,qm(Q(2),s)),'metres'))); return c?{s:c[0],c:c[1],as:c[2]}:null; },
  p=>'that is the look-ahead distance of a cart steering along a painted path, to a point on the path at '+p.as+' off its heading; the arc that touches the heading and reaches that point has the chord as base of a triangle with two equal radii, so half the chord is R sin α: find the radius in metres',
  (p,x)=>qd(x,qm(Q(2),p.s)),
  (p,x)=>V_r21nav8(qd(x,qm(Q(2),p.s)),'metres',[[qd(x,p.s),'the 2 is forgotten, the whole chord set against R sin α'],[qd(qm(x,p.s),Q(2)),'the sine is multiplied in'],[p.c?qd(x,qm(Q(2),p.c)):null,'the cosine is used for the sine'],[qm(x,Q(2)),'the radius is taken as twice the look-ahead']]));
//@src
S('21·nav8.s_speed','21·nav8','metres a second','a plane’s airspeed',()=>{ const n=pk([40,50,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' reads the airspeed of a light plane over '+AT()+': '+n+' m/s.'}; });
S('21·nav8.s_weight','21·nav8','newtons','an aircraft’s weight',()=>{ const n=pk([8000,10000,12000,15000,20000]), w=pk(WHO); return {v:Q(n),story:w+' works out the weight of a small aircraft before a flight at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
