/* 7·logic Do You Have Enough to Decide? (proof and deduction). Techniques: verdict, counting, grid, turning, link.
   No amount with a unit on the page, so no stations and no sources: number links only, on the counts the page works with
   (answers left, two clues on two unknowns, signs left in a grid). Whole numbers throughout.
   No link: the turning technique (deny the conclusion, give up a line) works on true and false, not on numbers; the link technique
   finds which words are common members, and their number cannot be had from the lists' sizes alone. */
//@nl
/* verdict: a hidden count from 1 to n and a clue that it is even; the answers still possible are counted, not found */
nl('7·logic.left',{cite:'the verdict technique',mk:()=>({}),
  say:(p,x,nm)=>'a hidden count is a whole number from 1 to '+nm+', and a clue says it is even; give how many answers the clue leaves',
  f:x=>{ const n=wh(x); return n&&n>=5&&n<=60?Q(Math.floor(n/2)):null; },
  w:x=>{ const n=x.p; return [['the clue is taken to remove nothing',x],['the clue is taken to leave one answer, as if “enough” meant one',Q(1)],n%2?['the odd answers are counted, not the even',Q((n+1)/2)]:['the last even count, '+n+' itself, is left out',Q(n/2-1)]]; },
  ln:(x,p,r)=>'even counts from 1 to '+qs(x)+': 2, 4, … , so '+r});
/* counting: two different clues on two unknowns, “differ by d” and “add to s”, fix the larger: (s + d) ÷ 2 */
nl('7·logic.pair',{cite:'the counting technique',mk:()=>({d:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'two hidden counts differ by '+p.d+' and add to '+nm+', two clues that say different things about two unknowns; give the larger count',
  f:(x,p)=>{ const s=wh(x); return s&&s>p.d&&(s-p.d)%2===0&&s<=200?Q((s+p.d)/2):null; },
  w:(x,p)=>[['the smaller count is given',Q((x.p-p.d)/2)],['the difference is taken off the total, not shared',Q(x.p-p.d)],['the difference is added to the total',Q(x.p+p.d)]],
  ln:(x,p,r)=>'larger = (total + difference) ÷ 2 = ('+qs(x)+' + '+p.d+') ÷ 2 = '+r});
/* counting: a clue that twice one count and twice the other make s says only what “they make s ÷ 2” says: it counts once */
nl('7·logic.halve',{cite:'the counting technique',mk:()=>({}),
  say:(p,x,nm)=>'a clue says twice one hidden count and twice another make '+nm+'; halve both sides and give what the two counts make together, the one condition it really states',
  f:x=>{ const s=wh(x); return s&&s%2===0&&s>=4?Q(s/2):null; },
  w:x=>[['the clue is doubled, not halved',qm(x,Q(2))],['only one side is halved, so each count is taken as a quarter',qm(x,Q(1,4))],['the clue is read as giving the total already',x]],
  ln:(x,p,r)=>'2a + 2b = '+qs(x)+' ⇔ a + b = '+qs(x)+' ÷ 2 = '+r});
/* grid: signs that fit every account are crossed out; the signs left are the ones that can decide */
nl('7·logic.grid',{cite:'the grid technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a grid lays the accounts across and '+nm+' signs down; '+p.k+' of the signs '+(p.k===1?'fits':'fit')+' every account; give how many signs are left that can tell the accounts apart',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k+1&&n<=40?Q(n-p.k):null; },
  w:(x,p)=>[['the signs that fit every account are kept',x],['the crossed-out signs are counted instead',Q(p.k)],['the signs that fit every account are counted as misfits too',Q(x.p+p.k)]],
  ln:(x,p,r)=>'signs left = '+qs(x)+' − '+p.k+' = '+r});
sd('7·logic.counts','7·logic','hidden counts and totals',()=>pick([5,6,8,9,10,12,15,17,20,24,30]));
