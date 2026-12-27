/* 8·bio6 How Do You Time a Thought? (mind and behaviour). Techniques: subtraction, item-step, adding-changes, turning, search, clash,
   stopping, cue, hit-share, readying, switch, gap. Numbers only from the page: 220, 260, 300 ms (stages of 40 ms); 430 to 630 ms at
   40 ms a digit, start 390; blur 60 ms; turning 1000 ms a step of 60 degrees, 60 degrees a second; search steps 0, 25 and 50 ms a
   letter; clash scores of five people, mean 96; going time 500 ms, half-way delay 250 ms; hits 9 in 10 and 3 in 10, 60 points.
   Other steps, rates and delays are said as cases.
   No link: adding-changes reads whether two effects add, a yes or no; cue, readying, switch and gap scores are one more mean less
   another, the subtraction already linked (the stage and stopping stations), with nothing new to compute. */
//@nl
const W3_r08bio6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* item-step: the start time is the time with one item less one item step */
nl('8·bio6.start',{cite:'the item-step technique',mk:()=>({k:pick([30,40,50])}),
  say:(p,x,nm)=>'a memory task takes '+nm+' ms on average with one digit held, and each further digit adds an item step of '+p.k+' ms; give the start time, the time the line gives with no digits, in ms',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k+50&&n<=999?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08bio6(Q(n-p.k),[['the time with one digit is taken as the start time',n],['the item step is added, not taken away',n+p.k],['the item step is taken away twice',n-2*p.k]]); },
  ln:(x,p,r)=>'start time = '+qs(x)+' − '+p.k+' × 1 = '+r});
/* search: when the search stops at the target, an absent target takes twice the step of a present one */
nl('8·bio6.absent',{cite:'the search technique',mk:()=>({}),
  say:(p,x,nm)=>'a search checks the letters on a screen one by one and stops at the target; its step for a present target is '+nm+' ms a letter; give the step for an absent target, in ms a letter',
  f:x=>qpos(x)&&qlt(x,Q(400))?qm(x,Q(2)):null,
  w:x=>W3_r08bio6(qm(x,Q(2)),[['the absent step is taken as half the present one, as if the search stopped halfway',qm(x,Q(1,2))],['the absent target is taken to need the same step',x],['half the present step is added, not the whole',qm(x,Q(3,2))]]),
  ln:(x,p,r)=>'absent step = 2 × '+qs(x)+' = '+r});
/* turning: the turning rate is one over the step per degree, a thousand ms making a second */
nl('8·bio6.rate',{cite:'the turning technique',mk:()=>({}),
  say:(p,x,nm)=>'turning a shape in the mind takes '+nm+' ms more for each degree it is turned; give the turning rate, in degrees a second',
  f:x=>{ if(!qpos(x)) return null; const r=qd(Q(1000),x); return r.p<=999&&r.q<=12&&r.p>=r.q?r:null; },
  w:x=>W3_r08bio6(qd(Q(1000),x),[['the step itself is read as the rate',x],['the thousand ms in a second are forgotten',qd(Q(1),x)],['a second is taken as a hundred ms',qd(Q(100),x)],['the step is multiplied by the thousand, not divided into it',qm(Q(1000),x)]]),
  ln:(x,p,r)=>'rate = 1000 ÷ '+qs(x)+' = '+r});
/* hit-share: the share of hits lost, written in points of hits (hundredths) */
nl('8·bio6.hits',{cite:'the hit-share technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a change between two pictures is spotted on '+nm+' tries in 10 when they follow each other directly, and on '+p.k+' in 10 with a blank screen between; give the hits lost to the blank, in points of hits out of 100',
  f:(x,p)=>{ const n=wh(x); return n&&n<=10&&n>p.k?Q(10*(n-p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08bio6(Q(10*(n-p.k)),[['the tries are taken away but not turned into points',n-p.k],['the hits with the blank are given, not the hits lost',10*p.k],['the plain hits are given as the loss',10*n],['the two shares are added',10*(n+p.k)]]); },
  ln:(x,p,r)=>qs(x)+'/10 − '+p.k+'/10 = '+(wh(x)-p.k)+'/10, that is '+r+' points'});
/* clash: the mean of the people's own clash scores, each clash less match */
nl('8·bio6.clash',{cite:'the clash technique',mk:()=>({n:pick([4,5,6])}),
  say:(p,x,nm)=>p.n+' people each name ink colours with matching and clashing words, and their own clash scores, clash less match, add to '+nm+' ms; give the mean clash score in ms',
  f:(x,p)=>qpos(x)&&qlt(x,Q(3000))?qd(x,Q(p.n)):null,
  w:(x,p)=>W3_r08bio6(qd(x,Q(p.n)),[['the sum is given as the score',x],['one person too few is counted',qd(x,Q(p.n-1))],['one person too many is counted',qd(x,Q(p.n+1))]]),
  ln:(x,p,r)=>'mean = '+qs(x)+' ÷ '+p.n+' = '+r});
sd('8·bio6.times','8·bio6','times, steps and tries',()=>pick([pick([430,470,490,550]),pick([25,40,50,Q(50,3),10,20]),pick([7,8,9,10]),pick([480,500,350,400])]));
//@st
SING['milliseconds']=SING['milliseconds']||'millisecond';
const V3_r08bio6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* subtraction: a task with one stage more than a simpler one, its time less the simpler's is that stage */
T('8·bio6.stage','8·bio6','milliseconds','milliseconds','the subtraction technique',
  (q,c)=>{ const v=qf(q.v); if(q.v.q!==1) return null; const d=pk([220,260,300,430,450,500,600].filter(d=>v-d>=20&&v-d<=400)); return d?{d}:null; },
  p=>'that is the mean time of a task that shares every stage of a simpler task, timed at '+p.d+' milliseconds, and adds one stage after them: find the time of that one stage in milliseconds',
  (p,x)=>qa(x,Q(-p.d)),
  (p,x)=>V3_r08bio6(qa(x,Q(-p.d)),[[qa(x,Q(p.d)),'the two times are added'],[Q(p.d),'the simpler task’s time is given'],[x,'the whole time is taken as the new stage']]),{par:1});
/* item-step: from the start time, each item held adds one item step */
T('8·bio6.items','8·bio6','milliseconds','milliseconds','the item-step technique',
  (q,c)=>{ if(q.v.q!==1||qf(q.v)>800) return null; const k=pk([30,40,50]), n=pk([2,3,4,5,6]); return {k,n}; },
  p=>'that is the start time of a memory task, what its stepped line gives with no digits held, and each digit held adds an item step of '+p.k+' milliseconds: find the mean time with '+p.n+' digits held, in milliseconds',
  (p,x)=>qa(x,Q(p.k*p.n)),
  (p,x)=>V3_r08bio6(qa(x,Q(p.k*p.n)),[[qa(x,Q(p.k)),'one item step is added, not one for each digit'],[qa(x,Q(p.k*(p.n-1))),'the start time is taken as the time with one digit, so one step too few is added'],[Q(p.k*p.n),'the start time is left out'],[qa(x,Q(p.k*(p.n+1))),'one step too many is added']]),{par:1});
/* turning: the extra time to turn a shape, at a turning rate in degrees a second, gives the angle turned */
T('8·bio6.turn','8·bio6','milliseconds','degrees of angle','the turning technique',
  q=>{ const R=pk([60,50,40,90].filter(R=>{ const v=qm(q.v,Q(R,1000)); return nice(v)&&qf(v)>=5&&qf(v)<=180; })); return R?{R}:null; },
  p=>'that is the time a shape takes to be turned in the mind, beyond the time for two views not turned at all, at a turning rate of '+p.R+' degrees a second: find the angle between the two views, in degrees of angle',
  (p,x)=>qm(x,Q(p.R,1000)),
  (p,x)=>V3_r08bio6(qm(x,Q(p.R,1000)),[[qm(x,Q(p.R)),'the milliseconds are taken as seconds'],[qm(x,Q(1000,p.R)),'the time is divided by the rate, not multiplied'],[qm(x,Q(p.R,100)),'a second is taken as a hundred milliseconds']]));
/* stopping: the stopping time is the mean going time less the half-way delay */
T('8·bio6.stop','8·bio6','milliseconds','milliseconds','the stopping technique',
  (q,c)=>{ if(q.v.q!==1) return null; const v=qf(q.v), d=pk([150,200,250,300].filter(d=>v-d>=100&&v-d<=400)); return d?{d}:null; },
  p=>'that is the mean going time of a press to a signal, and a warning tone after the signal stops the press half the time when it comes '+p.d+' milliseconds after it, where going and stopping finish together: find the stopping time in milliseconds',
  (p,x)=>qa(x,Q(-p.d)),
  (p,x)=>V3_r08bio6(qa(x,Q(-p.d)),[[Q(p.d),'the half-way delay is read as the stopping time'],[qa(x,Q(p.d)),'the delay is added to the going time'],[x,'the going time is taken as the stopping time']]),{par:1});
//@src
S('8·bio6.s_press','8·bio6','milliseconds','a button press timed',()=>{ const n=pk([220,260,300,430,500,600]), w=pk(WHO); return {v:Q(n),story:w+' times many presses of a button to a light at '+AT()+': the mean is '+n+' milliseconds.'}; });
S('8·bio6.s_turn','8·bio6','milliseconds','extra time to turn a shape',()=>{ const n=pk([500,1000,1500,2000,3000]), w=pk(WHO); return {v:Q(n),story:w+' times how much longer turned shapes take than unturned ones at '+AT()+': '+n.toLocaleString('en-US')+' milliseconds.'}; });
