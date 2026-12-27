/* 5·cvl How Do You Add Up a Product’s Energy and Emissions? (civil engineering, rung 5). Techniques: factor, inventory, life,
   footprint, ratio-chain. Numbers only from the page (its own round working numbers): 8 kg of dust a tonne of coal, 0.02 kg a tonne of
   clay moved, 0.05 kg a kilometre of dirt road; a bag filter catching 95%, a second catching half; a site total of 500 kg; a paper cup
   0.5 MJ a drink, a mug 5.9 + 0.1 MJ to make and scrap and 0.2 MJ a wash; a river limit of 10 g of nitrogen a cubic metre, 2 g already
   there; 3000 m³ of rain water and 2000 m³ drawn a hectare; 0.125 m³ of water behind each kilogram picked; changes of 1.1, 1.5, 0.8
   and 0.75 that multiply. All techniques linked. */
//@nl
const W_r05cvl=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* life: a mug’s energy a drink over n drinks, (5.9 + 0.1)/n + 0.2 megajoules */
nl('5·cvl.mug',{cite:'the life technique',mk:()=>({}),
  say:(p,x,nm)=>'a washable mug takes 6 megajoules to make and scrap, and each wash takes 1/5 of a megajoule; over a life of '+nm+' drinks, give the megajoules for each drink served',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=999?qa(Q(6,n),Q(1,5)):null; },
  w:x=>{ const n=wh(x); return W_r05cvl(qa(Q(6,n),Q(1,5)),[['the washing is left out',Q(6,n)],['the washing is shared out over the drinks as if done once',Q(31,5*n)],['the making and scrapping are left out, as if the mug were free',Q(1,5)],['the whole life’s energy is given, not each drink’s',qa(Q(6),Q(n,5))],['the washing is counted twice',qa(Q(6,n),Q(2,5))]]); },
  ln:(x,p,r)=>'6/'+qs(x)+' + 1/5 = '+r});
/* ratio-chain: the changes of the parts of a chain multiply */
nl('5·cvl.chain',{cite:'the ratio-chain technique',mk:()=>({k:pick([Q(11,10),Q(3,2),Q(4,5),Q(3,4)])}),
  say:(p,x,nm)=>'a total is written as a chain of ratios, each bottom cancelling the next top; one ratio changes by a factor of '+nm+' and the rest together by a factor of '+qs(p.k)+'; give the factor the total changes by',
  f:(x,p)=>qpos(x)&&x.q<=10&&x.p<=30?qm(x,p.k):null,
  w:(x,p)=>W_r05cvl(qm(x,p.k),[['the changes are added as percents, not multiplied',qsub(qa(x,p.k),Q(1))],['the rest of the chain is left out',x],['the second factor is divided, not multiplied',qd(x,p.k)],['the factors are added',qa(x,p.k)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+' = '+r});
/* inventory: one source’s share of a site’s total, in percent */
nl('5·cvl.share',{cite:'the inventory technique',mk:()=>({t:pick([200,400,500,500])}),
  say:(p,x,nm)=>'a site’s source list adds to '+p.t+' kg of dust, and one source gives off '+nm+' kg of it; give that source’s share of the total, in percent',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<p.t?Q(100*n,p.t):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05cvl(Q(100*n,p.t),[['the share is left as a fraction, not turned into percent',Q(n,p.t)],['the rest of the site’s share is given',Q(100*(p.t-n),p.t)],['the total is divided by the source',Q(100*p.t,n)],['the share is taken per thousand, not per hundred',Q(1000*n,p.t)],['the kilograms are taken as the percent',n]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.t+' × 100 = '+r});
sd('5·cvl.counts','5·cvl','drinks a mug serves, and kilograms from one source',()=>pick([pick([10,20,30,60,100]),pick([60,80,160,200])]));
//@st
const V_r05cvl=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r05cvl=(a,b)=>qa(a,qn(b));
/* factor: tonnes of coal burned or clay moved to kilograms of dust given off, activity times release factor */
T('5·cvl.dust','5·cvl','tonnes','kilograms','the factor technique',
  q=>{ const c=pk([['coal burned in a brick kiln',Q(8),'8 kilograms'],['clay moved about a yard',Q(1,50),'0.02 of a kilogram']].filter(c=>nice(qm(q.v,c[1]))&&qf(q.v)<=5000)); return c?{s:c[0],k:c[1],t:c[2]}:null; },
  p=>'that is '+p.s+', and its release factor is about '+p.t+' of dust for each tonne: find the dust given off, in kilograms',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r05cvl(qm(x,p.k),[[qd(x,p.k),'the tonnes are divided by the factor'],[qa(x,p.k),'the factor is added to the tonnes'],[x,'each tonne is taken to give one kilogram'],[qm(x,qm(p.k,Q(1000))),'the tonnes are turned into kilograms before the factor for a tonne is used']]));
/* factor: kilometres driven on a dirt road to kilograms of dust */
T('5·cvl.road','5·cvl','kilometres','kilograms','the factor technique',
  q=>nice(qm(q.v,Q(1,20)))&&qf(q.v)<=20000?{}:null,
  ()=>'that is how far trucks drive on a dirt road, giving off about 0.05 of a kilogram of dust for each kilometre: find the dust given off, in kilograms',
  (p,x)=>qm(x,Q(1,20)),
  (p,x)=>V_r05cvl(qm(x,Q(1,20)),[[qm(x,Q(20)),'the kilometres are divided by 0.05 instead of multiplied'],[qm(x,Q(1,2)),'0.05 is read as a half'],[x,'each kilometre is taken to give a kilogram']]));
/* factor: kilograms of dust reaching a filter, or two filters in a row, to kilograms let through */
T('5·cvl.filter','5·cvl','kilograms','kilograms','the factor technique',
  q=>{ const c=pk([[1,'a bag filter that catches 95% of what reaches it',Q(1,20)],[2,'a bag filter that catches 95% of what reaches it, then a second filter that catches half of what the first lets through',Q(1,40)]].filter(c=>nice(qm(q.v,c[2])))); return c?{n:c[0],s:c[1],k:c[2]}:null; },
  p=>'that is the dust reaching '+p.s+': find the dust let through, in kilograms',
  (p,x)=>qm(x,p.k),
  (p,x)=>p.n===1?V_r05cvl(qm(x,p.k),[[qm(x,Q(19,20)),'the catch is used, not the share let through'],[x,'the filter is forgotten'],[qd(x,Q(19,20)),'the dust is divided by the catch']])
    :V_r05cvl(qm(x,p.k),[[qm(x,Q(1,20)),'the second filter is forgotten'],[qm(x,Q(19,40)),'the catches are multiplied, not the shares let through'],[qm(x,Q(1,2)),'only the second filter is counted']]));
/* footprint: kilograms of nitrogen washed into a river to cubic metres of diluting water, the waste over the room left */
T('5·cvl.dilute','5·cvl','kilograms','cubic metres','the footprint technique',
  q=>{ const c=pk([[10,2],[10,2],[10,5],[10,6]].filter(c=>{ const v=qm(q.v,Q(1000,c[0]-c[1])); return nice(v)&&qf(v)<=99999; })); return c?{L:c[0],a:c[1]}:null; },
  p=>'that is the nitrogen a crop’s fertilizer washes into a river that may carry at most '+p.L+' grams of nitrogen a cubic metre and already carries '+p.a+', a kilogram being 1000 grams: find the diluting water, in cubic metres',
  (p,x)=>qm(x,Q(1000,p.L-p.a)),
  (p,x)=>V_r05cvl(qm(x,Q(1000,p.L-p.a)),[[qm(x,Q(1000,p.L)),'the nitrogen is divided by the limit, not by the room left under it'],[qd(x,Q(p.L-p.a)),'the kilograms are not turned into grams'],[qm(x,Q(1000,p.a)),'the nitrogen is divided by what the river already carries']]));
/* footprint: diluting water a hectare to all three kinds of water a hectare */
T('5·cvl.water','5·cvl','cubic metres','cubic metres','the footprint technique',
  (q,c)=>qf(q.v)<=90000?{}:null,
  ()=>'that is the diluting water a hectare of a crop needs in a season, and the same hectare takes up 3000 cubic metres of rain water held in the soil and 2000 cubic metres pumped from a well: find all the water behind the hectare, in cubic metres',
  (p,x)=>qa(x,Q(5000)),
  (p,x)=>V_r05cvl(qa(x,Q(5000)),[[qa(x,Q(3000)),'the drawn water is left out'],[qa(x,Q(2000)),'the rain water is left out'],[Q(5000),'the diluting water is left out']]),{par:1});
/* footprint: tonnes of a crop shipped to cubic metres of carried water, 0.125 m³ behind each kilogram */
T('5·cvl.carried','5·cvl','tonnes','cubic metres','the footprint technique',
  (q,c)=>nice(qm(q.v,Q(125)))&&qf(q.v)<=799?{}:null,
  ()=>'that is a crop shipped abroad, with 0.125 of a cubic metre of water behind each kilogram of it, and a tonne is 1000 kilograms: find the water carried with it, in cubic metres',
  (p,x)=>qm(x,Q(125)),
  (p,x)=>V_r05cvl(qm(x,Q(125)),[[qm(x,Q(1,8)),'the tonnes are taken as kilograms'],[qm(x,Q(1000)),'each kilogram is taken to carry a whole cubic metre'],[qm(x,Q(8000)),'the kilograms are divided by 0.125 instead of multiplied']]));
//@src
S('5·cvl.s_coal','5·cvl','tonnes','coal for a kiln',()=>{ const n=pk([20,50,100,200,300]), w=pk(WHO); return {v:Q(n),story:w+' reads the coal a brick kiln burned last month at '+AT()+': '+n+' tonnes.'}; });
S('5·cvl.s_nitro','5·cvl','kilograms','nitrogen off a field',()=>{ const n=pk([4,8,10,16,20,40]), w=pk(WHO); return {v:Q(n),story:w+' works out the nitrogen a field of tomatoes washes into the river in a season at '+AT()+': '+n+' kilograms.'}; });
