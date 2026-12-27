/* 6·logi2 Which Job Should Go First? (logistics). Techniques: neighbour-swap, due-date, fewest-late, two-machine, either-order,
   pressing-time, film-day, ration, dispatch. Numbers only from the page: copy jobs of 6, 2, 4 minutes, waits 2 + 6 + 12 = 20; a swap
   changes the total by j − i; lateness = finish less due (7 − 6 = 1); eye loads 15 and 13, a pupil's 6 + 2 = 8; pressing time the
   later of due and now plus length; landings every 5 minutes cut to every 10, 50 minutes held for five flights.
   Cases in the links are made-up teaching numbers.
   No link: fewest-late, two-machine, film-day and dispatch build orders of jobs (which to throw out, which goes first, which day
   is shot), and their counts come only from running a whole schedule, not from one amount in hand. */
//@nl
const W3_r06logi2=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?Q(v0):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* neighbour-swap: swapping a longer job before a shorter neighbour cuts the total wait by the difference */
nl('6·logi2.swap',{cite:'the neighbour-swap technique',mk:()=>({j:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'in a line of jobs that all arrived together, a job of '+nm+' minutes stands just before a job of '+p.j+(p.j===1?' minute':' minutes')+'; give by how many minutes swapping the two cuts the total of the waits',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.j&&n<=200?Q(n-p.j):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r06logi2(Q(n-p.j),[['the two lengths are added',n+p.j],['the change is counted for both jobs',2*(n-p.j)],['the shorter job’s length is taken as the cut',p.j],['the longer job’s length is taken as the cut',n]]); },
  ln:(x,p,r)=>'change = '+qs(x)+' − '+p.j+' = '+r});
/* ration: x flights due every 5 minutes, landings cut to every 10: held = sum of slots less sum of timetabled times */
nl('6·logi2.held',{cite:'the ration technique',mk:()=>({}),
  say:(p,x,nm)=>'a timetable has '+nm+' flights due to land one every 5 minutes from the hour, and fog leaves one landing every 10 minutes from the hour; each takes the first free slot no earlier than its own time: give the total minutes they are held on the ground',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=19?Q(5*n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W3_r06logi2(Q(5*n*(n-1)/2),[['the slot times are added and the timetabled times not taken off',10*n*(n-1)/2],['each flight is taken to be held 5 minutes',5*n],['only the last flight’s hold is given',5*(n-1)],['each flight is taken to be held 10 minutes',10*n]]); },
  ln:(x,p,r)=>{ const n=wh(x); return '10 · (0 + … + '+(n-1)+') − 5 · (0 + … + '+(n-1)+') = 5 · '+(n*(n-1)/2)+' = '+r; }});
/* either-order: no finish before the larger of each room's load and the longest single pupil */
nl('6·logi2.bound',{cite:'the either-order technique',mk:()=>({a:rint(2,6),b:rint(2,6),H:rint(8,20),T:rint(6,14)}),
  say:(p,x,nm)=>'three pupils each have an eye test and a hearing test, in either order, one pupil to a room at a time; their eye tests take '+nm+', '+p.a+' and '+p.b+' minutes, the hearing tests '+p.H+' minutes in all, and the pupil with the most testing has '+p.T+' minutes: give the earliest finish',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=12?Q(Math.max(n+p.a+p.b,p.H,p.T)):null; },
  w:(x,p)=>{ const n=wh(x), E=n+p.a+p.b; return W3_r06logi2(Q(Math.max(E,p.H,p.T)),[['the two rooms’ loads are added, as if one room did both',E+p.H],['the smaller load is taken',Math.min(E,p.H)],['the longest single pupil is taken alone',p.T],['the eye room’s load is taken, whichever is larger',E],['the hearing room’s load is taken, whichever is larger',p.H]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'larger of '+(n+p.a+p.b)+', '+p.H+' and '+p.T+' = '+r; }});
/* pressing-time: the later of the due time and now plus the job's length */
nl('6·logi2.press',{cite:'the pressing-time technique',mk:()=>({m:pick([0,2,3,4,5]),d:pick([2,4,6,7,9,10,12])}),
  say:(p,x,nm)=>'a job takes '+nm+' hours and is due '+p.d+' hours after the start; it is now '+p.m+' hours after the start: give its pressing time',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=12?Q(Math.max(p.d,p.m+n)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r06logi2(Q(Math.max(p.d,p.m+n)),[['the earlier of the two is taken',Math.min(p.d,p.m+n)],['the due time alone is taken',p.d],['the finish if started now is taken, whatever the due time',p.m+n],['the job’s length is added to the due time',p.d+n]]); },
  ln:(x,p,r)=>'later of '+p.d+' and '+p.m+' + '+qs(x)+' = '+r});
sd('6·logi2.counts','6·logi2','job lengths and flights',()=>pick([pick([2,3,4,5,6,7,8]),pick([4,5,6,10])]));
//@st
const S_r06logi2=(a,b)=>qa(a,qn(b)), E_r06logi2=(a,b)=>a.p===b.p&&a.q===b.q, L_r06logi2=(a,b)=>a.p*b.q<b.p*a.q;
const V3_r06logi2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||E_r06logi2(v,r)||o.some(z=>E_r06logi2(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const T3_r06logi2=a=>{ const s=a.slice().sort((u,v)=>L_r06logi2(u,v)?-1:L_r06logi2(v,u)?1:0); return qa(qa(qm(s[0],Q(3)),qm(s[1],Q(2))),s[2]); };
/* neighbour-swap: one job's minutes, with two others, to the least total of the waits, shortest first */
T('6·logi2.wait','6·logi2','minutes','minutes','the neighbour-swap technique',
  (q,c)=>{ if(!(q.v.p>0)||!nice(q.v)||qf(q.v)>240) return null; const a=pk([2,3,4,5,6,8,10]), b=pk([2,3,4,5,6,8,10].filter(b=>b!==a)); return {a,b}; },
  p=>'that is the length of one job; two more jobs, of '+p.a+' and '+p.b+' minutes, arrive with it, and each waits until its own job is done; run shortest first: find the three waits added together, in minutes',
  (p,x)=>T3_r06logi2([x,Q(p.a),Q(p.b)]),
  (p,x)=>{ const s=[x,Q(p.a),Q(p.b)], r=T3_r06logi2(s), lo=s.slice().sort((u,v)=>L_r06logi2(u,v)?1:L_r06logi2(v,u)?-1:0);
    return V3_r06logi2(r,[[qa(qa(qm(lo[0],Q(3)),qm(lo[1],Q(2))),lo[2]),'the longest job is run first, to get it out of the way'],[qa(qa(x,Q(p.a)),Q(p.b)),'only the last job’s finish is counted'],[qa(qa(qm(x,Q(3)),Q(2*p.a)),Q(p.b)),'the jobs are run in the order they are listed'],[qa(qa(qm(x,Q(3)),Q(3*p.a)),Q(3*p.b)),'every job is taken to wait for all three']]); },{par:1});
/* due-date: a job's finishing time to its lateness, finish less due */
T('6·logi2.late','6·logi2','hours','hours','the due-date technique',
  (q,c)=>{ if(!(q.v.p>0)||!nice(q.v)||qf(q.v)>200) return null; const d=pk([1,2,3,4,5,6,8,9,10,12,15].filter(d=>d<qf(q.v))); return d?{d}:null; },
  p=>'that is when a job finishes, counted from the start, and it was due '+p.d+(p.d===1?' hour':' hours')+' after the start; its lateness is its finishing time less its due time: find the lateness in hours',
  (p,x)=>S_r06logi2(x,Q(p.d)),
  (p,x)=>V3_r06logi2(S_r06logi2(x,Q(p.d)),[[qa(x,Q(p.d)),'the due time is added, not taken off'],[x,'the finishing time is taken as the lateness'],[Q(p.d),'the due time is taken as the lateness'],[S_r06logi2(x,Q(p.d+1)),'the hour it falls due is counted as late too']]),{par:1});
//@src
S('6·logi2.s_copy','6·logi2','minutes','a copy job',()=>{ const n=pk([2,3,4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' brings a copy job to a shop at '+AT()+': it takes '+n+' minutes.'}; });
S('6·logi2.s_print','6·logi2','hours','a print job finishing',()=>{ const n=pk([5,7,9,10,12,14]), w=pk(WHO); return {v:Q(n),story:w+' sees a print job finish at '+AT()+' '+n+' hours after the shop opened.'}; });
