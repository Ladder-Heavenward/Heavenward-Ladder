/* 21·phys3 Why Does Bent Light Gather at One Angle? (light and optics, rung 21). Techniques: shallow-look, least-turn, two-glass,
   steering, halo, bow, glitter, shadow-climb, sunset-count, air-lift. Numbers only from the page: seen depth = true depth over the bend
   number (water 1.33, here 4/3; glass 1.50); thin-wedge least turn n ≈ (A + D)/A; spreads cancel at 0.008 A_c = 0.017 A_f (flint 4°,
   crown 8.5°); two equal wedges turn a beam 2δ cos(gap/2) (δ = 2°, cos 3/4 for 3°); a drop's least turn at cos² i = (n² − 1)/3 for one
   bounce and (n² − 1)/8 for two; a facet tilted β turns the ray 2β, so the tilt is half the patch's half-width; the shadow climbs 15° an
   hour, a quarter of a degree a minute; a full turn is 360°; 1440 minutes in a day give the sunrises of an orbit; the air lifts a star
   about 1′ times the cotangent of its height.
   No link: the least-turn reading sin((A + D)/2)/sin(A/2) and the ice halo 2 arcsin(n sin(A/2)) − A are exact at no angle the page
   uses; the overhead arc arcsin √(n² − cos² e) likewise; whether an edge makes the sun set twice is a word answer. */
//@nl
const W3_r21phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21phys3=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999, ps_r21phys3=x=>!!x&&x.p>0&&x.q>=1;
/* least-turn: for a thin wedge the bend number is (A + D)/A */
nl('21·phys3.thin',{cite:'the least-turn technique',mk:()=>pick([{A:2},{A:4},{A:5},{A:6},{A:10}]),
  say:(p,x,nm)=>'a thin wedge with faces '+p.A+'° apart turns light by '+nm+' degrees at least; give its bend number, with every small sine taken as its arc',
  f:(x,p)=>{ if(!ps_r21phys3(x)||x.p>2*p.A*x.q) return null; const r=qd(qa(Q(p.A),x),Q(p.A)); return ok_r21phys3(r)?r:null; },
  w:(x,p)=>W3_r21phys3(qd(qa(Q(p.A),x),Q(p.A)),[['the least turn over the wedge angle is taken, without the A',qd(x,Q(p.A))],['the halves are taken on top only',qd(qa(Q(p.A),x),Q(2*p.A))],['the wedge angle is taken over the turn',qd(Q(p.A),x)]]),
  ln:(x,p,r)=>'n ≈ (A + D)/A = ('+p.A+' + '+qs(x)+')/'+p.A+' = '+r});
/* bow: the slant of the rays that gather at a drop's least turn, cos² i = (n² − 1)/3 (one bounce) or /8 (two) */
nl('21·phys3.bow',{cite:'the bow technique',mk:()=>pick([{k:3,b:'once'},{k:8,b:'twice'}]),
  say:(p,x,nm)=>'light bounces '+p.b+' inside round drops of bend number '+nm+'; give cos² i for the slant of the rays that gather at the least turn',
  f:(x,p)=>{ if(!ps_r21phys3(x)||!qlt(Q(1),x)||!qlt(x,Q(3))) return null; const r=qd(qsub(qm(x,x),Q(1)),Q(p.k)); return ok_r21phys3(r)&&qlt(r,Q(1))?r:null; },
  w:(x,p)=>W3_r21phys3(qd(qsub(qm(x,x),Q(1)),Q(p.k)),[['the other bounce’s divisor is used',qd(qsub(qm(x,x),Q(1)),Q(p.k===3?8:3))],['n is not squared',qd(qsub(x,Q(1)),Q(p.k))],['the 1 is added, not taken off',qd(qa(qm(x,x),Q(1)),Q(p.k))]]),
  ln:(x,p,r)=>'cos² i = (n² − 1)/'+p.k+' = ('+qs(x)+'² − 1)/'+p.k+' = '+r});
/* shadow-climb: the climb in degrees an hour to the hours of a whole turn */
nl('21·phys3.turn',{cite:'the shadow-climb technique',mk:()=>({}),
  say:(p,x,nm)=>'the Earth’s shadow opposite the sunset is timed climbing '+nm+' degrees an hour, at the equator at an equinox; give the hours the turning takes for a full turn',
  f:x=>{ if(!ps_r21phys3(x)||qlt(x,Q(3))||qlt(Q(90),x)) return null; const r=qd(Q(360),x); return ok_r21phys3(r)?r:null; },
  w:x=>W3_r21phys3(qd(Q(360),x),[['half a turn, 180°, is taken for the whole',qd(Q(180),x)],['the rate is multiplied by 24',qm(x,Q(24))],['a turn is taken as 60 degrees, as a clock’s minutes',qd(Q(60),x)]]),
  ln:(x,p,r)=>'360 ÷ '+qs(x)+' = '+r});
/* sunset-count: laps of an orbit in a day, 1440 minutes over the lap */
nl('21·phys3.laps',{cite:'the sunset-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a craft goes round the Earth once every '+nm+' minutes, crossing the Earth’s edge into sunlight once a lap; give the sunrises it sees in a day of 1440 minutes',
  f:x=>{ const n=wh(x); if(!(n>0)||1440%n!==0||n<60) return null; return Q(1440/n); },
  w:x=>{ const n=wh(x); return n>0?W3_r21phys3(Q(1440/n),[['sunrises and sunsets are both counted',Q(2880/n)],['the day is taken as 24 minutes’ worth of hours',n%24===0?Q(n/24):null],['the day is taken as 1000 minutes',1000%n===0?Q(1000/n):null],['one lap is taken off for the day it starts in',Q(1440/n-1)]]):[]; },
  ln:(x,p,r)=>'1440 ÷ '+qs(x)+' = '+r});
/* air-lift: the lift in minutes of arc, about 1′ times the cotangent of the seen height */
nl('21·phys3.lift',{cite:'the air-lift technique',mk:()=>({}),
  say:(p,x,nm)=>'a star is seen at a height above the horizon whose tangent is '+nm+'; the air lifts it by about one minute of arc times the cotangent of its height: give the lift in minutes of arc',
  f:x=>{ if(!ps_r21phys3(x)||qlt(x,Q(1,4))||qlt(Q(12),x)) return null; const r=qi(x); return ok_r21phys3(r)&&!qe(r,x)?r:null; },
  w:x=>W3_r21phys3(qi(x),[['the tangent is used, not the cotangent',x],['the lift is taken as 1′ whatever the height',Q(1)],['the cotangent is doubled',qm(Q(2),qi(x))]]),
  ln:(x,p,r)=>'lift ≈ 1′ × cot = 1 ÷ '+qs(x)+' = '+r});
/* two-glass: a flint wedge's angle to the crown wedge's angle that cancels the colour spreads, 0.008 A_c = 0.017 A_f */
nl('21·phys3.achro',{cite:'the two-glass technique',mk:()=>({}),
  say:(p,x,nm)=>'a thin flint wedge of '+nm+' degrees, blue less red bend number 0.017, is set point to point with a crown wedge, blue less red 0.008; give the crown wedge’s angle in degrees that cancels the colour spreads',
  f:x=>{ if(!ps_r21phys3(x)||qlt(Q(30),x)) return null; const r=qm(x,Q(17,8)); return ok_r21phys3(r)?r:null; },
  w:x=>W3_r21phys3(qm(x,Q(17,8)),[['equal angles are taken to cancel',x],['the two spreads are added, not set against each other',qm(x,Q(25,8))],['the difference of the spreads is put over the crown’s',qm(x,Q(9,8))],['the ratio is turned over',qm(x,Q(8,17))]]),
  ln:(x,p,r)=>'0.008 A_c = 0.017 × '+qs(x)+', so A_c = '+qs(x)+' × 17/8 = '+r});
sd('21·phys3.counts','21·phys3','turns, minutes and bend numbers',()=>pick([pick([1,2,3,4,6]),pick([Q(3,2),Q(5,3),Q(2)]),pick([Q(3,2),Q(2),4,8]),pick([90,96,120,144,160,180]),pick([15,30,45,60]),pick([Q(3,4),Q(4,3),Q(1,2),Q(2)])]));
//@st
const OK_r21phys3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21phys3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r21phys3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21phys3=a=>a.p/a.q, isq_r21phys3=n=>{ if(!Number.isInteger(n)||n<0) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const rt_r21phys3=v=>{ if(!v||!(v.p>=0)) return null; const a=isq_r21phys3(v.p), b=isq_r21phys3(v.q); return a!=null&&b!=null?Q(a,b):null; };
/* every station checks its answer shows cleanly and that three distinct slips survive */
const T_r21phys3=(id,i,o,cite,mk,say,f,w,ex)=>T(id,'21·phys3',i,o,cite,mk.length>1?(q,c)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q,c); return p&&OK_r21phys3(f(p,q.v),o)&&w(p,q.v).length>=3?p:null; }:q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q); return p&&OK_r21phys3(f(p,q.v),o)&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
const qsub_r21phys3=(a,b)=>qa(a,qn(b));
/* shallow-look: a thing's true depth under a flat surface to its seen depth, over the bend number */
T_r21phys3('21·phys3.seen','metres','metres','the shallow-look technique',
  q=>{ const c=pk([[Q(4,3),'water, bend number 4/3'],[Q(3,2),'glass, bend number 3/2']].filter(([n])=>OK_r21phys3(qd(q.v,n),'metres')&&F_r21phys3(q.v)<=20)); return c?{n:c[0],s:c[1]}:null; },
  p=>'that is how deep a coin lies under a flat surface of '+p.s+'; seen from straight above, it appears at its true depth over the bend number: find the seen depth in metres',
  (p,x)=>qd(x,p.n),
  (p,x)=>V_r21phys3(qd(x,p.n),'metres',[[qm(x,p.n),'the depth is multiplied, so it looks deeper'],[x,'the surface is taken not to bend the light'],[qd(x,qsub_r21phys3(p.n,Q(1))),'the bend number less one is used'],[qsub_r21phys3(x,qd(x,p.n)),'the shift is given, not the seen depth']]));
/* steering: one wedge's turn to the turn of two equal wedges set with cos(gap/2) = c, 2δc */
T_r21phys3('21·phys3.steer','degrees of angle','degrees of angle','the steering technique',
  q=>{ const c=pk([[Q(1,2),'120°'],[Q(3,4),'the gap whose half has cosine 3/4'],[Q(4,5),'the gap whose half has cosine 4/5'],[Q(3,5),'the gap whose half has cosine 3/5']].filter(([c])=>OK_r21phys3(qm(q.v,qm(Q(2),c)),'degrees of angle')&&F_r21phys3(q.v)<=30)); return c?{c:c[0],s:c[1]}:null; },
  p=>'that is the turn one thin glass wedge gives a beam toward its thick end; two such wedges in turning rings are set '+(qe(p.c,Q(1,2))?'with their thick ends 120° apart':'with '+p.s+' between their thick ends')+', and they turn the beam by twice one wedge’s turn times the cosine of half their gap: find the beam’s turn in degrees',
  (p,x)=>qm(x,qm(Q(2),p.c)),
  (p,x)=>V_r21phys3(qm(x,qm(Q(2),p.c)),'degrees of angle',[[qm(x,Q(2)),'the gap is left out, the turns simply added'],[qm(x,p.c),'one wedge’s turn is used, not twice it'],[qm(x,qm(Q(2),qsub_r21phys3(Q(1),p.c))),'one less the cosine is used']]));
/* glitter: a glitter patch's half-width to the steepest facet tilt, half of it */
T_r21phys3('21·phys3.glint','degrees of angle','degrees of angle','the glitter technique',
  q=>OK_r21phys3(qd(q.v,Q(2)),'degrees of angle')&&F_r21phys3(q.v)<=40?{}:null,
  ()=>'that is the half-width of a patch of glitter on a rippled sea, seen round the sun’s image; a facet tilted by an angle turns the reflection by twice that angle: find the steepest facet tilt in degrees',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r21phys3(qd(x,Q(2)),'degrees of angle',[[x,'the tilt is taken as the turn of the reflection'],[qm(x,Q(2)),'the angle is doubled, not halved'],[qd(x,Q(4)),'the half-width is halved again as if it were the whole width']]));
/* shadow-climb: minutes of watching to the shadow's climb, a quarter of a degree a minute */
T_r21phys3('21·phys3.climb','minutes','degrees of angle','the shadow-climb technique',
  q=>OK_r21phys3(qd(q.v,Q(4)),'degrees of angle')&&F_r21phys3(q.v)<=120?{}:null,
  ()=>'that is how long the edge of the Earth’s shadow is watched climbing opposite the sunset, at the equator at an equinox; it climbs as fast as the sun sinks, 15° an hour: find the climb in degrees',
  (p,x)=>qd(x,Q(4)),
  (p,x)=>V_r21phys3(qd(x,Q(4)),'degrees of angle',[[qm(x,Q(15)),'the hour’s 15° is used for each minute'],[qm(x,Q(4)),'the minutes are multiplied by 4'],[qd(x,Q(24)),'the 24 hours of a day are used as the rate']]));
//@src
S('21·phys3.s_pool','21·phys3','metres','a still pool',()=>{ const n=pk([1,2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' stands a pole on the floor of a still pool at '+AT()+': the wet mark says the floor is '+n+' m down.'}; });
S('21·phys3.s_dusk','21·phys3','minutes','watching the dusk',()=>{ const n=pk([8,12,16,20,24,40]), w=pk(WHO); return {v:Q(n),story:w+' watches the east after sunset from '+AT()+' for '+n+' minutes.'}; });
