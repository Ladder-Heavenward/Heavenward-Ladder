/* 12·econ2 What Price Clears the Order Book? (economics, rung 12). Techniques: book, clearing, queue, routing, trimmed-fixing, pool,
   owner’s-loss. Numbers only from the page: a book of four bids and four offers (30 shares trade at $5.05, the last offer in queue
   sells 5 of its 20); fees of $0.003, $0.008 and none a share; eight quotes, a quarter dropped from each end, a reach of 0.03 over
   4 kept; a pool of 100 tokens and $200,000, 10 taken out; a price factor of 4 leaves the pool 4/5 of holding.
   Other prices, fees, pools, panels and factors are made-up cases.
   No link: the book technique sorts two queues and asks whether the best bid reaches the best offer, a yes or no with nothing to
   compute. */
//@nl
const W_r12econ2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* clearing: at one price, what is bid at or above it and offered at or below it; the gap between them is left over */
nl('12·econ2.over',{cite:'the clearing technique',mk:()=>({s:pick([10,15,20,25,30,45,55])}),
  say:(p,x,nm)=>'at one price in an order book, the bids at or above it add to '+nm+' shares and the offers at or below it add to '+p.s+' shares; give how many shares are left over, wanting a partner, at that price',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n!==p.s&&n<=999?Q(Math.abs(n-p.s)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r12econ2(Q(Math.abs(n-p.s)),[['what can trade, the smaller amount, is given',Q(Math.min(n,p.s))],['the two amounts are added',Q(n+p.s)],['the larger amount is given',Q(Math.max(n,p.s))]]); },
  ln:(x,p,r)=>'left over = larger − smaller = '+Math.max(wh(x),p.s)+' − '+Math.min(wh(x),p.s)+' = '+r});
/* queue: at the clearing price, fills go down the offer queue; the last offer reached sells only what is left */
nl('12·econ2.last',{cite:'the queue technique',mk:()=>({a:pick([5,10,15,20,25,30])}),
  say:(p,x,nm)=>'at the clearing price '+nm+' shares trade; the offers ahead in the offer queue, at lower prices or earlier, add to '+p.a+' shares, and the next offer is for more than is left; give how many shares that next offer sells',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.a&&n<=999?Q(n-p.a):null; },
  w:(x,p)=>{ const n=wh(x); return W_r12econ2(Q(n-p.a),[['the trade is shared equally among the three sellers, not filled down the queue',Q(n,3)],['the shares ahead in the queue are given',Q(p.a)],['the whole trade is given to that offer',Q(n)],['the shares ahead are added, not taken off',Q(n+p.a)]]); },
  ln:(x,p,r)=>'sold by the next offer = '+qs(x)+' − '+p.a+' = '+r});
/* trimmed-fixing: drop a quarter from each end, keep the middle half */
nl('12·econ2.kept',{cite:'the trimmed-fixing technique',mk:()=>({}),
  say:(p,x,nm)=>'a panel of '+nm+' banks quotes a rate, and the trimmed fixing drops a quarter of the quotes from the top and a quarter from the bottom; give how many quotes it averages',
  f:x=>{ const n=wh(x); return n&&n>=8&&n%4===0&&n<=400?Q(n/2):null; },
  w:x=>{ const n=wh(x); return W_r12econ2(Q(n/2),[['a quarter is dropped in all, not from each end',Q(3*n/4)],['one quote is dropped from each end',Q(n-2)],['the quarter dropped is counted, not the half kept',Q(n/4)],['nothing is dropped, as in the plain mean',Q(n)]]); },
  ln:(x,p,r)=>qs(x)+' − '+qs(x)+'/4 − '+qs(x)+'/4 = '+r});
/* trimmed-fixing: one false quote moves the fixing by at most the reach over the number kept */
nl('12·econ2.move',{cite:'the trimmed-fixing technique',mk:()=>({k:pick([4,6])}),
  say:(p,x,nm)=>'a trimmed fixing keeps '+p.k+' quotes, and from the lowest kept quote to the first dropped quote above it is '+nm+' hundredths of a percent; give the most one false quote can move the fixing up, in hundredths of a percent',
  f:(x,p)=>qpos(x)&&x.q===1&&x.p<=600?qd(x,Q(p.k)):null,
  w:(x,p)=>W_r12econ2(qd(x,Q(p.k)),[['the whole reach is taken as the move, not shared over the kept quotes',x],['the reach is shared over every quote, kept and dropped',qd(x,Q(2*p.k))],['the reach is multiplied by the number kept',qm(x,Q(p.k))]]),
  ln:(x,p,r)=>'most move = reach ÷ kept = '+qs(x)+' ÷ '+p.k+' = '+r});
sd('12·econ2.counts','12·econ2','share counts and panel sizes',()=>pick([pick([8,12,16,20,24,40]),pick([30,35,40,45,50,55,60]),pick([3,5,6,9,12])]));
//@st
const D_r12econ2=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
SING['shares']='share';
const F_r12econ2=a=>a.p/a.q;
const V_r12econ2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r12econ2(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* routing: shares to dollars, each share costing its price and its market's fee together */
T('12·econ2.route','12·econ2','shares','dollars','the routing technique',
  q=>{ if(q.v.q!==1||q.v.p>20000) return null; const c=pk([[40,Q(1,2)],[60,Q(1,4)],[80,Q(1,2)],[25,Q(1,4)],[50,Q(3,4)],[30,Q(1,2)]].filter(([c,f])=>{ const v=qm(q.v,qd(qa(Q(c),f),Q(100))); return nice(v)&&F_r12econ2(v)<=99999; })); return c?{c:c[0],f:c[1]}:null; },
  p=>'those shares are bought in a market that offers them at '+p.c+' cents each and charges a fee of '+D_r12econ2(p.f)+' of a cent a share, so each share costs its price and its fee together: find what they cost, in dollars',
  (p,x)=>qm(x,qd(qa(Q(p.c),p.f),Q(100))),
  (p,x)=>V_r12econ2(qm(x,qd(qa(Q(p.c),p.f),Q(100))),[[qm(x,Q(p.c,100)),'the fee is left out, so the lowest quote looks cheapest'],[qa(qm(x,Q(p.c,100)),qd(p.f,Q(100))),'the fee is charged once on the order, not on each share'],[qm(x,qa(Q(p.c),p.f)),'the cents are not changed to dollars'],[qm(x,Q(p.c+1,100)),'the fee is taken as a whole cent']]));
/* pool: a fixed-product pool's dollars to what taking a of its x tokens costs, y·a/(x − a) */
T('12·econ2.pool','12·econ2','dollars','dollars','the pool technique',
  q=>{ if(F_r12econ2(q.v)<100) return null; const c=pk([[100,10],[100,20],[100,25],[60,12],[40,8],[90,30],[50,10],[30,10]].filter(([x,a])=>{ const v=qm(q.v,Q(a,x-a)); return nice(v)&&F_r12econ2(v)<=99999; })); return c?{x:c[0],a:c[1]}:null; },
  p=>'that is the dollar holding of a fixed-product pool that also holds '+p.x+' tokens, and after any trade the tokens times the dollars must be what they were: find what a trader pays to take '+p.a+' tokens out, in dollars',
  (p,x)=>qm(x,Q(p.a,p.x-p.a)),
  (p,x)=>V_r12econ2(qm(x,Q(p.a,p.x-p.a)),[[qm(x,Q(p.a,p.x)),'every token is priced at the small-trade price, dollars over tokens'],[qd(x,Q(p.x-p.a)),'the average price of one token is given, not the whole payment'],[qm(x,Q(p.a,p.x+p.a)),'the tokens taken out are added to the pool, not taken from it']]));
/* owner's-loss: what holding would be worth to what the pool is worth, 2√r over 1 + r */
T('12·econ2.loss','12·econ2','dollars','dollars','the owner’s-loss technique',
  q=>{ if(F_r12econ2(q.v)<10) return null; const c=pk([[Q(4),Q(2),'four times'],[Q(9),Q(3),'nine times'],[Q(1,4),Q(1,2),'a quarter of'],[Q(1,9),Q(1,3),'a ninth of'],[Q(16),Q(4),'sixteen times']].filter(([r,s])=>nice(qm(q.v,qd(qm(Q(2),s),qa(Q(1),r)))))); return c?{r:c[0],s:c[1],w:c[2]}:null; },
  p=>'that is what simply holding the starting tokens and dollars of a fixed-product pool would now be worth, after the outside price of a token has become '+p.w+' its starting price; leaving the pool’s fees aside, it ends worth 2√r over 1 + r of holding, r the price factor: find what the pool is worth, in dollars',
  (p,x)=>qm(x,qd(qm(Q(2),p.s),qa(Q(1),p.r))),
  (p,x)=>V_r12econ2(qm(x,qd(qm(Q(2),p.s),qa(Q(1),p.r))),[[qm(x,qd(qm(Q(2),p.r),qa(Q(1),p.r))),'the root of the price factor is left out'],[qm(x,qd(qa(Q(1),p.r),qm(Q(2),p.s))),'the share is turned upside down, so the pool beats holding'],[x,'the pool is taken to keep pace with holding']]));
//@src
S('12·econ2.s_pool','12·econ2','dollars','a fixed-product pool',()=>{ const n=pk([20000,30000,40000,60000,80000,90000]), w=pk(WHO); return {v:Q(n),story:w+' looks up a fixed-product pool of tokens at '+AT()+': its dollar side holds '+n.toLocaleString('en-US')+' dollars.'}; });
S('12·econ2.s_order','12·econ2','shares','a large order to fill',()=>{ const n=pk([200,400,600,800,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' must buy shares for a client at '+AT()+', across more than one market: '+n.toLocaleString('en-US')+' shares.'}; });
S('12·econ2.s_sell','12·econ2','shares','a block of shares to buy back',()=>{ const n=pk([400,600,1200,1600,2400]), w=pk(WHO); return {v:Q(n),story:w+' is told at '+AT()+' to buy back a block of a company’s own shares, splitting it across markets: '+n.toLocaleString('en-US')+' shares.'}; });
