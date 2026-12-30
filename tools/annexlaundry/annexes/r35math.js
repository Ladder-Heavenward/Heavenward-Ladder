/* 35·math How Do You Tame Sets Too Big to Collect? (sets and infinity, rung 35). Techniques: bit-code, endless-branch, lowest-layer,
   club, press-down.
   No amount with a unit on the page, so no stations and no sources: number links only, on the codes, depths and layers it counts.
   Numbers from the page: {0, 2, 3} ↦ 13; i is in the set coded by n when ⌊n/2ⁱ⌋ is odd; 13 or 6 = 15, 13 and 6 = 4; a set gets
   Σ 2^(code of member), ∅ ↦ 0, {∅} ↦ 1, {{∅}} ↦ 2; depth n of the tiling tree is the square of side 2n + 1; {∅} has layer 1;
   f(ω·(β + 2)) = ω·(β + 1).
   No link: the club technique (clubs are sets of countable points, with no count to take); press-down's limit point ω·n is given by
   its multiplier n. */
//@nl
const W_r35math=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(v==null||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r35math=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const P_r35math=n=>{ let c=0; while(n){ c+=n&1; n>>=1; } return c; };
const H_r35math=n=>{ let t=-1; while(n){ t++; n>>=1; } return t; };
const L_r35math=n=>{ if(n===0) return 0; let b=0; for(let i=0;(n>>i)>0;i++) if((n>>i)&1) b=Math.max(b,L_r35math(i)+1); return b; };
/* bit-code: the members of the set coded by n are the places of its binary 1s */
nl('35·math.count',{cite:'the bit-code technique',mk:()=>({}),
  say:(p,x,nm)=>'a finite set of counting numbers is coded by the sum of 2 to the power of each member, and its code is '+nm+'; give how many members it has',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(P_r35math(n)):null; },
  w:x=>{ const n=wh(x); return W_r35math(Q(P_r35math(n)),[['the binary digits are counted, 0s as well as 1s',Q(H_r35math(n)+1)],['the largest member is given',Q(H_r35math(n))],['the 0 digits are counted',Q(H_r35math(n)+1-P_r35math(n))],['the code is halved, as if every other number were in',Q(Math.floor(n/2))]]); },
  ln:(x,p,r)=>qs(x)+' = '+wh(x).toString(2)+' in binary: the 1s give '+r});
nl('35·math.top',{cite:'the bit-code technique',mk:()=>({}),
  say:(p,x,nm)=>'a finite set of counting numbers is coded by the sum of 2 to the power of each member, and its code is '+nm+'; give its largest member',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=999?Q(H_r35math(n)):null; },
  w:x=>{ const n=wh(x); return W_r35math(Q(H_r35math(n)),[['the binary digits are counted from 1, not from place 0',Q(H_r35math(n)+1)],['the number of members is given',Q(P_r35math(n))],['the largest power of 2 is given, not its place',Q(Math.pow(2,H_r35math(n)))]]); },
  ln:(x,p,r)=>qs(x)+' = '+wh(x).toString(2)+' in binary: the top 1 is in place '+r});
/* bit-code: merging sets is "or" digit by digit */
nl('35·math.merge',{cite:'the bit-code technique',mk:()=>({m:pick([3,5,6,9,10,12])}),
  say:(p,x,nm)=>'two finite sets of counting numbers are coded, by the sum of 2 to the power of each member, as '+nm+' and '+p.m+'; give the code of their merge',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=900?G_r35math(Q(n|p.m)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r35math(Q(n|p.m),[['the codes are added, so shared members are counted twice',Q(n+p.m)],['the meet is taken, not the merge',Q(n&p.m)],['the shared members are dropped',Q(n^p.m)]]); },
  ln:(x,p,r)=>wh(x).toString(2)+' or '+p.m.toString(2)+', digit by digit: '+r});
/* bit-code: meeting sets is "and" digit by digit */
nl('35·math.meet',{cite:'the bit-code technique',mk:()=>({m:pick([5,6,7,11,13,14,15])}),
  say:(p,x,nm)=>'two finite sets of counting numbers are coded, by the sum of 2 to the power of each member, as '+nm+' and '+p.m+'; give the code of their meet, the members they share',
  f:(x,p)=>{ const n=wh(x); return n>0&&n<=999&&(n&p.m)>0?Q(n&p.m):null; },
  w:(x,p)=>{ const n=wh(x); return W_r35math(Q(n&p.m),[['the merge is taken, not the meet',Q(n|p.m)],['the smaller code is taken as the meet',Q(Math.min(n,p.m))],['the members in one set only are kept',Q(n^p.m)]]); },
  ln:(x,p,r)=>wh(x).toString(2)+' and '+p.m.toString(2)+', digit by digit: '+r});
/* bit-code on sets of sets: the one-member set {x} gets 2^(code of x) */
nl('35·math.single',{cite:'the bit-code technique',mk:()=>({}),
  say:(p,x,nm)=>'a set built from ∅ in finitely many steps is coded by the sum of 2 to the power of each member’s code, and a set x has code '+nm+'; give the code of {x}, the set whose one member is x',
  f:x=>{ const n=wh(x); return n>0&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r35math(Q(Math.pow(2,n)),[['the member’s code is kept, as if {x} were x',Q(n)],['one is added for the new brackets',Q(n+1)],['the code is doubled, not two raised to it',Q(2*n)],['2 to the power is taken less one',Q(Math.pow(2,n)-1)]]); },
  ln:(x,p,r)=>'code of {x} = 2^'+qs(x)+' = '+r});
/* lowest-layer: the layer of a finite-layer set from its code; ∅ has layer 0, a set one more than its highest member */
nl('35·math.layer',{cite:'the lowest-layer technique',mk:()=>({}),
  say:(p,x,nm)=>'a set built from ∅ in finitely many steps has code '+nm+', each member y adding 2 to the power of y’s code; ∅ has layer 0 and a set has the layer one above the highest layer of its members: give its layer',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=999?Q(L_r35math(n)):null; },
  w:x=>{ const n=wh(x), r=L_r35math(n); return W_r35math(Q(r),[['the members are counted, not the layers',Q(P_r35math(n))],['the layer is counted one too high, as the first layer that holds it',Q(r+1)],['the code of the highest member is given',Q(H_r35math(n))]]); },
  ln:(x,p,r)=>'members of '+qs(x)+' have codes '+[...Array(10).keys()].filter(i=>(wh(x)>>i)&1).join(', ')+'; one above their highest layer = '+r});
/* endless-branch: depth n of the tiling tree is a square of side 2n + 1 */
nl('35·math.square',{cite:'the endless-branch technique',mk:()=>({}),
  say:(p,x,nm)=>'a tree of tilings has at depth n the tilings of the square of side 2n + 1 about the centre; give how many tiles a node at depth '+nm+' lays',
  f:x=>{ const n=wh(x); return n>0&&n<=15?Q((2*n+1)*(2*n+1)):null; },
  w:x=>{ const n=wh(x); return W_r35math(Q((2*n+1)*(2*n+1)),[['the side is taken as 2n',Q(4*n*n)],['the side is given, not the tiles',Q(2*n+1)],['the side is taken as n + 1',Q((n+1)*(n+1))]]); },
  ln:(x,p,r)=>'(2 · '+qs(x)+' + 1)² = '+r});
/* press-down: f(ω·(β + 2)) = ω·(β + 1), the largest limit point below */
nl('35·math.below',{cite:'the press-down technique',mk:()=>({}),
  say:(p,x,nm)=>'a limit point is ω times '+nm+', and f gives the largest limit point below it, ω times some k; give that k',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r35math(Q(n-1),[['the point itself is given, though f steps down',Q(n)],['two steps down are taken',Q(n-2)],['f is taken as 0, as at ω²',Q(0)],['the next limit point up is given',Q(n+1)]]); },
  ln:(x,p,r)=>'f(ω · '+qs(x)+') = ω · ('+qs(x)+' − 1) = ω · '+r});
sd('35·math.codes','35·math','codes, depths and multipliers',()=>pick([2,3,4,5,6,7,10,13,15,20]));
