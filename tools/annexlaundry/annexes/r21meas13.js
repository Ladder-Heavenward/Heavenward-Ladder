/* 21·meas13 How Does a Telescope Measure the Sky? (measuring instruments, rung 21). Techniques: opening, bending-mirror, centre,
   picture-rule, crossing, joined-telescope, path-keeper, stepped-grating, ruler-of-lines. Numbers only from the page: blur λ/D for a
   slit, 1.22 λ/D round; air cells about 100 mm; tilt = spot slide over focus distance (0.002 mm over 4 mm), step = tilt × patch (0.3 mm),
   150 nm, mirror push half of it, 75 nm; counts 200, 600, 400, centre (−200 + 400)/1200 cell; spread over √N; ξ = ax − by, η = bx + ay;
   15 cos δ seconds of arc each second, 15 cos 60° = 7.5; wash-out at B = λ/2s, 600 nm; move on the sensor tan θ × v/c × focus distance;
   200/√4000 for many lines. Other widths, slides, focus distances, counts, rules, timings, waves, speeds and line counts are cases.
   No link of its own for the opening’s blur in seconds of arc (206 265 and 1.22 make it inexact) nor for the path-keeper’s rate (the
   earth’s turning rate 7.3 × 10⁻⁵ is rounded). */
//@nl
const W3_r21meas13=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!sm(v)||!(v.p>0)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const R_r21meas13=v=>v&&sm(v)&&v.p>0?v:null;
/* opening: a telescope wider than an air cell: the air's blur is D over the cell's width times the opening's (both as wave over width) */
nl('21·meas13.air',{cite:'the opening technique',mk:()=>({r:pick([Q(1,10),Q(1,20),Q(1,5)])}),
  say:(p,x,nm)=>'a telescope is '+nm+' metres wide and the air over it bends light alike in cells '+qs(p.r)+' m across; taking each blur as the wavelength over its width, give how many times the air’s blur is the opening’s',
  f:(x,p)=>qpos(x)?R_r21meas13(qd(x,p.r)):null,
  w:(x,p)=>W3_r21meas13(qd(x,p.r),[['the widths are multiplied, not divided',qm(x,p.r)],['the widths are squared, as if areas set the blur',qm(qd(x,p.r),qd(x,p.r))],['the round opening’s 1.22 is put on one side only',qm(qd(x,p.r),Q(61,50))]]),
  ln:(x,p,r)=>'(λ ÷ '+qs(p.r)+') ÷ (λ ÷ '+qs(x)+') = '+qs(x)+' ÷ '+qs(p.r)+' = '+r});
/* centre: the count-weighted mean place of three cells at −1, 0 and +1, in a cell's width of sky */
nl('21·meas13.centre',{cite:'the centre technique',mk:()=>pick([[200,600,400],[100,400,300],[300,600,500],[200,400,400],[100,200,300],[300,300,400],[100,600,300]]),
  say:(p,x,nm)=>'after the sky is taken off, a star’s row of three cells, each '+nm+' thousandths of a second of arc wide, holds '+p[0]+', '+p[1]+' and '+p[2]+' counts from left to right; give its centre, in thousandths of a second of arc right of the middle cell’s',
  f:(x,p)=>qpos(x)?R_r21meas13(qm(x,Q(p[2]-p[0],p[0]+p[1]+p[2]))):null,
  w:(x,p)=>W3_r21meas13(qm(x,Q(p[2]-p[0],p[0]+p[1]+p[2])),[['the sum is divided by the centre cell’s count only',qm(x,Q(p[2]-p[0],p[1]))],['the centre cell’s count is left out of the bottom',qm(x,Q(p[2]-p[0],p[0]+p[2]))],['the left cell is counted on the right’s side',qm(x,Q(p[2]+p[0],p[0]+p[1]+p[2]))],['the answer is left in cells',Q(p[2]-p[0],p[0]+p[1]+p[2])]]),
  ln:(x,p,r)=>'(−'+p[0]+' + 0 + '+p[2]+') ÷ '+(p[0]+p[1]+p[2])+' × '+qs(x)+' = '+r});
/* centre: the scatter of the mean of N counts is one count's spread over √N */
nl('21·meas13.mean',{cite:'the centre technique',mk:()=>({n:pick([2,3,4,5,10])}),
  say:(p,x,nm)=>'each count of light from a star lands with a spread of '+nm+' thousandths of a second of arc about its true centre, and '+(p.n*p.n)+' counts are taken; give the spread of their mean, in thousandths of a second of arc',
  f:(x,p)=>qpos(x)?R_r21meas13(qd(x,Q(p.n))):null,
  w:(x,p)=>W3_r21meas13(qd(x,Q(p.n)),[['the spread is divided by the count, not its root',qd(x,Q(p.n*p.n))],['counting longer is taken to change nothing',x],['the spreads are taken to add',qm(x,Q(p.n))]]),
  ln:(x,p,r)=>qs(x)+' ÷ √'+(p.n*p.n)+' = '+qs(x)+' ÷ '+p.n+' = '+r});
/* picture-rule: the eastward place of a star from its cells, ξ = a x − b y */
nl('21·meas13.rule',{cite:'the picture-rule technique',mk:()=>pick([[Q(3,4),Q(1,4),4],[Q(4,5),Q(1,5),10],[Q(3,4),Q(1,4),8],[Q(4,5),Q(1,5),5],[Q(1,2),Q(1,10),10]]),
  say:(p,x,nm)=>'a picture rule, fitted on reference stars, sends a star '+nm+' cells right of the origin star and '+p[2]+' cells up to '+qs(p[0])+' times the first less '+qs(p[1])+' times the second, in seconds of arc east; give the star’s place east, in seconds of arc',
  f:(x,p)=>qpos(x)?R_r21meas13(qsub(qm(p[0],x),qm(p[1],Q(p[2])))):null,
  w:(x,p)=>W3_r21meas13(qsub(qm(p[0],x),qm(p[1],Q(p[2]))),[['the turn’s part is added, not taken off',qa(qm(p[0],x),qm(p[1],Q(p[2])))],['the turn is left out',qm(p[0],x)],['the scale and turn are swapped',qsub(qm(p[1],x),qm(p[0],Q(p[2])))],['the north rule, b x + a y, is used',qa(qm(p[1],x),qm(p[0],Q(p[2])))]]),
  ln:(x,p,r)=>'ξ = '+qs(p[0])+' × '+qs(x)+' − '+qs(p[1])+' × '+p[2]+' = '+r});
/* crossing: a timing in seconds to a place along the turn, 15 cos δ seconds of arc each second */
nl('21·meas13.cross',{cite:'the crossing technique',mk:()=>pick([[Q(1),'on the sky’s equator'],[Q(1,2),'60° from the sky’s equator'],[Q(4,5),'at a turn from the sky’s equator whose cosine is 4/5'],[Q(3,5),'at a turn from the sky’s equator whose cosine is 3/5']]),
  say:(p,x,nm)=>'two stars '+p[1]+' cross a fixed telescope’s middle wire '+nm+' seconds apart by a clock keeping the sky’s time; the sky turns 15 cos δ seconds of arc each second there: give how far apart they are along the turn, in seconds of arc',
  f:(x,p)=>qpos(x)?R_r21meas13(qm(x,qm(Q(15),p[0]))):null,
  w:(x,p)=>W3_r21meas13(qm(x,qm(Q(15),p[0])),[['the cosine is left out, as if on the equator',qm(x,Q(15))],['the 15 is divided by the cosine',qd(qm(x,Q(15)),p[0])],['the 15 is left out',qm(x,p[0])],['the sine of the turn is used for its cosine',qe(p[0],Q(4,5))?qm(x,Q(9)):qe(p[0],Q(3,5))?qm(x,Q(12)):null]]),
  ln:(x,p,r)=>qs(x)+' × 15 × '+qs(p[0])+' = '+r});
/* joined-telescope: equal pair s nanoradians apart washes the bands out at a gap λ/2s (λ in nanometres gives metres) */
nl('21·meas13.wash',{cite:'the joined-telescope technique',mk:()=>({l:pick([600,500,400,800])}),
  say:(p,x,nm)=>'two joined telescopes look at a pair of equal stars '+nm+' billionths of a radian apart in light of '+p.l+' nm; give the joining gap at which the bands first wash out, in metres',
  f:(x,p)=>qpos(x)?R_r21meas13(qd(Q(p.l),qm(Q(2),x))):null,
  w:(x,p)=>W3_r21meas13(qd(Q(p.l),qm(Q(2),x)),[['the band spacing’s rule, λ over the angle, is used without the 2',qd(Q(p.l),x)],['the round disc’s 1.22 is used for a pair',qd(qm(Q(p.l),Q(61,50)),x)],['the gap is halved twice',qd(Q(p.l),qm(Q(4),x))]]),
  ln:(x,p,r)=>'B = λ ÷ 2s = '+p.l+' ÷ (2 × '+qs(x)+') = '+r});
sd('21·meas13.counts','21·meas13','widths, counts, spreads and timings',()=>pick([pick([2,4,8,10]),pick([400,600,800,500,1000]),pick([6,30,60,120,600]),pick([20,40,100,400]),pick([2,4,6,10]),pick([30,50,60,100,150])]));
//@st
const OK_r21meas13=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; if(v.q<=12&&v.p<=60000) return true; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21meas13=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21meas13(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r21meas13=(q,cs,F,W,u)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>OK_r21meas13(F(p,q.v),u)&&W(p,q.v).length>=3); return ok.length?pk(ok):null; };
const QF_r21meas13=v=>v.p/v.q;
/* bending-mirror: a tiny lens's spot slide to the step of the light's front across its patch, slide over focus distance times patch */
const F_r21meas13_step=(p,x)=>qm(x,qd(qm(Q(1000),p.w),Q(p.F))),
  W_r21meas13_step=(p,x)=>V_r21meas13(F_r21meas13_step(p,x),'nanometres',[[qm(x,qd(Q(1000),Q(p.F))),'the tilt is given, the patch’s width left out'],[qm(x,qd(qm(Q(1000),Q(p.F)),p.w)),'the focus distance and the patch are swapped'],[qm(x,qd(p.w,Q(p.F))),'micrometres are taken as nanometres']]);
T('21·meas13.step','21·meas13','micrometres','nanometres','the bending-mirror technique',
  q=>q&&q.v&&QF_r21meas13(q.v)<=100?P_r21meas13(q,[[4,Q(3,10)],[5,Q(1,2)],[3,Q(3,10)],[6,Q(3,10)],[4,Q(1,2)],[5,Q(1,5)]].map(([F,w])=>({F,w})),F_r21meas13_step,W_r21meas13_step,'nanometres'):null,
  p=>'that is how far a tiny lens’s spot slides on a telescope’s light sensor; the lens’s focus distance is '+p.F+' mm, so the tilt is the slide over it, and its patch of the beam is '+qs(p.w)+' mm wide: find the step of the light’s front across the patch in nanometres',
  F_r21meas13_step,W_r21meas13_step);
/* bending-mirror: the step of the light's front to the mirror's push, half of it */
const F_r21meas13_push=(p,x)=>qd(x,Q(2)),
  W_r21meas13_push=(p,x)=>V_r21meas13(F_r21meas13_push(p,x),'nanometres',[[x,'the mirror is pushed by the whole step'],[qm(x,Q(2)),'the step is doubled instead of halved'],[qd(x,Q(4)),'the step is halved twice']]);
T('21·meas13.push','21·meas13','nanometres','nanometres','the bending-mirror technique',
  q=>q&&q.v&&QF_r21meas13(q.v)>=1&&QF_r21meas13(q.v)<=10000?P_r21meas13(q,[{}],F_r21meas13_push,W_r21meas13_push,'nanometres'):null,
  ()=>'that is the step in the light’s front a bendable mirror must undo over one patch, and a reflection doubles any push of the mirror: find the push in nanometres',
  F_r21meas13_push,W_r21meas13_push);
/* stepped-grating: a speed along the line to the line's move on the sensor, tan θ × v/c × focus distance */
const F_r21meas13_grate=(p,x)=>qm(x,qd(qm(Q(10*p.t),p.F),Q(3))),
  W_r21meas13_grate=(p,x)=>V_r21meas13(F_r21meas13_grate(p,x),'nanometres',[[qm(x,qd(qm(Q(10),p.F),Q(3))),'the steepness tan θ is left out'],[qm(x,qd(qm(Q(10),p.F),Q(3*p.t))),'the move is divided by tan θ'],[qm(x,qd(qm(Q(p.t),p.F),Q(3))),'light’s speed is taken as three thousand million metres a second']]);
T('21·meas13.grate','21·meas13','metres a second','nanometres','the stepped-grating technique',
  q=>q&&q.v&&QF_r21meas13(q.v)<=3000?P_r21meas13(q,[[4,Q(1)],[3,Q(1)],[2,Q(3,2)],[4,Q(3,2)],[3,Q(2)],[4,Q(3)]].map(([t,F])=>({t,F})),F_r21meas13_grate,W_r21meas13_grate,'nanometres'):null,
  p=>'that is a star’s speed along the line of sight, and a stepped grating at tan θ = '+p.t+' spreads its colours into a camera of focus distance '+qs(p.F)+' m; each line moves by tan θ times the speed over light’s 300 million metres a second, times the focus distance: find the move on the sensor in nanometres',
  F_r21meas13_grate,W_r21meas13_grate);
/* ruler-of-lines: one line's scatter to the scatter of the mean of N lines, over √N */
const F_r21meas13_lines=(p,x)=>qd(x,Q(p.n)),
  W_r21meas13_lines=(p,x)=>V_r21meas13(F_r21meas13_lines(p,x),'metres a second',[[qd(x,Q(p.n*p.n)),'the scatter is divided by the number of lines, not its root'],[x,'more lines are taken to change nothing'],[qm(x,Q(p.n)),'the scatters are taken to add']]);
T('21·meas13.lines','21·meas13','metres a second','metres a second','the ruler-of-lines technique',
  q=>q&&q.v&&QF_r21meas13(q.v)<=5000?P_r21meas13(q,[2,4,5,10,20,50,100].map(n=>({n})),F_r21meas13_lines,W_r21meas13_lines,'metres a second'):null,
  p=>'that is the scatter of the speed read from one line of a star’s spectrum, and '+(p.n*p.n).toLocaleString('en-US')+' lines are measured alike, each against lines of known wavelength laid over the starlight: find the scatter of their mean in metres a second',
  F_r21meas13_lines,W_r21meas13_lines);
//@src
S('21·meas13.s_slide','21·meas13','micrometres','a spot on a light sensor',()=>{ const n=pk([1,2,2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' watches one tiny lens’s spot on a telescope’s light sensor at '+AT()+': the air slides it '+n+' micrometres.'}; });
S('21·meas13.s_swing','21·meas13','metres a second','a star swung by a planet',()=>{ const n=pk([3,6,12,15,30]), w=pk(WHO); return {v:Q(n),story:w+' looks for a planet round a star at '+AT()+': it would swing the star toward us at '+n+' metres a second.'}; });
