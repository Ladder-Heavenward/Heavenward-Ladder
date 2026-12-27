/* 5·chme18 How Is a Battery Cell Made, and Where Does Its Lithium Come From? (chemical engineering, rung 5: whole numbers only).
   Techniques: coating, match, assembly, formation, flow, brine, rock and direct. Numbers only from the page: positive coating 96%
   active, 180 mAh a gram of powder; match ratio 1.1 (written 11 for every 10); 8% of the first charge locked in the skin; a town's
   1000 kW for 4 hours, 20 Wh a litre of both tanks, so 50 litres a kWh (2, 6 and 8 hours from the graph); brine 0.15% lithium by mass,
   concentrated to 6%, so a fortieth of the mass (3% and 1.5% partway along the chain are stated cases); half the lithium kept in the ponds.
   No link: the assembly technique (press, slit, wind, fill in dry air) has nothing to count; the rock and direct technique works with
   masses of atoms (0.46 lithium in Li₂O, 5.3 t of carbonate a tonne) that never come out whole.
   The coating's 96% is kept out of the link because grams times 0.96 times 180 is whole only for multiples of 5. */
//@nl
const W_r05chme18=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>99999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* coating: grams of active powder in a positive coating to the mAh it holds, 180 mAh a gram */
nl('5·chme18.coat',{cite:'the coating technique',mk:()=>({}),
  say:(p,x,nm)=>'the dry positive coating on an electrode holds '+nm+' grams of active powder, the carbon and binder already left out, and each gram of the powder holds 180 milliamp-hours; give the milliamp-hours it holds',
  f:x=>{ const n=wh(x); return n&&n<=500?Q(n*180):null; },
  w:x=>{ const n=wh(x); return W_r05chme18(Q(n*180),[['the 96 in every 100 that is active is taken off again, though the powder is already counted',n%5===0?Q(n*96*180/100):null],['the grams are added to the 180, not multiplied',Q(n+180)],['the graphite’s 350 a gram is used for the positive side',Q(n*350)],['the 180 is taken for the whole coating',Q(180)],['the grams are given',Q(n)]]); },
  ln:(x,p,r)=>qs(x)+' × 180 = '+r});
/* match: what the positive side sends to what the negative side must hold, 11 for every 10 */
nl('5·chme18.match',{cite:'the match technique',mk:()=>({}),
  say:(p,x,nm)=>'the positive side of a cell sends '+nm+' units of charge, area for area, and the plant runs at a match ratio of 11 for every 10; give the units the graphite opposite must hold',
  f:x=>{ const n=wh(x); return n&&n%10===0&&n<=60000?Q(n*11/10):null; },
  w:x=>{ const n=wh(x); return W_r05chme18(Q(n*11/10),[['the negative side is made to hold just what is sent',Q(n)],['the match ratio is put upside down',n%11===0?Q(n*10/11):null],['the margin is taken as one unit',Q(n+1)],['the margin is taken as 11 units',Q(n+11)],['the ratio is read as 11 for every 1',Q(n*11)]]); },
  ln:(x,p,r)=>qs(x)+' × 11 ÷ 10 = '+r});
/* formation: what is sent on the first charge to what the user gets, 8 in every 100 locked in the skin */
nl('5·chme18.skin',{cite:'the formation technique',mk:()=>({}),
  say:(p,x,nm)=>'a new cell sends '+nm+' units of charge on its first slow charge, and 8 parts in every 100 are locked in the skin for good; give the units the user gets',
  f:x=>{ const n=wh(x); return n&&n%25===0&&n<=60000?Q(n*92/100):null; },
  w:x=>{ const n=wh(x); return W_r05chme18(Q(n*92/100),[['the part locked in the skin is given',Q(n*8/100)],['nothing is taken to be lost',Q(n)],['8 units are taken off, not 8 in every 100',Q(n-8)],['8 in every 100 is read as 8 in every 10',n%5===0?Q(n*2/10):null]]); },
  ln:(x,p,r)=>qs(x)+' × 92 ÷ 100 = '+r});
sd('5·chme18.units','5·chme18','grams of coating and units of charge',()=>pick([5,10,20,25,50,100,200,300,500]));
//@st
const V_r05chme18=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* flow: kilowatts wanted for h hours to the kilowatt-hours the tanks must hold */
T('5·chme18.energy','5·chme18','kilowatts','kilowatt-hours','the flow technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1) return null; const h=pk([2,4,4,6,8].filter(h=>q.v.p*h<=60000)); return h?{h}:null; },
  p=>'that is the power a flow battery must give each evening, for '+p.h+' hours; its stack’s area sets the power and its tanks set the energy: find the energy the tanks must hold, in kilowatt-hours',
  (p,x)=>qm(x,Q(p.h)),
  (p,x)=>V_r05chme18(qm(x,Q(p.h)),[[x,'one hour is taken'],[qa(x,Q(p.h)),'the hours are added, not multiplied'],[qm(x,Q(p.h*60)),'the hours are turned to minutes'],[qm(x,Q(p.h-1)),'one hour too few is counted']]));
/* flow: kilowatt-hours to litres of liquid in both tanks, 20 watt-hours a litre */
T('5·chme18.tanks','5·chme18','kilowatt-hours','litres','the flow technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=1999?{}:null,
  ()=>'that is the energy a vanadium flow battery must store, a kilowatt-hour being 1000 watt-hours, and each litre of liquid, counting both tanks, stores 20 watt-hours: find the liquid in both tanks, in litres',
  (p,x)=>qm(x,Q(50)),
  (p,x)=>V_r05chme18(qm(x,Q(50)),[[qm(x,Q(20)),'the energy is multiplied by 20, not divided'],[qm(x,Q(25)),'each tank is counted alone, half the liquid'],[qm(x,Q(100)),'both tanks are counted twice'],[qm(x,Q(5)),'a kilowatt-hour is taken as 100 watt-hours']]));
/* brine: tonnes of brine to tonnes left when the ponds have carried it from 15 parts of lithium in 10,000 to c parts; the lithium is unchanged */
T('5·chme18.ponds','5·chme18','tonnes','tonnes','the brine technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<10||q.v.p>99999) return null; const k=pk([[600,40],[600,40],[300,20],[150,10]].filter(([cc,f])=>q.v.p%f===0)); return k?{c:k[0],f:k[1]}:null; },
  p=>'that is the brine pumped into a chain of sun-heated ponds at 15 parts of lithium in every 10,000, and the ponds take off water until the lithium is '+p.c+' parts in every 10,000'+(p.c===600?', the end of the chain':', partway along the chain')+', the lithium itself unchanged: find the brine left, in tonnes',
  (p,x)=>qm(x,Q(1,p.f)),
  (p,x)=>V_r05chme18(qm(x,Q(1,p.f)),[[x,'taking off water is taken to leave the mass as it was'],[qm(x,Q(p.f-1,p.f)),'the water taken off is given'],[qm(x,Q(p.f)),'the brine is multiplied by '+p.f+', not divided'],[qa(x,Q(-p.f)),p.f+' tonnes are taken off, not shared']]));
/* brine: tonnes of brine to kilograms of lithium kept, 1.5 kg a tonne and half of it kept */
T('5·chme18.lithium','5·chme18','tonnes','kilograms','the brine technique',
  (q,c)=>q.v.q===1&&q.v.p>=4&&q.v.p<=60000&&q.v.p%4===0?{}:null,
  ()=>'that is the brine pumped from under a salt flat, 15 parts of lithium in every 10,000 by mass, and a tonne is 1000 kilograms; the ponds lose about half the lithium in salts that drop out with the others: find the lithium kept, in kilograms',
  (p,x)=>qm(x,Q(3,4)),
  (p,x)=>V_r05chme18(qm(x,Q(3,4)),[[qm(x,Q(3,2)),'the half lost in salts is forgotten'],[qm(x,Q(15,2)),'15 in every 10,000 is read as 15 in every 1000'],[qm(x,Q(3,8)),'the half is taken off twice'],[qm(x,Q(15)),'the tonnes are taken as 10,000 kilograms and the half forgotten']]));
//@src
S('5·chme18.s_town','5·chme18','kilowatts','a town’s evening power',()=>{ const n=pk([100,200,250,500,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' reads the evening load a town wants from storage at '+AT()+': '+n.toLocaleString('en-US')+' kilowatts.'}; });
S('5·chme18.s_brine','5·chme18','tonnes','brine from under a salt flat',()=>{ const n=pk([400,800,1200,2000,4000,8000]), w=pk(WHO); return {v:Q(n),story:w+' reads the brine pumped into the first pond at '+AT()+' in a day: '+n.toLocaleString('en-US')+' tonnes.'}; });
