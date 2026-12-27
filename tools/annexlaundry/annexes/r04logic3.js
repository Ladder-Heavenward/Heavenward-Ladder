/* 4·logic3 How Do You Make Sure Nothing Is Left Out? (proof and deduction, rung 4: whole numbers only). Techniques: split-tree, grid,
   ordered-questions, tally, prompt, line-by-line. No amount with a unit on the page, so no stations and no sources: number links only,
   on the counts the page works with: a split tree of four two-way splits with five leaves; two either-ors crossed into four cells,
   three by three windows; four yes-or-no questions with 16 rows and 5 verdicts; forces scored 1 to 5, against 4 + 3 + 3 = 10, the 4
   weakened to 1 giving 7; seven prompts, at least one design each; a count of even numbers started at 1, one too many.
   All techniques linked. Powers of two only as far as the page's 16 rows (four questions), so at most six questions. */
//@nl
const W_r04logic3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<1||v>999||(r&&wh(r)===v)||o.some(z=>wh(z[1])===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* split-tree: each two-way split on a statement and its denial turns one leaf into two, so n splits leave n + 1 leaves */
nl('4·logic3.leaves',{cite:'the split-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'a split tree is built from '+nm+' split'+(wh(x)===1?'':'s')+', each on a statement and its denial, each splitting one branch in two; give the leaves, the classes of the partition',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=40?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W_r04logic3(Q(n+1),[['each split is counted as two new leaves',2*n],['the leaves are taken as the splits',n],['the tree is taken as full, every branch split at every level',n<=6?Math.pow(2,n):null],['the first question is counted as a leaf too',n+2]]); },
  ln:(x,p,r)=>'1 + '+qs(x)+' = '+r});
/* grid: headings across crossed with headings down, one cell for each pair */
nl('4·logic3.cells',{cite:'the grid technique',mk:()=>({d:pick([2,3,4])}),
  say:(p,x,nm)=>'a grid crosses '+nm+' heading'+(wh(x)===1?'':'s')+' across the top with '+p.d+' down the side, so every factor lands in exactly one cell; give the cells to fill',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=40?Q(n*p.d):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04logic3(Q(n*p.d),[['the headings are added, not crossed',n+p.d],['only the cells of one row are counted',n],['the headings themselves are counted as cells too',n*p.d+n+p.d],['one row is left out',n*(p.d-1)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.d+' = '+r});
/* ordered-questions: n yes-or-no questions asked in order, stopping at the first no, give n + 1 verdicts */
nl('4·logic3.verdicts',{cite:'the ordered-questions technique',mk:()=>({}),
  say:(p,x,nm)=>'a fixed order of '+nm+' yes-or-no question'+(wh(x)===1?'':'s')+' is asked, stopping at the first no; give how many verdicts it can reach',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=6?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W_r04logic3(Q(n+1),[['the rows of answers are counted, not the verdicts',Math.pow(2,n)],['the “all yes” verdict is forgotten',n],['each question is taken to give two verdicts',2*n],['the rows are counted as questions times two less one',2*n-1]]); },
  ln:(x,p,r)=>'one verdict for each place the first no can fall, and one for none: '+qs(x)+' + 1 = '+r});
/* ordered-questions: the rows of answers to n yes-or-no questions, two for each question */
nl('4·logic3.rows',{cite:'the ordered-questions technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of answers gives yes or no to each of '+nm+' question'+(wh(x)===1?'':'s')+'; give how many rows of answers there are, which the verdicts must cover',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=6?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r04logic3(Q(Math.pow(2,n)),[['two answers a question are added, not multiplied',2*n],['the verdicts are counted, not the rows',n+1],['the number of questions is squared',n*n],['one row is forgotten',Math.pow(2,n)-1]]); },
  ln:(x,p,r)=>'2 multiplied '+qs(x)+' times = '+r});
/* tally: weaken the strongest force against to 1, and the side against drops by its score less 1 */
nl('4·logic3.tally',{cite:'the tally technique',mk:()=>({s:pick([3,4,5])}),
  say:(p,x,nm)=>'the forces against a change are scored and add to '+nm+'; the strongest of them, scored '+p.s+', is weakened to 1; give the new total against',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=p.s+2&&n<=100?Q(n-p.s+1):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04logic3(Q(n-p.s+1),[['the force is taken off the list, not weakened to 1',n-p.s],['only 1 is taken off',n-1],['the force is pushed on, not weakened, and its score added',n+p.s],['the force is weakened to 2',n-p.s+2]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.s+' + 1 = '+r});
/* prompt: a fixed list of prompts run over a design, at least k variants written for each */
nl('4·logic3.prompts',{cite:'the prompt technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a fixed list of '+nm+' prompt'+(wh(x)===1?'':'s')+' is run over a design, and at least '+p.k+' variant'+(p.k===1?' is':'s are')+' written for each prompt; give the fewest variants written down',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=60?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04logic3(Q(n*p.k),[['the prompts and the variants are added',n+p.k],['the variants of one prompt are taken as all',p.k],['an idea answering two prompts is taken to need filing once, so one is taken off',n*p.k-1],['the prompts are counted, not the variants',n]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r});
/* line-by-line: a recipe counting the even numbers from 1 to n with its count started at 1 hands back one too many */
nl('4·logic3.evens',{cite:'the line-by-line technique',mk:()=>({}),
  say:(p,x,nm)=>'a recipe looks once at each of the whole numbers from 1 to '+nm+' and adds 1 to its count for each even one, but its first line lets the count start at 1; give what it hands back',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=400?Q(Math.floor(n/2)+1):null; },
  w:x=>{ const n=wh(x); return W_r04logic3(Q(Math.floor(n/2)+1),[['the right count of even numbers is given, not what this recipe hands back',Math.floor(n/2)],['every number is counted, not the even ones',n+1],['the odd numbers are counted',Math.ceil(n/2)+1],['the start of 1 is counted twice',Math.floor(n/2)+2]]); },
  ln:(x,p,r)=>'1 + the evens up to '+qs(x)+', '+Math.floor(wh(x)/2)+' = '+r});
sd('4·logic3.counts','4·logic3','counts of splits, headings, questions and scores',()=>pick([pick([1,2,3,4,5,6]),pick([7,9,10,12]),pick([10,16,20,30])]));
