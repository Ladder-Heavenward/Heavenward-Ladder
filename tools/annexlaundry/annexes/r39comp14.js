/* 39·comp14 How Does a Cache Decide What to Keep? (computing, rung 39). Techniques: three-field, ways, tuning-sums, four-state,
   same-line, ticks-to-time, match-line, levels-and-wear, half-current, turn-and-leak.
   Numbers from the page: lines of 64 bytes, 512 lines or 64 sets of 8; 70 000 = 1093 · 64 + 48, set 69, tag 2; 8! orders need 16 bits,
   a tree 7; misses 4 in 100 at 32 KiB, 2 at 128 KiB (a quarter as big a cache, half the misses); 1 + 0.04 × 100 = 5 ns; 256 KiB over
   4 · 4096 = 16 page colours; 16 ticks at 3200 million transfers a second, clock 1.6 GHz, 10 ns; L levels hold log₂ L bits with gaps
   1/(L − 1); 1 TB × 1000 erases ÷ 2; 64 by 64 rings, 4096 bits, 2n drivers; a drum at 50 turns a second waits 10 ms;
   64 ms over 8192 rows. Small caches, addresses, rates and rows other than the page's are cases.
   Stations: ticks-to-time (ticks to nanoseconds), tuning-sums (nanoseconds of miss cost to nanoseconds of average wait), turn-and-leak
   (turns a minute to milliseconds of average wait, and milliseconds a cell holds to microseconds between row refreshes). No new units.
   No link: the four-state technique steps through named states, not amounts. */
//@nl
const W_r39comp14=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const LG_r39comp14=n=>{ let k=0; while(Math.pow(2,k)<n) k++; return k; };
const P2_r39comp14=n=>n>=1&&(n&(n-1))===0;
/* three-field: the set is the line number taken round the count of sets */
nl('39·comp14.set',{cite:'the three-field technique',mk:()=>pick([{B:4,S:8},{B:8,S:4},{B:4,S:16},{B:16,S:4},{B:8,S:8}]),
  say:(p,x,nm)=>'a small cache has lines of '+p.B+' bytes in '+p.S+' sets; give the set that address '+nm+' falls in, its line number taken round '+p.S,
  f:(x,p)=>{ const a=wh(x); if(!a||a<1||a>99999) return null; const s=Math.floor(a/p.B)%p.S; return s>0?Q(s):null; },
  w:(x,p)=>{ const a=wh(x); if(!a) return []; const s=Math.floor(a/p.B)%p.S; return W_r39comp14(Q(s),[['the byte in the line is given',a%p.B],['the tag is given',Math.floor(a/(p.B*p.S))],['the address itself is taken round the sets',a%p.S],['the line number is not taken round',Math.floor(a/p.B)]]); },
  ln:(x,p,r)=>{ const a=wh(x); return qs(x)+' = '+Math.floor(a/p.B)+' · '+p.B+' + '+(a%p.B)+'; '+Math.floor(a/p.B)+' = '+Math.floor(a/(p.B*p.S))+' · '+p.S+' + '+r; }});
/* three-field: the tag is what is left above the set and the byte */
nl('39·comp14.tag',{cite:'the three-field technique',mk:()=>pick([{B:4,S:8},{B:8,S:4},{B:4,S:16},{B:16,S:4},{B:8,S:8}]),
  say:(p,x,nm)=>'a small cache has lines of '+p.B+' bytes in '+p.S+' sets; give the tag stored with the line holding address '+nm,
  f:(x,p)=>{ const a=wh(x); if(!a||a<1||a>99999) return null; const t=Math.floor(a/(p.B*p.S)); return t>0?Q(t):null; },
  w:(x,p)=>{ const a=wh(x); if(!a) return []; return W_r39comp14(Q(Math.floor(a/(p.B*p.S))),[['the set is given',Math.floor(a/p.B)%p.S],['the line number is given',Math.floor(a/p.B)],['the address is divided by the sets only',Math.floor(a/p.S)]]); },
  ln:(x,p,r)=>'⌊'+qs(x)+' ÷ ('+p.B+' · '+p.S+')⌋ = '+r});
/* ways: a set of w lines needs ⌈log₂ w!⌉ bits to hold their order of use */
nl('39·comp14.order',{cite:'the ways technique',mk:()=>({}),
  say:(p,x,nm)=>'a cache keeps '+nm+' lines in each set and throws out the line unused for longest; give the fewest bits a set needs to hold every order of its lines',
  f:x=>{ const w=wh(x); if(!w||w<2||w>12) return null; let f=1; for(let i=2;i<=w;i++) f*=i; return Q(LG_r39comp14(f)); },
  w:x=>{ const w=wh(x); if(!w||w<2||w>12) return []; let f=1; for(let i=2;i<=w;i++) f*=i; return W_r39comp14(Q(LG_r39comp14(f)),[['a tree that only guesses is counted',w-1],['one bit a line is counted',w],['the bits to name one line are counted',LG_r39comp14(w)]]); },
  ln:(x,p,r)=>{ let f=1; for(let i=2;i<=Math.min(12,wh(x)||1);i++) f*=i; return qs(x)+'! = '+f.toLocaleString('en-US')+' ≤ 2 to the power '+r; }});
/* ways: lines over ways is the count of sets */
nl('39·comp14.sets',{cite:'the ways technique',mk:()=>({w:pick([2,4,8,16])}),
  say:(p,x,nm)=>'a cache of '+nm+' lines is built with '+p.w+' lines in each set; give the sets',
  f:(x,p)=>{ const n=wh(x); return n&&n%p.w===0&&n/p.w>=2&&n<=99999?Q(n/p.w):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r39comp14(Q(n/p.w),[['the lines are multiplied by the ways',n*p.w],['each line is taken as its own set',n],['the ways are taken as the sets',p.w]]):[]; },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.w+' = '+r});
/* tuning-sums: a cache 4ᵏ times as big has its misses divided by 2ᵏ, slope −½ on log paper */
nl('39·comp14.grow',{cite:'the tuning-sums technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a program misses '+nm+' times in 100 looks, and its misses fall as one over the square root of the cache’s size; give the misses in 100 with a cache '+Math.pow(4,p.k)+' times as big',
  f:(x,p)=>x.p>0?qd(x,Q(Math.pow(2,p.k))):null,
  w:(x,p)=>W_r39comp14(qd(x,Q(Math.pow(2,p.k))),[['the misses are divided by the size itself',qd(x,Q(Math.pow(4,p.k)))],['the misses are taken to halve once whatever the growth',qd(x,Q(2))],['the misses are taken to fall by the doublings, one each',qa(x,qn(Q(2*p.k)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ √'+Math.pow(4,p.k)+' = '+qs(x)+' ÷ '+Math.pow(2,p.k)+' = '+r});
/* same-line: page colours, the cache over ways times page size */
nl('39·comp14.colours',{cite:'the same-line technique',mk:()=>({w:pick([2,4,8])}),
  say:(p,x,nm)=>'a cache of '+nm+' KiB has '+p.w+' ways, and pages are 4 KiB; give its page colours, the cache over ways times page',
  f:(x,p)=>{ const c=wh(x); return c&&c%(4*p.w)===0&&c/(4*p.w)>=2&&c<=99999?Q(c/(4*p.w)):null; },
  w:(x,p)=>{ const c=wh(x); return c?W_r39comp14(Q(c/(4*p.w)),[['the ways are left out',c/4],['the page size is left out',c/p.w],['the ways multiply',c*p.w/4]]):[]; },
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.w+' · 4) = '+r});
/* match-line: one comparison gate for every stored bit */
nl('39·comp14.cam',{cite:'the match-line technique',mk:()=>({b:pick([8,12,16,20])}),
  say:(p,x,nm)=>'a memory looked up by contents holds '+nm+' rows of '+p.b+' bits; give the comparison gates beside its bits',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.b<=999?Q(n*p.b):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r39comp14(Q(n*p.b),[['one gate a row is counted',n],['one gate a bit of the key is counted',p.b],['the rows and bits are added',n+p.b]]):[]; },
  ln:(x,p,r)=>qs(x)+' · '+p.b+' = '+r});
/* levels-and-wear: L levels hold log₂ L bits */
nl('39·comp14.bits',{cite:'the levels-and-wear technique',mk:()=>({}),
  say:(p,x,nm)=>'a flash cell is read against thresholds that tell '+nm+' charge levels apart; give the bits it holds',
  f:x=>{ const L=wh(x); return L&&P2_r39comp14(L)&&L>=2&&L<=1024?Q(LG_r39comp14(L)):null; },
  w:x=>{ const L=wh(x); return L?W_r39comp14(Q(LG_r39comp14(L)),[['the levels are taken as bits',L],['the gaps between levels are taken as bits',L-1],['the levels are halved',L/2]]):[]; },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+r});
/* levels-and-wear: the gap between levels is 1/(L − 1) of the window */
nl('39·comp14.gap',{cite:'the levels-and-wear technique',mk:()=>({}),
  say:(p,x,nm)=>'a flash cell holds '+nm+' charge levels spread evenly across its window; give the gap between neighbouring levels, as a share of the window',
  f:x=>{ const L=wh(x); return L&&L>=2&&L<=13?Q(1,L-1):null; },
  w:x=>{ const L=wh(x); return L?W_r39comp14(Q(1,L-1),[['the levels are counted as the gaps',L<=12?Q(1,L):null],['the gaps are counted as the levels less two',L>=4&&L<=14?Q(1,L-2):null],['the share is turned upside down',Q(L-1)]]):[]; },
  ln:(x,p,r)=>'1 ÷ ('+qs(x)+' − 1) = '+r});
/* levels-and-wear: a spread-out drive lasts capacity × erases ÷ write factor */
nl('39·comp14.life',{cite:'the levels-and-wear technique',mk:()=>pick([{c:1,a:2},{c:2,a:2},{c:1,a:4},{c:4,a:3}]),
  say:(p,x,nm)=>'a drive of '+p.c+' TB spreads its writes evenly over its blocks, each bearing '+nm+' erases, and writes '+p.a+' bytes inside for each byte asked; give the terabytes it can be asked to write in its life',
  f:(x,p)=>{ const e=wh(x); return e&&e>=10&&e<=99999?Q(p.c*e,p.a):null; },
  w:(x,p)=>{ const e=wh(x); return e?W_r39comp14(Q(p.c*e,p.a),[['the inside writes multiply',p.c*e*p.a],['the inside writes are left out',p.c*e],['one block takes every write, without spreading',Q(e,p.a)]]):[]; },
  ln:(x,p,r)=>p.c+' × '+qs(x)+' ÷ '+p.a+' = '+r});
/* half-current: n² rings need 2n drivers */
nl('39·comp14.drivers',{cite:'the half-current technique',mk:()=>({}),
  say:(p,x,nm)=>'a square plane of '+nm+' magnetic rings is picked by row and column wires each carrying half the current; give the drivers it needs',
  f:x=>{ const n=wh(x); if(!n||n<4) return null; const s=Math.round(Math.sqrt(n)); return s*s===n&&2*s<=999?Q(2*s):null; },
  w:x=>{ const n=wh(x); if(!n) return []; const s=Math.round(Math.sqrt(n)); return W_r39comp14(Q(2*s),[['one driver a ring is counted',n],['the rows alone are counted',s],['a driver for each half is counted on every wire',4*s]]); },
  ln:(x,p,r)=>'2 × √'+qs(x)+' = '+r});
sd('39·comp14.counts','39·comp14','addresses, lines and levels',()=>pick([pick([100,200,300,700,1000]),pick([4,8,16,64,256,512]),pick([64,256,1024,4096]),pick([2,4,5,8,10]),pick([4,8,16]),pick([32,64,128,256,512])]));
//@st
const OK_r39comp14=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!nice(v)||v.p/v.q>99999) return false; const T=BigInt(10);
  for(let E=-12;E<=12;E+=3){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r39comp14=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r39comp14(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* ticks-to-time: ticks of wait to nanoseconds, at a clock half the transfer rate */
T('39·comp14.ticks','39·comp14','ticks','nanoseconds','the ticks-to-time technique',
  q=>{ if(!(q.v.p>0)||q.v.p/q.v.q>2000) return null; const R=pk([3200,3600,2400,2000,4000,1600].filter(R=>{ const v=qm(q.v,Q(2000,R)); return OK_r39comp14(v)&&V_r39comp14(v,[[qm(q.v,Q(1000,R)),''],[qm(q.v,Q(R,2000)),''],[qm(q.v,Q(4000,R)),''],[q.v,'']]).length===3; })); return R?{R}:null; },
  p=>'that is a memory stick’s wait, counted in ticks of its clock; it moves '+p.R.toLocaleString('en-US')+' million transfers a second, on both edges of the clock, so the clock runs at half that: find the wait in nanoseconds',
  (p,x)=>qm(x,Q(2000,p.R)),
  (p,x)=>V_r39comp14(qm(x,Q(2000,p.R)),[[qm(x,Q(1000,p.R)),'the transfer rate is taken as the clock'],[qm(x,Q(p.R,2000)),'the ticks are multiplied by the clock'],[qm(x,Q(4000,p.R)),'the clock is halved twice'],[x,'the ticks are read as nanoseconds']]));
/* tuning-sums: nanoseconds a miss costs to the average wait, hit time + miss share × miss cost */
T('39·comp14.avg','39·comp14','nanoseconds','nanoseconds','the tuning-sums technique',
  q=>{ if(!(q.v.p>0)||q.v.p/q.v.q>1000) return null; const out=[]; for(const h of [1,2]) for(const [m,ms] of [[Q(1,25),'4'],[Q(1,50),'2'],[Q(1,20),'5'],[Q(1,10),'10']]){ const v=qa(Q(h),qm(m,q.v)); if(OK_r39comp14(v)&&V_r39comp14(v,[[qm(m,q.v),''],[qa(Q(h),q.v),''],[qa(Q(h),qm(qa(Q(1),qn(m)),q.v)),''],[qm(m,qa(Q(h),q.v)),'']]).length===3) out.push({h,m,ms}); } return out.length?pk(out):null; },
  p=>'that is what one miss costs a cache whose hits answer in '+p.h+' ns and which misses '+p.ms+' times in 100 looks; the average wait is the hit time plus the miss share times the miss cost: find the average wait in nanoseconds',
  (p,x)=>qa(Q(p.h),qm(p.m,x)),
  (p,x)=>V_r39comp14(qa(Q(p.h),qm(p.m,x)),[[qm(p.m,x),'the hit time is left out'],[qa(Q(p.h),x),'every look is taken to miss'],[qa(Q(p.h),qm(qa(Q(1),qn(p.m)),x)),'the hit share is put on the miss cost'],[qm(p.m,qa(Q(p.h),x)),'the hit time is put inside the miss share']]),{par:1});
/* turn-and-leak: turns a minute of a drum to the average wait for a word placed at random, half a turn */
T('39·comp14.drum','39·comp14','turns a minute','milliseconds','the turn-and-leak technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const v=qd(Q(30000),q.v); return OK_r39comp14(v)&&V_r39comp14(v,[[qd(Q(60000),q.v),''],[qd(Q(30),q.v),''],[qd(q.v,Q(120)),''],[qd(Q(15000),q.v),'']]).length===3?{}:null; },
  ()=>'that is how fast a drum store turns, carrying its words past fixed heads; a word asked for at a random moment lies anywhere round the turn, so the wait averages half a turn: find the average wait in milliseconds',
  (p,x)=>qd(Q(30000),x),
  (p,x)=>V_r39comp14(qd(Q(30000),x),[[qd(Q(60000),x),'a whole turn is waited'],[qd(Q(30),x),'the seconds are not turned into milliseconds'],[qd(x,Q(120)),'the turns a minute are halved and taken as the wait'],[qd(Q(15000),x),'a quarter turn is waited']]));
/* turn-and-leak: milliseconds a leaking cell holds its charge to microseconds between row refreshes, that time over the rows */
T('39·comp14.refresh','39·comp14','milliseconds','microseconds','the turn-and-leak technique',
  q=>{ if(!(q.v.p>0)||q.v.p/q.v.q>1000) return null; const N=pk([512,1024,2048,4096,8192,256].filter(N=>{ const v=qm(q.v,Q(1000,N)); return OK_r39comp14(v)&&V_r39comp14(v,[[qm(q.v,Q(1,N)),''],[qm(q.v,Q(2000,N)),''],[qm(q.v,Q(1000000,N)),''],[qm(q.v,Q(N,1000)),''],[qm(q.v,Q(1000)),''],[qm(q.v,Q(500,N)),'']]).length===3; })); return N?{N}:null; },
  p=>'that is how long each charged cell of a main memory holds its bit before it must be rewritten, and the memory has '+p.N.toLocaleString('en-US')+' rows, each rewritten in turn within that time: find the time between row refreshes, in microseconds',
  (p,x)=>qm(x,Q(1000,p.N)),
  (p,x)=>V_r39comp14(qm(x,Q(1000,p.N)),[[qm(x,Q(1,p.N)),'the milliseconds are not turned into microseconds'],[qm(x,Q(2000,p.N)),'the rows are taken in pairs'],[qm(x,Q(1000000,p.N)),'the milliseconds are turned into nanoseconds'],[qm(x,Q(p.N,1000)),'the time is multiplied by the rows'],[qm(x,Q(1000)),'the hold time is not shared over the rows'],[qm(x,Q(500,p.N)),'each row is taken to need two refreshes within the time']]));
//@src
S('39·comp14.s_stick','39·comp14','ticks','a memory stick’s wait',()=>{ const n=pk([14,16,18,20,22,24]), w=pk(WHO); return {v:Q(n),story:w+' reads the label of a memory stick at '+AT()+': its wait is '+n+' ticks of its clock.'}; });
S('39·comp14.s_drum','39·comp14','turns a minute','an old drum store',()=>{ const n=pk([1500,3000,6000,3750,2500]), w=pk(WHO); return {v:Q(n),story:w+' reads the card beside an old drum store at '+AT()+': it turned '+n.toLocaleString('en-US')+' times a minute.'}; });
S('39·comp14.s_hold','39·comp14','milliseconds','how long a memory cell holds its bit',()=>{ const n=pk([32,64,128,256]), w=pk(WHO); return {v:Q(n),story:w+' reads a memory chip’s sheet at '+AT()+': each cell holds its bit for '+n+' milliseconds before it must be rewritten.'}; });
