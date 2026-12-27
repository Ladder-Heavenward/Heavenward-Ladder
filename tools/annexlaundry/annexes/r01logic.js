/* 1·logic Who Is Telling the Truth? (propositional logic, rung 1: whole numbers only). Techniques: speaker, strike, cancel,
   folded-question, lid, grid, sheet. No amount with a unit on the page, so no stations and no sources: number links only, on the
   counts the page works with (rows of a table, each new letter doubling them as 1g1 says; rows struck; crossings of a grid;
   cards crossed out on a sheet). Numbers from the page: three people and three pets in the grid, two cards named in a turn.
   No link: speaker, cancel and folded-question work on true and false and on keeping and flipping, not on numbers; the lid
   technique's count of cases left is the strike technique's count, already linked. */
//@nl
/* strike: one more speaker, with a letter of their own, doubles the rows of the table (1g1) */
nl('1·logic.rows',{cite:'the strike technique',mk:()=>({}),
  say:(p,x,nm)=>'a table of the ways a puzzle of truth-tellers and liars could be has '+nm+' rows; one more speaker, with a letter of their own, joins the puzzle; give the rows of the new table, each new letter doubling the rows',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=32&&(n&(n-1))===0?Q(2*n):null; },
  w:x=>[['one row is added for the new speaker',Q(x.p+1)],['the new speaker is taken to add no rows',x],['the rows are tripled',Q(3*x.p)]],
  ln:(x,p,r)=>'each new letter doubles the rows: '+qs(x)+' × 2 = '+r});
/* strike: the rows left are those where no claim's line gives 0 */
nl('1·logic.left',{cite:'the strike technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a table of the ways a puzzle of truth-tellers and liars could be has '+nm+' rows, and some claim’s line gives 0 in '+p.k+' of them; give the rows left standing',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k+1&&n<=64&&n-p.k!==p.k?Q(n-p.k):null; },
  w:(x,p)=>[['the struck rows are counted instead of the rows left',Q(p.k)],['no row is struck',x],['the puzzle is taken as settled, one row left, whatever the clues',Q(1)]],
  ln:(x,p,r)=>'rows left = '+qs(x)+' − '+p.k+' = '+r});
/* grid: n people, n things, one each: n crossings hold and the rest are crossed out */
nl('1·logic.grid',{cite:'the grid technique',mk:()=>({}),
  say:(p,x,nm)=>'a grid has '+nm+' people along one side and as many pets along the other, a different pet each; once it is solved, give how many crossings are crossed out',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=8?Q(n*n-n):null; },
  w:x=>[['every crossing is counted, the ones that hold too',Q(x.p*x.p)],['the crossings that hold are counted instead',x],['only one crossing is taken to hold',Q(x.p*x.p-1)]],
  ln:(x,p,r)=>'crossings '+qs(x)+' × '+qs(x)+', less the '+qs(x)+' that hold: '+qs(x)+' × '+qs(x)+' − '+qs(x)+' = '+r});
/* sheet: each player who cannot answer crosses out both named cards for that player */
nl('1·logic.cannot',{cite:'the sheet technique',mk:()=>({}),
  say:(p,x,nm)=>'on one turn a who-card and a where-card are named and '+nm+' players say they cannot show either; give how many crossings that adds to the sheet',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=12?Q(2*n):null; },
  w:x=>[['only one card is crossed out for each player',x],['the two cards are crossed out once in all',Q(2)],['the envelope is crossed out for both cards too',Q(2*x.p+2)]],
  ln:(x,p,r)=>'two cards for each player who cannot: '+qs(x)+' × 2 = '+r});
sd('1·logic.counts','1·logic','rows, players and grid sizes',()=>pick([3,4,5,6,8,8,16,16]));
