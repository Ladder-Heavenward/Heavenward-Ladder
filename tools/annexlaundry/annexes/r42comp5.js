/* 42·comp5 How Else Can a Network Be Routed or Spanned? (computing). Techniques: junction-list, next-route, reweighting, layered-flow,
   push-and-raise, shrink-the-cycle, junction, register-sliding, choice-tree, heaviest-tree. Numbers only from the page: reweighting
   ℓ + p(tail) − p(head), a route −1 shifted by 3; fewer phases than dots, at most n − 1; the source at height n, no height past
   2n − 1; an entering link priced 5 − 2 = 3; at most n − 2 junctions; gates of 3 ns, the slowest run A, B, C = 9 ns; registers
   w + r(head) − r(tail); five photographs, 120 orders, a pair kept together 48. Other gate times and prices are made-up cases.
   No link: junction-list and next-route pick routes on a drawn map, not amounts; the 120° junction gives lengths like 10/√3, not
   exact; heaviest-tree weights are measured shares of information, read off data. */
//@nl
const W_r42comp5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const SG_r42comp5=n=>n<0?'−'+(-n):String(n);
/* reweighting: a route from s to t shifts by p(s) − p(t), whatever its links */
nl('42·comp5.price',{cite:'the reweighting technique',mk:()=>pick([{a:0,b:-3},{a:0,b:-2},{a:2,b:0},{a:3,b:-1},{a:5,b:2},{a:1,b:4}]),
  say:(p,x,nm)=>'a route from s to t has length '+nm+'; every link is reweighted by adding the price of its tail and taking off the price of its head, and s has price '+SG_r42comp5(p.a)+' and t price '+SG_r42comp5(p.b)+': give the route’s new length',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n+p.a-p.b>=1&&n+p.a-p.b<=999?Q(n+p.a-p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r42comp5(Q(n+p.a-p.b),[['the tail and head prices are swapped',n-p.a+p.b],['the prices are taken to change nothing',n],['both prices are added',n+p.a+p.b],['the inner prices are taken not to cancel, so twice the shift is added',n+2*(p.a-p.b)]]); },
  ln:(x,p,r)=>qs(x)+' + p(s) − p(t) = '+qs(x)+' + '+SG_r42comp5(p.a)+' − ('+SG_r42comp5(p.b)+') = '+r});
/* layered-flow: each phase lengthens the shortest route with room, so at most n − 1 phases */
nl('42·comp5.phases',{cite:'the layered-flow technique',mk:()=>({}),
  say:(p,x,nm)=>'a pipe network has '+nm+' dots, the source and the sink among them, and flow is pushed by layers, each phase along forward links only; give the most phases it can take',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r42comp5(Q(n-1),[['one phase is counted for each dot',n],['the source and sink are both left out',n-2],['two phases are counted for each dot after the first',2*(n-1)]]); },
  ln:(x,p,r)=>'the route length in links grows each phase and stays below '+qs(x)+': '+qs(x)+' − 1 = '+r});
/* push-and-raise: the source starts at height n and no height passes 2n − 1 */
nl('42·comp5.height',{cite:'the push-and-raise technique',mk:()=>({}),
  say:(p,x,nm)=>'a pipe network has '+nm+' dots, and flow is pushed downhill with the source starting at a height equal to the number of dots; give the greatest height any dot can be raised to',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&2*n-1<=999?Q(2*n-1):null; },
  w:x=>{ const n=wh(x); return W_r42comp5(Q(2*n-1),[['the source’s starting height is taken as the top',n],['the one less is forgotten',2*n],['one above the source is taken as the top',n+1]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' − 1 = '+r});
/* shrink-the-cycle: a link entering a shrunk cycle at v is priced at its own price less the cycle link into v */
nl('42·comp5.enter',{cite:'the shrink-the-cycle technique',mk:()=>({c:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a cycle of cheapest incoming links is shrunk to one dot, and a link entering it at a dot costs '+nm+', while the cycle’s own link into that dot costs '+p.c+'; give the entering link’s new price',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.c&&n<=999?Q(n-p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W_r42comp5(Q(n-p.c),[['the link keeps its own price',n],['the cycle link’s price is added, not taken off',n+p.c],['the cycle link’s price is given',p.c]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.c+' = '+r});
/* junction: a best network on n points has at most n − 2 junctions */
nl('42·comp5.junctions',{cite:'the junction technique',mk:()=>({}),
  say:(p,x,nm)=>'a road network must join '+nm+' villages as cheaply as possible, with junctions added where roads meet at 120°; give the most junctions a best network can have',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=999?Q(n-2):null; },
  w:x=>{ const n=wh(x); return W_r42comp5(Q(n-2),[['one junction is taken for each road of a spanning tree',n-1],['one junction is taken for each village',n],['the junctions are counted as a third of the villages',Math.floor(n/3)],['two junctions are taken for each village after the first two',2*(n-2)]]); },
  ln:(x,p,r)=>qs(x)+' − 2 = '+r});
/* register-sliding: a link u to v holds w + r(v) − r(u) registers after sliding */
nl('42·comp5.slide',{cite:'the register-sliding technique',mk:()=>pick([{h:1,t:0},{h:2,t:1},{h:0,t:1},{h:2,t:0},{h:1,t:2},{h:3,t:1}]),
  say:(p,x,nm)=>'a link from gate u to gate v holds '+nm+' registers, and '+p.h+(p.h===1?' register is':' registers are')+' slid from v’s outputs to its inputs while '+p.t+(p.t===1?' is':' are')+' slid the same way across u; give the registers the link then holds',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n+p.h-p.t>=1&&n+p.h-p.t<=999?Q(n+p.h-p.t):null; },
  w:(x,p)=>{ const n=wh(x); return W_r42comp5(Q(n+p.h-p.t),[['head and tail are swapped',n-p.h+p.t],['both slides are added to the link',n+p.h+p.t],['the slides are taken to change nothing',n],['only the slide across v is counted',n+p.h]]); },
  ln:(x,p,r)=>'w + r(v) − r(u) = '+qs(x)+' + '+p.h+' − '+p.t+' = '+r});
/* choice-tree: n things in a row with one group of g kept side by side, in any order inside: (n − g + 1)! · g! */
const FA_r42comp5=n=>{ let f=1; for(let i=2;i<=n;i++) f*=i; return f; };
nl('42·comp5.orders',{cite:'the choice-tree technique',mk:()=>({g:pick([2,3])}),
  say:(p,x,nm)=>'a row holds '+nm+' photographs, and a story needs '+p.g+' of them side by side, in any order among themselves; give how many orders of the row are allowed',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<=p.g||n>7) return null; const v=FA_r42comp5(n-p.g+1)*FA_r42comp5(p.g); return v<=999?Q(v):null; },
  w:(x,p)=>{ const n=wh(x); return W_r42comp5(Q(FA_r42comp5(n-p.g+1)*FA_r42comp5(p.g)),[['the group’s own orders are forgotten',FA_r42comp5(n-p.g+1)],['the group is taken to sit in fixed order or its reverse only',FA_r42comp5(n-p.g+1)*2],['the group is ignored',FA_r42comp5(n)],['the group is counted as gone, not as one block',FA_r42comp5(n-p.g)*FA_r42comp5(p.g)]]); },
  ln:(x,p,r)=>'the group as one block: ('+qs(x)+' − '+p.g+' + 1)! × '+p.g+'! = '+FA_r42comp5(wh(x)-p.g+1)+' × '+FA_r42comp5(p.g)+' = '+r});
sd('42·comp5.counts','42·comp5','counts of dots, villages, prices and registers',()=>pick([pick([3,4,5,6,7]),pick([4,5,6,8,10,12,20]),pick([1,2,3,4,5,6])]));
//@st
const OK_r42comp5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const B={seconds:[-9,0]};
  const w0=String(u).split(' ')[0], T10=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T10**BigInt(k); else d*=T10**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r42comp5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r42comp5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* register-sliding: the slowest run of gates with no register between, in gate delays, to the clock period in nanoseconds */
T('42·comp5.period','42·comp5','gate delays','nanoseconds','the register-sliding technique',
  q=>{ if(q.v.q!==1||q.v.p<1||q.v.p>300) return null; const d=pk([3,3,2,4,5].filter(d=>OK_r42comp5(qm(q.v,Q(d)),'nanoseconds'))); return d?{d}:null; },
  p=>'that is the slowest run of gates in a circuit with no register between them, each gate taking '+p.d+' ns to settle; a signal leaves one register and must settle before the next clock rise at another, so the clock period must cover the run: find the shortest period in nanoseconds',
  (p,x)=>qm(x,Q(p.d)),
  (p,x)=>V_r42comp5(qm(x,Q(p.d)),'nanoseconds',[[qa(x,Q(p.d)),'the gate time is added to the run, not multiplied'],[qm(qa(x,Q(-1)),Q(p.d)),'the links between the gates are counted, not the gates'],[qm(qa(x,Q(1)),Q(p.d)),'one gate too many is counted, as if the register were a gate'],[qd(x,Q(p.d)),'the run is divided by the gate time']]));
//@src
S('42·comp5.s_run','42·comp5','gate delays','the slowest run in a circuit',()=>{ const n=pk([2,3,4,5,6,8,9,12]), w=pk(WHO); return {v:Q(n),story:w+' traces a circuit at '+AT()+' and finds its slowest run of gates with no register between: '+n+' gates, one after another.'}; });
