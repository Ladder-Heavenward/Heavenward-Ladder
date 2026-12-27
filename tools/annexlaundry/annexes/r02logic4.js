/* 2·logic4 How Do You Track Down a Cause? (propositional logic, rung 2: whole numbers only). Techniques: strike, bundle, rival-story,
   sorting, why-chain, tree, cloud, loop. No amount with a unit on the page, so no stations and no sources: number links only, on the
   counts the page works with. Numbers only from the page: four rival stories to each claim; a tally sheet sorted by fault kind (12, 4, 2, 1);
   a chain of five whys gives six lines; a loop of four steps, plan, do, check, act.
   No link: the bundle technique (an or of ands), the tree technique (boxes linked by ifs) and the cloud technique (a clash and its
   assumptions) work on true and false and on which box leads where, not on amounts. */
//@nl
/* strike: factors missing from some case with the effect are struck as not needed; the rest survive as candidates */
nl('2·logic4.left',{cite:'the strike technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a table of cases lists '+nm+' factors, and '+p.k+' of them are missing from some case with the effect; strike them and give how many factors survive as candidates for needed',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k+1&&n<=40&&n-p.k!==p.k&&n-p.k+1!==p.k?Q(n-p.k):null; },
  w:(x,p)=>[['no factor is struck, since each was there in some case',x],['the struck factors are counted instead',Q(p.k)],['the effect’s own column is counted as a factor',Q(x.p-p.k+1)]],
  ln:(x,p,r)=>'factors left = '+qs(x)+' − '+p.k+' = '+r});
/* rival-story: each claim that A causes B gets four rival stories, each with its telling case */
nl('2·logic4.rivals',{cite:'the rival-story technique',mk:()=>({}),
  say:(p,x,nm)=>'there are '+nm+' claims that one thing causes another; for each, the rival stories are the wrong way round, a third cause, one cause of many and a low point chosen, each with its telling case; give how many telling cases to look for',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=60?Q(4*n):null; },
  w:x=>[['one telling case is sought for each claim',x],['four cases are sought in all, not four for each claim',qa(x,Q(4))],['the claim itself is counted as a fifth story',qm(x,Q(5))]],
  ln:(x,p,r)=>'four rival stories to each claim: '+qs(x)+' × 4 = '+r});
/* sorting: tally by fault kind and take the largest kind first; the rest of the tally lies in the other kinds */
nl('2·logic4.rest',{cite:'the sorting technique',mk:()=>({k:pick([4,5,6,8,12])}),
  say:(p,x,nm)=>'a tally sheet holds '+nm+' marks in all, and the largest fault kind, the one taken first, has '+p.k+' of them; give how many marks lie in the other kinds',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=200&&n-p.k!==p.k?Q(n-p.k):null; },
  w:(x,p)=>[['the largest kind is added again, not taken away',qa(x,Q(p.k))],['the largest kind is given',Q(p.k)],['the whole tally is given',x]],
  ln:(x,p,r)=>'other kinds = '+qs(x)+' − '+p.k+' = '+r});
/* why-chain: n whys from the fault give n answers, so the chain has n + 1 lines with the fault */
nl('2·logic4.whys',{cite:'the why-chain technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain asks why '+nm+' times, starting from the fault, and writes one answer each time; give how many lines the chain has, the fault included',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(n+1):null; },
  w:x=>[['the fault is left out',x],['the last answer is left out as well as the fault',qsub(x,Q(1))],['each why and each answer is written as a line of its own',qm(x,Q(2))]],
  ln:(x,p,r)=>'one line for the fault and one for each answer: 1 + '+qs(x)+' = '+r});
/* loop: each fix is tested in one loop of four steps, plan, do, check, act */
nl('2·logic4.loop',{cite:'the loop technique',mk:()=>({}),
  say:(p,x,nm)=>'there are '+nm+' fixes, each tested in its own loop of plan, do, check and act; give how many steps are taken',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=50?Q(4*n):null; },
  w:x=>[['four steps are taken once for all the fixes',qa(x,Q(4))],['each fix is taken as one step',x],['the act step is left out',qm(x,Q(3))]],
  ln:(x,p,r)=>'four steps a loop: '+qs(x)+' × 4 = '+r});
sd('2·logic4.counts','2·logic4','factors, claims, fixes and tallies',()=>pick([3,4,5,6,8,10,12,19]));
