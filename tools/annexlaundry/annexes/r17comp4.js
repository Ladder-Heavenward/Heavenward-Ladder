/* 17·comp4 Can Every Repeating Task Meet Its Deadline? (computing, rung 17). Techniques: soonest-deadline, shorter-period, frame-table,
   density, busiest-stretch. Numbers only from the page: tasks of 2 in 5 and 4 in 7 milliseconds (shares 2/5 and 4/7, long cycle 35);
   10 in 25, 8 in 50, 5 in 100 (long cycle 100, frame test 2f − gcd(f, T) ≤ T, f = 20 fails for 25, f = 25 passes); shops every 2, 4, 8, 8
   days (density 1), every 3, 5, 7 rounded down to 2, 4, 4; energy s³ × t (6 units in 2 s at speed 3 costs 54); a stretch’s load is its
   work over its length (4 units in [2, 4] gives 2). Other periods, times and speeds are made-up cases.
   No link: the shorter-period technique’s bound n(2^(1/n) − 1) is not a rational number past n = 1, and its limit is ln 2. */
//@nl
const W_r17comp4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r17comp4=(a,b)=>b?G_r17comp4(b,a%b):a;
/* soonest-deadline: a task's share is its running time over its period */
nl('17·comp4.share',{cite:'the soonest-deadline technique',mk:()=>({T:pick([4,5,6,7,8,10,12])}),
  say:(p,x,nm)=>'a repeating task takes '+nm+' milliseconds to run and comes round every '+p.T+' milliseconds; give its share of the machine',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.T))?qd(x,Q(p.T)):null,
  w:(x,p)=>W_r17comp4(qd(x,Q(p.T)),[['the period is put over the running time',qd(Q(p.T),x)],['the idle share is given, the period less the running time over the period',qd(qsub(Q(p.T),x),Q(p.T))],['the running time is put over the gap between runs',qd(x,qsub(Q(p.T),x))],['the running time is multiplied by the period',qm(x,Q(p.T))]]),
  ln:(x,p,r)=>'share = running time ÷ period = '+qs(x)+' ÷ '+p.T+' = '+r});
/* soonest-deadline: shares add; the rule works exactly when the total is at most 1 */
nl('17·comp4.total',{cite:'the soonest-deadline technique',mk:()=>pick([{c:2,T:5},{c:4,T:7},{c:1,T:3},{c:1,T:4},{c:3,T:10},{c:1,T:6}]),
  say:(p,x,nm)=>'one repeating task has share '+nm+' of the machine, and a second runs '+p.c+' millisecond'+(p.c===1?'':'s')+' in every '+p.T+'; give the two shares added, the total the soonest-deadline rule compares with 1',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qa(x,Q(p.c,p.T)):null,
  w:(x,p)=>W_r17comp4(qa(x,Q(p.c,p.T)),[['the second task’s period is put over its running time',qa(x,Q(p.T,p.c))],['the second task’s running time is added as if it were a share',qa(x,Q(p.c))],['the shares are multiplied, not added',qm(x,Q(p.c,p.T))]]),
  ln:(x,p,r)=>'total = '+qs(x)+' + '+p.c+'/'+p.T+' = '+r});
/* frame-table: the long cycle is the least common multiple of the periods */
nl('17·comp4.cycle',{cite:'the frame-table technique',mk:()=>({b:pick([4,5,6,7,8,10,12,25,50,100])}),
  say:(p,x,nm)=>'two repeating tasks have periods of '+nm+' milliseconds and '+p.b+' milliseconds; give the long cycle, in milliseconds, after which the whole pattern repeats',
  f:(x,p)=>{ const a=wh(x); if(!(a>=2)||a===p.b) return null; const l=a*p.b/G_r17comp4(a,p.b); return l<=999?Q(l):null; },
  w:(x,p)=>{ const a=wh(x), g=G_r17comp4(a,p.b); return W_r17comp4(Q(a*p.b/g),[['the periods are multiplied, though they share a factor',a*p.b],['the largest common factor is given instead',g>1?g:null],['the longer period is taken as the cycle',Math.max(a,p.b)],['the periods are added',a+p.b]]); },
  ln:(x,p,r)=>'lcm('+qs(x)+', '+p.b+') = '+r});
/* frame-table: the left side of the frame test 2f − gcd(f, T) */
nl('17·comp4.frame',{cite:'the frame-table technique',mk:()=>({f:pick([4,5,6,10,20,25])}),
  say:(p,x,nm)=>'a frame table uses frames '+p.f+' milliseconds long, and one task has a period of '+nm+' milliseconds; give 2f − gcd(f, T), the side of the frame test that must be at most the period',
  f:(x,p)=>{ const T=wh(x); return T>=2&&T<=999?Q(2*p.f-G_r17comp4(p.f,T)):null; },
  w:(x,p)=>{ const T=wh(x), g=G_r17comp4(p.f,T); return W_r17comp4(Q(2*p.f-g),[['the gcd is left out',2*p.f],['the gcd is added, not taken off',2*p.f+g],['the frame is not doubled',p.f-g],['the period is doubled, not the frame',2*T-g]]); },
  ln:(x,p,r)=>'2 · '+p.f+' − gcd('+p.f+', '+qs(x)+') = '+r});
/* density: round a period of days down to a power of two */
nl('17·comp4.round',{cite:'the density technique',mk:()=>({}),
  say:(p,x,nm)=>'a shop must be served at least once in any run of '+nm+' days, and the safe test rounds each such period down to a power of two; give the rounded period',
  f:x=>{ const n=wh(x); if(!(n>=3)||n>999||(n&(n-1))===0) return null; let k=1; while(k*2<=n) k*=2; return Q(k); },
  w:x=>{ const n=wh(x); let k=1; while(k*2<=n) k*=2; return W_r17comp4(Q(k),[['the period is rounded up, not down',2*k],['the period is halved',n%2===0?n/2:null],['the power below is taken one step too far',k/2>=1?k/2:null],['one day is taken off',n-1]]); },
  ln:(x,p,r)=>'the largest power of two not over '+qs(x)+' is '+r});
/* density: a shop served once in every a days has density 1/a; densities add */
nl('17·comp4.density',{cite:'the density technique',mk:()=>({b:pick([2,3,4,6,8,12])}),
  say:(p,x,nm)=>'one van must serve a shop at least once in any run of '+nm+' days and another at least once in any run of '+p.b+'; give the van’s density, the two ones-over-days added',
  f:(x,p)=>{ const a=wh(x); return a>=2&&a<=12?qa(Q(1,a),Q(1,p.b)):null; },
  w:(x,p)=>{ const a=wh(x); return W_r17comp4(qa(Q(1,a),Q(1,p.b)),[['the days are added before the one-over',Q(1,a+p.b)],['the days themselves are added',a+p.b],['the ones-over are multiplied',Q(1,a*p.b)],['two is put over the added days',Q(2,a+p.b)]]); },
  ln:(x,p,r)=>'1/'+qs(x)+' + 1/'+p.b+' = '+r});
/* busiest-stretch: a stretch's load is the work inside it over its length */
nl('17·comp4.load',{cite:'the busiest-stretch technique',mk:()=>({L:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'jobs lying wholly inside a stretch '+p.L+' seconds long need '+nm+' units of work; give the stretch’s load, the steady speed that runs them',
  f:(x,p)=>qpos(x)?qd(x,Q(p.L)):null,
  w:(x,p)=>W_r17comp4(qd(x,Q(p.L)),[['the length is put over the work',qd(Q(p.L),x)],['the work is multiplied by the length',qm(x,Q(p.L))],['the work is taken as the speed',x]]),
  ln:(x,p,r)=>'load = work ÷ length = '+qs(x)+' ÷ '+p.L+' = '+r});
/* busiest-stretch: energy at a steady speed is s³ × t */
nl('17·comp4.energy',{cite:'the busiest-stretch technique',mk:()=>({t:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a chip whose power grows as the cube of its speed runs at a steady speed '+nm+' for '+p.t+' second'+(p.t===1?'':'s')+'; give the energy, s³ × t',
  f:(x,p)=>qpos(x)&&qlt(x,Q(10))?qm(qm(qm(x,x),x),Q(p.t)):null,
  w:(x,p)=>W_r17comp4(qm(qm(qm(x,x),x),Q(p.t)),[['the speed is squared, not cubed',qm(qm(x,x),Q(p.t))],['the work, speed times time, is given',qm(x,Q(p.t))],['the time is left out',qm(qm(x,x),x)],['the cube is taken as three times',qm(x,Q(3*p.t))]]),
  ln:(x,p,r)=>qs(x)+'³ × '+p.t+' = '+r});
sd('17·comp4.counts','17·comp4','periods, running times and speeds',()=>pick([pick([2,3,4,6,8,12]),pick([5,7,10,25,50,100,3,9,11,13,20,30]),pick([Q(1,2),Q(3,2),Q(3,4),Q(2,3),2,3,6])]));
//@st
const SI_r17comp4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17comp4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17comp4(v);
const V_r17comp4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17comp4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G2_r17comp4=(a,b)=>b?G2_r17comp4(b,a%b):a;
/* soonest-deadline: a stretch of time to the part of it one task uses, its share c/T */
T('17·comp4.busy','17·comp4','milliseconds','milliseconds','the soonest-deadline technique',
  q=>{ const c=pk([[2,5],[4,7],[10,25],[8,50],[5,100],[2,7]].filter(([a,b])=>OK_r17comp4(qm(q.v,Q(a,b))))); return c?{c:c[0],T:c[1]}:null; },
  p=>'that is a stretch of a small controller’s time, and one repeating task runs '+p.c+' milliseconds in every '+p.T+', so its share is '+qs(Q(p.c,p.T))+': find the time it uses in that stretch in milliseconds',
  (p,x)=>qm(x,Q(p.c,p.T)),
  (p,x)=>V_r17comp4(qm(x,Q(p.c,p.T)),[[qm(x,Q(p.T,p.c)),'the share is put the wrong way up'],[qm(x,Q(p.T-p.c,p.T)),'the idle share is used'],[qm(x,Q(p.c)),'the running time is multiplied in, not the share'],[qd(x,Q(p.T)),'the running time is left out of the share']]));
/* frame-table: one task's period to the long cycle with a second, the least common multiple */
T('17·comp4.long','17·comp4','milliseconds','milliseconds','the frame-table technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<2||q.v.p>500) return null; const b=pk([5,7,10,25,50,100].filter(b=>b!==q.v.p&&OK_r17comp4(Q(q.v.p*b/G2_r17comp4(q.v.p,b)))&&q.v.p*b/G2_r17comp4(q.v.p,b)!==q.v.p)); return b?{b,a:q.v.p}:null; },
  p=>'that is how often one task of a hand-built table comes round, and another comes round every '+p.b+' milliseconds; the long cycle, after which the whole table repeats, is the least common multiple of the periods: find it in milliseconds',
  (p,x)=>Q(p.a*p.b/G2_r17comp4(p.a,p.b)),
  (p,x)=>{ const g=G2_r17comp4(p.a,p.b); return V_r17comp4(Q(p.a*p.b/g),[[Q(p.a*p.b),'the periods are multiplied, though they share a factor'],[Q(p.a+p.b),'the periods are added'],[Q(Math.max(p.a,p.b)),'the longer period is taken as the cycle'],[g>1?Q(g):null,'the largest common factor is given']]); });
//@src
S('17·comp4.s_task','17·comp4','milliseconds','a task in a controller',()=>{ const n=pk([5,7,10,20,25,35,50,100]), w=pk(WHO); return {v:Q(n),story:w+' sets a task in a small controller at '+AT()+' to come round every '+n+' milliseconds.'}; });
