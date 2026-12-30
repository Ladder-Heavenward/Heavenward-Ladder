/* 43·crypt2 How Does a Computer Do Clock Sums on Huge Numbers? (cryptography). Techniques: split-limb, round-number,
   stored-reciprocal, halving-undo, leading-digit, read-back. No amount with a unit on the page (limbs, digits and hours are counts),
   so no stations and no sources: number links on the counts and hours the page works with. Numbers only from the page: 32 limbs,
   32² = 1024 schoolbook products, 3⁵ = 243 split all the way; the clock of 97 with R = 100 (round form 45 → 38, n′ = 67, 97⁻¹ ≡ 33);
   μ = ⌊10⁴/97⌋ = 103, 3420 → 25; the undo of 5 on the clock of 23 is 14, an odd hour halved as (x + 23)/2; 87 on the clock of 101
   reads back as 3/7, stopping below √(101/2).
   No link: the leading-digit technique steers by quotients of seven-digit numbers and a grid of signed multipliers, too large and
   signed for a number link. */
//@nl
const W_r43crypt2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const md_r43crypt2=(a,n)=>((a%n)+n)%n;
const inv_r43crypt2=(a,n)=>{ for(let x=1;x<n;x++) if((a*x)%n===1) return x; return null; };
const g_r43crypt2=(a,b)=>b?g_r43crypt2(b,a%b):a;
/* split-limb: schoolbook multiplying of two n-limb numbers costs n × n limb products */
nl('43·crypt2.school',{cite:'the split-limb technique',mk:()=>({}),
  say:(p,x,nm)=>'two long numbers are held as '+nm+' limbs each and multiplied schoolbook, every limb by every limb; give how many limb products that costs',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n*n<=999?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r43crypt2(Q(n*n),[['the limbs of the two numbers are added',2*n],['each pair of limbs is counted once only',n*(n+1)/2],['the limbs are taken once each',n],['the product is taken as three for every four',n%2===0&&(3*n*n)%4===0?3*n*n/4:null]]); },
  ln:(x,p,r)=>qs(x)+' × '+qs(x)+' = '+r});
/* split-limb: splitting all the way down, n = 2^k limbs need 3^k limb products */
nl('43·crypt2.split',{cite:'the split-limb technique',mk:()=>({}),
  say:(p,x,nm)=>'two long numbers of '+nm+' limbs each, a power of two, are multiplied by halving all the way down to single limbs, three half-size products in place of four at every cut; give how many limb products that costs',
  f:x=>{ const n=wh(x); if(n===null||n<2||(n&(n-1))!==0) return null; const k=Math.round(Math.log2(n)), r=Math.pow(3,k); return r<=999?Q(r):null; },
  w:x=>{ const n=wh(x), k=Math.round(Math.log2(n)); return W_r43crypt2(Q(Math.pow(3,k)),[['four products are kept at every cut, as schoolbook',n*n],['three products are taken at the top cut only',3*n*n/4],['the cuts are counted, not the products',k],['three products are taken for each limb',3*n]]); },
  ln:(x,p,r)=>{ const k=Math.round(Math.log2(wh(x))); return qs(x)+' = 2^'+k+', so 3^'+k+' = '+r; }});
/* round-number: the round form of a on the clock of 97 with R = 100 is 100a on the clock of 97 */
nl('43·crypt2.form',{cite:'the round-number technique',mk:()=>({}),
  say:(p,x,nm)=>'on the clock of 97, with the round number R = 100, numbers are kept in round form, a times R on the clock; give the round form of the hour '+nm,
  f:x=>{ const n=wh(x); if(n===null||n<1||n>96) return null; const r=md_r43crypt2(100*n,97); return r>0?Q(r):null; },
  w:x=>{ const n=wh(x); return W_r43crypt2(Q(md_r43crypt2(100*n,97)),[['the hour is divided by R, not multiplied',md_r43crypt2(n*inv_r43crypt2(3,97),97)],['R − n, the 3, is added, not multiplied',n+3<=96?n+3:null],['the hour is left as it is',n],['the clock of R is used, not of 97',md_r43crypt2(97*n,100)]]); },
  ln:(x,p,r)=>'100 × '+qs(x)+' on the clock of 97 = 3 × '+qs(x)+' on the clock of 97 = '+r});
/* round-number: n′ is minus the undo of n on the clock of R = 100 */
nl('43·crypt2.nprime',{cite:'the round-number technique',mk:()=>({}),
  say:(p,x,nm)=>'reducing on the clock of '+nm+' with the round number R = 100, the multiple added is the product times n′, minus the undo of the clock’s size on the clock of 100; give n′',
  f:x=>{ const n=wh(x); if(n===null||n<3||n>99||g_r43crypt2(n,10)!==1) return null; const u=inv_r43crypt2(n,100); return u?Q(100-u):null; },
  w:x=>{ const n=wh(x), u=inv_r43crypt2(n,100); return W_r43crypt2(Q(100-u),[['the minus is forgotten: the undo itself is given',u],['minus n is taken in place of minus its undo',100-n],['the undo is taken on the clock of 10, one digit only',md_r43crypt2(-inv_r43crypt2(n%10,10),10)]]); },
  ln:(x,p,r)=>{ const n=wh(x), u=inv_r43crypt2(n,100); return n+' × '+u+' = '+(n*u)+' ≡ 1 on the clock of 100, so n′ = 100 − '+u+' = '+r; }});
/* stored-reciprocal: μ = ⌊10⁴/n⌋ */
nl('43·crypt2.mu',{cite:'the stored-reciprocal technique',mk:()=>({}),
  say:(p,x,nm)=>'a program reduces many products on the clock of '+nm+' and once, at the start, keeps μ, the whole part of 10 000 over the clock’s size; give μ',
  f:x=>{ const n=wh(x); return n!==null&&n>=11&&n<=99?Q(Math.floor(10000/n)):null; },
  w:x=>{ const n=wh(x), m=Math.floor(10000/n); return W_r43crypt2(Q(m),[['the division is rounded up',10000%n?m+1:null],['1000 is used in place of 10 000',Math.floor(1000/n)],['the remainder is kept, not the whole part',10000%n||null],['one is taken off the whole part',m-1]]); },
  ln:(x,p,r)=>'⌊10 000 ÷ '+qs(x)+'⌋ = '+r});
/* stored-reciprocal: on the clock of 97, q = ⌊103x/10⁴⌋, then x − 97q, less 97 once more if still 97 or more */
nl('43·crypt2.rem',{cite:'the stored-reciprocal technique',mk:()=>({}),
  say:(p,x,nm)=>'on the clock of 97 a program keeps μ = 103; it guesses the quotient of '+nm+' as the whole part of '+nm+' × 103 over 10 000, subtracts that many 97s, and one more if the rest is still 97 or more: give the remainder',
  f:x=>{ const n=wh(x); if(n===null||n<98) return null; const r=n%97; return r>0?Q(r):null; },
  w:x=>{ const n=wh(x), q=Math.floor(n*103/10000), r1=n-97*q; return W_r43crypt2(Q(n%97),[['the extra subtraction is skipped',r1!==n%97?r1:null],['the guessed quotient is given, not the remainder',q],['one 97 too many is taken',n%97+97<=n?null:null],['μ is used as the clock',n%103],['the quotient is rounded up',n-97*(q+1)>0?n-97*(q+1):null],['the rest is taken off 97',97-n%97]]); },
  ln:(x,p,r)=>{ const n=wh(x), q=Math.floor(n*103/10000); return '⌊'+n+' × 103 ÷ 10 000⌋ = '+q+'; '+n+' − '+q+' × 97 = '+(n-97*q)+(n-97*q>=97?', less 97':'')+' = '+r; }});
/* halving-undo: half of an hour on an odd clock is x/2 if x is even and (x + n)/2 if odd */
nl('43·crypt2.half',{cite:'the halving-undo technique',mk:()=>({n:pick([23,25,27,29,31])}),
  say:(p,x,nm)=>'give half of the hour '+nm+' on the odd clock of '+p.n+', the hour that doubled gives it back',
  f:(x,p)=>{ const h=wh(x); if(h===null||h<1||h>=p.n) return null; return Q(h%2===0?h/2:(h+p.n)/2); },
  w:(x,p)=>{ const h=wh(x), r=h%2===0?h/2:(h+p.n)/2; return W_r43crypt2(Q(r),[['the hour is halved as an ordinary number',Q(h,2)],['the clock is taken away, not added, before halving',h%2&&h>p.n?(h-p.n)/2:null],['the hour is doubled, not halved',md_r43crypt2(2*h,p.n)||null],['the odd hour is rounded down before halving',h%2?(h-1)/2:null],['the clock is added though the hour is even',h%2===0?(h+p.n)/2:null]]); },
  ln:(x,p,r)=>{ const h=wh(x); return h%2===0?qs(x)+' is even: '+qs(x)+' ÷ 2 = '+r:qs(x)+' is odd: ('+qs(x)+' + '+p.n+') ÷ 2 = '+r; }});
/* halving-undo: the undo of a on an odd clock */
nl('43·crypt2.undo',{cite:'the halving-undo technique',mk:()=>({n:pick([23,25,27,29,31])}),
  say:(p,x,nm)=>'by halving and subtracting, keeping beside each number v an hour x with v ≡ '+nm+'x, a small chip finds the undo of '+nm+' on the clock of '+p.n+'; give the undo',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<2||a>=p.n||g_r43crypt2(a,p.n)!==1) return null; return Q(inv_r43crypt2(a,p.n)); },
  w:(x,p)=>{ const a=wh(x), u=inv_r43crypt2(a,p.n); return W_r43crypt2(Q(u),[['the clock less the number is taken',p.n-a],['minus the undo is given',p.n-u],['the undo of the clock on the clock of the number is given',inv_r43crypt2(p.n%a,a)],['the number’s half on the clock is given',a%2===0?a/2:(a+p.n)/2]]); },
  ln:(x,p,r)=>qs(x)+' × '+r+' = '+(wh(x)*inv_r43crypt2(wh(x),p.n))+' ≡ 1 on the clock of '+p.n+', so the undo is '+r});
/* read-back: the gcd run on 101 and the hour u, stopping at the first remainder below √(101/2), gives remainder over multiple */
const rb_r43crypt2=u=>{ let r0=101, r1=u, s0=0, s1=1, k=0; while(r1*r1*2>=101&&k<20){ const q=Math.floor(r0/r1); [r0,r1]=[r1,r0-q*r1]; [s0,s1]=[s1,s0-q*s1]; k++; } return {r:r1,s:s1,pr:r0,ps:s0}; };
nl('43·crypt2.back',{cite:'the read-back technique',mk:()=>({}),
  say:(p,x,nm)=>'a program’s answer is a fraction whose top and bottom are below the root of half of 101, and on the clock of 101 it got the hour '+nm+'; read the fraction back',
  f:x=>{ const u=wh(x); if(u===null||u<2||u>100) return null; const b=rb_r43crypt2(u); return b.r>0&&b.s>1&&b.s*b.s*2<101?Q(b.r,b.s):null; },
  w:x=>{ const b=rb_r43crypt2(wh(x)); return W_r43crypt2(Q(b.r,b.s),[['the fraction is turned over',Q(b.s,b.r)],['the multiple is forgotten, so the remainder is taken alone',b.r],['the run stops one step too early',b.ps>0?Q(b.pr,b.ps):null],['the multiple is given alone',b.s],['the hour is taken as the top over 101',Q(wh(x),101)]]); },
  ln:(x,p,r)=>{ const b=rb_r43crypt2(wh(x)); return 'the gcd run on 101 and '+qs(x)+' stops at remainder '+b.r+' ≡ '+b.s+' × '+qs(x)+', so the fraction is '+r; }});
sd('43·crypt2.hours','43·crypt2','limbs, clocks and hours',()=>pick([pick([4,8,16,32,64]),pick([97,101,87,3,5,7,9,11,13]),pick([2,3,5,7,10,12,15,18,20]),pick([87,58,34,76,15,26,51,61,68,81,85,73]),pick([87,34,26,51,68,76,21,53])]));
