/* 6·econ3 How Do You Cut a Cake So Nobody Envies Anyone? (economics, rung 6: fractions). Techniques: divide-and-choose,
   middle-split, trimming, one-divider, moving-knife, halving, trim-and-pick, chore, owed-share, best-worst-pile, envy-circle,
   set-aside, undercut, umpire, testing. No amount with a unit on the page (the cake, plot and chores are counted by each person's
   own count), so number links only, on the counts the page works: a fair-count share 1/n; owed two thirds, cut in 3, take 2;
   trimming asks n + (n − 1) + … + 2 (8: 35); halving asks n a round, 8 · 3 = 24, 16 · 4 = 64 (asked from the rounds, so any count of rounds fits); marks at 1/2 and 5/8, a middle of
   1/8, Randy 1/2 + 1/16; rest at least 1 − 1/n, a third of it 1/n.
   No link: one-divider, trim-and-pick, envy-circle, set-aside, undercut and umpire decide who takes which piece, not an amount;
   best-worst-pile needs a whole list of item counts; the testing technique builds cases; the moving knife and the chore rule give
   the same 1/n as the fair-count link. */
//@nl
const W_r06econ3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* divide-and-choose and its kin: a fair-count share is 1/n of the whole, by the person's own count */
nl('6·econ3.fair',{cite:'the divide-and-choose technique',mk:()=>({}),
  say:(p,x,nm)=>'a cake is shared among '+nm+' people, each counting it her own way; give the least share of the whole, by her own count, that is a fair-count share',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(1,n):null; },
  w:x=>{ const n=wh(x); return W_r06econ3(Q(1,n),[['the person sharing is left out of the count',Q(1,n-1)],['a half is taken as fair for any number',Q(1,2)],['the others’ shares are given, not hers',Q(n-1,n)],['one more is counted, for the cutter',Q(1,n+1)]]); },
  ln:(x,p,r)=>'1 ÷ '+qs(x)+' = '+r});
/* trimming: after the first piece goes, each of the others counts the rest as at least (n − 1)/n */
nl('6·econ3.rest',{cite:'the trimming technique',mk:()=>({}),
  say:(p,x,nm)=>'a cake is shared among '+nm+' people by the trimming rule, and the last to trim takes the first piece; give the least share of the whole that each person left counts the rest as worth, by her own count',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=12?Q(n-1,n):null; },
  w:x=>{ const n=wh(x); return W_r06econ3(Q(n-1,n),[['the piece taken is given, not the rest',Q(1,n)],['the rest is taken as a share each of those left, one over one fewer',Q(1,n-1)],['the rest is taken to be the whole cake, as if nothing had gone',1]]); },
  ln:(x,p,r)=>'1 − 1/'+qs(x)+' = '+r});
/* trimming: the asks are n + (n − 1) + … + 2 */
nl('6·econ3.trimasks',{cite:'the trimming technique',mk:()=>({}),
  say:(p,x,nm)=>'a cake is shared among '+nm+' people by the trimming rule, each round asking each person still in once, until the last two share by divide and choose; give the asks in all',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=40?Q(n*(n+1)/2-1):null; },
  w:x=>{ const n=wh(x); return W_r06econ3(Q(n*(n+1)/2-1),[['a last round of one person is counted too',n*(n+1)/2],['every round is taken to ask all of them',n*(n-1)],['the doubled sum is not halved',n*(n+1)-2],['the first round is left out',n*(n+1)/2-1-n]]); },
  ln:(x,p,r)=>qs(x)+' + '+(wh(x)-1)+' + … + 2 = '+qs(x)+' · '+(wh(x)+1)+' ÷ 2 − 1 = '+r});
/* halving: with 2ʳ people, r rounds of one ask for each person: r · 2ʳ asks */
nl('6·econ3.halfasks',{cite:'the halving technique',mk:()=>({}),
  say:(p,x,nm)=>'a cake is shared by the halving rule among a number of people that is a power of two, and it takes '+nm+' rounds of halving until each part has one person, everyone marking once a round; give the asks in all',
  f:x=>{ const r=wh(x); return r&&r>=2&&r<=6?Q(r*Math.pow(2,r)):null; },
  w:x=>{ const r=wh(x), n=Math.pow(2,r); return W_r06econ3(Q(r*n),[['each person is taken to be asked once in all',n],['each round is taken to ask only half the people',r*n/2],['one round too many is counted',(r+1)*n],['the trimming count is used',n*(n+1)/2-1]]); },
  ln:(x,p,r)=>qs(x)+' rounds of '+Math.pow(2,wh(x))+' people: '+qs(x)+' · '+Math.pow(2,wh(x))+' = '+r});
/* middle-split: the left marker, counting by length, takes up to his halfway mark and half the middle stretch */
nl('6·econ3.middle',{cite:'the middle-split technique',mk:()=>({}),
  say:(p,x,nm)=>'two people mark where each counts a cake in half, and the stretch between the marks is '+nm+' of the length; the one with the left mark counts by length: give the share he ends with, by his count',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(1,2))) return null; const r=qa(Q(1,2),qm(x,Q(1,2))); return r.q<=12?r:null; },
  w:x=>W_r06econ3(qa(Q(1,2),qm(x,Q(1,2))),[['the whole middle goes to him',qa(Q(1,2),x)],['the middle is left out',Q(1,2)],['only his half of the middle is given',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>'1/2 + 1/2 · '+qs(x)+' = '+r});
/* owed-share: shares owed in the ratio a to b: treat each as that many people; the first is owed a/(a + b) */
nl('6·econ3.owed',{cite:'the owed-share technique',mk:()=>({b:pick([1,1,2,3])}),
  say:(p,x,nm)=>'two people are owed shares of a cake in the ratio '+nm+' to '+p.b+'; each is treated as that many people: give the share the first is owed',
  f:(x,p)=>{ const a=wh(x); if(!a||a<1||a>11) return null; const r=Q(a,a+p.b); return r.q<=12&&r.q>1?r:null; },
  w:(x,p)=>{ const a=wh(x); return W_r06econ3(Q(a,a+p.b),[['the ratio is read as the share',Q(a,p.b)],['the second person’s share is given',Q(p.b,a+p.b)],['the stand-ins are taken as one person each',Q(1,2)],['one over the first count is given',Q(1,a)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+p.b+') = '+r});
sd('6·econ3.people','6·econ3','people sharing and parts of a cake',()=>pick([pick([2,3,4,5,6,8,10]),pick([2,3,4,5,6]),pick([Q(1,8),Q(1,6),Q(1,4),Q(1,3),Q(1,5)])]));
