/* 18·econ2 What Do Elasticities Predict? (economics). Techniques: sign, shares, advertising-share, derived-demand, rebound, same-charge,
   value-added, best-tariff, union, two-flinch, productivity. Numbers from the page: tea against coffee +0.4, lunches against income +1.6;
   advertising elasticity 0.1 over an own elasticity of −4 (the other pairs are stated cases); labour 60% of a job's cost and demand −1.5
   (the other shares and elasticities stated cases); parts 60% of a bicycle's world price, none taxed; best tariff one over the foreign
   supply's elasticity; apples 2 and 1 at the gate with 1 to ship; shoes from a partner at 9 and outside at 8; cloth 1 a metre, a haircut
   half an hour.
   No link: the shares technique and the two-flinch technique end in a check or a verdict (adds to one, more than one), not an amount. */
//@nl
const W_r18econ2=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* best-tariff: one over the elasticity of foreign supply, in percent */
nl('18·econ2.tariff',{cite:'the best-tariff technique',mk:()=>({}),
  say:(p,x,nm)=>'a country buys enough wool to move the world price, and foreign supply has elasticity '+nm+'; give the tariff, in percent, that leaves the country best off',
  f:x=>qpos(x)?qd(Q(100),x):null,
  w:x=>W_r18econ2(qd(Q(100),x),[['the elasticity is multiplied in, not divided',qm(Q(100),x)],['one is added to the elasticity first',qd(Q(100),qa(x,Q(1)))],['the elasticity is read as the tariff in percent',x]]),
  ln:(x,p,r)=>'100 ÷ '+qs(x)+' = '+r});
/* rebound: fuel against efficiency, −(1 + ε) with ε = −size */
nl('18·econ2.rebound',{cite:'the rebound technique',mk:()=>({}),
  say:(p,x,nm)=>'demand for light has a constant own price elasticity of −'+nm+', more than one in size; give the percent rise in power burned for each percent gain in the lamps’ efficiency',
  f:x=>qpos(x)&&qlt(Q(1),x)?qsub(x,Q(1)):null,
  w:x=>W_r18econ2(qsub(x,Q(1)),[['the change in light bought is taken as the change in power',x],['one is added, not taken away',qa(x,Q(1))],['the elasticity is turned upside down',qd(Q(1),x)]]),
  ln:(x,p,r)=>'−(1 + (−'+qs(x)+')) = '+qs(x)+' − 1 = '+r});
/* same-charge: the dear grade's price in cheap ones, after the same charge on each */
nl('18·econ2.grade',{cite:'the same-charge technique',mk:()=>({b:pick([1,1,2]),t:pick([1,2,3])}),
  say:(p,x,nm)=>'at the farm gate the best apples sell at '+nm+' a kilo and the plain ones at '+p.b+', and shipping to a far city adds '+p.t+' a kilo to each; give the best apples’ price in the city measured in plain ones',
  f:(x,p)=>qlt(Q(p.b),x)?qd(qa(x,Q(p.t)),Q(p.b+p.t)):null,
  w:(x,p)=>W_r18econ2(qd(qa(x,Q(p.t)),Q(p.b+p.t)),[['the price at the farm gate is kept',qd(x,Q(p.b))],['the charge is added to the best grade only',qd(qa(x,Q(p.t)),Q(p.b))],['the charge is added to the plain grade only',qd(x,Q(p.b+p.t))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.t+') ÷ ('+p.b+' + '+p.t+') = '+r});
/* productivity: the wage is the cloth an hour makes; a haircut costs the wage times its time */
nl('18·econ2.haircut',{cite:'the productivity technique',mk:()=>pick([{h:Q(1,2),t:'half an hour'},{h:Q(1,3),t:'a third of an hour'},{h:Q(1,4),t:'a quarter of an hour'}]),
  say:(p,x,nm)=>'in a country a worker weaves '+nm+' metres of cloth an hour, cloth sells at 1 a metre, and one wage holds for weaving and cutting hair; a haircut takes '+p.t+': give its price',
  f:(x,p)=>qpos(x)?qm(x,p.h):null,
  w:(x,p)=>W_r18econ2(qm(x,p.h),[['the wage is divided by the time, not multiplied',qd(x,p.h)],['the haircut is priced at an hour’s wage',x],['the haircut is priced like cloth, at its time alone',p.h]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.h)+' = '+r});
/* union: each diverted unit costs the partner's cost less the outsider's */
nl('18·econ2.divert',{cite:'the union technique',mk:()=>pick([{c:9,o:8,t:3},{c:10,o:8,t:3},{c:7,o:6,t:2}]),
  say:(p,x,nm)=>'a union drops its tariff of '+p.t+' a pair for a partner that makes shoes at '+p.c+', and '+nm+' pairs a month that came from outside at '+p.o+' now come from the partner; give what the country pays more abroad each month',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?Q(n*(p.c-p.o)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r18econ2(Q(n*(p.c-p.o)),[['the tariff lost is taken as the cost',n*p.t],['the partner’s whole price is counted',n*p.c],['the buyers’ saving is taken as the cost',n*(p.o+p.t-p.c)]]); },
  ln:(x,p,r)=>qs(x)+' × ('+p.c+' − '+p.o+') = '+r});
sd('18·econ2.counts','18·econ2','elasticities, prices and pairs',()=>pick([Q(3,2),Q(5,2),2,3,4,5,10,20,40]));
//@st
const qsub_r18econ2=(a,b)=>qa(a,qn(b));
const V_r18econ2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* sign: a percent change in the cause times the elasticity */
T('18·econ2.sign','18·econ2','percent','percent','the sign technique',
  q=>{ if(qf(q.v)>100) return null; const c=pk([0,1].filter(i=>nice(qm(q.v,[Q(8,5),Q(2,5)][i])))); return c==null?null:{c}; },
  p=>p.c===0?'that is a rise in buyers’ incomes, and lunches have an income elasticity of 1.6, a good bought more than in step with income: find the percent rise in lunches bought'
    :'that is a rise in the price of coffee, and tea has a cross elasticity of +0.4 against it, a good that stands in for coffee: find the percent rise in tea bought',
  (p,x)=>qm(x,p.c===0?Q(8,5):Q(2,5)),
  (p,x)=>V_r18econ2(qm(x,p.c===0?Q(8,5):Q(2,5)),p.c===0?[[x,'the good is taken to be bought in step with income'],[qd(x,Q(8,5)),'the change is divided by the elasticity'],[qm(x,Q(3,5)),'only the part of the elasticity above one is used']]
    :[[x,'tea is taken to rise in step with coffee’s price'],[qd(x,Q(2,5)),'the change is divided by the elasticity'],[qm(x,Q(3,5)),'one less the elasticity is used']]));
/* derived-demand: hiring elasticity = labour's share × product's elasticity */
T('18·econ2.hours','18·econ2','percent','percent','the derived-demand technique',
  q=>{ if(qf(q.v)>50) return null; const c=pk([[Q(3,5),Q(3,2),'60','1.5'],[Q(1,2),Q(2),'50','2'],[Q(2,5),Q(3,2),'40','1.5'],[Q(3,5),Q(1,2),'60','0.5']].filter(c=>nice(qm(q.v,qm(c[0],c[1]))))); return c?{s:c[0],e:c[1],st:c[2],et:c[3]}:null; },
  p=>'that is a rise in a wage; labour is '+p.st+' percent of the cost of each job, the price follows the cost, demand for the jobs has elasticity −'+p.et+', and nothing can stand in for an hour of work: find the percent fall in hours hired',
  (p,x)=>qm(x,qm(p.s,p.e)),
  (p,x)=>V_r18econ2(qm(x,qm(p.s,p.e)),[[qm(x,p.s),'the price rise is given, not the fall in hours'],[qm(x,p.e),'labour’s share of cost is left out'],[x,'the hours are taken to fall as much as the wage rises']]));
/* value-added: with parts free, protection is the tariff over the value-added share */
T('18·econ2.protect','18·econ2','percent','percent','the value-added technique',
  q=>{ if(qf(q.v)>50) return null; const a=pk([[Q(3,5),'60'],[Q(1,2),'50'],[Q(3,4),'75'],[Q(2,5),'40']].filter(a=>nice(qd(q.v,qsub_r18econ2(Q(1),a[0]))))); return a?{a:a[0],t:a[1]}:null; },
  p=>'that is a tariff on a finished good whose parts come in free and make up '+p.t+' percent of its world price: find the protection it gives the value added, in percent',
  (p,x)=>qd(x,qsub_r18econ2(Q(1),p.a)),
  (p,x)=>V_r18econ2(qd(x,qsub_r18econ2(Q(1),p.a)),[[x,'the protection is taken as the tariff'],[qm(x,qsub_r18econ2(Q(1),p.a)),'the tariff is multiplied by the value-added share'],[qd(x,p.a),'the tariff is put over the parts’ share']]));
/* advertising-share: advertising spend = takings × advertising elasticity over the own price elasticity's size */
T('18·econ2.advert','18·econ2','dollars','dollars','the advertising-share technique',
  q=>{ const c=pk([[4,Q(1,10),'0.1'],[2,Q(1,10),'0.1'],[5,Q(1,5),'0.2'],[4,Q(1,5),'0.2']].filter(c=>{ const v=qm(q.v,qd(c[1],Q(c[0]))); return nice(v)&&qf(v)>=1&&qf(q.v)<=99999; })); return c?{e:c[0],h:c[1],ht:c[2]}:null; },
  p=>'that is a seller’s takings at the best price and the best spend, where buyers’ own price elasticity is −'+p.e+' and each 1% more spent on advertising sells '+p.ht+'% more: find the dollars to spend on advertising',
  (p,x)=>qm(x,qd(p.h,Q(p.e))),
  (p,x)=>V_r18econ2(qm(x,qd(p.h,Q(p.e))),[[qm(x,qd(Q(p.e),p.h)),'the share is turned upside down'],[qm(x,p.h),'the price elasticity is left out'],[qd(x,Q(p.e)),'the advertising elasticity is left out']]));
//@src
S('18·econ2.s_wage','18·econ2','percent','a wage rise',()=>{ const n=pk([4,5,10,15,20]), w=pk(WHO); return {v:Q(n),story:w+' reads at '+AT()+' that the wage of house painters is to rise by '+n+' percent.'}; });
S('18·econ2.s_takings','18·econ2','dollars','a seller’s takings',()=>{ const n=pk([4000,8000,10000,20000,40000]), w=pk(WHO); return {v:Q(n),story:w+'’s bakery at '+AT()+' takes '+n.toLocaleString('en-US')+' dollars in a month.'}; });
