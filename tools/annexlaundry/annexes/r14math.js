/* 14·math What Can Signs and Slopes Tell About Roots? (mathematics, rung 14). Techniques: sign-count, chain, equal-steps, mirror, unnest.
   No amount with a unit on the page, so no stations and no sources: number links only, on what the page counts and computes: the changes
   of sign (two changes allow two zeros or none), the chain's changes at each end (3 − 1 = 2), the list a + kd multiplying the coefficient
   of xᵏ, t = x + 1/x (4/3 + 3/4 = 25/12) and x² + 1/x² = t² − 2, and √(a + √b) = √x + √y with x = (a + √(a² − b))/2 when a² − b is a square
   (a = 3, b = 8 gives 2 and 1). All techniques linked. */
//@nl
const W_r14math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const SUP_r14math=k=>['','','²','³','⁴','⁵'][k];
/* sign-count: n changes of sign allow n, n − 2, … positive zeros: count those possible counts */
nl('14·math.options',{cite:'the sign-count technique',mk:()=>({}),
  say:(p,x,nm)=>'reading the signs of a polynomial’s coefficients from the highest power down, the zero coefficients skipped, gives '+nm+' changes of sign; give how many different counts of positive zeros that allows',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=40?Q(Math.floor(n/2)+1):null; },
  w:x=>{ const n=wh(x), r=Math.floor(n/2)+1; return W_r14math(Q(r),[['every count from 0 up to the changes is taken as possible',n+1],['the count is taken as exact, so the changes are the zeros',1],['one count is allowed for each change',n],['the count equal to the changes is left out',Math.floor(n/2)]]); },
  ln:(x,p,r)=>qs(x)+' changes allow '+qs(x)+', '+qs(x)+' − 2, … positive zeros: '+r+' counts'});
/* chain: the zeros in a stretch are the changes down the chain at the left end less those at the right end */
nl('14·math.between',{cite:'the chain technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'the remainder chain of a polynomial with no repeated zero shows '+nm+' changes of sign at the left end of a stretch and '+p.k+(p.k===1?' change':' changes')+' at the right end; give how many zeros lie between',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=20?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r14math(Q(n-p.k),[['the two counts are added',n+p.k],['only the left end is read',n],['only the right end is read',p.k],['the right end is taken off twice',n-2*p.k]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' = '+r});
/* equal-steps: the coefficient of xᵏ is multiplied by the list's member a + kd */
nl('14·math.step',{cite:'the equal-steps technique',mk:()=>pick([{k:1,a:1,d:1},{k:2,a:1,d:1},{k:3,a:1,d:1},{k:2,a:0,d:1},{k:3,a:0,d:1},{k:2,a:1,d:2},{k:3,a:2,d:1},{k:4,a:0,d:1}]),
  say:(p,x,nm)=>'a polynomial’s coefficient of x'+SUP_r14math(p.k)+' is '+nm+'; a list in equal steps starts at '+p.a+' for the constant term and grows by '+p.d+' for each power, and each coefficient is multiplied by its member of the list: give the new coefficient of x'+SUP_r14math(p.k),
  f:(x,p)=>qpos(x)?qm(x,Q(p.a+p.k*p.d)):null,
  w:(x,p)=>W_r14math(qm(x,Q(p.a+p.k*p.d)),[['the list is started at the highest power, so the member is one step short',qm(x,Q(p.a+(p.k-1)*p.d))],['the list’s start is left out',qm(x,Q(p.k*p.d))],['the member is added, not multiplied',qa(x,Q(p.a+p.k*p.d))],['the list runs one step too far',qm(x,Q(p.a+(p.k+1)*p.d))]]),
  ln:(x,p,r)=>qs(x)+' × ('+p.a+' + '+p.k+' × '+p.d+') = '+r});
/* mirror: a zero x brings the zero 1/x, and the pair gives t = x + 1/x */
nl('14·math.mirror',{cite:'the mirror technique',mk:()=>({}),
  say:(p,x,nm)=>'a mirror polynomial, its coefficients the same from either end, has '+nm+' as a zero, so 1 over it is a zero too; give t = x + 1/x for that pair',
  f:x=>qpos(x)&&!qe(x,Q(1))?qa(x,qi(x)):null,
  w:x=>W_r14math(qa(x,qi(x)),[['the zero is doubled, as if 1/x were x',qm(x,Q(2))],['1 is added, not 1 over the zero',qa(x,Q(1))],['x² + 1 is not divided by x',qa(qm(x,x),Q(1))],['the pair is multiplied, which always gives 1',Q(1)]]),
  ln:(x,p,r)=>'t = '+qs(x)+' + 1/'+qs(x)+' = '+r});
/* mirror: after dividing by x², x² + 1/x² is t² − 2 */
nl('14·math.square',{cite:'the mirror technique',mk:()=>({}),
  say:(p,x,nm)=>'dividing a mirror polynomial by x² leaves x² + 1/x², which is t² − 2 with t = x + 1/x; t is '+nm+': give x² + 1/x²',
  f:x=>qpos(x)&&qlt(Q(2),x)?qsub(qm(x,x),Q(2)):null,
  w:x=>W_r14math(qsub(qm(x,x),Q(2)),[['the 2 is not taken off',qm(x,x)],['the 2 is added',qa(qm(x,x),Q(2))],['t is doubled, not squared',qsub(qm(x,Q(2)),Q(2))],['t is squared and halved',qm(qm(x,x),Q(1,2))]]),
  ln:(x,p,r)=>'x² + 1/x² = '+qs(x)+'² − 2 = '+r});
/* unnest: √(a + √b) = √x + √y with x = (a + √(a² − b))/2, a² − b = m² */
nl('14·math.unnest',{cite:'the unnest technique',mk:()=>({m:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'√(a + √b) is to be written as √x + √y, where a is '+nm+' and b is a² less '+(p.m*p.m)+', so a² − b is '+p.m+' squared; give x, the larger of the two',
  f:(x,p)=>qpos(x)&&qlt(Q(p.m),x)&&qlt(x,Q(31))?qm(qa(x,Q(p.m)),Q(1,2)):null,
  w:(x,p)=>W_r14math(qm(qa(x,Q(p.m)),Q(1,2)),[['the smaller one, y, is given',qm(qsub(x,Q(p.m)),Q(1,2))],['the sum is not halved',qa(x,Q(p.m))],['the root of a² − b is left out',qm(x,Q(1,2))],['a² − b is used, not its root',qm(qa(x,Q(p.m*p.m)),Q(1,2))]]),
  ln:(x,p,r)=>'x = ('+qs(x)+' + √'+(p.m*p.m)+') ÷ 2 = ('+qs(x)+' + '+p.m+') ÷ 2 = '+r});
sd('14·math.counts','14·math','sign changes, coefficients and zeros',()=>pick([pick([2,3,4,5,6,7,8,9,10,12]),pick([Q(4,3),Q(3,2),Q(5,2),Q(3),Q(4),Q(5,3)]),pick([Q(25,12),Q(5,2),Q(10,3),Q(3)])]));
