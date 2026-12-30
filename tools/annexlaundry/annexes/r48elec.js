/* 48·elec Can a Machine Be Built by Plugging Parts Together? (electrical engineering, rung 48). Techniques: row-of-boxes, box-drawing,
   loop-closing, loading, chain-grid, feedback, steady-error.
   The live web already holds 48·elec.loop and 48·elec.row (number links), 48·elec.grid, 48·elec.load, 48·elec.loading and the
   row-of-boxes walk; this file adds the techniques they leave out.
   Numbers from the page: a loop of steady gain K passes K/(1 + K) of a step and leaves 1/(1 + K) (K = 9: 10%, K = 99: 1%); two parts
   side by side as pairs of signals make a grid in blocks, its size the sum, and as qubits the tensor product, its size the product
   (2 by 2 and 2 by 2 give 4 by 4).
   Stations: steady-error (volts of a step to volts out, and to volts of error). No new units.
   No link: the feedback technique's roots of s² + s + K are complex past K = ¼ and their sizes hold √(4K − 1); its own count, the
   threshold ¼, does not change with any amount handed in. */
//@nl
const W_r48elec=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PW_r48elec=x=>{ const n=wh(x); return n!==null&&n>0?n:null; };
const G_r48elec=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* steady-error: a loop of steady gain K leaves 1/(1 + K) of a step */
nl('48·elec.error',{cite:'the steady-error technique',mk:()=>({}),
  say:(p,x,nm)=>'a loop fed back on itself has a steady gain K = '+nm+'; give the share of a steady step it leaves as error',
  f:x=>qpos(x)?G_r48elec(qi(qa(Q(1),x))):null,
  w:x=>W_r48elec(qi(qa(Q(1),x)),[['the 1 is forgotten, so the error is 1/K',qi(x)],['the share passed is given, not the error',qd(x,qa(Q(1),x))],['the error is taken to be 1/(1 + K) squared',qi(qm(qa(Q(1),x),qa(Q(1),x)))],['the gain is taken off the step',qpos(qsub(Q(1),x))?qsub(Q(1),x):null]]),
  ln:(x,p,r)=>'error = 1 ÷ (1 + K) = 1 ÷ (1 + '+qs(x)+') = '+r});
/* box-drawing: parts side by side on pairs of signals: the grid is the two grids in blocks, n + m rows */
nl('48·elec.blocks',{cite:'the box-drawing technique',mk:()=>({m:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a straight part with a grid of '+nm+' rows and columns is set side by side with one of '+p.m+' by '+p.m+', on pairs of signals added entry by entry; give the rows of the grid of the two together',
  f:(x,p)=>{ const n=PW_r48elec(x); return n&&n+p.m<=999?Q(n+p.m):null; },
  w:(x,p)=>{ const n=PW_r48elec(x); return W_r48elec(Q(n+p.m),[['side by side is taken as the tensor product, as for qubits',n*p.m],['the 0 blocks are left out of the count, as if only the first part’s rows were kept',n],['the rows of both are counted twice, for the 0 blocks',2*(n+p.m)]]); },
  ln:(x,p,r)=>'blocks: '+qs(x)+' + '+p.m+' = '+r});
/* box-drawing: gates side by side on qubits are the tensor product, n · m rows */
nl('48·elec.tensor',{cite:'the box-drawing technique',mk:()=>({m:pick([2,4,8])}),
  say:(p,x,nm)=>'a gate with a grid of '+nm+' rows and columns acts beside one of '+p.m+' by '+p.m+' on the joint state of their qubits; give the rows of the grid of the two side by side',
  f:(x,p)=>{ const n=PW_r48elec(x); return n&&n>=2&&n*p.m<=999?Q(n*p.m):null; },
  w:(x,p)=>{ const n=PW_r48elec(x); return W_r48elec(Q(n*p.m),[['side by side is read as pairs of signals, in blocks',n+p.m],['the rows are squared, as if the grid were counted entry by entry',n*n*p.m*p.m],['only the first gate’s rows are kept, as if the second acted on its own',n]]); },
  ln:(x,p,r)=>'U ⊗ V: '+qs(x)+' · '+p.m+' = '+r});
//@st
const D_r48elec=v=>{ let f=v.p/v.q; if(!isFinite(f)||f<=0) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const OK_r48elec=(r,c)=>nice(r)&&D_r48elec(r)&&c.every(v=>nice(v)&&D_r48elec(v));
/* steady-error: volts of a steady step to the volts a loop of gain K settles at, K/(1 + K) of it */
T('48·elec.settle','48·elec','volts','volts','the steady-error technique',
  q=>{ const K=pk([1,3,4,9,19,99].filter(K=>OK_r48elec(qm(q.v,Q(K,K+1)),[q.v,qd(q.v,Q(K+1)),qm(q.v,Q(K))]))); return K?{K}:null; },
  p=>'that is the size of a steady step fed to a loop whose part has steady gain '+p.K+', its output fed back whole and taken from the input; the loop passes K/(1 + K) of a step: find the volts it settles at',
  (p,x)=>qm(x,Q(p.K,p.K+1)),
  (p,x)=>[[x,'the loop is taken to follow the step exactly'],[qd(x,Q(p.K+1)),'the error is given, not the output'],[qm(x,Q(p.K)),'the gain is used with the loop left open']]);
/* steady-error: volts of a steady step to the volts of error left, 1/(1 + K) of it */
T('48·elec.gap','48·elec','volts','volts','the steady-error technique',
  q=>{ const K=pk([1,3,4,9,19,99].filter(K=>OK_r48elec(qd(q.v,Q(K+1)),[qd(q.v,Q(K)),qm(q.v,Q(K,K+1)),qd(q.v,Q((K+1)*(K+1)))]))); return K?{K}:null; },
  p=>'that is the size of a steady step fed to a loop whose part has steady gain '+p.K+', its output fed back whole and taken from the input; the loop leaves an error of 1/(1 + K) of the step: find the error in volts',
  (p,x)=>qd(x,Q(p.K+1)),
  (p,x)=>[[qd(x,Q(p.K)),'the 1 is forgotten, so the error is the step over K'],[qm(x,Q(p.K,p.K+1)),'the output is given, not the error'],[qd(x,Q((p.K+1)*(p.K+1))),'the step is divided by 1 + K twice']]);
