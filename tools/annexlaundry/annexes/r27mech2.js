/* 27·mech2 How Do Linked Bars, Cables and Needles Place a Point in Space? (mechanical, rung 27). Techniques: drive-grid, three-mark,
   cable-hang, leg-length, group-by-group, four-place, coupling, calibration, ease-oval, steadying.
   Numbers from the page: crossed belts a = x + y, b = x − y (30 and 10 give 40 and 20 mm), a pulley 40 mm a turn; three marks at
   (0, 0, 0), (40, 0, 0), (0, 40, 0) cm, r₁² − r₂² = 80x − 1600; masts 30 m high; a leg |(−1, 0.5, 1)| = 1.5 m; free count 3(n − 1) − 2j;
   an offset of 0.2 mm over a middle piece 20 mm long bends each end by 0.01; bars 0.5 and 0.4 m at elbow 90° give det J = 0.2 and
   JJᵀ with trace 0.57; the safe time 1/f seconds, n stops allowing 2ⁿ times it. Other lengths, gaps and lenses are made-up cases.
   No link: the four-place technique's 4 × 4 determinant and degree-three curve, and the calibration technique's AX = XB (its bar-length
   part reads the lengths straight off, a link that returns its input), give no single count to carry; the coupling table is chosen,
   not computed, beyond the offset bend linked here. */
//@nl
const W_r27mech2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r27mech2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* drive-grid: crossed belts pay out a = x + y and b = x − y, so the head moves (a + b) ÷ 2 across */
nl('27·mech2.across',{cite:'the drive-grid technique',mk:()=>({b:pick([10,20,30,40,60])}),
  say:(p,x,nm)=>'the crossed belts of a printer pay out '+nm+' mm on belt A and '+p.b+' mm on belt B, belt A being the head’s move across plus its move back and belt B the across less the back; give the head’s move across, in mm',
  f:(x,p)=>qpos(x)?G_r27mech2(qd(qa(x,Q(p.b)),Q(2))):null,
  w:(x,p)=>W_r27mech2(qd(qa(x,Q(p.b)),Q(2)),[['the sum of the belts is not halved',qa(x,Q(p.b))],['the move back, half the difference, is given',qlt(Q(p.b),x)?qd(qsub(x,Q(p.b)),Q(2)):null],['belt A’s pay-out is taken as the move across',x],['the belts are taken to pay out half the head’s move',qm(qa(x,Q(p.b)),Q(2))]]),
  ln:(x,p,r)=>'x = (a + b) ÷ 2 = ('+qs(x)+' + '+p.b+') ÷ 2 = '+r});
/* group-by-group: a loop of n bars, the ground among them, and j pins is free by 3(n − 1) − 2j */
nl('27·mech2.free',{cite:'the group-by-group technique',mk:()=>({j:pick([4,5,6,7,8])}),
  say:(p,x,nm)=>'a flat linkage has '+nm+' bars, the ground among them, joined by '+p.j+' pins; each bar but the ground moves three ways and each pin takes two away: give its free count',
  f:(x,p)=>{ const n=wh(x); if(!(n>=2)||n>14) return null; const v=3*(n-1)-2*p.j; return v>=1?Q(v):null; },
  w:(x,p)=>{ const n=wh(x); return W_r27mech2(Q(3*(n-1)-2*p.j),[['the ground is counted as free to move',3*n-2*p.j],['each pin is taken to take one way away',3*(n-1)-p.j],['each bar is taken to move two ways',2*(n-1)-2*p.j],['each pin is taken to take three ways away',3*(n-1)-3*p.j]]); },
  ln:(x,p,r)=>'3('+qs(x)+' − 1) − 2 × '+p.j+' = '+r});
/* three-mark: marks at (0, 0, 0) and (a, 0, 0): r₁² − r₂² = 2ax − a², so x = (r₁² − r₂² + a²) ÷ 2a */
nl('27·mech2.mark',{cite:'the three-mark technique',mk:()=>({a:pick([10,20,40])}),
  say:(p,x,nm)=>'a copying frame has marks at (0, 0, 0) and ('+p.a+', 0, 0) cm, and a point’s squared distance from the first mark is '+nm+' square cm more than from the second; taking one sphere from the other leaves a flat condition: give the point’s x, in cm',
  f:(x,p)=>qpos(x)?G_r27mech2(qd(qa(x,Q(p.a*p.a)),Q(2*p.a))):null,
  w:(x,p)=>W_r27mech2(qd(qa(x,Q(p.a*p.a)),Q(2*p.a)),[['the mark’s own square is left out',qd(x,Q(2*p.a))],['the 2 is forgotten',qd(qa(x,Q(p.a*p.a)),Q(p.a))],['the mark’s square is taken off, not added',qlt(Q(p.a*p.a),x)?qd(qsub(x,Q(p.a*p.a)),Q(2*p.a)):null],['the difference is shared over the mark’s distance alone',qd(x,Q(p.a))]]),
  ln:(x,p,r)=>'2·'+p.a+'·x − '+p.a+'² = '+qs(x)+', x = ('+qs(x)+' + '+(p.a*p.a)+') ÷ '+(2*p.a)+' = '+r});
/* ease-oval: bars a and b at elbow 90° give |det J| = ab, the oval's area over π */
nl('27·mech2.det',{cite:'the ease-oval technique',mk:()=>({b:pick([Q(1,2),Q(2,5),Q(3,4),Q(1,3),Q(2)])}),
  say:(p,x,nm)=>'a two-bar arm has a shoulder bar '+nm+' m long and an elbow bar '+qs(p.b)+' m long, at shoulder angle 0 and elbow angle 90°; its small-move grid J has the shoulder column (−'+qs(p.b)+', the shoulder bar) and the elbow column (−'+qs(p.b)+', 0): give |det J|, the area of its ease oval over π',
  f:(x,p)=>qpos(x)?G_r27mech2(qm(x,p.b)):null,
  w:(x,p)=>W_r27mech2(qm(x,p.b),[['the bar lengths are added',qa(x,p.b)],['the product is halved, as for a triangle',qd(qm(x,p.b),Q(2))],['only the elbow bar is used, squared',qm(p.b,p.b)],['only the shoulder bar is used, squared',qm(x,x)]]),
  ln:(x,p,r)=>'det J = (−'+qs(p.b)+')(0) − (−'+qs(p.b)+')('+qs(x)+') = '+r});
/* ease-oval: the stretches of JJᵀ add to its trace, a² + 2b² at elbow 90° */
nl('27·mech2.trace',{cite:'the ease-oval technique',mk:()=>({b:pick([Q(1,2),Q(2,5),Q(1,3),Q(1),Q(3,2)])}),
  say:(p,x,nm)=>'a two-bar arm at shoulder angle 0 and elbow angle 90°, shoulder bar '+nm+' m and elbow bar '+qs(p.b)+' m, has JJᵀ with twice the elbow bar’s square and the shoulder bar’s square down its middle; give the sum of its two stretches, the trace',
  f:(x,p)=>qpos(x)?G_r27mech2(qa(qm(x,x),qm(Q(2),qm(p.b,p.b)))):null,
  w:(x,p)=>W_r27mech2(qa(qm(x,x),qm(Q(2),qm(p.b,p.b))),[['the elbow bar is counted once, not twice',qa(qm(x,x),qm(p.b,p.b))],['the shoulder bar is counted twice instead',qa(qm(Q(2),qm(x,x)),qm(p.b,p.b))],['the bars are added and then squared',qm(qa(x,p.b),qa(x,p.b))],['the determinant is given, not the trace',qm(x,p.b)]]),
  ln:(x,p,r)=>qs(x)+'² + 2 × '+qs(p.b)+'² = '+r});
/* steadying: a stabiliser allowing a ratio of times 2ⁿ is worth n = log₂ of the ratio stops */
nl('27·mech2.stops',{cite:'the steadying technique',mk:()=>({}),
  say:(p,x,nm)=>'a stabiliser lets a camera be held '+nm+' times as long as the old rule allows; a stop is a factor of two, so its worth is log₂ of that ratio: give its worth in stops',
  f:x=>{ const n=wh(x); if(!(n>=2)||n>1024||(n&(n-1))!==0) return null; return Q(Math.round(Math.log2(n))); },
  w:x=>{ const n=wh(x), k=Math.round(Math.log2(n)); return W_r27mech2(Q(k),[['the ratio of times is taken as the stops',n],['the ratio is halved, as if each stop were two times',n/2],['one stop too many is counted, from 2⁰ as one',k+1],['the stops are counted from 2¹, one short',k-1]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+r});
sd('27·mech2.counts','27·mech2','belt pay-outs, bars, lengths and ratios',()=>pick([pick([40,50,60,80,100]),pick([4,5,6,7,8]),pick([Q(1,2),1,2,3,4,6]),pick([2,4,8,16,32])]));
//@st
const SI_r27mech2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r27mech2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r27mech2(v)&&qf(v)<=99999;
const V_r27mech2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r27mech2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* drive-grid: millimetres a belt pays out to turns of its motor's pulley */
T('27·mech2.pulley','27·mech2','millimetres','turns','the drive-grid technique',
  q=>{ const k=pk([20,40,50,60].filter(k=>OK_r27mech2(qd(q.v,Q(k)))&&qf(q.v)<=6000)); return k?{k}:null; },
  p=>'that is how far a belt of a crossed-belt printer must pay out, and the belt’s motor drives a pulley that pays out '+p.k+' mm a turn: find the turns the motor makes',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r27mech2(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'the pay-out is multiplied by the pulley’s millimetres a turn'],[qd(x,Q(2*p.k)),'the head’s halving is put on the belt too'],[qd(qm(x,Q(2)),Q(p.k)),'the belt is taken to pay out both ways round the pulley'],[x,'each millimetre is taken as one turn']]));
/* coupling: millimetres of parallel offset to radians of bend at each flexing point, over a middle piece m mm long */
T('27·mech2.bend','27·mech2','millimetres','radians','the coupling technique',
  q=>{ const m=pk([10,20,25,40,50,100].filter(m=>qf(q.v)<=m/4&&OK_r27mech2(qd(q.v,Q(m))))); return m?{m}:null; },
  p=>'that is the parallel offset between two shafts, taken by a coupling with two flexing points and a middle piece '+p.m+' mm long between them; each end bends by the offset over the middle length: find that bend in radians',
  (p,x)=>qd(x,Q(p.m)),
  (p,x)=>V_r27mech2(qd(x,Q(p.m)),[[qd(x,Q(2*p.m)),'the offset is shared between the two ends'],[qd(qm(x,Q(2)),Q(p.m)),'both ends’ bends are added into one'],[qm(x,Q(p.m)),'the offset is multiplied by the middle length'],[x,'the offset in millimetres is taken as the bend']]));
/* steadying: millimetres of focal length to the longest safe hand-held time, 2ⁿ ÷ f seconds (not walked back: it goes as one over f) */
T('27·mech2.blur','27·mech2','millimetres','milliseconds','the steadying technique',
  (q,c)=>{ if(qf(q.v)<20||qf(q.v)>800) return null; const n=pk([1,2,3,4].filter(n=>OK_r27mech2(qd(Q(1000*Math.pow(2,n)),q.v)))); return n?{n}:null; },
  p=>'that is the focal length of a lens on a full-size sensor; the old rule holds the hand-held time below 1 over the focal length in seconds, and a stabiliser worth '+p.n+' stop'+(p.n===1?'':'s')+' allows 2 to the power '+p.n+' times that: find the longest safe time in milliseconds',
  (p,x)=>qd(Q(1000*Math.pow(2,p.n)),x),
  (p,x)=>V_r27mech2(qd(Q(1000*Math.pow(2,p.n)),x),[[qd(Q(1000),x),'the stabiliser’s stops are left out'],[qd(Q(1000*(p.n+1)),x),'each stop is taken to add one more rule time, not to double it'],[qd(Q(1000*2*p.n),x),'the stops are doubled, not taken as a power of two'],[qd(Q(1000*Math.pow(2,p.n+1)),x),'one stop too many is counted']]));
/* cable-hang: metres from a mast's foot, in plan, to the cable a winch pays out from a mast top h m above the camera (not walked back) */
T('27·mech2.cable','27·mech2','metres','metres','the cable-hang technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p>200) return null; const d=q.v.p; const h=pk([5,6,8,9,10,12,15,16,18,20,21,24,25,28,30].filter(h=>{ const s=d*d+h*h, u=Math.round(Math.sqrt(s)); return u*u===s; })); return h?{h,d}:null; },
  p=>'that is how far a hung camera is, in plan, from the foot of a mast; the camera hangs '+p.h+' m below the mast top, and the winch pays out exactly the straight distance from the mast top to the camera: find the cable’s length in metres',
  (p,x)=>Q(Math.round(Math.sqrt(p.d*p.d+p.h*p.h))),
  (p,x)=>V_r27mech2(Q(Math.round(Math.sqrt(p.d*p.d+p.h*p.h))),[[Q(p.d+p.h),'the distance in plan and the drop are added'],[x,'the drop is left out, as if the cable lay flat'],[Q(Math.round(Math.sqrt(p.d*p.d+p.h*p.h))+p.h),'the cable is taken down to the mast’s foot and up again'],[Q(2*p.d),'the plan distance is doubled for the far mast']]));
/* leg-length: metres a platform pin is lifted above its floor pin to the leg's length, |p + Rb − a| (not walked back: the case fits the lift) */
T('27·mech2.leg','27·mech2','metres','metres','the leg-length technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.q>2||qf(q.v)>30) return null; const t=qm(q.v,q.v); const o=[[1,1],[2,2],[1,2],[4,4],[3,2],[6,6],[4,8],[3,6],[2,4],[2,1],[6,3],[3,4],[2,3],[1,4],[4,7],[2,6],[6,9],[8,4],[12,4],[6,2],[9,6],[10,2],[5,4],[12,9],[2,10],[6,10],[9,12]].filter(([b,h])=>{ const s=qa(t,Q(b*b+h*h)), u=Math.round(Math.sqrt(s.p)), w=Math.round(Math.sqrt(s.q)); return u*u===s.p&&w*w===s.q&&OK_r27mech2(Q(u,w)); }); const k=pk(o); if(!k) return null; const s=qa(t,Q(k[0]*k[0]+k[1]*k[1])); return {b:k[0],h:k[1],L:Q(Math.round(Math.sqrt(s.p)),Math.round(Math.sqrt(s.q)))}; },
  p=>'that is how far up a six-leg platform’s pose puts one platform pin above its floor pin; the pose also puts it '+p.b+' m across and '+p.h+' m sideways from that floor pin, and the leg must reach straight from one pin to the other: find the leg’s length in metres',
  (p,x)=>p.L,
  (p,x)=>V_r27mech2(p.L,[[qa(x,Q(p.b+p.h)),'the three parts are added, not squared and rooted'],[qa(qm(x,x),Q(p.b*p.b+p.h*p.h)),'the root is not taken'],[x,'the leg is taken to be the lift alone'],[(()=>{ const t=p.b*p.b+p.h*p.h, u=Math.round(Math.sqrt(t)); return u*u===t?Q(u):null; })(),'the lift is left out']]));
//@src
S('27·mech2.s_lens','27·mech2','millimetres','a lens for a picture at dusk',()=>{ const n=pk([50,100,125,200,250,400,500]), w=pk(WHO); return {v:Q(n),story:w+' fits a '+n+' mm lens to a full-size camera for a picture at dusk at '+AT()+'.'}; });
S('27·mech2.s_field','27·mech2','metres','a camera hung over a field',()=>{ const n=pk([12,16,20,24,30,40,45,60]), w=pk(WHO); return {v:Q(n),story:w+' hangs a camera on cables over a playing field at '+AT()+'; in plan it is '+n+' metres from the foot of one mast.'}; });
