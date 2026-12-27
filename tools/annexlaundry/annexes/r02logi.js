/* 2·logi How Do Two Questions Sort a Pile? (logistics, rung 2: whole numbers only). Techniques: four-box, answer, frame,
   futures, ring, gap, two-grade, outrank, impact. No amount with a unit on the page, so no stations and no sources: number links
   on the counts the page works with (answers crossed into boxes, A marks in a who-does-what grid, the gap, options left to weigh).
   No link: the frame technique reads a fixed four rows as a chain of ifs; the futures and impact techniques cross two lists as the
   four-box link already does; the ring technique follows a relation whose size the page does not fix; the two-grade technique
   keeps a pair of grades and forbids folding them into a number. */
//@nl
/* four-box: two separate questions, a answers and b answers, cross into a × b boxes (2i8) */
nl('2·logi.boxes',{cite:'the four-box technique',mk:()=>({b:pick([2,3])}),
  say:(p,x,nm)=>'one question asked of every item has '+nm+' answers, and a second, separate question has '+p.b+'; their answers cross into a grid: give how many boxes it has',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=2&&a<=10&&a*p.b!==a+p.b?Q(a*p.b):null; },
  w:(x,p)=>{ const a=wh(x); return a===null?[]:[['the answers are added, not crossed',Q(a+p.b)],['only the first question’s answers are counted',Q(a)],['the two headings are counted as boxes too',Q((a+1)*(p.b+1))]]; },
  ln:(x,p,r)=>'each answer of one with each of the other: '+qs(x)+' × '+p.b+' = '+r});
/* answer: every task has exactly one person who answers for it, so a right grid holds one A to a row */
nl('2·logi.amarks',{cite:'the answer technique',mk:()=>({k:pick([3,4,5])}),
  say:(p,x,nm)=>'a who-does-what grid has a row for each of '+nm+' tasks and a column for each of '+p.k+' people; give how many A marks it holds when it is right, an A naming the one person who answers for a task',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=30&&n!==p.k&&2*n!==p.k?Q(n):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:[['an A is put in every cell',Q(n*p.k)],['one A is given to each person',Q(p.k)],['two who answer are put on each task to be safe',Q(2*n)]]; },
  ln:(x,p,r)=>'exactly one A in each row: '+qs(x)+' rows, so '+r});
/* gap: the wanted items not had, w minus h (2g8); what is had and not wanted is the other leftover */
nl('2·logi.gap',{cite:'the gap technique',mk:()=>({h:pick([1,2,3]),o:pick([1,2])}),
  say:(p,x,nm)=>'a wanted list holds '+nm+' items, '+p.h+' of them already on the had list, and the had list also holds '+p.o+' '+(p.o===1?'item':'items')+' not wanted; give how many tasks the gap holds',
  f:(x,p)=>{ const n=wh(x), r=n===null?0:n-p.h; return n!==null&&r-p.o>=1&&n<=40&&r!==p.h&&r-p.o!==p.h?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:[['the items had are taken as the gap',Q(p.h)],['the had list is not taken away',Q(n)],['the items had and not wanted are taken off as well',Q(n-p.h-p.o)]]; },
  ln:(x,p,r)=>'wanted, not had: '+qs(x)+' − '+p.h+' = '+r});
/* outrank: set aside every option some other option outranks, and weigh only those left */
nl('2·logi.outrank',{cite:'the outrank technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a sheet grades '+nm+' options on the same list of questions, and '+p.k+' of them are each outranked by some other option; give how many options are left to weigh',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n-p.k>=2&&n!==2*p.k&&n<=40?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:[['the outranked options are counted, not those left',Q(p.k)],['nothing is set aside before weighing',Q(n)],['outranking is taken to leave a single winner',Q(1)]]; },
  ln:(x,p,r)=>'set aside the outranked: '+qs(x)+' − '+p.k+' = '+r});
sd('2·logi.counts','2·logi','items, answers and options',()=>pick([2,3,4,5,6,7,8,9,10]));
