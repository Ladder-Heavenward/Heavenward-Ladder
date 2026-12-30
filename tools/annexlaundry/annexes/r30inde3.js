/* 30·inde3 How Long Must a Factory Simulation Run Before You Trust It? (industrial engineering, rung 30). Techniques: warm-up,
   replication, build-checking, fit-checking, model-line, twin. Numbers only from the page: runs of 12 hours with hours 1 and 2 dropped;
   ten replications, half-width 150, about 70 runs for 50, the runs needed grow as the square of the width wanted, halving the width
   takes four times the runs; one machine with busy share 0.8, ρ ÷ (1 − ρ) = 4. Other run lengths and rates are made-up cases.
   No link: fit-checking divides by a root of two spreads, and the twin’s interval uses t values read from a table; model-line has
   no amount, only a wiring of controller to model. */
//@nl
const W3_r30inde3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* replication: the half-width falls as one over the root of the runs, so a half-width k times smaller needs k² times the runs */
nl('30·inde3.runs',{cite:'the replication technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a model’s answer from '+nm+' replications has an interval '+p.k+' times as wide as the one wanted; give about how many replications the narrower interval needs',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.k*p.k<=999?Q(n*p.k*p.k):null; },
  w:(x,p)=>{ const n=x.p, k=p.k; return W3_r30inde3(Q(n*k*k),[['the runs are taken to go as the width',Q(n*k)],['the runs are cut, not raised',Q(n,k*k)],['the factor is added, not multiplied',Q(n+k*k)],['the runs are taken to go as the cube of the width',Q(n*k*k*k)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+'² = '+r});
/* build-checking: a cut-down case with a known answer: one machine, ρ = arrivals ÷ service, average in it ρ ÷ (1 − ρ) */
nl('30·inde3.build',{cite:'the build-checking technique',mk:()=>({s:pick([5,6,8,10,12,15,20])}),
  say:(p,x,nm)=>'to check a model’s program, one machine is run alone, bottles reaching it at random '+nm+' a minute and leaving at '+p.s+' a minute on average; give the average number in the machine that the model’s interval should cover',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.s))?qd(x,qsub(Q(p.s),x)):null,
  w:(x,p)=>W3_r30inde3(qd(x,qsub(Q(p.s),x)),[['the busy share is given, not the number in the machine',qd(x,Q(p.s))],['the idle share is put on top',qd(qsub(Q(p.s),x),x)],['the service rate is put on top',qd(Q(p.s),qsub(Q(p.s),x))],['the two rates are added below',qd(x,qa(Q(p.s),x))]]),
  ln:(x,p,r)=>'ρ ÷ (1 − ρ) = '+qs(x)+' ÷ ('+p.s+' − '+qs(x)+') = '+r});
sd('30·inde3.counts','30·inde3','replications and arrival rates',()=>pick([4,5,8,10,12,20,2,3,4]));
//@st
const EQ_r30inde3=(a,b)=>a.p*b.q===b.p*a.q;
const OK_r30inde3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V3_r30inde3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30inde3(v)||EQ_r30inde3(v,r)||o.some(z=>EQ_r30inde3(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* warm-up: the hours of a model run to the hours kept once the warm-up is dropped */
const W_r30inde3_warm=(p,x)=>V3_r30inde3(qa(x,Q(-p.w)),[[x,'the warm-up is kept in'],[Q(p.w),'the warm-up is kept and the rest dropped'],[qa(x,Q(-2*p.w)),'the warm-up is dropped from both ends of the run'],[qa(x,Q(p.w)),'the warm-up is added on']]);
T('30·inde3.warm','30·inde3','hours','hours','the warm-up technique',
  q=>{ const w=pk([1,2,3].filter(w=>q.v.q===1&&q.v.p>w+2&&q.v.p<=72&&W_r30inde3_warm({w},q.v).length===3)); return w?{w}:null; },
  p=>'that is the length of one run of a bottling line’s model started with every conveyor empty, and its first '+(p.w===1?'hour still remembers':p.w+' hours still remember')+' the empty start: find in hours how much of the run is kept for the average',
  (p,x)=>qa(x,Q(-p.w)),W_r30inde3_warm,{par:1});
//@src
S('30·inde3.s_run','30·inde3','hours','one run of a line model',()=>{ const n=pk([8,10,12,14,16,24]), w=pk(WHO); return {v:Q(n),story:w+' sets a model of a bottling line to run at '+AT()+': each run covers '+n+' hours of the line.'}; });
