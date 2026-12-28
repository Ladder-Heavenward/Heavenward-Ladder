/* 10·logi3 Do Gaps Grow or Die Out Along the Line? (logistics, rung 10). Techniques: gap-factor, shrink, holding, hand-off, order.
   Numbers only from the page: riders 1 a minute, a tenth of a minute to board each, so a factor of 1.1 a stop; control points every
   5 stops, 2 minutes of planned wait, half the gap error taken off; packers of 10 and 20 minutes a box, settled hand-off a third,
   factors of minus a half and minus two, 9 boxes an hour. Busier stops (2 to 10 riders a minute), other holding shares and other
   packers are made-up cases chosen so powers stay small fractions. No new units.
   All techniques linked. */
//@nl
const W_r10logi3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* gap-factor: riders a minute × boarding time of one is the share added; the factor is one plus it */
nl('10·logi3.factor',{cite:'the gap-factor technique',mk:()=>({}),
  say:(p,x,nm)=>'at each stop of a bus route, riders turn up at '+nm+' a minute and each takes a tenth of a minute to board; give the factor a bus’s gap error is multiplied by at each stop',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=30?qa(Q(1),Q(n,10)):null; },
  w:x=>W_r10logi3(qa(Q(1),Q(x.p,10)),[['the share added is given, not one plus it',Q(x.p,10)],['the boarding time is multiplied by the riders but read in whole minutes',Q(1+x.p)],['the share is taken off, as if a late bus caught up',x.p<10?qa(Q(1),Q(-x.p,10)):null],['the riders a minute are taken as the factor',x]]),
  ln:(x,p,r)=>'factor = 1 + '+qs(x)+' × 1/10 = '+r});
/* shrink: an error passed on by a factor of size b shrinks to e × bⁿ in size */
nl('10·logi3.shrink',{cite:'the shrink technique',mk:()=>pick([{t:'a half',b:Q(1,2),n:2},{t:'minus a half',b:Q(1,2),n:2},{t:'a half',b:Q(1,2),n:3},{t:'a third',b:Q(1,3),n:2},{t:'two thirds',b:Q(2,3),n:2},{t:'minus a half',b:Q(1,2),n:1}]),
  say:(p,x,nm)=>'an error of '+nm+' minutes is passed on by a fixed factor of '+p.t+' at each step; give its size after '+p.n+' step'+(p.n===1?'':'s')+', in minutes',
  f:(x,p)=>{ if(!qpos(x)) return null; let v=x; for(let i=0;i<p.n;i++) v=qm(v,p.b); return v; },
  w:(x,p)=>{ let v=x; for(let i=0;i<p.n;i++) v=qm(v,p.b); return W_r10logi3(v,[['the factor is taken off the error at each step, steps that add',qa(x,qm(Q(-p.n),p.b))],['the factor is used once, whatever the steps',qm(x,p.b)],['the error is divided by the factor at each step, so it grows',qd(x,qd(v,x))],['the error is multiplied by the factor times the steps',qm(x,qm(p.b,Q(p.n)))]]); },
  ln:(x,p,r)=>'size after '+p.n+' = '+qs(x)+' × ('+qs(p.b)+')'+(p.n===1?'':p.n===2?'²':'³')+' = '+r});
/* hand-off: the settled share is the slower pace over the sum of the paces, the faster’s minutes over the sum of the minutes */
nl('10·logi3.handoff',{cite:'the hand-off technique',mk:()=>({f:pick([5,10,15,20,30])}),
  say:(p,x,nm)=>'two packers carry boxes forward until the next takes over, the slower first: the slower packs a whole box in '+nm+' minutes and the faster in '+p.f+'; give the share of a box done at the settled hand-off point',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.f&&n<=200?Q(p.f,n+p.f):null; },
  w:(x,p)=>W_r10logi3(Q(p.f,x.p+p.f),[['the hand-off is taken to settle halfway',Q(1,2)],['the minutes are used as the paces, so the faster’s share is given',Q(x.p,x.p+p.f)],['the faster’s minutes are put over the slower’s',Q(p.f,x.p)],['the gap between the minutes is put over the slower’s',Q(x.p-p.f,x.p)]]),
  ln:(x,p,r)=>'settled point = (1/'+qs(x)+') ÷ (1/'+qs(x)+' + 1/'+p.f+') = '+p.f+'/('+qs(x)+' + '+p.f+') = '+r});
sd('10·logi3.counts','10·logi3','riders a minute and minutes a box',()=>pick([pick([1,2,3,5,10]),pick([12,15,20,25,30,40,60])]));
//@st
const F_r10logi3=a=>a.p/a.q;
const V_r10logi3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r10logi3(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r10logi3=(b,n)=>{ let v=Q(1); for(let i=0;i<n;i++) v=qm(v,b); return v; };
/* gap-factor: a gap error at one stop to the error n stops on, e × (1 + share)ⁿ */
T('10·logi3.grow','10·logi3','minutes','minutes','the gap-factor technique',
  q=>{ if(!(q.v.p>0)||F_r10logi3(q.v)>60) return null; const c=pk([[5,2],[5,3],[10,2],[10,3],[2,1],[5,1],[10,1]].filter(([r,n])=>nice(qm(q.v,P_r10logi3(Q(10+r,10),n)))&&F_r10logi3(qm(q.v,P_r10logi3(Q(10+r,10),n)))<=60)); return c?{r:c[0],n:c[1]}:null; },
  p=>'that is a bus’s gap error, the time since the bus ahead passed less the plan, as it leaves a stop; at each stop riders turn up at '+p.r+' a minute and each takes a tenth of a minute to board, so each stop adds that share of the error: find the error '+p.n+' stop'+(p.n===1?'':'s')+' on, in minutes',
  (p,x)=>qm(x,P_r10logi3(Q(10+p.r,10),p.n)),
  (p,x)=>V_r10logi3(qm(x,P_r10logi3(Q(10+p.r,10),p.n)),[[qa(x,qm(x,Q(p.r*p.n,10))),'the share of the first error is added at each stop, steps that add'],[qm(x,P_r10logi3(Q(p.r,10),p.n)),'the share alone is used as the factor, without the one'],[qm(x,Q(10+p.r,10)),'the factor is used once, whatever the stops'],[x,'a late bus is taken to hold its place']]));
/* holding: a gap error at a control point to the wait there, the planned wait less half the error */
T('10·logi3.hold','10·logi3','minutes','minutes','the holding technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const c0=pk([[2,2],[3,2],[4,2],[2,4],[3,3]].filter(([W,k])=>qf(q.v)<W*k&&nice(qa(Q(W),qm(q.v,Q(-1,k)))))); return c0?{W:c0[0],k:c0[1]}:null; },
  p=>'that is how late a bus is on its gap when it reaches a control point, where the timetable gives it '+p.W+' minutes of planned wait; the holding rule waits the planned time less '+(p.k===2?'half':p.k===3?'a third':'a quarter')+' of the gap error: find its wait in minutes',
  (p,x)=>qa(Q(p.W),qm(x,Q(-1,p.k))),
  (p,x)=>V_r10logi3(qa(Q(p.W),qm(x,Q(-1,p.k))),[[qa(Q(p.W),qm(x,Q(1,p.k))),'the late bus is held longer, not less'],[qm(x,Q(1,p.k)),'the share of the error is given, not the wait'],[qa(Q(p.W),qn(x)),'the whole error is taken off the wait'],[Q(p.W),'the bus is held the planned time whatever its error']]));
/* order: the slower packer’s minutes a box to the boxes an hour the bench makes, slowest first, the paces added */
T('10·logi3.bench','10·logi3','minutes','boxes an hour','the order technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r10logi3(q.v)>120) return null; const f=pk([5,6,10,12,15,20,30].filter(f=>qf(q.v)>f&&nice(qa(Q(60,f),qd(Q(60),q.v))))); return f?{f}:null; },
  p=>'that is how long the slower of two packers takes over a whole box; the other packs one in '+p.f+' minutes, and they carry boxes forward until the next takes over, slowest first, so the hand-offs settle: find the boxes an hour the bench makes',
  (p,x)=>qa(Q(60,p.f),qd(Q(60),x)),
  (p,x)=>V_r10logi3(qa(Q(60,p.f),qd(Q(60),x)),[[Q(60,p.f),'the faster packer’s pace is taken for the bench'],[qd(Q(60),x),'the slower packer’s pace is taken for the bench'],[qd(Q(120),qa(x,Q(p.f))),'the minutes are averaged, as if each packed alone in turn'],[qd(Q(60),qa(x,Q(p.f))),'the minutes are added, as if one packer did both shares']]));
//@src
S('10·logi3.s_late','10·logi3','minutes','a late bus',()=>{ const n=pk([1,2,3]), h=pk([0,1]), w=pk(WHO); return {v:h&&n<3?Q(2*n+1,2):Q(n),story:w+' times a bus at its first stop at '+AT()+': it leaves '+(h&&n<3?(n+'½'):n)+' minute'+(n===1&&!h?'':'s')+' behind its plan.'}; });
