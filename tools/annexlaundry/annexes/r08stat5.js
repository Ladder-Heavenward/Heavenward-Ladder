/* 8·stat5 Did You Really Taste the Difference? (statistics, rung 8). Techniques: forced-choice, count, coin, odd-one, threshold, leak,
   share-of-time, four-cell. Numbers only from the page: chance scores one in two, three and four; 2¹⁰ = 1024 sheets, 1 + 10 with nine or
   more right of ten; 3⁶ = 729 sheets, 6 × 2 = 12 with five of six right; 4⁸ sheets, a look after three right passes 4⁵; twenty testers at
   one in twenty, about one passes by guessing; strengths in steps of one ratio, the threshold at the root of the product; 60 s of a
   five-minute test, 9,600 turns in eight hours. The steps of a quarter and a ninth in the threshold link are made-up cases (whole roots).
   No link: the coin technique (whether tries are tosses of their own is a judgement on the plan, not an amount) and the four-cell
   technique (its count needs two choosing numbers at once, well past three-digit answers for any table the page draws). */
//@nl
const W3_r08stat5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const TK_r08stat5={2:'which of two holds the difference',3:'the odd one of three',4:'the hidden picture among four'};
/* forced-choice: a pure guesser's expected right answers, the tries times the chance score */
nl('8·stat5.chance',{cite:'the forced-choice technique',mk:()=>({m:pick([2,3,4])}),
  say:(p,x,nm)=>'a taster makes '+nm+' blind tries, each asking '+TK_r08stat5[p.m]+'; give how many a pure guesser gets right on average',
  f:(x,p)=>{ const n=wh(x); return n>=2&&n<=999?Q(n,p.m):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08stat5(Q(n,p.m),[['the chance score is taken as one half whatever the task',Q(n,2)],['the wrong answers are counted',Q(n*(p.m-1),p.m)],['the chance is taken as one in '+(p.m+1),Q(n,p.m+1)],['every try is taken as a hit',n]]); },
  ln:(x,p,r)=>qs(x)+' × 1/'+p.m+' = '+r});
/* count: the guess sheets for n tries with m answers each, mⁿ */
nl('8·stat5.sheets',{cite:'the count technique',mk:()=>({m:pick([2,2,3,4])}),
  say:(p,x,nm)=>'a test has '+nm+' blind tries, each asking '+TK_r08stat5[p.m]+'; give how many guess sheets there are, each a way of filling in every answer',
  f:(x,p)=>{ const n=wh(x); if(!(n>=1)||n>12) return null; const r=Math.pow(p.m,n); return r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08stat5(Q(Math.pow(p.m,n)),[['the answers are multiplied by the tries',p.m*n],['the power is turned round',Math.pow(n,p.m)],['only the wrong answers are counted for each try',Math.pow(p.m-1,n)],['the sheets are doubled once per try whatever the answers',p.m===2?null:Math.pow(2,n)]]); },
  ln:(x,p,r)=>p.m+' to the power '+qs(x)+' = '+r});
/* odd-one: guess sheets with all but one right, n × (m − 1) */
nl('8·stat5.allbut',{cite:'the odd-one technique',mk:()=>({m:pick([2,3,4])}),
  say:(p,x,nm)=>'a panel of '+nm+' tasters each get one try at '+TK_r08stat5[p.m]+'; give how many guess sheets have every taster right but one',
  f:(x,p)=>{ const n=wh(x); return n>=2&&n*(p.m-1)<=999?Q(n*(p.m-1)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08stat5(Q(n*(p.m-1)),[['the one wrong taster is chosen but given only one wrong pick',n],['the wrong taster is given every pick, right ones too',n*p.m],['the choice of which taster is wrong is left out',p.m-1],['every taster is given the wrong picks',Math.pow(p.m-1,n)]]); },
  ln:(x,p,r)=>'choose the wrong taster, '+qs(x)+' ways, times '+(p.m-1)+' wrong pick'+(p.m===2?'':'s')+' = '+r});
/* threshold: strengths in steps of one ratio r²; the threshold dilution is the root of the product, r times the weakest right */
nl('8·stat5.thresh',{cite:'the threshold technique',mk:()=>({r:pick([2,3])}),
  say:(p,x,nm)=>'a row of bottles grows weaker in steps of '+p.r*p.r+' times, and the weakest a taster picks right from there up is diluted '+nm+' times, the one below it '+p.r*p.r+' times more; give the threshold as a dilution, the square root of the product of the two',
  f:(x,p)=>{ const n=wh(x); return n>=2&&n*p.r<=999?Q(n*p.r):null; },
  w:(x,p)=>{ const n=wh(x), k=p.r*p.r; return W3_r08stat5(Q(n*p.r),[['halfway between the two is taken',Q(n*(1+k),2)],['the weaker bottle is taken',n*k],['the weakest picked right is taken',n],['a lone lucky hit lower down is taken, one step further',n*k*k]]); },
  ln:(x,p,r)=>'√('+qs(x)+' × '+qs(x)+' × '+p.r*p.r+') = '+qs(x)+' × '+p.r+' = '+r});
/* leak: of n testers each at a one-in-twenty line, n ÷ 20 pass by guessing alone */
nl('8·stat5.unreported',{cite:'the leak technique',mk:()=>({}),
  say:(p,x,nm)=>'a claim is tested by '+nm+' testers, each with the one-in-twenty line, and only the passing ones write up; give about how many pass by guessing alone',
  f:x=>{ const n=wh(x); return n>=20&&n%20===0&&n<=19980?Q(n/20):null; },
  w:x=>{ const n=wh(x); return W3_r08stat5(Q(n/20),[['the line is read as one in ten',n/10],['the testers that miss are counted',n*19/20],['one is taken to pass whatever the count',n===20?null:1],['the line is read as one in a hundred',n%100===0?n/100:null]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 20 = '+r});
/* leak: a look after three right of n tries at one in four lets 4ⁿ⁻³ sheets pass there */
nl('8·stat5.look',{cite:'the leak technique',mk:()=>({}),
  say:(p,x,nm)=>'a test has '+nm+' sessions, each naming one picture of four, and the tester also looks after the first three and stops if all three are right; give how many guess sheets pass at that look',
  f:x=>{ const n=wh(x); return n>=4&&n<=7?Q(Math.pow(4,n-3)):null; },
  w:x=>{ const n=wh(x); return W3_r08stat5(Q(Math.pow(4,n-3)),[['only the three looked at are counted, as one sheet',1],['the sessions after the look are given three ways each, the wrong picks',Math.pow(3,n-3)],['the sessions looked at are given the power',Math.pow(4,3)],['every sheet is taken to pass',Math.pow(4,n)]]); },
  ln:(x,p,r)=>'three right, then anything: 4 to the power ('+qs(x)+' − 3) = '+r});
sd('8·stat5.counts','8·stat5','tries, tasters and dilutions',()=>pick([pick([6,8,10,12]),pick([3,4,5,6,7]),pick([20,40,60,100,200,400]),pick([20,40,100]),pick([16,32,64,128])]));
//@st
const V3_r08stat5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>1000||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* share-of-time: seconds on the open arms of a test of T minutes to percent of the test */
T('8·stat5.share','8·stat5','seconds','percent','the share-of-time technique',
  q=>{ if(!(q.v.p>0)) return null; const t=pk([5,10].filter(t=>qf(q.v)<=60*t&&nice(qd(q.v,Q(60*t,100))))); return t?{t}:null; },
  p=>'that is the time a mouse spends on the open arms of a raised walkway in a test of '+p.t+' minutes: find it as a percent of the test',
  (p,x)=>qd(x,Q(60*p.t,100)),
  (p,x)=>V3_r08stat5(qd(x,Q(60*p.t,100)),[[qd(x,Q(p.t,100)),'the seconds are taken as minutes'],[qd(x,Q(60*p.t)),'the share is left as a fraction, not a percent'],[qd(x,Q(60,100)),'the test is taken as one minute']]));
/* share-of-time: wheel turns over a night of h hours to turns a minute */
T('8·stat5.wheel','8·stat5','turns','turns a minute','the share-of-time technique',
  q=>{ if(!(q.v.p>0)) return null; const h=pk([6,8,10,12].filter(h=>nice(qd(q.v,Q(60*h))))); return h?{h}:null; },
  p=>'those are the turns of a hamster’s wheel over a night of '+p.h+' hours, scored as a rate: find the turns a minute',
  (p,x)=>qd(x,Q(60*p.h)),
  (p,x)=>V3_r08stat5(qd(x,Q(60*p.h)),[[qd(x,Q(p.h)),'the turns an hour are given'],[qd(x,Q(60)),'the hours are forgotten, as if the night were one hour'],[qd(x,Q(100*p.h)),'an hour is taken as a hundred minutes']]));
//@src
S('8·stat5.s_arm','8·stat5','seconds','a mouse on a raised walkway',()=>{ const n=pk([30,45,60,90,120,150]), w=pk(WHO); return {v:Q(n),story:w+' watches a mouse on a raised walkway at '+AT()+': it spends '+n+' seconds on the open arms.'}; });
S('8·stat5.s_wheel','8·stat5','turns','a hamster’s wheel overnight',()=>{ const n=pk([4800,7200,9600,14400]), w=pk(WHO); return {v:Q(n),story:w+' counts the turns of a hamster’s wheel overnight at '+AT()+': '+n.toLocaleString('en-US')+' turns.'}; });
