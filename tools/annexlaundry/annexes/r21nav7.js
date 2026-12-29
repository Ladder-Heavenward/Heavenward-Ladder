/* 21·nav7 How Far Does a Thrown Thing Fly? (navigation, rung 21). Techniques: long-arm, engine, release-point, thinning-line.
   Numbers only from the page: v = rω (dart end 0.7 m from the shoulder by hand, 1.2 m with a stick), range with no air growing as the
   square of the speed; at 45° with no air R = v²/g = 2E/(mg), g = 9.8 (2000 kg falling 3 m gives 58 800 J, 30% of it 17 640 J,
   a 4.5 kg pumpkin 800 m); a load let go keeps the plane's forward speed for the time of its fall, h = ½ × 9.8 × t²; a parachute load
   sinking a steady 7 m/s drifts the wind times the whole fall (300 m, 5 m/s); a fixed energy in a shrinking mass, v = √(2E/m), the
   speed doubling as the mass quarters; the loop travelling at half the upper part's speed. Radii, heights (4.9, 19.6, 44.1 m: falls of
   1, 2, 3 s), drop heights and masses are made-up cases chosen so the roots come out exact. All techniques linked. */
//@nl
const W3_r21nav7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21nav7=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* long-arm: with no air the range goes as the square of the speed */
nl('21·nav7.square',{cite:'the long-arm technique',mk:()=>({}),
  say:(p,x,nm)=>'a thrown thing leaves '+nm+' times as fast as before, at the same angle and with no air; give how many times as far it flies',
  f:x=>{ if(!(x.p>0)||!(x.q>=1)||x.p===x.q) return null; const r=qm(x,x); return ok_r21nav7(r)?r:null; },
  w:x=>W3_r21nav7(qm(x,x),[['twice the speed is taken as twice the range',x],['the speed ratio is doubled, not squared',qm(x,Q(2))],['the speed ratio is cubed',qm(x,qm(x,x))]]),
  ln:(x,p,r)=>'range goes as v²: '+qs(x)+'² = '+r});
/* thinning-line: the loop rolls at half the speed of the moving upper part */
nl('21·nav7.loop',{cite:'the thinning-line technique',mk:()=>({}),
  say:(p,x,nm)=>'the upper part of a fly line moves forward at '+nm+' metres a second while the lower part lies still; give the speed of the loop rolling between them, in metres a second',
  f:x=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(x,Q(2)); return ok_r21nav7(r)?r:null; },
  w:x=>W3_r21nav7(qd(x,Q(2)),[['the loop is taken to move at the line’s speed',x],['the loop is taken to move twice as fast',qm(x,Q(2))],['the speed is halved twice',qd(x,Q(4))]]),
  ln:(x,p,r)=>'loop speed = '+qs(x)+' ÷ 2 = '+r});
sd('21·nav7.counts','21·nav7','speed ratios and line speeds',()=>pick([pick([2,3,4,Q(3,2),Q(4,3),Q(5,4),Q(12,7)]),pick([6,8,10,12,16,20])]));
//@st
const OK_r21nav7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav7=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav7(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav7=a=>a.p/a.q, G_r21nav7=Q(49,5), J_r21nav7=v=>!!v&&v.q===1&&v.p>0&&v.p<=99999;
/* long-arm: radians a second of turning to metres a second at the release radius, v = rω */
T('21·nav7.tip','21·nav7','radians a second','metres a second','the long-arm technique',
  q=>{ const c=pk([[Q(7,10),'0.7'],[Q(6,5),'1.2'],[Q(1),'1'],[Q(3,2),'1.5'],[Q(1,2),'0.5'],[Q(4,5),'0.8']].filter(([r])=>F_r21nav7(q.v)<=60&&OK_r21nav7(qm(q.v,r),'metres a second'))); return c?{r:c[0],rs:c[1]}:null; },
  p=>'that is the turning rate of an arm swinging about the shoulder, the thrown thing leaving it '+p.rs+' m from the shoulder; a point at radius r on a turning body moves at r times the turning rate: find the release speed in metres a second',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r21nav7(qm(x,p.r),'metres a second',[[qd(x,p.r),'the turning rate is divided by the radius'],[x,'the radius is left out'],[qm(x,qm(p.r,p.r)),'the radius is squared']]));
/* long-arm: metres of range from one radius to metres from a longer one, × (r₂ ÷ r₁)² */
T('21·nav7.longer','21·nav7','metres','metres','the long-arm technique',
  q=>{ const c=pk([[Q(1,2),Q(1),'0.5','1'],[Q(3,5),Q(6,5),'0.6','1.2'],[Q(4,5),Q(6,5),'0.8','1.2'],[Q(3,5),Q(9,10),'0.6','0.9'],[Q(1),Q(3,2),'1','1.5'],[Q(4,5),Q(1),'0.8','1']].filter(([a,b])=>F_r21nav7(q.v)<=100&&OK_r21nav7(qm(q.v,qm(qd(b,a),qd(b,a))),'metres'))); return c?{k:qd(c[1],c[0]),a:c[2],b:c[3]}:null; },
  p=>'that is how far a dart flies thrown from '+p.a+' m about the shoulder; hooked to a stick it leaves '+p.b+' m out, the arm turning at the same rate, and with no air the range goes as the square of the speed: find the new range in metres',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r21nav7(qm(x,qm(p.k,p.k)),'metres',[[qm(x,p.k),'the range is taken to grow as the speed'],[qd(x,qm(p.k,p.k)),'the ratio of the radii is turned over'],[qm(x,qm(p.k,qm(p.k,p.k))),'the ratio is cubed']]));
/* engine: joules given to the thrown thing to metres of range, 2E ÷ (mg) */
T('21·nav7.energy','21·nav7','joules','metres','the engine technique',
  q=>{ const m=pk([[Q(10),'10'],[Q(20),'20'],[Q(25),'25'],[Q(40),'40'],[Q(441,10),'44.1'],[Q(49),'49'],[Q(50),'50'],[Q(98),'98'],[Q(100),'100']].filter(([m])=>{ const r=qd(qm(Q(2),q.v),m); return F_r21nav7(r)>=5&&F_r21nav7(r)<=9999&&OK_r21nav7(r,'metres'); })); return m?{m:m[0],ms:m[1]}:null; },
  p=>'that is the energy a throwing machine gives a thrown thing weighing '+p.ms+' newtons; with no air and at the best angle, 45°, the range is the square of the speed over g, which is twice the energy over the weight: find the range in metres',
  (p,x)=>qd(qm(Q(2),x),p.m),
  (p,x)=>V_r21nav7(qd(qm(Q(2),x),p.m),'metres',[[qd(x,p.m),'the 2 is forgotten'],[qd(x,qm(Q(2),p.m)),'the 2 is put below'],[qd(qm(Q(2),x),qm(p.m,G_r21nav7)),'the weight in newtons is taken as a mass and multiplied by g']]));
/* engine: kilograms of falling counterweight to joules reaching the thrown thing, M × g × drop × share */
T('21·nav7.counter','21·nav7','kilograms','joules','the engine technique',
  q=>{ const c=pk([2,3,4,5].flatMap(h=>[[Q(3,10),'three tenths'],[Q(1,4),'a quarter'],[Q(1,5),'a fifth']].map(([s,ss])=>[h,s,ss]))
      .filter(([h,s])=>F_r21nav7(q.v)>=50&&J_r21nav7(qm(qm(qm(q.v,G_r21nav7),Q(h)),s)))); return c?{h:c[0],s:c[1],ss:c[2]}:null; },
  p=>'that is the counterweight of a throwing arm, which falls '+p.h+' m and gives up its weight times the fall in energy, taking g as 9.8 m/s²; '+p.ss+' of it reaches the thrown thing and the rest stays in the arm: find the energy that reaches it, in joules',
  (p,x)=>qm(qm(qm(x,G_r21nav7),Q(p.h)),p.s),
  (p,x)=>{ const r=qm(qm(qm(x,G_r21nav7),Q(p.h)),p.s); return [[qm(qm(x,G_r21nav7),Q(p.h)),'all the counterweight’s energy is taken to reach the throw'],[qm(qm(x,Q(p.h)),p.s),'g is left out'],[qm(qm(x,G_r21nav7),p.s),'the fall is left out']].filter(([v])=>J_r21nav7(v)&&!qe(v,r)); });
/* release-point: metres a second of ground speed to metres of forward carry, speed × the time of free fall */
T('21·nav7.carry','21·nav7','metres a second','metres','the release-point technique',
  q=>{ const c=pk([['4.9',1],['19.6',2],['44.1',3],['78.4',4],['122.5',5]].filter(([h,t])=>F_r21nav7(q.v)>=5&&F_r21nav7(q.v)<=80&&OK_r21nav7(qm(q.v,Q(t)),'metres'))); return c?{h:c[0],t:c[1]}:null; },
  p=>'that is the ground speed of a plane flying level '+p.h+' m above the ground as it lets go a load with no parachute; the load keeps that forward speed while it falls, and it falls ½ × 9.8 × t² in t seconds: find how far before the spot it must be let go, in metres',
  (p,x)=>qm(x,Q(p.t)),
  (p,x)=>V_r21nav7(qm(x,Q(p.t)),'metres',[[qm(x,Q(p.t*p.t)),'the square root is forgotten, so the time squared is used'],[qm(x,Q(p.t,2)),'the half of the falling rule is carried into the time'],[qm(x,Q(2*p.t)),'the time is doubled'],[qm(x,Q(p.t+1)),'a second is added for the load to leave the plane']]));
/* release-point: metres a second of wind to metres of drift under a parachute, wind × height ÷ 7 */
T('21·nav7.drift','21·nav7','metres a second','metres','the release-point technique',
  q=>{ const H=pk([70,140,210,280,350,420].filter(H=>F_r21nav7(q.v)<=25&&OK_r21nav7(qd(qm(q.v,Q(H)),Q(7)),'metres'))); return H?{H}:null; },
  p=>'that is the wind’s speed across a drop zone; a load under a parachute let go from '+p.H+' m sinks at a steady 7 m/s, and the wind carries it all the way down: find its drift in metres',
  (p,x)=>qd(qm(x,Q(p.H)),Q(7)),
  (p,x)=>V_r21nav7(qd(qm(x,Q(p.H)),Q(7)),'metres',[[qm(x,Q(p.H)),'the height is used for the time'],[qm(x,Q(7)),'the sinking speed is used for the time'],[qd(qm(x,Q(p.H)),Q(14)),'the wind is taken to act through half the fall']]));
/* thinning-line: metres a second leaving the rod to metres a second at the tip, × √(m₁ ÷ m₂) */
T('21·nav7.thin','21·nav7','metres a second','metres a second','the thinning-line technique',
  q=>{ const c=pk([['a quarter',Q(2)],['a ninth',Q(3)],['four ninths',Q(3,2)],['nine sixteenths',Q(4,3)],['sixteen twenty-fifths',Q(5,4)]].filter(([s,k])=>F_r21nav7(q.v)<=40&&OK_r21nav7(qm(q.v,k),'metres a second'))); return c?{ms:c[0],k:c[1]}:null; },
  p=>'that is the speed of a loop of fly line as it leaves the rod; by the tip the moving mass has shrunk to '+p.ms+' of what it was, and with its energy kept the speed goes as the square root of the energy over the mass: find the loop’s speed there, in metres a second',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21nav7(qm(x,p.k),'metres a second',[[qm(x,qm(p.k,p.k)),'the square root is forgotten'],[qd(x,p.k),'the speed is taken to fall as the mass shrinks'],[x,'the speed is taken to stay the same']]));
//@src
S('21·nav7.s_arm','21·nav7','radians a second','an arm’s turning rate',()=>{ const n=pk([10,12,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' films a throw at a sports club in '+AT()+': the arm turns at '+n+' radians a second.'}; });
S('21·nav7.s_weight','21·nav7','kilograms','a counterweight',()=>{ const n=pk([500,1000,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' weighs the counterweight of a throwing machine at a field near '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
