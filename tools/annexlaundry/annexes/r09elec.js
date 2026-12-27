/* 9·elec How Thick Must a Wire Be? (power and grids). Techniques: drop, heat, gauge, joint, earth-return, lower-push.
   Numbers from the page: copper 1 mm² by 1 m resists about 0.017 ohms; stock sizes 1.5, 2.5, 4, 6, 10 mm²; a 230 volt supply, a 3% limit;
   currents of 10 and 30 amps; an earth stake of 15 ohms and a line wire of 30 ohms; 10 gauge about 1 ohm per 1,000 feet, three gauges
   doubling it; the cooker's current three times the heater's makes nine times the heat. Other currents, sizes and stakes are stated cases.
   Joint and lower-push are left without a link: a joint's heat is the heat technique again, and the lower-push powers (0.97², 0.97)
   give no exact small fractions. */
//@nl
/* gauge: a gauge number to ohms per 1,000 feet of copper, from 10 gauge at about 1 ohm and three gauges doubling it */
nl('9·elec.gauge',{cite:'the gauge technique',mk:()=>({}),
  say:(p,x,nm)=>'copper wire of 10 gauge resists about 1 ohm per 1,000 feet, and every three gauges up halve the area and double the resistance; give the ohms per 1,000 feet of '+nm+' gauge',
  f:x=>wh(x)&&x.p>=1&&x.p<=28&&(x.p-10)%3===0?qpow(Q(2),(x.p-10)/3):null,
  w:x=>[['a higher gauge number is taken as a thicker wire',qpow(Q(2),(10-x.p)/3)],['six steps, which double the diameter, are taken to double the resistance',(x.p-10)%6===0?qpow(Q(2),(x.p-10)/6):null],['each gauge step is taken to add an ohm',x.p>=10?Q(1+x.p-10):null],['the gauge number is read as the ohms',x]],
  ln:(x,p,r)=>{ const k=(x.p-10)/3; return 'from 10 gauge at 1 ohm, ('+qs(x)+' − 10) ÷ 3 = '+(k<0?'−'+(-k):k)+' doublings: '+(k<0?'1 ÷ 2'+(k===-1?'':' ÷ 2'.repeat(-k-1)):k===0?'1':'1 × 2'+' × 2'.repeat(k-1))+' = '+r; }});
/* heat: the current multiplied by a number multiplies the heat by its square */
nl('9·elec.square',{cite:'the heat technique',mk:()=>({}),
  say:(p,x,nm)=>'the current in a wire is made '+nm+' times as large, the wire the same; give how many times the heat it makes',
  f:x=>qpos(x)&&!qe(x,Q(1))&&x.p<=12&&x.q<=3?qm(x,x):null,
  w:x=>[['the heat is taken to go as the current',x],['the current is cubed',qpow(x,3)],['the current is doubled instead of squared',qm(x,Q(2))]],
  ln:(x,p,r)=>'heat goes as the current squared: '+qs(x)+'² = '+r});
sd('9·elec.gauges','9·elec','copper wire gauges',()=>pick([4,7,10,13,16,19,22]));
sd('9·elec.times','9·elec','how many times the current',()=>pick([2,3,4,Q(1,2),Q(1,3),Q(3,2)]));
//@st
/* drop: the distance a cable runs to the length of copper the current passes, out and back */
SING['metres of wire']='metre of wire';
T('9·elec.both','9·elec','metres','metres of wire','the drop technique',
  q=>qf(q.v)<=500?{}:null,
  ()=>'that is how far a cable runs from the supply to a load; the current goes out along one wire and comes back along the other: find the length of copper it passes through, in metres of wire',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>[[x,'the length is counted once, out only'],[qm(x,Q(3)),'the earth wire is counted as a third path for the current'],[qd(x,Q(2)),'the distance is halved']]);
/* drop: metres of copper to ohms, 0.017 ohms for a metre of 1 mm², over the area */
T('9·elec.res','9·elec','metres of wire','ohms','the drop technique',
  q=>{ const A=pk([Q(1),Q(3,2),Q(5,2),Q(4),Q(6),Q(10)].filter(A=>nice(qd(qm(q.v,Q(17,1000)),A)))); return A?{A}:null; },
  p=>'that is the length of copper in a cable whose wires are '+qs(p.A)+' square millimetres across; copper 1 square millimetre across and 1 metre long resists about 0.017 ohms, and a wire resists in proportion to its length and inversely to its area: find the resistance in ohms',
  (p,x)=>qd(qm(x,Q(17,1000)),p.A),
  (p,x)=>[[qd(qm(x,Q(17,500)),p.A),'the length is doubled again, as if it were still the distance'],[qd(qm(x,Q(17,100)),p.A),'0.017 is read as 0.17'],[qd(qm(x,Q(17,2000)),p.A),'the length is halved again, as if the wire ran one way']]);
/* drop: the cable's resistance to its drop, current times resistance */
T('9·elec.drop','9·elec','ohms','volts','the drop technique',
  q=>{ const I=pk([5,10,20,30].filter(I=>nice(qm(q.v,Q(I))))); return I&&qf(q.v)<=20?{I}:null; },
  p=>'that is the resistance of a cable, out and back, carrying '+p.I+' amps to a load: find the push the cable takes from the supply, its drop, in volts',
  (p,x)=>qm(x,Q(p.I)),
  (p,x)=>[[qm(x,Q(p.I*p.I)),'the current is squared, which gives the heat, not the drop'],[qd(qm(x,Q(p.I)),Q(2)),'only one wire of the pair is counted'],[qm(x,Q(2*p.I)),'the length is counted twice again, though the resistance is already out and back']]);
/* heat: the cable's resistance to the heat it makes, current squared times resistance */
T('9·elec.heat','9·elec','ohms','watts','the heat technique',
  q=>{ const I=pk([5,10,20,30].filter(I=>nice(qm(q.v,Q(I*I)))&&qf(q.v)*I*I<=10000)); return I&&qf(q.v)<=50?{I}:null; },
  p=>'that is the resistance of a wire carrying '+p.I+' amps; the heat it makes is the current squared times its resistance: find the heat in watts',
  (p,x)=>qm(x,Q(p.I*p.I)),
  (p,x)=>[[qm(x,Q(p.I)),'the current is not squared: that is the drop in volts'],[qm(x,Q(2*p.I)),'the current is doubled instead of squared'],[qm(x,Q(p.I*p.I,2)),'only one wire of the pair is counted']]);
/* drop: the share of a 230 volt supply the rules allow to the largest drop in volts */
T('9·elec.limit','9·elec','percent','volts','the drop technique',
  q=>qf(q.v)<=10&&nice(qm(q.v,Q(23,10)))?{}:null,
  ()=>'that is the share of a 230 volt supply the rules let a cable take as its drop: find the largest drop allowed, in volts',
  (p,x)=>qm(x,Q(23,10)),
  (p,x)=>[[qm(x,Q(230)),'the per cent is not divided by 100'],[qa(Q(230),qn(qm(x,Q(23,10)))),'the push left at the load is found instead'],[qm(x,Q(23,100)),'the share is divided by 1,000 instead of 100']]);
/* earth-return: the current through a farm's earth stake to how far the stake rises */
T('9·elec.stake','9·elec','amps','volts','the earth-return technique',
  q=>{ const R=pk([15,10,25].filter(R=>nice(qm(q.v,Q(R))))); return R&&qf(q.v)<=10?{R}:null; },
  p=>'that is the current a farm draws from a one-wire line whose current comes back through the ground; all of it passes the farm’s earth stake, which resists '+p.R+' ohms: find how far the stake rises above the ground far off, in volts',
  (p,x)=>qm(x,Q(p.R)),
  (p,x)=>[[qd(qm(x,Q(p.R)),Q(2)),'the rise is shared between the stakes at the two ends'],[qm(x,Q(p.R+30)),'the line wire’s 30 ohms are added to the stake’s'],[qm(x,Q(2*p.R)),'the stakes at both ends are counted at the farm']]);
//@src
S('9·elec.s_run','9·elec','metres','a cable to a workshop',()=>{ const n=pk([25,50,75,100,150,200]), w=pk(WHO); return {v:Q(n),story:w+' runs a cable from the fuse board to a workshop at '+AT()+': it is '+n+' metres long, end to end.'}; });
S('9·elec.s_rule','9·elec','percent','a limit on a cable’s drop',()=>{ const n=pk([2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' reads the wiring rules for a job at '+AT()+': a cable may take no more than '+n+' per cent of the supply as its drop.'}; });
