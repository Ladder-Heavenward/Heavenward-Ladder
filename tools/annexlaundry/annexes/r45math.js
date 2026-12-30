/* 45·math How Are Polynomial Systems Sorted and Solved? (algebra, rung 45). Techniques: stacking, near-a-prime, few-makers,
   prime-led, survivor, tie-chain.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with.
   Numbers only from the page: near 2 only the power of 2 is left, (12) = (4); (12) = (4) ∩ (3), one prime-led piece for each prime;
   C(d + 2, 2) terms of degree d in three letters; h(d) = ed + 1 − (e − 1)(e − 2)/2 for a curve of degree e (2d + 1 for the conic);
   two curves of degrees m and n with no shared piece leave mn survivors, mn points; C(n, k) makers at step k of the point's tie chain.
   No link: stacking splits systems into cases, it counts nothing fixed; few-makers gives the dimension of M/mM, which the page
   finds only for the two cases at hand. */
//@nl
const W_r45math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const C_r45math=(n,k)=>{ if(k<0||k>n) return 0; let r=1; for(let i=1;i<=k;i++) r=r*(n-k+i)/i; return Math.round(r); };
const PF_r45math=n=>{ const o=[]; let m=n; for(let d=2;d*d<=m;d++) while(m%d===0){ o.push(d); m/=d; } if(m>1) o.push(m); return o; };
/* near-a-prime: seen near the prime p, the ideal (n) is (pᵛ), every other factor undoable */
nl('45·math.near',{cite:'the near-a-prime technique',mk:()=>({p:pick([2,2,3,5])}),
  say:(p,x,nm)=>'the fractions whose bottoms are not multiples of '+p.p+' form a ring that sees only near '+p.p+'; give the least positive maker of the ideal made there by '+nm,
  f:(x,p)=>{ let n=wh(x); if(n===null||n<2||n>999) return null; let d=1; while(n%p.p===0){ n/=p.p; d*=p.p; } return Q(d); },
  w:(x,p)=>{ let n=wh(x), d=1, v=0; while(n%p.p===0){ n/=p.p; d*=p.p; v++; } return W_r45math(Q(d),[['the part with no '+p.p+' is kept instead',n],['the exponent is given, not the power',v],['nothing is taken to become undoable',wh(x)]]); },
  ln:(x,p,r)=>{ let n=wh(x), v=0; while(n%p.p===0){ n/=p.p; v++; } return qs(x)+' = '+p.p+'^'+v+' · '+n+', and '+n+' is undoable: '+r; }});
/* prime-led: (n) is the meet of one prime-led ideal for each prime dividing n */
nl('45·math.pieces',{cite:'the prime-led technique',mk:()=>({}),
  say:(p,x,nm)=>'the ideal ('+nm+') of the whole numbers is written as a meet of prime-led ideals with different roots and none to spare; give how many there are',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=999?Q(new Set(PF_r45math(n)).size):null; },
  w:x=>{ const n=wh(x), f=PF_r45math(n), s=new Set(f).size; let d=0; for(let i=1;i<=n;i++) if(n%i===0) d++; return W_r45math(Q(s),[['the prime factors are counted with repeats',f.length],['the divisors are counted',d],['1 is counted as a piece too',s+1]]); },
  ln:(x,p,r)=>'('+qs(x)+') = '+[...new Set(PF_r45math(wh(x)))].map(q=>{ let k=q; while(wh(x)%(k*q)===0) k*=q; return '('+k+')'; }).join(' ∩ ')+': '+r});
/* survivor: terms of degree d in three letters, C(d + 2, 2) */
nl('45·math.terms',{cite:'the survivor technique',mk:()=>({}),
  say:(p,x,nm)=>'give how many terms of degree '+nm+' there are in three letters x, y, z',
  f:x=>{ const d=wh(x); return d!==null&&d>=1&&d<=40?Q(C_r45math(d+2,2)):null; },
  w:x=>{ const d=wh(x); return W_r45math(Q(C_r45math(d+2,2)),[['the terms in two letters are counted',d+1],['three choices are taken for each degree',3*d],['the letters are raised to the degree',d<=6?Math.pow(3,d):null]]); },
  ln:(x,p,r)=>'C('+qs(x)+' + 2, 2) = '+r});
/* survivor: a plane curve of degree e leaves ed + 1 − (e − 1)(e − 2)/2 terms of degree d, d ≥ e − 1 */
nl('45·math.curve',{cite:'the survivor technique',mk:()=>({e:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a plane curve of degree '+p.e+' in three letters is cut out by one equation; give its survivor count h(d) at degree '+nm,
  f:(x,p)=>{ const d=wh(x); return d!==null&&d>=p.e-1&&d>=1&&d<=99?Q(p.e*d+1-(p.e-1)*(p.e-2)/2):null; },
  w:(x,p)=>{ const d=wh(x); return W_r45math(Q(p.e*d+1-(p.e-1)*(p.e-2)/2),[['the terms the top divides are not taken away',C_r45math(d+2,2)],['the handle term is left out',p.e*d+1],['only the terms the top divides are counted',C_r45math(d-p.e+2,2)]]); },
  ln:(x,p,r)=>p.e+' · '+qs(x)+' + 1 − '+((p.e-1)*(p.e-2)/2)+' = '+r});
/* survivor: two curves of degrees m and n with no shared piece leave mn survivors at large degree, mn points */
nl('45·math.meet',{cite:'the survivor technique',mk:()=>({n:pick([2,3,4,5])}),
  say:(p,x,nm)=>'two plane curves of degrees '+nm+' and '+p.n+' share no piece; give the survivor count of their ideal at large degree, the points they share',
  f:(x,p)=>{ const m=wh(x); return m!==null&&m>=1&&m<=99?Q(m*p.n):null; },
  w:(x,p)=>{ const m=wh(x); return W_r45math(Q(m*p.n),[['the degrees are added',m+p.n],['the larger degree is taken',Math.max(m,p.n)],['one is taken off the product',m*p.n-1]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.n+' = '+r});
/* tie-chain: the point's ideal in n letters has C(n, k) makers at step k of its tie chain */
nl('45·math.ties',{cite:'the tie-chain technique',mk:()=>({k:pick([1,2,2,3])}),
  say:(p,x,nm)=>'in the polynomials in '+nm+' letters, the ideal of the point is made by all the letters, and its tie chain follows the swap pattern; give how many makers it has at step '+p.k,
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=p.k+1&&n<=12?Q(C_r45math(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r45math(Q(C_r45math(n,p.k)),[['the makers of the step before are given',C_r45math(n,p.k-1)],['the letters are multiplied by the step',n*p.k],['every step’s makers are added',Math.pow(2,n)]]); },
  ln:(x,p,r)=>'C('+qs(x)+', '+p.k+') = '+r});
sd('45·math.counts','45·math','degrees, letters and whole numbers',()=>pick([pick([2,3,4,5,6,8,10]),pick([12,18,24,36,40,45,60,72])]));
