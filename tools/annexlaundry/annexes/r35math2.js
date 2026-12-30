/* 35·math2 Is There Always Room for One More Guest? (sets and infinity, rung 35). Techniques: room-making, fraction-tree, endless-run,
   three-nearly, ball.
   No amount with a unit on the page, so no stations and no sources: number links only, on the rooms, fractions, balls and words it counts.
   Numbers from the page: n ↦ n + k, a coach's seat n ↦ 2n + 1, coach m seat n ↦ p(m + 1, n) with 35a2's pair listing
   p(i, j) = (i + j)(i + j + 1)/2 + j; the fraction tree a/b to a/(a + b) and (a + b)/b, next after x is 1/(2⌊x⌋ − x + 1);
   balls 10n − 9 to 10n in at stage n, ball k in from stage ⌈k/10⌉ to k; switches after 1, then half, quarter … minutes; the part
   set aside adds at most 2cε; words in a, A, b, B with no letter beside its undo.
   No link: the ball technique's doubling (five pieces) is a statement, not a count; its words are linked. */
//@nl
const W_r35math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r35math2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const T_r35math2=n=>n*(n+1)/2;
const CF_r35math2=x=>{ let a=x.p, b=x.q, s=0; while(b){ s+=Math.floor(a/b); [a,b]=[b,a%b]; } return s; };
/* room-making: n ↦ n + k frees rooms 0 to k − 1 */
nl('35·math2.shift',{cite:'the room-making technique',mk:()=>({k:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a full hotel has a room for every counting number from 0, and '+(p.k===1?'one guest arrives':p.k+' guests arrive')+'; every guest moves up by the number of newcomers at once: give the new room of the guest in room '+nm,
  f:(x,p)=>{ const n=wh(x); return n>0&&n<=990?Q(n+p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r35math2(Q(n+p.k),[['the guest is taken to stay put, the hotel being full',Q(n)],['the rooms are counted from 1, so one move too few',Q(n+p.k-1)],['the room is multiplied by the newcomers',Q(n*(p.k+1))],['each guest moves one room only',Q(n+1)]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.k+' = '+r});
/* room-making: a coach's seat n to the odd room 2n + 1 */
nl('35·math2.coach',{cite:'the room-making technique',mk:()=>({}),
  say:(p,x,nm)=>'a full hotel moves each guest from room n to room 2n, and a coach with a seat for each counting number takes the odd rooms, seat n to room 2n + 1; give the room for seat '+nm,
  f:x=>{ const n=wh(x); return n>0&&n<=499?Q(2*n+1):null; },
  w:x=>{ const n=wh(x); return W_r35math2(Q(2*n+1),[['the seat is sent to an even room, where an old guest now is',Q(2*n)],['the odd room below is taken',Q(2*n-1)],['the seat is sent one room up, as for one guest',Q(n+1)]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' + 1 = '+r});
/* room-making: a list of coaches, coach m seat n to p(m + 1, n) */
nl('35·math2.pair',{cite:'the room-making technique',mk:()=>({m:pick([0,1,2,3])}),
  say:(p,x,nm)=>'a full hotel takes a coach for every counting number: old guest n goes to room p(0, n) and seat n of coach m to room p(m + 1, n), where p(i, j) = (i + j)(i + j + 1)/2 + j; give the room for seat '+nm+' of coach '+p.m,
  f:(x,p)=>{ const n=wh(x); return n>0?G_r35math2(Q(T_r35math2(p.m+1+n)+n)):null; },
  w:(x,p)=>{ const n=wh(x), s=p.m+1+n; return W_r35math2(Q(T_r35math2(s)+n),[['the coach is not moved up past the old guests, p(m, n)',Q(T_r35math2(s-1)+n)],['the coach and the seat are swapped',Q(T_r35math2(s)+p.m+1)],['the + j is left off',Q(T_r35math2(s))]]); },
  ln:(x,p,r)=>'p('+(p.m+1)+', '+qs(x)+') = ('+(p.m+1)+' + '+qs(x)+')('+(p.m+2)+' + '+qs(x)+')/2 + '+qs(x)+' = '+r});
/* fraction-tree: the next fraction in the row-by-row list, 1/(2⌊x⌋ − x + 1) */
nl('35·math2.next',{cite:'the fraction-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'the fraction tree, read row by row from left to right, lists every positive fraction once, and the next after x is 1/(2⌊x⌋ − x + 1); give the fraction after '+nm,
  f:x=>{ if(!(x.p>0)) return null; const fl=Math.floor(x.p/x.q); return G_r35math2(qi(qa(Q(2*fl+1),qn(x)))); },
  w:x=>{ const fl=Math.floor(x.p/x.q), c=Math.ceil(x.p/x.q); return W_r35math2(qi(qa(Q(2*fl+1),qn(x))),[['the whole part is left out',qi(qa(Q(1),x))],['the whole part is rounded up',qi(qa(Q(2*c+1),qn(x)))],['the right child is given, not the next in the row',qa(x,Q(1))],['x is added, not taken away',qi(qa(Q(2*fl+1),x))]]); },
  ln:(x,p,r)=>'1/(2 · '+Math.floor(x.p/x.q)+' − '+qs(x)+' + 1) = '+r});
/* fraction-tree: the row of a fraction is the sum of its steps up to 1/1, the slow search for a common divisor */
nl('35·math2.row',{cite:'the fraction-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'in the fraction tree each a/b has children a/(a + b) and (a + b)/b, and 1/1 is row 0; climbing up takes the smaller part from the larger: give the row in which '+nm+' sits',
  f:x=>{ if(!(x.p>0)) return null; const s=CF_r35math2(x); return s>=2&&s<=40?Q(s-1):null; },
  w:x=>{ const s=CF_r35math2(x); return W_r35math2(Q(s-1),[['the steps up to 1/1 are counted with 1/1 as row 1',Q(s)],['numerator and denominator are added',Q(x.p+x.q)],['the numerator is taken as the row',Q(x.p)],['the denominator is taken as the row',Q(x.q)]]); },
  ln:(x,p,r)=>'subtract the smaller part from the larger down to 1/1: '+r+' steps'});
/* fraction-tree: the parent, (a − b)/b above 1 and a/(b − a) below */
nl('35·math2.parent',{cite:'the fraction-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'in the fraction tree each a/b has children a/(a + b), below 1, and (a + b)/b, above 1; give the parent of '+nm,
  f:x=>{ if(!(x.p>0)||x.p===x.q) return null; return G_r35math2(x.p>x.q?Q(x.p-x.q,x.q):Q(x.p,x.q-x.p)); },
  w:x=>{ const r=x.p>x.q?Q(x.p-x.q,x.q):Q(x.p,x.q-x.p); return W_r35math2(r,[['the left child is given, not the parent',Q(x.p,x.p+x.q)],['the right child is given, not the parent',Q(x.p+x.q,x.q)],['the fraction is turned over',Q(x.q,x.p)],['the smaller part is taken from the wrong side',x.p>x.q?Q(x.p,x.p-x.q):Q(x.q-x.p,x.q)]]); },
  ln:(x,p,r)=>(x.p>x.q?qs(x)+' is above 1: ('+x.p+' − '+x.q+')/'+x.q:qs(x)+' is below 1: '+x.p+'/('+x.q+' − '+x.p+')')+' = '+r});
/* endless-run: ball k is in from stage ⌈k/10⌉ to stage k */
nl('35·math2.stages',{cite:'the endless-run technique',mk:()=>({}),
  say:(p,x,nm)=>'at stage n a vase gets balls 10n − 9 to 10n and loses ball n; give at the end of how many stages ball '+nm+' is in the vase',
  f:x=>{ const k=wh(x); return k&&k>=3&&k<=999?Q(k-Math.ceil(k/10)+1):null; },
  w:x=>{ const k=wh(x), i=Math.ceil(k/10); return W_r35math2(Q(k-i+1),[['the stage it goes in is not counted',Q(k-i)],['the stages are counted from 0',Q(k-i+2)],['it is taken to be in from stage 1',Q(k)],['the stage it goes in is given',Q(i)]]); },
  ln:(x,p,r)=>'in from stage ⌈'+qs(x)+'/10⌉ = '+Math.ceil(wh(x)/10)+' to stage '+qs(x)+': '+qs(x)+' − '+Math.ceil(wh(x)/10)+' + 1 = '+r});
/* endless-run: on the halving clock the nth switch after the start comes at 2 − 1/2^(n − 1) minutes */
nl('35·math2.clock',{cite:'the endless-run technique',mk:()=>({}),
  say:(p,x,nm)=>'a lamp is switched on, then switched again after one minute, after half a minute more, a quarter more, and so on; give in minutes from the start when switch number '+nm+' after the start comes',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=4?Q(Math.pow(2,n)-1,Math.pow(2,n-1)):null; },
  w:x=>{ const n=wh(x), d=Math.pow(2,n-1); return W_r35math2(Q(2*d-1,d),[['only the last gap is given',Q(1,d)],['the end of the whole run is given',Q(2)],['one gap too many is added',Q(4*d-1,2*d)],['each switch is taken a minute apart',Q(n)]]); },
  ln:(x,p,r)=>'1 + 1/2 + … + 1/2^('+qs(x)+' − 1) = 2 − 1/2^('+qs(x)+' − 1) = '+r});
/* three-nearly: a list bounded by c, the part set aside of size ε adds at most 2cε to the totals */
nl('35·math2.aside',{cite:'the three-nearly technique',mk:()=>({e:pick([Q(1,2),Q(1,3),Q(1,4),Q(1,6)])}),
  say:(p,x,nm)=>'a list of functions bounded by '+nm+' settles at each point of a set of finite size, and on all but a part of size '+qs(p.e)+' it settles at once; give the most the part set aside can add to the gap between totals',
  f:(x,p)=>x.p>0?G_r35math2(qm(Q(2),qm(x,p.e))):null,
  w:(x,p)=>W_r35math2(qm(Q(2),qm(x,p.e)),[['only one function is bounded on the part, not two',qm(x,p.e)],['the size of the part is left out',qm(x,Q(2))],['the bound and the size are added',qa(x,p.e)]]),
  ln:(x,p,r)=>'2 · '+qs(x)+' · '+qs(p.e)+' = '+r});
/* ball: words in a, A, b, B never with a letter beside its undo, 4 · 3^(n − 1) of length n */
nl('35·math2.words',{cite:'the ball technique',mk:()=>({}),
  say:(p,x,nm)=>'twists of a globe are written as words in a, A, b, B, A undoing a and B undoing b, never with a letter beside its own undo; give how many words are '+nm+' letters long',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=6?Q(4*Math.pow(3,n-1)):null; },
  w:x=>{ const n=wh(x); return W_r35math2(Q(4*Math.pow(3,n-1)),[['letters beside their undo are not struck out',Q(Math.pow(4,n))],['only the words starting with a are counted',Q(Math.pow(3,n-1))],['every letter is given three choices, the first too',Q(Math.pow(3,n))]]); },
  ln:(x,p,r)=>'4 for the first letter, 3 for each after: 4 · 3^('+qs(x)+' − 1) = '+r});
sd('35·math2.rooms','35·math2','rooms, seats, fractions and stages',()=>pick([2,3,4,5,6,7,10,13,Q(3,2),Q(2,3),Q(3,5),Q(5,2),Q(4,3)]));
