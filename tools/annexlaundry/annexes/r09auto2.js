/* 9·auto2 How Does a Car Keep Its Battery Charged? (road vehicles, rung 9). Techniques: store, cold-rating, starter, alternator, bridge,
   regulator. Numbers only from the page: 60 Ah, an ampere-hour is 3600 coulombs, hours about store over current (60 Ah at 5 A about
   12 h); push 12.6 V, floor 7.2 V while giving the cold rating, so resistance at most 5.4 V over the rating; ring 120 teeth, pinion 10;
   alternator pulley a third the width of the crank's; set voltage 14.2 V, battery's hidden resistance 0.05 ohms. Draws of 2 to 6 A,
   pinions of 8 teeth and a ring of 110, and a pulley half the width are made-up cases, said as such.
   No link: the bridge technique picks the highest and lowest coil ends at each instant, an order, not an amount; the starter's power
   needs the voltage left at that very current, which the page gives only for its one case. */
//@st
const V3_r09auto2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['amp hours']='amp hour';
const qlt_r09auto2=(a,b)=>a.p*b.q<b.p*a.q;
/* store: amp hours to hours, about the store over the draw */
T('9·auto2.hours','9·auto2','amp hours','hours','the store technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const I=pk([2,3,4,5,6].filter(I=>nice(qd(q.v,Q(I))))); return I?{I}:null; },
  p=>'that is a battery’s store; at a steady draw of '+p.I+' A'+(p.I===5?'':' (a made-up load)')+', the hours it lasts are about the store over the current: find about how many hours it feeds that draw',
  (p,x)=>qd(x,Q(p.I)),
  (p,x)=>V3_r09auto2(qd(x,Q(p.I)),[[qm(x,Q(p.I)),'the store is multiplied by the current'],[Q(20),'the 20 hours of the label’s slow draw are taken at any draw'],[qd(x,Q(20)),'the store is divided by the label’s 20 hours, which gives its slow draw in amps']]));
/* store: amp hours to coulombs, 3600 coulombs each */
T('9·auto2.coul','9·auto2','amp hours','coulombs','the store technique',
  q=>q.v.p>0&&qf(q.v)<=16&&nice(qm(q.v,Q(3600)))?{}:null,
  ()=>'that is a battery’s store; an amp hour is one ampere for one hour, and an ampere is a coulomb each second: find the charge in coulombs',
  (p,x)=>qm(x,Q(3600)),
  (p,x)=>V3_r09auto2(qm(x,Q(3600)),[[qm(x,Q(60)),'an hour is taken as 60 seconds'],[qm(x,Q(1000)),'the hour is taken as a thousand seconds'],[x,'an amp hour is taken as one coulomb']]));
/* cold-rating: amps of cold rating to milliohms, the ceiling on the hidden resistance */
T('9·auto2.cold','9·auto2','amps','milliohms','the cold-rating technique',
  (q,c)=>q.v.p>0&&qf(q.v)>=100&&qf(q.v)<=1200&&nice(qd(Q(5400),q.v))?{}:null,
  ()=>'that is a 12 V battery’s cold rating: frozen, it gives that current for 30 seconds and still holds at least 7.2 V, from a push of 12.6 V; the hidden resistance is at most the push less the floor over the rating: find that ceiling in milliohms, thousandths of an ohm',
  (p,x)=>qd(Q(5400),x),
  (p,x)=>V3_r09auto2(qd(Q(5400),x),[[qd(Q(12600),x),'the floor is left out, so the whole push is shared'],[qd(Q(7200),x),'the floor is taken as the drop'],[qd(Q(900),x),'the drop is shared among the six cells']]));
/* cold-rating: milliohms of hidden resistance to volts left from a 12.6 V push under a 200 A start */
T('9·auto2.left','9·auto2','milliohms','volts','the cold-rating technique',
  (q,c)=>q.v.p>0&&qf(q.v)<=40&&q.v.q<=4?{}:null,
  ()=>'that is a battery’s hidden resistance in the cold, in thousandths of an ohm; its push is 12.6 V and the starter draws 200 A, and the voltage left is the push less the current times the hidden resistance: find the voltage left in volts',
  (p,x)=>qa(Q(63,5),qn(qd(x,Q(5)))),
  (p,x)=>V3_r09auto2(qa(Q(63,5),qn(qd(x,Q(5)))),[[qd(x,Q(5)),'the drop is given, not the voltage left'],[qa(Q(63,5),qd(x,Q(5))),'the drop is added to the push'],[Q(63,5),'the push is taken as the voltage left, as with nothing drawing']]));
/* starter: turns a minute of the starter motor to turns a minute of the engine, by ring teeth over pinion teeth */
T('9·auto2.crank','9·auto2','turns a minute','turns a minute','the starter technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>6000) return null; const c=pk([[120,10,''],[120,8,' (a made-up pinion)'],[110,10,' (a made-up ring)']].filter(([r,p])=>nice(qm(q.v,Q(p,r))))); return c?{r:c[0],p:c[1],m:c[2]}:null; },
  p=>'that is the speed of a starter motor whose pinion of '+p.p+' teeth turns the ring of '+p.r+' teeth round an engine’s flywheel'+p.m+': find the engine’s cranking speed in turns a minute',
  (p,x)=>qm(x,Q(p.p,p.r)),
  (p,x)=>V3_r09auto2(qm(x,Q(p.p,p.r)),[[qm(x,Q(p.r,p.p)),'the speed is multiplied by the tooth ratio, as if the ring drove the pinion'],[qd(x,Q(p.r)),'the speed is divided by the ring’s teeth alone'],[qd(x,Q(p.p)),'the speed is divided by the pinion’s teeth alone']]));
/* alternator: turns a minute of the engine to turns a minute of the alternator, by the ratio of the pulleys */
T('9·auto2.alt','9·auto2','turns a minute','turns a minute','the alternator technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>6000) return null; const c=pk([[3,'a third'],[2,'half (a made-up pulley)']]); return {k:c[0],d:c[1]}; },
  p=>'that is the speed of an engine whose crank pulley drives an alternator by a belt; the alternator’s pulley is '+p.d+' the width of the crank’s: find the alternator’s speed in turns a minute',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V3_r09auto2(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the smaller pulley is taken to turn slower'],[x,'the alternator is taken to turn with the engine'],[qa(x,Q(p.k)),'the ratio is added, not multiplied']]));
/* regulator: volts of the battery's own push to amps of charge, (14.2 − push) ÷ 0.05 */
T('9·auto2.charge','9·auto2','volts','amps','the regulator technique',
  (q,c)=>q.v.p>0&&q.v.q<=10&&qlt_r09auto2(Q(21,2),q.v)&&qlt_r09auto2(q.v,Q(71,5))?{}:null,
  ()=>'that is a 12 V battery’s own push; the regulator holds the alternator at a set voltage of 14.2 V, and the battery takes the set voltage less its push, over its hidden resistance of 0.05 ohms: find the charging current in amps',
  (p,x)=>qm(qa(Q(71,5),qn(x)),Q(20)),
  (p,x)=>V3_r09auto2(qm(qa(Q(71,5),qn(x)),Q(20)),[[qm(qa(Q(71,5),qn(x)),Q(1,20)),'the difference is multiplied by the resistance, not divided'],[qa(Q(71,5),qn(x)),'the difference in volts is taken as the current'],[qm(x,Q(20)),'the battery’s push alone is divided by the resistance']]));
//@src
S('9·auto2.s_label','9·auto2','amp hours','a battery’s label',()=>{ const n=pk([36,40,45,60,70,80]), w=pk(WHO); return {v:Q(n),story:w+' reads the label of a car battery at '+AT()+': '+n+' amp hours.'}; });
S('9·auto2.s_cca','9·auto2','amps','a battery’s cold rating',()=>{ const n=pk([400,450,500,540,600,675,900]), w=pk(WHO); return {v:Q(n),story:w+' reads the cold rating off a car battery at '+AT()+': '+n+' amps.'}; });
S('9·auto2.s_rest','9·auto2','volts','a battery at rest',()=>{ const c=pk([[Q(12),'12.0'],[Q(61,5),'12.2'],[Q(62,5),'12.4'],[Q(63,5),'12.6'],[Q(13),'13.0'],[Q(139,10),'13.9']]), w=pk(WHO); return {v:c[0],story:w+' reads a car battery’s own push with a meter at '+AT()+': '+c[1]+' volts.'}; });
S('9·auto2.s_small','9·auto2','amp hours','a small battery’s label',()=>{ const n=pk([4,6,8,10,12,14]), w=pk(WHO); return {v:Q(n),story:w+' reads the label of a small battery for a lawn mower at '+AT()+': '+n+' amp hours.'}; });
S('9·auto2.s_dash','9·auto2','volts','a dashboard voltmeter',()=>{ const c=pk([[Q(12),'12'],[Q(61,5),'12.2'],[Q(25,2),'12.5'],[Q(13),'13']]), w=pk(WHO); return {v:c[0],story:w+' switches on a car’s lights with the engine off at '+AT()+', and its voltmeter reads the battery’s push: '+c[1]+' volts.'}; });
