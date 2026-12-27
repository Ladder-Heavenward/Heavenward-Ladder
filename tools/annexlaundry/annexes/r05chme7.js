/* 5·chme7 How Is Oil Pressed and Washed Out of Seeds, Then Refined? (chemical engineering, rung 5: fractions allowed).
   Techniques: pressing, solvent, spin-out, bleach, strip. Numbers only from the page: rapeseed 42% oil, soya 19% oil; the cake left
   at 18% (or 7%) oil, the meal at 1%; loaded solvent at 25% oil, so three times as much hexane as oil; NaOH one for one with the loose
   acid and a tenth over; oleic acid 282, NaOH 40, soap 304 g/mol; clay at 1% of the oil, its spent cake 30% oil; the stripper at
   three thousandths of open air's pressure, a gas's volume inversely proportional to its pressure. The shares of oil left in the cake
   used by the cake station (a tenth, a fifth, a quarter) and loaded solvent at 20% are stated as cases.
   All techniques linked. */
//@st
const qsub7=(a,b)=>qa(a,qn(b));
const V_r05chme7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pressing: tonnes of seed to tonnes of the part that is not oil; the seed rides as q.sub */
T('5·chme7.rest','5·chme7','tonnes','tonnes','the pressing technique',
  (q,c)=>{ const m=q.sub?([['rapeseed',42],['soya beans',19]].find(a=>a[0]===q.sub)):pk([['rapeseed',42],['soya beans',19]]); if(!m) return null; const v=qm(q.v,Q(100-m[1],100)); return nice(v)?{sub:m[0],k:Q(m[1],100),pc:m[1],dealt:!q.sub}:null; },
  p=>(p.dealt?'those tonnes are of '+p.sub+'; ':'')+'the seed is '+p.pc+'% oil by mass, the water left aside, and the part that is not oil passes the press unchanged: find the tonnes of seed that are not oil',
  (p,x)=>qm(x,qsub7(Q(1),p.k)),
  (p,x)=>V_r05chme7(qm(x,qsub7(Q(1),p.k)),[[qm(x,p.k),'the oil is given, not the rest'],[qd(x,qsub7(Q(1),p.k)),'the seed is divided by the share that is not oil'],[x,'the whole seed is taken to pass the press unchanged']]));
/* pressing: tonnes of the part that is not oil to tonnes of cake, the rest over its share of the cake */
T('5·chme7.cake','5·chme7','tonnes','tonnes','the pressing technique',
  (q,c)=>{ const s=pk([Q(1,10),Q(1,5),Q(1,4)].filter(s=>nice(qd(q.v,qsub7(Q(1),s))))); return s?{s}:null; },
  p=>'that is the part of some seed that is not oil, which passes a screw press unchanged, and the press stops when the cake is '+qs(p.s)+' oil, so the rest is '+qs(qsub7(Q(1),p.s))+' of the cake: find the cake in tonnes',
  (p,x)=>qd(x,qsub7(Q(1),p.s)),
  (p,x)=>V_r05chme7(qd(x,qsub7(Q(1),p.s)),[[qm(x,qsub7(Q(1),p.s)),'the rest is multiplied by its share instead of divided'],[qd(x,p.s),'the rest is divided by the oil’s share of the cake'],[qm(x,qa(Q(1),p.s)),'the oil’s share is added on to the rest']]));
/* solvent: tonnes of oil won to tonnes of hexane to boil off, loaded solvent at a quarter (or a fifth) oil */
T('5·chme7.hexane','5·chme7','tonnes','tonnes','the solvent technique',
  (q,c)=>{ const n=pk([4,4,5].filter(n=>qf(q.v)*(n-1)<=60000)); return n&&nice(q.v)?{n}:null; },
  p=>'that is the oil a solvent plant washes out of flakes, and the loaded solvent leaves '+(p.n===4?'25':'20')+'% oil by mass, the rest hexane that must be boiled off and caught: find the hexane in tonnes',
  (p,x)=>qm(x,Q(p.n-1)),
  (p,x)=>V_r05chme7(qm(x,Q(p.n-1)),[[qm(x,Q(p.n)),'the loaded solvent is given, oil and hexane together'],[qd(x,Q(p.n-1)),'the oil is divided by '+(p.n-1)+' instead of multiplied'],[qm(x,Q(1,p.n)),'the oil is multiplied by its share']]));
/* spin-out: moles of loose acid to moles of sodium hydroxide, one for one with a tenth over */
T('5·chme7.base','5·chme7','moles','moles','the spin-out technique',
  (q,c)=>nice(qm(q.v,Q(11,10)))&&qf(q.v)<=50000?{}:null,
  ()=>'that is the loose acid in a batch of crude oil, and sodium hydroxide turns each loose acid into soap one for one; the refiner adds a tenth over: find the sodium hydroxide in moles',
  (p,x)=>qm(x,Q(11,10)),
  (p,x)=>V_r05chme7(qm(x,Q(11,10)),[[x,'the tenth over is forgotten'],[qm(x,Q(1,10)),'only the tenth over is given'],[qm(x,Q(2)),'two of the base are taken for each acid']]));
/* spin-out: moles of oleic acid to grams of soap, sodium oleate at 304 g/mol */
T('5·chme7.soap','5·chme7','moles','grams','the spin-out technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=300?{}:null,
  ()=>'that is the oleic acid, the commonest loose acid, turned into soap by sodium hydroxide one for one, and the soap, sodium oleate, weighs 304 grams a mole: find the soap in grams',
  (p,x)=>qm(x,Q(304)),
  (p,x)=>V_r05chme7(qm(x,Q(304)),[[qm(x,Q(282)),'the acid’s 282 grams a mole is used, not the soap’s'],[qm(x,Q(322)),'the acid and the base are added, forgetting the water given off'],[qm(x,Q(40)),'the base’s 40 grams a mole is used']]));
/* bleach: tonnes of oil to tonnes of clay, 1% of the oil */
T('5·chme7.clay','5·chme7','tonnes','tonnes','the bleach technique',
  (q,c)=>nice(qm(q.v,Q(1,100)))&&qf(q.v)<=5000?{}:null,
  ()=>'that is the oil to be bleached, mixed with a fine powdered clay at about 1% of the oil’s mass: find the clay in tonnes',
  (p,x)=>qm(x,Q(1,100)),
  (p,x)=>V_r05chme7(qm(x,Q(1,100)),[[qm(x,Q(1,10)),'1% is taken as a tenth'],[qm(x,Q(100)),'the oil is multiplied by 100 instead of divided'],[qm(x,Q(99,100)),'the oil left without clay is given']]));
/* bleach: tonnes of clay to tonnes of oil lost in its spent cake, the cake 30% oil */
T('5·chme7.lost','5·chme7','tonnes','tonnes','the bleach technique',
  (q,c)=>nice(qm(q.v,Q(3,7)))?{}:null,
  ()=>'that is the clay used to bleach an oil; clay passes through unchanged and leaves in a spent cake that is 30% oil, so the clay is 70% of the cake: find the oil lost in the cake, in tonnes',
  (p,x)=>qm(x,Q(3,7)),
  (p,x)=>V_r05chme7(qm(x,Q(3,7)),[[qm(x,Q(3,10)),'30% of the clay is taken, not 30% of the cake'],[qm(x,Q(10,7)),'the spent cake is given, clay and oil together'],[qm(x,Q(7,3)),'the shares are turned upside down']]));
/* strip: litres of steam at open air's pressure to litres at three thousandths of it */
T('5·chme7.vac','5·chme7','litres','litres','the strip technique',
  (q,c)=>q.v.q===1&&q.v.p%3===0&&q.v.p>=3&&q.v.p<=90?{}:null,
  ()=>'that is the volume of some steam at open air’s pressure; a stripper holds about three thousandths of that pressure, and at one temperature a gas’s volume is inversely proportional to its pressure: find the steam’s volume in the stripper, in litres',
  (p,x)=>qm(x,Q(1000,3)),
  (p,x)=>V_r05chme7(qm(x,Q(1000,3)),[[qm(x,Q(3,1000)),'the volume is multiplied by the pressure’s share, as if it went with the pressure'],[qm(x,Q(1000)),'the three is left out'],[qm(x,Q(100,3)),'three thousandths is read as three hundredths']]));
//@src
S('5·chme7.s_seed','5·chme7','tonnes','seed to a press',()=>{ const n=pk([50,100,200,300,500,1000]), s=pk(['rapeseed','soya beans']), w=pk(WHO); return {v:Q(n),sub:s,story:w+' weighs the '+s+' sent to an oil mill at '+AT()+': '+n.toLocaleString('en-US')+' tonnes.'}; });
S('5·chme7.s_acid','5·chme7','moles','loose acid in a tank of crude oil',()=>{ const n=pk([10,20,30,50,100]), w=pk(WHO); return {v:Q(n),story:w+' tests a tank of crude oil at '+AT()+' and finds '+n+' moles of loose acid in it.'}; });
