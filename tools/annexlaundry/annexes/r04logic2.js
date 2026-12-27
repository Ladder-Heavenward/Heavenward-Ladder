/* 4·logic2 When Does One More Step Prove Everything? (proof and deduction, rung 4: whole numbers only). Techniques: bell,
   small-cases, flaw, sharp-line, settled-first. No amount with a unit on the page, so no stations and no sources: number links only,
   on the counts the page works with: n muddy children step at bell n, the fact known n − 1 deep before it is said; pieces of a circle
   cut through n points, 1 + cuts + crossings (1, 2, 4, 8, 16, 31); doubled areas width × height (13·5 = 65, 8·3, 5·2); a climb of 3 in 8
   repeated to 40 across rises 15; a heap of a thousand grains, the step failing at 999.
   No link: the settled-first technique asks whether a condition has a definite answer at each number, a yes or no about the set, not
   an amount. */
//@nl
const W_r04logic2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<1||v>999||(r&&wh(r)===v)||o.some(z=>wh(z[1])===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
const C2_r04logic2=n=>n*(n-1)/2, C4_r04logic2=n=>n*(n-1)*(n-2)*(n-3)/24;
/* bell: a muddy child who sees n muddy foreheads steps forward at bell n + 1 */
nl('4·logic2.bell',{cite:'the bell technique',mk:()=>({}),
  say:(p,x,nm)=>'children are told that at least one of them is muddy, and a bell rings again and again; a child with mud on her forehead sees '+nm+' other muddy forehead'+(wh(x)===1?'':'s')+'; give the bell at which she steps forward',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=40?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W_r04logic2(Q(n+1),[['her own forehead is left out of the count',n],['she is taken to wait one bell longer, as a clean child does',n+2],['every muddy child is taken to step at the first bell',1],['the bells are doubled',2*n]]); },
  ln:(x,p,r)=>'she sees '+qs(x)+', so the muddy are '+qs(x)+' + 1 and step at bell '+r});
/* bell: with n muddy children the fact is known only n − 1 deep before it is said aloud */
nl('4·logic2.deep',{cite:'the bell technique',mk:()=>({}),
  say:(p,x,nm)=>'there are '+nm+' muddy children, and nobody has yet said that at least one is muddy; give how many deep the fact that someone is muddy is known, everyone knowing that everyone knows, and so on',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=40?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r04logic2(Q(n-1),[['the fact is taken to be known as deep as the bell needs',n],['every child seeing mud is taken to make it known one deep only',1],['one deep too many is counted',n+1],['each child is counted twice, once seen and once seeing',2*n-2]]); },
  ln:(x,p,r)=>qs(x)+' − 1 = '+r});
/* small-cases: pieces of a circle cut through n points, 1 + cuts + crossings */
nl('4·logic2.pieces',{cite:'the small-cases technique',mk:()=>({}),
  say:(p,x,nm)=>'a circle has '+nm+' point'+(wh(x)===1?'':'s')+' marked on it, every pair joined by a straight cut, no three cuts meeting at one point; give the pieces, one plus the cuts plus the crossings',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=12?Q(1+C2_r04logic2(n)+C4_r04logic2(n)):null; },
  w:x=>{ const n=wh(x), r=1+C2_r04logic2(n)+C4_r04logic2(n); return W_r04logic2(Q(r),[['the doubling seen in the first cases is trusted',Math.pow(2,n-1)],['the crossings are left out',1+C2_r04logic2(n)],['the one piece the circle starts as is left out',r-1],['each cut is counted once from each end',1+n*(n-1)+C4_r04logic2(n)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return '1 + '+C2_r04logic2(n)+' + '+C4_r04logic2(n)+' = '+r; }});
/* flaw: the doubled area of a right triangle on squared paper is its width times its height */
nl('4·logic2.area',{cite:'the flaw technique',mk:()=>({h:pick([2,3,5,7])}),
  say:(p,x,nm)=>'a right triangle on squared paper is '+nm+' square'+(wh(x)===1?'':'s')+' along the bottom and '+p.h+' up; two copies make a rectangle, so give its doubled area in squares',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=60?Q(n*p.h):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04logic2(Q(n*p.h),[['the width and the height are added',n+p.h],['the area is doubled again',2*n*p.h],['one square is lost in the counting, as in the picture',n*p.h-1],['the height is taken as one less',n*(p.h-1)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.h+' = '+r});
/* flaw: a climb of u in a across, repeated until it is n across, rises n ÷ a × u */
nl('4·logic2.climb',{cite:'the flaw technique',mk:()=>pick([{u:3,a:8},{u:2,a:5},{u:1,a:4},{u:2,a:3},{u:3,a:4}]),
  say:(p,x,nm)=>'a long side climbs '+p.u+' in every '+p.a+' across; repeat the climb until it is '+nm+' across and give how far it has risen',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>0&&n%p.a===0&&n<=400?Q(n/p.a*p.u):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04logic2(Q(n/p.a*p.u),[['the repeats are counted, not the rise',n/p.a],['the across is multiplied by the climb without sharing it out',n*p.u],['the climb and the across are swapped',n%p.u===0?n/p.u*p.a:null],['one repeat too few is counted',(n/p.a-1)*p.u]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.a+' × '+p.u+' = '+r});
/* sharp-line: with a stated line, a heap is n grains or more, the step fails at n − 1 */
nl('4·logic2.line',{cite:'the sharp-line technique',mk:()=>({}),
  say:(p,x,nm)=>'a heap is made sharp by a stated line: '+nm+' grains or more; an induction says one grain added to a non-heap never makes a heap; give the number of grains where that step fails',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r04logic2(Q(n-1),[['the line itself is taken as where the step fails',n],['the step is taken to fail one grain past the line',n+1],['the base, one grain, is taken as where it fails',1],['two grains are taken off',n-2]]); },
  ln:(x,p,r)=>qs(x)+' − 1 = '+r+' grains, plus one is '+qs(x)});
sd('4·logic2.counts','4·logic2','counts of children, points and squares',()=>pick([pick([1,2,3,4,5,6]),pick([5,6,7,8,13]),pick([40,24,16,100,1000])]));
