/* 43·math5 How Do You Count the Primes Inside a Number? (mathematics, rung 43). Techniques: carry-count, digit-product, lift,
   new-prime, between, reciprocal-sum, bottom, divisor-product, divisor-storing, number-slope.
   Nothing with a unit, so number links only, on the page's counts: carries in base p (12 choose 5 = 792 = 2³ · 3² · 11); a choosing
   count on the clock of a prime column by column (23 choose 7 ≡ 2 on the clock of 5); the power of 3 in 10ⁿ − 1, 2 plus the power of 3
   in n, and its kin; the first new prime of 2ⁿ − 1 (3, 7, 5, 31, −, 127, 17, 73, 11, 23, 13); the chain 2, 3, 5, 7, 13, 23, 43, … each
   the largest prime below twice the last; the top of 1 + ½ + ⋯ + 1/(p − 1) over p² (25, 49, 7381 = 11² · 61); the bottom of Bₖ, the
   product of the primes p with p − 1 dividing k (B₁₀: 66); divisor counts, divisor sums and φ; the number slope n′ = n Σ eᵢ/pᵢ.
   Divisor-storing is linked through its coefficients, the divisor counts and sums (q + 3q² + 4q³ + 7q⁴ + ⋯). */
//@nl
const W_r43math5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||q.p<0||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PR_r43math5=n=>{ if(n<2) return false; for(let d=2;d*d<=n;d++) if(n%d===0) return false; return true; };
const FC_r43math5=n=>{ const f=[]; for(let d=2;d*d<=n;d++){ let e=0; while(n%d===0){ n/=d; e++; } if(e) f.push([d,e]); } if(n>1) f.push([n,1]); return f; };
const VP_r43math5=(n,p)=>{ let e=0; while(n>0&&n%p===0){ n/=p; e++; } return e; };
const CAR_r43math5=(m,n,p)=>{ let c=0, k=0; while(m>0||n>0||k>0){ const s=m%p+n%p+k; k=s>=p?1:0; c+=k; m=Math.floor(m/p); n=Math.floor(n/p); if(!m&&!n) break; } return c; };
const CH_r43math5=(n,k)=>{ if(k<0||k>n) return 0; let r=1; for(let i=0;i<k;i++) r=r*(n-i)/(i+1); return Math.round(r); };
const LU_r43math5=(m,n,p)=>{ let r=1; while(m>0||n>0){ r=r*CH_r43math5(m%p,n%p)%p; m=Math.floor(m/p); n=Math.floor(n/p); } return r; };
const DG_r43math5=(n,p)=>{ const d=[]; do{ d.unshift(n%p); n=Math.floor(n/p); }while(n>0); return d.join(''); };
const NP_r43math5={2:3,3:7,4:5,5:31,7:127,8:17,9:73,10:11,11:23,12:13};
const LP_r43math5=n=>{ for(let k=2*n-1;k>n;k--) if(PR_r43math5(k)) return k; return null; };
const HT_r43math5={5:[25,1],7:[49,1],11:[7381,61],13:[86021,509]};
const BB_r43math5=k=>{ let r=1; for(let d=1;d<=k;d++) if(k%d===0&&PR_r43math5(d+1)) r*=d+1; return r; };
const ND_r43math5=n=>FC_r43math5(n).reduce((s,[p,e])=>s*(e+1),1), SG_r43math5=n=>FC_r43math5(n).reduce((s,[p,e])=>s*(Math.pow(p,e+1)-1)/(p-1),1), PH_r43math5=n=>FC_r43math5(n).reduce((s,[p,e])=>s*Math.pow(p,e-1)*(p-1),1);
/* carry-count: the power of p in the choosing count of m + n things taken m at a time is the carries adding m and n in base p */
nl('43·math5.carry',{cite:'the carry-count technique',mk:()=>({p:pick([2,3,5]),m:pick([3,5,7,9,11,13])}),
  say:(p,x,nm)=>'the power of '+p.p+' in the choosing count of '+p.m+' + j things taken '+p.m+' at a time is the number of carries when '+p.m+' and j are added in base '+p.p+'; for j = '+nm+', give that power',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=999?CAR_r43math5(p.m,n,p.p):null; },
  w:(x,p)=>{ const n=wh(x), r=CAR_r43math5(p.m,n,p.p), ds=s=>s.split('').reduce((a,b)=>a+(+b),0);
    return W_r43math5(Q(r),[['the digit sum of the total in base '+p.p+' is taken',ds(DG_r43math5(p.m+n,p.p))],['the carries are counted in base 10',CAR_r43math5(p.m,n,10)],['the power of '+p.p+' in j alone is taken',VP_r43math5(n,p.p)],['one carry too many is counted, the last column’s too',r+1]]); },
  ln:(x,p,r)=>p.m+' = '+DG_r43math5(p.m,p.p)+' and '+qs(x)+' = '+DG_r43math5(wh(x),p.p)+' in base '+p.p+': '+r+' carr'+(r==='1'?'y':'ies')});
/* digit-product: m choose n on the clock of p, column by column of the base-p digits */
nl('43·math5.lucas',{cite:'the digit-product technique',mk:()=>({p:pick([3,5,7]),n:pick([1,2,3,4,6,7])}),
  say:(p,x,nm)=>'on the clock of '+p.p+', a choosing count is the product, column by column, of the choosing counts of the base-'+p.p+' digits; give the hour of '+nm+' things taken '+p.n+' at a time on the clock of '+p.p,
  f:(x,p)=>{ const m=wh(x); return m!==null&&m>=p.n&&m<=999?LU_r43math5(m,p.n,p.p):null; },
  w:(x,p)=>{ const m=wh(x), r=LU_r43math5(m,p.n,p.p);
    return W_r43math5(Q(r),[['only the last column is used',CH_r43math5(m%p.p,p.n%p.p)%p.p],['the digits themselves are multiplied, not their choosing counts',(()=>{ let a=m,b=p.n,s=1; while(a>0||b>0){ s=s*(b%p.p?(a%p.p)*(b%p.p):1)%p.p; a=Math.floor(a/p.p); b=Math.floor(b/p.p); } return s; })()],['the column products are added, not multiplied',(()=>{ let a=m,b=p.n,s=0; while(a>0||b>0){ s+=CH_r43math5(a%p.p,b%p.p); a=Math.floor(a/p.p); b=Math.floor(b/p.p); } return s%p.p; })()],['a column whose lower digit is larger is read as 1, not 0',(()=>{ let a=m,b=p.n,s=1; while(a>0||b>0){ const c=CH_r43math5(a%p.p,b%p.p); s=s*(c||1)%p.p; a=Math.floor(a/p.p); b=Math.floor(b/p.p); } return s; })()],['the answer is read as 0, as if '+p.p+' always divided it',0],['the answer is read as 1',1]]); },
  ln:(x,p,r)=>qs(x)+' = '+DG_r43math5(wh(x),p.p)+' and '+p.n+' = '+DG_r43math5(p.n,p.p)+' in base '+p.p+'; column by column: '+r});
/* lift: the power of p in aⁿ − bⁿ is its power in a − b plus its power in n */
nl('43·math5.lift',{cite:'the lift technique',mk:()=>pick([{a:10,b:1,p:3,v:2},{a:4,b:1,p:3,v:1},{a:7,b:2,p:5,v:1},{a:8,b:1,p:7,v:1},{a:11,b:2,p:3,v:2},{a:26,b:1,p:5,v:2}]),
  say:(p,x,nm)=>p.p+' divides '+p.a+' − '+p.b+' = '+(p.a-p.b)+' but neither '+p.a+' nor '+p.b+'; give the power of '+p.p+' in '+p.a+' to the power '+nm+', less '+p.b+' to the power '+nm,
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=9999?p.v+VP_r43math5(n,p.p):null; },
  w:(x,p)=>{ const n=wh(x), r=p.v+VP_r43math5(n,p.p);
    return W_r43math5(Q(r),[['a new '+p.p+' is taken to come with every step of the power',p.v*n],['the power of '+p.p+' in the base difference alone is taken',p.v],['the power of '+p.p+' in n alone is taken',VP_r43math5(n,p.p)],['the powers are multiplied, not added',p.v*VP_r43math5(n,p.p)]]); },
  ln:(x,p,r)=>p.v+' + (power of '+p.p+' in '+qs(x)+') = '+p.v+' + '+VP_r43math5(wh(x),p.p)+' = '+r});
/* new-prime: the smallest prime of 2ⁿ − 1 that divides no earlier 2ᵏ − 1 */
nl('43·math5.newp',{cite:'the new-prime technique',mk:()=>({}),
  say:(p,x,nm)=>'a new prime of 2ⁿ − 1 divides no 2ᵏ − 1 with k below n, and it is one more than a multiple of n; give the smallest new prime of 2 to the power '+nm+', less 1',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&NP_r43math5[n]?NP_r43math5[n]:null; },
  w:x=>{ const n=wh(x), r=NP_r43math5[n];
    return W_r43math5(Q(r),[['2ⁿ − 1 is taken as prime itself',Math.pow(2,n)-1],['n + 1 is taken, the least number one more than a multiple of n',n+1],['2n + 1 is taken without checking it divides',2*n+1],['the smallest prime of 2ⁿ − 1 is taken, new or not',FC_r43math5(Math.pow(2,n)-1)[0][0]],['the new prime one step earlier is given',NP_r43math5[n-1]],['2ⁿ + 1 is taken',Math.pow(2,n)+1]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' − 1 = '+(Math.pow(2,wh(x))-1)+'; its first prime not in any earlier one: '+r});
/* between: the next prime of the chain, the largest prime below twice the last */
nl('43·math5.chain',{cite:'the between technique',mk:()=>({}),
  say:(p,x,nm)=>'a prime lies between every whole number and its double, so a chain of primes can go on each below twice the last; give the largest prime below twice '+nm,
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=500?LP_r43math5(n):null; },
  w:x=>{ const n=wh(x), r=LP_r43math5(n); let up=n+1; while(!PR_r43math5(up)) up++;
    return W_r43math5(Q(r),[['twice the number less 1 is taken without testing it',2*n-1],['the least prime above the number is taken',up],['twice the number plus 1 is taken',2*n+1],['the double itself is taken',2*n]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' = '+2*wh(x)+'; the largest prime below it is '+r});
/* reciprocal-sum: the top of 1 + ½ + ⋯ + 1/(p − 1), in lowest terms, over p² */
nl('43·math5.harm',{cite:'the reciprocal-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'for a prime p of 5 or more, the top of 1 + ½ + ⋯ + 1/(p − 1) in lowest terms is a multiple of p²; for p = '+nm+', give that top divided by p²',
  f:x=>{ const n=wh(x); return n!==null&&HT_r43math5[n]?HT_r43math5[n][1]:null; },
  w:x=>{ const n=wh(x), [t,r]=HT_r43math5[n];
    return W_r43math5(Q(r),[['the top is divided by p only',t/n],['the top itself is given',t],['the top is divided by p³',t%(n*n*n)===0?t/(n*n*n):null],['p is given, as if the top were p³',n],['the sum is read as p − 1 terms, so p − 1 is given',n-1],['one is taken off the quotient, for the term 1 at the start',r-1]]); },
  ln:(x,p,r)=>'top '+HT_r43math5[wh(x)][0]+' = '+qs(x)+'² · '+r});
/* bottom: the bottom of Bₖ is the product of the primes p with p − 1 dividing k */
nl('43·math5.bottom',{cite:'the bottom technique',mk:()=>({}),
  say:(p,x,nm)=>'for even k, the bottom of the lowered number Bₖ is the product of the primes p for which p − 1 divides k, each once; give the bottom of B_k for k = '+nm,
  f:x=>{ const k=wh(x); if(k===null||k<2||k%2||k>200) return null; const r=BB_r43math5(k); return r<=999?r:null; },
  w:x=>{ const k=wh(x), r=BB_r43math5(k); let a=1; FC_r43math5(k).forEach(([p])=>{ a*=p; }); let b=1; for(let d=2;d<=k;d++) if(k%d===0&&PR_r43math5(d-1)) b*=d-1; let c=1; for(let d=1;d<=k;d++) if(k%d===0) c*=d+1;
    return W_r43math5(Q(r),[['the primes dividing k are taken instead',a],['the prime k + 1 is left out',PR_r43math5(k+1)?r/(k+1):null],['p is taken where p + 1 divides k',b],['every d + 1 with d dividing k is taken, prime or not',c],['2 is left out',r/2],['each prime is counted twice',r*2]]); },
  ln:(x,p,r)=>{ const k=wh(x), ps=[]; for(let d=1;d<=k;d++) if(k%d===0&&PR_r43math5(d+1)) ps.push(d+1); return 'primes p with p − 1 dividing '+k+': '+ps.join(', ')+'; product = '+r; }});
/* divisor-product: the number of divisors, (1 ⋆ 1)(n) */
nl('43·math5.ndiv',{cite:'the divisor-product technique',mk:()=>({}),
  say:(p,x,nm)=>'the divisor product of the list of 1s with itself counts the divisors of a number, one rectangle of equal rows for each; give it for '+nm,
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=999?ND_r43math5(n):null; },
  w:x=>{ const n=wh(x), f=FC_r43math5(n), r=ND_r43math5(n);
    return W_r43math5(Q(r),[['only the divisors from 1 up to the root are counted, as if a rectangle and its turn were one',Math.ceil(r/2)],['the exponents are added, not each raised by 1 and multiplied',f.reduce((s,[p,e])=>s+e,0)],['1 and the number itself are left out',r-2],['the exponents are multiplied without adding 1',f.reduce((s,[p,e])=>s*e,1)]]); },
  ln:(x,p,r)=>qs(x)+' = '+FC_r43math5(wh(x)).map(([p,e])=>e>1?p+'^'+e:p).join(' · ')+': '+FC_r43math5(wh(x)).map(([p,e])=>'('+e+' + 1)').join(' · ')+' = '+r});
/* divisor-storing: the coefficient of qⁿ in the sum of k qᵏ/(1 − qᵏ) is the sum of the divisors of n */
nl('43·math5.sigma',{cite:'the divisor-storing technique',mk:()=>({}),
  say:(p,x,nm)=>'the sum of k qᵏ/(1 − qᵏ) over k ≥ 1 stores, at each power of q, the sum of the divisors of that power; give the coefficient of q to the power '+nm,
  f:x=>{ const n=wh(x); if(n===null||n<2||n>600) return null; const r=SG_r43math5(n); return r<=999?r:null; },
  w:x=>{ const n=wh(x), r=SG_r43math5(n);
    return W_r43math5(Q(r),[['the divisors are counted, not added',ND_r43math5(n)],['the number itself is left out of its divisors',r-n],['1 is left out of the divisors',r-1],['only the power itself is taken',n]]); },
  ln:(x,p,r)=>'sum of the divisors of '+qs(x)+' = '+r});
/* divisor-product: φ = id ⋆ μ, the units on the clock of n */
nl('43·math5.phi',{cite:'the divisor-product technique',mk:()=>({}),
  say:(p,x,nm)=>'the divisor product of the list n with the divisor sign gives φ, the count of hours from 1 to n sharing nothing with n; give φ of '+nm,
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=999?PH_r43math5(n):null; },
  w:x=>{ const n=wh(x), r=PH_r43math5(n);
    return W_r43math5(Q(r),[['every hour but 0 is counted, as for a prime',n-1],['the divisors are taken away from n, not the multiples',n-ND_r43math5(n)],['the divisor product of n with the list of 1s is taken, which gives n back',n],['each prime p is taken as costing one hour, not n/p',n-FC_r43math5(n).length]]); },
  ln:(x,p,r)=>qs(x)+' · '+FC_r43math5(wh(x)).map(([p])=>'(1 − 1/'+p+')').join(' · ')+' = '+r});
/* number-slope: n′ = n Σ eᵢ/pᵢ */
nl('43·math5.slope',{cite:'the number-slope technique',mk:()=>({}),
  say:(p,x,nm)=>'every prime has slope 1 and the product rule (ab)′ = a′b + ab′ holds, so a number’s slope is the number times the sum of e/p over its prime list; give the slope of '+nm,
  f:x=>{ const n=wh(x); if(n===null||n<2||n>999) return null; const r=FC_r43math5(n).reduce((s,[p,e])=>qa(s,Q(e*n,p)),Q(0)); return r; },
  w:x=>{ const n=wh(x), f=FC_r43math5(n), r=f.reduce((s,[p,e])=>qa(s,Q(e*n,p)),Q(0));
    return W_r43math5(r,[['each prime is counted once, the exponents dropped',f.reduce((s,[p])=>qa(s,Q(n,p)),Q(0))],['the slope is taken to add over sums, as the primes are added',Q(f.reduce((s,[p,e])=>s+p*e,0))],['the share n′/n is given, not the slope',f.reduce((s,[p,e])=>qa(s,Q(e,p)),Q(0))],['the exponents are added',Q(f.reduce((s,[p,e])=>s+e,0))]]); },
  ln:(x,p,r)=>qs(x)+' · ('+FC_r43math5(wh(x)).map(([p,e])=>e+'/'+p).join(' + ')+') = '+r});
sd('43·math5.counts','43·math5','whole numbers, exponents and primes',()=>pick([pick([6,12,18,24,30,36,60,72,100,120]),pick([2,3,4,5,7,8,9,10,11,12]),pick([5,7,11,13]),pick([5,7,11,13]),pick([2,4,6,8,10,14,16,18,20,22]),pick([7,13,23,43,83])]));
