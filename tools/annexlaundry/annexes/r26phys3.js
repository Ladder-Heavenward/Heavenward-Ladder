/* 26·phys3 Why Do Some Things Start Shaking on Their Own? (physics, rung 26). Techniques: falling-rub, in-step-heat, joined-pace,
   feeding-loop, cone-sway, settling-size, run-off-and-reset, spin-tuned.
   Numbers from the page: m = 1 g, rubbing falling 0.1 N for each metre a second of slip, b = −50 a second, a factor e every 20 ms;
   the gauze best a quarter of the way up a 1 m tube; paces split 3 Hz either side, throbbing 6 times a second; a gas pocket making the
   line 4 times as soft, 18 Hz to 9 Hz; the sway's wavelength fixed by the cones (16.3 m), pace V over it; the buzzer settles at size 2
   from A²/2 = A⁴/8; four times the current gives twice the firing rate; l = R/4 for twice a turn, R = 40 mm, l = 10 mm.
   Made-up cases are said as cases (other slopes of the rubbing, other wavelengths, other softenings). */
//@nl
const W_r26phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const R_r26phys3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* settling-size: x″ − ε(1 − x²/c)x′ + x = 0 settles where A²/2 = A⁴/(8c), at A = 2√c */
nl('26·phys3.settle',{cite:'the settling-size technique',mk:()=>({}),
  say:(p,x,nm)=>'a buzzer obeys x″ − ε(1 − x²/c)x′ + x = 0 with a small ε and c = '+nm+', a brake negative at small sizes and positive at large ones; over one swing x = A cos t the average of x′² is A²/2 and of x²x′² is A⁴/8: balance gain and loss and give the size A it settles at',
  f:x=>{ const r=R_r26phys3(x); return r?qm(Q(2),r):null; },
  w:x=>{ const r=R_r26phys3(x); return W_r26phys3(qm(Q(2),r),[['the size is taken where the brake turns, √c',r],['the square of the size is given, not the size',qm(Q(4),x)],['the size is taken to keep its start, read as c itself',x]]); },
  ln:(x,p,r)=>'A²/2 = A⁴/(8·'+qs(x)+'): A² = 4 · '+qs(x)+', A = '+r});
/* run-off-and-reset: the firing rate √I/π goes as the root of the current past the edge */
nl('26·phys3.fire',{cite:'the run-off-and-reset technique',mk:()=>({}),
  say:(p,x,nm)=>'a cell obeying v′ = v² + I just above its edge has its current past the edge made '+nm+' times as large; it fires at the rate √I/π: give how many times as fast it fires',
  f:x=>qe(x,Q(1))?null:R_r26phys3(x),
  w:x=>{ const r=R_r26phys3(x); return W_r26phys3(r,[['the rate is taken to grow in step with the current',x],['the period is given, which shrinks by the root',r?qd(Q(1),r):null],['the rate is taken to grow as the square of the current',qm(x,x)]]); },
  ln:(x,p,r)=>'rate ∝ √I: √'+qs(x)+' = '+r});
sd('26·phys3.squares','26·phys3','squares and current ratios',()=>pick([1,4,9,16,25,36,49,64,Q(1,4),Q(4,9),Q(9,4),Q(1,9),Q(25,4)]));
//@st
const SI_r26phys3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r26phys3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26phys3(v);
const V_r26phys3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r26phys3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* falling-rub: grams under the bow to milliseconds for a wobble to grow by e; b = −s/(2m), 1/|b| = 2m/s, 2g/s in ms */
const RS_r26phys3=[[Q(1,10),'0.1'],[Q(1,5),'0.2'],[Q(1,2),'0.5'],[Q(1,20),'0.05']];
const WR_r26phys3=(x,s)=>V_r26phys3(qd(qm(x,Q(2)),s[0]),[[qd(x,s[0]),'the 2 of 2b is forgotten'],[qd(x,qm(Q(2),s[0])),'the 2 is put below instead of on top'],[qm(qm(x,Q(2)),s[0]),'the mass is multiplied by the slope, not divided']]);
T('26·phys3.rub','26·phys3','grams','milliseconds','the falling-rub technique',
  q=>{ const v=qf(q.v); if(v<0.1||v>50) return null; const s=pk(RS_r26phys3.filter(s=>OK_r26phys3(qd(qm(q.v,Q(2)),s[0]))&&qf(q.v)*2/qf(s[0])<=999&&WR_r26phys3(q.v,s).length===3)); return s?{s}:null; },
  p=>'that is the mass of the bit of a string under a bow, taken as a mass on a spring, and near the bow’s speed the rubbing falls by '+p.s[1]+' newtons for each metre a second of slip, so the brake is negative, b = −(the fall)/(2m), and a wobble grows by a factor e in each 1/|b|: find that time in milliseconds',
  (p,x)=>qd(qm(x,Q(2)),p.s[0]),
  (p,x)=>WR_r26phys3(x,p.s));
/* in-step-heat: a tube's length to the best place for the gauze, a quarter of the way up */
const WH_r26phys3=x=>V_r26phys3(qm(x,Q(1,4)),[[qm(x,Q(1,2)),'the middle is taken, where the pressure swing is largest'],[qm(x,Q(3,4)),'the gauze is put a quarter down from the top, where heat damps the note'],[qm(x,Q(1,8)),'the quarter is taken of the lower half only']]);
T('26·phys3.gauze','26·phys3','centimetres','centimetres','the in-step-heat technique',
  q=>{ const v=qf(q.v); if(v<8||v>400) return null; return OK_r26phys3(qm(q.v,Q(1,4)))&&WH_r26phys3(q.v).length===3?{}:null; },
  ()=>'that is the length of an upright tube open at both ends with air rising through it; a hot gauze gives heat that follows the air’s speed a little late, and on average it feeds the note most where sin 2kx is largest, with k = π over the length: find how far up from the bottom the gauze should sit, in centimetres',
  (p,x)=>qm(x,Q(1,4)),
  (p,x)=>WH_r26phys3(x));
/* joined-pace: the split either side of the shared note to the throbs a second, the gap between the two shared paces */
const WJ_r26phys3=x=>V_r26phys3(qm(x,Q(2)),[[x,'the split on one side is taken as the throb'],[qm(x,Q(1,2)),'the split is halved, as if it were the whole gap'],[qm(x,Q(4)),'each side is counted twice']]);
T('26·phys3.throb','26·phys3','hertz','hertz','the joined-pace technique',
  q=>{ const v=qf(q.v); if(v<0.5||v>200) return null; return OK_r26phys3(qm(q.v,Q(2)))&&WJ_r26phys3(q.v).length===3?{}:null; },
  ()=>'that is how far each shared pace sits from the note of a string joined to an instrument’s body at nearly its own pace, one above and one below; the two paces sound together and swell and fade at their difference: find how many times a second the note throbs, in hertz',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>WJ_r26phys3(x));
/* feeding-loop: a liquid line's pace to its pace with a gas pocket making it s times as soft, f/√s */
const FS_r26phys3=[[4,2],[9,3],[16,4],[25,5]];
const WF_r26phys3=(x,s)=>V_r26phys3(qd(x,Q(s[1])),[[qd(x,Q(s[0])),'the root is forgotten'],[qm(x,Q(s[1])),'the softer line is taken to swing faster'],[qm(x,Q(s[0])),'the softness is taken as a stiffness and the root forgotten']]);
T('26·phys3.pocket','26·phys3','hertz','hertz','the feeding-loop technique',
  q=>{ const v=qf(q.v); if(v<1||v>500) return null; const s=pk(FS_r26phys3.filter(s=>OK_r26phys3(qd(q.v,Q(s[1])))&&WF_r26phys3(q.v,s).length===3)); return s?{s}:null; },
  p=>'that is the own pace of the liquid in a rocket’s long fuel line; a pocket of gas at the pump inlet adds its softness to the line’s so that the line is '+p.s[0]+' times as soft, and the pace goes as the root of the stiffness over the mass: find the line’s new pace in hertz',
  (p,x)=>qd(x,Q(p.s[1])),
  (p,x)=>WF_r26phys3(x,p.s));
/* cone-sway: the speed along the track to the sway's pace, V over a wavelength fixed by the cones */
const WC_r26phys3=(x,W)=>V_r26phys3(qd(x,Q(W)),[[qm(x,Q(W)),'the speed is multiplied by the wavelength'],[qd(Q(W),x),'the wavelength over the speed is given, the time of one sway'],[qd(qm(x,Q(2)),Q(W)),'a wavelength is taken as half a sway']]);
T('26·phys3.sway','26·phys3','metres a second','hertz','the cone-sway technique',
  q=>{ const v=qf(q.v); if(v<2||v>150) return null; const W=pk([12,15,16,20,24,25].filter(W=>OK_r26phys3(qd(q.v,Q(W)))&&WC_r26phys3(q.v,W).length===3)); return W?{W}:null; },
  p=>'that is the speed of a wheelset on straight track; its coned treads make it snake as a steady swing whose wavelength is fixed by their shape, '+p.W+' m here, the same at every speed: find the sway’s pace in hertz',
  (p,x)=>qd(x,Q(p.W)),
  (p,x)=>WC_r26phys3(x,p.W));
/* spin-tuned: the pivot's radius to the length of a pendulum tuned to n times a turn, l = R/n² */
const WT_r26phys3=(x,n)=>V_r26phys3(qd(x,Q(n*n)),[[qd(x,Q(n)),'the root is forgotten, so the radius is divided by n'],[qm(x,Q(n*n)),'the radius is multiplied by n², not divided'],[qm(x,Q(n)),'the pace is taken as Ω√(l/R), upside down, and the square forgotten']]);
T('26·phys3.tune','26·phys3','millimetres','millimetres','the spin-tuned technique',
  q=>{ const v=qf(q.v); if(v<4||v>600) return null; const n=pk([2,3,4].filter(n=>OK_r26phys3(qd(q.v,Q(n*n)))&&WT_r26phys3(q.v,n).length===3)); return n?{n}:null; },
  p=>'that is the radius at which a small pendulum is pivoted on a turning shaft’s carrier; spinning with it, the pendulum feels Ω²R in place of g, so its pace is Ω√(R/l), and it should be tuned to pushes that come '+(p.n===2?'twice':p.n===3?'three times':'four times')+' a turn: find its length in millimetres',
  (p,x)=>qd(x,Q(p.n*p.n)),
  (p,x)=>WT_r26phys3(x,p.n));
//@src
S('26·phys3.s_string','26·phys3','grams','a bowed string',()=>{ const n=pk([1,2,3,5]), w=pk(WHO); return {v:Q(n),story:w+' takes the bit of a bowed string under the bow at '+AT()+' as a small mass on a spring: '+n+' gram'+(n===1?'':'s')+'.'}; });
S('26·phys3.s_line','26·phys3','hertz','a fuel line’s pace',()=>{ const n=pk([18,20,24,30,36,40]), w=pk(WHO); return {v:Q(n),story:w+' measures the own pace of the liquid in a long fuel line at '+AT()+': '+n+' hertz.'}; });
S('26·phys3.s_pivot','26·phys3','millimetres','a pendulum on a shaft',()=>{ const n=pk([36,40,48,60,72,80]), w=pk(WHO); return {v:Q(n),story:w+' marks where a small pendulum will hang on an engine’s shaft at '+AT()+': '+n+' mm from the axis.'}; });
S('26·phys3.s_train','26·phys3','metres a second','a train on straight track',()=>{ const n=pk([20,30,40,48,60]), w=pk(WHO); return {v:Q(n),story:w+' times a train on straight track at '+AT()+': '+n+' metres a second.'}; });
