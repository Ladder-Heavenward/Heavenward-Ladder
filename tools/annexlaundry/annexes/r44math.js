/* 44·math Can Checking Every Clock Prove a Whole Answer? (number theory, rung 44). Techniques: every-clock, grid-or-divide,
   nearby-root, power-test, cube-swap.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with.
   Numbers only from the page: ax² takes (p + 1)/2 values on the clock of an odd prime p; for 2x² + 7y² = z² the checks are the line
   and the clocks of 2 and 7; the size x₀² − a x₁² − b x₂² + ab x₃²; |7 − 2|₅ = 5⁻¹; a unit is a dth power when a^((p − 1)/d) ≡ 1,
   one unit in d when d divides p − 1, every unit when d shares nothing with p − 1; N(u + vρ) = u² − uv + v², N(3 + ρ) = 7.
   No link: the lifting of c² ≡ 7 · 2⁻¹ to the clock of 125 works on hours, one fixed case. */
//@nl
const W_r44math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PRIME_r44math=n=>{ if(!(n>=2)) return false; for(let d=2;d*d<=n;d++) if(n%d===0) return false; return true; };
const PF_r44math=n=>{ const o=[]; let m=n; for(let d=2;d*d<=m;d++) while(m%d===0){ o.push(d); m/=d; } if(m>1) o.push(m); return o; };
const NG_r44math=v=>v<0?'−'+(-v):String(v);
const GCD_r44math=(a,b)=>b?GCD_r44math(b,a%b):a;
/* every-clock: the places to check for ax² + by² = z² are the line, the clock of 2 and the clocks of the primes dividing ab */
nl('44·math.checks',{cite:'the every-clock technique',mk:()=>({b:pick([1,3,5,6,7,10,11,15])}),
  say:(p,x,nm)=>'an equation ax² + '+(p.b===1?'':p.b)+'y² = z² has a = '+nm+'; give how many places must be checked to decide whether it has a fraction answer other than 0, counting the line as one place',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<1||a>200) return null; return Q(new Set([2,...PF_r44math(2*a*p.b)]).size+1); },
  w:(x,p)=>{ const a=wh(x), s=new Set([2,...PF_r44math(2*a*p.b)]).size; return W_r44math(Q(s+1),[['the line is forgotten',s],['the clock of 2 is left out',new Set(PF_r44math(a*p.b)).size+1],['the primes are counted with repeats',PF_r44math(2*a*p.b).length+1]]); },
  ln:(x,p,r)=>'primes of 2 · '+qs(x)+' · '+p.b+': '+[...new Set([2,...PF_r44math(2*wh(x)*p.b)])].join(', ')+', and the line: '+r});
/* every-clock: on the clock of an odd prime p, ax² takes (p + 1)/2 values, 0 and a times the squares */
nl('44·math.halves',{cite:'the every-clock technique',mk:()=>({}),
  say:(p,x,nm)=>'on the clock of the odd prime '+nm+', a whole a not a multiple of it times the squares x² is listed for every x; give how many different values the list holds, 0 included',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&PRIME_r44math(n)?Q((n+1)/2):null; },
  w:x=>{ const n=wh(x); return W_r44math(Q((n+1)/2),[['0 is left out of the list',(n-1)/2],['every hour is taken as a value',n],['the two lists of the proof are counted together',n+1]]); },
  ln:(x,p,r)=>'0 and ('+qs(x)+' − 1)/2 squares: ('+qs(x)+' + 1)/2 = '+r});
/* grid-or-divide: the size of x₀ + x₁i + x₂j + x₃k in the algebra (a, b) is x₀² − a x₁² − b x₂² + ab x₃² */
nl('44·math.size',{cite:'the grid-or-divide technique',mk:()=>{ const ab=pick([[-1,-1],[-1,-2],[-2,-3],[-1,-3],[-2,-1]]); return {a:ab[0],b:ab[1],x1:rint(0,3),x2:rint(1,3),x3:rint(1,2)}; },
  say:(p,x,nm)=>'in the four-part algebra with i² = '+NG_r44math(p.a)+' and j² = '+NG_r44math(p.b)+', a member has x₀ = '+nm+', x₁ = '+p.x1+', x₂ = '+p.x2+' and x₃ = '+p.x3+'; give its size, the member times its flip',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1) return null; const r=n*n-p.a*p.x1*p.x1-p.b*p.x2*p.x2+p.a*p.b*p.x3*p.x3; return r>0&&r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), t=n*n-p.a*p.x1*p.x1-p.b*p.x2*p.x2, r=t+p.a*p.b*p.x3*p.x3; return W_r44math(Q(r),[['k² is taken as ab, not −ab',t-p.a*p.b*p.x3*p.x3],['the flip’s signs are left off, so a and b enter as they are',n*n+p.a*p.x1*p.x1+p.b*p.x2*p.x2+p.a*p.b*p.x3*p.x3],['the k term is left out',t],['a and b are ignored, as if the algebra were Hamilton’s',n*n+p.x1*p.x1+p.x2*p.x2+p.x3*p.x3]]); },
  ln:(x,p,r)=>qs(x)+'² − ('+NG_r44math(p.a)+') · '+p.x1+'² − ('+NG_r44math(p.b)+') · '+p.x2+'² + '+(p.a*p.b)+' · '+p.x3+'² = '+r});
/* nearby-root: the p-size of a whole number, p⁻ᵛ with pᵛ the largest power of p dividing it */
nl('44·math.psize',{cite:'the nearby-root technique',mk:()=>({p:pick([2,2,3,3,5,7,11])}),
  say:(p,x,nm)=>'a whole number is '+nm+'; give its '+p.p+'-size, '+p.p+' to the power −v where '+p.p+'ᵛ is the largest power of '+p.p+' dividing it',
  f:(x,p)=>{ let n=wh(x); if(n===null||n<1) return null; let d=1; while(n%p.p===0){ n/=p.p; d*=p.p; } return d<=12?Q(1,d):null; },
  w:(x,p)=>{ let n=wh(x), d=1, v=0; while(n%p.p===0){ n/=p.p; d*=p.p; v++; } return W_r44math(Q(1,d),[['the power is given, not its reciprocal',d],['the exponent is given, not the size',v],['the part left after taking out the powers is given',n]]); },
  ln:(x,p,r)=>{ let n=wh(x), v=0; while(n%p.p===0){ n/=p.p; v++; } return v?qs(x)+' = '+p.p+'^'+v+' · '+n+': '+p.p+'^−'+v+' = '+r:p.p+' does not divide '+qs(x)+': '+p.p+'^0 = '+r; }});
/* power-test: of the p − 1 units on the clock of a prime p, one in d is a dth power when d divides p − 1, all when they share nothing */
nl('44·math.powers',{cite:'the power-test technique',mk:()=>({d:pick([2,3,3,4,5])}),
  say:(p,x,nm)=>'on the clock of the prime '+nm+', give how many of the units other than 0 are '+(p.d===2?'squares':p.d===3?'cubes':p.d+'th powers'),
  f:(x,p)=>{ const n=wh(x); if(n===null||n<3||!PRIME_r44math(n)) return null; const g=GCD_r44math(p.d,n-1); return g===p.d?Q((n-1)/p.d):g===1?Q(n-1):null; },
  w:(x,p)=>{ const n=wh(x), g=GCD_r44math(p.d,n-1), r=g===p.d?(n-1)/p.d:n-1; return W_r44math(Q(r),[['one unit in '+p.d+' is taken, whether or not '+p.d+' divides p − 1',(n-1)/p.d],['every unit is taken to be a power',n-1],['the units that are not powers are counted',n-1-r],['0 is counted among them',r+1]]); },
  ln:(x,p,r)=>{ const n=wh(x); return GCD_r44math(p.d,n-1)===p.d?p.d+' divides '+(n-1)+': '+(n-1)+' ÷ '+p.d+' = '+r:p.d+' shares nothing with '+(n-1)+': all '+r; }});
/* cube-swap: the size of u + vρ in ℤ[ρ], u² − uv + v² */
nl('44·math.norm',{cite:'the cube-swap technique',mk:()=>({v:pick([1,1,2,3,4])}),
  say:(p,x,nm)=>'in the ring ℤ[ρ] with ρ² + ρ + 1 = 0, take u + vρ with u = '+nm+' and v = '+p.v+'; give its size',
  f:(x,p)=>{ const u=wh(x); return u!==null&&u>=1&&u<=30?Q(u*u-u*p.v+p.v*p.v):null; },
  w:(x,p)=>{ const u=wh(x); return W_r44math(Q(u*u-u*p.v+p.v*p.v),[['the middle sign is taken as plus',u*u+u*p.v+p.v*p.v],['the middle term is left out',u*u+p.v*p.v],['the size is taken as (u − v)²',(u-p.v)*(u-p.v)]]); },
  ln:(x,p,r)=>qs(x)+'² − '+qs(x)+' · '+p.v+' + '+p.v+'² = '+r});
sd('44·math.counts','44·math','primes and whole numbers',()=>pick([pick([3,5,7,11,13,17,19,23,31,37,43]),pick([1,2,3,4,6,8,12,24,25,27,50])]));
