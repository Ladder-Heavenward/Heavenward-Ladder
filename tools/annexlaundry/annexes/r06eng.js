/* 6·eng Which Design Should You Choose? (engineering). Techniques: ranking, feeling, want-grid, function-chart, yardstick, menu,
   speak-aloud, fix-as-you-go, checklist. Numbers only from the page: value points over days (4 ÷ 1 ... 5 ÷ 8, ten days); strengths
   9, 3, 1 times importances 5, 4, 3; rows of 3 options, 27 − 3 = 24 designs; weights 5, 4, 3, 2 for pluses and minuses; 600 sold
   over 5 dishes, 2100 earned over 600 sales. Cases in the links are made-up teaching numbers.
   No stations: the page's amounts with units (1 litre, 5 minutes, 45 °C, 300 g) only state testable lines, and no technique works
   on them; the techniques work on points, counts, marks and ratios, so number links only.
   No link: the feeling and checklist techniques sort features and questions into classes; speak-aloud lists faults and how many
   users hit them, a count with nothing to work out; fix-as-you-go's score is an average, the same move as the menu link. */
//@nl
const W3_r06eng=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?Q(v0):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r06eng=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* ranking: value points over cost in days */
nl('6·eng.ratio',{cite:'the ranking technique',mk:()=>({d:pick([2,3,4,5,6,8])}),
  say:(p,x,nm)=>'a feature idea is given '+nm+' value points by users and costs '+p.d+' days to build; give its value over cost, the number it is ranked by',
  f:(x,p)=>qpos(x)?OK_r06eng(qd(x,Q(p.d))):null,
  w:(x,p)=>W3_r06eng(qd(x,Q(p.d)),[['the ratio is turned over, cost over value',qd(Q(p.d),x)],['value and cost are multiplied',qm(x,Q(p.d))],['the cost is taken from the value',qsub(x,Q(p.d))],['the value alone is used to rank',x]]),
  ln:(x,p,r)=>'value ÷ cost = '+qs(x)+' ÷ '+p.d+' = '+r});
/* want-grid: a measure's pull, the sum over wants of importance times strength */
nl('6·eng.pull',{cite:'the want-grid technique',mk:()=>({s:pick([1,3,9]),a:rint(1,5),t:pick([1,3,9])}),
  say:(p,x,nm)=>'in a want grid a measure moves a want of importance '+nm+' with strength '+p.s+' and a want of importance '+p.a+' with strength '+p.t+', and no other; give the measure’s pull',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=10?Q(n*p.s+p.a*p.t):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r06eng(Q(n*p.s+p.a*p.t),[['importances and strengths are all added',n+p.s+p.a+p.t],['the importances and strengths are summed first, then multiplied',(n+p.a)*(p.s+p.t)],['only the strengths are added, the importances left out',p.s+p.t],['the strengths are swapped between the wants',n*p.t+p.a*p.s]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.s+' + '+p.a+' · '+p.t+' = '+r});
/* function-chart: one option from every row multiplies, crossed-out pairs come off */
nl('6·eng.designs',{cite:'the function-chart technique',mk:()=>({a:pick([2,3,4]),b:pick([2,3]),c:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a function chart has a row of '+nm+' options and two more rows of '+p.a+' and '+p.b+'; '+p.c+(p.c===1?' design is':' designs are')+' crossed out because two of '+(p.c===1?'its':'their')+' options cannot go together; give how many designs are left to look at',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=12&&n*p.a*p.b>p.c?Q(n*p.a*p.b-p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r06eng(Q(n*p.a*p.b-p.c),[['the row sizes are added, not multiplied',n+p.a+p.b-p.c],['the crossed-out designs are not taken off',n*p.a*p.b],['the row sizes are added and nothing crossed out',n+p.a+p.b],['the crossed-out designs are added on',n*p.a*p.b+p.c]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.a+' · '+p.b+' − '+p.c+' = '+r});
/* yardstick: add the weights of the pluses, take away the weights of the minuses */
nl('6·eng.yard',{cite:'the yardstick technique',mk:()=>({a:rint(1,5),b:rint(1,5),c:rint(1,4)}),
  say:(p,x,nm)=>'against the yardstick design a rival is better on a line of weight '+nm+' and one of weight '+p.a+', and worse on lines of weight '+p.b+' and '+p.c+'; give its weighted score',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=10&&n+p.a>p.b+p.c?Q(n+p.a-p.b-p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r06eng(Q(n+p.a-p.b-p.c),[['the minuses are added, not taken away',n+p.a+p.b+p.c],['the minuses are left out',n+p.a],['only one minus is taken away',n+p.a-p.b],['the first line’s weight is counted twice',2*n+p.a-p.b-p.c]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.a+' − '+p.b+' − '+p.c+' = '+r});
/* menu: the sales line is all sales over the number of dishes */
nl('6·eng.menu',{cite:'the menu technique',mk:()=>({n:pick([4,5,6,8])}),
  say:(p,x,nm)=>'a menu of '+p.n+' dishes sold '+nm+' dishes in all in a month; give the sales line that splits them, the average sold for each dish',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.n?OK_r06eng(Q(n,p.n)):null; },
  w:(x,p)=>W3_r06eng(qd(x,Q(p.n)),[['the sales are multiplied by the dishes',qm(x,Q(p.n))],['the dishes are divided by the sales',qd(Q(p.n),x)],['one dish too many is counted',qd(x,Q(p.n+1))],['one dish too few is counted',qd(x,Q(p.n-1))]]),
  ln:(x,p,r)=>'sales line = '+qs(x)+' ÷ '+p.n+' = '+r});
sd('6·eng.counts','6·eng','points, weights, options and sales',()=>pick([pick([3,4,5,8,9]),pick([2,3,4,5]),pick([120,240,360,600])]));
