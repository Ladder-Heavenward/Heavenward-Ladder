/* 46·comp7 How Do Switches and Rings Keep Packets Moving? (computing). Techniques: wiring, bit-per-stage, three-stage, line-per-output,
   train, spare-path, ring. Numbers only from the page: a cube in k bits has width k, reach k, middle cut 2ᵏ⁻¹, hops = the 1s of the
   exactly-one (0110 to 1011: 3); log₂N columns and ½N log₂N boxes; m ≥ 2n − 1 middle boxes (n = 32: 63); a train takes hops + length − 1
   (8 + 31 = 39) against hops × length (256); a spare ring with c chords on n links protects n + 2c working units with n spare (6 of 12);
   test frames every 20 ms, 3 missed (60 ms); two cuts cut off a(n − a) pairs. Piece times and test intervals in stations are made-up cases.
   No link: line-per-output (the sweep works on a grid of requests, not one amount; its 2 − √2 is not exact); the count of spare paths
   is a least cut, read off a graph, not one amount in and one out. */
//@nl
const W_r46comp7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const B_r46comp7=n=>{ n=n>>>0; let c=0; while(n){ c+=n&1; n>>>=1; } return c; };
const L_r46comp7=n=>{ if(!(n>=1&&n<=4096)) return null; let k=0; while((1<<k)<n) k++; return (1<<k)===n?k:null; };
/* wiring: a cube on 2ᵏ machines has middle cut 2ᵏ⁻¹ */
nl('46·comp7.cut',{cite:'the wiring technique',mk:()=>({}),
  say:(p,x,nm)=>'a cube of machines is numbered in '+nm+' bits, two machines joined when their numbers differ in exactly one bit; give its middle cut, the fewest links that split the machines into two equal halves',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=9?Q(Math.pow(2,k-1)):null; },
  w:x=>{ const k=wh(x); return W_r46comp7(Q(Math.pow(2,k-1)),[['every machine is counted, not the links across the middle',Math.pow(2,k)],['the width is given, the links at each machine',k],['every link of the cube is counted',k*Math.pow(2,k-1)],['one less than the machines is taken',Math.pow(2,k)-1]]); },
  ln:(x,p,r)=>'middle cut = 2^('+qs(x)+' − 1) = '+r});
/* wiring: in a cube of sixteen, the hops between two machines are the 1s of the exactly-one of their numbers */
nl('46·comp7.hops',{cite:'the wiring technique',mk:()=>({d:rint(1,15)}),
  say:(p,x,nm)=>'in a cube of sixteen machines numbered 0 to 15 in four bits, a packet goes from machine '+nm+' to machine '+p.d+', correcting one wrong bit at each hop; give the hops it takes',
  f:(x,p)=>{ const s=wh(x); return s&&s<=15&&s!==p.d?Q(B_r46comp7(s^p.d)):null; },
  w:(x,p)=>{ const s=wh(x); return W_r46comp7(Q(B_r46comp7(s^p.d)),[['the two numbers are subtracted, not compared bit by bit',Math.abs(s-p.d)],['the bits set in either number are counted',B_r46comp7(s|p.d)],['every bit is taken to be wrong, the reach',4],['the 1s of the destination alone are counted',B_r46comp7(p.d)]]); },
  ln:(x,p,r)=>{ const s=wh(x), b=n=>('000'+n.toString(2)).slice(-4); return b(s)+' ⊕ '+b(p.d)+' = '+b(s^p.d)+': the 1s give '+r+' hops'; }});
/* bit-per-stage: N = 2ᵏ ports need ½N log₂N two-way boxes */
nl('46·comp7.boxes',{cite:'the bit-per-stage technique',mk:()=>({}),
  say:(p,x,nm)=>'a switch numbers its ports in '+nm+' bits and is built from columns of two-way boxes, each column reading one bit of the destination; give how many boxes it needs',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=7?Q(Math.pow(2,k)*k/2):null; },
  w:x=>{ const k=wh(x), N=Math.pow(2,k); return W_r46comp7(Q(N*k/2),[['the half is left off: each box serves two ports',N*k],['the columns are counted, not the boxes',k],['one column is counted',N/2],['the ports are counted, not the boxes',N]]); },
  ln:(x,p,r)=>'½ · 2^'+qs(x)+' · '+qs(x)+' = ½ · '+Math.pow(2,wh(x))+' · '+qs(x)+' = '+r});
/* three-stage: a switch never blocks with 2n − 1 middle boxes */
nl('46·comp7.middle',{cite:'the three-stage technique',mk:()=>({}),
  say:(p,x,nm)=>'a three-stage switch has '+nm+' inputs on each first-stage box and as many outputs on each last-stage box; give the fewest middle boxes that let it carry any new call without moving calls already set up',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=400?Q(2*n-1):null; },
  w:x=>{ const n=wh(x); return W_r46comp7(Q(2*n-1),[['the middle boxes closed to the call are counted, not one more',2*n-2],['twice the inputs are taken, one more than needed',2*n],['the count for calls that may be moved is given',n]]); },
  ln:(x,p,r)=>'m = 2 · '+qs(x)+' − 1 = '+r});
/* train: hops + length − 1 ticks, against hops × length */
nl('46·comp7.trainlen',{cite:'the train technique',mk:()=>({h:pick([2,3,4,5,6,8])}),
  say:(p,x,nm)=>'a packet cut into '+nm+' pieces, each crossing a link in one tick, goes through '+p.h+' links as a train behind its head; give the ticks until its last piece arrives',
  f:(x,p)=>{ const L=wh(x); return L&&L>=2&&L<=900?Q(p.h+L-1):null; },
  w:(x,p)=>{ const L=wh(x); return W_r46comp7(Q(p.h+L-1),[['each switch waits for the whole packet',p.h*L],['the head’s tick is counted twice',p.h+L],['the hops are left out',L]]); },
  ln:(x,p,r)=>p.h+' + '+qs(x)+' − 1 = '+r});
/* spare-path: a spare ring of n links with c chords protects n + 2c working units with n spare */
nl('46·comp7.spare',{cite:'the spare-path technique',mk:()=>({c:pick([1,2,3,4,6])}),
  say:(p,x,nm)=>'a spare ring of '+nm+' links, each carrying one unit, also passes by '+p.c+(p.c===1?' chord':' chords')+' of one unit joining two of its nodes across the inside; give the spare capacity as a share of the working capacity it protects',
  f:(x,p)=>{ const n=wh(x); if(!n||n<3) return null; const v=Q(n,n+2*p.c); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>{ const n=wh(x); return W_r46comp7(Q(n,n+2*p.c),[['each chord is counted as protected once',Q(n,n+p.c)],['a spare is taken for each path, as much as it protects',1],['the share is turned over',Q(n+2*p.c,n)],['the chords alone are counted as protected',Q(n,2*p.c)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + 2 · '+p.c+') = '+r});
/* ring: two cuts split a ring into arcs of a and n − a, cutting off a(n − a) pairs */
nl('46·comp7.pairs',{cite:'the ring technique',mk:()=>({a:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a ring of '+nm+' machines is cut in two places, leaving an arc of '+p.a+(p.a===1?' machine':' machines')+' and an arc of the rest; give how many pairs of machines are cut off from each other',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.a+1&&p.a*(n-p.a)<=999?Q(p.a*(n-p.a)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r46comp7(Q(p.a*(n-p.a)),[['each pair is counted from both ends',2*p.a*(n-p.a)],['the machines are counted, not the pairs',n],['the small arc is paired with the whole ring',p.a*n],['the worst case, equal arcs, is taken',n%2===0?n*n/4:null]]); },
  ln:(x,p,r)=>p.a+' · ('+qs(x)+' − '+p.a+') = '+r});
sd('46·comp7.counts','46·comp7','ports, bits, pieces and ring sizes',()=>pick([pick([2,3,4,5,6,7,8]),pick([4,8,16,32,64,128]),pick([6,8,10,12,16,20,32])]));
//@st
const OK_r46comp7=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!isFinite(v.p/v.q)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const V_r46comp7=(r,c,e)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r46comp7(v,e,-9,0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* ring: the gap between test frames to the time to notice a cut, k missed in a row */
T('46·comp7.notice','46·comp7','milliseconds','milliseconds','the ring technique',
  q=>{ const k=pk([2,3,4,5].filter(k=>{ const v=qm(q.v,Q(k)); return OK_r46comp7(v,-3,-9,0)&&V_r46comp7(v,[[q.v,''],[qm(q.v,Q(k+1)),''],[qd(q.v,Q(k)),'']],-3).length===3; })); return k?{k}:null; },
  p=>'that is the gap between the test frames a ring’s keeper sends round its ring, and it calls a cut only when '+p.k+' frames in a row fail to come back, then opens its shut port: find how long a cut goes unnoticed, in milliseconds',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r46comp7(qm(x,Q(p.k)),[[x,'a single missed frame is taken as a cut'],[qm(x,Q(p.k+1)),'one frame more is counted than are missed'],[qd(x,Q(p.k)),'the gap is divided by the missed frames']],-3));
/* train: the time for one piece to cross one link to the time for the whole packet, (hops + length − 1) pieces' times */
T('46·comp7.train','46·comp7','microseconds','microseconds','the train technique',
  q=>{ const c=pk([[8,32],[4,16],[3,8],[5,12],[6,20],[2,10]].filter(([h,L])=>{ const v=qm(q.v,Q(h+L-1)); return OK_r46comp7(v,-6,-9,0)&&V_r46comp7(v,[[qm(q.v,Q(h*L)),''],[qm(q.v,Q(h+L)),''],[qm(q.v,Q(L)),'']],-6).length===3; })); return c?{h:c[0],L:c[1]}:null; },
  p=>'that is the time one piece of a packet takes to cross one link; the packet is cut into '+p.L+' pieces and goes through '+p.h+' links as a train, each switch sending a piece on as soon as it has read it: find the time until the last piece arrives, in microseconds',
  (p,x)=>qm(x,Q(p.h+p.L-1)),
  (p,x)=>V_r46comp7(qm(x,Q(p.h+p.L-1)),[[qm(x,Q(p.h*p.L)),'each switch waits for the whole packet before sending it on'],[qm(x,Q(p.h+p.L)),'the head’s crossing is counted twice'],[qm(x,Q(p.L)),'the hops are left out']],-6));
//@src
S('46·comp7.s_test','46·comp7','milliseconds','a ring keeper’s test frames',()=>{ const n=pk([10,20,20,25,50,100]), w=pk(WHO); return {v:Q(n),story:w+' reads the settings of a factory ring at '+AT()+': its keeper sends a test frame every '+n+' milliseconds.'}; });
