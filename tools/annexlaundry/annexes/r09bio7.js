/* 9·bio7 How Small a Difference Can You Notice? (biology). Techniques: half, staircase, two-point, grain, matching, judged-time,
   leak, band, chart. Numbers only from the page: each gap given 20 times (1, 3, 7, 10, 15, 19 “different”s); staircase turns 4, 6, 2,
   6 grams, mean 4.5; two-point thresholds 3, 10, 35, 45 mm; sharpness 1/(1 + E/E₂), E₂ about 2 degrees for letters, a(10) = 1/6;
   fins outward 118 mm for 100 (18%), inward 88 (−12%); held = 0.75 × tone + 0.2 seconds, judged truly at 0.8; band edges
   t ≥ 15s + 10 and t ≤ 25s + 200 milliseconds, s in centimetres.
   No link: the staircase's settling point is the nth root of one half, a root of a non-square that a card cannot give as a fraction
   (its mean of turns is linked instead); the leak technique measures a pull by matching, with no rule that gives a number; the chart
   technique ranks ways of drawing by measured misses, a reading of a table. */
//@nl
const W_r09bio7=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?Q(v0):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* half: the share of times a gap is noticed, the count of “different”s over the times it is given */
nl('9·bio7.share',{cite:'the half technique',mk:()=>({n:pick([20,20,10,12])}),
  say:(p,x,nm)=>'a gap in weight is given '+p.n+' times in a shuffled order and is called “different” '+nm+' time'+(qe(x,Q(1))?'':'s')+': give the share of times it is noticed',
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&k<p.n?Q(k,p.n):null; },
  w:(x,p)=>{ const k=wh(x); return W_r09bio7(Q(k,p.n),[['the “same”s are counted',Q(p.n-k,p.n)],['the “different”s are put over the “same”s',Q(k,p.n-k)],['the count is read as a percent',Q(k,100)],['the count is put over the times plus itself',Q(k,p.n+k)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* staircase: the threshold is the mean of the settings where the track turns */
nl('9·bio7.turns',{cite:'the staircase technique',mk:()=>({a:pick([2,4,6,8]),b:pick([2,4,6]),c:pick([4,6,8,10])}),
  say:(p,x,nm)=>'a staircase’s track turns at gaps of '+nm+', '+p.a+', '+p.b+' and '+p.c+' grams: give the threshold, in grams',
  f:(x,p)=>qpos(x)?qd(qa(x,Q(p.a+p.b+p.c)),Q(4)):null,
  w:(x,p)=>W_r09bio7(qd(qa(x,Q(p.a+p.b+p.c)),Q(4)),[['the first turn is left out',Q(p.a+p.b+p.c,3)],['only the first and last turns are taken',qd(qa(x,Q(p.c)),Q(2))],['the turns are added, not averaged',qa(x,Q(p.a+p.b+p.c))],['the sum is divided by 3',qd(qa(x,Q(p.a+p.b+p.c)),Q(3))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.a+' + '+p.b+' + '+p.c+') ÷ 4 = '+r});
/* two-point: one over the threshold counts touch patches along a line, so the ratio of thresholds compares two places */
nl('9·bio7.twopt',{cite:'the two-point technique',mk:()=>({k:pick([3,3,5,10,2])}),
  say:(p,x,nm)=>'two tips are felt as two half the time at a spread of '+nm+' millimetres on one place of the skin and of '+p.k+' millimetres on another: give how many times as many touch patches lie along a line in the second place',
  f:(x,p)=>qpos(x)&&qlt(Q(p.k),x)?qd(x,Q(p.k)):null,
  w:(x,p)=>W_r09bio7(qd(x,Q(p.k)),[['the thresholds are compared the wrong way up',qd(Q(p.k),x)],['the patches in a square are counted, not along a line',qm(qd(x,Q(p.k)),qd(x,Q(p.k)))],['the thresholds are taken away, not divided',qsub(x,Q(p.k))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
/* grain: sharpness off centre, a share of central sharpness 1/(1 + E/E₂) */
nl('9·bio7.sharp',{cite:'the grain technique',mk:()=>({e:pick([2,2,1,4])}),
  say:(p,x,nm)=>'a target sits '+nm+' degrees off the centre of gaze, and sharpness halves at '+p.e+' degree'+(p.e===1?'':'s')+' off centre: give its sharpness as a share of central sharpness',
  f:(x,p)=>qpos(x)?qi(qa(Q(1),qd(x,Q(p.e)))):null,
  w:(x,p)=>W_r09bio7(qi(qa(Q(1),qd(x,Q(p.e)))),[['the one is left out',qd(Q(p.e),x)],['the angle is multiplied by the halving angle',qi(qa(Q(1),qm(x,Q(p.e))))],['the share lost is given',qd(x,qa(x,Q(p.e)))],['sharpness is taken as halved at every angle off centre',Q(1,2)]]),
  ln:(x,p,r)=>'1 ÷ (1 + '+qs(x)+' ÷ '+p.e+') = '+r});
/* judged-time: the length judged truly, where held = m·tone + b meets the diagonal, b/(1 − m) */
nl('9·bio7.truly',{cite:'the judged-time technique',mk:()=>pick([{m:Q(3,4),ms:'0.75'},{m:Q(1,2),ms:'0.5'},{m:Q(4,5),ms:'0.8'},{m:Q(2,3),ms:'2/3'}]),
  say:(p,x,nm)=>'a fitted line of held time against true tone length has step '+p.ms+' and start '+nm+' seconds: give the tone length judged truly, in seconds',
  f:(x,p)=>qpos(x)?qd(x,qsub(Q(1),p.m)):null,
  w:(x,p)=>W_r09bio7(qd(x,qsub(Q(1),p.m)),[['the start is divided by the step',qd(x,p.m)],['the step is added to 1, not taken off',qd(x,qa(Q(1),p.m))],['the start is multiplied by 1 less the step',qm(x,qsub(Q(1),p.m))]]),
  ln:(x,p,r)=>'x = '+qs(x)+' ÷ (1 − '+p.ms+') = '+r});
sd('9·bio7.settings','9·bio7','counts, turns, spreads and angles',()=>pick([pick([1,3,7,10,15,19]),pick([4,6,2]),pick([10,35,45]),pick([2,4,6,10]),pick([Q(1,5),Q(1,2),Q(1,4)])]));
//@st
const qsub_r09bio7=(a,b)=>qa(a,qm(b,Q(-1)));
const V_r09bio7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* matching: millimetres of a finned line to millimetres of the plain line set to match, the illusion as a percent */
T('9·bio7.match','9·bio7','millimetres','millimetres','the matching technique',
  q=>{ const c=pk([[18,1],[-12,0]].filter(([k])=>nice(qm(q.v,Q(100+k,100)))&&qf(q.v)<=2000)); return c?{k:c[0],out:c[1]}:null; },
  p=>'that is the true length of a line with arrow fins at each end pointing '+(p.out?'outward':'inward')+', which looks '+Math.abs(p.k)+'% '+(p.out?'longer':'shorter')+' than it is: find the plain line a viewer sets to match it, in millimetres',
  (p,x)=>qm(x,Q(100+p.k,100)),
  (p,x)=>V_r09bio7(qm(x,Q(100+p.k,100)),[[qm(x,Q(Math.abs(p.k),100)),'only the size of the illusion is given'],[qa(x,Q(p.k)),'the percent is added as millimetres'],[qm(x,Q(100-p.k,100)),'the sign of the illusion is turned']]));
/* judged-time: seconds of tone to seconds held, on the fitted line held = 0.75 × tone + 0.2 */
T('9·bio7.held','9·bio7','seconds','seconds','the judged-time technique',
  (q,c)=>{ const v=qa(qm(q.v,Q(3,4)),Q(1,5)); return nice(v)&&qf(q.v)<=8?{}:null; },
  ()=>'that is the length of a tone, and one listener’s held times fall on the line held = 0.75 × tone + 0.2 seconds: find the time the button is held, in seconds',
  (p,x)=>qa(qm(x,Q(3,4)),Q(1,5)),
  (p,x)=>V_r09bio7(qa(qm(x,Q(3,4)),Q(1,5)),[[qm(x,Q(3,4)),'the start of the line is left out'],[x,'the hold is taken as exact'],[qa(x,Q(1,5)),'the step of the line is left out']]));
/* band: centimetres of lamp spacing to milliseconds at an edge of the band where one light is seen to jump */
T('9·bio7.band','9·bio7','centimetres','milliseconds','the band technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>40) return null; const e=pk([[15,10,'shortest'],[25,200,'longest']].filter(([m,b])=>nice(qa(qm(q.v,Q(m)),Q(b))))); return e?{m:e[0],b:e[1],s:e[2]}:null; },
  p=>'that is the spacing of two lamps that flash one after the other, and the '+p.s+' time between the flashes that shows one light jumping across is '+p.m+' milliseconds a centimetre of spacing plus '+p.b+': find it in milliseconds',
  (p,x)=>qa(qm(x,Q(p.m)),Q(p.b)),
  (p,x)=>V_r09bio7(qa(qm(x,Q(p.m)),Q(p.b)),[[qm(x,Q(p.m)),'the start of the edge is left out'],[qa(qm(x,Q(p.m)),Q(p.b===10?200:10)),'the other edge’s start is used'],[qa(qm(x,Q(p.m===15?25:15)),Q(p.b)),'the other edge’s step is used']]));
/* grain: degrees of angle off centre to E₂, from one reading of sharpness a, E₂ = E/(1/a − 1) */
T('9·bio7.halfangle','9·bio7','degrees of angle','degrees of angle','the grain technique',
  q=>{ const a=pk([[Q(1,3),'a third'],[Q(1,4),'a quarter'],[Q(1,6),'a sixth'],[Q(2,3),'two thirds']].filter(([a])=>nice(qd(q.v,qsub_r09bio7(qi(a),Q(1))))&&qf(q.v)<=60)); return a?{a:a[0],as:a[1]}:null; },
  p=>'that is how far off the centre of gaze a target sits where its sharpness is measured at '+p.as+' of central sharpness; sharpness off centre is 1/(1 + E/E₂): find E₂, the angle where sharpness is halved, in degrees of angle',
  (p,x)=>qd(x,qsub_r09bio7(qi(p.a),Q(1))),
  (p,x)=>V_r09bio7(qd(x,qsub_r09bio7(qi(p.a),Q(1))),[[qm(x,p.a),'the share is used as the factor'],[qd(x,qa(qi(p.a),Q(1))),'the one is added, not taken off'],[qm(x,qsub_r09bio7(qi(p.a),Q(1))),'the angle is multiplied, not divided'],[qd(x,Q(2)),'the angle is simply halved']]));
//@src
S('9·bio7.s_lamps','9·bio7','centimetres','two flashing lamps',()=>{ const n=pk([2,3,4,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' sets two lamps to flash one after the other at '+AT()+', '+n+' centimetres apart.'}; });
S('9·bio7.s_line','9·bio7','millimetres','a line with fins',()=>{ const n=pk([50,100,150,200,250]), w=pk(WHO); return {v:Q(n),story:w+' draws a line with arrow fins at '+AT()+': it is '+n+' millimetres long.'}; });
S('9·bio7.s_tone','9·bio7','seconds','a tone',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' plays a tone at '+AT()+' lasting '+n+' second'+(n===1?'':'s')+'.'}; });
