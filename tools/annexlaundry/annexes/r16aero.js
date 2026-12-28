/* 16·aero How Do Flaps and Slats Let a Plane Land Slowly? (aircraft, rung 16). Techniques: approach, flap, slat, taper, tip-rise, sweep.
   Numbers only from the page: approach at 1.3 times the stall speed in the landing setting (22.2 to 28.9 m/s); the landing run goes as
   one over the top lift figure; top figures 1.5 none, 1.9 plain, 2.0 split, 2.2 slotted, 2.5 sliding, 2.8 double slotted sliding (made-up
   whole-wing numbers of the usual shape, as the page says); a half wing 5 m out, chord 2 m at the root to 1 m at the tip, 7.5 m² a half;
   lift = q × area × figure; sweep: the air feels about 0.82 of the speed for a typical airliner's lean. Other spans, chords, pressures,
   speeds and leans are made-up cases.
   No link: the slat and tip-rise techniques give no amount to compute on the page (steeper bites and rolling back are not stated as
   numbers); the stall speed itself needs the square root of a non-square, and the twist's mean figure gives ninths of tenths. */
//@st
const V_r16aero=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!nice(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r16aero=a=>a.p/a.q;
/* approach: the stall speed in the landing setting to the approach speed, times 1.3 */
T('16·aero.approach','16·aero','metres a second','metres a second','the approach technique',
  q=>{ const v=qm(q.v,Q(13,10)); return F_r16aero(q.v)>=10&&F_r16aero(q.v)<=90&&nice(v)?{}:null; },
  ()=>'that is a plane’s stall speed with its flaps set for landing, and the final approach is flown at 1.3 times it, leaving a margin of 1.69 in lift: find the approach speed in metres a second',
  (p,x)=>qm(x,Q(13,10)),
  (p,x)=>V_r16aero(qm(x,Q(13,10)),[[qm(x,Q(169,100)),'the lift margin, 1.3 squared, is put on the speed'],[qa(x,Q(13,10)),'1.3 is added to the speed'],[qd(x,Q(13,10)),'the stall speed is divided by 1.3'],[qm(x,Q(3,10)),'only the extra 0.3 is given']]));
/* flap: a landing run with flaps up to the run with flaps down, as one over the top lift figure */
T('16·aero.run','16·aero','metres','metres','the flap technique',
  q=>{ if(F_r16aero(q.v)<50||F_r16aero(q.v)>3000) return null; const c=pk([['a plain flap',Q(19,10)],['a split flap',Q(2)],['a slotted flap',Q(11,5)],['a sliding flap',Q(5,2)],['a double slotted sliding flap',Q(14,5)]].filter(([n,C])=>nice(qm(q.v,qd(Q(3,2),C))))); return c?{n:c[0],C:c[1]}:null; },
  p=>'that is a plane’s landing run with its flaps up and a top lift figure of 1.5; with '+p.n+' fully down the figure is '+qs(p.C)+', and the run goes as one over the top figure: find the landing run with the flap down, in metres',
  (p,x)=>qm(x,qd(Q(3,2),p.C)),
  (p,x)=>V_r16aero(qm(x,qd(Q(3,2),p.C)),[[qm(x,qd(p.C,Q(3,2))),'the figures’ ratio is turned over, so the flap lengthens the run'],[qm(x,qm(qd(Q(3,2),p.C),qd(Q(3,2),p.C))),'the ratio is squared, as if the run went as one over the figure squared'],[qm(x,qsub_r16aero(Q(1),qd(Q(3,2),p.C))),'the cut in the run is given, not the run left']]));
/* taper: a half wing's span to the whole wing's area, the area under a chord that shrinks evenly from root to tip */
T('16·aero.area','16·aero','metres','square metres','the taper technique',
  q=>{ if(F_r16aero(q.v)<2||F_r16aero(q.v)>30) return null; const c=pk([[2,1],[Q(3,2),1],[Q(5,2),1],[3,1],[2,Q(3,2)],[Q(3,2),Q(1,2)]].filter(([r,t])=>nice(qm(q.v,qa(Q(r),Q(t)))))); return c?{r:Q(c[0]),t:Q(c[1])}:null; },
  p=>'that is how far each half of a wing runs out from the body, its chord shrinking evenly from '+qs(p.r)+' m at the root to '+qs(p.t)+' m at the tip; integrate the chord along each half and add both halves: find the whole wing’s area in square metres',
  (p,x)=>qm(x,qa(p.r,p.t)),
  (p,x)=>V_r16aero(qm(x,qa(p.r,p.t)),[[qm(x,qm(Q(2),p.r)),'the taper is ignored, the root chord taken all the way out'],[qm(x,qm(qa(p.r,p.t),Q(1,2))),'only one half of the wing is counted'],[qm(x,qm(Q(2),p.t)),'the tip chord is taken all the way in']]));
/* taper: the lift law, lift = q × area × figure, with the local figure the same everywhere */
T('16·aero.lift','16·aero','square metres','newtons','the taper technique',
  q=>{ if(F_r16aero(q.v)<2||F_r16aero(q.v)>200) return null; const c=pk([].concat(...[300,400,500,600,800].map(d=>[Q(1),Q(3,2),Q(6,5),Q(1,2),Q(4,5)].map(C=>[d,C]))).filter(([d,C])=>{ const v=qm(q.v,qm(Q(d),C)); return nice(v)&&F_r16aero(v)<=60000; })); return c?{d:c[0],C:c[1]}:null; },
  p=>'that is the area of a wing flying where the air’s pressure of motion, half the density times the speed squared, is '+p.d+' pascals, with a local lift figure of '+qs(p.C)+' all along the span: find the lift in newtons',
  (p,x)=>qm(x,qm(Q(p.d),p.C)),
  (p,x)=>V_r16aero(qm(x,qm(Q(p.d),p.C)),[[qm(x,Q(p.d)),'the lift figure is left out'],[qm(x,qm(Q(p.d,2),p.C)),'the half is taken again, though the pressure of motion already holds it'],[qm(x,qm(Q(2*p.d),p.C)),'the area is doubled, as if it were one half of the wing']]));
/* sweep: the flying speed to the part the wing feels, square to its front edge */
T('16·aero.sweep','16·aero','metres a second','metres a second','the sweep technique',
  q=>{ if(F_r16aero(q.v)<20||F_r16aero(q.v)>400) return null; const c=pk([['a typical airliner’s lean',Q(41,50)],['a gentle lean',Q(9,10)],['a steep lean',Q(3,4)],['a lean between',Q(4,5)]].filter(([n,s])=>nice(qm(q.v,s)))); return c?{n:c[0],s:c[1]}:null; },
  p=>'that is the flying speed of a wing whose front edge leans back, and for '+p.n+' a scale drawing gives the part of the speed square to the edge as '+qs(p.s)+' of it; the air feels the wing’s curve only through that part: find the speed the wing feels, in metres a second',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r16aero(qm(x,p.s),[[qm(x,qm(p.s,p.s)),'the share is used twice'],[qd(x,p.s),'the speed is divided by the share'],[qm(x,qsub_r16aero(Q(1),p.s)),'the part along the edge is taken instead']]));
const qsub_r16aero=(a,b)=>qa(a,qn(b));
//@src
S('16·aero.s_stall','16·aero','metres a second','a stall speed with flaps down',()=>{ const n=pk([20,22,24,25,30,40]), w=pk(WHO); return {v:Q(n),story:w+' reads in a light plane’s handbook at '+AT()+' that it stalls at '+n+' metres a second with its flaps set for landing.'}; });
S('16·aero.s_span','16·aero','metres','a tapered wing',()=>{ const n=pk([4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' measures a tapered wing at '+AT()+': each half runs '+n+' metres out from the body.'}; });
