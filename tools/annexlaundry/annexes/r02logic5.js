/* 2·logic5 How Is a Speech Built? (proof and deduction, rung 2: whole numbers only). Techniques: pull, finding, arrangement, mode,
   pattern, five-term, exercise, places. No amount with a unit on the page, so no stations and no sources: number links only, on the
   counts the page works with. Numbers only from the page: five questions on the finding list; six parts of a case; four modes;
   A B B A and A B C B A; five terms and a lean as an ordered pair; a walk of stops walked backwards.
   No link: the pull technique (tagging each sentence standing, feeling or reason) and the exercise technique (graded steps) sort
   sentences and tasks; they give no count beyond what the other links carry. */
//@nl
/* finding: each claim is run through the five questions, one argument from each */
nl('2·logic5.finding',{cite:'the finding technique',mk:()=>({}),
  say:(p,x,nm)=>'each of '+nm+' claims is run through the finding list, what it is, what it is like or unlike, what causes it, what surrounds it and who says so, with one argument from each question; give how many arguments are written',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=60?Q(5*n):null; },
  w:x=>[['the five questions are run once for all the claims',qa(x,Q(5))],['one argument is written for each claim',x],['one question is dropped from the list',qm(x,Q(4))]],
  ln:(x,p,r)=>'five arguments a claim: '+qs(x)+' × 5 = '+r});
/* arrangement: a case has six fixed parts */
nl('2·logic5.parts',{cite:'the arrangement technique',mk:()=>({}),
  say:(p,x,nm)=>'each of '+nm+' speeches is laid out as a case in its fixed parts, opening, facts, division, proof, answers and close; give how many parts are written in all',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=60?Q(6*n):null; },
  w:x=>[['the five parts of a letter of request are used',qm(x,Q(5))],['the six parts are counted once for all the speeches',qa(x,Q(6))],['each speech is taken as one part',x]],
  ln:(x,p,r)=>'six parts a speech: '+qs(x)+' × 6 = '+r});
/* mode: rewriting a passage into each of the other three modes */
nl('2·logic5.modes',{cite:'the mode technique',mk:()=>({}),
  say:(p,x,nm)=>'each of '+nm+' passages is rewritten in each of the other modes, keeping the content and changing the link; give how many rewritten passages there are',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=60?Q(3*n):null; },
  w:x=>[['all four modes are counted, the passage’s own too',qm(x,Q(4))],['three rewrites are counted once for all the passages',qa(x,Q(3))],['each passage is taken to need one rewrite',x]],
  ln:(x,p,r)=>'the other three modes for each: '+qs(x)+' × 3 = '+r});
/* pattern: a passage that turns at its middle, A B C B A */
nl('2·logic5.mirror',{cite:'the pattern technique',mk:()=>({}),
  say:(p,x,nm)=>'a passage mirrors round its middle: '+nm+' terms lead up to the turn, the turn is one term, and the terms then come back in reverse order; give how many places the whole pattern has',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(2*n+1):null; },
  w:x=>[['the turn is left out, as in a plain mirror',qm(x,Q(2))],['the way back is left out',qa(x,Q(1))],['the turn is said twice, once on each side',qa(qm(x,Q(2)),Q(2))]],
  ln:(x,p,r)=>'terms out, the turn, terms back: '+qs(x)+' + 1 + '+qs(x)+' = '+r});
/* five-term: a lean is a pair of two different terms in order, so scene behind act is not act behind scene */
nl('2·logic5.leans',{cite:'the five-term technique',mk:()=>({}),
  say:(p,x,nm)=>'an account is read by a list of '+nm+' terms, and its lean is a pair of two different terms in order, the first behind the second; give how many leans there can be',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=8?Q(n*(n-1)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:[['a term is paired with itself as well',Q(n*n)],['the order is ignored, so scene behind act is taken as act behind scene',Q(n*(n-1)/2)],['each term alone is taken as a lean',Q(n)]]; },
  ln:(x,p,r)=>'first term, then a different second: '+qs(x)+' × ('+qs(x)+' − 1) = '+r});
/* places: a memory walk can be walked backwards and every point is still in its place */
nl('2·logic5.back',{cite:'the places technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a memory walk has '+nm+' stops, one point at each; it is walked backwards from the last stop; give at which stop, counting along the backward walk, the point placed at stop '+p.k+' is met',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=30&&n!==2*p.k-1&&n!==2*p.k?Q(n-p.k+1):null; },
  w:(x,p)=>[['the order is taken as unchanged by walking backwards',Q(p.k)],['the last stop is counted as nought',Q(x.p-p.k)],['every stop is taken to be walked through first',x]],
  ln:(x,p,r)=>'from the back: '+qs(x)+' − '+p.k+' + 1 = '+r});
sd('2·logic5.counts','2·logic5','claims, speeches, passages and stops',()=>pick([2,3,4,5,6,8]));
