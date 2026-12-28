/* 15·econ7 What Is a Promise to Pay Until You Die Worth? (economics, rung 15). Techniques: alive-weighting, shared-pot,
   fair-premium, held-amount, first-year, earned-year, policy-buying. Numbers only from the page: the made-up table of 1,000 alive at
   85, 800, 600, 400, 200 and 0 after (chances 0.8, 0.6, 0.4, 0.2); 5,000 a year shared among those alive (6.25 a member weighted, 25
   to each of 200 survivors); 200 of the 800 at 86 die in each of four years, a chance of 1/4; the fair premium is the payout’s worth
   over the worth of 1 paid at each premium date while alive, one paid now (1 + 1.8162); a pension of 1 a year for life from 65 worth 12
   at 65, a chance of 0.9 of reaching 65, a discount of 0.6139 for ten years.
   Other payments, group sizes and discounts are cases (a discount said as a premise, as the page takes 12 and 0.9).
   No link: held-amount and first-year (each needs the page's four-place discount factors over several years, no exact small case),
   policy-buying (1.12 to the power of the years, no exact small case). */
//@nl
const W3_r15econ7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* alive-weighting: of n alive now, d die in each year; the chance of being alive t years on is those alive then over those alive now */
nl('15·econ7.chance',{cite:'the alive-weighting technique',mk:()=>pick([{d:100,t:1},{d:100,t:2},{d:200,t:1},{d:1,t:1},{d:2,t:1},{d:1,t:2},{d:3,t:1},{d:10,t:1}]),
  say:(p,x,nm)=>'of a group born together, '+nm+' are alive now and '+p.d+' die in each year that follows; give the chance that one of them is alive '+p.t+' year'+(p.t===1?'':'s')+' on',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.d*p.t?Q(n-p.d*p.t,n):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r15econ7(Q(n-p.d*p.t,n),[['the chance of dying by then is given',Q(p.d*p.t,n)],['only one year’s deaths are counted',Q(n-p.d,n)],['the deaths are counted over one more year',n>p.d*(p.t+1)?Q(n-p.d*(p.t+1),n):null]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+(p.d*p.t)+') ÷ '+qs(x)+' = '+r});
/* shared-pot: a fixed yearly sum shared among the survivors, each survivor's payout the sum over those alive */
nl('15·econ7.pot',{cite:'the shared-pot technique',mk:()=>({s:pick([600,1200,2400,3600])}),
  say:(p,x,nm)=>'a pot pays out '+p.s.toLocaleString('en-US')+' dollars at the end of each year, shared among whoever of a group is still alive, and '+nm+' of them are alive this year; give each survivor’s payout, in dollars',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?Q(p.s,n):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r15econ7(Q(p.s,n),[['the sum is shared among one survivor too few',n>2?Q(p.s,n-1):null],['the sum is shared among one too many',Q(p.s,n+1)],['the survivors are taken to share half the sum',Q(p.s,2*n)]]); },
  ln:(x,p,r)=>p.s+' ÷ '+qs(x)+' = '+r});
/* held-amount: of those alive, an equal number die in each of the n years left, so the chance of dying in the first is 1/n */
nl('15·econ7.dying',{cite:'the held-amount technique',mk:()=>({}),
  say:(p,x,nm)=>'by a life table, of those alive now an equal number die in each of the next '+nm+' years and none is left after; give the chance that one of them dies in the first of those years',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(1,n):null; },
  w:x=>{ const n=wh(x); return W3_r15econ7(Q(1,n),[['one year too many is counted',Q(1,n+1)],['the chance of living through the year is given',Q(n-1,n)],['a year’s deaths are taken as a fifth of the group, as they were from the start',n!==5?Q(1,5):Q(1,4)]]); },
  ln:(x,p,r)=>'1 ÷ '+qs(x)+' = '+r});
sd('15·econ7.counts','15·econ7','groups and years',()=>pick([2,3,4,5,6,8,10,12,600,800,1000,1200,400,500]));
//@st
const OK_r15econ7=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.p/v.q<1||v.p/v.q>99999) return false; let t=v,k=0; while(t.q!==1&&k<4){ t=qm(t,Q(10)); k++; } return t.q===1&&String(t.p).replace(/0+$/,'').length<=4; };
const V3_r15econ7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r15econ7(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* alive-weighting: a payment made only if alive, at an age of the table, to its average worth */
T('15·econ7.alive','15·econ7','dollars','dollars','the alive-weighting technique',
  q=>{ const z=pk([[1,4,5],[2,3,5],[3,2,5],[4,1,5]].filter(([t,a,b])=>OK_r15econ7(qm(q.v,Q(a,b))))); return z?{t:z[0],c:Q(z[1],z[2])}:null; },
  p=>'that is a payment due '+p.t+' year'+(p.t===1?'':'s')+' from now to someone of 85, made only if they are alive then, and of 1,000 alive at 85 a table has '+(1000*p.c.p/p.c.q)+' alive '+p.t+' year'+(p.t===1?'':'s')+' on: find what it is worth on average, before counting the wait, in dollars',
  (p,x)=>qm(x,p.c),
  (p,x)=>V3_r15econ7(qm(x,p.c),[[x,'the payment is taken as sure'],[qm(x,qa(Q(1),qn(p.c))),'the chance of dying is used'],[qd(x,p.c),'the payment is divided by the chance'],[qm(x,qa(p.c,Q(1,5))),'the chance a year earlier is read from the table']]));
/* shared-pot: a fixed yearly sum shared among survivors to each member's share weighted by the chance of being alive */
T('15·econ7.share','15·econ7','dollars a year','dollars a year','the shared-pot technique',
  q=>{ const z=pk([[1000,800],[1000,600],[500,400],[200,100],[100,60],[1000,400]].filter(([n,s])=>OK_r15econ7(qd(q.v,Q(n)))&&OK_r15econ7(qd(q.v,Q(s))))); return z?{n:z[0],s:z[1]}:null; },
  p=>'that is the sum a pot pays out each year, shared among the survivors of a group that started '+p.n.toLocaleString('en-US')+' strong, '+p.s+' of whom are alive this year; weighted by the chance of being alive to take it: find each member’s share of it, in dollars',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V3_r15econ7(qd(x,Q(p.n)),[[qd(x,Q(p.s)),'a survivor’s payout is given, not weighted by the chance of being alive'],[qm(qd(x,Q(p.n)),Q(p.s,p.n)),'the chance is applied twice'],[qd(x,Q(p.n-p.s)),'the sum is shared among those who have died'],[x,'the whole sum is taken as each member’s']]));
/* fair-premium: the payout's worth now to the steady premium, over the worth of 1 paid at each premium date while alive */
T('15·econ7.premium','15·econ7','dollars','dollars a year','the fair-premium technique',
  q=>{ const z=pk([[5,Q(2)],[4,Q(3,2)],[10,Q(4)],[6,Q(3)],[5,Q(9,4)]].filter(([n,a])=>OK_r15econ7(qd(q.v,qa(Q(1),a))))); return z?{n:z[0],a:z[1]}:null; },
  p=>'that is what a payout at death is worth now, and premiums are paid at the start of each year while alive, for at most '+p.n+' years; 1 paid at each later premium date while alive is worth '+qs(p.a)+' now, and the first premium is paid today: find the fair yearly premium in dollars',
  (p,x)=>qd(x,qa(Q(1),p.a)),
  (p,x)=>V3_r15econ7(qd(x,qa(Q(1),p.a)),[[qd(x,Q(p.n)),'the worth now is shared over the years'],[qd(x,p.a),'the premium paid today is forgotten'],[qm(x,qa(Q(1),p.a)),'the worth is multiplied by the premiums’ worth'],[qd(x,qa(Q(2),p.a)),'one premium too many is counted']]));
/* earned-year: the pension earned so far, a year, to its worth now: 12 at 65, a discount for the wait, the chance of reaching 65 */
T('15·econ7.earned','15·econ7','dollars a year','dollars','the earned-year technique',
  q=>{ const z=pk([[10,Q(3,5),Q(9,10)],[14,Q(1,2),Q(9,10)],[6,Q(3,4),Q(19,20)],[10,Q(3,5),Q(4,5)],[14,Q(1,2),Q(4,5)],[6,Q(3,4),Q(9,10)],[2,Q(9,10),Q(19,20)]].filter(([y,d,c])=>OK_r15econ7(qm(qm(qm(q.v,Q(12)),d),c)))); return z?{y:z[0],d:z[1],c:z[2]}:null; },
  p=>'that is the pension a worker has earned so far, paid each year for life from 65; take as premises that 1 a year for life from 65 is worth 12 at 65, that '+p.y+' years of waiting count at '+qs(p.d)+' of their worth, and that the chance of reaching 65 is '+qs(p.c)+': find the earned worth now, in dollars',
  (p,x)=>qm(qm(qm(x,Q(12)),p.d),p.c),
  (p,x)=>V3_r15econ7(qm(qm(qm(x,Q(12)),p.d),p.c),[[qm(qm(x,Q(12)),p.d),'the chance of reaching 65 is left out'],[qm(qm(x,Q(12)),p.c),'the wait is not counted'],[qm(qm(x,p.d),p.c),'the 12 for a life of payments is forgotten'],[qm(x,Q(12)),'neither the wait nor the chance is counted']]));
//@src
S('15·econ7.s_pay','15·econ7','dollars','a payment while alive',()=>{ const n=pk([1000,2000,5000,10000,20000]), w=pk(WHO); return {v:Q(n),story:w+' looks at a promise sold at '+AT()+' of '+n.toLocaleString('en-US')+' dollars, paid only if the holder is alive.'}; });
S('15·econ7.s_pension','15·econ7','dollars a year','a pension earned so far',()=>{ const n=pk([500,1000,2000,2500,5000]), w=pk(WHO); return {v:Q(n),story:w+' has earned a pension at '+AT()+' of '+n.toLocaleString('en-US')+' dollars a year for life from 65.'}; });
