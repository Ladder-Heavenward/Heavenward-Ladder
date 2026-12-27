/* 3·logic Who Knows What, and When? (logic, rung 3: whole numbers, adding and taking away). Techniques: strike-worlds, leaning-check,
   scope, inside-knows, unsayable, test-and-answer, least-change, front-taking. No amount with a unit on the page, so no stations and no
   sources: number links only, on the counts the page works with (four worlds struck to one; three days struck back from the last;
   three beliefs, two struck to take one out; words that fit a crossword gap struck to one).
   No link: scope, inside-knows and unsayable work on where a must, a some or a believes stands, not on numbers; front-taking tests an
   if by what follows, a yes or a no. */
//@nl
const W3_r03logic=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* strike-worlds: an announcement strikes the worlds where it is false, and “I do not know” strikes the worlds where the speaker would have known */
nl('3·logic.strike',{cite:'the strike-worlds technique',mk:()=>({k:pick([1,2,3]),dk:pick([0,1])}),
  say:(p,x,nm)=>p.dk?'of '+nm+' worlds still standing, a speaker would have known the answer in '+p.k+' of them; the speaker says “I do not know”: give how many worlds are left'
    :'a person cannot tell apart '+nm+' worlds, and an announcement is false in '+p.k+' of them; give how many worlds are left once it is made',
  f:(x,p)=>{ const n=wh(x); return n>0&&n>p.k&&n<=40?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r03logic(Q(n-p.k),[p.dk?['“I do not know” is taken to tell nothing',n]:['the announcement is taken to strike nothing',n],['the struck worlds are counted instead',p.k],['the struck worlds are added on',n+p.k],['only one world is taken to be left',1]]); },
  ln:(x,p,r)=>'worlds left = '+qs(x)+' − '+p.k+' = '+r});
/* leaning-check: striking day by day back from the last, each strike leans on every strike after it */
nl('3·logic.lean',{cite:'the leaning-check technique',mk:()=>({}),
  say:(p,x,nm)=>'a day-by-day striking runs back from the last of '+nm+' days, each strike leaning on the strikes of the days after it; give how many other strikes the strike of the first day leans on',
  f:x=>{ const n=wh(x); return n>0&&n>=3&&n<=30?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r03logic(Q(n-1),[['the strike is counted as leaning on itself',n],['only the strike of the next day is counted',1],['the strike is taken to lean on the promise alone',0]]); },
  ln:(x,p,r)=>'strikes of the later days = '+qs(x)+' − 1 = '+r});
/* least-change: to take out a belief, strike it and one of the beliefs it is worked out from, then add the fact */
nl('3·logic.least',{cite:'the least-change technique',mk:()=>({}),
  say:(p,x,nm)=>'a set of '+nm+' beliefs works out S from F and “if F then S”; a new fact denies S, and the least change strikes S and the if, keeps F, and adds the fact: give how many beliefs are held after',
  f:x=>{ const n=wh(x); return n>0&&n>=3&&n<=40?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r03logic(Q(n-1),[['only S is struck before the fact is added',n],['the fact is never added',n-2],['the fact is added and nothing is struck',n+1],['S, F and the if are all struck',n-2]]); },
  ln:(x,p,r)=>qs(x)+' − 2 struck + 1 added = '+r});
/* test-and-answer: the test strikes the words that do not fit, and the answer is known when one is left */
nl('3·logic.test',{cite:'the test-and-answer technique',mk:()=>({}),
  say:(p,x,nm)=>'the count of words that fit the squares of a crossword gap is '+nm+', and the test, the crossing letters, leaves exactly one; give how many words the test struck',
  f:x=>{ const n=wh(x); return n>0&&n>=3&&n<=60?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r03logic(Q(n-1),[['the word left is counted as struck too',n],['the word left is given, not the words struck',1],['the word left is taken off twice',n-2]]); },
  ln:(x,p,r)=>'words struck = '+qs(x)+' − 1 = '+r});
sd('3·logic.counts','3·logic','counts of worlds, days and beliefs',()=>pick([3,4,4,5,6,7,8,10,12]));
