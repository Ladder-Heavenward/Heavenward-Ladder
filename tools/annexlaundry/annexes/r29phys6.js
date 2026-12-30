/* 29·phys6 What Can a Spacetime Diagram Settle? (physics, rung 29). Techniques: event-map, steady-push, rigid-push, fix-the-events,
   leftover-turn.
   Numbers from the page: cΔt′ = γ(cΔt − βΔx), so flashes at once 600 m apart are 450 m of light time, 1.5 μs, apart at 0.6c (γ = 1.25);
   turns add, so speeds combine as (β₁ + β₂) ÷ (1 + β₁β₂) and γ = cosh u; ships pushed alike keep their gap L in the start frame, so their
   own gap is γL; the bent square's net turning push FL(1 − 1 ÷ γ²) = FLβ²; a push u then a sideways δw leaves a turn of about ½uδw.
   c = 3 × 10⁸ m/s as the page takes it; speeds 0.6, 0.8, 5/13 and 12/13 of c are chosen where γ is exact; the rest are made-up cases.
   No link: the steady-push trip times need cosh and its undoing by a log, not exact; the rigid push's c² ÷ X and the rim's 2πγ run to
   10⁻¹³ shares or carry π; the diving boat is held in trust on the page. */
//@nl
const W_r29phys6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r29phys6=x=>{ if(!x||!(x.p>0)||!qlt(x,Q(1))) return null; const a=x.q*x.q-x.p*x.p, b=x.q*x.q, ra=Math.round(Math.sqrt(a)), rb=Math.round(Math.sqrt(b)); return ra*ra===a&&rb*rb===b?Q(rb,ra):null; };
/* steady-push and event-map: a speed as a share of c to γ = 1 ÷ √(1 − β²), the cosh of the turn */
nl('29·phys6.gamma',{cite:'the steady-push technique',mk:()=>({}),
  say:(p,x,nm)=>'a ship moves at '+nm+' of the speed of light, so its clock ticks lie on c²t² − x² = c²τ², and γ = dt ÷ dτ = 1 ÷ √(1 − β²): give γ',
  f:x=>G_r29phys6(x),
  w:x=>{ const g=G_r29phys6(x); return g?W_r29phys6(g,[['the root is not taken',qi(qsub(Q(1),qm(x,x)))],['γ is turned over, so the moving clock’s share is given',qi(g)],['β is not squared, so 1 ÷ (1 − β)',qi(qsub(Q(1),x))],['γ is taken as 1 + β², the root and the turning over both missed',qa(Q(1),qm(x,x))],['γ is taken as 1 ÷ β',qi(x)],['γ is taken as 1 + β',qa(Q(1),x)]]):[]; },
  ln:(x,p,r)=>'γ = 1 ÷ √(1 − '+qs(qm(x,x))+') = '+r});
/* steady-push: turns add, so a speed β₁ and a further push of β₂ in the ship's frame make (β₁ + β₂) ÷ (1 + β₁β₂) */
nl('29·phys6.add',{cite:'the steady-push technique',mk:()=>pick([{b:Q(1,2),t:'half of c'},{b:Q(1,3),t:'a third of c'},{b:Q(3,5),t:'0.6 of c'}]),
  say:(p,x,nm)=>'a ship moving at '+nm+' of the speed of light, seen from home, is pushed until it moves at '+p.t+' against the frame it had a moment before; turns add, not speeds, so the speeds combine as (β₁ + β₂) ÷ (1 + β₁β₂): give its new speed from home, as a share of c',
  f:(x,p)=>x&&x.p>0&&qlt(x,Q(1))?qd(qa(x,p.b),qa(Q(1),qm(x,p.b))):null,
  w:(x,p)=>W_r29phys6(qd(qa(x,p.b),qa(Q(1),qm(x,p.b))),[['the speeds are added',qa(x,p.b)],['the product is taken away below, not added',qa(Q(1),qn(qm(x,p.b))).p>0?qd(qa(x,p.b),qa(Q(1),qn(qm(x,p.b)))):null],['the two speeds are averaged',qd(qa(x,p.b),Q(2))],['the speeds are multiplied',qm(x,p.b)]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+qs(p.b)+') ÷ (1 + '+qs(x)+' · '+qs(p.b)+') = '+r});
/* leftover-turn: a push u then a small sideways push δw leave a turn of about ½uδw */
nl('29·phys6.turn',{cite:'the leftover-turn technique',mk:()=>pick([{d:Q(1,2),t:'½'},{d:Q(1,3),t:'⅓'},{d:Q(1,4),t:'¼'}]),
  say:(p,x,nm)=>'an observer is pushed by a turn u = '+nm+' along one line and then by a small sideways turn δw = '+p.t+'; the bracket of two push grids is a turn grid, so the pair equal one push and a turn: give the leftover turn ½uδw, in radians',
  f:(x,p)=>x&&x.p>0&&x.q<=3&&!qlt(Q(1),x)?qm(Q(1,2),qm(x,p.d)):null,
  w:(x,p)=>W_r29phys6(qm(Q(1,2),qm(x,p.d)),[['the half is left off',qm(x,p.d)],['the two turns are added and halved',qm(Q(1,2),qa(x,p.d))],['the sideways turn is given alone',p.d],['the half is put on twice',qm(Q(1,4),qm(x,p.d))],['the first push is given alone',x],['the push is divided by the sideways turn',qm(Q(1,2),qd(x,p.d))]]),
  ln:(x,p,r)=>'½ · '+qs(x)+' · '+qs(p.d)+' = '+r});
sd('29·phys6.speeds','29·phys6','speeds as shares of c and turns',()=>pick([Q(3,5),Q(4,5),Q(5,13),Q(12,13),Q(1,2),Q(1,3),Q(2,3),Q(1)]));
//@st
const D1_r29phys6=v=>{ let f=qf(v); if(!(f>0)) return false; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const OK_r29phys6=v=>!!v&&v.p>0&&nice(v)&&D1_r29phys6(v);
const V_r29phys6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r29phys6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const B_r29phys6=[[Q(3,5),Q(5,4),'0.6'],[Q(4,5),Q(5,3),'0.8'],[Q(5,13),Q(13,12),'5/13'],[Q(12,13),Q(13,5),'12/13']];
/* event-map: metres between two flashes at once on the platform to the microseconds apart for a rider at βc, γβΔx ÷ c */
const OW_r29phys6=(x,b,g)=>[[qd(qm(x,b),Q(300)),'γ is left out'],[qd(qm(x,g),Q(300)),'β is left out'],[qd(x,Q(300)),'the light time across the gap is given'],[qd(qm(x,qm(g,b)),Q(600)),'the half the gap to the middle is used']];
T('29·phys6.order','29·phys6','metres','microseconds','the event-map technique',
  q=>{ const c=pk(B_r29phys6.filter(([b,g])=>{ const r=qd(qm(q.v,qm(g,b)),Q(300)); return OK_r29phys6(r)&&V_r29phys6(r,OW_r29phys6(q.v,b,g)).length===3; })); return c?{b:c[0],g:c[1],t:c[2]}:null; },
  p=>'that is the distance between two lamps on a platform that flash at once in the platform’s frame; a rider passes at '+p.t+' of c, toward the front lamp, so by cΔt′ = γ(cΔt − βΔx) the front flash comes first for the rider by γβΔx ÷ c, with c = 300 m a microsecond: find by how much, in microseconds',
  (p,x)=>qd(qm(x,qm(p.g,p.b)),Q(300)),
  (p,x)=>V_r29phys6(qd(qm(x,qm(p.g,p.b)),Q(300)),OW_r29phys6(x,p.b,p.g)));
/* rigid-push: metres of gap between two ships pushed alike, kept in the start frame, to their own gap γL */
const SW_r29phys6=(x,g)=>[[qd(x,g),'the moving gap is read short, as a moving rod is'],[x,'the gap is taken as the same in every frame'],[qm(x,qm(g,g)),'γ is put in twice']];
T('29·phys6.string','29·phys6','metres','metres','the rigid-push technique',
  q=>{ const c=pk(B_r29phys6.filter(([b,g])=>{ const r=qm(q.v,g); return OK_r29phys6(r)&&V_r29phys6(r,SW_r29phys6(q.v,g)).length===3; })); return c?{g:c[1],t:c[2]}:null; },
  p=>'that is the gap between two ships tied by a string, which start the same steady push at one moment of the starting frame and so keep that gap in it; when they reach '+p.t+' of c a length read from the start frame is their own length over γ: find their own gap in metres',
  (p,x)=>qm(x,p.g),
  (p,x)=>V_r29phys6(qm(x,p.g),SW_r29phys6(x,p.g)));
/* fix-the-events: newton metres each push makes about the pivot at rest to the net turning push seen moving, FLβ² */
const LB_r29phys6=[[Q(3,5),'0.6'],[Q(4,5),'0.8'],[Q(1,2),'half of c']];
const LW_r29phys6=(x,b)=>[[qm(x,b),'β is not squared'],[qa(x,qn(qm(x,qm(b,b)))),'the push across the motion is read short instead of the one along it, 1 − β²'],[x,'one arm’s turning push is taken as the net'],[qm(x,qm(Q(2),qm(b,b))),'both arms are counted as read short']];
T('29·phys6.lever','29·phys6','newton metres of turning push','newton metres of turning push','the fix-the-events technique',
  q=>{ const c=pk(LB_r29phys6.filter(([b])=>{ const r=qm(q.v,qm(b,b)); return OK_r29phys6(r)&&V_r29phys6(r,LW_r29phys6(q.v,b)).length===3; })); return c?{b:c[0],t:c[1]}:null; },
  p=>'that is the turning push FL each of two equal pushes makes on a carpenter’s square pivoted at its corner, each across its arm, so at rest it does not turn; seen from a frame where the square moves along one arm at '+p.t+(p.t==='half of c'?'':' of c')+', that arm’s push reads F ÷ γ and its length L ÷ γ, the other arm’s FL whole: find the net turning push seen, FLβ², in newton metres',
  (p,x)=>qm(x,qm(p.b,p.b)),
  (p,x)=>V_r29phys6(qm(x,qm(p.b,p.b)),LW_r29phys6(x,p.b)));
//@src
S('29·phys6.s_lamps','29·phys6','metres','two lamps on a platform',()=>{ const n=pk([150,300,600,900,1200,1500]), w=pk(WHO); return {v:Q(n),story:w+' paces out the gap between two lamps at the ends of a long platform at '+AT()+': '+n.toLocaleString('en-US')+' metres.'}; });
