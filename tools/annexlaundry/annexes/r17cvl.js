/* 17·cvl How Big Must a Reservoir Be, and How Long Will It Last? (civil engineering, rung 17). Techniques: running-surplus,
   shortfall-tally, soil-loss, silting, stay-time. Numbers only from the page: a steady draw of 20 million cubic metres a month and the
   monthly inflows 30, 40, 60, 50, 30, 15, 8, 5, 6, 12, 20, 24; storage 54; Jun to Oct inflow 46, S(D) = 5D − 46 for draws 15 to 20;
   soil loss R K LS C P, P from 1 to 0.5, C from 0.25 to 0.05; catch 45, 87, 90, 98 per cent; settled silt 1.3 tonnes a cubic metre;
   stay time volume over outflow (89 km³ and 250 m³/s). Pond sizes, outflows and losses are made-up cases.
   No link: the halving and tenth-left times of a lake, τ ln 2 and τ ln 10, and the soil loss for a halved slope, √½, are not exact. */
//@nl
const W_r17cvl=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const M_r17cvl=[30,40,60,50,30,15,8,5,6,12,20,24];
/* running-surplus: each month adds its inflow less the draw */
nl('17·cvl.surplus',{cite:'the running-surplus technique',mk:()=>({q:pick(M_r17cvl)}),
  say:(p,x,nm)=>'a reservoir’s running surplus is '+nm+' million cubic metres at the end of a month; the next month the river brings '+p.q+' million and the town draws 20 million: give the running surplus at its end, in millions',
  f:(x,p)=>{ const r=qa(x,Q(p.q-20)); return qpos(x)&&qpos(r)?r:null; },
  w:(x,p)=>W_r17cvl(qa(x,Q(p.q-20)),[['the draw is forgotten',qa(x,Q(p.q))],['inflow and draw are swapped',qa(x,Q(20-p.q))],['the month is not carried on from the last',Q(p.q-20)],['the draw is taken off twice',qa(x,Q(p.q-40))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.q+' − 20 = '+r});
/* shortfall-tally: K = max(0, last K + draw − inflow) */
nl('17·cvl.tally',{cite:'the shortfall-tally technique',mk:()=>({q:pick(M_r17cvl)}),
  say:(p,x,nm)=>'a reservoir started full is '+nm+' million cubic metres short at the end of a month; the next month the draw is 20 million and the inflow '+p.q+' million: give the shortfall at its end, in millions',
  f:(x,p)=>{ const r=qa(x,Q(20-p.q)); return qpos(x)&&qpos(r)?r:null; },
  w:(x,p)=>W_r17cvl(qa(x,Q(20-p.q)),[['draw and inflow are swapped',qa(x,Q(p.q-20))],['the last shortfall is not carried',Q(20-p.q)],['the inflow is forgotten',qa(x,Q(20))],['the shortfall is taken as zero, as if the reservoir spilled',null]]),
  ln:(x,p,r)=>'max(0, '+qs(x)+' + 20 − '+p.q+') = '+r});
/* shortfall-tally: the most a reservoir of storage S can promise, from S = 5D − 46 */
nl('17·cvl.firm',{cite:'the shortfall-tally technique',mk:()=>({}),
  say:(p,x,nm)=>'a reservoir holds '+nm+' million cubic metres; for draws of 15 to 20 million a month the dry run is June to October, which brings 46 million, so the storage a draw D needs is 5D − 46: give the most it can promise a month, in millions',
  f:x=>qpos(x)&&!qlt(x,Q(29))&&!qlt(Q(54),x)?qd(qa(x,Q(46)),Q(5)):null,
  w:x=>W_r17cvl(qd(qa(x,Q(46)),Q(5)),[['the dry run’s inflow is left out',qd(x,Q(5))],['the inflow is taken off, not added',qd(qsub(x,Q(46)),Q(5))],['the total is not shared over the five months',qa(x,Q(46))]]),
  ln:(x,p,r)=>'5D − 46 = '+qs(x)+', D = ('+qs(x)+' + 46) ÷ 5 = '+r});
/* soil-loss: the loss is a product, so a factor's change scales it alike */
nl('17·cvl.soil',{cite:'the soil-loss technique',mk:()=>pick([{n:'the practice factor P goes from 1 to 0.5, by ploughing across the slope',k:Q(1,2),d:Q(1,2)},{n:'the cover factor C goes from 0.25 to 0.05, by covering the soil',k:Q(1,5),d:Q(1,5)},{n:'P goes from 1 to 0.5 and C from 0.25 to 0.05, by ploughing across the slope and covering the soil',k:Q(1,10),d:null}]),
  say:(p,x,nm)=>'a field loses '+nm+' tonnes of soil a hectare a year, the product of five factors for rain, soil, slope, cover and practice; then '+p.n+': give the new loss, in tonnes a hectare a year',
  f:(x,p)=>qpos(x)?qm(x,p.k):null,
  w:(x,p)=>W_r17cvl(qm(x,p.k),[['the change is put the wrong way up',qd(x,p.k)],['the factor’s fall is taken off the loss',p.d?qsub(x,p.d):null],['the change is taken to count twice',qm(qm(x,p.k),p.k)],['the two changes, ½ and ⅕, are added, not multiplied',p.d?null:qm(x,Q(7,10))],['the change is left out',x]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+' = '+r});
sd('17·cvl.counts','17·cvl','storages, surpluses and losses',()=>pick([pick([30,36,40,44,50,54]),pick([10,30,70,110,130,125,113,98,84,76,80]),pick([5,17,32,46,54,50,40,20]),pick([32,16,20,40,10])]));
//@st
const SI_r17cvl=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17cvl=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17cvl(v);
const V_r17cvl=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17cvl(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* stay-time: a well-mixed pond's volume over its outflow */
T('17·cvl.stay','17·cvl','cubic metres','seconds','the stay-time technique',
  q=>{ const Qo=pk([2,4,5,10,20,25,50].filter(Qo=>OK_r17cvl(qd(q.v,Q(Qo))))); return Qo?{Qo}:null; },
  p=>'that is the water a small, well-mixed pond holds, and '+p.Qo+' cubic metres a second flow out of it; its stay time is its volume over its outflow: find it in seconds',
  (p,x)=>qd(x,Q(p.Qo)),
  (p,x)=>V_r17cvl(qd(x,Q(p.Qo)),[[qm(x,Q(p.Qo)),'the volume is multiplied by the outflow'],[qd(Q(p.Qo),x),'the outflow is put over the volume'],[qd(x,Q(2*p.Qo)),'the outflow is counted twice, in and out']]));
/* silting: tonnes of silt arriving to cubic metres of storage lost, times the catch, over 1.3 tonnes a cubic metre */
T('17·cvl.silt','17·cvl','tonnes','cubic metres','the silting technique',
  q=>{ const c=pk([[45,9,20],[87,87,100],[90,9,10],[98,49,50]].filter(([n,a,b])=>OK_r17cvl(qm(q.v,Q(10*a,13*b))))); return c?{pc:c[0],c:Q(c[1],c[2])}:null; },
  p=>'that is the silt a river brings a reservoir in a year; '+p.pc+' per cent of it settles there, read from the catch curve, and settled silt is 1.3 tonnes a cubic metre: find the storage lost in a year in cubic metres',
  (p,x)=>qm(x,qm(p.c,Q(10,13))),
  (p,x)=>V_r17cvl(qm(x,qm(p.c,Q(10,13))),[[qm(x,Q(10,13)),'all the silt is taken to stay'],[qm(x,p.c),'tonnes are taken as cubic metres'],[qm(x,qm(p.c,Q(13,10))),'the tonnes are multiplied by the density, not divided'],[qm(x,qm(qa(Q(1),qn(p.c)),Q(10,13))),'the share that passes through is used']]));
//@src
S('17·cvl.s_silt','17·cvl','tonnes','silt reaching a reservoir',()=>{ const n=pk([1300,2600,3900,6500,13000,26000]), w=pk(WHO); return {v:Q(n),story:w+' sums the silt a gauge counts reaching a small reservoir at '+AT()+' in a year: '+n.toLocaleString('en-US')+' tonnes.'}; });
S('17·cvl.s_pond','17·cvl','cubic metres','a pond',()=>{ const n=pk([600,1000,2000,5000,10000,20000]), w=pk(WHO); return {v:Q(n),story:w+' works out the water in a pond at '+AT()+': '+n.toLocaleString('en-US')+' cubic metres.'}; });
