/* 5·chme25 How Much Chemical Does a Waterworks Dose? (chemical engineering, rung 5: fractions as Q values).
   Techniques: two-speed, jar, flow-pacing, metering-pump, drawdown. Numbers only from the page: stock of 10 g of alum a litre, 10 mg a
   millilitre, one-litre jars, so n mL gives 10n mg/L; 1 mg/L is 1 g/m³; 30 mg/L at 1500 m³ an hour is 45 kg an hour, 0.6 kg of alum a
   litre of solution, 75 L an hour, 45 L an hour at 900 m³ an hour; a full stroke of 25 mL at 100 strokes a minute, 150 L an hour,
   output = full × length share × rate share; 500 mL drawn in 30 s is 60 L an hour against 75 set, 24 mg/L given, new length 62.5%;
   12,600 L of solution used is 7,560 kg of alum. Flows of 1200 m³ an hour, timings of 20 and 60 s and other shares are stated cases.
   No link: the two-speed technique (stir hard, then gently) sets speeds and order, not amounts. */
//@nl
const F_r05chme25=a=>a.p/a.q;
const W_r05chme25=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* metering-pump: output = full output × stroke-length share × stroke-rate share */
nl('5·chme25.shares',{cite:'the metering-pump technique',mk:()=>pick([{l:Q(1,2),r:Q(1,2)},{l:Q(1,2),r:Q(1)},{l:Q(3,4),r:Q(1,2)},{l:Q(1,4),r:Q(1)},{l:Q(2,3),r:Q(3,4)}]),
  say:(p,x,nm)=>'a diaphragm pump gives '+nm+' litres an hour at full stroke length and full rate; it is set to '+qs(p.l)+' of its stroke length and '+(qe(p.r,Q(1))?'full rate':qs(p.r)+' of its stroke rate')+'; give the litres an hour it delivers',
  f:(x,p)=>qlt(Q(1),x)&&F_r05chme25(x)<=600?qm(qm(x,p.l),p.r):null,
  w:(x,p)=>W_r05chme25(qm(qm(x,p.l),p.r),[['the rate share is left out',qm(x,p.l)],['the length share is left out',qm(x,p.r)],['the two shares are averaged, not multiplied',qm(x,qd(qa(p.l,p.r),Q(2)))],['the full output is given',x]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.l)+' × '+qs(p.r)+' = '+r});
/* drawdown: the flow found against a column to the new stroke length, 50 per cent set for 75 L an hour */
nl('5·chme25.reset',{cite:'the drawdown technique',mk:()=>({}),
  say:(p,x,nm)=>'a dosing pump set at 50 per cent of its stroke length should give 75 litres an hour, but timed against its column it gives '+nm+' litres an hour; give the new stroke length in per cent',
  f:x=>qpos(x)&&F_r05chme25(x)>=40&&F_r05chme25(x)<=150&&!qe(x,Q(75))?qd(Q(3750),x):null,
  w:x=>W_r05chme25(qd(Q(3750),x),[['the flow wanted and the flow found are swapped',qm(Q(50),qd(x,Q(75)))],['the length is left at 50, the dial trusted',Q(50)],['the shortfall is added to the length',qsub(Q(125),x)],['the length is scaled from a full stroke, not from 50',qd(Q(7500),x)],['the length is scaled by the flow found over 100',qd(qm(Q(50),x),Q(100))]]),
  ln:(x,p,r)=>'new length = 50 × 75 ÷ '+qs(x)+' = '+r});
/* drawdown: the dose actually given, 30 mg/L set at 75 L an hour, scaled by the flow found */
nl('5·chme25.given',{cite:'the drawdown technique',mk:()=>({}),
  say:(p,x,nm)=>'a pump set to feed 75 litres an hour for a dose of 30 mg/L is timed against its column at '+nm+' litres an hour; give the dose actually given, in mg/L',
  f:x=>qpos(x)&&F_r05chme25(x)>=15&&F_r05chme25(x)<=150&&!qe(x,Q(75))?qm(x,Q(2,5)):null,
  w:x=>W_r05chme25(qm(x,Q(2,5)),[['the dial is trusted, so the dose set is given',Q(30)],['the flows are turned upside down',qd(Q(2250),x)],['the flow found is read as the dose',x]]),
  ln:(x,p,r)=>'30 × '+qs(x)+' ÷ 75 = '+r});
sd('5·chme25.flows','5·chme25','pump flows in litres an hour',()=>pick([45,50,60,90,100,120,150]));
//@st
const V_r05chme25=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* jar: millilitres of stock measured into the jars to the milligrams of alum they carry, 10 mg a millilitre */
T('5·chme25.jar','5·chme25','millilitres','milligrams','the jar technique',
  q=>{ const v=qm(q.v,Q(10)); return nice(v)&&qf(q.v)<=6000?{}:null; },
  ()=>'that is the stock solution measured into a row of one-litre jars of raw water, the stock holding 10 g of alum in each litre, which is 10 mg in each millilitre, so each millilitre in a jar adds 10 mg/L: find the alum measured out, in milligrams',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>V_r05chme25(qm(x,Q(10)),[[x,'each millilitre is taken as 1 mg'],[qd(x,Q(10)),'the millilitres are divided by 10'],[qm(x,Q(10000)),'the stock’s 10 grams a litre is counted as 10,000 milligrams for each millilitre'],[qm(x,Q(1000)),'the stock is taken as 1000 mg a millilitre'],[qm(x,Q(100)),'the stock is taken as 100 mg a millilitre']]));
/* flow-pacing: the dose in milligrams a litre to the kilograms of alum fed in one hour, dose × flow, 1 mg/L = 1 g/m³ */
T('5·chme25.feed','5·chme25','milligrams a litre','kilograms','the flow-pacing technique',
  q=>{ const F=pk([1500,1500,900,1200].filter(F=>nice(qm(q.v,Q(F,1000)))&&qf(q.v)<=60)); return F?{F}:null; },
  p=>'that is the dose of alum set for a waterworks taking in '+p.F.toLocaleString('en-US')+' m³ an hour, and 1 mg/L is 1 g/m³: find the alum fed in one hour, in kilograms',
  (p,x)=>qm(x,Q(p.F,1000)),
  (p,x)=>V_r05chme25(qm(x,Q(p.F,1000)),[[qm(x,Q(p.F)),'the grams are written as kilograms'],[qm(x,Q(p.F,1000000)),'the milligrams are turned into kilograms as well as the litres into cubic metres'],[qm(x,Q(24*p.F,1000)),'a day’s alum is given, not an hour’s']]));
/* flow-pacing: kilograms of alum to litres of the delivered solution, 0.6 kg a litre */
T('5·chme25.sol','5·chme25','kilograms','litres','the flow-pacing technique',
  q=>{ const v=qm(q.v,Q(5,3)); return nice(v)&&qf(v)<=50000?{}:null; },
  ()=>'that is the alum to be fed, delivered by tanker as a solution in which each litre carries 0.6 kg of alum: find the litres of solution',
  (p,x)=>qm(x,Q(5,3)),
  (p,x)=>V_r05chme25(qm(x,Q(5,3)),[[qm(x,Q(3,5)),'the alum is multiplied by 0.6 instead of divided'],[x,'a litre of solution is taken to carry a kilogram'],[qd(x,Q(6)),'0.6 is read as 6']]));
/* flow-pacing: litres fed an hour at 1500 m³ an hour to litres at 900, the feed following the flow */
T('5·chme25.night','5·chme25','litres','litres','the flow-pacing technique',
  q=>{ const v=qm(q.v,Q(3,5)); return nice(v)&&qf(q.v)<=5000?{}:null; },
  ()=>'that is the alum solution fed in one hour while the works takes in 1500 m³ an hour; at night the flow falls to 900 m³ an hour, and the dose must stay the same, so the feed follows the flow: find the litres fed in an hour at night',
  (p,x)=>qm(x,Q(3,5)),
  (p,x)=>V_r05chme25(qm(x,Q(3,5)),[[x,'the feed is left at the day rate all night'],[qm(x,Q(5,3)),'the flows are put the wrong way up'],[qm(x,Q(2,5)),'the share the flow fell by is used']]));
/* metering-pump: millilitres of a full stroke to litres an hour, 100 strokes a minute at the shares set */
T('5·chme25.pump','5·chme25','millilitres','litres','the metering-pump technique',
  q=>{ const c=pk([[Q(1,2),Q(1)],[Q(1,2),Q(1,2)],[Q(3,4),Q(1)],[Q(1),Q(1,2)]].filter(([l,r])=>nice(qm(q.v,qm(Q(6),qm(l,r))))&&qf(q.v)<=100)); return c?{l:c[0],r:c[1]}:null; },
  p=>'that is the full stroke of a diaphragm pump making up to 100 strokes a minute, set to '+qs(p.l)+' of its stroke length and '+(qe(p.r,Q(1))?'full rate':qs(p.r)+' of its stroke rate')+': find the litres it delivers in an hour',
  (p,x)=>qm(x,qm(Q(6),qm(p.l,p.r))),
  (p,x)=>V_r05chme25(qm(x,qm(Q(6),qm(p.l,p.r))),[[qm(x,Q(6)),'the shares are left out, as if it ran full'],[qm(x,qm(Q(1,10),qm(p.l,p.r))),'the litres a minute are given, not an hour'],[qm(x,qm(Q(6),p.l)),'the rate share is left out'],[qm(x,qm(Q(3),qa(p.l,p.r))),'the shares are averaged, not multiplied']]));
/* drawdown: millilitres drawn from the column in a timed span to litres an hour */
T('5·chme25.draw','5·chme25','millilitres','litres','the drawdown technique',
  q=>{ const t=pk([30,30,20,60].filter(t=>nice(qm(q.v,Q(18,5*t)))&&qf(q.v)>=50&&qf(q.v)<=5000)); return t?{t}:null; },
  p=>'that is the solution a dosing pump draws from a marked column in '+p.t+' seconds, the tank valve shut: find the litres it really gives in an hour',
  (p,x)=>qm(x,Q(18,5*p.t)),
  (p,x)=>V_r05chme25(qm(x,Q(18,5*p.t)),[[qm(x,Q(3,50*p.t)),'the litres a minute are given, not an hour'],[qm(x,Q(3600,p.t)),'the millilitres are not turned into litres'],[qm(x,Q(3,50)),'the span is taken as a whole minute']]));
/* drawdown: litres of solution used to kilograms of alum used, 0.6 kg a litre */
T('5·chme25.used','5·chme25','litres','kilograms','the drawdown technique',
  q=>{ const v=qm(q.v,Q(3,5)); return nice(v)&&qf(q.v)<=60000?{}:null; },
  ()=>'that is how far the alum solution tank fell over a span, each litre carrying 0.6 kg of alum: find the alum used, in kilograms, to set against the water treated',
  (p,x)=>qm(x,Q(3,5)),
  (p,x)=>V_r05chme25(qm(x,Q(3,5)),[[qm(x,Q(5,3)),'the litres are divided by 0.6'],[x,'each litre is taken as a kilogram of alum'],[qm(x,Q(6)),'0.6 is read as 6']]));
//@src
S('5·chme25.s_dose','5·chme25','milligrams a litre','a dose from the jars',()=>{ const n=pk([10,20,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' reads the dose chosen from a row of jars at '+AT()+': '+n+' mg/L of alum.'}; });
S('5·chme25.s_tank','5·chme25','litres','alum solution used',()=>{ const n=pk([600,1200,1800,3000,6000,12600]), w=pk(WHO); return {v:Q(n),story:w+' reads the fall of an alum solution tank at '+AT()+': '+n.toLocaleString('en-US')+' litres.'}; });
