/* 14·space2 How Does a Rover Cross Rough Ground? (spacecraft, rung 14). Techniques: climbing, corner-steering, rover-wheel, seen-slip,
   crushing-leg, landing-stance, soft-floor. Numbers only from the page: six wheels each carrying a sixth on level ground; a patch 0.4 m wide
   and 0.15 m long; track 2.8 m with the balance point 1 m up, tipping past half the track over the height; slip as the shortfall over the
   rim distance (15.7 m rolled, 9.4 m seen); a lander at 2 m/s, the comb's force the energy over the stroke (0.2 or 0.4 m), one leg sized
   for nearly all of it; mud carrying about five times its strength (5,000 Pa). Other patches, slips, strokes and heights are made-up cases.
   No link: the climbing technique (a rock about as tall as a wheel is across) takes no sum beyond the sixth shared to each wheel, which is
   linked; the corner-steering and landing-stance techniques share one tipping sum, linked once. */
//@nl
const W_r14space2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* corner-steering and landing-stance: the cross-slope, a rise per metre across, that tips a rover or lander: half the track over the height */
nl('14·space2.tip',{cite:'the corner-steering technique',mk:()=>({h:pick([Q(1),Q(1,2),Q(3,4),Q(3,2),Q(2),Q(6,5)])}),
  say:(p,x,nm)=>'a rover’s wheels stand '+nm+' m apart across its track, and its balance point is '+qs(p.h)+' m up; give the rise for each metre across of the cross-slope that would tip it',
  f:(x,p)=>qpos(x)&&qlt(x,Q(40))?qd(x,qm(Q(2),p.h)):null,
  w:(x,p)=>W_r14space2(qd(x,qm(Q(2),p.h)),[['the whole track is used, not half',qd(x,p.h)],['the share is turned over, height over half the track',qd(qm(Q(2),p.h),x)],['the height is left out',qd(x,Q(2))]]),
  ln:(x,p,r)=>'('+qs(x)+' ÷ 2) ÷ '+qs(p.h)+' = '+r});
/* seen-slip: the slip from what the rims rolled and the distance the cameras see, in percent */
nl('14·space2.slip',{cite:'the seen-slip technique',mk:()=>({f:pick([Q(3,5),Q(1,2),Q(4,5),Q(3,4),Q(9,10),Q(2,3)])}),
  say:(p,x,nm)=>'a rover’s rims roll '+nm+' m in a drive, and its cameras see it move '+(x&&x.q>=1?qs(qm(x,p.f))+' m':qs(p.f)+' of that')+'; give its slip, the shortfall over what the rims rolled, in percent',
  f:(x,p)=>qpos(x)&&qlt(x,Q(500))?qm(qsub(Q(1),p.f),Q(100)):null,
  w:(x,p)=>W_r14space2(qm(qsub(Q(1),p.f),Q(100)),[['the seen share is given, not the shortfall',qm(p.f,Q(100))],['the shortfall is taken over the seen distance',qm(qd(qsub(Q(1),p.f),p.f),Q(100))],['the shortfall in metres is given as the percent',qm(x,qsub(Q(1),p.f))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+qs(qm(x,p.f))+') ÷ '+qs(x)+' × 100 = '+r});
sd('14·space2.sizes','14·space2','tracks and rolled distances in metres',()=>pick([Q(14,5),Q(2),Q(3),Q(4),Q(10),Q(15),Q(20),Q(5,2)]));
//@st
const SI_r14space2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r14space2=v=>nice(v)&&SI_r14space2(v);
const V_r14space2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r14space2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* climbing: a rover's weight to the load on each of its six wheels on level ground */
T('14·space2.wheel','14·space2','newtons','newtons','the climbing technique',
  q=>OK_r14space2(qd(q.v,Q(6)))?{}:null,
  ()=>'that is the weight of a six-wheeled rover on a rocker and bogie, standing on level ground, where the beams share the weight evenly among the wheels: find the load on each wheel, in newtons',
  (p,x)=>qd(x,Q(6)),
  (p,x)=>V_r14space2(qd(x,Q(6)),[[qd(x,Q(4)),'only the four steering corner wheels are counted'],[qd(x,Q(3)),'one side’s three wheels are taken to carry it all'],[qm(x,Q(6)),'the weight is multiplied by the six wheels']]));
/* rover-wheel: a wheel's load to the push on the soil under it, in kilopascals */
T('14·space2.sink','14·space2','newtons','kilopascals','the rover-wheel technique',
  q=>{ const c=pk([[Q(2,5),Q(3,20)],[Q(3,10),Q(1,10)],[Q(1,2),Q(1,5)],[Q(2,5),Q(1,4)],[Q(1,4),Q(1,5)],[Q(1,2),Q(1,10)]].filter(c=>OK_r14space2(qd(q.v,qm(Q(1000),qm(c[0],c[1])))))); return c?{w:c[0],l:c[1]}:null; },
  p=>'that is the load on one wheel of a rover, and the wheel touches loose ground in a patch '+String(p.w.p/p.w.q)+' m wide and '+String(p.l.p/p.l.q)+' m long; the push on the soil is the load over the patch: find it in kilopascals',
  (p,x)=>qd(x,qm(Q(1000),qm(p.w,p.l))),
  (p,x)=>V_r14space2(qd(x,qm(Q(1000),qm(p.w,p.l))),[[qd(x,qm(p.w,p.l)),'the pascals are given as kilopascals'],[qd(x,qm(Q(1000),p.w)),'only the width is used, as if the patch were a metre long'],[qd(x,qm(Q(1000),qa(p.w,p.l))),'the width and length are added, not multiplied'],[qm(x,qm(p.w,p.l)),'the load is multiplied by the patch']]));
/* soft-floor: the ground's strength to the push it carries before tracks sink, about five times */
T('14·space2.mud','14·space2','kilopascals','kilopascals','the soft-floor technique',
  q=>OK_r14space2(qm(q.v,Q(5)))&&qf(q.v)<=200?{}:null,
  ()=>'that is the strength of soft ground, and ground carries about five times its strength before the tracks or wheels on it push it aside and sink: find the push it carries, in kilopascals',
  (p,x)=>qm(x,Q(5)),
  (p,x)=>V_r14space2(qm(x,Q(5)),[[x,'the strength is taken as the push it carries'],[qd(x,Q(5)),'the strength is divided by five'],[qa(x,Q(5)),'five is added to the strength']]));
/* seen-slip: the distance the rims rolled to the distance the rover truly moves at a given slip */
T('14·space2.seen','14·space2','metres','metres','the seen-slip technique',
  q=>{ const s=pk([Q(2,5),Q(1,5),Q(1,4),Q(1,10),Q(3,10),Q(1,2)].filter(s=>OK_r14space2(qm(q.v,qa(Q(1),qn(s))))&&qf(q.v)<=2000)); return s?{s}:null; },
  p=>'that is how far a rover’s rims roll in a drive, and its slip, the shortfall over what the rims roll, is '+(p.s.p*100/p.s.q)+' percent: find the distance its cameras see it move, in metres',
  (p,x)=>qm(x,qa(Q(1),qn(p.s))),
  (p,x)=>V_r14space2(qm(x,qa(Q(1),qn(p.s))),[[qm(x,p.s),'the shortfall is given, not the distance moved'],[qd(x,qa(Q(1),qn(p.s))),'the rolled distance is divided by the share moved'],[qm(x,qa(Q(1),p.s)),'the slip is added to the rolled distance']]));
/* crushing-leg: a lander's energy of motion at touch-down, half the mass times the speed squared */
T('14·space2.touch','14·space2','kilograms','joules','the crushing-leg technique',
  q=>{ const v=pk([Q(1),Q(2),Q(3),Q(3,2)].filter(v=>OK_r14space2(qm(q.v,qd(qm(v,v),Q(2))))&&qf(q.v)<=20000)); return v?{v}:null; },
  p=>'that is the mass of a lander that shuts its engine off and touches down at '+String(p.v.p/p.v.q)+' m/s: find its energy of motion, half the mass times the speed squared, in joules',
  (p,x)=>qm(x,qd(qm(p.v,p.v),Q(2))),
  (p,x)=>V_r14space2(qm(x,qd(qm(p.v,p.v),Q(2))),[[qm(x,qm(p.v,p.v)),'the half is left out'],[qm(x,qd(p.v,Q(2))),'the speed is not squared'],[qm(x,p.v),'the mass is multiplied by the speed alone']]));
/* crushing-leg: the energy a leg's comb must take to its crushing force, the energy over the stroke */
T('14·space2.crush','14·space2','joules','newtons','the crushing-leg technique',
  q=>{ const s=pk([Q(1,5),Q(2,5),Q(1,4),Q(1,2),Q(3,10)].filter(s=>OK_r14space2(qd(q.v,s)))); return s?{s}:null; },
  p=>'that is the energy a landing leg’s comb must take up, crushing at a nearly steady force through a stroke of '+String(p.s.p/p.s.q)+' m, and one leg may land first and take nearly all of it: find the crushing force, in newtons',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r14space2(qd(x,p.s),[[qm(x,p.s),'the energy is multiplied by the stroke'],[qd(x,qm(Q(4),p.s)),'the energy is shared over the four legs'],[qd(x,qm(Q(100),p.s)),'the stroke is put in centimetres']]));
//@src
S('14·space2.s_weight','14·space2','newtons','a rover’s weight',()=>{ const n=pk([3340,3000,1800,2400,1470]), w=pk(WHO); return {v:Q(n),story:w+' works out a rover’s weight where it will drive, at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
S('14·space2.s_lander','14·space2','kilograms','a lander’s mass',()=>{ const n=pk([2000,1000,1500,800,1200]), w=pk(WHO); return {v:Q(n),story:w+' weighs a lander before its fuel goes in, at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
S('14·space2.s_roll','14·space2','metres','a planned drive',()=>{ const n=pk([10,20,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' plans a rover’s drive at '+AT()+': the rims are to roll '+n+' metres.'}; });
