/* 30·logi4 Does a Steadier Clerk Shorten the Line? (logistics, rung 30). Techniques: spread-wait, three-factor, full-room, fixed-fleet,
   give-up, conservation. Numbers from the page: 24 an hour, 2 minutes, ρ = 0.8, waits 8 and 4 minutes; variations 0.25 and 0.5, 5 minutes,
   ρ 0.9 and 0.8, 16.9, 11.3 and 7.5 minutes; a car wash with room for 3 to wait, 10 an hour against 12; 4 looms, 0.1 and 0.5 an hour;
   callers giving up at 6 an hour; three windows, ρ = 0.6, a walk of 1.5 minutes round, a walking part of 1.5 minutes; retries at 0.2 a minute.
   No link: the give-up technique sums an endless list of chances that the page rounds (3.19), and the retry term of the conservation
   technique is the same busy-ness factor the spread-wait station already carries. */
//@nl
const W_r30logi4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* full-room: with room for K in all, the share turned away is ρ^K(1 − ρ)/(1 − ρ^(K+1)), or 1/(K + 1) when ρ = 1 */
const PK_r30logi4=(K,r)=>{ if(qe(r,Q(1))) return Q(1,K+1); let t=Q(1); for(let i=0;i<K;i++) t=qm(t,r); return qd(qm(t,qsub(Q(1),r)),qsub(Q(1),qm(t,r))); };
nl('30·logi4.room',{cite:'the full-room technique',mk:()=>pick([{r:Q(1),s:'as fast as they come'},{r:Q(1),s:'as fast as they come'},{r:Q(1,2),s:'twice as fast as they come'},{r:Q(2),s:'half as fast as they come'}]),
  say:(p,x,nm)=>'a counter with one server, who works on average '+p.s+', exponential, holds at most '+nm+' customers, the one served included, and arrivals come as a rare-arrival stream; one who finds it full leaves: give the share turned away',
  f:(x,p)=>{ const K=wh(x); if(K===null||K<1||K>11) return null; const r=PK_r30logi4(K,p.r); return r.q<=12?r:null; },
  w:(x,p)=>{ const K=wh(x); let t=Q(1); for(let i=0;i<K;i++) t=qm(t,p.r); return W_r30logi4(PK_r30logi4(K,p.r),[['the room is counted without the one being served',K>1?PK_r30logi4(K-1,p.r):null],['the plain power ρ^K is taken, not scaled to add to 1',t],['one more place is counted in the room',PK_r30logi4(K+1,p.r)],['the share served is given',qsub(Q(1),PK_r30logi4(K,p.r))],['two places too many are counted in the room',PK_r30logi4(K+2,p.r)],['the share is taken as one over the room',Q(1,K)]]); },
  ln:(x,p,r)=>'p_K = ρ^K(1 − ρ) ÷ (1 − ρ^(K+1)) with ρ = '+qs(p.r)+', K = '+qs(x)+' = '+r});
/* fixed-fleet: M machines and one fitter, a breakdown rate over the repair rate of r; the fitter is busy 1 − p₀ */
nl('30·logi4.fleet',{cite:'the fixed-fleet technique',mk:()=>({M:pick([1,2,2])}),
  say:(p,x,nm)=>(p.M===1?'one machine is':p.M+' machines are')+' kept running by one fitter, and a running machine breaks down at '+nm+' times the rate a repair is done, both exponential; the cut line gives each steady chance from the one before: give the share of the time the fitter is busy, 1 − p₀',
  f:(x,p)=>{ if(!qpos(x)) return null; const S=qa(qa(Q(1),qm(x,Q(p.M))),qm(qm(x,x),Q(p.M*(p.M-1)))); const r=qsub(Q(1),qd(Q(1),S)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const S=qa(qa(Q(1),qm(x,Q(p.M))),qm(qm(x,x),Q(p.M*(p.M-1)))); return W_r30logi4(qsub(Q(1),qd(Q(1),S)),[['the idle share p₀ is given',qd(Q(1),S)],['breakdowns are taken at a fixed rate from the whole fleet, so busy-ness is M times the ratio',qm(x,Q(p.M))],['the first factor alone is scaled, as if one machine at most were down',qd(qm(x,Q(p.M)),qa(Q(1),qm(x,Q(p.M))))]]); },
  ln:(x,p,r)=>'chances 1 : '+p.M+'·'+qs(x)+(p.M>1?' : '+p.M+'·'+(p.M-1)+'·'+qs(x)+'²':'')+', 1 − 1 ÷ sum = '+r});
sd('30·logi4.counts','30·logi4','room sizes and rate ratios',()=>pick([1,2,3,4,5,Q(1,2),Q(1,3),Q(1,4)]));
//@st
const OK_r30logi4=v=>{ if(!v||!(v.p>0)||!nice(v)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30logi4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30logi4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r30logi4=(a,b)=>qa(a,qn(b));
/* spread-wait: the wait before service is ρ/(1 − ρ) × E S × (1 + c²)/2 */
T('30·logi4.spread','30·logi4','minutes','minutes','the spread-wait technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=300)) return null; const m=pk([[1,2,0,'0, perfectly steady'],[4,5,0,'0, perfectly steady'],[4,5,1,'1, exponential'],[3,4,1,'1, exponential'],[2,3,2,'2, wilder than exponential'],[1,2,2,'2, wilder than exponential']].filter(([a,b,c2])=>OK_r30logi4(qm(q.v,Q(a*(1+c2),2*(b-a)))))); return m?{a:m[0],b:m[1],c:m[2],s:m[3]}:null; },
  p=>'that is the average service time at one counter fed by a rare-arrival stream and busy a share '+p.a+'/'+p.b+' of the time, with services of variation '+p.s+'; the wait before service is ρ/(1 − ρ) × E S × (1 + c²)/2: find that wait in minutes',
  (p,x)=>qm(x,Q(p.a*(1+p.c),2*(p.b-p.a))),
  (p,x)=>V_r30logi4(qm(x,Q(p.a*(1+p.c),2*(p.b-p.a))),[[qm(x,Q(p.a,p.b-p.a)),'the spread is left out, as if every service were exponential'],[qm(x,Q(p.a*(1+p.c),p.b-p.a)),'the 2 under (1 + c²) is dropped'],[qm(x,Q(1+p.c,2)),'the busy-ness term is left out'],[qm(x,Q(p.a*(1+p.c),2*p.b)),'ρ is used in place of ρ/(1 − ρ)']]));
/* three-factor: the wait is (c_a² + c_s²)/2 × ρ/(1 − ρ) × the service time */
T('30·logi4.three','30·logi4','minutes','minutes','the three-factor technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=300)) return null; const m=pk([[Q(1,4),Q(1,2),'0.25','0.5',9,10,'0.9'],[Q(1,4),Q(1,4),'0.25','0.25',9,10,'0.9'],[Q(1,4),Q(1,2),'0.25','0.5',4,5,'0.8'],[Q(1),Q(1,2),'1','0.5',4,5,'0.8'],[Q(1,2),Q(1,2),'0.5','0.5',3,4,'0.75']].filter(m=>OK_r30logi4(qm(q.v,qm(qd(qa(m[0],m[1]),Q(2)),Q(m[4],m[5]-m[4])))))); return m?{ca:m[0],cs:m[1],as:m[2],ss:m[3],a:m[4],b:m[5],rs:m[6]}:null; },
  p=>'that is the average job time at a workstation busy '+p.rs+' of the time, whose arrivals have gaps of variation '+p.as+' and whose jobs have variation '+p.ss+'; the wait is the variation term (c_a² + c_s²)/2 times the busy-ness term ρ/(1 − ρ) times the job time: find that wait in minutes',
  (p,x)=>qm(x,qm(qd(qa(p.ca,p.cs),Q(2)),Q(p.a,p.b-p.a))),
  (p,x)=>V_r30logi4(qm(x,qm(qd(qa(p.ca,p.cs),Q(2)),Q(p.a,p.b-p.a))),[[qm(x,qm(qa(p.ca,p.cs),Q(p.a,p.b-p.a))),'the two variations are added and not halved'],[qm(x,qm(qd(qa(p.ca,p.cs),Q(2)),Q(p.a,p.b))),'ρ is used in place of ρ/(1 − ρ)'],[qm(x,qm(qd(qa(p.ca,p.cs),Q(2)),Q(p.b,p.b-p.a))),'1/(1 − ρ) is used in place of ρ/(1 − ρ)'],[qm(x,Q(p.a,p.b-p.a)),'the variation term is left out']]));
/* full-room: the rate served is the arrival rate times one less the share turned away */
const PK2_r30logi4=(K,a,b)=>{ if(a===b) return Q(1,K+1); const r=Q(a,b); let t=Q(1); for(let i=0;i<K;i++) t=qm(t,r); return qd(qm(t,SUB_r30logi4(Q(1),r)),SUB_r30logi4(Q(1),qm(t,r))); };
T('30·logi4.served','30·logi4','people a minute','people a minute','the full-room technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=100)) return null; const m=pk([[1,1,1,'as fast as they come'],[3,1,1,'as fast as they come'],[4,1,1,'as fast as they come'],[1,1,2,'twice as fast as they come'],[1,2,1,'half as fast as they come']].filter(([K,a,b])=>OK_r30logi4(qm(q.v,SUB_r30logi4(Q(1),PK2_r30logi4(K,a,b)))))); return m?{K:m[0],a:m[1],b:m[2],s:m[3]}:null; },
  p=>'that is the rate customers come, as a rare-arrival stream, to one counter whose server works on average '+p.s+', exponential, with room for '+(p.K===1?'nobody':p.K-1)+' to wait; one who finds '+p.K+' there leaves, and the share turned away is the full room’s steady chance: find the rate served, in people a minute',
  (p,x)=>qm(x,SUB_r30logi4(Q(1),PK2_r30logi4(p.K,p.a,p.b))),
  (p,x)=>V_r30logi4(qm(x,SUB_r30logi4(Q(1),PK2_r30logi4(p.K,p.a,p.b))),[[qm(x,PK2_r30logi4(p.K,p.a,p.b)),'the rate turned away is given'],[x,'nobody is taken to be turned away'],[qm(x,SUB_r30logi4(Q(1),PK2_r30logi4(p.K+1,p.a,p.b))),'the room is counted with one place too many'],[p.K>1?qm(x,SUB_r30logi4(Q(1),PK2_r30logi4(p.K-1,p.a,p.b))):null,'the one being served is left out of the room']]));
/* conservation: walking round N equal windows served until empty adds s(1 − ρ/N)/(2(1 − ρ)) to the wait */
T('30·logi4.walk','30·logi4','minutes','minutes','the conservation technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=120)) return null; const m=pk([[1,2,2],[1,2,4],[3,4,3],[3,4,2],[4,5,4]].filter(([a,b,N])=>OK_r30logi4(qm(q.v,Q(N*b-a,2*N*(b-a)))))); return m?{a:m[0],b:m[1],N:m[2]}:null; },
  p=>'that is the time one server takes to walk once round its '+p.N+' equal windows, serving each until it is empty, busy a share '+p.a+'/'+p.b+' in all; walking adds s(1 − ρ/N)/(2(1 − ρ)) to the wait: find that added wait in minutes',
  (p,x)=>qm(x,Q(p.N*p.b-p.a,2*p.N*(p.b-p.a))),
  (p,x)=>V_r30logi4(qm(x,Q(p.N*p.b-p.a,2*p.N*(p.b-p.a))),[[qm(x,Q(p.b,2*(p.b-p.a))),'the ρ/N is left out'],[qm(x,Q(p.N*p.b-p.a,p.N*(p.b-p.a))),'the 2 below is dropped'],[qm(x,Q(1,2)),'the walk is halved and nothing more'],[qm(x,Q(p.N*p.b-p.a,2*p.N*p.b)),'1 − ρ is left out below']]));
//@src
S('30·logi4.s_clerk','30·logi4','minutes','a clerk’s time a customer',()=>{ const n=pk([2,3,4,5,6,10]), w=pk(WHO); return {v:Q(n),story:w+' times the clerk at a post office at '+AT()+': '+n+' minutes a customer on average.'}; });
S('30·logi4.s_arrive','30·logi4','people a minute','customers coming to a counter',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' counts customers coming to a counter at '+AT()+': '+n+' a minute, one by one at random.'}; });
