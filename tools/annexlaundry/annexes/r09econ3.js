/* 9·econ3 What Happens to a Share When the Company Splits It? (economics, rung 9). Techniques: split, cheap-issue, payout,
   floating-price, index, total-return, clearing-price, swap-ratio, options-count, plan, deal-chance, price-paid, rounds, ladder,
   ten-votes. Money on the page has no unit; dollars is the web's unit for it. Numbers only from the page: split 2 for 1, one free
   share for every four held (count up a quarter, price to four fifths); one new share for every four held at half the price (10 to 9);
   dividend 2 on 50; a loan of 100,000 turning into shares at nine tenths of the price; divisor 3, index 50; 6 a year twice (112.4);
   0.9 of a buyer's share for each target share; options at 20 with shares at 50; offer 36, fallback 26; like sales at 9 times
   earnings; 2 million for a quarter after the money; money back first or a quarter; k votes a share needs 1/(k + 1) of the shares.
   Other cases (other ratios, prices, shares sold) are stated as cases.
   No link: clearing-price runs down a book of bids, an order, not one amount carried in; plan is the cheap-issue link with one
   holder left out, which the cheap-issue station already deals. */
//@nl
const W_r09econ3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* deal-chance: (price − fallback) ÷ (offer − fallback) */
nl('9·econ3.deal',{cite:'the deal-chance technique',mk:()=>pick([{o:36,b:26},{o:40,b:30},{o:30,b:24},{o:50,b:40},{o:20,b:10},{o:12,b:6},{o:16,b:8},{o:9,b:4},{o:100,b:90},{o:60,b:50},{o:80,b:70},{o:24,b:12},{o:30,b:20},{o:150,b:140},{o:200,b:190}]),
  say:(p,x,nm)=>'a firm agrees to be bought for '+p.o+' a share in cash, and it would fall back to '+p.b+' if the deal failed; its shares trade at '+nm+': give the market’s chance that the deal closes',
  f:(x,p)=>qpos(x)&&qlt(Q(p.b),x)&&qlt(x,Q(p.o))?qd(qsub(x,Q(p.b)),Q(p.o-p.b)):null,
  w:(x,p)=>W_r09econ3(qd(qsub(x,Q(p.b)),Q(p.o-p.b)),[['the chance of failing is given',qd(qsub(Q(p.o),x),Q(p.o-p.b))],['the price is put over the offer',qd(x,Q(p.o))],['the gap to the offer is put over the offer',qd(qsub(Q(p.o),x),Q(p.o))],['the gap above the fallback is given, not a chance',qsub(x,Q(p.b))],['the gap below the offer is given',qsub(Q(p.o),x)]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.b+') ÷ ('+p.o+' − '+p.b+') = '+r});
/* ladder: an investor with its money first or its share, whichever is more */
nl('9·econ3.ladder',{cite:'the ladder technique',mk:()=>pick([{m:2,s:Q(1,4)},{m:3,s:Q(1,5)},{m:1,s:Q(1,3)},{m:4,s:Q(1,4)}]),
  say:(p,x,nm)=>'an investor holds '+qs(p.s)+' of a firm’s shares with a right to take its '+p.m+' million back first if the firm is sold, or its '+qs(p.s)+' instead, whichever is more; the firm sells for '+nm+' million: give the investor’s part in millions',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(60),x)) return null; return qlt(x,Q(p.m))?x:(qlt(qm(x,p.s),Q(p.m))?Q(p.m):qm(x,p.s)); },
  w:(x,p)=>{ const r=qlt(x,Q(p.m))?x:(qlt(qm(x,p.s),Q(p.m))?Q(p.m):qm(x,p.s)); return W_r09econ3(r,[['only its share is taken, the right to money first forgotten',qm(x,p.s)],['only its money back is taken',Q(p.m)],['it is given its money back and its share too',qa(Q(p.m),qm(x,p.s))],['the founders’ part is given',qlt(r,x)?qsub(x,r):null]]); },
  ln:(x,p,r)=>'max(min('+qs(x)+', '+p.m+'), '+qs(p.s)+' × '+qs(x)+') = '+r});
/* ten-votes: with k votes on one kind of share, half the votes needs 1/(k + 1) of all shares */
nl('9·econ3.votes',{cite:'the ten-votes technique',mk:()=>({}),
  say:(p,x,nm)=>'one kind of share carries '+nm+' votes and the other kind one; give the smallest part of all shares the first kind must be to hold half the votes',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=11?Q(1,k+1):null; },
  w:x=>{ const k=wh(x); return W_r09econ3(Q(1,k+1),[['the votes a share are turned upside down, with no one added',Q(1,k)],['half of all shares is taken, as if votes were shares',Q(1,2)],['one is taken away, not added',k>2?Q(1,k-1):null],['the half is taken of the upside-down count',Q(1,2*k)]]); },
  ln:(x,p,r)=>'1 ÷ ('+qs(x)+' + 1) = '+r});
/* options-count: options on n shares add n × (1 − option price ÷ share price) */
nl('9·econ3.options',{cite:'the options-count technique',mk:()=>pick([{k:20,s:50},{k:30,s:40},{k:10,s:40},{k:25,s:50},{k:20,s:30}]),
  say:(p,x,nm)=>'staff hold options to buy '+nm+' shares at '+p.k+' each, and the shares trade at '+p.s+'; give how many shares the options add to the count, once their money buys shares back',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1) return null; const v=qm(x,Q(p.s-p.k,p.s)); return v.q===1?v:null; },
  w:(x,p)=>W_r09econ3(qm(x,Q(p.s-p.k,p.s)),[['every option is counted as a new share',x],['the shares bought back are given',qm(x,Q(p.k,p.s))],['the price gap is put over the option price, not the share price',qm(x,Q(p.s-p.k,p.k))]]),
  ln:(x,p,r)=>qs(x)+' × (1 − '+p.k+'/'+p.s+') = '+r});
/* floating-price: a loan turns into the amount over a fraction of the day's price */
nl('9·econ3.float',{cite:'the floating-price technique',mk:()=>({L:pick([900,1800,2700,4500])}),
  say:(p,x,nm)=>'a lender of '+p.L.toLocaleString('en-US')+' may turn the loan into shares at nine tenths of the day’s share price, which is '+nm+'; give the shares it turns into',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(Q(p.L),qm(x,Q(9,10))); return v.q===1?v:null; },
  w:(x,p)=>W_r09econ3(qd(Q(p.L),qm(x,Q(9,10))),[['the full price is used, not nine tenths',qd(Q(p.L),x)],['the price is raised by a tenth, not cut',qd(Q(p.L),qm(x,Q(11,10)))],['the loan is multiplied by nine tenths of the price',qm(Q(p.L),qm(x,Q(9,10)))]]),
  ln:(x,p,r)=>p.L+' ÷ (0.9 × '+qs(x)+') = '+r});
/* total-return: a growth with dividends put back, the same for two years, multiplies */
nl('9·econ3.total',{cite:'the total-return technique',mk:()=>({}),
  say:(p,x,nm)=>'an index that puts dividends back grows '+nm+' in every 100 each year, price change and dividends together; give where it stands after two such years, from 100',
  f:x=>{ const n=wh(x); if(!n||n<1||n>100) return null; const g=Q(100+n,100), v=qm(Q(100),qm(g,g)); return v.q<=12&&v.p<=999?v:null; },
  w:x=>{ const n=wh(x), g=Q(100+n,100); return W_r09econ3(qm(Q(100),qm(g,g)),[['the two growths are added, not multiplied',100+2*n],['one year only is counted',100+n],['the growth is squared but the 100 is forgotten',qm(g,g)]]); },
  ln:(x,p,r)=>'100 × (1 + '+qs(x)+'/100)² = '+r});
/* swap-ratio: new shares = offer over the buyer's price, times the target's count */
nl('9·econ3.swap',{cite:'the swap-ratio technique',mk:()=>pick([{o:36,b:40},{o:24,b:40},{o:30,b:20},{o:15,b:20}]),
  say:(p,x,nm)=>'a firm whose shares trade at '+p.b+' pays '+p.o+' for each share of a target with '+nm+' million shares, paid in its own shares; give the new shares issued, in millions',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qm(x,Q(p.o,p.b)):null,
  w:(x,p)=>W_r09econ3(qm(x,Q(p.o,p.b)),[['the ratio is turned upside down',qm(x,Q(p.b,p.o))],['each target share is swapped for one share',x],['the offer is multiplied by the count, as money',qm(x,Q(p.o))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.o+'/'+p.b+' = '+r});
sd('9·econ3.counts','9·econ3','votes a share, prices and counts of shares',()=>pick([pick([2,3,4,5,9,10]),pick([28,30,32,34,35]),pick([2,4,5,6,8,10]),pick([100,200,500,1000])]));
//@st
const V_r09econ3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999*v.q||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r09econ3=a=>a.p/a.q;
/* split: a share's price before a split to its price after, divided by the count's factor */
T('9·econ3.split','9·econ3','dollars','dollars','the split technique',
  q=>{ const c=pk([[Q(2),'each share becomes two'],[Q(3),'each share becomes three'],[Q(5,4),'one free share is handed out for every four held']].filter(([k])=>nice(qd(q.v,k)))); return c?{k:c[0],t:c[1]}:null; },
  p=>'that is a share’s price the day before a split in which '+p.t+', so the count of shares is multiplied by '+qs(p.k)+' and nobody is richer: find the price after, in dollars',
  (p,x)=>qd(x,p.k),
  (p,x)=>V_r09econ3(qd(x,p.k),[[qm(x,p.k),'the price is multiplied by the count’s factor'],[x,'the price is taken to stay as it was'],[qd(x,qa(p.k,Q(1))),'one is added to the factor before dividing']]));
/* payout: a dividend leaves the price */
T('9·econ3.dividend','9·econ3','dollars','dollars','the payout technique',
  (q,c)=>{ const d=pk([1,2,3,5].filter(d=>F_r09econ3(q.v)>4*d)); return d?{d}:null; },
  p=>'that is a share’s price the day before it pays a dividend of '+p.d+' a share to whoever holds it, and the cash leaves the firm with the dividend: find about where the price opens next morning, in dollars',
  (p,x)=>qa(x,Q(-p.d)),
  (p,x)=>V_r09econ3(qa(x,Q(-p.d)),[[x,'the price is taken to stay, as if the cash stayed in the firm'],[qa(x,Q(p.d)),'the dividend is added to the price'],[qa(x,Q(-2*p.d)),'the dividend is taken off twice']]),{par:1});
/* cheap-issue: one new share for every r held at a fraction h of the price: (r + h) ÷ (r + 1) of the old price */
T('9·econ3.issue','9·econ3','dollars','dollars','the cheap-issue technique',
  q=>{ const c=pk([[4,Q(1,2)],[2,Q(1,2)],[5,Q(4,5)],[3,Q(1,2)],[4,Q(3,4)]].filter(([r,h])=>nice(qm(q.v,Q(r*h.q+h.p,(r+1)*h.q))))); return c?{r:c[0],h:c[1]}:null; },
  p=>'that is a share’s price before its firm offers every holder one new share for every '+p.r+' held at '+qs(p.h)+' of that price; the price after is the old value plus the money raised, over the old count plus the new: find it in dollars',
  (p,x)=>qm(x,Q(p.r*p.h.q+p.h.p,(p.r+1)*p.h.q)),
  (p,x)=>V_r09econ3(qm(x,Q(p.r*p.h.q+p.h.p,(p.r+1)*p.h.q)),[[qm(x,p.h),'the new shares’ price is taken as the price after'],[qm(x,qd(qa(Q(1),p.h),Q(2))),'the two prices are averaged without weighting by the counts'],[qm(x,Q(p.r,p.r+1)),'the money raised is forgotten']]));
/* rounds: new money for a share of the firm after the round, to the value after */
T('9·econ3.post','9·econ3','dollars','dollars','the rounds technique',
  q=>{ const s=pk([Q(1,4),Q(1,5),Q(1,3),Q(1,10)].filter(s=>nice(qd(q.v,s))&&F_r09econ3(qd(q.v,s))<=99999)); return s?{s}:null; },
  p=>'that is the new money an investor puts into a firm for '+qs(p.s)+' of it after the money goes in: find the firm’s value after the round, in dollars',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r09econ3(qd(x,p.s),[[qm(x,p.s),'the money is multiplied by the share'],[qa(qd(x,p.s),qn(x)),'the value before is given'],[qd(x,qa(Q(1),qn(p.s))),'the share kept by the old holders is used']]));
/* rounds: new money for a share after, to the value before: after less the new money */
T('9·econ3.pre','9·econ3','dollars','dollars','the rounds technique',
  (q,c)=>{ const s=pk([Q(1,4),Q(1,5),Q(1,3),Q(1,10)].filter(s=>nice(qm(q.v,qd(qa(Q(1),qn(s)),s)))&&F_r09econ3(qd(q.v,s))<=99999)); return s?{s}:null; },
  p=>'that is the new money an investor puts into a firm for '+qs(p.s)+' of it after the money goes in; the value before is the value after less the new money: find the value before, in dollars',
  (p,x)=>qm(x,qd(qa(Q(1),qn(p.s)),p.s)),
  (p,x)=>V_r09econ3(qm(x,qd(qa(Q(1),qn(p.s)),p.s)),[[qd(x,p.s),'the value after is given'],[qd(x,qa(Q(1),qn(p.s))),'the money is put over the share kept, not the share sold'],[qm(x,qd(Q(1),p.s)),'the new money is not taken off and the share is read as a count']]));
/* price-paid: a year's operating earnings to a price by like sales */
T('9·econ3.like','9·econ3','dollars','dollars','the price-paid technique',
  q=>{ const k=pk([9,8,10,12].filter(k=>nice(qm(q.v,Q(k)))&&F_r09econ3(q.v)*k<=99999)); return k?{k}:null; },
  p=>'that is a firm’s operating earnings for a year, and like firms sold lately went for '+p.k+' times a year’s operating earnings: find its price by like sales, in dollars',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r09econ3(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the earnings are divided by the ratio'],[qa(x,Q(p.k)),'the ratio is added'],[qm(x,Q(p.k-1)),'one year’s earnings are taken off, as if already paid']]));
//@src
S('9·econ3.s_price','9·econ3','dollars','a share’s price',()=>{ const n=pk([20,40,48,50,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' reads a share’s closing price on a screen at '+AT()+': '+n+' dollars.'}; });
S('9·econ3.s_round','9·econ3','dollars','money for a start-up',()=>{ const n=pk([2000,5000,10000,20000]), w=pk(WHO); return {v:Q(n),story:w+' agrees at '+AT()+' to put '+n.toLocaleString('en-US')+' dollars into a small start-up.'}; });
