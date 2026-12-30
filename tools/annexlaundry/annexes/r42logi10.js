/* 42·logi10 How Do You Bring a Project In Sooner? (project management). Techniques: arrow-and-dummy, hold-up, buying-days,
   limited-crew, three-guess, pooled-buffer, chance-network. Numbers only from the page: hold-ups min(length, least slack beside)
   priced at 3 thousand a day (D 15, G 6); three guesses 4, 6, 14 → (4 + 24 + 14)/6 = 7, widths (b − a)/6 with squares adding;
   paddings 5, 2, 5 pooled as √54; a test of 1 day passing with chance 0.8, rework 2 days, T = 1 + 0.2(2 + T) = 1.75; a special
   fixing with chance 0.1 adding 5 days, 5.75 + 0.5 = 6.25. Other lengths, slacks, rents, guesses and chances are made-up cases.
   The rent is written as thousand dollars, the web's unit for it (the page says only "3 thousand").
   No link: arrow-and-dummy draws order, not amounts; buying-days and limited-crew choose speed-ups and start days on a whole
   network, so their result is not a step on one amount; the bell's chance in three-guess needs the normal table, not exact. */
//@nl
const W_r42logi10=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q<1||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* hold-up: a task on the longest chain holds up the finish by the lesser of its length and the least slack beside it */
const L_r42logi10_hold=(n,s)=>[['the task is taken to hold up its whole length',n],['the least slack beside it is given whatever its length',s],['the slack is taken off the length',n-s],['the slack is added to the length',n+s]];
nl('42·logi10.hold',{cite:'the hold-up technique',mk:()=>({s:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a task on the longest chain of a project is '+nm+' days long, and the tasks running beside it have at least '+p.s+(p.s===1?' day':' days')+' of slack; give its hold-up, the days the finish would come in if it took no time',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>200) return null; const r=Q(Math.min(n,p.s)); return W_r42logi10(r,L_r42logi10_hold(n,p.s)).length===3?r:null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42logi10(Q(Math.min(n,p.s)),L_r42logi10_hold(n,p.s)); },
  ln:(x,p,r)=>'hold-up = min('+qs(x)+', '+p.s+') = '+r});
/* three-guess: the squared width of a task, ((b − a)/6)², from the gap between its best and worst guesses */
nl('42·logi10.width',{cite:'the three-guess technique',mk:()=>({}),
  say:(p,x,nm)=>'a task’s best and worst guesses are '+nm+' days apart; give the square of its three-guess width, the gap over six, the amount that adds along a chain',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=72?Q(n*n,36):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42logi10(Q(n*n,36),[['the width is not squared',Q(n,6)],['the six is not squared',Q(n*n,6)],['the gap is taken over three, not six',Q(n*n,9)],['the gap is squared and not divided',n*n]]); },
  ln:(x,p,r)=>'('+qs(x)+' ÷ 6)² = '+r});
/* pooled-buffer: one buffer, the root of the summed squared paddings */
nl('42·logi10.pool',{cite:'the pooled-buffer technique',mk:()=>({}),
  say:(p,x,nm)=>'the squared paddings of the tasks on a chain add to '+nm+'; give the pooled buffer, the root of that sum, in days',
  f:x=>{ const n=wh(x); if(n===null||n<4||n>999) return null; const s=Math.round(Math.sqrt(n)); return s*s===n?Q(s):null; },
  w:x=>{ const n=wh(x), s=Math.round(Math.sqrt(n)); return W_r42logi10(Q(s),[['the sum is not rooted',n],['the sum is halved, as the half rule halves the padding',Q(n,2)],['the root is halved as well',Q(s,2)],['the root is doubled for both ends',2*s]]); },
  ln:(x,p,r)=>'√'+qs(x)+' = '+r});
/* chance-network: a test of 1 day that passes with chance c, rework of x days, as often as it takes: T = (1 + (1 − c)x) ÷ c */
nl('42·logi10.loop',{cite:'the chance-network technique',mk:()=>({c:pick([Q(1,2),Q(2,3),Q(3,4),Q(4,5)])}),
  say:(p,x,nm)=>'a part is tested in 1 day and passes with chance '+qs(p.c)+'; when it fails it is reworked in '+nm+' days and tested again, as many times as it takes; give the average time from the start of a test to a pass, in days',
  f:(x,p)=>{ if(!x||!(x.p>0)||x.q>4) return null; const f=qa(Q(1),qm(p.c,Q(-1))), r=qd(qa(Q(1),qm(f,x)),p.c); return W_r42logi10(r,[['the part is taken to fail at most once',qa(Q(1),qm(f,x))],['every try is counted with its rework',qd(qa(Q(1),x),p.c)],['the rework is left out, the tries only',qd(Q(1),p.c)],['the chance of failing is used where the chance of passing belongs',qd(qa(Q(1),qm(f,x)),f)]]).length===3&&r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const f=qa(Q(1),qm(p.c,Q(-1))), r=qd(qa(Q(1),qm(f,x)),p.c); return W_r42logi10(r,[['the part is taken to fail at most once',qa(Q(1),qm(f,x))],['every try is counted with its rework',qd(qa(Q(1),x),p.c)],['the rework is left out, the tries only',qd(Q(1),p.c)],['the chance of failing is used where the chance of passing belongs',qd(qa(Q(1),qm(f,x)),f)]]); },
  ln:(x,p,r)=>'T = 1 + (1 − '+qs(p.c)+')('+qs(x)+' + T), so T = (1 + '+qs(qa(Q(1),qm(p.c,Q(-1))))+' × '+qs(x)+') ÷ '+qs(p.c)+' = '+r});
sd('42·logi10.counts','42·logi10','days of tasks, gaps between guesses and squared paddings',()=>pick([pick([1,2,3,4,5,6,8,10]),pick([6,12,18,24,30,36]),pick([9,16,25,36,49,64,81,100,121])]));
//@st
const OK_r42logi10=v=>!!v&&v.q>=1&&v.p>0&&Number.isFinite(v.p)&&(10*v.p)%v.q===0&&v.p>=v.q&&10*v.p<=9999*v.q;
const V_r42logi10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r42logi10(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* hold-up: days of hold-up to its price, at what a day of the finish is worth */
const L_r42logi10_price=(x,r)=>[[qd(x,Q(r)),'the days are divided by the worth of a day'],[qa(x,Q(r)),'the worth of a day is added to the days'],[x,'the days are taken as the price']];
T('42·logi10.price','42·logi10','days','thousand dollars','the hold-up technique',
  q=>{ const r=pk([2,3,4,5,6,7,8].filter(r=>{ const v=qm(q.v,Q(r)); return OK_r42logi10(v)&&V_r42logi10(v,L_r42logi10_price(q.v,r)).length===3; })); return r?{r}:null; },
  p=>'that is the hold-up of a task on a project’s longest chain, the days the finish would come in if the task took no time, and each day sooner earns '+p.r+' thousand dollars in rent: find what the hold-up is worth, in thousand dollars',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V_r42logi10(qm(x,Q(p.r)),L_r42logi10_price(x,p.r)));
/* three-guess: a task's likely time to its average, (a + 4m + b)/6, best a = m − d, worst b = m + e */
const C_r42logi10=[[2,8],[1,4],[2,5],[1,7],[3,9],[2,11],[1,10],[3,6],[2,2],[1,13]];
const A_r42logi10=(m,d,e)=>qd(qa(qm(m,Q(6)),Q(e-d)),Q(6));
const L_r42logi10_avg=(m,d,e)=>[[qd(qa(qm(m,Q(3)),Q(e-d)),Q(3)),'the three guesses are averaged evenly'],[m,'the likely time is taken as the average'],[Q(d+e,6),'the width is given, not the average'],[qd(qa(qm(m,Q(6)),Q(e-d)),Q(4)),'the sum is taken over four, not six']];
T('42·logi10.avg','42·logi10','days','days','the three-guess technique',
  (q,c)=>{ const k=pk(C_r42logi10.filter(([d,e])=>{ const r=A_r42logi10(q.v,d,e); return qf(q.v)>d&&q.v.q===1&&OK_r42logi10(r)&&V_r42logi10(r,L_r42logi10_avg(q.v,d,e)).length===3; })); return k?{a:qa(q.v,Q(-k[0])),b:qa(q.v,Q(k[1])),d:k[0],e:k[1]}:null; },
  p=>'that is the likely time of a task, its best case is '+qs(p.a)+(qe(p.a,Q(1))?' day':' days')+' and its worst '+qs(p.b)+' days, and its three-guess average is the best plus four times the likely plus the worst, over six: find that average in days',
  (p,x)=>A_r42logi10(x,p.d,p.e),
  (p,x)=>V_r42logi10(A_r42logi10(x,p.d,p.e),L_r42logi10_avg(x,p.d,p.e)),{par:1});
/* chance-network: a listed risk at its average, chance c of t more days */
const L_r42logi10_risk=(x,c,t)=>[[qa(x,Q(t)),'the risk is counted in full, as if certain'],[x,'the risk is left out'],[qm(x,qa(Q(1),c)),'the chance is put on the whole time'],[qm(qa(x,Q(t)),c),'the chance is put on the whole time with the risk added']];
T('42·logi10.risk','42·logi10','days','days','the chance-network technique',
  (q,c)=>{ const k=pk([[Q(1,10),5],[Q(1,10),10],[Q(1,5),5],[Q(1,4),2],[Q(1,4),4],[Q(1,2),3],[Q(1,5),10],[Q(1,2),4]].filter(([c,t])=>{ const r=qa(q.v,qm(c,Q(t))); return OK_r42logi10(r)&&V_r42logi10(r,L_r42logi10_risk(q.v,c,t)).length===3; })); return k?{c:k[0],t:k[1]}:null; },
  p=>'that is the average time to make a part and test it until it passes, and with chance '+qs(p.c)+' a special fixing must also be ordered, adding '+p.t+' days whatever happens: find the average time in days, the risk counted at its chance times its time',
  (p,x)=>qa(x,qm(p.c,Q(p.t))),
  (p,x)=>V_r42logi10(qa(x,qm(p.c,Q(p.t))),L_r42logi10_risk(x,p.c,p.t)),{par:1});
//@src
S('42·logi10.s_likely','42·logi10','days','a crew’s likely time',()=>{ const n=pk([3,4,5,6,8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' asks a crew at '+AT()+' how long its task will likely take: '+n+' days.'}; });
