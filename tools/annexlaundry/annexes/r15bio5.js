/* 15·bio5 How Do You Test a Memory? (mind and behaviour, rung 15). Techniques: hit-and-alarm, fan, one-change, life-tally, which-eye,
   halfway, held-count, placing, pass-line. The page's amounts are scores, shares, counts and times read as plain numbers (a speed appears
   only as what a witness guessed), so number links only, no stations. Numbers only from the page: hits 0.80, false alarms 0.10, 0.70;
   15 of 20 ticked the lure; about 0.055 s more for each added fact; practised 0.73, unpractised 0.38 against 0.50; means 65 and 54 km/h,
   spread 12; 800 memories over 75 years in bins of five, about 53 a bin; spells 2.2 and 1.4 s, 0.61; one of two letters, halfway 3/4;
   4 targets, hits 0.9, false alarms 0.2, 3.5 held; 95 s against a mean of 75 and a spread of 20, one spread; catch 0.75 and clear 0.96, lift
   0.71. Other scores, steps, spreads and counts are made-up cases.
   No link: the halfway technique's straight-line placing between two steps is carried by the halfway target only; the pass-line choice
   itself weighs costs, not amounts. */
//@nl
const W_r15bio5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* hit-and-alarm: the corrected score, the hit share less the false-alarm share, in percent */
nl('15·bio5.score',{cite:'the hit-and-alarm technique',mk:()=>({f:pick([10,20,5,15,25,30])}),
  say:(p,x,nm)=>'a listener ticks '+nm+' percent of the heard words on a sheet and '+p.f+' percent of the unheard words with no link to the list; give the corrected score, in percent',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.f&&n<=100?Q(n-p.f):null; },
  w:(x,p)=>W_r15bio5(Q(x.p-p.f),[['the hits alone are taken as the score',x],['the false alarms are added to the hits',x.p+p.f],['the false-alarm share is taken as the score',p.f]]),
  ln:(x,p,r)=>qs(x)+' − '+p.f+' = '+r});
/* fan: each fact tied to a cue adds about the same step to the time of a fact check */
nl('15·bio5.fan',{cite:'the fan technique',mk:()=>({s:pick([55,50,60,40,45])}),
  say:(p,x,nm)=>'fact checks take about '+p.s+' thousandths of a second longer for each fact tied to the cue; give how many thousandths longer a check takes at a fan of '+nm+' than at a fan of 1',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(p.s*(n-1)):null; },
  w:(x,p)=>W_r15bio5(Q(p.s*(x.p-1)),[['the fan is multiplied by the step without taking off the first fact',p.s*x.p],['the step is counted once whatever the fan',p.s],['the step is added to the fan',p.s+x.p]]),
  ln:(x,p,r)=>p.s+' × ('+qs(x)+' − 1) = '+r});
/* one-change: the gap between two coin-chosen groups' means, measured in spreads */
nl('15·bio5.gap',{cite:'the one-change technique',mk:()=>({s:pick([12,10,8,15,20,6])}),
  say:(p,x,nm)=>'two groups chosen by coin saw the same film and were asked with one word changed; their mean answers differ by '+nm+' km/h, each with a spread of '+p.s+' km/h; give the gap in spreads',
  f:(x,p)=>qpos(x)&&qlt(x,Q(3*p.s))?qd(x,Q(p.s)):null,
  w:(x,p)=>W_r15bio5(qd(x,Q(p.s)),[['the gap is multiplied by the spread',qm(x,Q(p.s))],['the spread is divided by the gap',qd(Q(p.s),x)],['the two spreads are added before dividing',qd(x,Q(2*p.s))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+r});
/* life-tally: the even spread, the memories over the five-year bins in the years lived */
nl('15·bio5.even',{cite:'the life-tally technique',mk:()=>({Y:pick([75,60,50,70,40,80,65])}),
  say:(p,x,nm)=>'people who have lived '+p.Y+' years write '+nm+' memories in all, tallied in bins five years wide; give how many each bin would hold if memories were spread evenly over the years',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.Y/5?qd(x,Q(p.Y/5)):null; },
  w:(x,p)=>W_r15bio5(qd(x,Q(p.Y/5)),[['the memories are shared over the years, not the bins',qd(x,Q(p.Y))],['the memories are multiplied by the bins',qm(x,Q(p.Y/5))],['the bins are counted as one too few',p.Y>5?qd(x,Q(p.Y/5-1)):null]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.Y+' ÷ 5) = '+r});
/* which-eye: the share of time one eye wins, its mean spell over both means */
const EC_r15bio5=[Q(7,5),Q(2),Q(1),Q(3),Q(3,2),Q(5,2),Q(1,2),Q(4),Q(5),Q(6),Q(10),Q(9,5),Q(11,5)];
const EY_r15bio5=(x,p)=>{ if(!x||!qpos(x)||!qlt(x,Q(30))) return null; for(let i=0;i<EC_r15bio5.length;i++){ const r=EC_r15bio5[(i+p.r)%EC_r15bio5.length]; if(qd(x,qa(x,r)).q<=12) return r; } return null; };
nl('15·bio5.eye',{cite:'the which-eye technique',mk:()=>({r:rint(0,12)}),
  say:(p,x,nm)=>'in a two-eye viewer the left eye’s spells of winning last '+nm+' s on average and the right eye’s '+qs(EY_r15bio5(x,p)||EC_r15bio5[p.r])+' s; give the share of the time the left eye wins',
  f:(x,p)=>{ const r=EY_r15bio5(x,p); return r?qd(x,qa(x,r)):null; },
  w:(x,p)=>{ const r=EY_r15bio5(x,p); return r?W_r15bio5(qd(x,qa(x,r)),[['the right eye’s share is given',qd(r,qa(x,r))],['one mean is divided by the other',qd(x,r)],['the shares are taken as even',Q(1,2)]]):[]; },
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+qs(EY_r15bio5(x,p))+') = '+r});
/* halfway: the score halfway from chance to perfect when choosing one of n */
nl('15·bio5.half',{cite:'the halfway technique',mk:()=>({}),
  say:(p,x,nm)=>'a display test asks which of '+nm+' letters was flashed, so a pure guesser scores one in '+nm+'; give the share right halfway from that chance score to perfect',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=6?Q(n+1,2*n):null; },
  w:x=>W_r15bio5(Q(x.p+1,2*x.p),[['halfway is taken as one half, whatever the chance',Q(1,2)],['halfway is taken from 0, not from chance',Q(1,2)],['the chance score is given',Q(1,x.p)],['the chance score is added to one half without halving the rest',qa(Q(1,2),Q(1,x.p))]]),
  ln:(x,p,r)=>'1/'+qs(x)+' + ½(1 − 1/'+qs(x)+') = '+r});
/* held-count: targets held, n times hits less false alarms over one less false alarms */
nl('15·bio5.held',{cite:'the held-count technique',mk:()=>pick([{h:Q(9,10),f:Q(1,5)},{h:Q(4,5),f:Q(1,5)},{h:Q(3,4),f:Q(1,2)},{h:Q(7,10),f:Q(2,5)},{h:Q(9,10),f:Q(1,2)},{h:Q(5,6),f:Q(1,3)}]),
  say:(p,x,nm)=>'a viewer tracks '+nm+' targets among moving discs, says yes to a marked target '+qs(p.h)+' of the time and to a non-target '+qs(p.f)+' of the time; give how many targets they truly hold',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=12?qd(qm(x,qsub(p.h,p.f)),qsub(Q(1),p.f)):null; },
  w:(x,p)=>W_r15bio5(qd(qm(x,qsub(p.h,p.f)),qsub(Q(1),p.f)),[['the hit share alone is used, as if no one guessed',qm(x,p.h)],['the false alarms are taken off without the division',qm(x,qsub(p.h,p.f))],['the division is by the hit share',qd(qm(x,qsub(p.h,p.f)),p.h)]]),
  ln:(x,p,r)=>qs(x)+' × ('+qs(p.h)+' − '+qs(p.f)+') ÷ (1 − '+qs(p.f)+') = '+r});
/* placing: a time's standard score, spreads slower than the age group's mean */
const ZC_r15bio5=[{m:75,s:20},{m:60,s:15},{m:90,s:30},{m:50,s:10},{m:80,s:16},{m:30,s:10},{m:40,s:8},{m:20,s:5},{m:120,s:40},{m:12,s:4},{m:100,s:25},{m:150,s:50}];
const Z_r15bio5=(x,p)=>{ if(!x||!qpos(x)) return null; for(let i=0;i<ZC_r15bio5.length;i++){ const c=ZC_r15bio5[(i+p.r)%ZC_r15bio5.length]; if(qlt(Q(c.m),x)&&qlt(x,Q(c.m+3*c.s))) return c; } return null; };
nl('15·bio5.z',{cite:'the placing technique',mk:()=>({r:rint(0,11)}),
  say:(p,x,nm)=>{ const c=Z_r15bio5(x,p)||ZC_r15bio5[p.r]; return 'a pencil test takes '+nm+' seconds; for the person’s age group the norms give a mean of '+c.m+' seconds and a spread of '+c.s+'; give how many spreads slower than the mean the time is'; },
  f:(x,p)=>{ const c=Z_r15bio5(x,p); return c?qd(qsub(x,Q(c.m)),Q(c.s)):null; },
  w:(x,p)=>{ const c=Z_r15bio5(x,p); return c?W_r15bio5(qd(qsub(x,Q(c.m)),Q(c.s)),[['the time is divided by the spread without taking off the mean',qd(x,Q(c.s))],['the gap is divided by the mean',qd(qsub(x,Q(c.m)),Q(c.m))],['the gap is left in seconds',qsub(x,Q(c.m))]]):[]; },
  ln:(x,p,r)=>{ const c=Z_r15bio5(x,p); return '('+qs(x)+' − '+c.m+') ÷ '+c.s+' = '+r; }});
/* pass-line: the lift, the catch share and the clear share less 1, in percent */
nl('15·bio5.lift',{cite:'the pass-line technique',mk:()=>({c:pick([96,87,60,90,80,75])}),
  say:(p,x,nm)=>'at one pass line a screening sheet catches '+nm+' percent of the people with the illness and clears '+p.c+' percent of those without; give the lift, in percent',
  f:(x,p)=>{ const n=wh(x); return n&&n<=100&&n+p.c>100?Q(n+p.c-100):null; },
  w:(x,p)=>W_r15bio5(Q(x.p+p.c-100),[['the 100 is not taken off',x.p+p.c],['the clear share is taken from the catch share',x.p-p.c],['the catch share alone is the lift',x]]),
  ln:(x,p,r)=>qs(x)+' + '+p.c+' − 100 = '+r});
sd('15·bio5.counts','15·bio5','scores, counts and times',()=>pick([pick([80,75,90,70,98,85]),pick([2,3,4,5,6]),pick([800,600,900,450]),pick([95,80,100,110,11,Q(11,5)])]));
