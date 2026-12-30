/* 39·math What Do Runs Spell? (dynamics as words, rung 39). Techniques: letters, follow-table, closed-word, kept-density,
   coming-back, return-time.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with.
   Numbers only from the page: 2ⁿ words of n letters; no two 1s in a row gives 2, 3, 5, 8, … words, each the sum of the two before;
   the middle sums of the powers of the follow table run 1, 3, 4, 7, 11; the kept density of x ↦ 4x(1 − x) gives the share of time
   below a as (2/π) arcsin √a, exact at a = 1/4 (1/3) and a = 3/4 (2/3); patches of area α apart for m + 1 steps need
   (m + 1) α ≤ 1; all N marbles in the left box come back on average every 2ᴺ turns.
   No link: the growth in bits, log₂ of the largest stretch, is not exact. */
//@nl
const W_r39math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const FIB_r39math=n=>{ let a=1,b=1; for(let i=2;i<n;i++){ const c=a+b; a=b; b=c; } return n<=0?0:n<=2?1:b; };
const LUC_r39math=n=>{ if(n===0) return 2; let a=2,b=1; for(let i=1;i<n;i++){ const c=a+b; a=b; b=c; } return b; };
/* letters: through the tent every word of n letters is spelt by one interval of starts, so there are 2ⁿ words */
nl('39·math.words',{cite:'the letters technique',mk:()=>({}),
  say:(p,x,nm)=>'runs of the yearly rule at the top knob are written as words of L and R, each letter region carried across the whole interval; give how many words of '+nm+' letters are spelt by some start',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r39math(Q(Math.pow(2,n)),[['the two letters are taken to add, not multiply',2*n],['the length is squared',n*n],['one letter more is counted',Math.pow(2,n+1)]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* follow-table: words of n letters with no two 1s in a row, the sum of the entries of the (n − 1)th power */
nl('39·math.follow',{cite:'the follow-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a disc drive writes words of 0s and 1s with no two 1s in a row; its follow table has rows 1 1 and 1 0; give how many words of '+nm+' letters it may write',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=13?Q(FIB_r39math(n+2)):null; },
  w:x=>{ const n=wh(x); return W_r39math(Q(FIB_r39math(n+2)),[['every word is taken as allowed',Math.pow(2,n)],['the nth power is summed, not the (n − 1)th',FIB_r39math(n+3)],['the words of one letter fewer are given',FIB_r39math(n+1)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'each count the sum of the two before: '+FIB_r39math(n)+' + '+FIB_r39math(n+1)+' = '+r; }});
/* closed-word: points that return after n steps, the middle sum of the nth power of the follow table */
nl('39·math.closed',{cite:'the closed-word technique',mk:()=>({}),
  say:(p,x,nm)=>'a map of two stretching pieces has the follow table with rows 0 1 and 1 1, so letter 0 is always followed by 1; give how many points return after '+nm+' steps, the closed allowed words of that length',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=13?Q(LUC_r39math(n)):null; },
  w:x=>{ const n=wh(x); return W_r39math(Q(LUC_r39math(n)),[['all the entries of the power are summed, not the middle',FIB_r39math(n+3)],['only one corner of the middle is read',FIB_r39math(n+1)],['every word is taken as closed and allowed',Math.pow(2,n)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'middle sums 1, 3, 4, 7, …, each the sum of the two before: '+LUC_r39math(n-2)+' + '+LUC_r39math(n-1)+' = '+r; }});
/* kept-density: the share of its years a long run at the top knob spends below a, (2/π) arcsin √a */
nl('39·math.share',{cite:'the kept-density technique',mk:()=>({}),
  say:(p,x,nm)=>'a long run of x ↦ 4x(1 − x) at the top knob spends its time by the kept density 1/(π√(x(1 − x))), so the share of its years below a point a is (2/π) arcsin √a; give that share for the point '+nm,
  f:x=>qe(x,Q(1,4))?Q(1,3):qe(x,Q(3,4))?Q(2,3):null,
  w:x=>{ const r=qe(x,Q(1,4))?Q(1,3):Q(2,3); return W_r39math(r,[['equal lengths are taken to get equal time',x],['the share above the point is given',qa(Q(1),qn(r))],['the share is measured from the middle',Q(1,6)]]); },
  ln:(x,p,r)=>'(2/π) arcsin √'+qs(x)+' = (2/π) × '+(qe(x,Q(1,4))?'π/6':'π/3')+' = '+r});
/* coming-back: patches of area α cannot stay apart once (m + 1) α passes 1 */
nl('39·math.back',{cite:'the coming-back technique',mk:()=>({}),
  say:(p,x,nm)=>'a one-to-one map keeps area in a room of area 1, and a patch takes up '+nm+' of the room; give the fewest steps m for which the patch and its first m images cannot all lie apart',
  f:x=>x.p>0&&2*x.p<x.q&&x.q<=12?Q(Math.floor(x.q/x.p)):null,
  w:x=>{ const m=Math.floor(x.q/x.p); return W_r39math(Q(m),[['the patch itself is not counted among the m + 1',m+1],['the bound is taken as (m + 1) α < 1, one short',m-1],['the denominator of the share is read as the steps',x.q===m?null:x.q],['half the room is taken as the bound',Math.floor(x.q/(2*x.p))],['one over the share is taken as it is',Number.isInteger(x.q/x.p)?null:Q(x.q,x.p)]]); },
  ln:(x,p,r)=>'(m + 1) × '+qs(x)+' > 1 first when m = '+r});
/* return-time: all N marbles in the left box has share 2⁻ᴺ, so it comes back on average every 2ᴺ turns */
nl('39·math.wait',{cite:'the return-time technique',mk:()=>({}),
  say:(p,x,nm)=>'marbles in two boxes each sit on either side with chance one half, apart from the others, and there are '+nm+' of them; give the average number of turns between visits to the state with all of them in the left box',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r39math(Q(Math.pow(2,n)),[['the marbles are doubled, not two raised to them',2*n],['the marbles are squared',n*n],['the share itself is given as the gap',Q(1,Math.pow(2,n))]]); },
  ln:(x,p,r)=>'1 ÷ 2^(−'+qs(x)+') = 2^'+qs(x)+' = '+r});
sd('39·math.counts','39·math','letters, steps, marbles and shares of a room',()=>pick([pick([3,4,5,6,7,8,10]),pick([Q(1,4),Q(3,4),Q(1,3),Q(2,7),Q(1,5),Q(3,10)])]));
