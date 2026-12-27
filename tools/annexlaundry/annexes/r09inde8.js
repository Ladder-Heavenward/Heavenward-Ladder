/* 9·inde8 Why Does a Part Just Inside the Tolerance Still Cost Something? (industrial engineering, rung 9). Techniques: square-price,
   average-price, describe-and-fence, two-roots, rework-loop, loop-cost. Money on the page has no unit; dollars is the web's unit for it.
   Numbers only from the page: a miss of 10 micrometres either way, scrap cost 20, k = 20/10² = 1/5; a batch 4 off centre spread 3;
   fail share 1 in 5, scrapped after three fails, 1 + 1/5 + 1/25 tests a board; 2 minutes a test, 480 minutes a shift.
   Other limits, costs, spreads and fail shares are stated as cases.
   No link: describe-and-fence and two-roots work on words (is and is not, made and escaped), not on amounts. */
//@st
const V_r09inde8=(r,c)=>{ const o=[]; for(const lim of [12,60]) for(const [v,why] of c){ if(o.length>=3) break; if(!v||!(v.p>0)||v.q>lim||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const L_r09inde8=(n,f)=>{ let s=Q(0), t=Q(1); for(let i=0;i<n;i++){ s=qa(s,t); t=qm(t,f); } return s; };
/* square-price: a part's miss from target in micrometres to its miss price, C times the miss squared over the limit squared */
T('9·inde8.price','9·inde8','micrometres','dollars','the square-price technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const m=pk([[10,20],[10,50],[5,20],[20,40],[20,100],[10,30],[4,32]].filter(([t,s])=>qf(q.v)<=t&&nice(qm(Q(s,t*t),qm(q.v,q.v))))); return m?{t:m[0],c:m[1]}:null; },
  p=>'that is how far a ground part misses its target size; the drawing allows a miss of '+p.t+' micrometres either way, a part outside is scrapped at a cost of '+p.c+' dollars, and the square price is a constant times the miss squared, the constant set so that the price at the limit is the scrap cost: find the part’s miss price in dollars',
  (p,x)=>qm(Q(p.c,p.t*p.t),qm(x,x)),
  (p,x)=>V_r09inde8(qm(Q(p.c,p.t*p.t),qm(x,x)),[[qm(Q(p.c,p.t),x),'the miss is priced straight, not squared'],[Q(p.c),'a part inside the limits is charged the whole scrap cost'],[qm(Q(p.c,p.t),qm(x,x)),'the constant is set with the limit, not the limit squared'],[qm(Q(4*p.c,p.t*p.t),qm(x,x)),'the miss is taken across both sides, twice over, before squaring'],[qm(Q(p.c,p.t*p.t),x),'the constant is right but the miss is not squared']]));
/* average-price: the batch average's miss from target to the average price a part, k(s² + a²) */
T('9·inde8.batch','9·inde8','micrometres','dollars','the average-price technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>12) return null; const m=pk([[3,Q(1,5)],[2,Q(1,5)],[3,Q(1,2)],[4,Q(1,4)],[1,Q(1)],[2,Q(1,2)],[5,Q(1,5)]].filter(([s,k])=>nice(qm(k,qa(Q(s*s),qm(q.v,q.v)))))); return m?{s:m[0],k:m[1]}:null; },
  p=>'that is how far a batch’s average size sits from target; the parts spread '+p.s+' micrometre'+(p.s===1?'':'s')+' about that average, and each part’s square price is '+(qf(p.k)<1?qs(p.k)+' of a dollar':qf(p.k)===1?'1 dollar':qs(p.k)+' dollars')+' times its miss squared: find the batch’s average price a part, in dollars',
  (p,x)=>qm(p.k,qa(Q(p.s*p.s),qm(x,x))),
  (p,x)=>V_r09inde8(qm(p.k,qa(Q(p.s*p.s),qm(x,x))),[[qm(p.k,qm(x,x)),'the spread part is left out'],[qm(p.k,Q(p.s*p.s)),'the off-centre part is left out, as if the average sat on target'],[qm(p.k,qm(qa(x,Q(p.s)),qa(x,Q(p.s)))),'the spread and the offset are added before squaring'],[qm(p.k,qa(Q(p.s*p.s),x)),'the offset is not squared']]));
/* rework-loop: units started to tests run, each round the last times the fail share, at most n tries */
T('9·inde8.tests','9·inde8','units','tests','the rework-loop technique',
  (q,c)=>{ if(q.v.q!==1||!(q.v.p>0)||q.v.p>20000) return null; const m=pk([[Q(1,5),3],[Q(1,2),3],[Q(1,4),3],[Q(1,10),2],[Q(1,5),2],[Q(1,2),2],[Q(1,3),2],[Q(1,4),2]].filter(([f,n])=>qm(q.v,L_r09inde8(n,f)).q===1)); return m?{f:m[0],n:m[1]}:null; },
  p=>'those units are started down a line whose last tester fails '+qs(p.f)+' of the tests it runs; a failed unit is repaired and tested again like any other, and is scrapped after '+p.n+' fails: find the tests the tester runs on them, on average',
  (p,x)=>qm(x,L_r09inde8(p.n,p.f)),
  (p,x)=>V_r09inde8(qm(x,L_r09inde8(p.n,p.f)),[[qm(x,qa(Q(1),p.f)),'repaired units are taken never to fail again'],[x,'each unit is taken to need one test'],[qm(x,qa(L_r09inde8(p.n,p.f),qn(Q(1)))),'only the retests are counted, not the first test'],[qd(x,qa(Q(1),qn(p.f))),'the loop is let run with no limit on tries']]));
/* loop-cost: tests to tester minutes */
T('9·inde8.tester','9·inde8','tests','minutes','the loop-cost technique',
  q=>{ if(!(q.v.p>0)) return null; const t=pk([1,2,3,4,5].filter(t=>nice(qm(q.v,Q(t)))&&qf(q.v)*t*2<=99999)); return t?{t}:null; },
  p=>'those are tests run on a tester of spring pins that takes '+p.t+' minute'+(p.t===1?'':'s')+' a test, and a repair loop takes its capacity test by test, retests and all: find the tester time in minutes',
  (p,x)=>qm(x,Q(p.t)),
  (p,x)=>V_r09inde8(qm(x,Q(p.t)),[[qd(x,Q(p.t)),'the tests are divided by the time a test'],[qa(x,Q(p.t)),'the time a test is added once'],[qm(x,Q(p.t*60)),'the time a test is taken in seconds'],[qm(x,Q(2*p.t)),'each test is counted again for its repair']]));
/* loop-cost: tester minutes a shift to units started it can take, minutes over (time a test × tests a unit) */
T('9·inde8.capacity','9·inde8','minutes','units','the loop-cost technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; const m=pk([[2,Q(1,5)],[2,Q(1,2)],[1,Q(1,2)],[3,Q(1,4)],[4,Q(1,2)],[1,Q(1,3)],[2,Q(1,4)]].filter(([t,f])=>{ const v=qd(q.v,qm(Q(t),L_r09inde8(3,f))); return nice(v)&&qf(v)>=1; })); return m?{t:m[0],f:m[1]}:null; },
  p=>'that is how long a tester runs in a shift; each test takes '+p.t+' minute'+(p.t===1?'':'s')+', it fails '+qs(p.f)+' of its tests, and a failed unit is repaired and tested again, scrapped after 3 fails: find how many units started it can take in that time',
  (p,x)=>qd(x,qm(Q(p.t),L_r09inde8(3,p.f))),
  (p,x)=>V_r09inde8(qd(x,qm(Q(p.t),L_r09inde8(3,p.f))),[[qd(x,Q(p.t)),'each unit is taken to need one test'],[qd(x,qm(Q(p.t),qa(Q(1),p.f))),'repaired units are taken never to fail again'],[qd(qm(x,L_r09inde8(3,p.f)),Q(p.t)),'the tests a unit multiply the time instead of dividing it'],[qd(x,qm(Q(p.t),L_r09inde8(3,qa(Q(1),qn(p.f))))),'the pass share is used as the fail share']]));
//@src
S('9·inde8.s_seat','9·inde8','micrometres','a ground seat off its target',()=>{ const n=pk([1,2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' gauges a ground bearing seat at '+AT()+': it is '+n+' micrometre'+(n===1?'':'s')+' larger than its target.'}; });
S('9·inde8.s_boards','9·inde8','units','boards started in a week',()=>{ const n=pk([100,200,250,300,400,500,1000]), w=pk(WHO); return {v:Q(n),story:w+'’s line starts '+n.toLocaleString('en-US')+' circuit boards in a week at '+AT()+'.'}; });
S('9·inde8.s_shift','9·inde8','minutes','a tester’s shift',()=>{ const n=pk([420,450,480,960]), w=pk(WHO); return {v:Q(n),story:w+' books the end-of-line tester at '+AT()+' for '+n+' minutes.'}; });
