/* 46·comp8 How Do Many Workers Share One Loop? (computing). Techniques: independence, grain, dealing, far-end, bag, bid.
   Numbers only from the page: T(p) = N/p + hp, least at p = √(N/h) with time 2√(Nh) (10 000 turns of a microsecond, 50 to start:
   p ≈ 14); every way of dealing finishes no sooner than the larger of S/p and t and grabbing one at a time no later than S/p + t;
   shrinking grabs take ⌈left/p⌉ (8 turns, 2 workers: 4, then 2); adding eight numbers by halving: work 15 tasks, depth 4, and a never-idle
   worker finishes within W/p + D; three jobs on three printers: all six ways tried. Loop sizes, start costs and piece times in the
   stations and links are made-up cases.
   No link: independence works on read and write sets, not amounts; the bag's put, read and take move records, not numbers. */
//@nl
const W_r46comp8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L_r46comp8=n=>{ if(!(n>=1&&n<=4096)) return null; let k=0; while((1<<k)<n) k++; return (1<<k)===n?k:null; };
/* grain: the loop's time N/p + hp with p workers started one after another */
nl('46·comp8.time',{cite:'the grain technique',mk:()=>pick([{N:600,h:6},{N:400,h:4},{N:900,h:4},{N:800,h:2},{N:360,h:10}]),
  say:(p,x,nm)=>'a loop of '+p.N+' microseconds of independent work is shared among '+nm+' workers, started one after another at '+p.h+' microseconds each; give the time the loop takes, in microseconds',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>100) return null; const v=Q(p.N+p.h*n*n,n); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>{ const n=wh(x); return W_r46comp8(Q(p.N+p.h*n*n,n),[['the starting costs are left out',Q(p.N,n)],['one start is counted, as if all the workers started at once',Q(p.N+p.h*n,n)],['the work is not shared out',p.N+p.h*n]]); },
  ln:(x,p,r)=>p.N+'/'+qs(x)+' + '+p.h+' · '+qs(x)+' = '+r});
/* dealing: a shrinking grab takes what is left divided by the workers, rounded up */
nl('46·comp8.grab',{cite:'the dealing technique',mk:()=>({p:pick([2,3,4,8])}),
  say:(p,x,nm)=>'a loop has '+nm+' turns left and '+p.p+' workers grab in shrinking handfuls; give how many turns the next free worker takes',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.p&&n<=999&&n%p.p!==0?Q(Math.ceil(n/p.p)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r46comp8(Q(Math.ceil(n/p.p)),[['the share is rounded down',Math.floor(n/p.p)],['one turn is grabbed, as when grabbing one at a time',1],['all the turns left are taken',n],['the fixed half is taken from the start',Math.ceil(n/2)]]); },
  ln:(x,p,r)=>'⌈'+qs(x)+'/'+p.p+'⌉ = '+r});
/* far-end: adding n numbers by halving makes 2n − 1 tasks */
nl('46·comp8.work',{cite:'the far-end technique',mk:()=>({}),
  say:(p,x,nm)=>'a job adds up '+nm+' numbers by halving, each task splitting into two until single numbers are left, and every task costs one unit; give the job’s work, the cost of all its tasks',
  f:x=>{ const n=wh(x); return n&&L_r46comp8(n)&&n>=4&&n<=256?Q(2*n-1):null; },
  w:x=>{ const n=wh(x); return W_r46comp8(Q(2*n-1),[['only the single numbers are counted',n],['only the tasks that add two halves are counted',n-1],['the depth is given, not the work',L_r46comp8(n)+1],['every task is counted twice',2*n]]); },
  ln:(x,p,r)=>qs(x)+' + '+wh(x)/2+' + … + 1 = 2 · '+qs(x)+' − 1 = '+r});
/* far-end: its depth, log₂n + 1 */
nl('46·comp8.depth',{cite:'the far-end technique',mk:()=>({}),
  say:(p,x,nm)=>'a job adds up '+nm+' numbers by halving, each task splitting into two until single numbers are left, and every task costs one unit; give the job’s depth, the cost of its longest chain',
  f:x=>{ const n=wh(x), k=n?L_r46comp8(n):null; return k&&n>=4&&n<=512?Q(k+1):null; },
  w:x=>{ const n=wh(x), k=L_r46comp8(n); return W_r46comp8(Q(k+1),[['the single numbers are left off the chain',k],['the work is given, not the depth',2*n-1],['half the numbers are taken',n/2]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' + 1 = '+r});
/* bid: n jobs on n machines can be assigned n! ways */
nl('46·comp8.ways',{cite:'the bid technique',mk:()=>({}),
  say:(p,x,nm)=>'a manager has '+nm+' jobs and as many printers, one job to each; give how many whole assignments must be tried to be sure of the best',
  f:x=>{ const n=wh(x); if(!n||n<3||n>6) return null; let f=1; for(let i=2;i<=n;i++) f*=i; return Q(f); },
  w:x=>{ const n=wh(x); if(!n||n>10) return []; let f=1; for(let i=2;i<=n;i++) f*=i; return W_r46comp8(Q(f),[['each job is paired with each printer, not whole assignments',n*n],['each job is taken as in or out',Math.pow(2,n)],['one round of bids for each job is counted',n],['the first choice is left out',f/n]]); },
  ln:(x,p,r)=>qs(x)+'! = '+r});
sd('46·comp8.counts','46·comp8','workers, turns, jobs and numbers to add',()=>pick([pick([2,3,4,5,6,8,10]),pick([4,8,16,32,64]),pick([7,9,11,13,15,25])]));
//@st
const OK_r46comp8=(v,e)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!isFinite(v.p/v.q)) return false; for(let E=-9;E<=0;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const V_r46comp8=(r,c,e)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r46comp8(v,e)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* grain: a loop's work to its least time 2√(Nh), at p = √(N/h) workers; h is chosen so that N/h is a square j² */
T('46·comp8.best','46·comp8','microseconds','microseconds','the grain technique',
  (q,c)=>{ const N=q.v; if(!(N.p>0)) return null; const j=pk([3,4,5,6,8,10,12,15,20].filter(j=>{ const h=qd(N,Q(j*j)); if(h.q!==1||h.p<1) return false; const v=qd(qm(N,Q(2)),Q(j)); return OK_r46comp8(v,-6)&&V_r46comp8(v,[[qd(N,Q(j)),''],[N,''],[qa(qd(N,Q(j)),h),'']],-6).length===3; })); return j?{j,h:qd(N,Q(j*j))}:null; },
  p=>'that is the work in a loop of independent turns, shared among workers started one after another at '+qs(p.h)+(qe(p.h,Q(1))?' microsecond':' microseconds')+' each, so p workers take N/p + hp; the time is least where the two parts are equal: find that least time in microseconds',
  (p,x)=>qd(qm(x,Q(2)),Q(p.j)),
  (p,x)=>V_r46comp8(qd(qm(x,Q(2)),Q(p.j)),[[qd(x,Q(p.j)),'only one of the two equal parts is counted'],[x,'the loop is left to one worker'],[qa(qd(x,Q(p.j)),p.h),'one start is counted, as if the workers started at once']],-6));
/* dealing: a loop's total work to the latest finish when p workers grab one turn at a time, S/p + t */
T('46·comp8.deal','46·comp8','microseconds','microseconds','the dealing technique',
  (q,c)=>{ const k=pk([[2,1],[2,5],[4,2],[4,10],[3,3],[8,1],[5,20]].filter(([n,t])=>{ const v=qa(qd(q.v,Q(n)),Q(t)); return OK_r46comp8(v,-6)&&V_r46comp8(v,[[qd(q.v,Q(n)),''],[qd(qa(q.v,Q(t)),Q(n)),''],[qa(q.v,Q(t)),'']],-6).length===3; })); return k?{n:k[0],t:k[1]}:null; },
  p=>'that is the total work of a loop’s turns of uneven cost, the longest '+p.t+(p.t===1?' microsecond':' microseconds')+', shared by '+p.n+' workers that each grab the next turn whenever free; when the last turn starts every worker has been busy: find the latest the loop can finish, in microseconds',
  (p,x)=>qa(qd(x,Q(p.n)),Q(p.t)),
  (p,x)=>V_r46comp8(qa(qd(x,Q(p.n)),Q(p.t)),[[qd(x,Q(p.n)),'the last turn is left out, giving the lower bound'],[qd(qa(x,Q(p.t)),Q(p.n)),'the last turn is shared out too'],[qa(x,Q(p.t)),'the work is not shared out']],-6),{par:1});
/* far-end: a job's work to the time within which a never-idle set of workers finishes, W/p + D */
T('46·comp8.farend','46·comp8','milliseconds','milliseconds','the far-end technique',
  (q,c)=>{ const k=pk([[2,4],[4,4],[4,10],[8,5],[16,6],[3,9]].filter(([n,D])=>{ const v=qa(qd(q.v,Q(n)),Q(D)); return qf(q.v)>D&&OK_r46comp8(v,-3)&&V_r46comp8(v,[[qd(q.v,Q(n)),''],[qd(qa(q.v,Q(D)),Q(n)),''],[qa(q.v,Q(D)),'']],-3).length===3; })); return k?{n:k[0],D:k[1]}:null; },
  p=>'that is the work of a job of small tasks, the cost of all of them, and its longest chain of tasks that must run one after another takes '+p.D+' milliseconds; '+p.n+' workers are never idle while a task is ready: find the time within which they are sure to finish, in milliseconds',
  (p,x)=>qa(qd(x,Q(p.n)),Q(p.D)),
  (p,x)=>V_r46comp8(qa(qd(x,Q(p.n)),Q(p.D)),[[qd(x,Q(p.n)),'the depth is left out, giving the lower bound'],[qd(qa(x,Q(p.D)),Q(p.n)),'the depth is shared out among the workers too'],[qa(x,Q(p.D)),'the work is not shared out']],-3),{par:1});
//@src
S('46·comp8.s_loop','46·comp8','microseconds','a loop’s measured work',()=>{ const n=pk([400,600,900,1200,1600,3600]), w=pk(WHO); return {v:Q(n),story:w+' times a loop of independent turns at '+AT()+': on one worker its work takes '+n.toLocaleString('en-US')+' microseconds.'}; });
