/* 39·comp21 Why Does One Gate Design Beat Another? (computing). Techniques: family, one-stage, pass-and-precharge, shared-resistance,
   equal-effort, slicing, pin-law, wait-for-agreement. Numbers only from the page: 10 kΩ pull-up on 5 V, half a milliamp, 2.5 mW a gate;
   a not-and takes 4 switches, a not 2 (3 × 4 + 2 = 14), a one-stage gate two switches a letter (8); a weak 1 is V_dd − V_th, 3.3 − 0.4;
   delay of an even wire RC(n + 1)/(2n), four times for twice the length; g h + p with g of a not-and 4/3, a not-or 5/3, D = N F^(1/N) + N
   (F = 64: 65, 18, 15); 4-bit slices for 16 bits; pin law T = t g^p (the slopes 1/2 and 2/3 and t of 2 to 4 are made-up cases, so that
   the powers come out whole); two wires a bit, one wait-for-both gate a row of a table.
   No link: the wait-for-both gate itself sets, clears or holds one bit, a choice and not an amount; the precharge half of pass-and-precharge
   is a count of switches with no rule the page states in numbers. */
//@nl
const W_r39comp21=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r39comp21=(n,k)=>{ for(let r=1;Math.pow(r,k)<=n;r++) if(Math.pow(r,k)===n) return r; return null; };
/* one-stage: a formula built from not-ands of two inputs and a not at the end, four switches a not-and and two a not */
nl('39·comp21.nandsw',{cite:'the one-stage technique',mk:()=>({}),
  say:(p,x,nm)=>'a formula is built from '+nm+' not-ands of two inputs and one not at the end, all of paired switches; give how many switches it takes',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=200?Q(4*n+2):null; },
  w:x=>{ const n=wh(x); return W_r39comp21(Q(4*n+2),[['the not at the end is left out',4*n],['each not-and is taken as two switches, like a not',2*n+2],['the not is counted as four switches too',4*n+4]]); },
  ln:(x,p,r)=>qs(x)+' × 4 + 2 = '+r});
/* one-stage: two switches a letter, one in the lower network and one in the upper */
nl('39·comp21.onestage',{cite:'the one-stage technique',mk:()=>({}),
  say:(p,x,nm)=>'the not of a formula of ands and ors uses '+nm+' input letters, each once, and is built as one gate of paired switches; give how many switches it takes',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=400?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r39comp21(Q(2*n),[['only the lower network is counted',n],['each letter is given a not-and of four switches',4*n],['a not of two switches is added at the end',2*n+2]]); },
  ln:(x,p,r)=>'two a letter: 2 × '+qs(x)+' = '+r});
/* shared-resistance: an even wire in n pieces, RC (n + 1)/(2n) */
nl('39·comp21.elmore',{cite:'the shared-resistance technique',mk:()=>({rc:pick([60,120,240,360])}),
  say:(p,x,nm)=>'a wire whose resistance times capacitance is '+p.rc+' picoseconds is cut into '+nm+' even pieces, each with its capacitance at its far end; give the estimated delay to the far end, in picoseconds',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=12?qd(Q(p.rc*(n+1)),Q(2*n)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39comp21(qd(Q(p.rc*(n+1)),Q(2*n)),[['the limit for many pieces, half of RC, is used',Q(p.rc,2)],['every capacitance is charged through the whole resistance',Q(p.rc)],['the sum is not halved',qd(Q(p.rc*(n+1)),Q(n))]]); },
  ln:(x,p,r)=>p.rc+' × ('+qs(x)+' + 1) ÷ (2 × '+qs(x)+') = '+r});
/* shared-resistance: a wire k times as long has k times R and k times C */
nl('39·comp21.longer',{cite:'the shared-resistance technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'an even wire takes '+nm+' picoseconds to its far end; give the delay of a wire of the same kind '+p.k+' times as long, with no gate along it',
  f:(x,p)=>qpos(x)?qm(x,Q(p.k*p.k)):null,
  w:(x,p)=>W_r39comp21(qm(x,Q(p.k*p.k)),[['the delay is taken to grow as the length',qm(x,Q(p.k))],['the length is cubed',qm(x,Q(p.k*p.k*p.k))],['only the resistance is taken to grow',qm(x,Q(p.k))],['the delay is divided by the square',qd(x,Q(p.k*p.k))]]),
  ln:(x,p,r)=>'delay grows as length²: '+qs(x)+' × '+p.k+'² = '+r});
/* equal-effort: a load h times the input, through gates of effort g, gives a path effort F = h times every g */
nl('39·comp21.patheff',{cite:'the equal-effort technique',mk:()=>pick([{g:'a two-input not-and',k:Q(4,3)},{g:'a two-input not-or',k:Q(5,3)},{g:'two two-input not-ands',k:Q(16,9)},{g:'a not-and and a not-or',k:Q(20,9)}]),
  say:(p,x,nm)=>'a path drives a load '+nm+' times its input through '+p.g+' and some nots, a two-input not-and’s input weighing 4/3 of a not’s and a not-or’s 5/3; give the path effort',
  f:(x,p)=>qpos(x)?qm(x,p.k):null,
  w:(x,p)=>W_r39comp21(qm(x,p.k),[['the gates’ weights are left out',x],['the load is divided by the weights',qd(x,p.k)],['the weights are added to the load',qa(x,p.k)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+' = '+r});
/* equal-effort: N stages each of effort F^(1/N), delay N F^(1/N) + N for nots */
nl('39·comp21.stages',{cite:'the equal-effort technique',mk:()=>({N:pick([2,3,4])}),
  say:(p,x,nm)=>'a chain of '+p.N+' nots drives a load whose path effort is '+nm+', each stage given the same effort; give the least delay in units of a plain not, each not adding 1 of its own',
  f:(x,p)=>{ const n=wh(x); if(!n||n<4) return null; const r=R_r39comp21(n,p.N); return r?Q(p.N*r+p.N):null; },
  w:(x,p)=>{ const n=wh(x), r=R_r39comp21(n,p.N); return W_r39comp21(Q(p.N*r+p.N),[['the nots’ own delays are left out',p.N*r],['one not drives the whole load',n+1],['the stage effort is not multiplied by the stages',r+p.N],['the effort is shared out by division, not by the root',p.N*n/p.N/p.N+p.N]]); },
  ln:(x,p,r)=>{ const q=R_r39comp21(wh(x),p.N); return 'each stage '+qs(x)+'^(1/'+p.N+') = '+q+': '+p.N+' × '+q+' + '+p.N+' = '+r; }});
/* slicing: a wide adder from 4-bit slices */
nl('39·comp21.slices',{cite:'the slicing technique',mk:()=>({}),
  say:(p,x,nm)=>'a machine adds numbers '+nm+' bits wide from chips that each add 4 bits, joined carry out to carry in; give how many slices it takes',
  f:x=>{ const n=wh(x); return n&&n>=8&&n%4===0?Q(n/4):null; },
  w:x=>{ const n=wh(x); return W_r39comp21(Q(n/4),[['one slice is taken for each bit',n],['one more slice is counted for the carry out',n/4+1],['the bits are shared between two numbers, so halved again',n%8===0?n/8:null],['the slices are taken as 8 bits wide, two numbers of 4',n%8===0?null:n/4-1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 4 = '+r});
/* pin-law: T = t g^p, with a slope that makes the power whole */
nl('39·comp21.pins',{cite:'the pin-law technique',mk:()=>pick([{a:1,b:2,t:pick([2,3,4])},{a:2,b:3,t:pick([2,3,4])}]),
  say:(p,x,nm)=>'blocks of one design follow a pin law with t = '+p.t+' and slope '+p.a+'/'+p.b+' on log paper; give the pins it predicts for a block of '+nm+' gates',
  f:(x,p)=>{ const n=wh(x); if(!n||n<4) return null; const r=R_r39comp21(n,p.b); return r?Q(p.t*Math.pow(r,p.a)):null; },
  w:(x,p)=>{ const n=wh(x), r=R_r39comp21(n,p.b); return W_r39comp21(Q(p.t*Math.pow(r,p.a)),[['t is left out',Math.pow(r,p.a)],['the slope multiplies the gates instead of being a power',Q(p.t*p.a*n,p.b)],['the gates are taken as the pins',n],['the root is taken but not raised to '+p.a,p.a===1?null:p.t*r]]); },
  ln:(x,p,r)=>p.t+' × '+qs(x)+'^('+p.a+'/'+p.b+') = '+p.t+' × '+Math.pow(R_r39comp21(wh(x),p.b),p.a)+' = '+r});
/* wait-for-agreement: two wires a bit, one wait-for-both gate a row of the table */
nl('39·comp21.rows',{cite:'the wait-for-agreement technique',mk:()=>({}),
  say:(p,x,nm)=>'a gate with '+nm+' input bits, each sent on two wires, is built with one wait-for-both gate for each row of its table; give how many wait-for-both gates that is',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r39comp21(Q(Math.pow(2,n)),[['the wires are counted, two a bit',2*n],['one gate is given to each input',n],['a row is counted for each wire, not each bit',n<=4?Math.pow(2,2*n):null],['the rows are counted one short',Math.pow(2,n)-1]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' rows = '+r});
sd('39·comp21.counts','39·comp21','counts of gates, bits and efforts',()=>pick([pick([2,3,4,5]),pick([8,16,32,64]),pick([16,27,64,81,100,144,256,729,4096])]));
//@st
const B_r39comp21=BigInt, PR_r39comp21=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r39comp21={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r39comp21=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r39comp21){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r39comp21[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r39comp21[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r39comp21(Math.round(v.p)), d=B_r39comp21(v.q); if(k>=0) n*=B_r39comp21(10)**B_r39comp21(k); else d*=B_r39comp21(10)**B_r39comp21(-k); if(n%d!==B_r39comp21(0)) continue; const t=n/d; if(t>=B_r39comp21(10)&&t<B_r39comp21(10000)) return true; } return false; };
const V_r39comp21=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r39comp21(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* family: a supply across a pull-up resistor of R kilohms, the output held at 0, draws V/R milliamps */
T('39·comp21.pullup','39·comp21','volts','milliamps','the family technique',
  q=>{ const R=pk([1,2,4,5,10].filter(R=>qf(q.v)<=50&&OK_r39comp21(qd(q.v,Q(R)),'milliamps'))); return R?{R}:null; },
  p=>'that is the supply of a gate whose output is pulled up by a resistor of '+p.R+' kΩ against a closed switch; while the output sits at 0 the whole supply falls across the resistor: find the standing current in milliamps',
  (p,x)=>qd(x,Q(p.R)),
  (p,x)=>V_r39comp21(qd(x,Q(p.R)),'milliamps',[[qm(x,Q(p.R)),'the supply is multiplied by the resistance'],[qd(x,Q(1000*p.R)),'the kilohms are not matched with milliamps, so the answer is a thousand times too small'],[qd(x,Q(2*p.R)),'the current is halved, as if the output sat at 0 half the time']]));
/* family: the standing current at the supply's voltage to the power one gate wastes */
T('39·comp21.standby','39·comp21','milliamps','milliwatts','the family technique',
  q=>{ const V=pk([3,5].filter(V=>qf(q.v)<=100&&OK_r39comp21(qm(q.v,Q(V)),'milliwatts'))); return V?{V}:null; },
  p=>'that is the standing current one gate draws through its pull-up while its output sits at 0, from a '+p.V+' V supply; power is the supply times the current: find the power it turns to heat with no work done, in milliwatts',
  (p,x)=>qm(x,Q(p.V)),
  (p,x)=>V_r39comp21(qm(x,Q(p.V)),'milliwatts',[[qd(x,Q(p.V)),'the current is divided by the supply'],[qm(x,Q(p.V*p.V)),'the supply is squared as well'],[qd(qm(x,Q(p.V)),Q(2)),'the power is halved as if the output were at 0 half the time']]));
/* pass-and-precharge: a switch that closes on high passes a 1 one threshold short, V_dd − 0.4 */
T('39·comp21.weak','39·comp21','volts','volts','the pass-and-precharge technique',
  (q,c)=>{ const v=qa(q.v,qn(Q(2,5))); return qf(q.v)>=1&&qf(q.v)<=20&&OK_r39comp21(v,'volts')?{}:null; },
  ()=>'that is the supply of a chip whose chooser passes a 1 through a single switch that closes on high, with a threshold of 0.4 V; the passed 1 stops a threshold short of the supply: find the weak 1 in volts',
  (p,x)=>qa(x,qn(Q(2,5))),
  (p,x)=>V_r39comp21(qa(x,qn(Q(2,5))),'volts',[[x,'the switch is taken to pass a full 1'],[qa(x,qn(Q(4,5))),'the threshold is taken off twice'],[qa(x,Q(2,5)),'the threshold is added']]),{par:1});
/* shared-resistance: a wire k times as long, k times R and k times C, k² the delay */
T('39·comp21.wire','39·comp21','nanoseconds','nanoseconds','the shared-resistance technique',
  q=>{ const k=pk([2,3,4].filter(k=>qf(q.v)<=200&&OK_r39comp21(qm(q.v,Q(k*k)),'nanoseconds'))); return k?{k}:null; },
  p=>'that is the delay of an even wire to its far end; a wire of the same kind '+p.k+' times as long has '+p.k+' times the resistance and '+p.k+' times the capacitance, with no gate along it: find its delay in nanoseconds',
  (p,x)=>qm(x,Q(p.k*p.k)),
  (p,x)=>V_r39comp21(qm(x,Q(p.k*p.k)),'nanoseconds',[[qm(x,Q(p.k)),'the delay is taken to grow as the length'],[qm(x,Q(p.k*p.k*p.k)),'the length is cubed'],[qm(x,Q(2*p.k)),'resistance and capacitance are added, not multiplied']]));
//@src
S('39·comp21.s_supply','39·comp21','volts','a board’s supply',()=>{ const v=pk([Q(5),Q(5),Q(33,10),Q(12),Q(10)]), w=pk(WHO); return {v,story:w+' measures the supply of an old logic board at '+AT()+': '+qs(v).replace('33/10','3.3')+' volts.'}; });
