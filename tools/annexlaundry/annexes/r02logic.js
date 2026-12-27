/* 2·logic How Do You Test How a Mind Reasons? (logic, rung 2: whole numbers only). Techniques: bad-card, hidden-choice,
   breaking-test, not-count, world-count, frame, control, false-belief, two-line. No amount with a unit on the page, so no stations
   and no sources: number links on the counts the page works with (cards face up, those tested who pass the controls, those bred).
   No link: hidden-choice, breaking-test, world-count, frame and control choose which cases or arms to try, and their number is not
   fixed by anything the page counts; not-count counts nots, but what a sentence says rests on where each not sits, not on how many. */
//@nl
/* bad-card: turn exactly the cards that could hold the bad row, those showing P and those showing not-Q */
nl('2·logic.cards',{cite:'the bad-card technique',mk:()=>({a:pick([1,2,3]),b:pick([1,2])}),
  say:(p,x,nm)=>'two-sided cards, '+nm+' of them, lie face up to test a rule “if P then Q”: '+p.a+' '+(p.a===1?'shows':'show')+' Q, '+p.b+' '+(p.b===1?'shows':'show')+' not-P, and each of the rest shows P or not-Q; give how many cards must be turned',
  f:(x,p)=>{ const n=wh(x), r=n===null?0:n-p.a-p.b; return n!==null&&r>=1&&n<=40&&r!==p.a+p.b&&n-p.b!==p.a+p.b?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:[['the cards showing Q are turned too, which tests the converse',Q(n-p.b)],['every card is turned',Q(n)],['the cards that cannot hold the bad row are the ones turned',Q(p.a+p.b)]]; },
  ln:(x,p,r)=>'turn the cards showing P or not-Q: '+qs(x)+' − '+p.a+' − '+p.b+' = '+r});
/* false-belief: only those who pass both control questions are scored on the belief question */
nl('2·logic.scored',{cite:'the false-belief technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'children, '+nm+' of them, take a false-belief test with its two control questions, where the thing really is and where it was first put, and '+p.k+' of them '+(p.k===1?'fails':'fail')+' a control question; give how many are scored on the belief question',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n-2*p.k>=1&&n!==3*p.k&&n<=40?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:[['every child is scored, the control questions ignored',Q(n)],['the children who fail a control question are the ones scored',Q(p.k)],['each child who fails is taken off once for each of the two control questions',Q(n-2*p.k)]]; },
  ln:(x,p,r)=>'score only those who pass the controls: '+qs(x)+' − '+p.k+' = '+r});
/* two-line: breed from the two ends of the test, the k best together and the k worst together */
nl('2·logic.bred',{cite:'the two-line technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a test is run on '+nm+' animals of one generation; the '+p.k+' that do best are bred together, and so are the '+p.k+' that do worst: give how many are not bred',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n-2*p.k>=1&&n!==3*p.k&&n!==4*p.k&&n<=60?Q(n-2*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:[['only one end of the test is taken off',Q(n-p.k)],['the animals bred are counted',Q(2*p.k)],['every animal is taken to breed, the middle too, so none is left out',Q(0)]]; },
  ln:(x,p,r)=>'two ends of '+p.k+' each are bred: '+qs(x)+' − '+p.k+' − '+p.k+' = '+r});
sd('2·logic.counts','2·logic','cards, children and animals tested',()=>pick([6,8,9,10,12,14,15,16,20]));
