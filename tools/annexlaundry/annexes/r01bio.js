/* 1·bio How Do You Rule Out a Diagnosis? (biology, rung 1: whole numbers only). Techniques: strike, settling, pattern, tag, or,
   halving, loop, mixing, one-step. No amount with a unit on the page, so no stations and no sources: number links on the counts the
   page works with (candidates struck from a sieve, exits of a tag card, questions of a tree, suspects halved by questions).
   Numbers only from the page: a tag card of 5 checks and 6 exits; a tree of 4 questions; 3 questions telling apart 8 muscles.
   No link: settling (a sign gives its cause and strikes none), pattern (an and of readings, true or false), loop, mixing and
   one-step (each places a fault from a pair of yes-or-no answers) work on true and false, not on numbers. */
//@nl
/* strike: candidates from a sieve, less those closed by absent findings, are the options left */
nl('1·bio.strike',{cite:'the strike technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a sieve gives '+nm+' candidate causes, written as options of one or, and absent findings clash with the rules of '+p.k+' of them; give how many options are left',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k+1&&n<=40&&n-p.k!==p.k?Q(n-p.k):null; },
  w:(x,p)=>[['the closed options are counted, not the ones left',Q(p.k)],['an absent finding is taken to close nothing',x],['the closed options are added to the list',Q(x.p+p.k)]],
  ln:(x,p,r)=>'options left = '+qs(x)+' − '+p.k+' = '+r});
/* halving: each question strikes half of the suspects still standing; two questions leave a quarter */
nl('1·bio.halve',{cite:'the halving technique',mk:()=>({}),
  say:(p,x,nm)=>nm+' suspects are standing, and two yes-or-no questions are asked, each chosen so that either answer strikes half of the suspects still standing; give how many are left after both',
  f:x=>{ const n=wh(x); return n!==null&&n>=8&&n<=64&&n%4===0?Q(n/4):null; },
  w:x=>[['only the first question is used to halve',Q(x.p/2)],['each question is taken to strike one suspect',Q(x.p-2)],['the doubling of the rows is used the wrong way round',Q(x.p*4)]],
  ln:(x,p,r)=>qs(x)+' ÷ 2 ÷ 2 = '+r});
/* halving: each question added doubles the suspects a list of questions can tell apart */
nl('1·bio.double',{cite:'the halving technique',mk:()=>({}),
  say:(p,x,nm)=>'a list of yes-or-no questions, each halving the suspects, can tell apart '+nm+' suspects; give how many it can tell apart with one more such question',
  f:x=>{ const n=wh(x); return [4,8,16,32].includes(n)?Q(2*n):null; },
  w:x=>[['a new question is taken to add one suspect',Q(x.p+1)],['the two answers of the new question are added on',Q(x.p+2)],['a new question is taken to tell no more apart',x]],
  ln:(x,p,r)=>'each question added doubles: '+qs(x)+' × 2 = '+r});
/* tag: a run of n yes-or-no checks, each with one exit and the last with two, has n + 1 exits, and each person reaches one */
nl('1·bio.tag',{cite:'the tag technique',mk:()=>({}),
  say:(p,x,nm)=>'a tag card is a fixed run of '+nm+' yes-or-no checks in order, each with one exit, and the last check with an exit for each answer; give how many exits the card has',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=12?Q(n+1):null; },
  w:x=>[['the last check’s second exit is forgotten',x],['each check is taken to have two exits of its own',Q(2*x.p)],['each person gets one tag, so one exit is counted',Q(1)]],
  ln:(x,p,r)=>'one exit for each check and one more at the last: '+qs(x)+' + 1 = '+r});
/* or: in a tree whose every yes gives the same answer, the first yes settles it; the questions after it need not be asked */
nl('1·bio.firstyes',{cite:'the or technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a tree asks '+nm+' yes-or-no questions in a fixed order, and every yes gives the same answer; the first yes comes at question '+p.k+'; give how many questions are left unasked',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=20&&n-p.k!==p.k?Q(n-p.k):null; },
  w:(x,p)=>[['the questions asked are counted, not the ones saved',Q(p.k)],['the rest are asked anyway, so none is saved',Q(0)],['the question that gave the yes is counted as saved too',Q(x.p-p.k+1)]],
  ln:(x,p,r)=>'unasked = '+qs(x)+' − '+p.k+' = '+r});
sd('1·bio.counts','1·bio','counts of causes, checks, questions and suspects',()=>pick([4,5,6,7,8,8,9,10,12,16,16,32]));
