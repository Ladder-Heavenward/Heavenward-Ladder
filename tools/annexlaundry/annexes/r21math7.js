/* 21·math7 What Shapes Do Named Curves and Turning Machines Make? (geometry, rung 21). Techniques: rounding, plot-and-measure,
   sine-spiral, pitch, foot-curve, turning-centre, rolling, wobble, two-turns. Numbers only from the page: the diamond n = 1 has area
   2ab, the rectangle 4ab; the hill y = 8a³/(x² + 4a²), top 2a; r² = cos 2θ, both loops 1 (a² for r² = a² cos 2θ); r = cθ has
   tan(pitch) = 1/θ; the foot curve r = a + c cos θ; the ladder turns about the far corner of its rectangle (L cos t, L sin t); the
   oval's focus rides between α(1 − e) and α(1 + e); m = p/q closes after q turns, |tan(pitch)| ≤ εm/(R − ε); a tooth at twice the
   rate traces an oval of half-axes d + b and |d − b| (60 and 50 mm: flat 10 mm from the axis), k teeth cut 2k flats. Cosines at
   3-4-5 values only; other sizes are made-up cases.
   No link: the even-pitch spiral and the rounded square of other powers (e^{2πk}, strip sums and π give no exact amount); the flat's
   sag (about |d − b|x²/(2(d + b)²), not exact). */
//@nl
const W3_r21math7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKn_r21math7=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* wobble: a rate m = p/q in lowest terms closes after q whole turns */
nl('21·math7.close',{cite:'the wobble technique',mk:()=>({}),
  say:(p,x,nm)=>'a rosette path r = R + ε cos mθ has its wobble rate m equal to '+nm+' times the turn’s rate; give how many whole turns it takes to close',
  f:x=>qpos(x)&&x.q>=2&&x.q<=12&&x.p<=999?Q(x.q):null,
  w:x=>W3_r21math7(Q(x.q),[['the lobes are counted, not the turns',x.p],['it is taken to close after one turn',1],['top and bottom of the rate are added',x.p+x.q],['each turn is counted once for each coordinate',2*x.q]]),
  ln:(x,p,r)=>'m = p/q in lowest terms = '+qs(x)+': it closes after q = '+r+(r==='1'?' turn':' turns')});
/* wobble: |tan(pitch)| ≤ εm/(R − ε) */
nl('21·math7.pitchb',{cite:'the wobble technique',mk:()=>{ const [R,e]=pick([[10,1],[7,1],[13,1],[5,1],[11,2],[14,2],[8,2]]); return {R,e}; },
  say:(p,x,nm)=>'a rosette path r = '+p.R+' + '+p.e+' cos mθ, in millimetres, shows '+nm+' waves round each turn (m); give the largest the tangent of its pitch can be',
  f:(x,p)=>{ const m=wh(x); if(!m||m<1||m>60) return null; const r=Q(p.e*m,p.R-p.e); return OKn_r21math7(r)?r:null; },
  w:(x,p)=>{ const m=wh(x); if(!m) return []; return W3_r21math7(Q(p.e*m,p.R-p.e),[['the bottom is taken at R, not its least, R − ε',Q(p.e*m,p.R)],['the bottom is taken at its largest, R + ε',Q(p.e*m,p.R+p.e)],['the rate m is left off the top',Q(p.e,p.R-p.e)],['ε and m are added on top, not multiplied',Q(p.e+m,p.R-p.e)]]); },
  ln:(x,p,r)=>'|tan(pitch)| ≤ εm ÷ (R − ε) = '+p.e+' · '+qs(x)+' ÷ '+(p.R-p.e)+' = '+r});
/* pitch: r = cθ has tan(pitch) = r′/r = 1/θ */
nl('21·math7.pitch',{cite:'the pitch technique',mk:()=>({c:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a spiral r = '+p.c+'θ is at the turn θ = '+nm+' radians; give the tangent of its pitch there',
  f:x=>qpos(x)?qi(x):null,
  w:(x,p)=>W3_r21math7(qi(x),[['along over across is turned over, r over r′',x],['the slope r′ alone is taken',p.c],['the reach is put in place of the turn',qi(qm(x,Q(p.c)))],['the slope is put over the turn, not over the reach',qd(Q(p.c),x)],['the reach itself is given',qm(x,Q(p.c))]]),
  ln:(x,p,r)=>'tan(pitch) = r′ ÷ r = '+p.c+' ÷ ('+p.c+' · '+qs(x)+') = '+r});
/* plot-and-measure: the hill y = 8a³/(x² + 4a²) */
const HILL_r21math7=(x,a)=>qd(qm(Q(8),qm(a,qm(a,a))),qa(qm(x,x),qm(Q(4),qm(a,a))));
nl('21·math7.hill',{cite:'the plot-and-measure technique',mk:()=>({a:pick([Q(1,2),Q(1),Q(2),Q(3)])}),
  say:(p,x,nm)=>'a hill drawn from a circle of diameter '+qs(qm(Q(2),p.a))+' resting on the floor line has height 8a³/(x² + 4a²), with a = '+qs(p.a)+'; give its height '+nm+' across from the middle',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=HILL_r21math7(x,p.a); return OKn_r21math7(r)?r:null; },
  w:(x,p)=>W3_r21math7(HILL_r21math7(x,p.a),[['the 4a² is dropped from the bottom',qd(qm(Q(8),qm(p.a,qm(p.a,p.a))),qm(x,x))],['the top height 2a is given',qm(Q(2),p.a)],['x and 2a are added before squaring',qd(qm(Q(8),qm(p.a,qm(p.a,p.a))),qm(qa(x,qm(Q(2),p.a)),qa(x,qm(Q(2),p.a))))],['the diameter 2a is put in where a belongs',HILL_r21math7(x,qm(Q(2),p.a))]]),
  ln:(x,p,r)=>'y = 8 · ('+qs(p.a)+')³ ÷ ('+qs(x)+'² + 4 · ('+qs(p.a)+')²) = '+r});
/* sine-spiral: r² = a² cos 2θ, both loops a² */
nl('21·math7.loops',{cite:'the sine-spiral technique',mk:()=>({}),
  say:(p,x,nm)=>'a figure of eight r² = a² cos 2θ reaches '+nm+' at most from its middle (that is a); give the area of both loops',
  f:x=>qpos(x)?qm(x,x):null,
  w:x=>W3_r21math7(qm(x,x),[['one loop only is taken',qm(qm(x,x),Q(1,2))],['the half in the swept area is lost',qm(qm(x,x),Q(2))],['a is not squared',x],['a is doubled before squaring',qm(qm(x,x),Q(4))],['a is doubled, not squared',qm(x,Q(2))]]),
  ln:(x,p,r)=>'both loops: 2 · ½ ∫ a² cos 2θ dθ over −π/4 to π/4 = a² = '+qs(x)+'² = '+r});
/* rounding: the rounded square of power 1, the diamond, has area 2ab */
nl('21·math7.diamond',{cite:'the rounding technique',mk:()=>({b:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a rounded square |x/a| + |y/b| = 1 of power 1 has a = '+nm+' and b = '+p.b+'; give its area',
  f:(x,p)=>qpos(x)?qm(x,Q(2*p.b)):null,
  w:(x,p)=>W3_r21math7(qm(x,Q(2*p.b)),[['the rectangle 2a by 2b is taken, as for a large power',qm(x,Q(4*p.b))],['two right triangles are counted, not four',qm(x,Q(p.b))],['one right triangle only is counted',qm(x,Q(p.b,2))]]),
  ln:(x,p,r)=>'four right triangles: 4 · ½ · '+qs(x)+' · '+p.b+' = '+r});
/* two-turns: k teeth cut 2k flats */
nl('21·math7.flats',{cite:'the two-turns technique',mk:()=>({}),
  say:(p,x,nm)=>'a cutter wheel with '+nm+' teeth spaced evenly round it turns the same way as a round bar at twice its rate; give how many flats it cuts',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=12?Q(2*k):null; },
  w:x=>{ const k=wh(x); return W3_r21math7(Q(2*k),[['each tooth is taken to cut one flat',k],['each flat is counted on both sides of the bar',4*k],['the teeth and their flats are added together',3*k]]); },
  ln:(x,p,r)=>'each tooth’s oval has two long sides: 2 · '+qs(x)+' = '+r});
sd('21·math7.rates','21·math7','rates, turns and teeth',()=>pick([2,3,4,6,12,Q(1,2),Q(3,2),Q(5,3),Q(7,4),Q(12,5),1]));
//@st
const OK_r21math7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21math7=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21math7(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r21math7=(a,b)=>qa(a,qm(b,Q(-1)));
/* turning-centre: the ladder turns about the far corner of its rectangle, so the top's speed is the foot's times a/b */
T('21·math7.ladder','21·math7','metres a second','metres a second','the turning-centre technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>20) return null; const k=pk([[3,4],[4,3],[6,8],[8,6],[5,12],[12,5]].filter(([a,b])=>OK_r21math7(qm(q.v,Q(a,b)),'metres a second'))); return k?{a:k[0],b:k[1]}:null; },
  p=>'that is how fast the foot of a ladder slides away from a wall along the floor, at the moment its foot is '+p.a+' m out and its top '+p.b+' m up the wall; the ladder is turning about the corner of its rectangle opposite the wall’s foot, and each end moves in step with its distance from that turning centre, the foot '+p.b+' m from it and the top '+p.a+' m: find how fast the top slides down, in metres a second',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V_r21math7(qm(x,Q(p.a,p.b)),'metres a second',[[qm(x,Q(p.b,p.a)),'the two distances are matched the wrong way round'],[x,'both ends are taken to move at one speed, as the ladder is rigid'],[qm(x,Q(p.a,Math.round(Math.sqrt(p.a*p.a+p.b*p.b)))),'the ladder’s length is used in place of the top’s distance from the centre']]));
/* rolling: a nail at a focus of an oval rolled on a line rides between α(1 − e) and α(1 + e) */
T('21·math7.roll','21·math7','centimetres','centimetres','the rolling technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const o=[]; [[1,2],[1,3],[1,4],[3,5],[2,3]].forEach(([s,t])=>[0,1].forEach(h=>{ if(OK_r21math7(qm(q.v,Q(h?t+s:t-s,t)),'centimetres')) o.push([s,t,h]); })); const k=pk(o); return k?{s:k[0],t:k[1],h:k[2]}:null; },
  p=>'that is half the long axis of an oval board rolled along a straight edge without slipping, its eccentricity '+p.s+'/'+p.t+'; a nail at one focus rides at the board’s distance to its touching line where it meets the edge, '+(p.h?'greatest, α(1 + e), when the far end of the long axis touches':'least, α(1 − e), when the near end of the long axis touches')+': find that '+(p.h?'highest':'lowest')+' height in centimetres',
  (p,x)=>qm(x,Q(p.h?p.t+p.s:p.t-p.s,p.t)),
  (p,x)=>V_r21math7(qm(x,Q(p.h?p.t+p.s:p.t-p.s,p.t)),'centimetres',[[qm(x,Q(p.h?p.t-p.s:p.t+p.s,p.t)),'the other end of the long axis is taken'],[qm(x,Q(p.s,p.t)),'the focus’s distance from the centre is given'],[x,'the nail is taken to ride level, like a wheel’s axle']]));
/* two-turns: the flats sit |d − b| from the bar's axis */
T('21·math7.flat','21·math7','millimetres','millimetres','the two-turns technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const b=pk([10,20,25,30,40,50,60].filter(b=>{ const r=qf(q.v)>b?SUB_r21math7(q.v,Q(b)):SUB_r21math7(Q(b),q.v); return r.p>0&&OK_r21math7(r,'millimetres'); })); return b?{b}:null; },
  p=>'that is how far a cutter wheel’s centre stands from the axis of a round bar turning beside it the same way at half the wheel’s rate; each tooth reaches '+p.b+' mm from the wheel’s centre and traces, in the bar’s frame, an oval about the bar’s axis whose half-axes are the sum and the difference of those two: find how far from the axis the flats sit, in millimetres',
  (p,x)=>qf(x)>p.b?SUB_r21math7(x,Q(p.b)):SUB_r21math7(Q(p.b),x),
  (p,x)=>V_r21math7(qf(x)>p.b?SUB_r21math7(x,Q(p.b)):SUB_r21math7(Q(p.b),x),'millimetres',[[qa(x,Q(p.b)),'the long half-axis, the sum, is taken'],[x,'the tooth’s reach is left out'],[qd(qa(x,Q(p.b)),Q(2)),'the two lengths are averaged']]),{par:1});
/* two-turns: a flat 3/5 or 4/5 of the radius from the axis is 8/5 or 6/5 of the radius wide */
T('21·math7.width','21·math7','millimetres','millimetres','the two-turns technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const k=pk([[3,8],[4,6]].filter(([a,w])=>OK_r21math7(qm(q.v,Q(w,5)),'millimetres'))); return k?{a:k[0],w:k[1]}:null; },
  p=>'that is the radius of a round bar given flats by a two-tooth cutter, each flat sitting '+p.a+'/5 of that radius from the axis; half the flat is the other short side of the right triangle on the radius and that distance, as in a 3-4-5 triangle: find the flat’s whole width in millimetres',
  (p,x)=>qm(x,Q(p.w,5)),
  (p,x)=>V_r21math7(qm(x,Q(p.w,5)),'millimetres',[[qm(x,Q(p.w,10)),'only half the flat is given'],[qm(x,Q(2*p.a,5)),'the distance from the axis is doubled instead'],[qm(x,Q(5-p.a,5)),'the radius less the distance is taken']]));
/* foot-curve: the foot of the perpendicular from O to the touching line of direction θ is a + c cos θ from O */
T('21·math7.foot','21·math7','centimetres','centimetres','the foot-curve technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const o=[]; [1,2,3,4,5,6,8,10].forEach(d=>[[3,5],[4,5]].forEach(([s,t])=>{ if(d<qf(q.v)&&OK_r21math7(qa(q.v,Q(d*s,t)),'centimetres')) o.push([d,s,t]); })); const k=pk(o); return k?{d:k[0],s:k[1],t:k[2]}:null; },
  p=>'that is the radius of a round tray, with a nail on the board '+p.d+' cm from the tray’s centre; a ruler touches the rim where its outward direction makes an angle of cosine '+p.s+'/'+p.t+' with the line from the nail through the centre, and the foot of the square line from the nail to the ruler is a + c cos θ from the nail: find that distance in centimetres',
  (p,x)=>qa(x,Q(p.d*p.s,p.t)),
  (p,x)=>V_r21math7(qa(x,Q(p.d*p.s,p.t)),'centimetres',[[x,'the foot curve is taken as the circle, as from its centre'],[qa(x,Q(p.d)),'the angle is left out'],[SUB_r21math7(x,Q(p.d*p.s,p.t)),'the cosine’s sign is flipped']]),{par:1});
//@src
S('21·math7.s_ladder','21·math7','metres a second','a ladder slipping down a wall',()=>{ const n=pk([Q(1,2),Q(1),Q(3,2),Q(2),Q(3)]), w=pk(WHO); return {v:n,story:w+' times the foot of a slipping ladder at '+AT()+': it slides out along the floor at '+qs(n).replace('1/2','half a').replace('3/2','1.5')+' '+(qe(n,Q(1))||qe(n,Q(1,2))?'metre':'metres')+' a second.'}; });
S('21·math7.s_bar','21·math7','millimetres','a cutter beside a lathe',()=>{ const n=pk([60,70,80,90]), w=pk(WHO); return {v:Q(n),story:w+' sets a two-tooth cutter wheel beside a lathe at '+AT()+': its centre is '+n+' mm from the bar’s axis.'}; });
S('21·math7.s_board','21·math7','centimetres','an oval board',()=>{ const n=pk([12,20,24,30,36,60]), w=pk(WHO); return {v:Q(n),story:w+' measures an oval board at '+AT()+': half its long axis is '+n+' cm.'}; });
