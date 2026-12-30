/* 40·comp14 How Do You Test and Measure a Program? (computing, rung 40). Techniques: test-first, rule-table, pairs, run-relation,
   path-count, effort, time-ceiling, roof, stack-chart.
   Numbers only from the page: three conditions give 2 × 2 × 2 = 8 rows, ten give 1024, the strict aim about n + 1 tests; 3 values of
   3 settings, 27 combinations, every pair in 9 runs; arrows less boxes plus 2 (7 − 6 + 2 = 3); N log₂ n for the words (here with n a
   power of 2, so it is exact); weeks least 4, likeliest 6, most 14 give (4 + 4 × 6 + 14)/6 = 7, spread (14 − 4)/6; a loop of at most
   8 turns of test 2 and body 15 costs 8 × (2 + 15) + 2; speed at most min(100, 20 I) thousand million operations a second; draw on
   the pile in 700 samples, shadows above it in 500, so draw's own time is the rest.
   Station: effort's weighted guess, weeks of the likeliest time to weeks of the estimate (added, not multiplied).
   No link: test-first and run-relation say how to test and what a kept or broken law shows, with nothing to count; effort's power
   of 1.05 is not exact. */
//@nl
const W_r40comp14=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* rule-table: n conditions, each true or false, give 2ⁿ rows */
nl('40·comp14.rows',{cite:'the rule-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a rule has '+nm+' conditions, each true or false, and its rule table lists every setting of them with its action; give how many rows the table has',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r40comp14(Q(Math.pow(2,n)),[['the conditions are doubled, not two raised to their number',2*n],['the number of conditions is squared',n*n],['one condition is left out of the power',Math.pow(2,n-1)],['the strict aim’s tests are given',n+1],['each condition is taken to have three settings',Math.pow(3,n)]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* rule-table: the strict aim needs about n + 1 tests, so 2ⁿ − (n + 1) rows go untested */
nl('40·comp14.strict',{cite:'the rule-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a rule has '+nm+' conditions; tests that show each condition changing the outcome alone, the others held fixed, need '+'one base test and one more for each condition: give how many fewer tests that is than one for every row of its table',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)-n-1):null; },
  w:x=>{ const n=wh(x), R=Math.pow(2,n); return W_r40comp14(Q(R-n-1),[['the base test is forgotten',R-n],['the tests are given, not how many fewer',n+1],['the rows are given',R],['the rows are taken as twice the conditions',2*n>n+1?2*n-n-1:null]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' − ('+qs(x)+' + 1) = '+r});
/* pairs: three settings of k values each: every pair of values in k² runs, against k³ combinations */
nl('40·comp14.pairs',{cite:'the pairs technique',mk:()=>({}),
  say:(p,x,nm)=>'a form is tested on three settings of '+nm+' values each, using a table in which each row and each column holds each value once; give how many runs cover every pair of values',
  f:x=>{ const k=wh(x); return k!==null&&k>=2&&k<=31?Q(k*k):null; },
  w:x=>{ const k=wh(x); return W_r40comp14(Q(k*k),[['every combination is run',k*k*k],['each two of the three settings are tested apart',3*k*k],['one run is taken for each value of each setting',3*k],['the pairs are taken as the values doubled',2*k],['one run is taken for each value',k]]); },
  ln:(x,p,r)=>qs(x)+' × '+qs(x)+' = '+r});
/* path-count: arrows less boxes plus 2 */
nl('40·comp14.paths',{cite:'the path-count technique',mk:()=>({b:pick([4,5,6,7,8,9,10,12])}),
  say:(p,x,nm)=>'a routine drawn as a flow chart has '+p.b+' boxes and '+nm+' arrows; give how many paths are needed so that every other path is made from them',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=p.b&&a<=2*p.b+4?Q(a-p.b+2):null; },
  w:(x,p)=>{ const a=wh(x); return W_r40comp14(Q(a-p.b+2),[['boxes less arrows is taken, plus 2',p.b-a+2],['the 2 is left out',a-p.b],['only 1 is added',a-p.b+1],['the arrows are counted as the paths',a],['the boxes are counted as the paths',p.b],['the boxes are added, not taken away',a+p.b+2]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.b+' + 2 = '+r});
/* path-count: the words' size N log₂ n bits, n distinct operations and names a power of 2 */
nl('40·comp14.words',{cite:'the path-count technique',mk:()=>({n:pick([4,8,16])}),
  say:(p,x,nm)=>'a routine has '+p.n+' distinct operations and names in all, used '+nm+' times in all; give its word size in bits, the uses times log₂ of the distinct ones',
  f:(x,p)=>{ const N=wh(x); return N!==null&&N>=2&&N<=240?Q(N*Math.log2(p.n)):null; },
  w:(x,p)=>{ const N=wh(x), l=Math.log2(p.n); return W_r40comp14(Q(N*l),[['the uses are multiplied by the distinct count itself',N*p.n],['the log is taken of the uses, not the distinct ones',null],['the log is added, not multiplied',N+l],['the distinct ones are taken as the size',p.n*l],['the bits of one use are given alone',l],['the uses are added to the distinct ones',N+p.n]]); },
  ln:(x,p,r)=>qs(x)+' × log₂ '+p.n+' = '+qs(x)+' × '+Math.log2(p.n)+' = '+r});
/* effort: the spread of a weighted guess, a sixth of the range from least to most */
nl('40·comp14.spread',{cite:'the effort technique',mk:()=>({a:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a task is guessed at least '+p.a+' weeks and at most '+nm+' weeks; give the spread of the weighted guess in weeks, a sixth of the range',
  f:(x,p)=>{ const b=wh(x); return b!==null&&b>p.a+1&&b<=100?Q(b-p.a,6):null; },
  w:(x,p)=>{ const b=wh(x); return W_r40comp14(Q(b-p.a,6),[['the range is taken as the spread',b-p.a],['the range is halved, not cut in sixths',Q(b-p.a,2)],['the most is divided by six, the least left out',Q(b,6)],['the two are added, not taken away',Q(b+p.a,6)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.a+') ÷ 6 = '+r});
/* time-ceiling: a loop of at most n turns costs n × (test + body) plus a last test */
nl('40·comp14.ceiling',{cite:'the time-ceiling technique',mk:()=>({t:pick([1,2,3]),b:pick([10,15,20])}),
  say:(p,x,nm)=>'a loop runs at most '+nm+' turns, its test costing '+p.t+' '+(p.t===1?'cycle':'cycles')+' and its body at most '+p.b+' cycles; give the loop’s time ceiling in cycles',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n*(p.t+p.b)+p.t<=999?Q(n*(p.t+p.b)+p.t):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp14(Q(n*(p.t+p.b)+p.t),[['the last test, which fails, is left out',n*(p.t+p.b)],['the test is counted only once',n*p.b+p.t],['the body is counted once, the test each turn',n*p.t+p.b+p.t],['one turn too many is counted',(n+1)*(p.t+p.b)+p.t]]); },
  ln:(x,p,r)=>qs(x)+' × ('+p.t+' + '+p.b+') + '+p.t+' = '+r});
/* roof: speed at most the lower of 100 and 20 I, in thousand million operations a second */
nl('40·comp14.roof',{cite:'the roof technique',mk:()=>({}),
  say:(p,x,nm)=>'a machine can do 100 thousand million operations a second, and its memory delivers 20 thousand million bytes a second; a program does '+nm+' operations for each byte it reads: give the most it can do, in thousand millions of operations a second',
  f:x=>qpos(x)&&qlt(x,Q(51))?(qlt(x,Q(5))?qm(x,Q(20)):Q(100)):null,
  w:x=>{ const r=qlt(x,Q(5))?qm(x,Q(20)):Q(100); return W_r40comp14(r,[['the machine’s roof is forgotten',qm(x,Q(20))],['the machine’s peak is taken whatever memory feeds',Q(100)],['the peak is multiplied by the work per byte',qm(x,Q(100))],['the memory rate is divided by the work per byte',qd(Q(20),x)],['the higher of the two is taken',qlt(x,Q(5))?Q(100):qm(x,Q(20))],['the memory rate is taken as the speed',Q(20)],['the work per byte is taken as the speed',x]]); },
  ln:(x,p,r)=>'the lower of 100 and 20 × '+qs(x)+' = '+r});
/* stack-chart: a bar's own time is its width less the widths of the bars on it */
nl('40·comp14.own',{cite:'the stack-chart technique',mk:()=>({c:pick([50,100,150,250,500])}),
  say:(p,x,nm)=>'a sampler finds a routine on the pile of calls in '+nm+' samples, and the routines it calls on it in '+p.c+'; give the samples of the routine’s own time',
  f:(x,p)=>{ const w=wh(x); return w!==null&&w>p.c&&w<=1000?Q(w-p.c):null; },
  w:(x,p)=>{ const w=wh(x); return W_r40comp14(Q(w-p.c),[['the bar’s whole width is taken as its own time',w],['the calls’ samples are taken as its own',p.c],['the calls’ samples are added',w+p.c],['half the width is taken',w%2===0?w/2:null],['only half the calls’ samples are taken off',w-p.c/2]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.c+' = '+r});
sd('40·comp14.counts','40·comp14','conditions, values, arrows, uses and samples',()=>pick([2,3,4,5,6,7,8,9,10,12,16,20,24,700,600,400]));
//@st
const OK_r40comp14=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!nice(v)||v.p/v.q>99999) return false; const T=BigInt(10);
  for(let E=-12;E<=12;E+=3){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r40comp14=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r40comp14(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PE_r40comp14=(x,a,b)=>qd(qa(qa(Q(a),Q(b)),qm(x,Q(4))),Q(6));
const WP_r40comp14=(x,a,b)=>V_r40comp14(PE_r40comp14(x,a,b),[[qd(qa(qa(Q(a),Q(b)),x),Q(3)),'the three times are averaged plainly'],[x,'the likeliest time is taken alone'],[qd(qa(qa(Q(a),Q(b)),qm(x,Q(4))),Q(4)),'the sum is divided by four, not six'],[qd(qa(Q(a),Q(b)),Q(2)),'the least and the most are averaged and the likeliest left out']]);
/* effort: weeks of a task's likeliest time to weeks of its weighted guess (a + 4m + b)/6, the least and most dealt as a case */
T('40·comp14.pert','40·comp14','weeks','weeks','the effort technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<2||qf(q.v)>60) return null; const m=qf(q.v); const cs=[[1,2],[2,3],[2,4],[3,5],[3,6],[4,8],[5,10]].map(([d,e])=>[d*Math.ceil(m/6),e*Math.ceil(m/3)]).map(([d,e])=>[m-d,m+e]).filter(([a,b])=>a>=1&&Number.isInteger(a)&&Number.isInteger(b)&&OK_r40comp14(PE_r40comp14(q.v,a,b))&&WP_r40comp14(q.v,a,b).length===3); const s=pk(cs); return s?{a:s[0],b:s[1]}:null; },
  p=>'that is the likeliest time a task will take, guessed with a least of '+p.a+' weeks and a most of '+p.b+' weeks; the weighted guess counts the likeliest four times against the least and the most and divides by six: find it in weeks',
  (p,x)=>PE_r40comp14(x,p.a,p.b),
  (p,x)=>WP_r40comp14(x,p.a,p.b),{par:1});
//@src
S('40·comp14.s_task','40·comp14','weeks','the likeliest time for one task',()=>{ const n=pk([3,4,5,6,8,9,10,12]), w=pk(WHO); return {v:Q(n),story:w+' guesses the likeliest time for one task of a booking site at '+AT()+': '+n+' weeks.'}; });
