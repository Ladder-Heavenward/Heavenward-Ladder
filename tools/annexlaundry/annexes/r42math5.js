/* 42·math5 How Do Signs Cancel to Prove a Count? (mathematics, rung 42). Techniques: sign-swap, order-sign, telescope, proof-pair,
   master-coefficient.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with.
   Numbers only from the page: committees of at most m from n, signed by size, sum to (−1) to the m times C(n − 1, m) (5 members,
   m = 2: 1 − 5 + 10 = 6); running totals undone by taking away the day before (3, 7, 7, 12 to 3, 4, 0, 5); the ratio
   t(k + 1)/t(k) = −(n − k)/(k + 1); the sum of C(n, k) squared is C(2n, n); the coefficient of x to the n, y to the n in
   1/(1 − x − y) is C(2n, n).
   All techniques linked. */
//@nl
const W_r42math5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const C_r42math5=(n,k)=>{ if(k<0||k>n) return 0; let c=1; for(let i=0;i<k;i++) c=c*(n-i)/(i+1); return Math.round(c); };
const SUB_r42math5=n=>String(n).split('').map(d=>'₀₁₂₃₄₅₆₇₈₉'[+d]).join('');
/* sign-swap: toggling one fixed member leaves unpaired the committees of size m without that member, C(n − 1, m) */
nl('42·math5.unpaired',{cite:'the sign-swap technique',mk:()=>({m:pick([1,2,3])}),
  say:(p,x,nm)=>'a club has '+nm+' members, and its committees of at most '+p.m+' '+(p.m===1?'member':'members')+' are signed plus for an even size and minus for an odd; toggling one fixed member in or out pairs them off: give how many committees are left unpaired',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<p.m+2) return null; const r=C_r42math5(n-1,p.m); return r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); let all=0; for(let k=0;k<=p.m;k++) all+=C_r42math5(n,k); return W_r42math5(Q(C_r42math5(n-1,p.m)),[['the fixed member is not kept out of the unpaired committees',C_r42math5(n,p.m)],['the unpaired are taken as the committees that hold the fixed member',C_r42math5(n-1,p.m-1)],['every committee is counted, none paired off',all],['the committees one size smaller are taken as the unpaired',C_r42math5(n-1,p.m-1)+1]]); },
  ln:(x,p,r)=>'C('+qs(x)+' − 1, '+p.m+') = '+r});
/* order-sign: on days in a row the order sign is 1 on the day and −1 on the day before, so a running total is undone by differences */
nl('42·math5.undo',{cite:'the order-sign technique',mk:()=>({a:pick([3,5,7,12,20])}),
  say:(p,x,nm)=>'a running total over days in a row stands at '+p.a+' one day and at '+nm+' the next; undo the sum by the order sign, 1 on a day and −1 on the day before: give the next day’s own amount',
  f:(x,p)=>x&&x.p>0&&qlt(Q(p.a),x)?qsub(x,Q(p.a)):null,
  w:(x,p)=>W_r42math5(qsub(x,Q(p.a)),[['the day before is added, not taken away',qa(x,Q(p.a))],['the running total is read as the day’s own amount',x],['the day before is read as the next day’s amount',Q(p.a)]]),
  ln:(x,p,r)=>qs(x)+' − '+p.a+' = '+r});
/* telescope: a ratio term of a row of choosing counts, t(k + 1) = t(k) · (n − k)/(k + 1) */
nl('42·math5.ratio',{cite:'the telescope technique',mk:()=>{ const n=pick([5,6,7,8,9,10,12]); return {n,k:rint(1,n-2)}; },
  say:(p,x,nm)=>'a ratio term t of a sum has tₖ₊₁ / tₖ = ('+p.n+' − k)/(k + 1), the ratio of a row of choosing counts, and t'+SUB_r42math5(p.k)+' is '+nm+': give t'+SUB_r42math5(p.k+1),
  f:(x,p)=>x&&x.p>0?qm(x,Q(p.n-p.k,p.k+1)):null,
  w:(x,p)=>W_r42math5(qm(x,Q(p.n-p.k,p.k+1)),[['k is used below in place of k + 1',qm(x,Q(p.n-p.k,p.k))],['the ratio is turned over',qm(x,Q(p.k+1,p.n-p.k))],['the k + 1 below is forgotten',qm(x,Q(p.n-p.k))],['n is used on top in place of n − k',qm(x,Q(p.n,p.k+1))]]),
  ln:(x,p,r)=>qs(x)+' · ('+p.n+' − '+p.k+')/('+p.k+' + 1) = '+r});
/* proof-pair: the sum over k of C(n, k) squared is C(2n, n) */
nl('42·math5.central',{cite:'the proof-pair technique',mk:()=>({}),
  say:(p,x,nm)=>'a proof pair fixes the sum over k of the squares of the choosing counts C(n, k), with n being '+nm+'; give the sum',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=6?Q(C_r42math5(2*n,n)):null; },
  w:x=>{ const n=wh(x); return W_r42math5(Q(C_r42math5(2*n,n)),[['the squares are dropped, giving the plain row sum',Math.pow(2,n)],['every way to pick from 2n is counted',Math.pow(2,2*n)],['one is counted for each term',n+1],['the picks of n − 1 from 2n are counted',C_r42math5(2*n,n-1)]]); },
  ln:(x,p,r)=>'C(2 · '+qs(x)+', '+qs(x)+') = '+r});
/* master-coefficient: 1/(1 − x − y) is the sum of (x + y) to the j, and its coefficient of x to the a, y to the b is C(a + b, a) */
nl('42·math5.coef',{cite:'the master-coefficient technique',mk:()=>({b:pick([2,3,4])}),
  say:(p,x,nm)=>'one over 1 − x − y, the inverse of the determinant for the grid of all 1s, is the sum of the powers of x + y; give its coefficient on the term with x to the power '+nm+' and y to the power '+p.b,
  f:(x,p)=>{ const a=wh(x); if(a===null||a<1) return null; const r=C_r42math5(a+p.b,a); return r<=999?Q(r):null; },
  w:(x,p)=>{ const a=wh(x); return W_r42math5(Q(C_r42math5(a+p.b,a)),[['every term of (x + y) to that power is counted',Math.pow(2,a+p.b)],['the two powers are multiplied',a*p.b],['the coefficient is read off the determinant, not one over it',1],['the two powers are added',a+p.b]]); },
  ln:(x,p,r)=>'C('+qs(x)+' + '+p.b+', '+qs(x)+') = '+r});
sd('42·math5.counts','42·math5','club sizes, powers and running totals',()=>pick([3,4,5,6,8,10,pick([12,15,24,30])]));
