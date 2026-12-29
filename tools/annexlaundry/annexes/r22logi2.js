/* 22·logi2 How Many Trips Will a New Town Make? (routing and transport). Techniques: rate-by-kind, four-step, fitted-pull,
   town-round, empty-home. Numbers only from the page: rates of 3, 6, 6 and 10 trips a day a home by kind, one town-wide 5.5;
   3 trips drawn a job, 1 a home, 30,000 made against 30,500 drawn; trips 2000 and 600 at 10 and 20 km, b ≈ 1.74 (b = 2 on 15econ66's
   line, 10/(1 + 2)); 0.8 households a job and 0.4 service jobs a household; filled from within with chance 0.6, 2.5 moves.
   Made-up cases, said as cases: other drawn and made totals, sizes and powers that give a whole root, and household and job shares
   whose rounds shrink by a half or two fifths, so every answer stays exact.
   New unit 'homes' (households in a zone): no live unit counts homes; ways in by s_zone, town-round and the back of rate-by-kind,
   out by rate-by-kind. Jobs are carried as 'people', the workers who hold them. */
//@nl
const W_r22logi2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* empty-home: n new homes, each empty home filled from within with chance p: n/(1 − p) moves on average */
nl('22·logi2.moves',{cite:'the empty-home technique',mk:()=>({p:pick([Q(3,5),Q(1,2),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'a town builds '+nm+' new homes, and each home left empty is filled from within the town with chance '+qs(p.p)+', passing the empty place on; give the moves the new homes set off, on average',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?qd(x,qsub(Q(1),p.p)):null; },
  w:(x,p)=>W_r22logi2(qd(x,qsub(Q(1),p.p)),[['one new home is taken to set off one move',x],['the move into the new home itself is left out',qm(x,qd(p.p,qsub(Q(1),p.p)))],['the chance of filling from within is used where the chance of ending belongs',qd(x,p.p)],['only the first two moves are counted',qm(x,qa(Q(1),p.p))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(p.p)+') = '+r});
/* fitted-pull: trips in the ratio t for distances in the ratio 2, equal sizes: b = log₂ t */
nl('22·logi2.power',{cite:'the fitted-pull technique',mk:()=>({}),
  say:(p,x,nm)=>'two towns of equal size lie one twice as far from a centre as the other, and '+nm+' times as many trips go to the nearer; give the power of distance b that the counts choose',
  f:x=>{ const t=wh(x); return t&&t>=2&&t<=512&&!(t&(t-1))?Q(Math.round(Math.log2(t))):null; },
  w:x=>{ const t=wh(x); if(!t) return []; const b=Math.round(Math.log2(t)); return W_r22logi2(Q(b),[['the power is taken as two, whatever the counts',2],['the ratio of trips is halved, not its log taken',t/2],['the ratio of trips is taken as the power',t],['one is added for the doubled distance',b+1]]); },
  ln:(x,p,r)=>qs(x)+' = 2^b, so b = log₂ '+qs(x)+' = '+r});
/* town-round: outside jobs J to all the town's jobs, J/(1 − ab) */
nl('22·logi2.round',{cite:'the town-round technique',mk:()=>pick([{a:Q(4,5),b:Q(1,2)},{a:Q(1,2),b:Q(1)},{a:Q(3,4),b:Q(2,3)},{a:Q(4,5),b:Q(1,4)}]),
  say:(p,x,nm)=>'a works brings '+nm+' jobs that sell to the outside world; each job brings '+qs(p.a)+' of a household and each household needs '+qs(p.b)+' of a job serving the town, round after round; give all the jobs the town settles at',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?qd(x,qsub(Q(1),qm(p.a,p.b))):null; },
  w:(x,p)=>{ const k=qm(p.a,p.b); return W_r22logi2(qd(x,qsub(Q(1),k)),[['the chain is stopped after one round',qm(x,qa(Q(1),k))],['the households are given, not the jobs',qd(qm(x,p.a),qsub(Q(1),k))],['the outside jobs are left out',qm(x,qd(k,qsub(Q(1),k)))],['the two shares are added, not multiplied',qpos(qsub(Q(1),qa(p.a,p.b)))?qd(x,qsub(Q(1),qa(p.a,p.b))):null],['only the service jobs of the first round are added',qa(x,qm(x,p.b))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(p.a)+' × '+qs(p.b)+') = '+r});
sd('22·logi2.counts','22·logi2','new homes, outside jobs and ratios of trips',()=>pick([pick([1,2,3,4,6,10,12,20,30,60,100,120]),pick([2,4,8,16,32])]));
//@st
const V_r22logi2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['homes']='home';
/* rate-by-kind: homes of one kind to trips a day; the kind is the case */
T('22·logi2.kind','22·logi2','homes','trips a day','the rate-by-kind technique',
  q=>{ if(q.v.q!==1) return null; const k=pk([['of 1 or 2 people with no car',3],['of 1 or 2 people with a car',6],['of 3 or more people with no car',6],['of 3 or more people with a car',10]]); return {k:k[1],s:k[0]}; },
  p=>'those are homes in a new zone, all '+p.s+', and a survey of households like them counts '+p.k+' trips a day from home for each: find the trips a day they make',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r22logi2(qm(x,Q(p.k)),[[qm(x,Q(11,2)),'one town-wide rate of 5.5 is used, with the old town’s mix'],[x,'each home is taken to make one trip'],[qm(x,Q(p.k===3?10:3)),'the rate of another kind of household is read'],[qd(x,Q(p.k)),'the homes are divided by the rate']]));
/* four-step: the trips a zone draws, scaled by trips made over trips drawn in all */
T('22·logi2.scale','22·logi2','trips a day','trips a day','the four-step technique',
  q=>{ const c=pk([[3000,3600],[2200,2400],[2700,3000],[4000,5000],[3300,3000],[3600,3000]].filter(([m,d])=>nice(qm(q.v,Q(m,d))))); return c?{m:c[0],d:c[1]}:null; },
  p=>'that is the trips a zone draws by the rates on its jobs and homes; over all the zones the rates draw '+p.d.toLocaleString('en-US')+' trips a day while the homes make '+p.m.toLocaleString('en-US')+', and the trips made are trusted more: find this zone’s trips drawn after scaling',
  (p,x)=>qm(x,Q(p.m,p.d)),
  (p,x)=>V_r22logi2(qm(x,Q(p.m,p.d)),[[qm(x,Q(p.d,p.m)),'the factor is turned upside down'],[qa(x,Q(p.m-p.d)),'the whole difference is given to this zone'],[qm(x,Q(1,3)),'the trips are shared equally among three zones'],[qm(x,Q(2*p.m-p.d,p.m)),'the shortfall is taken off as a share of trips made']]));
/* fitted-pull: kilometres between two centres to the line of equal pull, D/(1 + (L/S)^(1/b)) from the smaller */
T('22·logi2.line','22·logi2','kilometres','kilometres','the fitted-pull technique',
  q=>{ const c=pk([[4,2,2],[9,2,3],[8,3,2],[16,2,4],[4,1,4],[27,3,3]].filter(([L,b,k])=>nice(qd(q.v,Q(1+k))))); return c?{L:c[0],b:c[1],k:c[2]}:null; },
  p=>'that is the distance between two centres, one '+p.L+' times the size of the other, and the trips to a place go as its size over the distance to the power '+p.b+': find how far from the smaller centre the line of equal pull lies, in kilometres',
  (p,x)=>qd(x,Q(1+p.k)),
  (p,x)=>V_r22logi2(qd(x,Q(1+p.k)),[[qd(x,Q(1+p.L)),'the sizes are used without the root the power calls for'],[qd(x,Q(2)),'the line is put halfway'],[qm(x,Q(p.k,1+p.k)),'the distance is measured from the larger centre'],[qd(x,Q(p.k)),'the one is left out of one plus the ratio']]));
/* town-round: people in outside-selling jobs to the households the town settles at, a/(1 − ab) */
T('22·logi2.town','22·logi2','people','homes','the town-round technique',
  q=>{ if(q.v.q!==1) return null; const c=pk([[Q(4,5),Q(1,2)],[Q(1,2),Q(1)],[Q(3,4),Q(2,3)],[Q(4,5),Q(1,4)]].filter(([a,b])=>{ const v=qd(qm(q.v,a),qa(Q(1),qn(qm(a,b)))); return v.q===1; })); return c?{a:c[0],b:c[1]}:null; },
  p=>'those are the people working at a new works that sells to the outside world; each job brings '+qs(p.a)+' of a household to live nearby, and each household needs '+qs(p.b)+' of a job serving the town, whose workers bring households of their own, round after round: find the households, each in its own home, that the town settles at',
  (p,x)=>qd(qm(x,p.a),qa(Q(1),qn(qm(p.a,p.b)))),
  (p,x)=>{ const k=qm(p.a,p.b); return V_r22logi2(qd(qm(x,p.a),qa(Q(1),qn(k))),[[qm(x,p.a),'the chain is stopped at the first round'],[qd(x,qa(Q(1),qn(k))),'the jobs are given, not the households'],[qm(qm(x,p.a),qa(Q(1),k)),'only one round of service jobs is added'],[qd(x,p.a),'the jobs are divided by the households a job']]); });
//@src
S('22·logi2.s_zone','22·logi2','homes','a new zone of homes',()=>{ const n=pk([300,400,800,1200,1500,3000]), w=pk(WHO); return {v:Q(n),story:w+' plans a new zone of '+n.toLocaleString('en-US')+' homes at '+AT()+'.'}; });
S('22·logi2.s_works','22·logi2','people','a new works',()=>{ const n=pk([200,500,1000,1200,1500]), w=pk(WHO); return {v:Q(n),story:w+' hears at '+AT()+' that a new works will employ '+n.toLocaleString('en-US')+' people, all making goods sold outside the town.'}; });
