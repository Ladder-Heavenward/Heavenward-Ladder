/* 42·inde2 How Do You Order Jobs When Each Changeover Depends on the Last? (industrial engineering: scheduling). Techniques: round,
   floor, robot-cycle, window, cycle-of-links. Numbers only from the page: four jobs make 3 × 2 × 1 = 6 rounds; the least
   changeovers into each job, 45 + 20 + 10 + 10 = 85, are a floor under every round; a robot with 1 s a handling and 2 s a step
   allows the lathe 30 + 4 handlings + 4 steps = 42 s; with m machines there are m! one-part cycles; a plating tank of least soak
   300 s holds the cycle to at least 300 + 30 + 10 + 30 = 370 s; the cycle through the plating window's upper limit gives
   T − 390 − 150 + 40 ≤ 0, so T at most 500. Other handling and step times, tanks passed and window limits are made-up cases. */
//@nl
const W_r42inde2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const N_r42inde2=(x,lo,hi)=>{ const n=x?wh(x):null; return n!==null&&n>=lo&&n<=hi?n:null; };
const F_r42inde2=n=>{ let r=1; for(let i=2;i<=n;i++) r*=i; return r; };
/* round: the repeating orders of n jobs, each a round through every dot of a one-way graph */
nl('42·inde2.rounds',{cite:'the round technique',mk:()=>({}),
  say:(p,x,nm)=>'a machine runs '+nm+' jobs over and over in a repeating order, and each changeover time belongs to an ordered pair of jobs; give how many different rounds through all the jobs there are to compare',
  f:x=>{ const n=N_r42inde2(x,3,7); return n===null?null:Q(F_r42inde2(n-1)); },
  w:x=>{ const n=wh(x), r=F_r42inde2(n-1); return W_r42inde2(Q(r),[['every starting job is counted as a new round',F_r42inde2(n)],['a round and its reverse are counted once, as if changeovers were two-way',r/2],['each job is paired with every other',n*(n-1)],['the jobs are squared',n*n]]); },
  ln:(x,p,r)=>'fix the first job; order the rest: ('+qs(x)+' − 1)! = '+r});
/* floor: the sum over the jobs of the least changeover into each */
nl('42·inde2.floor',{cite:'the floor technique',mk:()=>pick([{a:20,b:10,c:10},{a:15,b:5,c:20},{a:30,b:10,c:5},{a:10,b:10,c:25}]),
  say:(p,x,nm)=>'in a table of changeovers between four jobs the least time into three of the jobs is '+p.a+', '+p.b+' and '+p.c+' minutes, and into the fourth '+nm+' minutes; give the floor under every round, in minutes',
  f:(x,p)=>{ const m=N_r42inde2(x,1,900); return m===null?null:Q(m+p.a+p.b+p.c); },
  w:(x,p)=>{ const m=wh(x), s=p.a+p.b+p.c; return W_r42inde2(Q(m+s),[['the floors into and out of the jobs are added together',2*(m+s)],['the fourth job is left out',s],['the one least changeover is taken for every job',4*m],['the least of the four is taken as the floor',Math.min(m,p.a,p.b,p.c)]]); },
  ln:(x,p,r)=>p.a+' + '+p.b+' + '+p.c+' + '+qs(x)+' = '+r});
/* robot-cycle: the one-part cycles of a robot serving m machines */
nl('42·inde2.cycles',{cite:'the robot-cycle technique',mk:()=>({}),
  say:(p,x,nm)=>'a robot serves '+nm+' machines in a row, loading and unloading each once in a repeating one-part cycle; give how many one-part cycles there are to compare',
  f:x=>{ const m=N_r42inde2(x,2,6); return m===null?null:Q(F_r42inde2(m)); },
  w:x=>{ const m=wh(x), r=F_r42inde2(m); return W_r42inde2(Q(r),[['one machine’s place is taken as fixed',F_r42inde2(m-1)],['the machines are squared',m*m],['each machine is taken as loaded or not',Math.pow(2,m)],['the machines are doubled, one load and one unload each',2*m]]); },
  ln:(x,p,r)=>qs(x)+'! = '+r});
/* cycle-of-links: the upper limit on the cycle time from a cycle through a window's upper limit */
nl('42·inde2.tmax',{cite:'the cycle-of-links technique',mk:()=>pick([{c:150,m:40},{c:120,m:40},{c:180,m:50},{c:150,m:30}]),
  say:(p,x,nm)=>'a hoist’s timing links make a cycle: the plating tank’s upper limit gives a link of T less '+nm+' seconds, the cleaner’s upper limit a link of '+p.c+' seconds taken off, and the hoist’s own move a link of '+p.m+' seconds; no cycle may total more than nothing: give the most cycle time T, in seconds',
  f:(x,p)=>{ const u=N_r42inde2(x,60,999); return u===null||u+p.c-p.m<=0||u+p.c-p.m>999?null:Q(u+p.c-p.m); },
  w:(x,p)=>{ const u=wh(x), r=u+p.c-p.m; return W_r42inde2(Q(r),[['the hoist’s move is added, not taken off',u+p.c+p.m],['the cleaner’s limit is left out',u-p.m],['only the plating window is used',u],['the cleaner’s limit is taken off again',u-p.c-p.m]]); },
  ln:(x,p,r)=>'T − '+qs(x)+' − '+p.c+' + '+p.m+' ≤ 0, so T ≤ '+r});
sd('42·inde2.counts','42·inde2','counts of jobs and machines, and window limits',()=>pick([pick([2,3,4,5,6]),pick([3,4,5]),pick([300,330,360,390]),pick([10,20,45])]));
//@st
const D_r42inde2=v=>{ if(!v||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f<1) return false; while(f>=1000) f/=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const OK_r42inde2=a=>a.every(v=>D_r42inde2(v)&&nice(v))&&a.every((v,i)=>a.findIndex(u=>qe(u,v))===i);
/* robot-cycle: a machine's cutting time to the cycle it allows, its cut plus the robot's 4 handlings and 4 steps */
T('42·inde2.robot','42·inde2','seconds','seconds','the robot-cycle technique',
  q=>{ const c=pk([[1,2],[1,3],[2,2],[2,3]].filter(([h,s])=>qf(q.v)>=5&&qf(q.v)<=900&&OK_r42inde2([qa(q.v,Q(4*h+4*s)),q.v,qa(q.v,Q(4*h)),qa(q.v,Q(6*h+8*s))]))); return c?{h:c[0],s:c[1]}:null; },
  p=>'that is how long one machine cuts a part; a robot in a row of stations takes '+p.h+' s for each load or unload and '+p.s+' s for each step between neighbours, and between unloading this machine and loading it again it makes 4 handlings and 4 steps: find the shortest overlapped cycle this machine allows, in seconds',
  (p,x)=>qa(x,Q(4*p.h+4*p.s)),
  (p,x)=>[[x,'the robot’s work between unloading and loading is left out'],[qa(x,Q(4*p.h)),'the steps are forgotten, only the handlings counted'],[qa(x,Q(6*p.h+8*p.s)),'the robot’s whole round of 6 handlings and 8 steps is added to the cut']],{par:1});
/* window: a tank's least soak to the floor under the hoist's cycle */
T('42·inde2.hoist','42·inde2','seconds','seconds','the window technique',
  q=>{ const k=pk([1,2,3].filter(k=>qf(q.v)>=10&&qf(q.v)<=900&&OK_r42inde2([qa(q.v,Q(60+10*k)),q.v,qa(q.v,Q(30)),qa(q.v,Q(60))]))); return k?{k}:null; },
  p=>'that is the least time a rack must soak in a tank that holds one rack; a loaded move takes the hoist 30 s and an empty move 10 s for each tank passed, and between racks it must take one out, go empty past '+p.k+(p.k===1?' tank':' tanks')+' to fetch the next, and bring it in: find the shortest cycle the tank allows, in seconds',
  (p,x)=>qa(x,Q(60+10*p.k)),
  (p,x)=>[[x,'the hoist’s moves are left out, as if the swap took no time'],[qa(x,Q(30)),'only the move out is counted'],[qa(x,Q(60)),'the empty move to fetch the next rack is forgotten']],{par:1});
//@src
S('42·inde2.s_cut','42·inde2','seconds','a machine’s cutting time',()=>{ const n=pk([20,25,30,36,40,45,50,60]), w=pk(WHO); return {v:Q(n),story:w+' times a lathe cutting a valve body at '+AT()+': '+n+' seconds.'}; });
S('42·inde2.s_soak','42·inde2','seconds','a plating soak',()=>{ const n=pk([60,90,120,180,240,300]), w=pk(WHO); return {v:Q(n),story:w+' reads the least soak for a rack in a plating tank at '+AT()+': '+n+' seconds.'}; });
