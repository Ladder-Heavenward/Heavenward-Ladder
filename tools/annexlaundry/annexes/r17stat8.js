/* 17·stat8 How Many Copies Before You Find the One You Want? (statistics, rung 17). Techniques: copy-round, crossing-round,
   one-piece, every-kind, sorting. Numbers only from the page: copies multiply by 1 + e a round (perfect doubling 2, one send in ten
   dropped 1.9), rounds to a target the least n with (1 + e)ⁿ at least the target over the start (2ⁿ ≥ 1,000: 10 rounds); a
   crossing d rounds later means a start smaller by (1 + e)^d (3 rounds, 8 times); draws for chance P of catching a piece each draw
   holds with chance f: the least n with (1 − f)ⁿ ≤ 1 − P (f = 1/200, P = 0.99: 919); every one of N kinds with the sum bound:
   the least n with N (1 − 1/N)ⁿ ≤ 0.05 (N = 20: 117); a pass keeps 90% of the wanted and 3% of the rest, sorting factor 30,
   passes the least n with 30ⁿ at least the target odds over the start (1 in 9,999 to 9 to 1: 4), each pass keeping 0.9 of the
   wanted. Factors 3/2, 3 and 4, sorting factors 10 and 20, and the keep shares 4/5, 3/4, 1/2 are cases. Counts of rounds, draws
   and passes are whole, found exactly by stepping the powers, so no log is ever rounded. All linked. */
//@nl
const W_r17stat8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* least n with a·(F)ⁿ ≥ b, F = u/v > 1, all whole: exact by BigInt */
const UP_r17stat8=(a,b,u,v)=>{ let n=0, A=BigInt(a), B=BigInt(b), U=BigInt(1), V=BigInt(1); while(A*U<B*V&&n<2000){ U*=BigInt(u); V*=BigInt(v); n++; } return n<2000?n:null; };
/* least n with N·((m − 1)/m)ⁿ ≤ s/t: exact by BigInt */
const DRAW_r17stat8=(m,N,s,t)=>{ let n=0, P=BigInt(1), D=BigInt(1); const M=BigInt(m), M1=BigInt(m-1), NN=BigInt(N), S=BigInt(s), TT=BigInt(t); while(NN*P*TT>S*D&&n<1000){ P*=M1; D*=M; n++; } return n<1000?n:null; };
/* copy-round: the rounds from one copy to at least a target, multiplying by 1 + e a round */
nl('17·stat8.rounds',{cite:'the copy-round technique',mk:()=>pick([{u:2,v:1,t:'every send lands, so the copies double'},{u:3,v:2,t:'half the sends land, so the copies multiply by 3/2'},{u:3,v:1,t:'each copy makes two more copies and all land, so the copies treble'}]),
  say:(p,x,nm)=>'a file starts on one machine, and each round every machine that has it sends it on; '+p.t+' each round: give the rounds until at least '+nm+' machines have it',
  f:(x,p)=>{ const n=wh(x); if(!n||n<3||n>99999) return null; const k=UP_r17stat8(1,n,p.u,p.v); return k&&k>=2?Q(k):null; },
  w:(x,p)=>{ const n=wh(x), k=UP_r17stat8(1,n,p.u,p.v); return W_r17stat8(Q(k),[['the last round still short of the target is given',k-1],['perfect doubling is assumed',p.u===2?null:UP_r17stat8(1,n,2,1)],['one round too many is counted',k+1],['the copies are taken to grow by one machine a round',n-1]]); },
  ln:(x,p,r)=>'least n with ('+qs(Q(p.u,p.v))+')ⁿ ≥ '+qs(x)+': n = '+r});
/* crossing-round: crossing the bar d rounds later means a start smaller by (1 + e)^d */
nl('17·stat8.cross',{cite:'the crossing-round technique',mk:()=>({F:pick([Q(2),Q(3,2),Q(3),Q(4)])}),
  say:(p,x,nm)=>'copies multiply by '+qs(p.F)+' each round, and one file crosses a monitor’s bar '+nm+' round'+(qe(x,Q(1))?'':'s')+' later than another in the same run; give how many times as many copies the earlier file started with',
  f:(x,p)=>{ const d=wh(x); if(!d||d<1||d>8) return null; let v=Q(1); for(let i=0;i<d;i++) v=qm(v,p.F); return v; },
  w:(x,p)=>{ const d=wh(x); let v=Q(1); for(let i=0;i<d;i++) v=qm(v,p.F); return W_r17stat8(v,[['the rounds are multiplied by the factor, not made its power',qm(x,p.F)],['the start is taken as a share of the rounds, one over them',Q(1,d)],['one round too few is counted',qd(v,p.F)],['the rounds are added to the factor',qa(x,p.F)]]); },
  ln:(x,p,r)=>qs(p.F)+'^'+qs(x)+' = '+r});
/* one-piece: draws for chance P of catching a piece when each draw covers one of m equal stretches */
nl('17·stat8.onepiece',{cite:'the one-piece technique',mk:()=>pick([{s:1,t:10,c:'90%'},{s:1,t:20,c:'95%'},{s:1,t:100,c:'99%'},{s:1,t:4,c:'75%'}]),
  say:(p,x,nm)=>'a pipe holds '+nm+' equal stretches, and each scan covers one stretch chosen at random, independently; give the scans needed to be '+p.c+' sure that one particular weld has been scanned at least once',
  f:(x,p)=>{ const m=wh(x); if(!m||m<2||m>200) return null; const n=DRAW_r17stat8(m,1,p.s,p.t); return n&&n<=999?Q(n):null; },
  w:(x,p)=>{ const m=wh(x), n=DRAW_r17stat8(m,1,p.s,p.t); return W_r17stat8(Q(n),[['as many scans as stretches are taken',m],['the count is rounded down, leaving the chance short',n-1],['the chance of catching it is used where the chance of missing belongs',p.t===4?null:DRAW_r17stat8(m,1,p.t-1,p.t)],['the scans are taken as the stretches times the sure share',Math.round(m*(p.t-p.s)/p.t)]]); },
  ln:(x,p,r)=>'least n with (1 − 1/'+qs(x)+')ⁿ ≤ '+qs(Q(p.s,p.t))+': n = '+r});
/* every-kind: draws to see every one of N equally likely kinds with chance 95%, by the sum bound */
nl('17·stat8.every',{cite:'the every-kind technique',mk:()=>({}),
  say:(p,x,nm)=>'a machine gives one of '+nm+' kinds of badge at random, each equally likely; by the sum bound, give the draws that make the chance some kind is still missing at most 5%',
  f:x=>{ const N=wh(x); if(!N||N<2||N>40) return null; const n=DRAW_r17stat8(N,N,1,20); return n&&n<=999?Q(n):null; },
  w:x=>{ const N=wh(x), n=DRAW_r17stat8(N,N,1,20); return W_r17stat8(Q(n),[['the draws to see one given kind are used',DRAW_r17stat8(N,1,1,20)],['one draw for each kind is taken',N],['the count is rounded down',n-1],['the one-kind draws are multiplied by the kinds',N*DRAW_r17stat8(N,1,1,20)]]); },
  ln:(x,p,r)=>'least n with '+qs(x)+' × (1 − 1/'+qs(x)+')ⁿ ≤ 1/20: n = '+r});
/* sorting: passes to take the odds from 1 to x up to a target, each pass multiplying them by the sorting factor */
nl('17·stat8.passes',{cite:'the sorting technique',mk:()=>pick([{F:30,a:'90%',b:'3%',T:9},{F:30,a:'90%',b:'3%',T:1},{F:10,a:'80%',b:'8%',T:9},{F:20,a:'80%',b:'4%',T:4}]),
  say:(p,x,nm)=>'one grain in '+nm+' of an ore is the mineral wanted, and each pass through a sorter keeps '+p.a+' of the wanted grains and '+p.b+' of the rest; give the passes needed to bring the odds of wanted to unwanted up to at least '+p.T+' to 1',
  f:(x,p)=>{ const n=wh(x); if(!n||n<3||n>99999) return null; const k=UP_r17stat8(1,p.T*(n-1),p.F,1); return k&&k>=1?Q(k):null; },
  w:(x,p)=>{ const n=wh(x), k=UP_r17stat8(1,p.T*(n-1),p.F,1); return W_r17stat8(Q(k),[['the last pass still short is given',k-1],['the target odds are forgotten, the passes taken to reach even odds',p.T===1?null:UP_r17stat8(1,n-1,p.F,1)],['one pass too many is counted',k+1],['the share wanted is taken to multiply by the factor, so it must reach the target share',UP_r17stat8(p.T+1,p.T*n,p.F,1)]]); },
  ln:(x,p,r)=>'odds 1 to '+(wh(x)-1)+'; least n with '+p.F+'ⁿ ≥ '+p.T+' × '+(wh(x)-1)+': n = '+r});
sd('17·stat8.counts','17·stat8','targets, rounds, stretches, kinds and grains',()=>pick([pick([100,1000,500,64,200]),pick([1,2,3,4]),pick([10,20,50,100,200]),pick([5,6,10,12,20]),pick([100,1000,10000])]));
//@st
const pos_r17stat8=a=>!!a&&a.p>0&&a.q>=1;
const OK_r17stat8=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17stat8=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17stat8(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r17stat8=(a,b)=>qa(a,qn(b));
const PW_r17stat8=(a,n)=>{ let r=Q(1); for(let i=0;i<n;i++) r=qm(r,a); return r; };
/* sorting: kilograms of the wanted mineral fed in to the kilograms kept after n passes, each keeping a share a */
T('17·stat8.kept','17·stat8','kilograms','kilograms','the sorting technique',
  (q,c)=>{ const C=pk([[Q(9,10),2],[Q(9,10),3],[Q(4,5),2],[Q(3,4),2],[Q(1,2),3],[Q(9,10),4],[Q(4,5),3]].filter(([a,n])=>pos_r17stat8(q.v)&&qf(q.v)<=50000&&OK_r17stat8(qm(q.v,PW_r17stat8(a,n)),'kilograms'))); return C?{a:C[0],n:C[1]}:null; },
  p=>'that is the wanted mineral in the ore fed to a sorting plant; each pass keeps '+qs(p.a)+' of the wanted grains, and '+p.n+' passes are run to reach the purity wanted: find the wanted mineral left after them, in kilograms',
  (p,x)=>qm(x,PW_r17stat8(p.a,p.n)),
  (p,x)=>V_r17stat8(qm(x,PW_r17stat8(p.a,p.n)),'kilograms',[[qm(x,p.a),'the share is applied once, whatever the passes'],[qm(x,sub_r17stat8(Q(1),qm(Q(p.n),sub_r17stat8(Q(1),p.a)))),'the same amount is taken to be lost each pass'],[qm(x,PW_r17stat8(sub_r17stat8(Q(1),p.a),p.n)),'the share lost is kept'],[qm(x,PW_r17stat8(p.a,p.n-1)),'one pass too few is counted']]));
//@src
S('17·stat8.s_ore','17·stat8','kilograms','the wanted mineral in a heap of ore',()=>{ const n=pk([100,200,400,500,1000,2000,10000]), w=pk(WHO); return {v:Q(n),story:w+' assays a heap of ore at '+AT()+': it holds '+n.toLocaleString('en-US')+' kilograms of the rare mineral wanted.'}; });
