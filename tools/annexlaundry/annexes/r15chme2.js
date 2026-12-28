/* 15·chme2 How Long Must a Batch Reactor Run, and What Do Its Data Say? (reactors and catalysis, rung 15). Techniques: batch-cycle,
   batch-time, three-laws, stop-time, size-chart, tanks-in-a-row, slope-method, straightening. Numbers only from the page: a 10 m³ kettle,
   A at 2 mol/L, 90% used, 18,000 mol a batch; a cycle of 220 minutes, about 6.5 batches in 1440 minutes; k = 0.0375 L a mol a minute, 1/c
   rising from 1/2 to 5 in 120 minutes; X = 0.075t/(1 + 0.075t); 50 L a minute fed at 2 mol/L, k = 0.02 a minute, 90% used: a tank of
   22,500 L, a tube of about 50 × 115 L; two equal tanks each multiplying by 1 + kτ; one over A rising 0.75 every 20 minutes, k = 0.0375.
   Other volumes, flows, times, ratios and rate constants are made-up cases.
   No link: the slope-method technique's test, rate over a power of the concentration staying steady, compares a column of chords, not one
   amount worked from another; the batch-time area for a measured rate is a strip sum of a whole table. */
//@nl
const W_r15chme2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* batch-cycle: batches a day, the minutes in a day over the cycle */
nl('15·chme2.day',{cite:'the batch-cycle technique',mk:()=>({}),
  say:(p,x,nm)=>'a batch kettle’s cycle, reaction time and dead time together, is '+nm+' minutes; give how many batches it runs in a day of 1,440 minutes',
  f:x=>qpos(x)&&qlt(Q(30),x)&&qlt(x,Q(1441))?qd(Q(1440),x):null,
  w:x=>W_r15chme2(qd(Q(1440),x),[['an hour of 60 minutes is used for the day',qd(Q(60),x)],['a day is taken as 24 hundred minutes',qd(Q(2400),x)],['the cycle is divided by the day',qd(x,Q(1440))]]),
  ln:(x,p,r)=>'1440 ÷ '+qs(x)+' = '+r});
/* three-laws: a rate that does not change, the batch time is the drop over k */
nl('15·chme2.flat',{cite:'the three-laws technique',mk:()=>({k:pick([Q(1,50),Q(1,20),Q(1,40),Q(1,100),Q(1,10)])}),
  say:(p,x,nm)=>'on a catalyst surface that stays full, A is used at a steady '+qs(p.k)+' mol/L a minute whatever its concentration; give the minutes a batch takes to lower A by '+nm+' mol/L',
  f:(x,p)=>qpos(x)&&qlt(x,Q(10))?qd(x,p.k):null,
  w:(x,p)=>W_r15chme2(qd(x,p.k),[['the drop is multiplied by the rate',qm(x,p.k)],['the rate is divided by the drop',qd(p.k,x)],['the rate is taken to fall as A is used, halving the average',qd(qm(x,Q(2)),p.k)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.k)+' = '+r});
/* three-laws: for k times the square, one over the concentration rises by k each minute */
nl('15·chme2.sq',{cite:'the three-laws technique',mk:()=>pick([{C:2,k:Q(3,80)},{C:1,k:Q(1,20)},{C:2,k:Q(1,40)},{C:1,k:Q(1,10)},{C:2,k:Q(1,20)}]),
  say:(p,x,nm)=>'in a kettle A is used at '+qs(p.k)+' times the square of its concentration, in mol/L a minute, starting from '+p.C+' mol/L; give its concentration after '+nm+' minutes, in mol/L',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1000))?qi(qa(Q(1,p.C),qm(p.k,x))):null,
  w:(x,p)=>{ const r=qi(qa(Q(1,p.C),qm(p.k,x))); return W_r15chme2(r,[['one over the concentration is given, not turned back',qa(Q(1,p.C),qm(p.k,x))],['the start is left out of one over the concentration',qi(qm(p.k,x))],['the rate is taken as steady at its start',qsub(Q(p.C),qm(qm(p.k,Q(p.C*p.C)),x))]]); },
  ln:(x,p,r)=>'1 ÷ (1/'+p.C+' + '+qs(p.k)+' × '+qs(x)+') = '+r});
/* three-laws: for k times the concentration every halving takes the same time */
const HV_r15chme2=x=>{ if(!x||!(x.p>0)) return null; const n=x.q===1?x.p:x.p===1?x.q:0; return n>=2&&n<=1024&&!(n&(n-1))?Math.round(Math.log2(n)):null; };
nl('15·chme2.halve',{cite:'the three-laws technique',mk:()=>({h:pick([35,20,30,15,12,40])}),
  say:(p,x,nm)=>'A is used at a rate in proportion to its concentration, and its first halving takes '+p.h+' minutes; give the minutes for its concentration to fall to '+(x&&x.q===1?'one part in '+nm:nm)+' of the start',
  f:(x,p)=>{ const j=HV_r15chme2(x); return j?Q(p.h*j):null; },
  w:(x,p)=>{ const j=HV_r15chme2(x); return j?W_r15chme2(Q(p.h*j),[['each halving is taken to take twice the one before',p.h*(Math.pow(2,j)-1)],['the time is taken in proportion to the fall, '+Math.pow(2,j)+' halving times',p.h*Math.pow(2,j)],['one halving is counted short',p.h*(j-1)],['one halving too many is counted',p.h*(j+1)]]):[]; },
  ln:(x,p,r)=>{ const j=HV_r15chme2(x); return 'a fall to one part in '+Math.pow(2,j)+' is '+j+' halving'+(j===1?'':'s')+': '+j+' × '+p.h+' = '+r; }});
/* stop-time: the share used after t minutes under Claire's square law, X = at/(1 + at) */
nl('15·chme2.share',{cite:'the stop-time technique',mk:()=>({a:pick([Q(3,40),Q(1,10),Q(1,20),Q(1,30)])}),
  say:(p,x,nm)=>'under a square law the share of A used after t minutes is '+qs(p.a)+'t ÷ (1 + '+qs(p.a)+'t); give the share used if the batch is stopped after '+nm+' minutes',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(500),x)) return null; const u=qm(p.a,x); return qd(u,qa(Q(1),u)); },
  w:(x,p)=>{ const u=qm(p.a,x); return W_r15chme2(qd(u,qa(Q(1),u)),[['the 1 below is left out',u],['the share left unused is given',qi(qa(Q(1),u))],['the share is turned over',qd(qa(Q(1),u),u)]]); },
  ln:(x,p,r)=>qs(p.a)+' × '+qs(x)+' ÷ (1 + '+qs(p.a)+' × '+qs(x)+') = '+r});
/* tanks-in-a-row: two equal stirred tanks share a fall of R as 1 + kτ = √R each */
nl('15·chme2.pair',{cite:'the tanks-in-a-row technique',mk:()=>({k:pick([Q(1,50),Q(1,20),Q(1,10),Q(1,25),Q(1,40)])}),
  say:(p,x,nm)=>'two equal stirred tanks in a row take A, used at '+qs(p.k)+' a minute times its concentration, from '+nm+' times its outlet concentration down to the outlet; each tank multiplies its outlet concentration by 1 + kτ; give the time τ each tank holds the flow, in minutes',
  f:(x,p)=>{ const n=wh(x); if(!n||n<4||n>400) return null; const s=Math.round(Math.sqrt(n)); return s*s===n?qd(Q(s-1),p.k):null; },
  w:(x,p)=>{ const s=Math.round(Math.sqrt(x.p)); return W_r15chme2(qd(Q(s-1),p.k),[['one tank is made to do the whole fall',qd(Q(x.p-1),p.k)],['the fall is halved, not square-rooted',qd(Q(x.p/2-1),p.k)],['the 1 is not taken off',qd(Q(s),p.k)]]); },
  ln:(x,p,r)=>'(√'+qs(x)+' − 1) ÷ '+qs(p.k)+' = '+r});
/* straightening: k is the equal step of one over the concentration over the time between readings */
nl('15·chme2.step',{cite:'the straightening technique',mk:()=>({T:pick([20,10,30,15,60,40])}),
  say:(p,x,nm)=>'a batch’s readings, turned into one over the concentration, rise by an equal '+nm+' L/mol every '+p.T+' minutes, as a square law predicts; give k, in L a mol a minute',
  f:(x,p)=>qpos(x)&&qlt(x,Q(50))?qd(x,Q(p.T)):null,
  w:(x,p)=>W_r15chme2(qd(x,Q(p.T)),[['the step is multiplied by the time',qm(x,Q(p.T))],['the time is divided by the step',qd(Q(p.T),x)],['the step is taken as k',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.T+' = '+r});
sd('15·chme2.counts','15·chme2','cycles, times, falls and steps',()=>pick([pick([220,240,180,144,160,120]),pick([40,120,80,20]),pick([4,9,16,25,8,32,10]),pick([Q(3,4),Q(1,2),1,Q(9,5)])]));
//@st
const SI_r15chme2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15chme2=v=>nice(v)&&SI_r15chme2(v);
const V_r15chme2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15chme2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* batch-cycle: a kettle's charge to the moles of A used in each batch */
T('15·chme2.batch','15·chme2','litres','moles','the batch-cycle technique',
  q=>{ const c=pk([[Q(2),Q(9,10)],[Q(1),Q(4,5)],[Q(3),Q(3,4)],[Q(1,2),Q(9,10)],[Q(2),Q(1,2)],[Q(2),Q(3,4)]].filter(([C,X])=>OK_r15chme2(qm(q.v,qm(C,X)))&&qf(q.v)<=50000)); return c?{C:c[0],X:c[1]}:null; },
  p=>'that is the charge of a batch kettle, with A at '+qs(p.C)+' mol/L to start, and each batch runs until '+qs(p.X)+' of A is used: find the moles of A used in each batch',
  (p,x)=>qm(x,qm(p.C,p.X)),
  (p,x)=>V_r15chme2(qm(x,qm(p.C,p.X)),[[qm(x,p.C),'every mole of A is taken as used'],[qm(x,qm(p.C,qa(Q(1),qn(p.X)))),'the A left unused is counted'],[qm(x,p.X),'the starting concentration is left out']]));
/* size-chart: a flow through a tube to its volume, the flow times the batch time (a tube is a batch riding along) */
T('15·chme2.tube','15·chme2','litres a minute','litres','the size-chart technique',
  q=>{ const t=pk([120,40,60,30,90,20].filter(t=>OK_r15chme2(qm(q.v,Q(t)))&&qf(q.v)<=500)); return t?{t}:null; },
  p=>'that is the flow of feed through a tube reactor, and a batch of the same feed takes '+p.t+' minutes to reach the share used wanted at the outlet; each slice of a tube is a batch riding along: find the tube’s volume, in litres',
  (p,x)=>qm(x,Q(p.t)),
  (p,x)=>V_r15chme2(qm(x,Q(p.t)),[[qd(x,Q(p.t)),'the flow is divided by the time'],[qm(x,Q(p.t*60)),'the minutes are taken as hours'],[qm(x,Q(p.t/2)),'the tube is taken to hold half a batch time']]));
/* size-chart: a flow through a stirred tank to its volume, everything reacting at the outlet's rate: v·X/(k(1 − X)) */
T('15·chme2.tank','15·chme2','litres a minute','litres','the size-chart technique',
  q=>{ const c=pk([[Q(1,50),Q(9,10)],[Q(1,20),Q(1,2)],[Q(1,10),Q(3,4)],[Q(1,25),Q(4,5)],[Q(1,20),Q(4,5)],[Q(1,50),Q(1,2)]].filter(([k,X])=>OK_r15chme2(qd(qm(q.v,X),qm(k,qa(Q(1),qn(X)))))&&qf(q.v)<=200)); return c?{k:c[0],X:c[1]}:null; },
  p=>'that is the flow of feed through a stirred tank where A is used at '+qs(p.k)+' a minute times its concentration, and '+qs(p.X)+' of A is to be used; the whole tank works at its outlet’s rate: find the tank’s volume, in litres',
  (p,x)=>qd(qm(x,p.X),qm(p.k,qa(Q(1),qn(p.X)))),
  (p,x)=>V_r15chme2(qd(qm(x,p.X),qm(p.k,qa(Q(1),qn(p.X)))),[[qd(qm(x,p.X),p.k),'the tank is taken to work at the inlet’s rate'],[qd(x,qm(p.k,qa(Q(1),qn(p.X)))),'the share used is left off the top'],[qd(qm(x,qa(Q(1),qn(p.X))),qm(p.k,p.X)),'the share used and the share left are swapped']]));
//@src
S('15·chme2.s_kettle','15·chme2','litres','a batch kettle’s charge',()=>{ const n=pk([10000,5000,2000,8000,4000]), w=pk(WHO); return {v:Q(n),story:w+' charges a glass-lined batch kettle at '+AT()+' with '+n.toLocaleString('en-US')+' litres of feed.'}; });
S('15·chme2.s_feed','15·chme2','litres a minute','a steady feed',()=>{ const n=pk([50,20,40,100,10]), w=pk(WHO); return {v:Q(n),story:w+' sets a feed pump to a reactor at '+AT()+' to '+n+' litres a minute.'}; });
