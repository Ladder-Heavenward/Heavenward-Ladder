/* 30·comp7 How Do You Weigh a Risk Before It Happens? (computing, rung 30). Techniques: threat-tree, five-head, S-curve, changeover,
   recovery, five-stage.
   Numbers only from the page: an all-of step multiplies, an any-of step is one less the product of the misses; five heads scored 1 to
   10 and averaged; a ceiling K, K less the count left, the fastest finding rK/4 at half of K; going live fails with chance 0.2, a
   later part with 0.05, and the expected cost is the sure cost plus chance times the cost of failing; the most lost is the time between
   copies plus the time a copy takes to land, the time down the time to notice plus the size over the restore rate. Other chances,
   rates and sizes are made-up cases.
   No link: the five-stage technique locks data away and judges by a width with a square root; it has no exact amount to work. */
//@nl
const W_r30comp7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* threat-tree: an any-of step over two independent leaves, 1 in n and 1 in k */
nl('30·comp7.anyof',{cite:'the threat-tree technique',mk:()=>({k:pick([2,3,4,6])}),
  say:(p,x,nm)=>'an any-of step joins two ways in that happen independently, one with chance 1 in '+nm+' and the other 1 in '+p.k+'; give the chance of at least one',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>12) return null; const r=qa(Q(1),qn(qm(Q(n-1,n),Q(p.k-1,p.k)))); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp7(qa(Q(1),qn(qm(Q(n-1,n),Q(p.k-1,p.k)))),[['the chances are added, so the overlap counts twice',qa(Q(1,n),Q(1,p.k))],['the chances are multiplied, as for an all-of step',Q(1,n*p.k)],['the product of the misses is given, not one less it',qm(Q(n-1,n),Q(p.k-1,p.k))],['only the likelier leaf is kept',Q(1,Math.min(n,p.k))]]); },
  ln:(x,p,r)=>'1 − (1 − 1/'+qs(x)+')(1 − 1/'+p.k+') = '+r});
/* five-head: the score is the average of the five heads */
nl('30·comp7.heads',{cite:'the five-head technique',mk:()=>{ const h=[rint(1,10),rint(1,10),rint(1,10),rint(1,10)]; return {h}; },
  say:(p,x,nm)=>'a threat scores '+p.h.join(', ')+' on damage, repeatability, ease and users touched, and '+nm+' on ease of finding; give its five-head score',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=10?Q(p.h.reduce((a,b)=>a+b,0)+n,5):null; },
  w:(x,p)=>{ const n=wh(x), s=p.h.reduce((a,b)=>a+b,0)+n; return W_r30comp7(Q(s,5),[['the sum is not divided',s],['the sum is divided by four heads',Q(s,4)],['the worst head is taken as the score',Math.max(n,...p.h)],['the fifth head is left out of the average',Q(s-n,4)]]); },
  ln:(x,p,r)=>'('+p.h.join(' + ')+' + '+qs(x)+') ÷ 5 = '+r});
/* S-curve: the flaws left are the ceiling less the count found */
nl('30·comp7.left',{cite:'the S-curve technique',mk:()=>({c:pick([5,10,19,20,25])}),
  say:(p,x,nm)=>'the S-curve fitted to a program’s running count of flaws found has ceiling '+nm+', and '+p.c+' have been found so far; give how many are still to find',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.c+1&&n<=999?Q(n-p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp7(Q(n-p.c),[['the flaws found are given',p.c],['the ceiling is taken as the number left',n],['half the ceiling is taken as left, as at the steepest point',Number.isInteger(n/2)?n/2:Q(n,2)],['the found count is added',n+p.c]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.c+' = '+r});
/* S-curve: the finding rate peaks at rK/4 */
nl('30·comp7.peak',{cite:'the S-curve technique',mk:()=>({r:pick([Q(1,2),Q(3,4),Q(1),Q(3,2)])}),
  say:(p,x,nm)=>'a running count of flaws found follows an S-curve with ceiling '+nm+' and rate r = '+qs(p.r)+' a year; give the most flaws found in a year, at its steepest point',
  f:(x,p)=>{ const n=wh(x); return n&&n>=8&&n<=999?qm(x,qm(p.r,Q(1,4))):null; },
  w:(x,p)=>W_r30comp7(qm(x,qm(p.r,Q(1,4))),[['the 4 is taken as 2',qm(x,qm(p.r,Q(1,2)))],['the rate is left out',qm(x,Q(1,4))],['half the ceiling is given, where the peak sits, not its rate',qm(x,Q(1,2))],['the rate times the ceiling is given',qm(x,p.r)]]),
  ln:(x,p,r)=>qs(p.r)+' × '+qs(x)+' ÷ 4 = '+r});
/* recovery: on average a failure loses half the copy interval plus the landing time */
nl('30·comp7.avglost',{cite:'the recovery technique',mk:()=>({m:pick([Q(1,4),Q(1,2),Q(1)])}),
  say:(p,x,nm)=>'a backup scheme leaves '+nm+' hours between copies, and each copy takes '+qs(p.m)+' hour to land; for a failure at an evenly spread moment, give the hours of data lost on average',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=200?qa(qm(x,Q(1,2)),p.m):null; },
  w:(x,p)=>W_r30comp7(qa(qm(x,Q(1,2)),p.m),[['the worst case is given, not the average',qa(x,p.m)],['the landing time is left out',qm(x,Q(1,2))],['the landing time is halved too',qm(qa(x,p.m),Q(1,2))],['the whole interval is lost without the landing',x]]),
  ln:(x,p,r)=>'½ · '+qs(x)+' + '+qs(p.m)+' = '+r});
sd('30·comp7.counts','30·comp7','counts of flaws, scores and hours',()=>pick([pick([1,2,3,4,5,6,8,10,12]),pick([40,60,80,100,120]),pick([2,3,4,6,24])]));
//@st
const ok_r30comp7=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const W_r30comp7s=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r30comp7(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* changeover: the cost of a failed switch to the expected cost of failing, chance times cost */
T('30·comp7.risk','30·comp7','dollars','dollars','the changeover technique',
  q=>{ const m=pk([['going live all at once',Q(1,5)],['a later branch of a switch made in parts',Q(1,20)]].filter(m=>{ const r=qm(q.v,m[1]); return ok_r30comp7(r)&&nice(r)&&qf(r)>=1; })); return m?{s:m[0],c:m[1]}:null; },
  p=>'that is what it would cost if a new system failed on '+p.s+', which the team gives a chance of '+qs(p.c)+': find the expected cost of failing in dollars, the amount the plan’s price must carry for it',
  (p,x)=>qm(x,p.c),
  (p,x)=>W_r30comp7s(qm(x,p.c),[[x,'the chance is left out, as if failing were sure'],[qm(x,qa(Q(1),qn(p.c))),'the chance of going well is used'],[qd(x,p.c),'the cost is divided by the chance'],[qm(x,Q(1,2)),'failing is taken as even odds']]));
/* recovery: the time between copies to the most data lost, adding the time a copy takes to land */
T('30·comp7.lost','30·comp7','minutes','minutes','the recovery technique',
  (q,c)=>{ const m=pk([5,10,15].filter(m=>ok_r30comp7(qa(q.v,Q(m)))&&q.v.q===1&&q.v.p>=m&&q.v.p+m<=999)); return m?{m}:null; },
  p=>'that is the time between finished copies of a shop’s orders, and each copy takes '+p.m+' minutes to land; if the server dies just before a copy lands: find the most orders lost, counted in minutes',
  (p,x)=>qa(x,Q(p.m)),
  (p,x)=>W_r30comp7s(qa(x,Q(p.m)),[[x,'the time to land is left out'],[qa(qm(x,Q(1,2)),Q(p.m)),'the average loss is given, not the worst'],[qa(x,Q(2*p.m)),'the landing is counted twice'],[qm(x,Q(p.m)),'the landing time multiplies the interval']]),{par:1});
/* recovery: the size to restore to the time down, time to notice plus size over the restore rate */
T('30·comp7.down','30·comp7','megabytes','minutes','the recovery technique',
  (q,c)=>{ const m=pk([[100,30],[200,30],[500,60],[100,60],[250,20]].filter(([r,s])=>{ const t=qa(qd(q.v,Q(r)),Q(s)); return ok_r30comp7(t)&&nice(t)&&qf(t)<=999; })); return m?{r:m[0],s:m[1]}:null; },
  p=>'that is the size of a shop’s order store, restored at '+p.r+' megabytes a minute after '+p.s+' minutes to notice the failure and set up: find the longest the shop is down, in minutes',
  (p,x)=>qa(qd(x,Q(p.r)),Q(p.s)),
  (p,x)=>W_r30comp7s(qa(qd(x,Q(p.r)),Q(p.s)),[[qd(x,Q(p.r)),'the time to notice is left out'],[qa(qd(x,Q(2*p.r)),Q(p.s)),'the restore is taken at twice the rate'],[qa(qd(x,Q(p.r)),Q(2*p.s)),'the setting up is counted twice'],[Q(p.s),'the restore is taken to take no time']]));
//@src
S('30·comp7.s_fail','30·comp7','dollars','the cost of a failed switch',()=>{ const n=pk([5000,10000,12500,20000,40000,50000]), w=pk(WHO); return {v:Q(n),story:w+' prices what a failed switch to a new records system would cost at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
S('30·comp7.s_copy','30·comp7','minutes','a backup schedule',()=>{ const n=pk([15,30,60,120,360]), w=pk(WHO); return {v:Q(n),story:w+' sets the backups of an order server at '+AT()+' to finish one every '+n+' minutes.'}; });
S('30·comp7.s_store','30·comp7','megabytes','an order store',()=>{ const n=pk([3000,6000,9000,12000,30000,60000]), w=pk(WHO); return {v:Q(n),story:w+' checks the size of an order store at '+AT()+': '+n.toLocaleString('en-US')+' megabytes.'}; });
