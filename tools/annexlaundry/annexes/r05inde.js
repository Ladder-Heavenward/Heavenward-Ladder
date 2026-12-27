/* 5·inde Why Did This Job Cost More Than Planned? (industrial engineering, rung 5: fractions allowed). Techniques: cost-card,
   price-and-amount, rate-and-time, spent-or-spread, energy-a-unit, capacity. Numbers only from the page: a length takes 12 kg of
   plastic at a card price of 1.20 a kg (bought at 1.15), 6 crew minutes at 30 an hour (paid 32), the line's costs 7,200 for 120 line
   hours, 60 an hour; 1,000 lengths made, 12,600 kg against 12,000, 110 crew hours against 100, 100 line hours against 120; the line
   draws 90 kW at 10 lengths an hour, 30 kW of it steady, the screw motor 0.5 kWh a kg; 9 kWh a length; orders 5,760 at 10 an hour
   and 2,304 at 6 an hour, 1,040 hours needed, 672 hours on hand a line after upkeep. The page names no currency: its money is
   carried as dollars. Other prices, rates, powers and hours are stated cases.
   All techniques linked. */
//@nl
const W_r05inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* cost-card: costs that come whatever is made, over the planned machine hours, give the rate charged each hour */
nl('5·inde.overhead',{cite:'the cost-card technique',mk:()=>({h:pick([120,120,100,80,60,40])}),
  say:(p,x,nm)=>'a plant plans '+nm+' dollars of the costs that come whatever is made for a week of '+p.h+' line hours; give the rate charged for each line hour, in dollars',
  f:(x,p)=>qpos(x)&&x.q===1?qd(x,Q(p.h)):null,
  w:(x,p)=>W_r05inde(qd(x,Q(p.h)),[['the costs are multiplied by the hours, not divided',qm(x,Q(p.h))],['the hours are divided by the costs',qd(Q(p.h),x)],['the rate a minute is given, not the rate an hour',qd(x,Q(60*p.h))],['the costs are shared over the hours of a whole week, 168',qd(x,Q(168))]]),
  ln:(x,p,r)=>'planned costs ÷ planned hours = '+qs(x)+' ÷ '+p.h+' = '+r});
/* energy-a-unit: a steady power shared over the kilograms an hour, plus what the screw motor takes for each kilogram */
nl('5·inde.perkg',{cite:'the energy-a-unit technique',mk:()=>({s:pick([30,30,20,40])}),
  say:(p,x,nm)=>'an extrusion line has '+p.s+' kW of heaters, pumps and haul-off that draw the same whatever the speed, and its screw motor takes 1/2 kWh for each kilogram it pushes; it makes '+nm+' kg an hour: give the energy a kilogram, in kWh',
  f:(x,p)=>qpos(x)?qa(qd(Q(p.s),x),Q(1,2)):null,
  w:(x,p)=>W_r05inde(qa(qd(Q(p.s),x),Q(1,2)),[['the steady power is left out, as if energy a unit were the same at every speed',Q(1,2)],['the screw motor is left out',qd(Q(p.s),x)],['the steady power is multiplied by the kilograms, not shared over them',qa(qm(Q(p.s),x),Q(1,2))],['the motor’s half is shared over the kilograms too',qd(qa(Q(p.s),Q(1,2)),x)]]),
  ln:(x,p,r)=>p.s+' ÷ '+qs(x)+' + 1/2 = '+r});
/* capacity: hours of good units from the order and the rate a machine makes them */
nl('5·inde.hours',{cite:'the capacity technique',mk:()=>({r:pick([6,10,12,8])}),
  say:(p,x,nm)=>'next month’s orders call for '+nm+' good units of one kind, and a machine makes '+p.r+' of them an hour; give the hours of making they need',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.r?Q(n,p.r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05inde(Q(n,p.r),[['the units are multiplied by the rate',n*p.r],['the rate is divided by the units',Q(p.r,n)],['the rate is read as a rate a minute',Q(n,60*p.r)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.r+' = '+r});
/* capacity: hours needed over the 672 hours a machine has on hand after upkeep, rounded up */
nl('5·inde.machines',{cite:'the capacity technique',mk:()=>({}),
  say:(p,x,nm)=>'a kind of machine is needed for '+nm+' hours next month, and each machine has 672 hours on hand, a month of 30 days of 24 hours less 2 days of upkeep; give how many machines of that kind are needed',
  f:x=>qpos(x)&&x.p>=100*x.q&&x.p<=99*672*x.q?Q(Math.ceil(x.p/(672*x.q))):null,
  w:x=>{ const v=x.p/x.q, r=Math.ceil(v/672); return W_r05inde(Q(r),[['the machines are rounded down',Math.floor(v/672)],['the whole month of 720 hours is taken as on hand, with no upkeep',Math.ceil(v/720)],['the hours are shared over machines working only 8 hours a day',Math.ceil(v/224)],['one machine is taken for each 1,000 hours',Math.ceil(v/1000)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 672, rounded up = '+r});
sd('5·inde.amounts','5·inde','planned costs, units ordered, hours and kilograms an hour',()=>pick([pick([7200,6000,4800,3600,2400]),pick([5760,2304,600,1200,960]),pick([1040,1344,2000,700,1500]),pick([60,120,240,30])]));
//@st
const V_r05inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PR_r05inde=[['1.20',Q(6,5),'1.15',Q(23,20)],['2.00',Q(2),'1.80',Q(9,5)],['0.80',Q(4,5),'0.90',Q(9,10)]];
/* cost-card: kilograms one unit should take to its line on the card, at the card price */
T('5·inde.card','5·inde','kilograms','dollars','the cost-card technique',
  (q,c)=>{ const m=pk(PR_r05inde.filter(m=>qf(q.v)<=20000&&nice(qm(q.v,m[1])))); return m?{c:m[0],k:m[1],r:m[2]}:null; },
  p=>'that is the material one unit should take, written on a cost card before the work at a card price of '+p.c+' dollars a kilogram: find that input’s line on the card, in dollars',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r05inde(qm(x,p.k),[[qd(x,p.k),'the amount is divided by the price'],[qa(x,p.k),'the price is added to the amount'],[qm(x,p.rk),'the price later paid, '+p.r+', is used, though the card is written before the work']]));
/* price-and-amount: kilograms used beyond the card's amount for the units made to the amount gap, at the card price */
T('5·inde.amount','5·inde','kilograms','dollars','the price-and-amount technique',
  (q,c)=>{ const m=pk(PR_r05inde.filter(m=>qf(q.v)<=20000&&nice(qm(q.v,m[1])))); return m?{c:m[0],k:m[1],r:m[2],rk:m[3]}:null; },
  p=>'that is how much more material a week’s output took than the card’s amount for the units actually made; the card price is '+p.c+' dollars a kilogram and it was bought at '+p.r+': find the amount gap, in dollars',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r05inde(qm(x,p.k),[[qm(x,p.rk),'the real price is used, not the card’s'],[qm(x,qa(p.k,qn(p.rk)).p>0?qa(p.k,qn(p.rk)):qa(p.rk,qn(p.k))),'the price change is used, as for the price gap'],[qd(x,p.k),'the extra kilograms are divided by the price']]));
/* rate-and-time: crew hours beyond the card's hours for the units made to the time gap, at the card's rate */
T('5·inde.time','5·inde','hours','dollars','the rate-and-time technique',
  (q,c)=>{ const m=pk([[30,32],[30,32],[20,22],[25,24],[40,45]].filter(m=>qf(q.v)<=1000&&nice(qm(q.v,Q(m[0]))))); return m?{c:m[0],r:m[1]}:null; },
  p=>'that is how many more hours a crew worked than the card’s hours for the units made; the card rate is '+p.c+' dollars an hour and the crew was paid '+p.r+' an hour on average: find the time gap, in dollars',
  (p,x)=>qm(x,Q(p.c)),
  (p,x)=>V_r05inde(qm(x,Q(p.c)),[[qm(x,Q(p.r)),'the real rate is used, not the card’s'],[qm(x,Q(Math.abs(p.r-p.c))),'the rate change is used, as for the rate gap'],[qd(x,Q(p.c)),'the hours are divided by the rate']]));
/* rate-and-time: dollars an hour above the card's rate to the rate gap, over the real hours */
T('5·inde.rate','5·inde','dollars an hour','dollars','the rate-and-time technique',
  (q,c)=>{ const m=pk([[110,100],[110,100],[90,80],[220,200],[45,40]].filter(m=>qf(q.v)<=100&&nice(qm(q.v,Q(m[0]))))); return m?{h:m[0],h0:m[1]}:null; },
  p=>'that is how much a crew’s average wage rate ran above the card’s rate; the crew worked '+p.h+' hours in all, against the card’s '+p.h0+' hours for the units made: find the rate gap, in dollars',
  (p,x)=>qm(x,Q(p.h)),
  (p,x)=>V_r05inde(qm(x,Q(p.h)),[[qm(x,Q(p.h0)),'the card’s hours are used, not the real hours'],[qm(x,Q(p.h-p.h0)),'only the extra hours are counted'],[qd(Q(p.h),x),'the hours are divided by the rate']]));
/* spent-or-spread: line hours short of the plan to the volume gap, at the planned rate an hour */
T('5·inde.volume','5·inde','hours','dollars','the spent-or-spread technique',
  (q,c)=>{ const R=pk([60,60,40,50,75].filter(R=>qf(q.v)<=1000&&nice(qm(q.v,Q(R))))); return R?{R}:null; },
  p=>'that is how many fewer line hours the units made called for than the plan; the costs that come whatever is made were planned at '+p.R+' dollars a line hour, and no more was spent than planned: find the volume gap, in dollars',
  (p,x)=>qm(x,Q(p.R)),
  (p,x)=>V_r05inde(qm(x,Q(p.R)),[[qd(x,Q(p.R)),'the hours are divided by the rate'],[qm(x,Q(p.R,60)),'the rate an hour is taken as a rate a minute'],[qa(x,Q(p.R)),'the rate is added to the hours']]));
/* energy-a-unit: a line's power to the energy in one unit, at r units an hour */
T('5·inde.energy','5·inde','kilowatts','kilowatt-hours','the energy-a-unit technique',
  (q,c)=>{ const r=pk([10,10,12,6,5,4,20].filter(r=>qf(q.v)<=5000&&nice(qd(q.v,Q(r))))); return r?{r}:null; },
  p=>'that is the power a whole production line draws while it makes '+p.r+' units an hour: find the energy in one unit, in kilowatt-hours',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V_r05inde(qd(x,Q(p.r)),[[qm(x,Q(p.r)),'the power is multiplied by the units an hour'],[qm(x,Q(60,p.r)),'the minutes a unit are taken as hours'],[qd(x,Q(60)),'a minute is taken as the time a unit takes']]));
/* energy-a-unit: hours a line stands heated but not making to the energy its steady 30 kW uses */
T('5·inde.warm','5·inde','hours','kilowatt-hours','the energy-a-unit technique',
  (q,c)=>qf(q.v)<=2000&&nice(qm(q.v,Q(30)))?{}:null,
  ()=>'that is how long an extrusion line stands heated but not making while a screen is changed; it draws 90 kW running, of which its heaters, vacuum pump, chiller and haul-off draw 30 kW whatever the speed: find the energy used while it stands, in kilowatt-hours',
  (p,x)=>qm(x,Q(30)),
  (p,x)=>V_r05inde(qm(x,Q(30)),[[qm(x,Q(90)),'the whole running power is used, though nothing is made'],[qm(x,Q(60)),'the screw motor’s part is used, not the steady part'],[qd(x,Q(30)),'the hours are divided by the power']]));
//@src
S('5·inde.s_plastic','5·inde','kilograms','plastic over the card',()=>{ const n=pk([100,200,300,600,50]), w=pk(WHO); return {v:Q(n),story:w+' checks a week’s figures at '+AT()+': the lengths made took '+n+' kilograms of plastic more than the card’s amount for them.'}; });
S('5·inde.s_power','5·inde','kilowatts','a line’s meter',()=>{ const n=pk([60,90,90,120]), w=pk(WHO); return {v:Q(n),story:w+' fits a meter to a production line’s supply panel at '+AT()+': running, the whole line draws '+n+' kW.'}; });
S('5·inde.s_wage','5·inde','dollars an hour','a crew’s rate over the card',()=>{ const n=pk([1,2,2,3,5]), w=pk(WHO); return {v:Q(n),story:w+' checks a week’s pay at '+AT()+': overtime brought the crew’s average wage to '+n+' dollar'+(n===1?'':'s')+' an hour above the card’s rate.'}; });
S('5·inde.s_idle','5·inde','hours','a line standing warm',()=>{ const n=pk([5,10,10,20]), w=pk(WHO); return {v:Q(n),story:w+' reads the log at '+AT()+': the line stood heated for '+n+' hours while its screen was changed.'}; });
