/* 6·eng2 How Do You Invent a Better Design? (engineering). Techniques: pass-round, job, fewest-parts, clash, ideal.
   Numbers only from the page: 6 people, 6 sheets of 6 rows of 3 ideas, 5 minutes a round, 108 ideas in 30 minutes; job costs and
   worths (2 over 6, 1 over 5); fewest-parts count times 3 seconds over the real fitting time (2 · 3 ÷ 63, 2 · 3 ÷ 9); n features
   each way reach n times n cells; ideal ratio 2 ÷ 24 against 2 ÷ 7. Cases in the links are made-up teaching numbers.
   No link: the ideal technique's ratio is useful jobs over cost, the same move as the job link's worth over cost. */
//@nl
const W3_r06eng2=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?Q(v0):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r06eng2=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* pass-round: n people, n sheets, n rows a sheet, k ideas a row */
nl('6·eng2.ideas',{cite:'the pass-round technique',mk:()=>({k:pick([2,3,4]),m:pick([4,5])}),
  say:(p,x,nm)=>'round a table sit '+nm+' people with a sheet each, and each writes '+p.k+' ideas in a row in '+p.m+' minutes and passes the sheet on, until every person has written on every sheet; give the ideas on all the sheets',
  f:(x,p)=>{ const n=wh(x); return n&&n>=3&&n<=12&&n*n*p.k<=999?Q(n*n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r06eng2(Q(n*n*p.k),[['the minutes are taken as rows: '+n+' · '+p.k+' · '+p.m,n*p.k*p.m],['one sheet is counted, not all of them',n*p.k],['the ideas in a row are forgotten',n*n],['each sheet is taken to stop one person short of going round',n*(n-1)*p.k]]); },
  ln:(x,p,r)=>qs(x)+' sheets · '+qs(x)+' rows · '+p.k+' = '+r});
/* job: a job's worth, the least known cost of doing it, over what the design spends on it */
nl('6·eng2.worth',{cite:'the job technique',mk:()=>({a:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a design spends '+nm+' on one job, named as a verb and a noun, and the least anyone knows of for doing that job is '+p.a+'; give the job’s value ratio',
  f:(x,p)=>qpos(x)&&!qlt(x,Q(p.a))?OK_r06eng2(qd(Q(p.a),x)):null,
  w:(x,p)=>W3_r06eng2(qd(Q(p.a),x),[['the ratio is turned over, cost over worth',qd(x,Q(p.a))],['the worth is taken from the cost',qsub(x,Q(p.a))],['the cost alone is used, as if the dearest part came first',x],['worth and cost are multiplied',qm(x,Q(p.a))]]),
  ln:(x,p,r)=>'worth ÷ cost = '+p.a+' ÷ '+qs(x)+' = '+r});
/* fewest-parts: the fitting score, count times 3 seconds over the real fitting time */
nl('6·eng2.fit',{cite:'the fewest-parts technique',mk:()=>({n:pick([1,2,3,4])}),
  say:(p,x,nm)=>'the parts of a design take '+nm+' seconds in all to fit, and '+p.n+' of them '+(p.n===1?'passes':'pass')+' at least one of the three questions; an easy part takes 3 seconds to fit: give the fitting score',
  f:(x,p)=>qpos(x)&&!qlt(x,Q(3*p.n))?OK_r06eng2(qd(Q(3*p.n),x)):null,
  w:(x,p)=>W3_r06eng2(qd(Q(3*p.n),x),[['the 3 seconds of an easy part are left out',qd(Q(p.n),x)],['the score is turned over, the real time over the ideal',qd(x,Q(3*p.n))],['the count is taken as the score',Q(p.n)],['the ideal time is taken from the real time',qsub(x,Q(3*p.n))]]),
  ln:(x,p,r)=>p.n+' · 3 ÷ '+qs(x)+' = '+r});
/* clash: n features to improve down the side and n that worsen along the top reach n times n cells */
nl('6·eng2.cells',{cite:'the clash technique',mk:()=>({}),
  say:(p,x,nm)=>'a clash table lists '+nm+' features to improve down the side and the same features again, as ones that worsen, along the top; give how many cells of prompts it has',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W3_r06eng2(Q(n*n),[['the side and the top are added',2*n],['only one side is counted',n],['the headings are counted as cells too',(n+1)*(n+1)],['the side is squared and doubled',2*n*n]]); },
  ln:(x,p,r)=>qs(x)+' × '+qs(x)+' = '+r});
sd('6·eng2.counts','6·eng2','people, parts and fitting times',()=>pick([pick([4,5,6,7,8]),pick([9,12,24,36,63]),pick([6,8,10,39])]));
//@st
const E_r06eng2=(a,b)=>a.p===b.p&&a.q===b.q;
const V3_r06eng2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||E_r06eng2(v,r)||o.some(z=>E_r06eng2(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pass-round: people round the table to the session's minutes, one round each */
T('6·eng2.rounds','6·eng2','people','minutes','the pass-round technique',
  (q,c)=>q.v.q===1&&q.v.p>=3&&q.v.p<=12?{m:pk([4,5,6]),k:pk([2,3])}:null,
  p=>'those people sit round a table with a sheet each; each round every one writes '+p.k+' ideas in '+p.m+' minutes and passes the sheet on, and the sheets go round until every person has written on every sheet: find the session’s length in minutes',
  (p,x)=>qm(x,Q(p.m)),
  (p,x)=>V3_r06eng2(qm(x,Q(p.m)),[[qm(qm(x,x),Q(p.m)),'every sheet’s rows are timed one after another, though the sheets are written at once'],[Q(p.m),'one round is taken as the whole session'],[qm(x,Q(p.m*p.k)),'each idea is given the round’s minutes'],[qm(qa(x,Q(-1)),Q(p.m)),'the first round is not counted']]));
//@src
S('6·eng2.s_team','6·eng2','people','a team for an ideas session',()=>{ const n=pk([4,5,6,7,8]), w=pk(WHO); return {v:Q(n),story:w+' gathers a team at '+AT()+' to find ideas for a new product: '+n+' people.'}; });
