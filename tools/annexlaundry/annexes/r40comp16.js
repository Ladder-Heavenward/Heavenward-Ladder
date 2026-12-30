/* 40·comp16 How Do Programs Share One Machine Without Clashing? (operating systems, rung 40). Techniques: copy-then-replace,
   command-line, passing, race, two-flags, counting-gate, safe-grant, stamp, lending, copy-and-swap, try-and-redo.
   Numbers only from the page: a pipe copies each byte twice (writer to system, system to reader), a shared page none; two runs
   of three steps interleave in as many ways as 3 of the 6 places can be chosen; a buffer of ten slots with gates empty = 10,
   full = 0, lock = 1; ten work slots lent to jobs holding 4, 2 and 2 (most 8, 4, 7) leave 2 free; a version number made odd
   before a write and even after. The other counts in the links are made-up cases.
   Station: passing (bytes through a pipe to bytes copied). Source: bytes written into a pipe.
   No link: copy-then-replace, two-flags, stamp, lending and try-and-redo work on orders and states, not on amounts. */
//@nl
const W_r40comp16=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&r.p*q.q===q.p*r.q)||o.some(z=>z[1].p*q.q===q.p*z[1].q)) continue; o.push([why,q]); } return o.slice(0,3); };
const C_r40comp16=(n,k)=>{ let r=1; for(let i=1;i<=k;i++) r=r*(n-k+i)/i; return Math.round(r); };
/* race: a run of a steps and a run of b steps interleave in C(a + b, b) ways, a choice of which places are the second run's */
nl('40·comp16.weave',{cite:'the race technique',mk:()=>({b:pick([2,3,4])}),
  say:(p,x,nm)=>'one program runs '+nm+' machine steps and another runs '+p.b+' on the same cell, each in its own order, and a slice can end between any two steps; give in how many ways their steps can interleave',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<2||a>20) return null; const r=C_r40comp16(a+p.b,p.b); return r<=999?Q(r):null; },
  w:(x,p)=>{ const a=wh(x); return W_r40comp16(Q(C_r40comp16(a+p.b,p.b)),[['only the two one-after-the-other orders are counted',2],['the steps are multiplied, not the places chosen',a*p.b],['every order of all the steps is counted, each program’s own order ignored',a+p.b<=6?[1,1,2,6,24,120,720][a+p.b]:null],['the places are counted, not the ways to choose them',a+p.b]]); },
  ln:(x,p,r)=>'choose which '+p.b+' of the '+(wh(x)+p.b)+' places are the second program’s: C('+(wh(x)+p.b)+', '+p.b+') = '+r});
/* counting-gate: the gate counting empty slots starts at the buffer's size, falls by one a put and rises by one a take */
nl('40·comp16.gate',{cite:'the counting-gate technique',mk:()=>{ const j=pick([1,2,3,4]); return {j,k:j+pick([1,2,3,4,5])}; },
  say:(p,x,nm)=>'a buffer has '+nm+' slots, so the gate counting empty slots starts at '+nm+'; '+p.k+' puts and '+p.j+' '+(p.j===1?'take have':'takes have')+' finished; give the empty gate’s number now',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=999?Q(n-p.k+p.j):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp16(Q(n-p.k+p.j),[['the takes are forgotten',n-p.k],['the puts are taken to free slots and the takes to fill them',n+p.k-p.j],['the full gate’s number is given, the requests waiting',p.k-p.j],['each put and each take is taken to lower the gate',n-p.k-p.j]]); },
  ln:(x,p,r)=>'empty = '+qs(x)+' − '+p.k+' + '+p.j+' = '+r});
/* safe-grant: what is free is the slots lent less all that the jobs hold */
nl('40·comp16.free',{cite:'the safe-grant technique',mk:()=>pick([{h:[4,2,2],m:[8,4,7]},{h:[3,1,2],m:[5,4,6]},{h:[2,2,1],m:[6,3,4]},{h:[5,1,3],m:[7,3,5]}]),
  say:(p,x,nm)=>'a build machine lends '+nm+' work slots to three jobs, which hold '+p.h.join(', ')+' and said at the start they will hold at most '+p.m.join(', ')+'; give how many slots are free',
  f:(x,p)=>{ const n=wh(x), s=p.h[0]+p.h[1]+p.h[2]; return n!==null&&n>s&&n<=999?Q(n-s):null; },
  w:(x,p)=>{ const n=wh(x), s=p.h[0]+p.h[1]+p.h[2], a=p.m[0]+p.m[1]+p.m[2]; return W_r40comp16(Q(n-s),[['the slots held are given, not those free',s],['the most each job may hold is taken off',n-a],['what the jobs may still ask is taken off',n-(a-s)],['one job’s slots are forgotten',n-p.h[1]-p.h[2]]]); },
  ln:(x,p,r)=>'free = '+qs(x)+' − ('+p.h.join(' + ')+') = '+r});
/* copy-and-swap: a writer makes the version number odd before it writes and even after, so it rises by 2 a write */
nl('40·comp16.version',{cite:'the copy-and-swap technique',mk:()=>({k:pick([1,2,3,4,5,10])}),
  say:(p,x,nm)=>'a small record’s version number is '+nm+', even, with no write going on; a writer raises it to odd, writes, then raises it to even, and '+p.k+' such '+(p.k===1?'write follows':'writes follow')+'; give the version number after them',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n%2===0&&n+2*p.k<=999?Q(n+2*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp16(Q(n+2*p.k),[['the number is raised once a write',n+p.k],['the last write is taken as still going on, the number left odd',n+2*p.k-1],['each write is taken to raise it by 2 twice',n+4*p.k],['the writes are taken to start from 0',2*p.k]]); },
  ln:(x,p,r)=>qs(x)+' + 2 × '+p.k+' = '+r});
/* command-line: a line of n programs joined by bars needs a pipe between each two */
nl('40·comp16.pipes',{cite:'the command-line technique',mk:()=>({}),
  say:(p,x,nm)=>'a shell runs a line of '+nm+' programs joined by bars, each program’s output into the next one’s input; give how many pipes it sets up',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r40comp16(Q(n-1),[['a pipe is counted for each program',n],['a pipe is counted each way between two programs',2*(n-1)],['a pipe is counted at each end of the line as well',n+1]]); },
  ln:(x,p,r)=>qs(x)+' programs, one pipe between each two: '+qs(x)+' − 1 = '+r});
sd('40·comp16.counts','40·comp16','counts of steps, slots and programs',()=>pick([pick([2,3,4,5,6]),pick([10,12,16,20,24,30]),pick([2,4,6,8,10,20])]));
//@st
const D_r40comp16=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; if(f>99999) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
/* passing: bytes through a pipe are copied twice each, writer to system and system to reader */
T('40·comp16.pipecopy','40·comp16','bytes','bytes','the passing technique',
  q=>q.v.q===1&&q.v.p>=2&&q.v.p<=60000&&[qm(q.v,Q(2)),q.v,qm(q.v,Q(4)),qm(q.v,Q(8))].every(D_r40comp16)?{}:null,
  ()=>'those bytes pass from one program to another through a pipe held by the system, each byte copied from the writer into the system and from the system to the reader: find the bytes copied in all',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>[[x,'each byte is taken to be copied once, straight from writer to reader'],[qm(x,Q(4)),'each copy is counted at both its ends'],[qm(x,Q(8)),'the bits are counted, not the bytes']]);
//@src
S('40·comp16.s_pipe','40·comp16','bytes','a list sent down a pipe',()=>{ const n=pk([200,400,600,800,1000,2000,5000,8000]), w=pk(WHO); return {v:Q(n),story:w+' joins two programs with a bar at '+AT()+', and the first writes '+n.toLocaleString('en-US')+' bytes of a list into the pipe.'}; });
