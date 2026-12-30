/* 30·eng6 How Long Does a Hidden Failure Sit Unseen? (design methods, rung 30). Techniques: standby, half-interval,
   test-coverage, alarm-line.
   Numbers only from the page: a standby pump failing unseen at one in 20 000 hours, tested every 720 hours, is dead when called
   with chance λT/2 = 0.018 (weekly 0.0042); a test that sees 0.9 of the failures leaves the rest to the yearly overhaul,
   0.016 + 0.022; flags on 0.95 of dead and 0.02 of good parts, odds turned around (about half the flags false); per 1,000 calls
   18 dead and 982 good. Made-up cases: the other failure rates, coverages, overhaul ratios and flag shares in the links.
   No link: the standby technique (make a waiting part show its failure by giving it work or calling it on purpose) has nothing
   to count. */
//@nl
const W_r30eng6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r30eng6=r=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999?r:null;
/* alarm-line: the odds a part is dead are multiplied by the flag's likelihood ratio */
nl('30·eng6.odds',{cite:'the alarm-line technique',mk:()=>pick([{a:Q(9,10),b:Q(1,10)},{a:Q(19,20),b:Q(1,20)},{a:Q(4,5),b:Q(1,10)},{a:Q(9,10),b:Q(1,5)}]),
  say:(p,x,nm)=>'before a self-test the odds that a standby part is dead are '+nm+' (dead to good); the test flags '+qs(p.a)+' of dead parts and '+qs(p.b)+' of good ones; give the odds it is dead once flagged',
  f:(x,p)=>qpos(x)?R_r30eng6(qm(x,qd(p.a,p.b))):null,
  w:(x,p)=>W_r30eng6(qm(x,qd(p.a,p.b)),[['the odds are multiplied only by the share of dead parts flagged',qm(x,p.a)],['the ratio is turned upside down',qm(x,qd(p.b,p.a))],['the flag’s ratio is given, the odds before it left out',qd(p.a,p.b)],['the flag is taken to make it certain',Q(1)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.a)+'/'+qs(p.b)+' = '+r});
/* alarm-line: odds to the chance, o/(1 + o) */
nl('30·eng6.share',{cite:'the alarm-line technique',mk:()=>({}),
  say:(p,x,nm)=>'once a standby part is flagged, the odds that it is really dead are '+nm+' (dead to good); give the chance a flag is true',
  f:x=>qpos(x)?R_r30eng6(qd(x,qa(Q(1),x))):null,
  w:x=>W_r30eng6(qd(x,qa(Q(1),x)),[['the odds are taken as the chance',x],['the chance the flag is false is given',qd(Q(1),qa(Q(1),x))],['the 1 is left out below, so the chance is 1',qlt(x,Q(1))?Q(1):null],['the odds are halved',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>qs(x)+'/(1 + '+qs(x)+') = '+r});
/* alarm-line: flags in 1,000 calls, from the dead and the good */
nl('30·eng6.flags',{cite:'the alarm-line technique',mk:()=>pick([{a:Q(9,10),b:Q(1,10)},{a:Q(1),b:Q(1,10)},{a:Q(4,5),b:Q(1,10)},{a:Q(9,10),b:Q(1,5)}]),
  say:(p,x,nm)=>'of 1,000 calls on a standby part, '+nm+' find it dead; a self-test flags '+qs(p.a)+' of dead parts and '+qs(p.b)+' of good ones; give the flags expected',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<1000?R_r30eng6(qa(qm(p.a,Q(n)),qm(p.b,Q(1000-n)))):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30eng6(qa(qm(p.a,Q(n)),qm(p.b,Q(1000-n))),[['the false alarms on good parts are forgotten',qm(p.a,Q(n))],['only the false alarms are counted',qm(p.b,Q(1000-n))],['the good parts are taken as all 1,000',qa(qm(p.a,Q(n)),qm(p.b,Q(1000)))]]); },
  ln:(x,p,r)=>qs(p.a)+' × '+qs(x)+' + '+qs(p.b)+' × '+(1000-wh(x))+' = '+r});
sd('30·eng6.counts','30·eng6','odds and counts of dead parts',()=>pick([pick([Q(1,9),Q(1,19),Q(1,8),Q(1,4),Q(2,9),Q(1,3)]),pick([1,2,3,9,19]),pick([10,18,20,40,50,100])]));
//@st
const D1_r30eng6=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.p<v.q) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; return Math.abs(Math.round(f*10)-f*10)<1e-7; };
const V_r30eng6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!D1_r30eng6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* half-interval: hours between tests to the percent chance a standby part is dead when called, 100λT/2 */
const HI_r30eng6=(p,x)=>[[qm(x,Q(100,p.N)),'the chance at the end of the interval is used, not its average'],[qm(x,Q(100,4*p.N)),'the half is halved again'],[qm(x,Q(200,p.N)),'the interval is doubled, not halved']];
T('30·eng6.half','30·eng6','hours','percent','the half-interval technique',
  q=>{ const N=pk([10000,20000,40000,50000].filter(N=>{ const r=qm(q.v,Q(100,2*N)); return nice(r)&&qf(r)<=50&&D1_r30eng6(r)&&V_r30eng6(r,HI_r30eng6({N},q.v)).length===3; })); return N?{N}:null; },
  p=>'a standby pump fails unseen at a steady rate λ of one in '+p.N.toLocaleString('en-US')+' hours of standing; a demand at a random moment meets the average of λt over the time T between tests, λT/2: find the chance it is dead when called, in percent',
  (p,x)=>qm(x,Q(100,2*p.N)),
  (p,x)=>V_r30eng6(qm(x,Q(100,2*p.N)),HI_r30eng6(p,x)));
/* test-coverage: percent dead on demand for a test that sees everything, to the percent when it sees a share c and the rest wait k times as long */
const CV_r30eng6=(p,x)=>[[qm(x,p.c),'the failures the test cannot see are left out'],[x,'the unseen share is given the test’s own interval'],[qm(x,qm(qsub_r30eng6(Q(1),p.c),Q(p.k))),'only the unseen failures are counted'],[qm(x,Q(p.k)),'every failure is taken to wait for the overhaul']];
const qsub_r30eng6=(a,b)=>qa(a,qn(b));
T('30·eng6.cover','30·eng6','percent','percent','the test-coverage technique',
  q=>{ const o=[]; [Q(9,10),Q(4,5),Q(1,2)].forEach(c=>[4,12].forEach(k=>{ const p={c,k}, r=qm(q.v,qa(c,qm(qsub_r30eng6(Q(1),c),Q(k)))); if(nice(r)&&qf(r)<=100&&D1_r30eng6(r)&&V_r30eng6(r,CV_r30eng6(p,q.v)).length===3) o.push(p); })); return o.length?pk(o):null; },
  p=>'a standby part’s test sees only '+qs(p.c)+' of its hidden failures, and the rest wait for an overhaul '+p.k+' times as far apart as the tests, so the chance it is dead when called is '+qs(p.c)+' of what a test seeing everything would leave plus '+qs(qsub_r30eng6(Q(1),p.c))+' of '+p.k+' times that: find it in percent',
  (p,x)=>qm(x,qa(p.c,qm(qsub_r30eng6(Q(1),p.c),Q(p.k)))),
  (p,x)=>V_r30eng6(qm(x,qa(p.c,qm(qsub_r30eng6(Q(1),p.c),Q(p.k)))),CV_r30eng6(p,x)));
//@src
S('30·eng6.s_pump','30·eng6','hours','a standby pump’s test interval',()=>{ const n=pk([168,360,720,1440,2000]), w=pk(WHO); return {v:Q(n),story:w+' sets the tests of a standby pump at '+AT()+': one every '+n.toLocaleString('en-US')+' hours.'}; });
