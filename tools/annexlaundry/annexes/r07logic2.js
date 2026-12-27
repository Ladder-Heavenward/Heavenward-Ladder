/* 7·logic2 How Does a Machine Reason From Rules? (proof and deduction). Techniques: chaining, safe-step, unknown-value, link, spreading,
   withdrawing, weight, leave-alone, unless, attack.
   No amount with a unit on the page, so no stations and no sources: number links only, on what the page counts and computes
   (rows of the unknowns, a member list with blanks, glow halved each round, belief and room in tenths).
   Numbers only from the page: two unknowns give four rows; glow 1, halves, red 1, rose 1/2; weights 1/2, 1/5, 3/10, belief 7/10,
   room 1 and 3/10. Other counts are teaching cases.
   No link: chaining, link, withdrawing, leave-alone, unless and attack work on rules, facts and arguments, not on amounts. */
//@nl
const W3_r07logic2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=1?Q(v):null):v; if(!q||!(q.p>0)||Math.abs(q.p)>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* safe-step: n unknown squares, each pit or no pit, give 2ⁿ rows to list before crossing out */
nl('7·logic2.rows',{cite:'the safe-step technique',mk:()=>({}),
  say:(p,x,nm)=>'the readings so far leave '+nm+' squares unknown, each with a pit or none; give how many rows the list of the unknowns has before any reading crosses one out',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07logic2(Q(Math.pow(2,n)),[['two rows are counted for each square, not each mix of squares',2*n],['the count is squared, not two raised to it',n*n],['one row is counted for each square, and one more for no pit',n+1],['the row with no pits is left out',Math.pow(2,n)-1]]); },
  ln:(x,p,r)=>'two values each: 2^'+qs(x)+' = '+r});
/* unknown-value: a list keeps only rows that come out T, and “paid or not paid” is U on a blank */
nl('7·logic2.list',{cite:'the unknown-value technique',mk:()=>({k:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a club’s records hold '+nm+' members, and '+p.k+' of them left “has paid?” blank, held as unknown; asked for every member who has paid or has not paid, the records list only rows that come out true: give how many members are listed',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k+1&&n<=500?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W3_r07logic2(Q(n-p.k),[['P or not P is taken as true for every row',n],['only the blank rows are listed',p.k],['each blank is taken off twice, once for each part of the or',n-2*p.k],['the blanks are listed too, as if they had paid',n+p.k],['one blank too few is taken off',n-p.k+1]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' unknown = '+r});
/* spreading: each round a word passes half of what it received to each word it is linked to; k rounds down a single chain */
nl('7·logic2.glow',{cite:'the spreading technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a word receives a glow of '+nm+' in one round; each round every word passes half of what it received to each word it is linked to: give what a word '+p.k+(p.k===1?' link':' links')+' further along a single chain receives, '+p.k+(p.k===1?' round':' rounds')+' later',
  f:(x,p)=>{ if(!qpos(x)) return null; const a=qm(x,Q(Math.pow(2,p.k))), b=qd(x,Q(Math.pow(2,p.k+1))); return a.p<=999&&b.q<=12?qd(x,Q(Math.pow(2,p.k))):null; },
  w:(x,p)=>W3_r07logic2(qd(x,Q(Math.pow(2,p.k))),[['the glow is passed on whole, not halved',x],['the glow is doubled at each link',qm(x,Q(Math.pow(2,p.k)))],['one round too few is counted',qd(x,Q(Math.pow(2,p.k-1)))],['one round too many is counted',qd(x,Q(Math.pow(2,p.k+1)))],['the glow is cut by a half for each round in all, not halved again',qd(x,Q(2*p.k))],['the glow is shared among the rounds and the word itself',qd(x,Q(p.k+1))],['the glow is halved once only',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' halved '+p.k+(p.k===1?' time':' times')+' = '+r});
/* weight: room adds the weights on sets that meet the claim; here belief plus the unplaced weight on the whole set */
nl('7·logic2.room',{cite:'the weight technique',mk:()=>({u:pick([1,2,3])}),
  say:(p,x,nm)=>'weights adding to 1 are shared among sets of possibilities; the weights on sets that lie inside a claim add to '+nm+' tenths, '+p.u+(p.u===1?' tenth is':' tenths are')+' unplaced on the whole set, and the rest sits on sets that share no member with the claim: give the claim’s room',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n+p.u<=9?Q(n+p.u,10):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W3_r07logic2(Q(n+p.u,10),[['the room is taken to be the belief',Q(n,10)],['only the unplaced weight is counted',Q(p.u,10)],['the room is taken as all that is not belief',Q(10-n,10)],['the room is taken to be 1',Q(1)]]); },
  ln:(x,p,r)=>'room = '+qs(x)+'/10 + '+p.u+'/10 = '+r});
sd('7·logic2.counts','7·logic2','counts of squares, members and tenths of weight',()=>pick([2,3,4,5,6,7,8,10,12,20]));
