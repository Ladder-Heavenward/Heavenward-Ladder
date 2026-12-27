/* 5·logi Which Items Deserve the Best Spot? (logistics, rung 5: fractions allowed). Techniques: ranking, two-question, slotting,
   weighted-score, trip-score, closeness, grid-sorting. Numbers only from the page: prices 5, 10, 20; running shares 40, 65, 77, 85,
   90, 94%; two questions of two answers, four boxes; slots 1, 2, 3, 10, 8 for 50, 20, 30, 60, 4 picks a day; weights 0.4, 0.3, 0.2,
   0.1 on scores 0 to 10; a lead of 0.1, 6 and 4 a unit of weight moved, t = 0.01; bays 10 m apart, four rooms, 4! = 24 orders, twelve
   to check; five rooms, ten pairs rated. Money on the page has no currency, so it stays in number links.
   Station: trips a day to metres (the trolley's run for a pair). No new units.
   No link: grid-sorting reads rows and columns of 0s and 1s as numerals in twos, which works on patterns, not on an amount carried
   in; the closeness ratings themselves are words, so only their count is linked. */
//@nl
const W_r05logi=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const F_r05logi=n=>{ let f=1; for(let i=2;i<=n;i++) f*=i; return f; };
/* ranking: yearly value is the count used in a year times the price */
nl('5·logi.value',{cite:'the ranking technique',mk:()=>({p:pick([5,10,20])}),
  say:(p,x,nm)=>'a store room uses '+nm+' of one item in a year, at a price of '+p.p+' each; give the item’s yearly value, the number the ranking sorts by',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n*p.p<=999?Q(n*p.p):null; },
  w:(x,p)=>W_r05logi(Q(x.p*p.p),[['the count used is taken as the value',x],['the price alone is taken as the value',p.p],['the count and the price are added',x.p+p.p],['the count is divided by the price',qd(x,Q(p.p))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.p+' = '+r});
/* ranking: the running share down to the next item adds that item's share */
nl('5·logi.run',{cite:'the ranking technique',mk:()=>({s:pick([25,12,8,5,4,3])}),
  say:(p,x,nm)=>'in a list of stock sorted by yearly value, the running share down to one item is '+nm+' percent, and the next item carries '+p.s+'% of the whole value; give the running share down to the next item, in percent',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n+p.s<=100?Q(n+p.s):null; },
  w:(x,p)=>W_r05logi(Q(x.p+p.s),[['the next item’s own share is given, not the running share',p.s],['the running share is not carried on',x],['the next share is taken off',x.p-p.s],['the shares are multiplied',x.p*p.s]]),
  ln:(x,p,r)=>qs(x)+'% + '+p.s+'% = '+r+'%'});
/* two-question: the boxes are the product of the answers to each question */
nl('5·logi.boxes',{cite:'the two-question technique',mk:()=>({k:pick([2,2,3])}),
  say:(p,x,nm)=>'a buyer places each bought item by a first question with '+nm+' answers and a second question with '+p.k+' answers; give the boxes in the grid',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(n*p.k):null; },
  w:(x,p)=>W_r05logi(Q(x.p*p.k),[['the answers are added, not multiplied',x.p+p.k],['the second question is forgotten',x],['the first question is forgotten',p.k],['each box is counted twice, once for each question',2*x.p*p.k]]),
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r});
/* slotting: space over picks, slots needed over picks a day */
nl('5·logi.coi',{cite:'the slotting technique',mk:()=>({k:pick([20,30,50,60,4,10,12])}),
  say:(p,x,nm)=>'an item in a packing warehouse needs '+nm+' shelf slots and is picked '+p.k+' times a day; give its space over picks, the number the slotting ranks by, smallest first',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<=40?qd(x,Q(p.k)):null; },
  w:(x,p)=>W_r05logi(qd(x,Q(p.k)),[['picks over space is taken',qd(Q(p.k),x)],['the slots and picks are multiplied',x.p*p.k],['the picks alone are used',p.k],['the slots alone are used',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
/* weighted-score: a factor adds its weight times the site's score on it */
nl('5·logi.weight',{cite:'the weighted-score technique',mk:()=>({w:pick([Q(2,5),Q(3,10),Q(1,5),Q(1,10)])}),
  say:(p,x,nm)=>'a site scores '+nm+' out of 10 on a factor that carries a weight of '+qs(p.w)+', the weights adding to one; give what that factor adds to the site’s weighted score',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<=10?qm(x,p.w):null; },
  w:(x,p)=>W_r05logi(qm(x,p.w),[['the weight is left out',x],['the score is divided by the weight',qd(x,p.w)],['the rest of the weight is used',qm(x,qsub(Q(1),p.w))],['the weight is added to the score',qa(x,p.w)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.w)+' = '+r});
/* weighted-score: weight to move for a tie, the lead over what each unit moved closes */
nl('5·logi.tie',{cite:'the weighted-score technique',mk:()=>pick([{a:6,b:4},{a:3,b:2},{a:4,b:1},{a:5,b:3},{a:2,b:1}]),
  say:(p,x,nm)=>'one site leads another by '+nm+' points of weighted score, and each unit of weight moved from one factor to another adds '+p.a+' to the trailing site’s score and takes '+p.b+' from the leader’s; give how much weight must move for the scores to tie',
  f:(x,p)=>qpos(x)?qd(x,Q(p.a+p.b)):null,
  w:(x,p)=>W_r05logi(qd(x,Q(p.a+p.b)),[['only the trailing site’s gain is counted',qd(x,Q(p.a))],['the leader’s loss is taken off the gain, not added',qd(x,Q(p.a-p.b))],['the lead is multiplied by the change',qm(x,Q(p.a+p.b))],['only the leader’s loss is counted',qd(x,Q(p.b))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.a+' + '+p.b+') = '+r});
/* trip-score: orders of n departments in a row, each the same as its mirror */
nl('5·logi.orders',{cite:'the trip-score technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of '+nm+' bays holds as many departments, one to a bay; give the orders to check to be sure of the least trip score, an order and its mirror counting once',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=6?Q(F_r05logi(n)/2):null; },
  w:x=>{ const n=wh(x); return W_r05logi(Q(F_r05logi(n)/2),[['each order and its mirror are counted apart',F_r05logi(n)],['the swaps of two departments are counted, not the orders',n*(n-1)/2],['the departments times the bays are counted',n*n],['one order a department is counted',n]]); },
  ln:(x,p,r)=>qs(x)+'! ÷ 2 = '+F_r05logi(wh(x))+' ÷ 2 = '+r});
/* closeness: every pair of departments is rated once */
nl('5·logi.pairs',{cite:'the closeness technique',mk:()=>({}),
  say:(p,x,nm)=>'a plan has '+nm+' departments, and every pair of them gets a closeness rating, from must touch to keep apart; give the ratings to make',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=40?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r05logi(Q(n*(n-1)/2),[['each pair is rated both ways',n*(n-1)],['only neighbours in a row are rated',n-1],['each department is rated with itself too',n*(n+1)/2],['the departments are squared',n*n]]); },
  ln:(x,p,r)=>qs(x)+' × '+(wh(x)-1)+' ÷ 2 = '+r});
sd('5·logi.counts','5·logi','counts of items, rooms, slots and scores',()=>pick([pick([3,4,5,6]),pick([3,4,5,6]),pick([2,4,6,8,10]),pick([1,2,3,8,10]),pick([40,65,77,85,90])]));
//@st
const V_r05logi=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* trip-score: trips a day between two rooms to the metres the trolley runs between them, bays 10 m apart */
T('5·logi.trips','5·logi','trips a day','metres','the trip-score technique',
  q=>{ const k=pk([1,2,3].filter(k=>qf(q.v)*10*k<=60000&&nice(qm(q.v,Q(10*k))))); return k?{k}:null; },
  p=>'that is how many trolley trips a day run between two rooms of a workshop, both ways together, and the rooms stand '+p.k+' bay'+(p.k===1?'':'s')+' apart, the bays 10 m apart; the pair adds trips times distance to the layout’s trip score: find the metres the trolley runs between them a day',
  (p,x)=>qm(x,Q(10*p.k)),
  (p,x)=>V_r05logi(qm(x,Q(10*p.k)),[[qm(x,Q(p.k)),'the bays are counted, not the metres'],[qm(x,Q(10)),'the rooms are taken as one bay apart'],[qm(x,Q(20*p.k)),'the trips, already both ways, are doubled again'],[qa(x,Q(10*p.k)),'the distance is added to the trips']]));
//@src
S('5·logi.s_trips','5·logi','trips a day','trolley trips between two rooms',()=>{ const n=pk([5,10,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' counts the trolley trips between the cutting and welding rooms of a workshop at '+AT()+', both ways together: '+n+' trips a day.'}; });
