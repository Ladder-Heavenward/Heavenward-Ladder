/* 14·stat2 How Should You Spend a Limited Number of Tests? (sampling). Techniques: pooling, square-root, finite-share, split.
   Numbers only from the page: a carrier chance of one in a hundred, pools of 10, about 0.2 tests a donation (2√p); priors 0.81,
   0.09, 0.09, 0.01 giving 2.56 checks; six households, two picked: factor 4/5; 1,000 farms, 100 large spreading 400 and 900 small
   spreading 30, picks split 40 : 27. Teaching cases said as cases (other rates one in a square, other priors whose roots are
   tenths, other wholes and samples, other groups). Square roots only of squares: the rung has the root, not its decimals. */
//@nl
/* pooling: a carrier chance of one in N to the best pool size, √N */
nl('14·stat2.pool',{cite:'the pooling technique',mk:()=>({}),
  say:(p,x,nm)=>'something rare is carried by one donation in '+nm+'; mixing pools and retesting every member of a positive pool, give the pool size that makes the expected tests least',
  f:x=>{ const n=wh(x); if(!n||n<9||n>900) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?Q(r):null; },
  w:x=>{ const r=Math.round(Math.sqrt(x.p)); return [['the pool is made as big as one in N',x],['the tests per donation, 2 over the root, are given instead',Q(2,r)],['the root is taken as half the number',qm(x,Q(1,2))]]; },
  ln:(x,p,r)=>'best pool = 1 ÷ √p = √'+qs(x)+' = '+r});
/* split: a fixed sample split among two groups in proportion to size times spread; the picks for the first group */
nl('14·stat2.split',{cite:'the split technique',mk:()=>pick([{N1:100,s1:400,N2:900,s2:30},{N1:200,s1:300,N2:800,s2:50},{N1:100,s1:300,N2:900,s2:20},{N1:100,s1:150,N2:900,s2:25},{N1:200,s1:200,N2:800,s2:25}]),
  say:(p,x,nm)=>'a sample of '+nm+' farms is split between '+p.N1+' large farms whose flocks spread about '+p.s1+' and '+p.N2+' small farms whose flocks spread about '+p.s2+'; give the picks for the large farms that make the estimated total’s spread least',
  f:(x,p)=>{ const n=wh(x); if(!n) return null; const A=p.N1*p.s1, B=p.N2*p.s2, v=qm(x,Q(A,A+B)); return v.q===1&&v.p>0&&v.p<=p.N1?v:null; },
  w:(x,p)=>{ const A=p.N1*p.s1, B=p.N2*p.s2; return [['the picks are split by size alone',qm(x,Q(p.N1,p.N1+p.N2))],['the picks are split by spread alone',qm(x,Q(p.s1,p.s1+p.s2))],['the large farms’ part is given to the small farms',qm(x,Q(B,A+B))]]; },
  ln:(x,p,r)=>'n₁ = n · N₁σ₁ ÷ (N₁σ₁ + N₂σ₂) = '+qs(x)+' · '+(p.N1*p.s1)+' ÷ '+(p.N1*p.s1+p.N2*p.s2)+' = '+r});
/* finite-share: the spread squared of a mean drawn with putting back, times (N − n)/(N − 1) when drawn without */
nl('14·stat2.finite',{cite:'the finite-share technique',mk:()=>pick([{N:6,n:2},{N:10,n:4},{N:21,n:5},{N:13,n:4},{N:100,n:10},{N:9,n:3}]),
  say:(p,x,nm)=>'the spread squared of the mean of '+p.n+' picks put back from a whole of '+p.N+' is '+nm+'; give it for '+p.n+' picks drawn without putting back',
  f:(x,p)=>qpos(x)?qm(x,Q(p.N-p.n,p.N-1)):null,
  w:(x,p)=>[['the whole less one is not used below',qm(x,Q(p.N-p.n,p.N))],['the sample’s share is used in place of what is left',qm(x,Q(p.n,p.N))],['the factor is left out',x]],
  ln:(x,p,r)=>'times (N − n)/(N − 1) = '+qs(x)+' · '+(p.N-p.n)+'/'+(p.N-1)+' = '+r});
sd('14·stat2.rates','14·stat2','carrier chances, one in',()=>pick([25,64,100,144,400,900]));
sd('14·stat2.samples','14·stat2','sample sizes and spreads squared',()=>pick([67,100,50,80,24,Q(58,12),Q(9,2),20,40]));
//@st
SING['tests']='test';
/* pooling: tests a lab can run to the donations they screen, at about 2/√N tests a donation for a carrier chance of one in N */
T('14·stat2.screen','14·stat2','tests','people','the pooling technique',
  q=>{ if(qf(q.v)>20000) return null; const N=pk([64,100,144,400,900].filter(N=>{ const v=qm(q.v,Q(Math.sqrt(N),2)); return nice(v)&&v.q===1; })); return N?{N}:null; },
  p=>'that is how many tests a lab can run; one donation in '+p.N+' carries an infection, so it mixes pools of about √'+p.N+', '+Math.sqrt(p.N)+' donations, and retests every member of a positive pool, which costs about twice the root of the chance, '+qs(Q(2,Math.sqrt(p.N)))+' tests a donation: find how many donations those tests screen, one donor a donation, in people',
  (p,x)=>qm(x,Q(Math.sqrt(p.N),2)),
  (p,x)=>[[qm(x,Q(Math.sqrt(p.N))),'the retests of positive pools are left out: one test a pool'],[x,'pooling is taken to save nothing: one test a donation'],[qm(x,Q(2,Math.sqrt(p.N))),'the tests are multiplied by the tests a donation, not divided']]);
/* square-root: hours a check takes to the expected hours to find the target, checks drawn with chance ∝ √prior; least checks (Σ√p)² */
T('14·stat2.roots','14·stat2','hours','hours','the square-root technique',
  q=>{ if(qf(q.v)>100) return null; const k=pk([[['0.81','0.09','0.09','0.01'],[9,3,3,1],10],[['9/16','1/4','1/16','1/16','1/16'],[3,2,1,1,1],4],[['4/9','4/9','1/9'],[2,2,1],3],[['4/9','1/9','1/9','1/9','1/9','1/9'],[2,1,1,1,1,1],3]].filter(([,r,d])=>{ const s=r.reduce((a,b)=>a+b,0); return nice(qm(q.v,Q(s*s,d*d))); })); if(!k) return null; const s=k[1].reduce((a,b)=>a+b,0); return {P:k[0],W:Q(s*s,k[2]*k[2]),S:Q(s,k[2])}; },
  p=>'that is how long one inspection takes, one a day; a pest is hidden in one of '+p.P.length+' places whose chances are '+p.P.slice(0,-1).join(', ')+' and '+p.P[p.P.length-1]+', and each day’s place is drawn fresh with a chance in proportion to the square root of its chance: find the expected hours of inspection until it is found',
  (p,x)=>qm(x,p.W),
  (p,x)=>[[qm(x,Q(p.P.length)),'the places are checked in proportion to their chances, which does no better than checking all alike'],[qm(x,p.S),'the sum of the square roots is not squared'],[x,'the pest is taken to be found on the first day']]);
//@src
S('14·stat2.s_lab','14·stat2','tests','a lab’s tests for a day',()=>{ const n=pk([20,40,60,80,100,200,300]), w=pk(WHO); return {v:Q(n),story:w+' runs a blood bank’s screening lab at '+AT()+', which can afford '+n+' tests a day.'}; });
S('14·stat2.s_check','14·stat2','hours','one inspection',()=>{ const n=pk([1,2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' inspects lorries for a beetle pest at '+AT()+'; opening and searching one lorry takes '+n+' hour'+(n>1?'s':'')+'.'}; });
//@rg
/* pooling: tests per donation against the pool size, about 1/k + k/N; the least is at k = √N */
K({id:'14·stat2.pools',step:'14·stat2',title:'the best pool size',make(){
  const r=pk([5,8,10,12]), N=r*r, f=k=>1/k+k/N, X=4*r, Y=1;
  const right=String(r), o=four(right,[String(N),String(2*r),String(Math.round(r/2)),String(r+3)]); if(!o) return null;
  return card(this,{ix:String(N),fig:plot({x:[0,X],y:[0,Y],sx:r>=10?5:2,sy:0.25,xl:'pool size',yl:'tests a donation',parts:[{t:'fn',f,from:1,to:X,n:160}]},'expected tests a donation against the pool size'),
    ask:'One donation in '+N+' carries an infection. The curve gives about how many tests each donation costs when pools of a given size are mixed and every member of a positive pool is retested. What pool size costs least?',right,opts:o,
    why:'Pooling technique: the tests a donation are about 1/k + k/'+N+', one part falling and one rising, least where the parts are equal, at k = √'+N+' = '+r+', and then about '+(r%2?'2/'+r:'1/'+(r/2))+' tests a donation. Pools of '+N+' would almost always turn positive.'}); }});
