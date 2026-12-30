/* 44·crypt5 Can a Lock Be Built Without Primes? (modern ciphers). Techniques: two-clock, hidden-code, fixed-vinegar. Numbers only
   from the page: small clock p = 3, the rule q above 2 × (3 × 4 + 5) = 34 for r with 4 entries other than 0 and f with 5; x to the
   N + k moved back to xᵏ (N = 7); C(n, t) ways to place t flips (C(7, 1) = 7); a printed grid of 768 rows by 2720 bits, 261,120
   bytes; vinegar about twice the oil, as many equations as oil.
   All techniques linked. */
//@nl
const W_r44crypt5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const C_r44crypt5=(n,t)=>{ let c=1; for(let i=0;i<t;i++) c=c*(n-i)/(i+1); return c; };
/* two-clock: q must exceed 2 × (p × r's count + f's count) so that p·r·g + f·m never wraps */
nl('44·crypt5.bound',{cite:'the two-clock technique',mk:()=>({f:pick([3,4,5,6,7])}),
  say:(p,x,nm)=>'in the short-polynomial lock with small clock 3, the fresh r has '+nm+' entries other than 0 and f has '+p.f+'; give the number the large clock must exceed so that no coefficient wraps round',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&2*(3*n+p.f)<=999?Q(2*(3*n+p.f)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r44crypt5(Q(2*(3*n+p.f)),[['the reading from −q/2 to q/2 is forgotten, so the bound is not doubled',3*n+p.f],['f’s part is left out',6*n],['the small clock is left out',2*(n+p.f)],['the small clock is put on f’s part too',6*(n+p.f)]]); },
  ln:(x,p,r)=>'2 × (3 × '+qs(x)+' + '+p.f+') = '+r});
/* two-clock: in the ring with xᴺ = 1, x to the e is moved back to x to the e on the clock of N */
nl('44·crypt5.wrap',{cite:'the two-clock technique',mk:()=>({N:pick([5,7,11])}),
  say:(p,x,nm)=>'in the ring of polynomials with x to the '+p.N+' equal to 1, a product holds a term x to the power '+nm+'; give the power it is moved back to',
  f:(x,p)=>{ const e=wh(x); return e!==null&&e>p.N&&e<=999&&e%p.N>0?Q(e%p.N):null; },
  w:(x,p)=>{ const e=wh(x); return W_r44crypt5(Q(e%p.N),[['the power is moved back once only',e-p.N],['the power is divided by '+p.N+', not reduced',Math.floor(e/p.N)],['the wrap is taken with a sign, counted down from '+p.N,p.N-e%p.N],['the clock of '+(p.N+1)+' is used',e%(p.N+1)]]); },
  ln:(x,p,r)=>qs(x)+' on the clock of '+p.N+' = '+r});
/* hidden-code: the ways to place t flips among n bits, C(n, t) */
nl('44·crypt5.flips',{cite:'the hidden-code technique',mk:()=>({t:pick([2,2,3])}),
  say:(p,x,nm)=>'a hidden code with words of '+nm+' bits locks by adding '+p.t+' flips on purpose; give how many ways the flips can be placed, the count a plain search must try',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<p.t+2) return null; const c=C_r44crypt5(n,p.t); return c<=999?Q(c):null; },
  w:(x,p)=>{ const n=wh(x), c=C_r44crypt5(n,p.t); return W_r44crypt5(Q(c),[['the order of the flips is counted',p.t===2?n*(n-1):n*(n-1)*(n-2)],['each flip is given every place, the same place allowed twice',Math.pow(n,p.t)],['the places are multiplied by the flips',n*p.t],['the flips are counted one place at a time and added',n+p.t]]); },
  ln:(x,p,r)=>'C('+qs(x)+', '+p.t+') = '+r});
/* fixed-vinegar: about twice as much vinegar as oil, so 3 × oil unknowns in all */
nl('44·crypt5.vinegar',{cite:'the fixed-vinegar technique',mk:()=>({}),
  say:(p,x,nm)=>'an oil-and-vinegar system has '+nm+' oil unknowns, as many equations, and twice as many vinegar unknowns as oil, the unbalanced form; give the unknowns in all',
  f:x=>{ const o=wh(x); return o!==null&&o>=1&&3*o<=999?Q(3*o):null; },
  w:x=>{ const o=wh(x); return W_r44crypt5(Q(3*o),[['the balanced form is taken, as many vinegar as oil',2*o],['the oil is taken as twice the vinegar, the shares the wrong way round',o%2?null:o+o/2],['the equations are counted as unknowns too',4*o],['the vinegar is taken as two more than the oil',2*o+2]]); },
  ln:(x,p,r)=>qs(x)+' + 2 × '+qs(x)+' = '+r});
sd('44·crypt5.counts','44·crypt5','entries, powers, word lengths and oil unknowns',()=>pick([pick([3,4,5,6,8]),pick([8,9,12,15,20,26]),pick([7,10,12,15,20,23])]));
//@st
const D_r44crypt5=v=>{ if(!v||!(v.p>0)||!(v.q>0)) return false; let f=qf(v); if(!isFinite(f)) return false; while(f>=1000) f/=1000; return f>=1&&Math.abs(f*10-Math.round(f*10))<1e-6; };
const N_r44crypt5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D_r44crypt5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const L_r44crypt5=x=>N_r44crypt5(qm(x,Q(96)),[[qm(x,Q(768)),'the bits of the grid are not put into bytes'],[qd(x,Q(8)),'the 768 rows are forgotten'],[qm(x,Q(48)),'a byte is taken as 16 bits'],[qm(x,Q(384)),'the bits are halved, not cut into eights']]);
/* hidden-code: bits in each row of the printed grid, 768 rows, to the grid's bytes */
T('44·crypt5.grid','44·crypt5','bits','bytes','the hidden-code technique',
  q=>{ if(q.v.q!==1) return null; const r=qm(q.v,Q(96)); return D_r44crypt5(r)&&L_r44crypt5(q.v).length===3?{}:null; },
  ()=>'that many bits make each row of a hidden code’s printed check grid, in the shortened form of the standard set, which has 768 rows, 8 bits to a byte: find the bytes of the printed key',
  (p,x)=>qm(x,Q(96)),
  (p,x)=>L_r44crypt5(x));
//@src
S('44·crypt5.s_row','44·crypt5','bits','a row of a printed grid',()=>{ const n=pk([5,8,10,25,40,50,100]), w=pk(WHO); return {v:Q(n),story:w+' studies a cut-down printed key for a hidden-code lock at '+AT()+': each row of its grid holds '+n+' bits.'}; });
