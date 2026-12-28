/* 10·econ4 Why Should the Same Thing Cost the Same Everywhere? (economics, rung 10). Techniques: basket-rate, shipping-band,
   mint-ratio, copy, real-rate, rate-parity, three-wishes. Numbers only from the page: a burger at 600 yen and 5.60 dollars (basket
   rate about 107); a pound of gold at 4.8665 dollars, shipping half a percent; a mint ratio of 15 against a market 15.5 (3.3% more);
   ten coins of 20 grams melted into eleven; a receipt for two shares, swap costs 0.10 + 0.15 = 0.25 dollars; 5% quoted against 3%
   prices; forward = today's rate × (1 + home rate)/(1 + foreign rate). Other prices, shipping costs, inflation rates and deposit
   rates are stated cases, chosen so the factors come out as small fractions (5% against 3% gives 105/103, which never does).
   Money in foreign currencies stays inside number links; the web's "pounds" are pounds of force, so no station uses them.
   No link: the three-wishes technique is a proof that three statements cannot all hold, true and false, not an amount. */
//@nl
const W_r10econ4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* basket-rate: the rate at which a basket costs the same, its price in one currency over its price in the other */
nl('10·econ4.basket',{cite:'the basket-rate technique',mk:()=>({h:pick([2,4,5,6,8])}),
  say:(p,x,nm)=>'a burger made to one recipe sells for '+nm+' yen in one country and '+p.h+' dollars in another; give the basket rate, the yen to the dollar that would make it cost the same in both',
  f:(x,p)=>qpos(x)&&qlt(x,Q(5000))?qd(x,Q(p.h)):null,
  w:(x,p)=>W_r10econ4(qd(x,Q(p.h)),[['the dollar price is put over the yen price',qd(Q(p.h),x)],['the two prices are multiplied',qm(x,Q(p.h))],['the yen price is read as the rate',x],['the dollar price is taken off the yen price',qlt(Q(p.h),x)?qsub(x,Q(p.h)):null],['the two prices are added',qa(x,Q(p.h))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.h+' = '+r});
/* shipping-band: the top (or foot) of the band is the metal ratio times one plus (or minus) the cost of shipping */
nl('10·econ4.band',{cite:'the shipping-band technique',mk:()=>({s:pick([2,4,5,10]),top:pick([true,false])}),
  say:(p,x,nm)=>'two currencies can each be turned into gold, so that one unit of the first holds as much as '+nm+' units of the second, and shipping gold costs '+p.s+'% of its value; give the '+(p.top?'top':'foot')+' of the band the rate stays in',
  f:(x,p)=>qpos(x)&&qlt(x,Q(500))?qm(x,Q(p.top?100+p.s:100-p.s,100)):null,
  w:(x,p)=>W_r10econ4(qm(x,Q(p.top?100+p.s:100-p.s,100)),[['the other edge of the band is given',qm(x,Q(p.top?100-p.s:100+p.s,100))],['the cost is added as units, not as a share',p.top?qa(x,Q(p.s)):(qlt(Q(p.s),x)?qsub(x,Q(p.s)):null)],['the cost of shipping is left out',x],['twice the cost of shipping is used',qm(x,Q(p.top?100+2*p.s:100-2*p.s,100))]]),
  ln:(x,p,r)=>qs(x)+' × (1 '+(p.top?'+':'−')+' '+p.s+'/100) = '+r});
/* mint-ratio: gold taken to the market, not the mint, buys the market ratio over the mint's 15, the gain in percent */
nl('10·econ4.melt',{cite:'the mint-ratio technique',mk:()=>({}),
  say:(p,x,nm)=>'a mint values an ounce of gold as 15 ounces of silver, but in the market an ounce of gold buys '+nm+' ounces; give how much more silver, in percent, the gold fetches in the market',
  f:x=>qpos(x)&&qlt(Q(15),x)&&qlt(x,Q(30))?qm(qd(qsub(x,Q(15)),Q(15)),Q(100)):null,
  w:x=>W_r10econ4(qm(qd(qsub(x,Q(15)),Q(15)),Q(100)),[['the extra ounces are read as the percent',qsub(x,Q(15))],['the extra is put over the market’s ounces, not the mint’s',qm(qd(qsub(x,Q(15)),x),Q(100))],['the market ounces are put over the mint’s without taking one off',qm(qd(x,Q(15)),Q(100))],['the mint’s 15 is read as the gain',Q(15)],['the mint is put over the market',qm(qd(Q(15),x),Q(100))]]),
  ln:(x,p,r)=>'('+qs(x)+' − 15) ÷ 15 × 100 = '+r});
/* rate-parity: the forward rate is today's rate times one plus the home rate over one plus the foreign rate */
nl('10·econ4.forward',{cite:'the rate-parity technique',mk:()=>pick([{h:12,f:5},{h:5,f:0},{h:10,f:0},{h:26,f:5}]),
  say:(p,x,nm)=>'one unit of a foreign currency costs '+nm+' units of the home currency today; home deposits pay '+p.h+'% a year and foreign deposits '+p.f+'%; give the rate for a swap agreed today for a year ahead',
  f:(x,p)=>qpos(x)&&qlt(x,Q(500))?qm(x,Q(100+p.h,100+p.f)):null,
  w:(x,p)=>W_r10econ4(qm(x,Q(100+p.h,100+p.f)),[['today’s rate is given for a year ahead',x],['the two factors are turned round',qm(x,Q(100+p.f,100+p.h))],['the rates are subtracted, not their factors divided',qm(x,Q(100+p.h-p.f,100))],['the home rate alone is used',qm(x,Q(100+p.h,100))],['the two rates are added',qm(x,Q(100+p.h+p.f,100))],['only the change is given, not the rate',qm(x,qsub(Q(100+p.h,100+p.f),Q(1)))],['the factor is used twice, as if for two years',qm(x,qm(Q(100+p.h,100+p.f),Q(100+p.h,100+p.f)))]]),
  ln:(x,p,r)=>qs(x)+' × '+(100+p.h)+'/'+(100+p.f)+' = '+r});
sd('10·econ4.cases','10·econ4','prices, ratios and rates',()=>pick([pick([400,600,500,240,300]),pick([4,5,10,20,50]),pick([Q(31,2),16,18,20]),pick([15,21,40,60])]));
//@st
const V_r10econ4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>99999||v.q>12||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r10econ4=a=>a.p/a.q;
/* copy: a share's price in dollars to the fair price of a receipt that stands for k of those shares */
T('10·econ4.copy','10·econ4','dollars','dollars','the copy technique',
  q=>{ if(!(q.v.p>0)||!(q.v.q>=1)||F_r10econ4(q.v)>5000) return null; const k=pk([2,3,4,5,10].filter(k=>nice(qm(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the price of one share of a foreign firm, already turned into dollars at the market rate; a receipt traded at home stands for '+p.k+' of those shares, held by a bank: find the receipt’s fair price, in dollars',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r10econ4(qm(x,Q(p.k)),[[x,'the receipt is taken to stand for one share'],[qd(x,Q(p.k)),'the share price is shared over the receipt'],[qa(x,Q(p.k)),'the number of shares is added to the price']]));
/* copy: how far a receipt trades above its fair price to the gain per receipt, less the cost of the swap */
T('10·econ4.gain','10·econ4','dollars','dollars','the copy technique',
  (q,c)=>{ if(!(q.v.p>0)||!(q.v.q>=1)||F_r10econ4(q.v)>50) return null; const s=pk([Q(1,4),Q(1,2),Q(1,10)].filter(s=>F_r10econ4(q.v)>F_r10econ4(s)&&nice(qa(q.v,qn(s))))); return s?{s}:null; },
  p=>'that is how far a receipt for foreign shares trades above its fair price; turning shares into receipts costs '+(p.s.p*100/p.s.q)+' cents a receipt in fees and trading costs together: find the gain on each receipt from buying the shares and selling receipts, in dollars',
  (p,x)=>qa(x,qn(p.s)),
  (p,x)=>V_r10econ4(qa(x,qn(p.s)),[[x,'the cost of the swap is forgotten'],[qa(x,p.s),'the cost is added to the gap'],[qa(x,qn(qm(p.s,Q(2)))),'the cost is counted on both sides of the trade']]),{par:1});
/* mint-ratio: grams of silver in an old coin to grams in each new coin when every n are melted into n + 1 of the same face value */
T('10·econ4.recoin','10·econ4','grams','grams','the mint-ratio technique',
  q=>{ if(!(q.v.p>0)||!(q.v.q>=1)||F_r10econ4(q.v)>1000) return null; const n=pk([10,9,4,5,3].filter(n=>nice(qm(q.v,Q(n,n+1))))); return n?{n}:null; },
  p=>'that is the silver in one coin; a ruler melts every '+p.n+' such coins into '+(p.n+1)+' coins of the same face value: find the silver in each new coin, in grams',
  (p,x)=>qm(x,Q(p.n,p.n+1)),
  (p,x)=>V_r10econ4(qm(x,Q(p.n,p.n+1)),[[qm(x,Q(p.n+1,p.n)),'the share is turned upside down'],[x,'the new coin is taken to hold as much as the old'],[qa(x,qn(Q(1))),'one gram is taken off each coin'],[qd(x,Q(p.n+1)),'one coin’s silver is shared over all the new coins'],[qm(x,Q(p.n)),'the silver of all the old coins is given']]));
/* real-rate: the quoted rate to the real rate, quoted factor over price factor, less one, in percent */
T('10·econ4.real','10·econ4','percent','percent','the real-rate technique',
  (q,c)=>{ if(!(q.v.p>0)||!(q.v.q>=1)||F_r10econ4(q.v)>200) return null; const i=pk([10,20,25,50].filter(i=>F_r10econ4(q.v)>i&&nice(qa(qm(qa(Q(100),q.v),Q(100,100+i)),Q(-100))))); return i?{i}:null; },
  p=>'that is the rate a loan pays a year in money, in a country where prices rise '+p.i+'% a year; one plus the quoted rate equals one plus the real rate times one plus the inflation rate: find the real rate, the rate paid in baskets, in percent',
  (p,x)=>qa(qm(qa(Q(100),x),Q(100,100+p.i)),Q(-100)),
  (p,x)=>V_r10econ4(qa(qm(qa(Q(100),x),Q(100,100+p.i)),Q(-100)),[[qa(x,Q(-p.i)),'the inflation rate is simply taken off, which is only close when both are small'],[qm(qa(Q(100),x),Q(100,100+p.i)),'the one is not taken off the factor'],[qa(x,Q(p.i)),'inflation is added to the quoted rate']]));
//@src
S('10·econ4.s_coin','10·econ4','grams','silver in an old coin',()=>{ const n=pk([10,20,30,40]), w=pk(WHO); return {v:Q(n),story:w+' weighs the silver in an old coin at '+AT()+': '+n+' grams.'}; });
S('10·econ4.s_share','10·econ4','dollars','a foreign share’s price',()=>{ const n=pk([10,12,15,20,25,40]), w=pk(WHO); return {v:Q(n),story:w+' looks up a foreign firm’s share at '+AT()+': at the market rate it costs '+n+' dollars.'}; });
S('10·econ4.s_loan','10·econ4','percent','a loan’s quoted rate',()=>{ const n=pk([12,15,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' is offered a loan at '+AT()+' that pays '+n+'% a year in money.'}; });
