/* 39·comp20 How Do You Test a Chip You Cannot See Inside? (computing). Techniques: set-and-carry, catch-share, test-chain,
   boundary-ring, touch-and-look, rule-check, corner, resting-current, pass-map. Numbers only from the page: each wire sticks at 0 or 1
   (five wires, ten faults); a both of n inputs needs n + 1 tests; 500 × (100 + 1) shifts and steps, ten chains of 10; 40 tracks need
   codes from 2^6 less all 0s and all 1s; 200 nets, 19,900 pairs one at a time, numbered in twos; 500 million steps a second gives 2 ns,
   catch 0.3, gates 0.2, settling 0.1 (the wire of 0.2 ns in the margin station is a made-up case); pass map sold at 1.2 GHz, steps of 0.2.
   No link: set-and-carry and rule-check decide true or false for each input or shape, not an amount; resting-current compares a measured
   current with a limit, a judgement and not a step that makes a new amount. */
//@nl
const W_r39comp20=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const N_r39comp20=n=>{ let b=0; while(Math.pow(2,b)<n) b++; return b; };
/* catch-share: every wire can stick at 0 or at 1, so a list holds two faults a wire before merging */
nl('39·comp20.faults',{cite:'the catch-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a small circuit has '+nm+' wires, and any one of them can stick at 0 or at 1; give how many faults the list holds before any are merged',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=400?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r39comp20(Q(2*n),[['each wire is listed once, as if it could stick only one way',n],['the pairs of wires are counted',n*(n-1)/2],['each wire is counted at both its ends, each way',4*n]]); },
  ln:(x,p,r)=>'two faults a wire: 2 × '+qs(x)+' = '+r});
/* catch-share: a both of n inputs needs all 1s and each single 0 */
nl('39·comp20.andtests',{cite:'the catch-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a both gate has '+nm+' inputs; give the fewest tests that catch every one of its stuck wires',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=60?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W_r39comp20(Q(n+1),[['the all-1s test is left out',n],['a test is spent on each input stuck each way',2*n],['every row of its table is tried',n<=9?Math.pow(2,n):null],['the all-0s test is added too',n+2]]); },
  ln:(x,p,r)=>'all 1s, then each single 0: 1 + '+qs(x)+' = '+r});
/* catch-share: the share of a list that a test set shows */
nl('39·comp20.share',{cite:'the catch-share technique',mk:()=>({L:pick([6,8,10,12])}),
  say:(p,x,nm)=>'a list holds '+p.L+' faults, merged where no input can tell them apart, and a set of tests shows '+nm+' of them; give the catch share',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<p.L?Q(n,p.L):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39comp20(Q(n,p.L),[['the share missed is given',Q(p.L-n,p.L)],['the list is turned upside down',Q(p.L,n)],['each fault is counted twice, once for each value it sticks at',Q(n,2*p.L)],['the shown faults are counted against the missed ones',p.L-n>0?Q(n,p.L-n):null]]); },
  ln:(x,p,r)=>'catch share = '+qs(x)+' ÷ '+p.L+' = '+r});
/* test-chain: each test costs a shift for each catch in the longest chain plus one step */
nl('39·comp20.chain',{cite:'the test-chain technique',mk:()=>({k:pick([2,4,5,10])}),
  say:(p,x,nm)=>'a chip has '+nm+' catches, joined into '+p.k+' test chains of equal length, fed side by side; give the clock steps one test costs: a shift for each catch in the longest chain, plus one ordinary step',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.k*2&&n%p.k===0?Q(n/p.k+1):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39comp20(Q(n/p.k+1),[['the catches are shifted through one chain',n+1],['the ordinary step is left out',n/p.k],['a step is counted for each chain',n/p.k+p.k],['the chains are counted, not their length',p.k+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' + 1 = '+r});
/* boundary-ring: n tracks need log2(n + 2) patterns, rounded up */
nl('39·comp20.codes',{cite:'the boundary-ring technique',mk:()=>({}),
  say:(p,x,nm)=>'a board has '+nm+' tracks under its chips, each given a different code with none all 0s and none all 1s; give the fewest patterns that show every open track and every short between two',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=999?Q(N_r39comp20(n+2)):null; },
  w:x=>{ const n=wh(x), b=N_r39comp20(n+2); return W_r39comp20(Q(b),[['the all-0s and all-1s codes are not set aside',N_r39comp20(n)],['one pattern is spent on each track',n],['one pattern more is taken to be safe',b+1],['the count is rounded down',b-1]]); },
  ln:(x,p,r)=>{ const b=N_r39comp20(wh(x)+2); return qs(x)+' + 2 = '+(wh(x)+2)+' ≤ 2^'+b+' = '+Math.pow(2,b)+', so '+r; }});
/* touch-and-look: pairs of nets, one at a time */
nl('39·comp20.pairs',{cite:'the touch-and-look technique',mk:()=>({}),
  say:(p,x,nm)=>'a bare board has '+nm+' nets; give how many pairs must be checked for a short if each pair is tested on its own',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=45?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r39comp20(Q(n*(n-1)/2),[['each pair is counted twice, once from each end',n*(n-1)],['each net is paired with itself too',n*n],['each net is checked against the next one only',n-1]]); },
  ln:(x,p,r)=>qs(x)+' × '+(wh(x)-1)+' ÷ 2 = '+r});
/* touch-and-look: the nets numbered in twos, one round for each place */
nl('39·comp20.rounds',{cite:'the touch-and-look technique',mk:()=>({}),
  say:(p,x,nm)=>'the '+nm+' nets of a board are numbered in twos from 0, and each round drives the nets with a 1 in one place and reads the rest; give the rounds that set every pair apart',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(N_r39comp20(n)):null; },
  w:x=>{ const n=wh(x), b=N_r39comp20(n); return W_r39comp20(Q(b),[['one round is spent on each net',n],['one round more is counted for the place of the 0s',b+1],['the places are counted one short',b-1],['one pair is tested a round',n*(n-1)/2]]); },
  ln:(x,p,r)=>{ const b=N_r39comp20(wh(x)); return 'numbers 0 to '+(wh(x)-1)+' fit in '+b+' places of twos (2^'+b+' = '+Math.pow(2,b)+'), so '+r; }});
sd('39·comp20.counts','39·comp20','counts of wires, tracks, nets and catches',()=>pick([pick([3,4,5,6,8]),pick([10,20,40,50,100,200]),pick([12,30,40,45,60])]));
//@st
const B_r39comp20=BigInt, PR_r39comp20=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r39comp20={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r39comp20=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r39comp20){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r39comp20[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r39comp20[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r39comp20(Math.round(v.p)), d=B_r39comp20(v.q); if(k>=0) n*=B_r39comp20(10)**B_r39comp20(k); else d*=B_r39comp20(10)**B_r39comp20(-k); if(n%d!==B_r39comp20(0)) continue; const t=n/d; if(t>=B_r39comp20(10)&&t<B_r39comp20(10000)) return true; } return false; };
const V_r39comp20=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r39comp20(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r39comp20=(a,b)=>qa(a,qn(b));
/* corner: a clock rate to the time each path from one catch to the next is given, one period */
T('39·comp20.period','39·comp20','hertz','nanoseconds','the corner technique',
  (q,c)=>{ const v=qd(Q(1000000000),q.v); return qf(q.v)>=1000&&OK_r39comp20(v,'nanoseconds')?{}:null; },
  ()=>'that is the clock rate of a chip, its steps a second, and every path from one catch to the next must finish within one period of it, a second over the steps: find that time in nanoseconds',
  (p,x)=>qd(Q(1000000000),x),
  (p,x)=>V_r39comp20(qd(Q(1000000000),x),'nanoseconds',[[qd(Q(2000000000),x),'the period is taken as two steps, a rise and a fall'],[D_r39comp20(qd(Q(1000000000),x),Q(1,10)),'the next catch’s settling time, 0.1 ns, is taken off already'],[qd(Q(1000000),x),'a second is taken as a million nanoseconds'],[qd(Q(500000000),x),'the period is halved']]));
/* corner: the clock period less the longest path and the settling time leaves the margin at the slow corner */
T('39·comp20.margin','39·comp20','nanoseconds','nanoseconds','the corner technique',
  (q,c)=>{ const n=pk([3,4,5,6,8,10,12].filter(n=>{ const v=D_r39comp20(q.v,Q(6+2*n,10)); return qf(v)>0&&OK_r39comp20(v,'nanoseconds'); })); return n?{n}:null; },
  p=>'that is a chip’s clock period; at the slow corner its longest path runs through a catch of 0.3 ns, '+p.n+' gates of 0.2 ns each and a wire of 0.2 ns, and the next catch needs 0.1 ns to settle: find the margin left, in nanoseconds',
  (p,x)=>D_r39comp20(x,Q(6+2*p.n,10)),
  (p,x)=>V_r39comp20(D_r39comp20(x,Q(6+2*p.n,10)),'nanoseconds',[[D_r39comp20(x,Q(5+2*p.n,10)),'the next catch’s settling is left out'],[D_r39comp20(x,Q(8,10)),'only one gate is counted on the path'],[D_r39comp20(x,Q(4+2*p.n,10)),'the wire is left out'],[Q(6+2*p.n,10),'the path’s delay is given, not the margin']]),{par:1});
/* pass-map: the selling clock to the margin, the steps that still pass as a share of the setting */
T('39·comp20.shmoo','39·comp20','hertz','percent','the pass-map technique',
  (q,c)=>{ const m=pk([[1,100],[1,200],[2,100],[2,200],[3,100]].filter(([k,s])=>{ const v=qd(Q(100*k*s*1000000),q.v); return qf(q.v)>=100000000&&qf(q.v)<=4000000000&&nice(v)&&qf(v)>=1&&qf(v)<=100; })); return m?{k:m[0],s:m[1]}:null; },
  p=>'that is the clock rate a chip is sold to run at; its pass map goes up in steps of '+p.s+' megahertz, and the chip still passes '+p.k+' step'+(p.k===1?'':'s')+' above the selling point and fails at the next: find the margin on the clock as a share of the setting, in percent',
  (p,x)=>qd(Q(100*p.k*p.s*1000000),x),
  (p,x)=>V_r39comp20(qd(Q(100*p.k*p.s*1000000),x),'percent',[[qd(Q(100*(p.k+1)*p.s*1000000),x),'the first failing step is counted as passing'],[qd(Q(100*p.k*p.s*1000000),qa(x,Q(p.k*p.s*1000000))),'the share is taken of the last passing setting, not the selling one'],[qd(Q(p.k*p.s*1000000),x),'the share is left as a fraction, not made a percent']]));
//@src
S('39·comp20.s_clock','39·comp20','hertz','a chip’s clock rate',()=>{ const n=pk([200,250,400,500,800,1000]), w=pk(WHO); return {v:Q(n*1000000),story:w+' reads the clock rate of a new chip off its sheet at '+AT()+': '+n+' million steps a second.'}; });
