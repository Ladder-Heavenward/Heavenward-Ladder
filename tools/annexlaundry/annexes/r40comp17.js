/* 40·comp17 Who Gets the Processor Next? (operating systems, rung 40). Techniques: ticket, claim, weighted-time, pick-cost,
   time-pattern, free-first (tightened), label, plant-graph, wrap.
   Numbers only from the page: tickets 50, 30 and 20, a share t/T, n slices give n·t/T on average, k slices waited in a row
   (1 − s)ᵏ; claim = (wait + run)/run (2 and 1 give 3, 20 and 10 give 3, 30 and 10 give 4); weights 2 and 1 give four slices
   of six and two; a tree pick about log₂ n; a step of 15 in the minute field; free-first within (2 − 1/m) of the best; render jobs of
   5, 4, 3 and 3 hours on three machines, T = max(15/3, 5) = 5. Other counts are made-up cases.
   Stations: free-first (hours of the best finish to hours of the latest free-first finish), wrap (hours of work to the floor).
   No link: the label technique works on an order of jobs, not on amounts; the plant-graph technique needs a whole graph of
   choices, and its finish is not one step from one number. */
//@nl
const W_r40comp17=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&r.p*q.q===q.p*r.q)||o.some(z=>z[1].p*q.q===q.p*z[1].q)) continue; o.push([why,q]); } return o.slice(0,3); };
/* ticket: a job's share is its tickets over all the tickets */
nl('40·comp17.share',{cite:'the ticket technique',mk:()=>({o:pick([2,3,4,5,6,10,20,30,50,100])}),
  say:(p,x,nm)=>'a job holds '+nm+' tickets and the other jobs hold '+p.o+' between them, one ticket drawn at random each slice; give the job’s share of the slices',
  f:(x,p)=>{ const t=wh(x); if(t===null||t<1||t>999) return null; const r=Q(t,t+p.o); return r.q<=12?r:null; },
  w:(x,p)=>{ const t=wh(x); return W_r40comp17(Q(t,t+p.o),[['the tickets are put over the others’ tickets, not over all',Q(t,p.o)],['the others’ share is given',Q(p.o,t+p.o)],['the share is turned over',Q(t+p.o,t)]]); },
  ln:(x,p,r)=>'share = t/T = '+qs(x)+'/('+qs(x)+' + '+p.o+') = '+r});
/* ticket: over n slices a job is run n·t/T times on average */
nl('40·comp17.slices',{cite:'the ticket technique',mk:()=>pick([{t:50,T:100},{t:30,T:100},{t:20,T:100},{t:25,T:100},{t:1,T:3},{t:2,T:3}]),
  say:(p,x,nm)=>'a job holds '+p.t+' of '+p.T+' tickets, one drawn at random each slice; give how many of '+nm+' slices it runs on average',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2) return null; const r=Q(n*p.t,p.T); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp17(Q(n*p.t,p.T),[['the other tickets’ share is used',Q(n*(p.T-p.t),p.T)],['the slices are shared evenly among three jobs',Q(n,3)],['the tickets are added to the slices',n+p.t]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.t+'/'+p.T+' = '+r});
/* ticket: the chance of waiting k slices in a row is (1 − s)ᵏ */
nl('40·comp17.wait',{cite:'the ticket technique',mk:()=>({s:pick([Q(1,2),Q(1,3),Q(2,3)])}),
  say:(p,x,nm)=>'a job holds a share '+qs(p.s)+' of the tickets, one drawn at random each slice; give the chance it waits '+nm+' slices in a row',
  f:(x,p)=>{ const k=wh(x); if(k===null||k<1||k>4) return null; const b=Q(p.s.q-p.s.p,p.s.q), r=Q(Math.pow(b.p,k),Math.pow(b.q,k)); return r.q<=12?r:null; },
  w:(x,p)=>{ const k=wh(x), b=Q(p.s.q-p.s.p,p.s.q), r=Q(Math.pow(b.p,k),Math.pow(b.q,k)); return W_r40comp17(r,[['the share is used, not the chance of missing a slice',Q(Math.pow(p.s.p,k),Math.pow(p.s.q,k))],['the chance of missing one slice is multiplied by the slices, not raised to them',qm(b,Q(k))],['the chance of being run at least once in those slices is given',Q(r.q-r.p,r.q)],['one slice’s chance is given',b]]); },
  ln:(x,p,r)=>'(1 − '+qs(p.s)+')^'+qs(x)+' = '+r});
/* claim: (wait + run)/run */
nl('40·comp17.claim',{cite:'the claim technique',mk:()=>({r:pick([1,2,3,4,5,6,10])}),
  say:(p,x,nm)=>'a job that runs for '+p.r+' '+(p.r===1?'hour':'hours')+' has waited '+nm+' hours; give its claim, (wait + run) over run',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qa(x,Q(p.r)),Q(p.r)); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>{ const r=qd(qa(x,Q(p.r)),Q(p.r)); return W_r40comp17(r,[['the wait alone is put over the run',qd(x,Q(p.r))],['the claim is turned over',qd(Q(p.r),qa(x,Q(p.r)))],['the sum is put over the wait',qd(qa(x,Q(p.r)),x)]]); },
  ln:(x,p,r)=>'('+qs(x)+' + '+p.r+')/'+p.r+' = '+r});
/* weighted-time: run time over weight */
nl('40·comp17.wtime',{cite:'the weighted-time technique',mk:()=>({w:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a task of weight '+p.w+' has run '+nm+' slices so far; give its weighted time',
  f:(x,p)=>x.p>0&&x.q===1?Q(x.p,p.w):null,
  w:(x,p)=>W_r40comp17(Q(x.p,p.w),[['the run time is multiplied by the weight',x.p*p.w],['the weight is put over the run time',Q(p.w,x.p)],['the weight is taken off the run time',x.p-p.w]]),
  ln:(x,p,r)=>qs(x)+'/'+p.w+' = '+r});
/* weighted-time: over a long stretch each task gets run time in proportion to its weight */
nl('40·comp17.wshare',{cite:'the weighted-time technique',mk:()=>pick([{a:2,b:1},{a:3,b:1},{a:1,b:2},{a:3,b:2},{a:1,b:3}]),
  say:(p,x,nm)=>'two tasks of weights '+p.a+' and '+p.b+' stay ready for '+nm+' slices under the least-weighted-time rule; give how many slices the task of weight '+p.a+' runs',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n%(p.a+p.b)===0&&n<=999?Q(n*p.a/(p.a+p.b)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp17(Q(n*p.a/(p.a+p.b)),[['the other task’s slices are given',n*p.b/(p.a+p.b)],['the slices are shared evenly',Q(n,2)],['the weights are put over each other, not over their sum',Q(n*p.a,p.b)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.a+'/('+p.a+' + '+p.b+') = '+r});
/* pick-cost: a balanced search tree of n tasks finds the least in about log₂ n steps */
nl('40·comp17.tree',{cite:'the pick-cost technique',mk:()=>({}),
  say:(p,x,nm)=>'a scheduler keeps '+nm+' ready tasks in a balanced search tree ordered by weighted time; give the steps a pick takes, log₂ of the tasks',
  f:x=>{ const n=wh(x); if(n===null||n<4||n>999||(n&(n-1))!==0) return null; return Q(Math.round(Math.log2(n))); },
  w:x=>{ const n=wh(x), l=Math.round(Math.log2(n)); return W_r40comp17(Q(l),[['a look is counted for each task, as in a scan',n],['the row of bits is taken, one step',1],['half the tasks are looked at',n/2],['the tasks are halved once too few',l-1]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+r});
/* time-pattern: a step of k in the minute field, every other field a star, runs every k minutes */
nl('40·comp17.cron',{cite:'the time-pattern technique',mk:()=>({}),
  say:(p,x,nm)=>'a five-field pattern has the step */'+nm+' in the minute field and a star in every other field; give how many times a day it runs',
  f:x=>{ const k=wh(x); return k!==null&&k>=2&&k<=30&&60%k===0?Q(1440/k):null; },
  w:x=>{ const k=wh(x); return W_r40comp17(Q(1440/k),[['the runs in one hour are given',60/k],['it is taken to run once an hour',24],['the day is taken as 12 hours',720/k]]); },
  ln:(x,p,r)=>'60/'+qs(x)+' an hour × 24 hours = '+r});
/* free-first (tightened): handing each job to the machine free first finishes within (2 − 1/m) times the best */
nl('40·comp17.bound',{cite:'the free-first technique',mk:()=>({}),
  say:(p,x,nm)=>'a build farm has '+nm+' machines and hands each job to the one free first; give the most its finish can be, as a multiple of the best finish',
  f:x=>{ const m=wh(x); return m!==null&&m>=2&&m<=12?Q(2*m-1,m):null; },
  w:x=>{ const m=wh(x); return W_r40comp17(Q(2*m-1,m),[['the old bound of twice the best is used',2],['the label rule’s bound, 2 − 2/m, is used',Q(2*m-2,m)],['the 1/m is added, not taken off',Q(2*m+1,m)]]); },
  ln:(x,p,r)=>'2 − 1/'+qs(x)+' = '+r});
sd('40·comp17.counts','40·comp17','counts of tickets, slices, machines and tasks',()=>pick([pick([2,3,4,5,6]),pick([12,15,20,30,50]),pick([8,16,32,64,128,256])]));
//@st
const D_r40comp17=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const OK_r40comp17=(r,ws)=>D_r40comp17(r)&&ws.every(v=>D_r40comp17(v)&&!(v.p*r.q===r.p*v.q))&&!ws.some((v,i)=>ws.some((u,j)=>j>i&&u.p*v.q===v.p*u.q));
/* free-first: the best finish in hours to the latest finish free-first loading can give, (2 − 1/m) times it */
T('40·comp17.freefirst','40·comp17','hours','hours','the free-first technique',
  (q,c)=>{ const m=pk([2,3,4,5].filter(m=>OK_r40comp17(qm(q.v,Q(2*m-1,m)),[qm(q.v,Q(2)),qm(q.v,Q(2*m-2,m)),qm(q.v,Q(m+1,m))])&&qf(q.v)<=200)); return m?{m}:null; },
  p=>'that is the best finish of a list of jobs on '+p.m+' machines, and each job is handed to the machine free first, which finishes within (2 − 1/m) times the best: find the latest finish it can give, in hours',
  (p,x)=>qm(x,Q(2*p.m-1,p.m)),
  (p,x)=>[[qm(x,Q(2)),'the old bound of twice the best is used'],[qm(x,Q(2*p.m-2,p.m)),'the label rule’s bound, 2 − 2/m, is used'],[qm(x,Q(p.m+1,p.m)),'the 1/m is added to 1, not taken from 2']]);
/* wrap: the hours of work on m machines, jobs that may be stopped and moved, to the floor max(total/m, longest) */
const WR_r40comp17=(x,m,l)=>{ const t=qd(x,Q(m)), T=qlt_r40comp17(t,l)?l:t, c=[['the longest job is left out',t],['only the longest job is looked at',l],['one machine is kept back for the longest job',qd(x,Q(m-1))],['the longest job is added to the total over the machines',qa(t,l)]], o=[];
  for(const [why,v] of c){ if(v.p*T.q===T.p*v.q||o.some(z=>z[0].p*v.q===v.p*z[0].q)) continue; o.push([v,why]); } return {T,ws:o.slice(0,3)}; };
const qlt_r40comp17=(a,b)=>a.p*b.q<b.p*a.q;
T('40·comp17.wrap','40·comp17','hours','hours','the wrap technique',
  (q,c)=>{ const t=qf(q.v); if(!(t>0)||t>500) return null; const L=[];
    for(const m of [2,3,4,5]) for(const f of [[1,2],[3,4],[5,4],[3,2]]){ const l=qm(qd(q.v,Q(m)),Q(f[0],f[1])); if(!(qf(l)<t)) continue; const r=WR_r40comp17(q.v,m,l); if(r.ws.length===3&&OK_r40comp17(r.T,r.ws.map(z=>z[0]))) L.push({m,lp:l.p,lq:l.q}); }
    return L.length?pk(L):null; },
  p=>'that is the total work of render jobs shared on '+p.m+' machines, the longest job being '+qs(Q(p.lp,p.lq))+' hours, and a job may be stopped and moved but never run on two machines at once: find the finish no plan can beat, the larger of the total over the machines and the longest job, in hours',
  (p,x)=>WR_r40comp17(x,p.m,Q(p.lp,p.lq)).T,
  (p,x)=>WR_r40comp17(x,p.m,Q(p.lp,p.lq)).ws);
//@src
S('40·comp17.s_render','40·comp17','hours','a list of render jobs',()=>{ const n=pk([12,15,18,20,24,30,36,40]), w=pk(WHO); return {v:Q(n),story:w+' lines up render jobs for a small farm at '+AT()+': '+n+' hours of work in all.'}; });
