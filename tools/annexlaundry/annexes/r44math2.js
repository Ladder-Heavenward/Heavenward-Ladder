/* 44·math2 How Do You Compute Inside a Ring? (algebra, rung 44). Techniques: whole-stair, diamond, clock-split, shift-root,
   whole-test, miss-every-prime.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with.
   Numbers only from the page: the first lead is the least positive first entry of any member (the gcd of the first column, as 4j);
   Sarah's swap rules make the tidy words the letters in order; the space of g with g^p ≡ g has dimension r, the number of factors
   (with 0, 1, g, g + 1: 2² members); x^p − x − a stretches a field of q members by degree p, 3³ = 27; φⁿ = Fₙφ + Fₙ₋₁ from 4k20's
   list; a + b√5 has least polynomial x² − 2ax + a² − 5b².
   No link: the miss-every-prime technique builds a member, it counts nothing. */
//@nl
const W_r44math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const GCD_r44math2=(a,b)=>b?GCD_r44math2(b,a%b):a;
const C_r44math2=(n,k)=>{ let r=1; for(let i=1;i<=k;i++) r=r*(n-k+i)/i; return Math.round(r); };
const FIB_r44math2=n=>{ let a=0,b=1; for(let i=0;i<n;i++){ const c=a+b; a=b; b=c; } return a; };
/* whole-stair: the first lead of the whole stair form is the least positive first entry of any member, the gcd of the first column */
nl('44·math2.lead',{cite:'the whole-stair technique',mk:()=>({b:pick([4,6,8,9,10,12,15,18])}),
  say:(p,x,nm)=>'a grid of whole numbers has two rows, whose first entries are '+nm+' and '+p.b+'; give the first lead of its whole stair form',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&a<=999&&a!==p.b?Q(GCD_r44math2(a,p.b)):null; },
  w:(x,p)=>{ const a=wh(x), g=GCD_r44math2(a,p.b); return W_r44math2(Q(g),[['the smaller first entry is kept, without dividing down the column',Math.min(a,p.b)],['only one subtraction is made',Math.abs(a-p.b)],['the least common multiple is taken',a*p.b/g]]); },
  ln:(x,p,r)=>'divide down the column with remainder: gcd('+qs(x)+', '+p.b+') = '+r});
/* diamond: under the swap rules every word rewrites to its letters in order, so the tidy words of length n are the ordered ones */
nl('44·math2.tidy',{cite:'the diamond technique',mk:()=>({k:pick([2,3,3,4])}),
  say:(p,x,nm)=>'words in '+p.k+' letters are rewritten by swapping a later letter that stands just before an earlier one; give how many tidy words of length '+nm+' there are',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>30) return null; const r=C_r44math2(n+p.k-1,p.k-1); return r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r44math2(Q(C_r44math2(n+p.k-1,p.k-1)),[['every word is counted, tidy or not',Math.pow(p.k,n)],['the letters are counted for each place and added',n*p.k],['only the words of one letter repeated are counted',p.k]]); },
  ln:(x,p,r)=>'one tidy word for each count of each letter: C('+qs(x)+' + '+(p.k-1)+', '+(p.k-1)+') = '+r});
/* clock-split: the g with g^p ≡ g form a space of dimension r over the clock of p, so pʳ members */
nl('44·math2.space',{cite:'the clock-split technique',mk:()=>({p:pick([2,2,3,5])}),
  say:(p,x,nm)=>'a polynomial with no repeated factor on the clock of '+p.p+' splits into '+nm+' unsplittable factors; give how many polynomials g of lower degree have g^'+p.p+' leaving remainder g',
  f:(x,p)=>{ const r=wh(x); return r!==null&&r>=1&&Math.pow(p.p,r)<=999?Q(Math.pow(p.p,r)):null; },
  w:(x,p)=>{ const r=wh(x); return W_r44math2(Q(Math.pow(p.p,r)),[['the dimension is given, not the members',r],['the prime and the dimension are multiplied',p.p*r],['the power is turned round',Math.pow(r,p.p)]]); },
  ln:(x,p,r)=>p.p+'^'+qs(x)+' = '+r});
/* shift-root: an unsplittable x^p − x − a stretches a field of q members, bottom prime p, by degree p: q^p members */
nl('44·math2.shift',{cite:'the shift-root technique',mk:()=>({}),
  say:(p,x,nm)=>'a finite field has '+nm+' members, and a shift-root polynomial x^p − x − a, p its bottom prime, has no zero in it; give how many members the field has once one zero is put in',
  f:x=>{ const q=wh(x); const P={2:2,3:3,4:2,8:2,9:3,16:2}[q]; return P?Q(Math.pow(q,P)):null; },
  w:x=>{ const q=wh(x), P={2:2,3:3,4:2,8:2,9:3,16:2}[q]; return W_r44math2(Q(Math.pow(q,P)),[['the field is taken to grow by p members',q+P],['the members are multiplied by p',q*P],['the zero and its p − 1 shifts are counted alone',P]]); },
  ln:(x,p,r)=>{ const q=wh(x), P={2:2,3:3,4:2,8:2,9:3,16:2}[q]; return 'bottom prime '+P+', degree '+P+': '+qs(x)+'^'+P+' = '+r; }});
/* whole-test: every power of φ is a whole mix of 1 and φ, φⁿ = Fₙφ + Fₙ₋₁ */
nl('44·math2.phi',{cite:'the whole-test technique',mk:()=>({}),
  say:(p,x,nm)=>'φ = (1 + √5)/2 has φ² = φ + 1, so every power of φ is a whole mix of 1 and φ; give the number of φs in φ to the power '+nm,
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=15?Q(FIB_r44math2(n)):null; },
  w:x=>{ const n=wh(x); return W_r44math2(Q(FIB_r44math2(n)),[['the number of 1s is given instead',FIB_r44math2(n-1)],['the count of the next power is given',FIB_r44math2(n+1)],['each power is taken to add one φ',n]]); },
  ln:(x,p,r)=>'the coefficients follow 1, 1, 2, 3, 5, …: '+FIB_r44math2(wh(x)-2)+' + '+FIB_r44math2(wh(x)-1)+' = '+r});
/* whole-test: the last coefficient of the least polynomial of a + b√5, a² − 5b²; whole members need it whole */
nl('44·math2.least',{cite:'the whole-test technique',mk:()=>({b:pick([Q(1,2),Q(1),Q(3,2),Q(2)])}),
  say:(p,x,nm)=>'a member of ℚ(√5) is a + b√5 with a = '+nm+' and b = '+qs(p.b)+'; its least polynomial has top coefficient 1 and middle coefficient −2a: give its last coefficient',
  f:(x,p)=>{ if(!x||!(x.p>0)||x.q>2) return null; const r=qsub(qm(x,x),qm(Q(5),qm(p.b,p.b))); return r.p>0?r:null; },
  w:(x,p)=>{ const s=qm(x,x), t=qm(p.b,p.b); return W_r44math2(qsub(s,qm(Q(5),t)),[['the 5b² is added, not taken away',qa(s,qm(Q(5),t))],['the 5 is left off',qsub(s,t)],['the middle coefficient, 2a, is given',qm(x,Q(2))]]); },
  ln:(x,p,r)=>qs(x)+'² − 5 · '+qs(p.b)+'² = '+r});
sd('44·math2.counts','44·math2','lengths, factor counts and field sizes',()=>pick([pick([2,3,4,5,6,7,8,10]),pick([2,3,4,8,9,16]),pick([Q(3,2),Q(5,2),3,4,Q(7,2),5])]));
