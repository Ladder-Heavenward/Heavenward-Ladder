/* 5·chme8 How Is Sugar Pulled From Beet and Cane, Boiled and Spun? (chemical engineering, rung 5: fractions allowed).
   Techniques: mill, clear, diffuser, pan, spin. Numbers only from the page: cane 13% fibre and 13% sugar; spent fibre 50% water and
   2% sugar, so fibre 48% of it; 0.8 kg of quicklime a tonne of cane, made up 100 g of quicklime a litre; an hour is 60 minutes;
   one mixing leaves the strips as strong as the mix; each boiling crystallizes half of the sugar reaching it, so shares left multiply;
   mash half crystal, the wash dissolving 4% of the crystal. Soaking in two or three times as much water as the strips hold, and
   boilings that crystallize a third or two thirds, are stated as cases.
   All techniques linked. */
//@nl
const W_r05chme8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* pan: n boilings, each crystallizing a share h of the sugar reaching it; the shares left multiply */
nl('5·chme8.boil',{cite:'the pan technique',mk:()=>({h:pick([Q(1,2),Q(1,3),Q(2,3)])}),
  say:(p,x,nm)=>'a sugar syrup is boiled '+nm+' times, each run-off boiled again, and each boiling crystallizes '+qs(p.h)+' of the sugar that reaches it; give the share of the sugar crystallized in all',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=4?qsub(Q(1),qpow(qsub(Q(1),p.h),n)):null; },
  w:(x,p)=>{ const n=wh(x), r=qsub(Q(1),qpow(qsub(Q(1),p.h),n)); return W_r05chme8(r,[['the share left is given, not the share crystallized',qpow(qsub(Q(1),p.h),n)],['the shares crystallized are multiplied, not the shares left',qpow(p.h,n)],['the shares crystallized are added, as if each boiling took from the whole',qm(Q(n),p.h)],['only one boiling is counted',p.h]]); },
  ln:(x,p,r)=>'share left = ('+qs(qsub(Q(1),p.h))+')'+({2:'²',3:'³',4:'⁴'})[wh(x)]+' = '+qs(qpow(qsub(Q(1),p.h),wh(x)))+', crystallized = 1 − '+qs(qpow(qsub(Q(1),p.h),wh(x)))+' = '+r});
/* diffuser: strips soaked once in k times as much water as the juice they hold keep 1/(k + 1) of their sugar */
nl('5·chme8.soak',{cite:'the diffuser technique',mk:()=>({}),
  say:(p,x,nm)=>'beet strips are soaked once in '+nm+' times as much water as the juice they hold, and stirred until the strength is the same everywhere; give the share of their sugar the strips still hold',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=20?Q(1,k+1):null; },
  w:x=>{ const k=wh(x); return W_r05chme8(Q(1,k+1),[['the share that went into the water is given',Q(k,k+1)],['the water is compared with the juice, not with juice and water together',Q(1,k)],['the share is squared, as if the strips were soaked twice',Q(1,(k+1)*(k+1))],['the strips are taken to keep half',Q(1,2)]]); },
  ln:(x,p,r)=>'left in the strips = juice ÷ (juice + water) = 1 ÷ (1 + '+qs(x)+') = '+r});
sd('5·chme8.counts','5·chme8','boilings and soakings',()=>pick([1,2,2,3,3,4,5]));
//@st
const V_r05chme8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* mill: tonnes of cane to tonnes of fibre, 13% fibre */
T('5·chme8.fibre','5·chme8','tonnes','tonnes','the mill technique',
  (q,c)=>nice(qm(q.v,Q(13,100)))&&qf(q.v)<=60000?{}:null,
  ()=>'that is the cane a mill crushes, and the cane is about 13% fibre and 13% sugar by mass, the rest water with a little else; the fibre passes the mills unchanged: find the fibre in tonnes',
  (p,x)=>qm(x,Q(13,100)),
  (p,x)=>V_r05chme8(qm(x,Q(13,100)),[[qm(x,Q(26,100)),'the sugar is counted in with the fibre'],[qm(x,Q(87,100)),'everything but the fibre is given'],[qd(x,Q(13)),'the cane is divided by 13, not taken 13%']]));
/* mill: tonnes of fibre to tonnes of spent fibre, fibre being 48% of it */
T('5·chme8.spent','5·chme8','tonnes','tonnes','the mill technique',
  (q,c)=>nice(qm(q.v,Q(25,12)))?{}:null,
  ()=>'that is the fibre in some crushed cane; it passes the mills unchanged and leaves in the spent fibre, which is 50% water and 2% sugar, so fibre is 48% of it: find the spent fibre in tonnes',
  (p,x)=>qm(x,Q(25,12)),
  (p,x)=>V_r05chme8(qm(x,Q(25,12)),[[qm(x,Q(12,25)),'the fibre is multiplied by its share instead of divided'],[qm(x,Q(2)),'the sugar is left out, so fibre is taken as half'],[qm(x,Q(25,13)),'the 2% is added to the fibre’s share, not taken off']]));
/* mill: tonnes of spent fibre to tonnes of sugar carried away, 2% */
T('5·chme8.lost','5·chme8','tonnes','tonnes','the mill technique',
  (q,c)=>nice(qm(q.v,Q(1,50)))?{}:null,
  ()=>'that is the spent fibre leaving a cane mill’s last rollers, about 50% water and 2% sugar: find the sugar it carries away, in tonnes',
  (p,x)=>qm(x,Q(1,50)),
  (p,x)=>V_r05chme8(qm(x,Q(1,50)),[[qm(x,Q(1,2)),'the water’s share is used'],[qm(x,Q(12,25)),'the fibre’s share is used'],[qm(x,Q(2)),'2% is taken as 2']]));
/* clear: tonnes of cane to kilograms of quicklime, 0.8 kg a tonne */
T('5·chme8.lime','5·chme8','tonnes','kilograms','the clear technique',
  (q,c)=>nice(qm(q.v,Q(4,5)))&&qf(q.v)<=60000?{}:null,
  ()=>'that is the cane a mill crushes, and its juice is dosed with quicklime at 0.8 kilograms for each tonne of cane: find the quicklime in kilograms',
  (p,x)=>qm(x,Q(4,5)),
  (p,x)=>V_r05chme8(qm(x,Q(4,5)),[[qd(x,Q(4,5)),'the tonnes are divided by the rate'],[qm(x,Q(8)),'the decimal point slips, 0.8 read as 8'],[qm(x,Q(800)),'the kilograms are taken as grams']]));
/* clear: kilograms of quicklime to litres of milk of lime, 100 g a litre */
T('5·chme8.milk','5·chme8','kilograms','litres','the clear technique',
  (q,c)=>nice(qm(q.v,Q(10)))&&qf(q.v)<=5000?{}:null,
  ()=>'that is the quicklime for a cane juice, made up as a milk of lime holding 100 grams of quicklime in each litre: find the milk in litres',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>V_r05chme8(qm(x,Q(10)),[[qd(x,Q(100)),'the kilograms are not turned into grams before dividing by 100'],[qm(x,Q(100)),'the kilograms are multiplied by 100'],[qm(x,Q(1000)),'each gram is taken as a litre']]));
/* clear: litres of milk an hour to the pump's setting in litres a minute */
T('5·chme8.pump','5·chme8','litres','litres a minute','the clear technique',
  (q,c)=>nice(qd(q.v,Q(60)))&&qf(q.v)>=60?{}:null,
  ()=>'that is the milk of lime a cane juice takes in one hour, fed in steadily by a pump: find the pump’s setting in litres a minute',
  (p,x)=>qd(x,Q(60)),
  (p,x)=>V_r05chme8(qd(x,Q(60)),[[qm(x,Q(60)),'the hour’s litres are multiplied by 60'],[qd(x,Q(3600)),'the hour is turned into seconds'],[qd(x,Q(100)),'an hour is taken as 100 minutes']]));
/* diffuser: tonnes of sugar in beet strips to tonnes left after one soak in k times their juice of water */
T('5·chme8.once','5·chme8','tonnes','tonnes','the diffuser technique',
  (q,c)=>{ const k=pk([2,3].filter(k=>nice(qd(q.v,Q(k+1))))); return k?{k}:null; },
  p=>'that is the sugar in some beet strips, soaked once in '+p.k+' times as much water as the juice they hold and stirred until the strength is the same everywhere, so the strips keep the share their juice is of juice and water together: find the sugar still in the strips, in tonnes',
  (p,x)=>qd(x,Q(p.k+1)),
  (p,x)=>V_r05chme8(qd(x,Q(p.k+1)),[[qm(x,Q(p.k,p.k+1)),'the sugar that went into the water is given'],[qd(x,Q(p.k)),'the water is compared with the juice alone'],[x,'the strips are taken to keep all their sugar']]));
/* pan: tonnes of sugar reaching the pans to tonnes crystallized after n boilings, each taking half */
T('5·chme8.pan','5·chme8','tonnes','tonnes','the pan technique',
  (q,c)=>{ const n=pk([2,3].filter(n=>nice(qm(q.v,Q(Math.pow(2,n)-1,Math.pow(2,n)))))); return n?{n}:null; },
  p=>'that is the sugar in a syrup reaching the vacuum pans; it is boiled '+p.n+' times, each run-off boiled again, and each boiling crystallizes half of the sugar that reaches it: find the sugar crystallized in all, in tonnes',
  (p,x)=>qm(x,Q(Math.pow(2,p.n)-1,Math.pow(2,p.n))),
  (p,x)=>V_r05chme8(qm(x,Q(Math.pow(2,p.n)-1,Math.pow(2,p.n))),[[qm(x,Q(1,Math.pow(2,p.n))),'the sugar left in the last run-off is given'],[qd(x,Q(2)),'only the first boiling is counted'],[qm(x,Q(1,Math.pow(2,p.n)-1)),'the shares are turned upside down'],[x,'every boiling is taken to add a half, so all of it crystallizes']]));
/* spin: tonnes of mash to tonnes of sugar to the drier, half crystal and 4% of it washed back */
T('5·chme8.spin','5·chme8','tonnes','tonnes','the spin technique',
  (q,c)=>nice(qm(q.v,Q(12,25)))?{}:null,
  ()=>'that is the crystal mash dropped into a spinner, about half crystal and half run-off, and the wash at the end dissolves 4% of the crystal back into the run-off: find the sugar sent to the drier, in tonnes',
  (p,x)=>qm(x,Q(12,25)),
  (p,x)=>V_r05chme8(qm(x,Q(12,25)),[[qd(x,Q(2)),'the wash is forgotten'],[qm(x,Q(24,25)),'the mash is taken as all crystal'],[qm(x,Q(1,50)),'the crystal the wash dissolves is given']]));
//@src
S('5·chme8.s_fibre','5·chme8','tonnes','fibre in a day’s cane',()=>{ const n=pk([12,24,36,48,60,120]), w=pk(WHO); return {v:Q(n),story:w+' works out the fibre in a day’s cane at '+AT()+': '+n+' tonnes.'}; });
S('5·chme8.s_cane','5·chme8','tonnes','cane to a mill',()=>{ const n=pk([100,200,300,400,500,600]), w=pk(WHO); return {v:Q(n),story:w+' reads the cane crushed in an hour at '+AT()+': '+n+' tonnes.'}; });
S('5·chme8.s_mash','5·chme8','tonnes','crystal mash from a pan',()=>{ const n=pk([5,10,20,25,50]), w=pk(WHO); return {v:Q(n),story:w+' reads the crystal mash dropped by a vacuum pan at '+AT()+': '+n+' tonnes.'}; });
