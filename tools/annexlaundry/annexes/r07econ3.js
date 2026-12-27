/* 7·econ3 Can a Group Be Logical When Its Members Are? (economics, rung 7). Techniques: majority, reasons, losing-side, says,
   breaking-count, rise-safe, chain, who-counts. No amount with a unit on the page (well-being scores are bare numbers), so number
   links only. Numbers only from the page: majority, more for than against; a two-thirds rule; three wards of five, 3:2, 3:2, 0:5,
   6 yes and 9 no; two of three has breaking count 3, three of four has 4, safe with one option fewer; points for places 2, 1, 0,
   A 3 · 2 + 2 · 1 = 8; worlds 4 at 10, 4 more at 4 (total 56, average 7), 8 at 8, 400 at 1.
   No link: reasons, says and who-counts settle consistency and who is compared, with no amount to work on. */
//@nl
const W3_r07econ3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* majority: with n voting and none abstaining, “for” wins outright with more for than against */
nl('7·econ3.major',{cite:'the majority technique',mk:()=>({}),
  say:(p,x,nm)=>'a group of '+nm+' members decides by majority between two options, and every member is for or against; give the fewest “for” votes that win outright',
  f:x=>{ const n=wh(x); return n>0&&n>=5&&n<=999?Q(Math.floor(n/2)+1):null; },
  w:x=>{ const n=wh(x), r=Math.floor(n/2)+1; return W3_r07econ3(Q(r),[['half the group is taken to win, though equal counts tie',n%2===0?Q(n/2):null],['a two-thirds rule is used in place of majority',Q(Math.ceil(2*n/3))],['every member is taken to be needed',x],['half is rounded down and taken to win',n%2?Q((n-1)/2):null],['one more than half is taken, rounded up',Q(Math.ceil(n/2)+1)],['the votes against are given',Q(n-r)],['all but one are taken to be needed',Q(n-1)]]); },
  ln:(x,p,r)=>'more than half of '+qs(x)+': '+r});
/* majority: a two-thirds rule for “gate” lets “no gate” win with the rest, which is fewer than half */
nl('7·econ3.block',{cite:'the majority technique',mk:()=>({}),
  say:(p,x,nm)=>'a group of '+nm+' members, all voting, puts in a gate only with two thirds of the votes; give the fewest “against” votes that keep the gate out',
  f:x=>{ const n=wh(x); return n>0&&n>=5&&n<=999?Q(n-Math.ceil(2*n/3)+1):null; },
  w:x=>{ const n=wh(x), r=n-Math.ceil(2*n/3)+1; return W3_r07econ3(Q(r),[['a majority against is taken to be needed, as under plain majority',Q(Math.floor(n/2)+1)],['two thirds against is taken to be needed too',Q(Math.ceil(2*n/3))],['a third is taken, one vote short of blocking',Q(n-Math.ceil(2*n/3))],['the votes for the gate are given',Q(Math.ceil(2*n/3))],['every vote is taken to be needed for the gate, so one against is taken to keep it out',Q(1)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'for needs '+Math.ceil(2*n/3)+', so against needs '+qs(x)+' − '+Math.ceil(2*n/3)+' + 1 = '+r; }});
/* losing-side: w wards of five, each delegate following a 3 to 2 ward; a bare majority of wards carries the council */
nl('7·econ3.wards',{cite:'the losing-side technique',mk:()=>({}),
  say:(p,x,nm)=>'a council has '+nm+' delegates, one for each ward of five people, and each delegate follows her ward’s majority; give the fewest people voting yes that can carry the council, with 3 yes in each ward that says yes',
  f:x=>{ const w=wh(x); return w>0&&w>=3&&w%2===1&&w<=199?Q(3*(w+1)/2):null; },
  w:x=>{ const w=wh(x), h=(w+1)/2; return W3_r07econ3(Q(3*h),[['a majority of all the people is taken to be needed',Q(Math.floor(5*w/2)+1)],['every ward is taken to need a yes',Q(3*w)],['the yes wards are counted, not the people in them',Q(h)],['all five in each yes ward are counted',Q(5*h)]]); },
  ln:(x,p,r)=>{ const w=wh(x); return 'wards needed: '+((w+1)/2)+', 3 in each: 3 · '+((w+1)/2)+' = '+r; }});
/* breaking-count: “all but one of n” has breaking count n, so it is safe with up to n − 1 options */
nl('7·econ3.safe',{cite:'the breaking-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a club of '+nm+' members carries a choice when all but one agree, so its breaking count is '+nm+'; give the most options it can face with no circle leaving it nothing to choose',
  f:x=>{ const n=wh(x); return n>0&&n>=4&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r07econ3(Q(n-1),[['the breaking count itself is taken as safe',x],['the club is taken to be safe with two options only, as plain majority is',n-1===2?null:Q(2)],['one option more than the count is taken as safe',Q(n+1)],['half the members are taken as the count',n%2===0&&n/2!==n-1?Q(n/2):null]]); },
  ln:(x,p,r)=>'fewer options than '+qs(x)+': at most '+r});
/* rise-safe: points for places, 2 for first and 1 for second */
nl('7·econ3.points',{cite:'the rise-safe technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'among three options, '+nm+' voters rank A first and '+p.k+' rank it second, the rest last; points for places give 2 for first, 1 for second and 0 for last: give A’s points',
  f:(x,p)=>{ const n=wh(x); return n>0&&2*n+p.k<=999?Q(2*n+p.k):null; },
  w:(x,p)=>W3_r07econ3(Q(2*x.p+p.k),[['each first place is given 1 point, as a plain count',Q(x.p+p.k)],['the second places are left out',Q(2*x.p)],['places are scored 3, 2 and 1',Q(3*x.p+2*p.k)],['the second places are given 2 and the firsts 1',Q(x.p+2*p.k)]]),
  ln:(x,p,r)=>'2 · '+qs(x)+' + 1 · '+p.k+' = '+r});
/* chain: a harmless addition of m people at 4 to n people at 10; the average falls though no one is worse off */
nl('7·econ3.avg',{cite:'the chain technique',mk:()=>({m:pick([1,2,3,4,6])}),
  say:(p,x,nm)=>'a world has '+nm+' people each at well-being 10, and a harmless addition brings '+p.m+' more at 4, out of touch with them; give the new world’s average score',
  f:(x,p)=>{ const n=wh(x); if(!(n>0)||n>99) return null; const r=Q(10*n+4*p.m,n+p.m); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=x.p; return W3_r07econ3(Q(10*n+4*p.m,n+p.m),[['the two scores are averaged as if the groups were the same size',Q(7)],['the total is given, not the average',Q(10*n+4*p.m)],['the average is taken to stay, as no one is worse off',Q(10)],['the total is shared among the first people only',Q(10*n+4*p.m,n)]]); },
  ln:(x,p,r)=>'(10 · '+qs(x)+' + 4 · '+p.m+') ÷ ('+qs(x)+' + '+p.m+') = '+r});
/* chain: a world's total score is its people times their common score */
nl('7·econ3.total',{cite:'the chain technique',mk:()=>({s:pick([3,4,6,8,10])}),
  say:(p,x,nm)=>'a world has '+nm+' people, each at well-being '+p.s+'; give the world’s total score',
  f:(x,p)=>{ const n=wh(x); return n>0&&n*p.s<=999?Q(n*p.s):null; },
  w:(x,p)=>W3_r07econ3(Q(x.p*p.s),[['the average is given, not the total',Q(p.s)],['the people are counted, not their scores',x],['the score is added to the people',Q(x.p+p.s)]]),
  ln:(x,p,r)=>qs(x)+' · '+p.s+' = '+r});
sd('7·econ3.counts','7·econ3','members, wards and people',()=>pick([3,4,5,6,7,8,9,10,15,400]));
