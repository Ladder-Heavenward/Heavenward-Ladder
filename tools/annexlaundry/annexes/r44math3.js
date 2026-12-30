/* 44·math3 How Many Points Does a Curve Have? (number theory, rung 44). Techniques: square-and-cube, come-back test,
   fifteen-groups, point-store, count-divides.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with.
   Numbers only from the page: the size a² + 2b² in ℤ[√−2]; D = 4a³ + 27b², 27 for y² = x³ + 1 and 108 for y² = x³ − 2; candidates y = 0
   and y² dividing D (y² = 1 and 9 for D = 27); the come-back count divides gcd(N₅, N₇) = gcd(6, 12) = 6; a = p + 1 − N₁ and
   N₂ = p² + 1 − a² + 2p (36 for p = 5); three dials on the clock of 3 open in 9 settings, on the clock of 5 in 25. */
//@nl
const W_r44math3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PRIME_r44math3=n=>{ if(!(n>=2)) return false; for(let d=2;d*d<=n;d++) if(n%d===0) return false; return true; };
const GCD_r44math3=(a,b)=>b?GCD_r44math3(b,a%b):a;
/* square-and-cube: the size of a + b√−2 in ℤ[√−2], a² + 2b² */
nl('44·math3.size',{cite:'the square-and-cube technique',mk:()=>({b:pick([1,1,2,3,4])}),
  say:(p,x,nm)=>'in the whole numbers with a root of −2 put in, take a + b√−2 with a = '+nm+' and b = '+p.b+'; give its size',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&a<=30?Q(a*a+2*p.b*p.b):null; },
  w:(x,p)=>{ const a=wh(x); return W_r44math3(Q(a*a+2*p.b*p.b),[['the root’s square is taken as +2, so 2b² is taken off',a*a-2*p.b*p.b],['the 2 is left off',a*a+p.b*p.b],['the 2 is put inside the square',a*a+4*p.b*p.b]]); },
  ln:(x,p,r)=>qs(x)+'² + 2 · '+p.b+'² = '+r});
/* come-back test: D = 4a³ + 27b² for y² = x³ + ax + b */
nl('44·math3.disc',{cite:'the come-back test technique',mk:()=>({a:pick([0,0,1,2,3])}),
  say:(p,x,nm)=>'a cubic y² = x³ '+(p.a?'+ '+(p.a===1?'':p.a)+'x ':'')+'+ b has b = '+nm+'; give the number D whose square divisors the come-back test reads',
  f:(x,p)=>{ const b=wh(x); return b!==null&&b>=1&&b<=5?Q(4*p.a*p.a*p.a+27*b*b):null; },
  w:(x,p)=>{ const b=wh(x); return W_r44math3(Q(4*p.a*p.a*p.a+27*b*b),[['b is not squared',4*p.a*p.a*p.a+27*b],['a is squared, not cubed',4*p.a*p.a+27*b*b],['the 4 and the 27 are swapped',27*p.a*p.a*p.a+4*b*b]]); },
  ln:(x,p,r)=>'4 · '+p.a+'³ + 27 · '+qs(x)+'² = '+r});
/* come-back test: the y above 0 that can belong to a point that comes back are those with y² dividing D */
nl('44·math3.cands',{cite:'the come-back test technique',mk:()=>({}),
  say:(p,x,nm)=>'a cubic of the come-back test has D = '+nm+'; give how many values of y above 0 the test leaves to try, those whose square divides D',
  f:x=>{ const D=wh(x); if(D===null||D<2||D>999) return null; let k=0; for(let y=1;y*y<=D;y++) if(D%(y*y)===0) k++; return Q(k); },
  w:x=>{ const D=wh(x); let k=0, d=0; for(let y=1;y*y<=D;y++) if(D%(y*y)===0) k++; for(let y=1;y<=D;y++) if(D%y===0) d++; return W_r44math3(Q(k),[['every divisor of D is taken as a y',d],['y = 0 is counted among them',k+1],['every square up to D is counted',Math.floor(Math.sqrt(D))]]); },
  ln:(x,p,r)=>{ const D=wh(x), y=[]; for(let i=1;i*i<=D;i++) if(D%(i*i)===0) y.push(i); return 'y² divides '+qs(x)+' for y = '+y.join(', ')+': '+r; }});
/* fifteen-groups: the come-back count divides the count on every good prime clock, so it divides their gcd */
nl('44·math3.bound',{cite:'the fifteen-groups technique',mk:()=>({m:pick([6,8,12,16,18,20,24])}),
  say:(p,x,nm)=>'a cubic has '+nm+' points on the clock of one good prime and '+p.m+' on another; give the number the count of points that come back must divide',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=99?Q(GCD_r44math3(n,p.m)):null; },
  w:(x,p)=>{ const n=wh(x), g=GCD_r44math3(n,p.m); return W_r44math3(Q(g),[['the smaller count is taken',Math.min(n,p.m)],['the least common multiple is taken',n*p.m/g],['the difference of the counts is taken',Math.abs(n-p.m)]]); },
  ln:(x,p,r)=>'gcd('+qs(x)+', '+p.m+') = '+r});
/* point-store: one count fixes the next, a = p + 1 − N₁ and N₂ = p² + 1 − a² + 2p */
nl('44·math3.next',{cite:'the point-store technique',mk:()=>({p:pick([3,5,5,7,11])}),
  say:(p,x,nm)=>'a cubic with no repeated zero has '+nm+' points on the clock of '+p.p+', far point included; give its count over the field of '+(p.p*p.p)+' members',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1) return null; const a=p.p+1-n; return a*a<=4*p.p?Q(p.p*p.p+1-a*a+2*p.p):null; },
  w:(x,p)=>{ const n=wh(x), a=p.p+1-n; return W_r44math3(Q(p.p*p.p+1-a*a+2*p.p),[['the 2p is left out, as if α² + β² were a²',p.p*p.p+1-a*a],['the first count is squared',n*n],['the count is taken as for the plain line',p.p*p.p+1]]); },
  ln:(x,p,r)=>{ const a=p.p+1-wh(x); return 'a = '+(p.p+1)+' − '+qs(x)+' = '+a+': '+(p.p*p.p)+' + 1 − '+(a*a)+' + '+(2*p.p)+' = '+r; }});
/* count-divides: three dials on the clock of p open when x² + y² + z² is 0 there, in p² settings, a multiple of p */
nl('44·math3.lock',{cite:'the count-divides technique',mk:()=>({}),
  say:(p,x,nm)=>'a lock has three dials, each set to an hour of the clock of the odd prime '+nm+', and opens when the sum of the squares of the settings is 0 on that clock; give how many settings open it',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=31&&PRIME_r44math3(n)?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r44math3(Q(n*n),[['every setting is counted',n*n*n],['the setting with all dials at 0 is left out',n*n-1],['one setting per dial position is counted',n]]); },
  ln:(x,p,r)=>'a multiple of '+qs(x)+': '+qs(x)+'² = '+r});
sd('44·math3.counts','44·math3','point counts, primes and constants',()=>pick([pick([3,5,7,11,13]),pick([27,108,4,31,59,135]),pick([2,3,4,5,6,8,9,12])]));
