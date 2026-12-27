/* 5·eng19 How Does Friction Drive and Pull? (engineering, rung 5). Techniques: adhesion, press, grip-feed, slip.
   Numbers only from the page: wheels pressing 40 kN at a grip share of a quarter pull at most 10 kN, against 12 kN needed; two side
   wheels squeezed by springs with 15 kN each add 0.25 × 30 = 7.5 kN, 17.5 in all; a platter of 300 mm on a spindle of 10 mm, 30 times,
   33 turns a minute at the platter, 990 at the spindle; a tyre's share 0.3 gripping, 0.2 spinning, 2/3 of the pull. Other presses,
   shares and sizes are stated cases. Every technique linked. */
//@st
const V_r05eng19=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* adhesion: kilonewtons of press to the most pull, the grip share times the press */
T('5·eng19.grip','5·eng19','kilonewtons','kilonewtons','the adhesion technique',
  q=>{ if(qf(q.v)>5000) return null; const s=pk([Q(1,4),Q(1,5),Q(3,10)].filter(s=>nice(qm(q.v,s)))); return s?{s}:null; },
  p=>'that is the press of driving wheels on their rail, and the faces pass at most '+qs(p.s)+' of the press along them before the wheels spin: find the most the wheels can pull, in kilonewtons',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r05eng19(qm(x,p.s),[[x,'the whole press is taken as the pull'],[qd(x,p.s),'the press is divided by the share'],[qm(x,qa(Q(1),qn(p.s))),'the share is taken off the press, not taken of it']]));
/* press: the most pull from weight alone, plus two side wheels squeezed by springs at a quarter share */
T('5·eng19.squeeze','5·eng19','kilonewtons','kilonewtons','the press technique',
  q=>{ if(qf(q.v)>5000||q.v.q>4) return null; return {P:pk([10,15,20,30])}; },
  p=>'that is the most a locomotive’s own weight lets it pull, and on a steep stretch two extra wheels are squeezed onto a middle rail by springs, each with '+p.P+' kilonewtons, at a grip share of 1/4; the springs’ press is not weight: find the most pull with the side wheels, in kilonewtons',
  (p,x)=>qa(x,Q(p.P,2)),
  (p,x)=>V_r05eng19(qa(x,Q(p.P,2)),[[qa(x,Q(p.P,4)),'only one side wheel is counted'],[qa(x,Q(2*p.P)),'the springs’ whole press is added as pull, the share left out'],[x,'the springs are taken to add nothing, since they add no weight']]),{par:1});
/* grip-feed: turns a minute of a big wheel to turns a minute of the small one rubbing on its rim */
T('5·eng19.spindle','5·eng19','turns a minute','turns a minute','the grip-feed technique',
  q=>{ if(qf(q.v)>3000) return null; const c=pk([[300,10],[300,20],[200,10],[150,10],[240,12]].filter(([D,d])=>nice(qm(q.v,Q(D,d)))&&qf(q.v)*D/d<=99999)); return c?{D:c[0],d:c[1]}:null; },
  p=>'that is how fast a platter '+p.D+' mm across turns, driven by a spindle '+p.d+' mm across that rubs on its rim with no slip; their rims move at one speed, so turns times size is the same for both: find the spindle’s turns a minute',
  (p,x)=>qm(x,Q(p.D,p.d)),
  (p,x)=>V_r05eng19(qm(x,Q(p.D,p.d)),[[qm(x,Q(p.d,p.D)),'the small wheel is taken to turn slower, as if turns went with size'],[x,'both wheels are taken to turn alike'],[qa(x,Q(p.D,p.d)),'the size ratio is added, not multiplied']]));
/* slip: the most pull while gripping to the most pull once the wheel spins and the share falls */
T('5·eng19.spin','5·eng19','kilonewtons','kilonewtons','the slip technique',
  q=>{ if(qf(q.v)>5000) return null; const c=pk([[Q(3,10),Q(1,5)],[Q(2,5),Q(3,10)],[Q(1,2),Q(2,5)]].filter(([a,b])=>nice(qm(q.v,qd(b,a))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the most pull of a wheel while its tyre grips at a share of '+qs(p.a)+'; once it spins, the faces slide and the share falls to '+qs(p.b)+': find the most pull while it spins, in kilonewtons',
  (p,x)=>qm(x,qd(p.b,p.a)),
  (p,x)=>V_r05eng19(qm(x,qd(p.b,p.a)),[[qm(x,qd(p.a,p.b)),'the shares are put the wrong way up, as if spinning pulled more'],[x,'a spinning wheel is taken to pull as much as a gripping one'],[qm(x,qd(qa(p.a,qn(p.b)),p.a)),'the pull lost is given, not the pull left']]));
//@src
S('5·eng19.s_press','5·eng19','kilonewtons','driving wheels on a rail',()=>{ const n=pk([20,40,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' reads how hard an engine’s driving wheels press on the rail at '+AT()+': '+n+' kilonewtons.'}; });
S('5·eng19.s_platter','5·eng19','turns a minute','a record player’s platter',()=>{ const n=pk([33,45]), w=pk(WHO); return {v:Q(n),story:w+' times the platter of a record player at '+AT()+': '+n+' turns a minute.'}; });
