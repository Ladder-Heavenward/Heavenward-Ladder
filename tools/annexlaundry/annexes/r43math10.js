/* 43·math10 How Often Does a Clock Pattern Repeat? (mathematics, rung 43). Techniques: repeat-length, prime-repeat, two-walker,
   longest-return, juggling-list, clock-timetable.
   No amount with a unit the walk could carry (the timetable's minutes are hours on a clock of 60, not durations), so number links
   only, on the page's counts: repeat lengths 3, 8, 20, 16, 10 on the clocks of 2, 3, 5, 7, 11, lcm(3, 20) = 60, lcm(8, 20) = 40;
   p − 1 or 2(p + 1) by p on the clock of 5; a tail of 2 and a loop of 6, the walkers meeting at the first multiple of the loop at or
   past the tail; the longest return 1, 2, 3, 4, 6, 6, 12, 15, 20, 30, 30, 60 for 1 to 12 cards; balls = the average height
   (531: 3); a train at five past, a ride of 12 and a change of 3 to 8 minutes, the bus at :45 to :50.
   Other clocks, trains and rides are made-up cases. Every technique has a link. */
//@nl
const W_r43math10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const g_r43math10=(a,b)=>b?g_r43math10(b,a%b):a, l_r43math10=(a,b)=>a/g_r43math10(a,b)*b;
const F_r43math10=(k,m)=>{ let a=0,b=1; for(let i=0;i<k;i++){ const c=(a+b)%m; a=b; b=c; } return a; };
const P_r43math10=n=>{ if(n<2) return false; for(let d=2;d*d<=n;d++) if(n%d===0) return false; return true; };
/* longest return by search over loop lengths: the largest lcm of numbers adding to n (pw: allow prime powers, else primes only) */
const G_r43math10=(n,pw)=>{ let best=1; const ps=[2,3,5,7,11,13,17,19,23]; const go=(i,left,l)=>{ if(l>best) best=l; for(let j=i;j<ps.length;j++){ let q=ps[j]; while(q<=left){ go(j+1,left-q,l*q); if(!pw) break; q*=ps[j]; } } }; go(0,n,1); return best; };
/* repeat-length: on clocks that share nothing the repeat lengths combine by their least common multiple */
nl('43·math10.lcm',{cite:'the repeat-length technique',mk:()=>({r:pick([3,8,20,16,10,6])}),
  say:(p,x,nm)=>'the list where each term is the two before added repeats after '+nm+' terms on one clock and after '+p.r+' on another clock sharing no factor with it; give its repeat length on the product of the two clocks',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=2&&a<=500?Q(l_r43math10(a,p.r)):null; },
  w:(x,p)=>{ const a=wh(x); return W_r43math10(Q(l_r43math10(a,p.r)),[['the two repeat lengths are multiplied',a*p.r],['the common factor is taken',g_r43math10(a,p.r)],['the two repeat lengths are added',a+p.r],['the longer one alone is taken',Math.max(a,p.r)]]); },
  ln:(x,p,r)=>'lcm('+qs(x)+', '+p.r+') = '+r});
/* repeat-length: a term of the list read on a clock, counted from term 0 */
nl('43·math10.term',{cite:'the repeat-length technique',mk:()=>pick([{m:10,r:60},{m:11,r:10},{m:7,r:16},{m:5,r:20},{m:3,r:8}]),
  say:(p,x,nm)=>'the list 0, 1, 1, 2, 3, 5, … where each term is the two before added, counted from term 0, repeats after '+p.r+' terms on the clock of '+p.m+'; give term '+nm+' on that clock',
  f:(x,p)=>{ const k=wh(x); if(k===null||k<1||k>99999) return null; const v=F_r43math10(k%p.r,p.m); return v>0?Q(v):null; },
  w:(x,p)=>{ const k=wh(x); return W_r43math10(Q(F_r43math10(k%p.r,p.m)),[['the terms are counted from 1, so the one before is read',F_r43math10((k-1)%p.r,p.m)],['the term after is read',F_r43math10((k+1)%p.r,p.m)],['the place is read on the clock of '+p.m+' instead of the repeat length',F_r43math10(k%p.m,p.m)],['the place itself is read on the clock',k%p.m]]); },
  ln:(x,p,r)=>qs(x)+' on the clock of '+p.r+' is '+(wh(x)%p.r)+', and term '+(wh(x)%p.r)+' on the clock of '+p.m+' is '+r});
/* prime-repeat: the repeat length divides p − 1 when p is 1 or 4 on the clock of 5, and 2(p + 1) when it is 2 or 3 */
nl('43·math10.bound',{cite:'the prime-repeat technique',mk:()=>({}),
  say:(p,x,nm)=>'the list where each term is the two before added is read on the clock of the prime '+nm+'; give the number its repeat length must divide, by whether that prime is 1 or 4, or 2 or 3, on the clock of 5',
  f:x=>{ const n=wh(x); if(n===null||n<7||n>499||!P_r43math10(n)) return null; const s=n%5; return Q(s===1||s===4?n-1:2*(n+1)); },
  w:x=>{ const n=wh(x), s=n%5, r=s===1||s===4?n-1:2*(n+1); return W_r43math10(Q(r),[['p − 1 is used for every prime',n-1],['the two cases are swapped',s===1||s===4?2*(n+1):n-1],['p + 1 is used without the 2',n+1],['the prime itself is given',n]]); },
  ln:(x,p,r)=>qs(x)+' is '+(wh(x)%5)+' on the clock of 5, so '+r});
/* two-walker: with a tail μ and a loop λ the walkers first agree at the first multiple of λ at or past μ */
nl('43·math10.meet',{cite:'the two-walker technique',mk:()=>({l:pick([3,4,5,6,7,8])}),
  say:(p,x,nm)=>'a map repeated from a seed has a tail of '+nm+' steps and then a loop of '+p.l+'; one walker steps once and another twice; give the step at which they first agree',
  f:(x,p)=>{ const m=wh(x); return m!==null&&m>=1&&m<=500?Q(p.l*Math.ceil(m/p.l)):null; },
  w:(x,p)=>{ const m=wh(x), r=p.l*Math.ceil(m/p.l); return W_r43math10(Q(r),[['they are taken to meet where the loop begins',m],['the tail and the loop are added',m+p.l],['the loop’s length is taken',p.l],['the next multiple after is taken',r+p.l]]); },
  ln:(x,p,r)=>'first multiple of '+p.l+' at or past '+qs(x)+' = '+r});
/* longest-return: the largest lcm of loop lengths adding to n, using powers of different primes */
nl('43·math10.longest',{cite:'the longest-return technique',mk:()=>({}),
  say:(p,x,nm)=>'a fixed shuffle of '+nm+' cards is repeated until the row first comes home; give the most repeats any shuffle of them can take',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=22?Q(G_r43math10(n,true)):null; },
  w:x=>{ const n=wh(x); return W_r43math10(Q(G_r43math10(n,true)),[['one loop of every card is taken as longest',n],['only plain primes are used, no powers',G_r43math10(n,false)],['one card too few is shuffled',G_r43math10(n-1,true)],['the loops are taken from one card more',G_r43math10(n+1,true)]]); },
  ln:(x,p,r)=>'largest lcm of loops adding to '+qs(x)+' = '+r});
/* juggling-list: a list that can be juggled takes as many balls as its average height */
nl('43·math10.balls',{cite:'the juggling-list technique',mk:()=>({n:pick([3,3,4,5,2])}),
  say:(p,x,nm)=>'a repeating list of '+p.n+' throw heights passes the test, its landings all different on the clock of '+p.n+', and the heights add to '+nm+'; give the number of balls',
  f:(x,p)=>{ const s=wh(x); return s!==null&&s>=p.n&&s%p.n===0&&s<=99?Q(s/p.n):null; },
  w:(x,p)=>{ const s=wh(x); return W_r43math10(Q(s/p.n),[['the heights’ sum is taken as the balls',s],['one throw is taken per ball',p.n],['the heights are averaged over one beat less',s%(p.n-1)===0?s/(p.n-1):null],['the largest height is taken as the balls',s-p.n+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* clock-timetable: a bus riding r minutes to a train at minute t must leave at t − r − w on the clock of 60, w the change */
nl('43·math10.depart',{cite:'the clock-timetable technique',mk:()=>pick([{t:5,w:3,e:'latest'},{t:5,w:8,e:'earliest'},{t:20,w:3,e:'latest'},{t:35,w:8,e:'earliest'},{t:50,w:3,e:'latest'}]),
  say:(p,x,nm)=>'a train leaves every hour at '+p.t+' minutes past, a bus takes '+nm+' minutes to the station, and passengers need from 3 to 8 minutes to change; give the '+p.e+' minute past the hour the bus may leave',
  f:(x,p)=>{ const r=wh(x); if(r===null||r<1||r>50) return null; const d=((p.t-r-p.w)%60+60)%60; return d>0?Q(d):null; },
  w:(x,p)=>{ const r=wh(x), d=((p.t-r-p.w)%60+60)%60, o=((p.t-r-(11-p.w))%60+60)%60; return W_r43math10(Q(d),[['the change is left out',((p.t-r)%60+60)%60],['the other end of the change window is used',o],['the ride is added, not taken away',(p.t+r-p.w)%60],['the plain difference is taken, not on the clock',p.t-r-p.w]]); },
  ln:(x,p,r)=>p.t+' − '+qs(x)+' − '+p.w+' on the clock of 60 = '+r});
sd('43·math10.counts','43·math10','repeat lengths, terms, primes, tails, cards, height sums and ride times',()=>pick([pick([3,6,8,20,24]),pick([25,37,61,100]),pick([11,13,19,29,31,41]),pick([2,5,9,13]),pick([5,7,10,12,15]),pick([9,12,15]),pick([12,17,28,40])]));
