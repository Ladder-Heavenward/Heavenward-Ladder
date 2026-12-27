/* 21·mech6 Why Does a Shallow Cable Pull So Hard? (mechanisms). Techniques: tracing, sling, lifting-frame, cam, stay, guy, snatch, sagging-cable.
   Numbers from the page: hauls of 3 and 5 times the hand's pull (one and two moving pulleys); a sling leg at 30° carries the whole load;
   cam angle with tangent about 0.25, squeeze about 2L; stays with x/h of 1/2 to 2; guys at 45°; a snatch line of 500 kN a metre lifting
   20 t gives 100 kN for each metre a second, about 9.8 kN a tonne of weight. Angles off the 3-4-5 triangle (sine 3/5 or 4/5), a cam
   tangent of 1/5, other line stiffnesses and masses, and the sag cases (weight a metre, span) are stated teaching cases, so answers stay exact.
   Lifting-frame (legs and guy, crane chart) is left without a link: its push needs tan of the guy angle together with the legs' lean,
   which gives no exact case the page states; its crane chart is a judgement. */
//@nl
/* tracing: n moving pulleys, each on a grab and pulled by two strands, plus the load's own strand */
nl('21·mech6.advantage',{cite:'the tracing technique',mk:()=>({}),
  say:(p,x,nm)=>'a rope haul has '+nm+' moving pulleys, each on a grab knot pulled by two strands of the one rope, and the load’s own strand carries the hand’s pull too; give the haul’s advantage',
  f:x=>wh(x)&&x.p>=2&&x.p<=6?Q(1+2*x.p):null,
  w:x=>[['the hand’s pull on the load’s own strand is left out',Q(2*x.p)],['the pulleys are counted, one strand each',Q(x.p+1)],['every stage is taken to multiply the pull by three',qpow(Q(3),x.p)]],
  ln:(x,p,r)=>'trace the pulls: T on the load’s strand, 2T at each of '+qs(x)+' grabs, 1 + 2 × '+qs(x)+' = '+r});
/* sling: the pull in each of two legs, as a share of the load, from the sine of the leg's angle */
nl('21·mech6.leg',{cite:'the sling technique',mk:()=>({}),
  say:(p,x,nm)=>'each leg of a two-leg sling makes an angle above level whose sine is '+nm+'; give the pull in each leg as a share of the load',
  f:x=>qpos(x)&&!qlt(Q(1),x)&&x.q<=6?qd(Q(1),qm(Q(2),x)):null,
  w:x=>[['each leg is taken to carry half the load whatever its angle',Q(1,2)],['the two legs are not shared: one over the sine',qd(Q(1),x)],['the sine is put on top',qd(x,Q(2))]],
  ln:(x,p,r)=>'2T sin θ = W, so T/W = 1/(2 × '+qs(x)+') = '+r});
sd('21·mech6.grabs','21·mech6','moving pulleys in a haul',()=>pick([2,3,4]));
sd('21·mech6.sines','21·mech6','sines of a sling leg’s angle',()=>pick([Q(1,2),Q(3,5),Q(4,5),Q(1)]));
//@st
/* tracing: newtons in the hands to newtons on the load (same unit: no walk back) */
T('21·mech6.haul','21·mech6','newtons','newtons','the tracing technique',
  q=>{ const k=pk([3,5].filter(k=>nice(qm(q.v,Q(k)))&&qf(q.v)*k<=60000)); return k?{k}:null; },
  p=>'that is the pull in the hands on a rope haul '+(p.k===3?'with one moving pulley on a grab knot, so the load’s strand takes the hand’s pull and the grab’s two strands add two more':'with two moving pulleys on grab knots, so the load’s strand takes the hand’s pull and each grab’s two strands add two more')+'; carry the pull unchanged round every free pulley: find the pull on the load in newtons, friction aside',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>[[qm(x,Q(p.k===3?2:4)),'the pulleys are counted instead of the pulls traced'],[x,'a pulley is taken only to turn the rope'],[qd(x,Q(p.k)),'the advantage is divided, as if the hand pulled hardest']]);
/* sling: the load in newtons to the pull in each leg, T = W/(2 sin θ) */
T('21·mech6.sling','21·mech6','newtons','newtons','the sling technique',
  q=>{ const c=pk([[Q(1,2),'at 30° above level, whose sine is 1/2'],[Q(3,5),'at an angle above level whose sine is 3/5'],[Q(4,5),'at an angle above level whose sine is 4/5']].filter(([s])=>nice(qd(q.v,qm(Q(2),s))))); return c?{s:c[0],t:c[1]}:null; },
  p=>'that is the weight of a load hung from a hook by a sling of two legs, each leg '+p.t+'; the two upward parts, each the leg’s pull times the sine, carry the load: find the pull in each leg in newtons',
  (p,x)=>qd(x,qm(Q(2),p.s)),
  (p,x)=>[[qd(x,Q(2)),'each leg is taken to carry half the load, the angle forgotten'],[qd(x,p.s),'the 2 for two legs is left out'],[qd(qm(x,p.s),Q(2)),'the load is multiplied by the sine instead of divided']]);
/* guy: the wind's push at a guy level to the guy's pull, T = P/cos θ */
T('21·mech6.guy','21·mech6','kilonewtons','kilonewtons of pull','the guy technique',
  q=>{ const c=pk([[Q(4,5),Q(3,5),'4 m out for every 3 m it falls, so the cosine of its angle is 4/5'],[Q(3,5),Q(4,5),'3 m out for every 4 m it falls, so the cosine of its angle is 3/5']].filter(([c])=>nice(qd(q.v,c)))); return c?{c:c[0],s:c[1],t:c[2]}:null; },
  p=>'that is the wind’s push on a mast at one guy level, held by one guy on the windward side that runs to the ground '+p.t+'; the guy’s level part, its pull times the cosine, holds the push: find the guy’s pull in kilonewtons',
  (p,x)=>qd(x,p.c),
  (p,x)=>[[x,'the guy is taken to pull just the push it holds'],[qm(x,p.c),'the push is multiplied by the cosine'],[qd(x,p.s),'the sine is used where the level part needs the cosine']]);
/* guy: the push to the squeeze the guy adds down the mast, P tan θ */
T('21·mech6.down','21·mech6','kilonewtons','kilonewtons of squeeze','the guy technique',
  q=>{ const c=pk([[Q(3,4),Q(3,5),Q(4,5),'3 m for every 4 m out'],[Q(4,3),Q(4,5),Q(3,5),'4 m for every 3 m out']].filter(([t])=>nice(qm(q.v,t)))); return c?{t:c[0],s:c[1],c:c[2],w:c[3]}:null; },
  p=>'that is the wind’s push at a guy level, held by a guy that falls '+p.w+' to its anchor; its upright part pulls the mast down by the push times the tangent of the guy’s angle: find that squeeze down the mast in kilonewtons',
  (p,x)=>qm(x,p.t),
  (p,x)=>[[qd(x,p.t),'the tangent is turned over'],[qm(x,p.s),'the sine is taken for the tangent'],[qd(x,p.c),'the guy’s whole pull is taken as the squeeze']]);
/* stay: the weight of a stretch of deck to the squeeze it puts in the deck, W/tan θ = Wx/h */
T('21·mech6.deck','21·mech6','kilonewtons','kilonewtons of squeeze','the stay technique',
  q=>{ const c=pk([[30,40],[40,30],[60,80],[80,60]].filter(([x,h])=>nice(qm(q.v,Q(x,h)))&&qm(q.v,Q(x,h)).q<=4)); return c?{x:c[0],h:c[1]}:null; },
  p=>'that is the weight of a stretch of deck hung from one straight stay, which runs from the top of a tower '+p.h+' m above the deck to a point '+p.x+' m out from the tower; the stay squeezes the deck toward the tower by that load over the tangent of its angle, the load times '+p.x+' over '+p.h+': find the squeeze in kilonewtons',
  (p,x)=>qm(x,Q(p.x,p.h)),
  (p,x)=>[[qm(x,Q(p.h,p.x)),'the tangent is turned over: the height over the run is used'],[x,'the squeeze is taken to be the load'],[qm(x,Q(Math.round(Math.sqrt(p.x*p.x+p.h*p.h)),p.h)),'the stay’s own pull, the load over the sine, is taken as the squeeze']]);
/* cam: the pull on the axle to the squeeze on each wall, L/(2 tan α) */
T('21·mech6.cam','21·mech6','kilonewtons','kilonewtons of squeeze','the cam technique',
  q=>{ const t=pk([Q(1,4),Q(1,5)].filter(t=>nice(qd(q.v,qm(Q(2),t)))&&qf(q.v)<=100)); return t?{t}:null; },
  p=>'that is the pull of a rope on the axle of a spring-loaded cam in a crack, its lobes cut so the tangent of the cam angle is '+qs(p.t)+'; each wall carries half the pull along it, and squeezes by that half over the tangent: find the squeeze on each wall in kilonewtons',
  (p,x)=>qd(x,qm(Q(2),p.t)),
  (p,x)=>[[qd(x,p.t),'the pull is not split between the two walls'],[qd(x,Q(2)),'the angle is forgotten: each wall takes half the pull'],[qd(qm(x,p.t),Q(2)),'the tangent is put on top']]);
/* snatch: the closing speed to the extra pull when a slack line snatches tight, v × root(k m) */
T('21·mech6.snatch','21·mech6','metres a second','kilonewtons','the snatch technique',
  q=>{ const c=pk([[500,20,100],[1000,10,100],[360,10,60],[160,10,40],[4000,10,200]].filter(([k,m,r])=>nice(qm(q.v,Q(r)))&&qf(q.v)<=4)); return c?{k:c[0],m:c[1],r:c[2]}:null; },
  p=>'that is how fast a wave closes on a load hung from a slack line, which then snatches tight; the line’s stiffness is '+p.k.toLocaleString('en-US')+' kilonewtons a metre and the load is '+p.m+' tonnes, so the extra pull is the speed times the root of '+p.k.toLocaleString('en-US')+' × '+p.m+': find the extra pull in kilonewtons',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>[[qm(x,Q(p.r,2)),'a half is kept on one side of ½mv² = ½kx²'],[qa(qm(x,Q(p.r)),Q(98*p.m,10)),'the load’s weight is added: that is the whole pull, not the extra'],[qm(x,Q(98*p.m,10)),'the weight is multiplied by the speed']]);
/* sagging cable: the sag to the pull along the span, H = w s²/(8d); not walked back */
T('21·mech6.sag','21·mech6','metres','kilonewtons','the sagging-cable technique',
  (q,c)=>{ if(qf(q.v)<0.5||qf(q.v)>20) return null; const o=pk([[Q(1,2),40],[Q(1),40],[Q(1,2),80],[Q(2),20]].filter(([w,s])=>nice(qd(qm(w,Q(s*s,8)),q.v)))); return o?{w:o[0],s:o[1]}:null; },
  p=>'that is the sag at the middle of an anchor cable weighing '+(qf(p.w)*1000).toLocaleString('en-US')+' newtons a metre in water, over a span of '+p.s+' m; its pull along the span is its weight a metre times the span squared over eight times the sag: find that pull in kilonewtons',
  (p,x)=>qd(qm(p.w,Q(p.s*p.s,8)),x),
  (p,x)=>[[qd(qm(p.w,Q(p.s*p.s)),x),'the 8 is left out'],[qd(qm(p.w,Q(p.s,8)),x),'the span is not squared'],[qd(qm(p.w,Q(p.s*p.s,32)),x),'half the span is used, not the whole span']]);
//@src
S('21·mech6.s_wind','21·mech6','kilonewtons','wind on a guyed mast',()=>{ const n=pk([6,8,9,12,15,20,30]), w=pk(WHO); return {v:Q(n),story:w+' works out the wind’s push on a guyed mast at '+AT()+': at its lowest guy level it is '+n+' kilonewtons.'}; });
S('21·mech6.s_load','21·mech6','newtons','a load on a crane hook',()=>{ const n=pk([600,1200,1800,2400,3000,4000,6000]), w=pk(WHO); return {v:Q(n),story:w+' hooks a load onto a crane at '+AT()+': it weighs '+n.toLocaleString('en-US')+' newtons.'}; });
