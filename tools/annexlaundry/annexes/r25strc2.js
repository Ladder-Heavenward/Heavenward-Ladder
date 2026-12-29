/* 25·strc2 How Do Vaults and Domes Stand Without Bending? (structural, rung 25). Techniques: relieving, crossed-vault, leaning-course,
   shell-cap, stepped-ring, ring-dam, hinged-frame.
   Numbers only from the page: a leaning brick holds while friction μW sin β and the mud's grip match W cos β (μ 0.6); the down push
   aq/(1 + cos φ) and ring force aq(cos φ − 1/(1 + cos φ)), so at 60° from the crown aq·2/3 down and a pull aq/6 round, at 90° aq down
   and a pull aq round; rings stepped in 0.06 m and rising 0.15 m, height = half-width × rise ÷ step (1.8 m to 4.5 m); a ring dam
   t = pR/σ (R 100 m, σ 5 MPa); a frame's side push qL²/(8s) (5 kN a metre over 12 m: 15 kN with feet at the wall heads, rise 6 m;
   9 kN with feet 4 m down, rise 10 m) and its turning effect at the wall foot, push times height (8 m, 4 m).
   Leans with sine 3/5, 5/13 or 8/17, other dome radii, steps, dam radii, allowed squeezes and spans are made-up cases.
   No link: the relieving technique's sixty-degree triangle has height √3/2 times the span, and the crossed-vault technique's areas
   πr and 4r²(π − 2) hold π, so neither comes out exact. */
//@st
const SI_r25strc2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r25strc2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r25strc2(v);
const qsub_r25strc2=(a,b)=>qa(a,qn(b));
const V_r25strc2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r25strc2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* leaning-course: a brick's weight to the grip its mud must give, W(cos β − μ sin β) */
const LN_r25strc2=[[Q(3,5),Q(4,5),Q(3,5)],[Q(3,5),Q(4,5),Q(1,2)],[Q(5,13),Q(12,13),Q(3,5)],[Q(8,17),Q(15,17),Q(3,5)],[Q(5,13),Q(12,13),Q(1,2)]];
T('25·strc2.lean','25·strc2','newtons','newtons','the leaning-course technique',
  (q,c)=>{ const o=pk(LN_r25strc2.filter(([s,co,m])=>OK_r25strc2(qm(q.v,qsub_r25strc2(co,qm(m,s)))))); return o?{s:o[0],c:o[1],m:o[2]}:null; },
  p=>'that is the weight of a thin brick laid on the leaning face of a vault, tilted back from upright so that sin β = '+qs(p.s)+' and cos β = '+qs(p.c)+'; W sin β presses it into the ring behind, with friction '+qs(p.m)+' times that press, and W cos β tries to slide it: find the grip the wet mud must give, in newtons',
  (p,x)=>qm(x,qsub_r25strc2(p.c,qm(p.m,p.s))),
  (p,x)=>V_r25strc2(qm(x,qsub_r25strc2(p.c,qm(p.m,p.s))),[[qm(x,p.c),'friction is left out'],[qm(x,qsub_r25strc2(p.c,p.s)),'the friction number is left out, the whole press taken off'],[qm(x,qm(p.m,p.s)),'the friction is given, not the grip still needed'],[qm(x,qsub_r25strc2(p.s,qm(p.m,p.c))),'the sine and cosine are swapped']]));
/* shell-cap: the dome's weight on each square metre to the down push or the ring pull, per metre of ring */
const SC_r25strc2=[{w:'the down push across the ring 60° from the crown',f:Q(2,3),d:'aq/(1 + cos φ) with cos φ = 1/2'},{w:'the down push across the ring 90° from the crown, at the base of a half ball',f:Q(1),d:'aq/(1 + cos φ) with cos φ = 0'},
  {w:'the pull round the ring 60° from the crown',f:Q(1,6),d:'the ring force aq(cos φ − 1/(1 + cos φ)) with cos φ = 1/2, a pull'},{w:'the pull round the base ring of a half ball, 90° from the crown',f:Q(1),d:'the ring force aq(cos φ − 1/(1 + cos φ)) with cos φ = 0, a pull'}];
T('25·strc2.cap','25·strc2','kilopascals','kilonewtons a metre','the shell-cap technique',
  q=>{ const o=pk(SC_r25strc2.flatMap(s=>[10,15,20,30,40].map(a=>({...s,a}))).filter(o=>OK_r25strc2(qm(q.v,qm(Q(o.a),o.f))))); return o?o:null; },
  p=>'that is the weight on each square metre of a thin concrete dome, part of a ball of radius '+p.a+' metres; balancing the cap above gives '+p.d+': find '+p.w+', in kilonewtons a metre',
  (p,x)=>qm(x,qm(Q(p.a),p.f)),
  (p,x)=>V_r25strc2(qm(x,qm(Q(p.a),p.f)),[[qm(x,Q(p.a,2)),'the crown’s value aq/2 is used everywhere'],[qd(x,p.f),'the radius is left out'],[qm(x,Q(p.a)),'the cap’s weight aq is taken whole, as if the push stood upright'],[qm(x,qm(Q(p.a),qm(p.f,Q(2)))),'the cap is taken as a whole ball']]));
/* stepped-ring: the hut's inner half-width to its height, rings stepped in s and rising h each */
T('25·strc2.step','25·strc2','metres','metres','the stepped-ring technique',
  q=>{ const o=pk([[15,6],[20,5],[12,4],[15,5],[16,8]].filter(([h,s])=>qf(q.v)<=10&&OK_r25strc2(qm(q.v,Q(h,s))))); return o?{h:o[0],s:o[1]}:null; },
  p=>'that is the inner half-width at the floor of a round stone hut with no mortar and no frame; each ring of flat stones is set '+p.s+' centimetres in from the one below and rises '+p.h+' centimetres, until the rings close: find the hut’s height in metres',
  (p,x)=>qm(x,Q(p.h,p.s)),
  (p,x)=>V_r25strc2(qm(x,Q(p.h,p.s)),[[qm(x,Q(p.s,p.h)),'the step and the rise are swapped'],[x,'the rings are taken to close at a slope of one in one'],[qm(x,Q(100,p.s)),'the number of rings is given, not the height'],[qm(x,Q(2*p.h,p.s)),'the whole width is stepped in from one side']]));
/* ring-dam: the water's push at a level to the dam's thickness there, pR/σ */
T('25·strc2.dam','25·strc2','kilopascals','metres','the ring-dam technique',
  q=>{ const o=pk([[50,5],[100,5],[100,4],[150,6],[60,4],[120,6]].filter(([R,s])=>qf(q.v)<=1200&&OK_r25strc2(qd(qm(q.v,Q(R)),Q(1000*s))))); return o?{R:o[0],s:o[1]}:null; },
  p=>'that is the water’s push on a curved dam at one level; the dam is part of a ring of radius '+p.R+' metres, which carries pR as a squeeze into the rock, and the concrete may be squeezed to '+p.s+' megapascals: find the thickness there, pR/σ, in metres',
  (p,x)=>qd(qm(x,Q(p.R)),Q(1000*p.s)),
  (p,x)=>V_r25strc2(qd(qm(x,Q(p.R)),Q(1000*p.s)),[[qd(qm(x,Q(p.R)),Q(p.s)),'the megapascals are not turned into kilopascals'],[qd(qm(x,Q(p.R)),Q(2000*p.s)),'the ball’s rule pR/(2σ) is used for a ring'],[qd(x,Q(1000*p.s)),'the radius is left out'],[qd(qm(x,Q(p.R)),Q(1000000*p.s)),'the megapascals are turned into pascals while the push stays in kilopascals']]));
/* hinged-frame: the roof's load a metre of span to the side push on a wall, qL²/(8s), s the rise from the frame's feet */
T('25·strc2.frame','25·strc2','kilonewtons a metre','kilonewtons','the hinged-frame technique',
  q=>{ const o=pk([[12,6,'at the wall heads'],[12,10,'on posts 4 m down the walls'],[10,5,'at the wall heads'],[8,4,'at the wall heads'],[16,8,'at the wall heads'],[16,10,'on posts down the walls']].filter(([L,s])=>qf(q.v)<=100&&OK_r25strc2(qm(q.v,Q(L*L,8*s))))); return o?{L:o[0],s:o[1],at:o[2]}:null; },
  p=>'that is the even load a metre of span on a tieless timber roof frame '+p.L+' metres wide, traced as an arch hinged at its feet, '+p.at+', and at its top, '+p.s+' metres above its feet; its side push is qL²/(8s): find the push on each wall in kilonewtons',
  (p,x)=>qm(x,Q(p.L*p.L,8*p.s)),
  (p,x)=>V_r25strc2(qm(x,Q(p.L*p.L,8*p.s)),[[qm(x,Q(p.L,8*p.s)),'the span is not squared'],[qm(x,Q(p.L*p.L,p.s)),'the 8 is left out'],[qm(x,Q(p.L,2)),'the half load on each foot, which acts down, is given'],[qm(x,Q(p.L*p.L,4*p.s)),'4 is used for 8']]));
/* hinged-frame: the side push to its turning effect about the wall's foot, push times the height it acts at */
T('25·strc2.foot','25·strc2','kilonewtons','kilonewton metres of turning','the hinged-frame technique',
  q=>{ const h=pk([4,8,6,5].filter(h=>OK_r25strc2(qm(q.v,Q(h))))); return h?{h}:null; },
  p=>'that is the side push a roof frame puts on a wall, acting '+p.h+' metres above the wall’s foot; its turning effect about the foot is the push times that height: find it in kilonewton metres',
  (p,x)=>qm(x,Q(p.h)),
  (p,x)=>V_r25strc2(qm(x,Q(p.h)),[[qd(x,Q(p.h)),'the push is divided by the height'],[qm(x,Q(p.h,2)),'the push is taken to act halfway up'],[qa(x,Q(p.h)),'the height is added to the push']]));
//@src
S('25·strc2.s_dome','25·strc2','kilopascals','a thin concrete dome',()=>{ const n=pk([2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' weighs a sample of a thin concrete dome’s shell at '+AT()+': it lays '+n+' kilopascals on its own face.'}; });
S('25·strc2.s_roof','25·strc2','kilonewtons a metre','a timber hall roof',()=>{ const n=pk([3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' sums the load on a timber hall roof at '+AT()+': '+n+' kilonewtons a metre of span.'}; });
