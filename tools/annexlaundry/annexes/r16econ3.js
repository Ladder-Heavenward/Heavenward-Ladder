/* 16·econ3 When Does a Merger Hurt Buyers? (economics, rung 16). Techniques: edge, score, push, trade-off, below-cost, floor, cap.
   Numbers only from the page: a rise of 5 in a hundred and a margin of 45 give a break-even loss of 5/50; shares 40, 30, 20, 10 score
   3000, a merger of 20 and 10 adds 400; a catch share of ½ and a margin of 7 dollars push by 3.5; cost 10, merged cost 8, price 12,
   10 thousand tonnes stopped and 40 thousand still bought (triangle 10, saving to match 10/40); a fare of 20 against running costs of
   30; a cap with inflation 4 and X 2 takes 100 to 102. Other shares, rises, margins, catch shares, fares and caps are made-up cases.
   No link: the floor technique (a maker's least shop price) weighs who asked for it, with nothing to compute beyond 45 − 40. */
//@nl
const W_r16econ3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* edge: a lasting rise of X in a hundred and a margin of M in a hundred give a break-even loss X/(X + M) */
nl('16·econ3.loss',{cite:'the edge technique',mk:()=>({X:pick([5,10])}),
  say:(p,x,nm)=>'one owner of a group of goods earns a margin, price less the cost of one more, of '+nm+' in every hundred of the price, and tests a small lasting rise of '+p.X+' in every hundred; give the break-even loss, the share of sales the rise can lose and still leave its profit unchanged',
  f:(x,p)=>{ const m=wh(x); return m&&m>0&&m<100?Q(p.X,p.X+m):null; },
  w:(x,p)=>{ const m=wh(x); return W_r16econ3(Q(p.X,p.X+m),[['the rise is put over the margin alone',Q(p.X,m)],['the margin is put on top',Q(m,p.X+m)],['the rise itself is taken as the share',Q(p.X,100)],['the rise is put over the margin less the rise',m>p.X?Q(p.X,m-p.X):null]]); },
  ln:(x,p,r)=>'L = X/(X + M) = '+p.X+'/('+p.X+' + '+qs(x)+') = '+r});
/* score: a merger of shares a and b raises the summed squares by 2ab */
nl('16·econ3.score',{cite:'the score technique',mk:()=>({b:pick([5,10,15,20])}),
  say:(p,x,nm)=>'two sellers with shares of '+nm+' and '+p.b+' in every hundred of a market’s sales merge; give how much the concentration score, the sum of the squared shares, rises',
  f:(x,p)=>{ const a=wh(x); return a&&a>0&&a+p.b<=100&&2*a*p.b<=999?Q(2*a*p.b):null; },
  w:(x,p)=>{ const a=wh(x); return W_r16econ3(Q(2*a*p.b),[['the merging shares’ squares are added, not twice their product',a*a+p.b*p.b],['the merged share is squared and the old squares are not taken off',(a+p.b)*(a+p.b)],['the product is not doubled',a*p.b],['the shares are added and doubled',2*(a+p.b)]]); },
  ln:(x,p,r)=>'rise = 2ab = 2 × '+qs(x)+' × '+p.b+' = '+r});
/* trade-off: the gain destroyed on the stopped trades, a triangle ½ × price rise × trades stopped */
nl('16·econ3.tri',{cite:'the trade-off technique',mk:()=>pick([{r:2,c:2},{r:2,c:1},{r:4,c:2},{r:3,c:1},{r:1,c:1},{r:3,c:2}]),
  say:(p,x,nm)=>'two works sold at their cost; merged, they would cut that cost by '+p.c+' dollar'+(p.c===1?'':'s')+' a tonne but charge '+p.r+' dollar'+(p.r===1?'':'s')+' a tonne above the old price, so '+nm+' thousand tonnes are no longer bought; give the gain destroyed on those trades, the triangle, in thousand dollars',
  f:(x,p)=>qpos(x)&&qlt(x,Q(400))?qm(x,Q(p.r,2)):null,
  w:(x,p)=>W_r16econ3(qm(x,Q(p.r,2)),[['the triangle is not halved',qm(x,Q(p.r))],['the gap is taken down to the new, lower cost',qm(x,Q(p.r+p.c,2))],['the gap down to the new cost is not halved',qm(x,Q(p.r+p.c))],['the price rise is left out',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>'½ × '+p.r+' × '+qs(x)+' = '+r});
/* trade-off: the saving a tonne that just matches the triangle, the triangle over the trades that remain */
nl('16·econ3.match',{cite:'the trade-off technique',mk:()=>({n:pick([40,20,30,50,25,60,10])}),
  say:(p,x,nm)=>'a merger destroys a triangle of '+nm+' thousand dollars of gain on the trades it stops, and '+p.n+' thousand tonnes are still bought; give the cost saving, in dollars a tonne on those, that would just match the triangle',
  f:(x,p)=>qpos(x)&&qlt(x,Q(500))?qd(x,Q(p.n)):null,
  w:(x,p)=>W_r16econ3(qd(x,Q(p.n)),[['the tonnes are put over the triangle',qd(Q(p.n),x)],['the triangle is halved again',qd(x,Q(2*p.n))],['the triangle is taken as the saving a tonne',x],['the triangle is multiplied by the tonnes',qm(x,Q(p.n))]]),
  ln:(x,p,r)=>'saving = triangle ÷ tonnes still bought = '+qs(x)+' ÷ '+p.n+' = '+r});
/* below-cost: the loss on the costs that stop when output stops, (running cost − fare) × passengers */
nl('16·econ3.war',{cite:'the below-cost technique',mk:()=>pick([{f:20,c:30},{f:15,c:20},{f:25,c:30},{f:10,c:16},{f:12,c:15},{f:8,c:10}]),
  say:(p,x,nm)=>'a ferry line cuts its fare to '+p.f+' dollars a passenger while fuel and crew, the costs that stop when a boat stops, come to '+p.c+' a passenger, and it carries '+nm+' thousand passengers at that fare; give its loss on those costs, in thousand dollars',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n*(p.c-p.f)<=999?Q(n*(p.c-p.f)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16econ3(Q(n*(p.c-p.f)),[['the whole running cost is counted as lost',n*p.c],['the fare is counted as the loss',n*p.f],['the fare is added to the cost, not taken off',n*(p.c+p.f)],['the passengers are left out',p.c-p.f]]); },
  ln:(x,p,r)=>'('+p.c+' − '+p.f+') × '+qs(x)+' = '+r});
sd('16·econ3.counts','16·econ3','shares, margins and tonnes',()=>pick([pick([45,25,35,15,55,5]),pick([10,20,30,40]),pick([10,20,40,8,12])]));
//@st
const F_r16econ3=a=>a.p/a.q;
const NC_r16econ3=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000&&v.p/v.q<=9999;
const V_r16econ3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!NC_r16econ3(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* push: dollars of the other good's margin to the push to raise this good's price, catch share times that margin */
T('16·econ3.upp','16·econ3','dollars','dollars','the push technique',
  q=>{ if(F_r16econ3(q.v)>2000) return null; const d=pk([Q(1,2),Q(1,3),Q(1,4),Q(2,5),Q(3,4),Q(1,5)].filter(d=>NC_r16econ3(qm(q.v,d)))); return d?{d}:null; },
  p=>'that is the margin, price less the cost of one more, on each sale of one good, and it now has one owner with a second good; of the sales the second good loses when its price rises, a share of '+qs(p.d)+' are caught by the first: find the push to raise the second good’s price, in dollars a sale',
  (p,x)=>qm(x,p.d),
  (p,x)=>V_r16econ3(qm(x,p.d),[[x,'the catch share is left out, as if every lost sale were caught'],[qd(x,p.d),'the margin is divided by the catch share'],[qm(x,qa(Q(1),qn(p.d))),'the share that is not caught is used'],[qm(x,qm(p.d,p.d)),'the catch share is applied twice']]));
/* cap: dollars of this year's price to next year's cap, rising by inflation less X */
T('16·econ3.cap','16·econ3','dollars','dollars','the cap technique',
  q=>{ if(F_r16econ3(q.v)>9000) return null; const c=pk([[4,2],[3,1],[5,3],[6,2],[4,1],[3,2],[5,1]].filter(([i,X])=>NC_r16econ3(qm(q.v,Q(100+i-X,100))))); return c?{i:c[0],X:c[1]}:null; },
  p=>'that is a lone water company’s capped price this year; the price cap lets it rise each year by inflation, '+p.i+' in every hundred, less X, here '+p.X+' in every hundred: find next year’s cap, in dollars',
  (p,x)=>qm(x,Q(100+p.i-p.X,100)),
  (p,x)=>V_r16econ3(qm(x,Q(100+p.i-p.X,100)),[[qm(x,Q(100+p.i,100)),'X is left out'],[qm(x,Q(100+p.i+p.X,100)),'X is added to inflation, not taken off'],[qm(x,Q(100-p.X,100)),'inflation is left out'],[qa(x,Q(p.i-p.X)),'the hundredths are added as whole dollars']]));
//@src
S('16·econ3.s_margin','16·econ3','dollars','a margin on a loaf',()=>{ const n=pk([7,4,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' what a bakery earns on each loaf over the cost of making one more: '+n+' dollars.'}; });
S('16·econ3.s_bill','16·econ3','dollars','a capped water bill',()=>{ const n=pk([100,200,150,300,250]), w=pk(WHO); return {v:Q(n),story:w+' opens a yearly water bill at '+AT()+', set at the price the cap allows: '+n+' dollars.'}; });
