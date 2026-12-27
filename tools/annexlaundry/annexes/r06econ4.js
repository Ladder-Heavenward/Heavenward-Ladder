/* 6·econ4 Who Wins When Every Pair Is Compared? (economics, rung 6: fractions). Techniques: win-count, worst-defeat, lock-in,
   strongest-chain, agreement, swap-count, top-group, grade, middle-grade, test, criteria, banked-vote, passed-vote, time-sharing,
   shortfall, rotation, receipt. No amount with a unit on the page (members, ballots and options are counts), so number links only, on
   the counts the page works: 20 members, A over B 13 to 7; four options, 3 · 2 · 1 = 6 rankings to score; a bank of two extra votes,
   no 4 + 8 = 12; three chess and one dance member, three quarters to chess; three printings, a third first each; X's marks = votes +
   members, 5 marks from 3 members and 2 votes; a chain of wins as strong as its weakest link.
   No link: worst-defeat, lock-in, top-group, swap-count and the tests pick an option or a ranking, not an amount; grade and
   middle-grade need a whole table of grades; the shortfall factor is found over all fitting worths. */
//@nl
const W_r06econ4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* win-count: the pair table of n options has n(n − 1)/2 pairs */
nl('6·econ4.pairs',{cite:'the win-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a club ranks '+nm+' options and builds the pair table; give how many pairs of options it lists',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=40?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r06econ4(Q(n*(n-1)/2),[['each pair is counted both ways round',n*(n-1)],['each option is paired with itself too',n*(n+1)/2],['the options are squared',n*n]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* win-count: with every member ranking two options, those ranking Y over X are the members less those ranking X over Y */
nl('6·econ4.other',{cite:'the win-count technique',mk:()=>({a:pick([5,7,8,12,13,15])}),
  say:(p,x,nm)=>'each of '+nm+' members ranks every option, and '+p.a+' of them rank X above Y; give how many rank Y above X in the pair table',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.a&&n<=999?Q(n-p.a):null; },
  w:(x,p)=>{ const n=wh(x); return W_r06econ4(Q(n-p.a),[['the count for X over Y is given again',p.a],['the members are given',n],['the two counts are added',n+p.a]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.a+' = '+r});
/* agreement: with n options open there are n! rankings to score; with one option last on every ballot, (n − 1)! */
nl('6·econ4.rankings',{cite:'the agreement technique',mk:()=>({last:pick([0,1])}),
  say:(p,x,nm)=>p.last?'a club ranks '+nm+' options, and one of them is last on every ballot, so only the order of the rest is open; give how many rankings the agreement technique must score':'a club ranks '+nm+' options and the order of all of them is open; give how many rankings the agreement technique must score',
  f:(x,p)=>{ const n=wh(x), m=n-p.last; if(!n||n<3||m>6) return null; let f=1; for(let i=2;i<=m;i++) f*=i; return Q(f); },
  w:(x,p)=>{ const n=wh(x), m=n-p.last; let f=1; for(let i=2;i<=m;i++) f*=i; return W_r06econ4(Q(f),[['the pairs are counted, not the rankings',m*(m-1)/2],['the options are squared',m*m],['the factorial stops one short',f/m],[p.last?'the option that is always last is arranged too':'one more option is arranged than there are',f*(m+1)],['each option is taken to be first once',m]]); },
  ln:(x,p,r)=>{ const m=wh(x)-p.last; return (p.last?'('+qs(x)+' − 1)! = '+m+'!':qs(x)+'!')+' = '+r; }});
/* strongest-chain: a chain of two wins is as strong as its weaker link */
nl('6·econ4.chain',{cite:'the strongest-chain technique',mk:()=>({b:pick([12,13,15,9,11])}),
  say:(p,x,nm)=>'one option beats a second by '+nm+' votes and the second beats a third by '+p.b+'; give the strength of the chain from the first to the third',
  f:(x,p)=>{ const a=wh(x); return a&&a>=2&&a!==p.b&&a<=999?Q(Math.min(a,p.b)):null; },
  w:(x,p)=>{ const a=wh(x); return W_r06econ4(Q(Math.min(a,p.b)),[['the chain is taken as strong as its best link',Math.max(a,p.b)],['the links are added',a+p.b],['the first link alone is used',a],['the second link alone is used',p.b]]); },
  ln:(x,p,r)=>'the weaker of '+qs(x)+' and '+p.b+' = '+r});
/* banked-vote: a group of g members, each with one vote and a bank of b extras, all on one question */
nl('6·econ4.bank',{cite:'the banked-vote technique',mk:()=>({b:pick([1,2,2,3])}),
  say:(p,x,nm)=>'a group of '+nm+' members each have one vote on a question and a bank of '+p.b+' extra vote'+(p.b===1?'':'s')+', and all of them spend the whole bank on it; give the group’s votes on that question',
  f:(x,p)=>{ const g=wh(x); return g&&g>=2&&g*(1+p.b)<=999?Q(g*(1+p.b)):null; },
  w:(x,p)=>{ const g=wh(x); return W_r06econ4(Q(g*(1+p.b)),[['the banks are counted, not the votes',g*p.b],['the bank is taken as shared by the group',g+p.b],['the members’ own votes are counted once in all',g*p.b+1],['the bank is left out',g]]); },
  ln:(x,p,r)=>qs(x)+' · (1 + '+p.b+') = '+r});
/* time-sharing: each member an equal part to spend on what she ticked: c chess-only members of c + d get c/(c + d) */
nl('6·econ4.time',{cite:'the time-sharing technique',mk:()=>({d:pick([1,1,2,3])}),
  say:(p,x,nm)=>'a club shares its hall’s evenings by tick ballots: '+nm+' members tick only chess and '+p.d+' only dance, and each member gets an equal part of the time to spend on what she ticked; give chess’s share of the time',
  f:(x,p)=>{ const c=wh(x); if(!c||c<2||c+p.d>12) return null; return Q(c,c+p.d); },
  w:(x,p)=>{ const c=wh(x); return W_r06econ4(Q(c,c+p.d),[['every evening goes to the most ticked',c>p.d?1:null],['the members’ counts are read as the share',Q(c,p.d)],['dance’s share is given',Q(p.d,c+p.d)],['the two activities are given half each',Q(1,2)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+p.d+') = '+r});
/* rotation: ballots printed in equal numbers in the n orders of a rotation square: each option first on a share 1/n */
nl('6·econ4.rotate',{cite:'the rotation technique',mk:()=>({n:pick([3,3,4,5])}),
  say:(p,x,nm)=>'a club prints '+nm+' tick ballots in equal numbers in the '+p.n+' orders of a rotation square of its '+p.n+' options; give how many ballots name a given option first',
  f:(x,p)=>{ const b=wh(x); return b&&b%p.n===0&&b>=p.n*2&&b<=999?Q(b/p.n):null; },
  w:(x,p)=>{ const b=wh(x); return W_r06econ4(Q(b/p.n),[['the option is taken to be first on every ballot',b],['the option is taken to be first in all but one printing',b*(p.n-1)/p.n],['the ballots are shared among one more printing than there are options',b%(p.n+1)===0?b/(p.n+1):null],['the printings are counted, not the ballots',p.n]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* receipt: each member marks her choice on two of three ballots and every other option on one, so an option's marks are its votes plus the members */
nl('6·econ4.receipt',{cite:'the receipt technique',mk:()=>({v:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'each of '+nm+' members marks her choice on two of three ballots and every other option on one, and '+p.v+' of them '+(p.v===1?'votes':'vote')+' for option X; give the marks X gets in all',
  f:(x,p)=>{ const m=wh(x); return m&&m>p.v&&m+p.v<=999?Q(m+p.v):null; },
  w:(x,p)=>{ const m=wh(x); return W_r06econ4(Q(m+p.v),[['only the voters’ marks are counted, two each',2*p.v],['each member is taken to mark X once, the votes forgotten',m],['each vote is taken to add two marks on top of the members',m+2*p.v],['all three ballots of every member are counted',3*m]]); },
  ln:(x,p,r)=>p.v+' + '+qs(x)+' = '+r});
sd('6·econ4.counts','6·econ4','members, options, margins and marks',()=>pick([pick([3,4,5,6]),pick([9,12,20,30,60]),pick([7,9,11,14,16]),pick([4,6,10])]));
