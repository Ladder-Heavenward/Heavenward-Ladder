/* 30·stat20 Where Does a Wandering Step End Up? (statistics, rung 30). Techniques: mirror, last-level, kept-heading, voltage,
   there-and-back, lumping, clock, coupling, averaging.
   Numbers only from the page: never level in 2n tosses as often as level at 2n, C(2n, n) of the 4ⁿ lists (4 tosses: 6 of 16);
   last level at 2k with chance u₂ₖ u₂ₙ₋₂ₖ (4 tosses: 3/8, 1/4, 3/8); a walk keeping its heading with chance p, r = 2p − 1,
   E S² = n(1 + r)/(1 − r) − 2r(1 − rⁿ)/(1 − r)² (r = 0.8: 9n − 40); escape chances as voltages with 1 Ω links; there and back
   = 2m times the resistance (m = 4, 5/3 Ω: 40/3), every room in at most 2m(n − 1); clock P = I + Q/Λ (0.1 a day, Λ = 0.5: 0.8);
   the averaging group 1/4, 1/2, 1/4 of guesses 6, 8 and 12 kg settles at 8.5 kg.
   Stations: there-and-back (ohms to steps, the walk's average time) and averaging (kilograms of a guess to the settled kilograms).
   No link: lumping (the cube's waits are one case, and a lumped grid needs a whole chain dealt), coupling (its bound
   104 e^(−t/52) is not exact). */
//@nl
const W_r30stat20=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const C_r30stat20=(n,k)=>{ if(k<0||k>n) return 0; let c=1; for(let i=1;i<=k;i++) c=c*(n-k+i)/i; return Math.round(c); };
/* mirror: of the lists of 2n fair tosses, those never level are as many as those level at the end, C(2n, n) */
nl('30·stat20.never',{cite:'the mirror technique',mk:()=>({}),
  say:(p,x,nm)=>'a fair coin game for points runs to '+nm+' tosses, an even count, and a toss list is the lead after each toss; by the mirror, the lists that are never level are as many as the lists level at the end: give how many lists are never level',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12&&n%2===0?Q(C_r30stat20(n,n/2)):null; },
  w:x=>{ const n=wh(x), r=C_r30stat20(n,n/2); return W_r30stat20(Q(r),[['only the lists where one player stays ahead are counted',r/2],['the lists not level at the end are counted, as if never level meant that',Math.pow(2,n)-r],['every list of the tosses is counted',Math.pow(2,n)]]); },
  ln:(x,p,r)=>'never level = level at toss '+qs(x)+' = C('+qs(x)+', '+(wh(x)/2)+') = '+r});
/* last-level: the lists of 2n tosses whose last level score is at toss 2k, C(2k, k) · C(2n − 2k, n − k) */
nl('30·stat20.last',{cite:'the last-level technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a fair coin game for points runs to '+nm+' tosses, an even count; the last level score is at toss '+(2*p.k)+' when the score is level there and never level after: give how many toss lists have their last level score at toss '+(2*p.k),
  f:(x,p)=>{ const n=wh(x); return n&&n%2===0&&n>2*p.k&&n<=12?Q(C_r30stat20(2*p.k,p.k)*C_r30stat20(n-2*p.k,n/2-p.k)):null; },
  w:(x,p)=>{ const n=wh(x), a=C_r30stat20(2*p.k,p.k), b=C_r30stat20(n-2*p.k,n/2-p.k); return W_r30stat20(Q(a*b),[['the tosses after are left free, not kept off level',a*Math.pow(2,n-2*p.k)],['the tosses up to the last level score are left out',b],['the two counts are added, not multiplied',a+b]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'level at '+(2*p.k)+', then never level in '+(n-2*p.k)+': C('+(2*p.k)+', '+p.k+') · C('+(n-2*p.k)+', '+(n/2-p.k)+') = '+r; }});
/* kept-heading: for many steps, with rⁿ dropped, E S² = n(1 + r)/(1 − r) − 2r/(1 − r)² */
nl('30·stat20.spread',{cite:'the kept-heading technique',mk:()=>pick([{p:'3/4',a:3,b:4,m:20},{p:'0.9',a:9,b:40,m:40},{p:'5/6',a:5,b:12,m:25},{p:'7/8',a:7,b:24,m:30}]),
  say:(p,x,nm)=>'a walk of steps of one length keeps its last heading with chance '+p.p+' and turns back otherwise; after '+nm+' steps, with r to the power of the steps too small to count, give the average square distance from the start',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.m&&p.a*n-p.b<=999?Q(p.a*n-p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30stat20(Q(p.a*n-p.b),[['the steps are taken as independent, as in the plain walk',n],['the last piece is left out',p.a*n],['the last piece is added, not taken off',p.a*n+p.b],['the walk is taken to go straight',n*n]]); },
  ln:(x,p,r)=>'r = 2p − 1, (1 + r)/(1 − r) = '+p.a+', 2r/(1 − r)² = '+p.b+': '+p.a+' · '+qs(x)+' − '+p.b+' = '+r});
/* voltage: a row of 1 Ω links from the hall to the garden; from j links along, the chance of the garden first is j/N */
nl('30·stat20.volt',{cite:'the voltage technique',mk:()=>({j:pick([1,1,2,2,3,4])}),
  say:(p,x,nm)=>'rooms stand in a row joined by '+nm+' links from the hall to the garden, and a walk starts '+p.j+' link'+(p.j===1?'':'s')+' from the hall, each move to a neighbour chosen evenly; with 1 Ω on each link, the garden at 1 V and the hall at 0, give the chance it reaches the garden first, the voltage at its start',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.j&&n<=12?Q(p.j,n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30stat20(Q(p.j,n),[['the ends are swapped, so the chance of the hall first is given',Q(n-p.j,n)],['every start is taken as an even chance',Q(1,2)],['the voltage is read from one link alone',Q(1,n)]]); },
  ln:(x,p,r)=>'the voltage drops evenly along '+qs(x)+' links: '+p.j+'/'+qs(x)+' = '+r});
/* there-and-back: the average time to visit every room is at most 2m(n − 1) */
nl('30·stat20.cover',{cite:'the there-and-back technique',mk:()=>({n:pick([4,5,6,8,10])}),
  say:(p,x,nm)=>'a network of '+p.n+' rooms is joined by '+nm+' links, and a walk moves each step to a neighbour chosen evenly; give the bound on the average time, in steps, to visit every room',
  f:(x,p)=>{ const m=wh(x); return m&&m>=p.n-1&&m<=p.n*(p.n-1)/2&&2*m*(p.n-1)<=999?Q(2*m*(p.n-1)):null; },
  w:(x,p)=>{ const m=wh(x); return W_r30stat20(Q(2*m*(p.n-1)),[['each link of the tree is walked out but not back',m*(p.n-1)],['the tree is taken to have as many links as rooms',2*m*p.n],['the network’s links are left out',2*(p.n-1)]]); },
  ln:(x,p,r)=>'2m(n − 1) = 2 · '+qs(x)+' · '+(p.n-1)+' = '+r});
/* clock: a state left at rate a, on a clock of rate Λ, stays put at a tick with chance 1 − a/Λ */
nl('30·stat20.tick',{cite:'the clock technique',mk:()=>({L:pick([[Q(1,2),'0.5'],[Q(1),'1'],[Q(2),'2'],[Q(5),'5'],[Q(10),'10']])}),
  say:(p,x,nm)=>'a state of a chain in continuous time is left at rate '+nm+' a day, and the clock ticks at rate '+p.L[1]+' a day, at least every rate of leaving; give the chance a tick leaves the chain where it is, a diagonal entry of P = I + Q/Λ',
  f:(x,p)=>qpos(x)&&qlt(x,p.L[0])?qsub(Q(1),qd(x,p.L[0])):null,
  w:(x,p)=>W_r30stat20(qsub(Q(1),qd(x,p.L[0])),[['the chance of moving is given, not of staying',qd(x,p.L[0])],['the rate is taken off, not divided by the clock rate',qsub(p.L[0],x)],['the clock rate is left out',qlt(x,Q(1))?qsub(Q(1),x):null],['the clock rate is put on top',qm(x,p.L[0])]]),
  ln:(x,p,r)=>'1 − '+qs(x)+'/'+p.L[1]+' = '+r});
sd('30·stat20.counts','30·stat20','tosses, links, steps and rates',()=>pick([pick([4,6,8,10,12]),pick([3,4,5,6,7,8,10,12]),pick([20,24,30,40,50,60,64,80,100]),pick([Q(1,10),Q(1,4),Q(2,5),Q(1,2),Q(3,2)])]));
//@st
const OK_r30stat20=v=>{ if(!v||!(v.p>0)||!nice(v)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30stat20=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30stat20(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* there-and-back: ohms between two rooms (1 Ω a link) to the average steps there and back, 2m R */
T('30·stat20.commute','30·stat20','ohms','steps','the there-and-back technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=25)) return null; const m=pk([4,5,6,8,10,12,15,20,24,30,40,50].filter(m=>qf(q.v)<=m/2&&OK_r30stat20(qm(q.v,Q(2*m)))&&qf(q.v)*2*m<=999)); return m?{m}:null; },
  p=>'that is the resistance between two rooms of a network of '+p.m+' links when each link is a 1 Ω resistor, and a walk moves each step to a neighbour chosen evenly; its average time from one room to the other and back is twice the number of links times that resistance: find the time in steps',
  (p,x)=>qm(x,Q(2*p.m)),
  (p,x)=>V_r30stat20(qm(x,Q(2*p.m)),[[qm(x,Q(p.m)),'the time one way is taken as m times the resistance, half of there and back'],[qm(x,Q(2)),'the number of links is left out'],[qm(x,Q(4*p.m)),'the links are counted from both ends twice over'],[qd(Q(2*p.m),x),'the resistance is divided into 2m']]));
/* averaging: kilograms guessed by the member both others listen to, to the kilograms all three settle at, π = (1/4, 1/2, 1/4) */
T('30·stat20.settle','30·stat20','kilograms','kilograms','the averaging technique',
  (q,c)=>{ const x=qf(q.v); if(!(x>=6&&x<=600)||q.v.q!==1) return null; const s=pk([[1,3],[2,4],[3,1],[4,2],[2,6],[6,2],[1,5],[5,1]].filter(([d,e])=>d<x/2&&OK_r30stat20(qa(q.v,Q(e-d,4))))); if(!s) return null; const k=Math.max(1,Math.round(x/10)); return {d:s[0]*k,e:s[1]*k,x:q.v}; },
  p=>'that is one guess of three in a group that keeps averaging; the other two guess '+qs(qa(p.x,Q(-p.d)))+' and '+qs(qa(p.x,Q(p.e)))+' kilograms, each round the owner of that guess keeps half and takes a quarter of each other’s, and the other two each keep half and take half of it; the settled list is 1/4, 1/2, 1/4: find the value all three settle at, in kilograms',
  (p,x)=>qa(qm(x,Q(1,2)),qm(qa(qa(x,Q(-p.d)),qa(x,Q(p.e))),Q(1,4))),
  (p,x)=>{ const a=qa(x,Q(-p.d)), b=qa(x,Q(p.e)); return V_r30stat20(qa(qm(x,Q(1,2)),qm(qa(a,b),Q(1,4))),[[qm(qa(qa(a,b),x),Q(1,3)),'a plain average of the three, leaving out who is listened to'],[x,'the guess listened to most is taken as the answer'],[qm(qa(a,x),Q(1,2)),'the first outer member’s row of trust is used for the settled list'],[qm(qa(b,x),Q(1,2)),'the second outer member’s row of trust is used for the settled list']]); });
//@src
S('30·stat20.s_frame','30·stat20','ohms','a wire frame of 1 Ω links',()=>{ const m=pk([[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(3),'3'],[Q(1),'1']]), w=pk(WHO); return {v:m[0],story:w+' measures a frame of 1 Ω wires at '+AT()+': between two of its corners the resistance is '+m[1]+' ohms.'}; });
S('30·stat20.s_guess','30·stat20','kilograms','a guess at a fair',()=>{ const n=pk([6,8,10,12,20,40]), w=pk(WHO); return {v:Q(n),story:w+' guesses the weight of a prize pumpkin at '+AT()+': '+n+' kilograms.'}; });
