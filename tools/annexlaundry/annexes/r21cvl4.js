/* 21·cvl4 How Were Ancient Monuments Laid Out and Raised? (civil engineering, rung 21). Techniques: seked, scale-up, ranging,
   hill-figure, sledge, crib-and-pivot, rocking, rolling-loop, tilt-up, crop-mark, low-sun. Numbers only from the page: a cubit is 7
   palms; seked = 7 × half base ÷ height (Khufu 5½ palms, 440 cubits by 280); scale 100 (30 cm to 30 m, area 10 000 times); a 3-4-5
   cord loop; a slip e over a leg L turns the line by e/L; uphill lengths stretched by one over the sine; grip share 0.5 dry and 0.25
   damp, 300 N a hauler; lift at one end half the weight, lever 19 to 1 (2.85 to 0.15 on a 3 m lever); rocking pull W × (b/2) ÷ h
   (43 kN, 0.8 m, 2.8 m); rolling loop W sin α ÷ 2 (sin α = 0.2); tilt-up W × a ÷ L × cot θ (200 kN, 5 m, 12 m); shadow h ÷ tan.
   Angles are the exact ones: sides of 3-4-5 and 7-24-25 triangles, 30° and 45°. Other sizes are made-up cases.
   No link: the crop-mark technique finds a centre from three traced points, a figure, not an amount carried along; the edge’s
   √2 and the page's 51.8° and sin 20° are not exact. */
//@nl
const W3_r21cvl4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* seked: 7 times half the base over the height, palms of run for a cubit of rise */
nl('21·cvl4.seked',{cite:'the seked technique',mk:()=>({h:pick([140,210,280,350])}),
  say:(p,x,nm)=>'a pyramid’s base is '+nm+' cubits on a side and its height '+p.h+' cubits, and a cubit is 7 palms; give its seked, the palms of run for each cubit of rise',
  f:(x,p)=>{ const n=wh(x); return n&&n>=40&&n<=999?qd(Q(7*n),Q(2*p.h)):null; },
  w:(x,p)=>W3_r21cvl4(qd(Q(7*x.p),Q(2*p.h)),[['the run is left in cubits, not turned into palms',qd(x,Q(2*p.h))],['the whole base is used, not half of it',qd(Q(7*x.p),Q(p.h))],['the slope is read as rise over run, turned over',qd(Q(14*p.h),x)]]),
  ln:(x,p,r)=>'seked = 7 × ('+qs(x)+' ÷ 2) ÷ '+p.h+' = '+r});
/* seked: the face's slope, the tangent of its angle, is 7 over the seked */
nl('21·cvl4.slope',{cite:'the seked technique',mk:()=>({}),
  say:(p,x,nm)=>'a pyramid’s face has a seked of '+nm+' palms, and a cubit is 7 palms; give the face’s slope, rise over run, which is the tangent of the angle it rises at',
  f:x=>qpos(x)&&qlt(x,Q(29))?qd(Q(7),x):null,
  w:x=>W3_r21cvl4(qd(Q(7),x),[['the seked is turned over the wrong way, giving run over rise',qd(x,Q(7))],['the 7 palms of a cubit are forgotten',qd(Q(1),x)],['the seked is taken as a rise per cubit of run',qm(x,Q(7))]]),
  ln:(x,p,r)=>'tan θ = 7 ÷ '+qs(x)+' = '+r});
sd('21·cvl4.sizes','21·cvl4','pyramid bases and sekeds',()=>pick([pick([280,420,440,560,700,840]),pick([Q(11,2),Q(7),Q(14,3),Q(5),Q(21,4)])]));
//@st
const OK_r21cvl4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['centi',-2],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r21cvl4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21cvl4(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const ce_r21cvl4=v=>Math.ceil(v.p/v.q), fl_r21cvl4=v=>Math.floor(v.p/v.q);
/* scale-up: centimetres on paper to metres on the ground, k times larger */
T('21·cvl4.scale','21·cvl4','centimetres','metres','the scale-up technique',
  q=>{ const k=pk([50,100,200,500].filter(k=>{ const v=qm(q.v,Q(k,100)); return qf(q.v)<=200&&qf(v)<=2000&&OK_r21cvl4(v,'metres'); })); return k?{k}:null; },
  p=>'that is a length on a drawing to be laid out '+p.k+' times larger on the ground with stakes and cord, every length growing '+p.k+' times and every angle kept: find the length on the ground in metres',
  (p,x)=>qm(x,Q(p.k,100)),
  (p,x)=>V_r21cvl4(qm(x,Q(p.k,100)),'metres',[[qm(x,Q(p.k)),'the centimetres are not turned into metres'],[qm(x,Q(p.k*p.k,100)),'the length is grown by the square of the scale, as an area is'],[qd(x,Q(p.k)),'the length is divided by the scale']]));
/* scale-up: square centimetres on paper to square metres on the ground, k² times */
T('21·cvl4.area','21·cvl4','square centimetres','square metres','the scale-up technique',
  q=>{ const k=pk([50,200,300,500].filter(k=>{ const v=qm(q.v,Q(k*k,10000)); return qf(q.v)<=2000&&qf(v)<=50000&&nice(v); })); return k?{k}:null; },
  p=>'that is the area of a figure on a drawing to be laid out '+p.k+' times larger on a field; every length grows '+p.k+' times, so every area grows '+p.k+'² times: find the area to be chalked, in square metres',
  (p,x)=>qm(x,Q(p.k*p.k,10000)),
  (p,x)=>V_r21cvl4(qm(x,Q(p.k*p.k,10000)),'square metres',[[qm(x,Q(p.k,10000)),'the area is grown by the scale, as a length is'],[qm(x,Q(p.k*p.k)),'the square centimetres are not turned into square metres'],[qm(x,Q(p.k*p.k,100)),'a square metre is taken as 100 square centimetres']]));
/* scale-up: a reach from the centre stake split into its parts by a 3-4-5 cord loop */
T('21·cvl4.parts','21·cvl4','metres','metres','the scale-up technique',
  (q,c)=>{ const C=pk([['along the base line',Q(4,5),Q(3,5)],['square off the base line',Q(3,5),Q(4,5)]].filter(C=>qf(q.v)<=500&&OK_r21cvl4(qm(q.v,C[1]),'metres'))); return C?{s:C[0],k:C[1],o:C[2]}:null; },
  p=>'that is a point’s reach from a centre stake, at an angle from the base line whose cosine is 4/5 and sine 3/5, set out with a cord loop knotted 3, 4 and 5; the part along the line is the reach times the cosine and the part square off it the reach times the sine: find the part '+p.s+', in metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21cvl4(qm(x,p.k),'metres',[[qm(x,p.o),'the other part is given'],[x,'the whole reach is laid along one line'],[qm(x,qd(p.k,p.o)),'the tangent is used in place of the '+(p.k.p===4?'cosine':'sine')]]));
/* ranging: a slip e over a leg L turns the line by e/L, and it is off by that times the distance */
T('21·cvl4.range','21·cvl4','metres','centimetres','the ranging technique',
  (q,c)=>{ const o=[]; [1,2,5].forEach(e=>[20,50,100,200].forEach(L=>{ const v=qm(q.v,Q(e,L)); if(qf(q.v)>=20&&qf(q.v)<=5000&&OK_r21cvl4(v,'centimetres')&&qf(v)<=500) o.push([e,L]); })); const z=pk(o); return z?{e:z[0],L:z[1]}:null; },
  p=>'that is how far a ranged line runs on past a leg of '+p.L+' m in which a pole was set '+p.e+' cm to one side; the slip over the leg is the angle the line turns by, so small it is its own sine, and the line ends off by that angle times the distance: find how far off it ends, in centimetres',
  (p,x)=>qm(x,Q(p.e,p.L)),
  (p,x)=>V_r21cvl4(qm(x,Q(p.e,p.L)),'centimetres',[[Q(p.e),'the slip itself is taken as the error at the end'],[qm(x,Q(2*p.e,p.L)),'the slip is counted on both sides of the line'],[qm(x,Q(p.e,10*p.L)),'the centimetres are taken as millimetres']]),{par:1});
/* hill-figure: an uphill length is stretched by one over the sine of the angle between slope and sight line */
T('21·cvl4.hill','21·cvl4','metres','metres','the hill-figure technique',
  q=>{ const C=pk([['30°, whose sine is 1/2',Q(1,2)],['an angle whose sine is 3/5',Q(3,5)],['an angle whose sine is 4/5',Q(4,5)]].filter(C=>qf(q.v)<=300&&OK_r21cvl4(qd(q.v,C[1]),'metres'))); return C?{s:C[0],k:C[1]}:null; },
  p=>'that is a length of a hillside figure as it should look from the village below; it runs straight up the slope, and the slope and the village’s sight line meet at '+p.s+', so it looks that sine times as long: find the length to lay up the slope, in metres',
  (p,x)=>qd(x,p.k),
  (p,x)=>V_r21cvl4(qd(x,p.k),'metres',[[qm(x,p.k),'the length is shortened by the sine, not stretched'],[x,'the uphill length is laid as drawn, like a length across the slope'],[qa(x,qd(x,p.k)),'the stretch is added on top of the length']]));
/* sledge: a pull of μW on the level, W(sin α + μ cos α) up a ramp */
T('21·cvl4.sledge','21·cvl4','kilonewtons','kilonewtons','the sledge technique',
  (q,c)=>{ const C=pk([['on level dry sand, grip share 1/2',Q(1,2),[[Q(1,4),'the damp sand’s share is used'],[Q(1),'the whole weight is taken as the pull'],[Q(2),'the weight is divided by the grip share']]],
      ['on level damp sand, grip share 1/4',Q(1,4),[[Q(1,2),'the dry sand’s share is used'],[Q(1),'the whole weight is taken as the pull'],[Q(4),'the weight is divided by the grip share']]],
      ['up a damp ramp whose angle has sine 7/25 and cosine 24/25, grip share 1/4, so the pull is W(sin α + μ cos α)',Q(13,25),[[Q(7,25),'the grip on the ramp is left out'],[Q(1,4),'the level rule is used on the ramp'],[Q(53,100),'the cosine is left off the grip']]]]
      .filter(C=>qf(q.v)<=5000&&OK_r21cvl4(qm(q.v,C[1]),'kilonewtons'))); return C?{s:C[0],k:C[1],w:C[2]}:null; },
  p=>'that is the weight of a stone on a wooden sledge dragged '+p.s+': find the pull needed, in kilonewtons',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21cvl4(qm(x,p.k),'kilonewtons',p.w.map(([k,why])=>[qm(x,k),why])));
/* sledge: the team is the pull over one hauler's steady 300 N, rounded up */
T('21·cvl4.team','21·cvl4','kilonewtons','people','the sledge technique',
  (q,c)=>qf(q.v)>=1&&qf(q.v)<=250?{}:null,
  ()=>'that is the pull needed to haul a sledge, and each hauler keeps up a steady pull of 300 newtons: find how many haulers are needed',
  (p,x)=>Q(ce_r21cvl4(qm(x,Q(10,3)))),
  (p,x)=>V_r21cvl4(Q(ce_r21cvl4(qm(x,Q(10,3)))),'people',[[Q(fl_r21cvl4(qm(x,Q(10,3)))),'the count is rounded down, leaving the team short'],[Q(ce_r21cvl4(qm(x,Q(5,3)))),'each hauler is taken to pull 600 newtons, about a hauler’s own weight'],[Q(ce_r21cvl4(qm(x,Q(20,3)))),'each hauler is taken to pull 150 newtons'],[Q(ce_r21cvl4(qm(x,Q(10,3)))+1),'one hauler too many is counted after rounding up']]));
/* crib-and-pivot: half the weight lifted at one end, through a lever of ratio r */
T('21·cvl4.lever','21·cvl4','kilonewtons','newtons','the crib-and-pivot technique',
  q=>{ const r=pk([10,19,20,25].filter(r=>qf(q.v)<=200&&OK_r21cvl4(qm(q.v,Q(1000,2*r)),'newtons'))); return r?{r}:null; },
  p=>'that is the weight of a block, lifted at one end by tipping it about its far bottom edge, so the lift is half the weight; a lever gives a ratio of '+p.r+' to 1: find the push on the lever in newtons',
  (p,x)=>qm(x,Q(1000,2*p.r)),
  (p,x)=>V_r21cvl4(qm(x,Q(1000,2*p.r)),'newtons',[[qm(x,Q(1000,p.r)),'the whole weight is taken as the lift'],[qm(x,Q(500)),'the lever is forgotten'],[qm(x,Q(1000,2*(p.r+1))),'the whole lever over the short arm is taken as the ratio']]));
/* rocking: a sideways rope at height h tips a stone onto a corner with W × (b/2) ÷ h */
T('21·cvl4.rock','21·cvl4','kilonewtons','kilonewtons','the rocking technique',
  (q,c)=>{ const C=pk([[Q(4,5),Q(14,5)],[Q(1),Q(5,2)],[Q(4,5),Q(2)],[Q(6,5),Q(3)],[Q(1),Q(2)],[Q(3,5),Q(3)]].filter(([b,h])=>qf(q.v)<=1000&&OK_r21cvl4(qd(qm(q.v,qd(b,Q(2))),h),'kilonewtons'))); return C?{b:C[0],h:C[1]}:null; },
  p=>'that is the weight of a tall standing stone whose base is '+qs(p.b).replace('4/5','0.8').replace('6/5','1.2').replace('3/5','0.6')+' m wide from side to side, with a side rope tied '+qs(p.h).replace('14/5','2.8').replace('5/2','2.5')+' m up; the rope’s turning effect about a bottom corner must match the weight’s, half the base away: find the pull that tips it, in kilonewtons',
  (p,x)=>qd(qm(x,qd(p.b,Q(2))),p.h),
  (p,x)=>V_r21cvl4(qd(qm(x,qd(p.b,Q(2))),p.h),'kilonewtons',[[qd(qm(x,p.b),p.h),'the whole base width is used, not half'],[qd(qm(x,p.h),qd(p.b,Q(2))),'the two arms are swapped'],[qm(x,qd(p.b,Q(2))),'the rope’s height is left out']]));
/* rolling-loop: two strands hold a round load, so the pull is W sin α ÷ 2 */
T('21·cvl4.loop','21·cvl4','kilonewtons','kilonewtons','the rolling-loop technique',
  q=>{ const s=pk([Q(1,5),Q(1,10),Q(1,4)].filter(s=>qf(q.v)<=2000&&OK_r21cvl4(qm(q.v,qd(s,Q(2))),'kilonewtons'))); return s?{s}:null; },
  p=>'that is the weight of a round stone rolled up a ramp whose angle has sine '+qs(p.s)+', in a loop of rope fixed at the top and hauled from the top, so two strands hold it and it rolls, not slides: find the haulers’ pull in kilonewtons',
  (p,x)=>qm(x,qd(p.s,Q(2))),
  (p,x)=>V_r21cvl4(qm(x,qd(p.s,Q(2))),'kilonewtons',[[qm(x,p.s),'one strand is taken to hold it all'],[qd(x,Q(2)),'the sine of the ramp is forgotten'],[qm(x,qd(p.s,Q(4))),'each strand is halved again']]));
/* tilt-up: a level pull at the top of W × a ÷ L × cot θ */
T('21·cvl4.tilt','21·cvl4','kilonewtons','kilonewtons','the tilt-up technique',
  (q,c)=>{ const o=[]; [[5,12],[6,12],[4,10]].forEach(([a,L])=>[['an angle whose tangent is 3/4',Q(4,3),Q(3,4)],['an angle whose tangent is 4/3',Q(3,4),Q(4,3)],['45°',Q(1),Q(1)]].forEach(([s,ct,t])=>{ const v=qm(qm(q.v,Q(a,L)),ct); if(qf(q.v)<=2000&&OK_r21cvl4(v,'kilonewtons')) o.push({a,L,s,ct,t}); })); return pk(o)||null; },
  p=>'that is the weight of a long stone '+p.L+' m long, its balance point '+p.a+' m from its base, pivoting on its base edge at '+p.s+' above the ground; a level rope at its top must give W × '+p.a+' ÷ '+p.L+' × cot θ: find the pull in kilonewtons',
  (p,x)=>qm(qm(x,Q(p.a,p.L)),p.ct),
  (p,x)=>V_r21cvl4(qm(qm(x,Q(p.a,p.L)),p.ct),'kilonewtons',[[qm(qm(x,Q(p.a,p.L)),p.t),'the tangent is used in place of the cotangent'],[qm(x,Q(p.a,p.L)),'the angle is left out, as if the pull were the same at every angle'],[qm(x,p.ct),'the balance point is taken at the top']]));
/* low-sun: a bank of height h casts a shadow h ÷ tan of the sun's height */
T('21·cvl4.shadow','21·cvl4','metres','metres','the low-sun technique',
  q=>{ const t=pk([Q(3,4),Q(4,3),Q(1,2),Q(1,3),Q(2,3)].filter(t=>qf(q.v)<=50&&OK_r21cvl4(qd(q.v,t),'metres'))); return t?{t}:null; },
  p=>'that is the height of a ploughed-down bank, and the sun stands at '+(p.t.p===1&&p.t.q===1?'45°':'a height whose tangent is '+qs(p.t))+': find the length of its shadow along the ground, in metres',
  (p,x)=>qd(x,p.t),
  (p,x)=>V_r21cvl4(qd(x,p.t),'metres',[[qm(x,p.t),'the height is multiplied by the tangent'],[x,'the shadow is taken as long as the bank is high'],[qa(x,qd(x,p.t)),'the bank’s height is added to the shadow'],[qm(x,Q(2)),'the shadow is taken as twice the height']]));
//@src
S('21·cvl4.s_block','21·cvl4','kilonewtons','a stone to be moved',()=>{ const n=pk([20,40,43,60,100,120,200]), w=pk(WHO); return {v:Q(n),story:w+' weighs up a stone to be moved without machines at '+AT()+': about '+n+' kilonewtons.'}; });
S('21·cvl4.s_draw','21·cvl4','centimetres','a figure on squared paper',()=>{ const n=pk([10,20,24,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' draws a figure on squared paper at '+AT()+' to be laid out on a field: it is '+n+' cm from end to end.'}; });
