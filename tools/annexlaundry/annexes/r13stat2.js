/* 13·stat2 Can a Result Look Good Just Because of What Got Counted? (statistics, rung 13). Techniques: moving-member, who-could-not,
   empty-years, many-small, group-level, like-with-like, two-questions, farther-shell. Numbers only from the page: means 7 and 2 rising
   to 8 and 2.5; pin at year 5 of 10 years watched, 2 deaths in 20 pin holders; risks 10 and 2 in 100, the pills halving and the salt
   cutting a quarter; school means 2 to 6 hours and 65 to 85 points; country rates 2 and 50 per 1,000; school means 60 and 40, slope
   one half, start 50; each reading one shell nearer with chance one quarter. Other groups, sizes and spans are cases.
   No link: the who-could-not technique asks who could have been in a group, a question of how it was formed, not a count. */
//@nl
const W_r13stat2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* moving-member: a member d below a group's mean leaves; the n − 1 left have mean m + d ÷ (n − 1) */
nl('13·stat2.move',{cite:'the moving-member technique',mk:()=>({n:pick([3,4,5,6]),d:pick([1,2,3,4,6])}),
  say:(p,x,nm)=>'a group of '+p.n+' members has a mean of '+nm+', and one member whose value is '+p.d+' below that mean moves to another group; give the mean of the '+(p.n-1)+' left',
  f:(x,p)=>{ const m=wh(x); return m&&m>p.d&&m<=200?qa(x,Q(p.d,p.n-1)):null; },
  w:(x,p)=>W_r13stat2(qa(x,Q(p.d,p.n-1)),[['the mean is taken not to change when a member leaves',x],['the mean is taken to fall when a low member leaves',qsub(x,Q(p.d,p.n-1))],['the total left is still shared over '+p.n,qa(x,Q(p.d,p.n))],['the whole gap is added to the mean',qa(x,Q(p.d))]]),
  ln:(x,p,r)=>'('+p.n+' · '+qs(x)+' − ('+qs(x)+' − '+p.d+')) ÷ '+(p.n-1)+' = '+qs(x)+' + '+p.d+'/'+(p.n-1)+' = '+r});
/* empty-years: n pin holders, pin at year a, watched to year T; deaths per 100 years counted only after the pin */
nl('13·stat2.rate',{cite:'the empty-years technique',mk:()=>({k:pick([1,2,3,4]),a:5,T:pick([10,15,20])}),
  say:(p,x,nm)=>'workers watched for '+p.T+' years earn a pin at year '+p.a+'; '+nm+' earn one and '+p.k+' of them '+(p.k===1?'dies':'die')+' afterwards; give the pin holders’ deaths per 100 years, counting only years after the pin',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.k&&n<=200?Q(100*p.k,n*(p.T-p.a)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r13stat2(Q(100*p.k,n*(p.T-p.a)),[['every year from the start is credited to the pin',Q(100*p.k,n*p.T)],['the deaths are shared over the people, not the years',Q(100*p.k,n)],['the years before the pin are counted instead of after',Q(100*p.k,n*p.a)]]); },
  ln:(x,p,r)=>'100 · '+p.k+' ÷ ('+qs(x)+' · ('+p.T+' − '+p.a+')) = '+r});
/* group-level: the slope across school means, a rise of x points over means from 2 to 6 hours */
nl('13·stat2.slope',{cite:'the group-level technique',mk:()=>({}),
  say:(p,x,nm)=>'the mean weekly homework of three schools runs from 2 to 6 hours, and their mean scores rise by '+nm+' points from the first school to the last; give the slope across the group means, in points an hour',
  f:x=>qpos(x)&&x.p<=400?qd(x,Q(4)):null,
  w:x=>W_r13stat2(qd(x,Q(4)),[['the slope is turned over',qd(Q(4),x)],['the top school’s 6 hours are taken as the run',qd(x,Q(6))],['the rise is taken as the slope',x],['the 2 hours of one pupil’s gap inside a school are taken as the run',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (6 − 2) = '+r});
/* two-questions: the summer score of a pupil who starts at s in a school whose mean is m both times, slope one half: m + ½(s − m) */
nl('13·stat2.same',{cite:'the two-questions technique',mk:()=>({s:pick([40,50,60,70])}),
  say:(p,x,nm)=>'in a school whose mean score is '+nm+' in autumn and in summer, the best line from autumn to summer has slope one half and passes through the means; give the summer score it reads for a pupil who started at '+p.s,
  f:(x,p)=>{ const m=wh(x); return m&&m>=20&&m<=100&&m!==p.s?qd(qa(x,Q(p.s)),Q(2)):null; },
  w:(x,p)=>W_r13stat2(qd(qa(x,Q(p.s)),Q(2)),[['the pupil is taken to keep the autumn score, every gain 0',Q(p.s)],['the pupil is taken to land on the school’s mean',x],['the drift is taken away from the mean, not toward it',qsub(qd(qm(Q(3),Q(p.s)),Q(2)),qd(x,Q(2)))]]),
  ln:(x,p,r)=>qs(x)+' + ½ · ('+p.s+' − '+qs(x)+') = '+r});
/* farther-shell: of a shell's stars, a quarter are read one shell nearer */
nl('13·stat2.shell',{cite:'the farther-shell technique',mk:()=>({}),
  say:(p,x,nm)=>'a shell of a star catalogue holds '+nm+' stars, and each reading lands one shell nearer with chance one quarter, one shell farther with chance one quarter, and in the right shell otherwise; give how many are read in the shell next nearer',
  f:x=>{ const n=wh(x); return n&&n%4===0&&n<=2000?Q(n/4):null; },
  w:x=>W_r13stat2(Q(x.p/4),[['the two quarters that leave are both counted as going nearer',Q(x.p/2)],['the stars that stay in the right shell are counted',Q(x.p/2)],['the stars that stay are taken as the three quarters',Q(3*x.p/4)],['the shell’s stars are all taken to read right',x]]),
  ln:(x,p,r)=>qs(x)+' · ¼ = '+r});
sd('13·stat2.counts','13·stat2','group means, sizes and rises',()=>pick([pick([7,2,8,6,10,65,85,60,40,34]),pick([20,30,10,16,24]),pick([300,400,500,100,200])]));
//@st
const OK_r13stat2=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000;
const V_r13stat2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13stat2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const S_r13stat2=(a,b)=>qa(a,qn(b));
/* many-small: the people in a group to the cases a plan spares them, size × risk gap */
const P_r13stat2=[[Q(1,10),Q(1,2),'10 in 100','halves it',Q(1,20)],[Q(1,10),Q(3,4),'10 in 100','cuts it by a quarter',Q(1,40)],[Q(1,50),Q(3,4),'2 in 100','cuts it by a quarter',Q(1,200)],[Q(1,50),Q(1,2),'2 in 100','halves it',Q(1,100)]];
T('13·stat2.spared','13·stat2','people','people','the many-small technique',
  q=>{ const c=pk(P_r13stat2.filter(c=>OK_r13stat2(qm(q.v,c[4]))&&q.v.q===1)); return c?{r:c[0],k:c[1],t:c[2],u:c[3],g:c[4]}:null; },
  p=>'that is the number of people in a group with a '+p.t+' chance of a stroke over ten years, and a plan '+p.u+'; the cases it prevents are the group’s size times its risk gap: find how many people it spares a stroke',
  (p,x)=>qm(x,p.g),
  (p,x)=>V_r13stat2(qm(x,p.g),[[qm(x,qm(p.r,p.k)),'the cases still left are given'],[qm(x,p.r),'every case in the group is taken as prevented'],[qm(x,S_r13stat2(Q(1),p.k)),'the cut is taken as a share of the people, not of the risk']]));
/* like-with-like: the people in one age band to the deaths the standard rate gives them, r per 1,000 */
T('13·stat2.expect','13·stat2','people','people','the like-with-like technique',
  q=>{ if(q.v.q!==1) return null; const r=pk([2,4,5,10,20,25,50].filter(r=>OK_r13stat2(qm(q.v,Q(r,1000))))); return r?{r}:null; },
  p=>'that is the number of people in one age band of a town, and the country loses '+p.r+' people in 1,000 of that band a year; the town’s expected deaths are each band’s people times the country’s rate for that band: find this band’s expected deaths a year',
  (p,x)=>qm(x,Q(p.r,1000)),
  (p,x)=>V_r13stat2(qm(x,Q(p.r,1000)),[[qm(x,Q(p.r,100)),'the rate is read per 100, not per 1,000'],[qd(Q(1000*p.r),x),'the band is divided into the rate'],[qm(x,Q(1160,100000)),'the country’s whole rate is used, not the band’s']]));
/* empty-years: pin holders to the years they really held a pin, watched T years with the pin at year 5 */
T('13·stat2.pinyears','13·stat2','people','years','the empty-years technique',
  q=>{ if(q.v.q!==1||q.v.p>4000) return null; const T=pk([8,10,12,15].filter(T=>OK_r13stat2(qm(q.v,Q(T-5))))); return T?{T}:null; },
  p=>'that is the number of workers who earned a pin at year 5 of '+p.T+' years watched; a worker who died before year 5 never got one, so only the years after it belong to the pin: find the years to count with the pin',
  (p,x)=>qm(x,Q(p.T-5)),
  (p,x)=>V_r13stat2(qm(x,Q(p.T-5)),[[qm(x,Q(p.T)),'every year from the start is credited to the pin'],[qm(x,Q(5)),'the empty years before the pin are counted instead'],[qa(x,Q(p.T-5)),'the years are added, not multiplied']]));
//@src
S('13·stat2.s_town','13·stat2','people','a town’s adults',()=>{ const n=pk([1000,2000,3000,5000,9000,10000]), w=pk(WHO); return {v:Q(n),story:w+' counts the adults in one group of a town at '+AT()+': '+n.toLocaleString('en-US')+' people.'}; });
S('13·stat2.s_pins','13·stat2','people','workers given a pin',()=>{ const n=pk([10,20,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' finds at '+AT()+' that '+n+' workers of a mill earned a pin for five years’ work.'}; });
