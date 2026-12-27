/* 12·phys3 What Can Air and Water Pressure Lift? (fluids). Techniques: weighing-column, pressure-difference, step-by-step, siphon,
   carried-head, gas-lift, level-keeping, flotation-rating, steady-head, bubble-lift, jet-drag, weighted-ram, floating-ball.
   Numbers only from the page or textbook constants: water 1000 and mercury 13 600 kilograms a cubic metre, g 9.8; air about
   101 kPa; a rim circle of 0.0100 m²; a dropper's air at 100 kPa; foam 30 kg/m³, about 9.5 N a litre; outside air about 1.2 kg/m³;
   a jet of 0.2 kg/s dragging 0.8 kg/s; a 90 t ram over 0.18 m². Teaching cases said as cases (areas, squeezes, jar depths, loads).
   No link: gas-lift (9aero31 already carries the balloon's lift); siphon, steady-head and floating-ball reuse the depth and
   weight-over-area moves of weighing-column and weighted-ram, so they ride those links; bubble-lift gives a share bound, not an amount. */
//@st
/* weighing-column: a column of water standing in an open dish, its height to the air's pressure, 1000 × 9.8 × h */
T('12·phys3.column','12·phys3','metres','kilopascals','the weighing-column technique',
  q=>qf(q.v)>=3&&qf(q.v)<=12&&nice(qm(q.v,Q(49,5)))?{}:null,
  p=>'that is the height of a weighing column of water, closed at the top with nothing above it, standing in an open dish; its push at its foot, water’s 1000 kilograms a cubic metre times g, 9.8, times the height, matches the air’s pressure on the dish: find the air’s pressure in kilopascals',
  (p,x)=>qm(x,Q(49,5)),
  (p,x)=>[[x,'g is left out: kilograms on each square metre are read as pressure'],[qm(x,Q(3332,25)),'mercury’s density, 13 600, is used for water'],[qd(x,Q(49,5)),'the height is divided by g']]);
/* pressure-difference: the difference across a pair of cups times the area the rim encloses */
T('12·phys3.cups','12·phys3','kilopascals','newtons','the pressure-difference technique',
  q=>{ if(qf(q.v)>101) return null; const A=pk([Q(1,100),Q(1,200),Q(1,50)].filter(A=>nice(qm(q.v,qm(A,Q(1000)))))); return A?{A}:null; },
  p=>'that is how much harder the air outside a pair of brass cups presses than the thin air left inside them; their rims enclose a flat circle of '+String(qf(p.A))+' square metres: find the pull needed to part them, in newtons',
  (p,x)=>qm(x,qm(p.A,Q(1000))),
  (p,x)=>[[qm(x,qm(p.A,Q(500))),'two pullers are taken to share the pull, but a wall tied to one cup pulls back just as hard'],[qm(x,p.A),'the kilopascals are not turned into pascals'],[qm(x,qm(p.A,Q(2000))),'a puller on each cup is taken to double the force needed']]);
/* step-by-step: a squeeze shrinks the diver's trapped air, pressure times volume held */
T('12·phys3.diver','12·phys3','millilitres','millilitres','the step-by-step technique',
  q=>{ if(qf(q.v)>50) return null; const P=pk([105,110,120,125,150].filter(P=>nice(qm(q.v,Q(100,P))))); return P?{P}:null; },
  p=>'that is the air trapped at the top of a glass dropper floating in a sealed bottle at 100 kilopascals; a squeeze raises the pressure in the bottle to '+p.P+' kilopascals, and the air keeps pressure times volume: find its new volume in millilitres',
  (p,x)=>qm(x,Q(100,p.P)),
  (p,x)=>[[qm(x,Q(p.P,100)),'the gas law is turned round, so the air grows'],[x,'the squeeze is taken to push the dropper down, not to shrink its air'],[qm(x,Q(200-p.P,100)),'the rise in pressure is taken off as a share of the volume']]);
/* carried-head: the trapped air carries the fall's push to the middle jar; the jet climbs the fall less that jar's depth below the basin */
T('12·phys3.fountain','12·phys3','metres','metres','the carried-head technique',
  (q,c)=>{ const x=q.v; if(qf(x)>3) return null; const d=pk([Q(1,5),Q(3,10),Q(2,5),Q(1,2)].filter(d=>qf(d)<qf(x)&&!qe(x,qm(d,Q(2)))&&nice(qa(x,qn(d))))); return d?{d}:null; },
  p=>'that is the fall of water from a fountain’s open basin down to the surface in its bottom jar; the trapped air carries that push to a middle jar whose surface stands '+String(qf(p.d))+' metres below the basin, and lifts its water the same height above that surface: find how high above the basin the jet climbs, in metres',
  (p,x)=>qa(x,qn(p.d)),
  (p,x)=>[[x,'the climb is measured from the basin, not from the middle jar’s surface'],[qa(x,p.d),'the middle jar’s depth is added'],[p.d,'the middle jar’s depth is taken as the climb']],{par:1});
/* flotation-rating: litres of foam to the push up held under fresh water, about 9.5 newtons a litre */
T('12·phys3.rating','12·phys3','litres','newtons','the flotation-rating technique',
  q=>qf(q.v)<=40&&nice(qm(q.v,Q(19,2)))?{}:null,
  p=>'that is the volume of closed-cell foam in a float; held fully under fresh water each litre pushes aside a kilogram of water and has a mass of 0.03 kilograms, so with g at 9.8 each litre gives about 9.5 newtons of push up: find the float’s rating in newtons',
  (p,x)=>qm(x,Q(19,2)),
  (p,x)=>[[qm(x,Q(49,5)),'the foam’s own mass is left out'],[qm(x,Q(97,100)),'g is left out, so kilograms are given as newtons'],[qd(x,Q(19,2)),'the litres are divided by each litre’s push']]);
/* weighted-ram: the load's weight over the ram's area holds the water's pressure, however much is drawn */
T('12·phys3.ram','12·phys3','tonnes','kilopascals','the weighted-ram technique',
  q=>{ if(qf(q.v)>200) return null; const A=pk([Q(9,50),Q(1,5),Q(1,4),Q(1,2)].filter(A=>nice(qd(qm(q.v,Q(49,5)),A)))); return A?{A}:null; },
  p=>'that is the load on a ram over water whose face is '+String(qf(p.A))+' square metres; the water under it is held at the load’s weight over the ram’s area, with g at 9.8 newtons a kilogram, high or low: find the pressure in kilopascals',
  (p,x)=>qd(qm(x,Q(49,5)),p.A),
  (p,x)=>[[qd(x,p.A),'g is left out, so a mass is taken for a weight'],[qm(qm(x,Q(49,5)),p.A),'the weight is multiplied by the area'],[qd(qm(x,Q(49,5000)),p.A),'the tonnes are taken as kilograms']]);
/* jet-drag: the jet's drive m × v shared by jet and dragged fluid, speed m v / (m + M) */
T('12·phys3.jet','12·phys3','metres a second','metres a second','the jet-drag technique',
  q=>{ if(qf(q.v)>60) return null; const k=pk([[Q(1,5),Q(4,5)],[Q(1,10),Q(2,5)],[Q(1,2),Q(3,2)],[Q(3,10),Q(3,5)],[Q(1,5),Q(3,5)]].filter(([m,M])=>nice(qm(q.v,qd(m,qa(m,M)))))); return k?{m:k[0],M:k[1]}:null; },
  p=>'that is the speed of a jet bringing '+String(qf(p.m))+' kilograms of water each second into a straight smooth tube, where it drags '+String(qf(p.M))+' kilograms each second of still fluid along; its drive, the mass each second times the speed, in newtons, is shared by the whole mix: find the mixture’s speed in metres a second',
  (p,x)=>qm(x,qd(p.m,qa(p.m,p.M))),
  (p,x)=>[[qm(x,p.m),'the drive in newtons is given as the speed'],[qm(x,qd(p.m,p.M)),'the drive is shared by the dragged fluid alone, the jet’s own mass left out'],[x,'the jet is taken to keep its speed']]);
/* level-keeping: fuel burned off to the volume of outside air pumped into the bags, 1.2 kilograms a cubic metre */
T('12·phys3.ballonet','12·phys3','kilograms','cubic metres','the level-keeping technique',
  q=>qf(q.v)<=6000&&nice(qd(q.v,Q(6,5)))?{}:null,
  p=>'that is the mass of fuel an airship has burned off, so it is that much too light; to stay level without letting gas go, it pumps outside air, about 1.2 kilograms a cubic metre, into bags inside its fixed envelope: find the volume of air to pump in, in cubic metres',
  (p,x)=>qd(x,Q(6,5)),
  (p,x)=>[[qm(x,Q(6,5)),'the mass is multiplied by the air’s density'],[x,'the air is taken as a kilogram a cubic metre'],[qd(x,Q(6,5000)),'the kilograms are taken as tonnes']]);
//@src
S('12·phys3.s_dropper','12·phys3','millilitres','air in a glass diver',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' sets a glass dropper with a bubble of air at its top into a brimful bottle at '+AT()+'; the bubble holds '+n+' millilitres at 100 kilopascals.'}; });
S('12·phys3.s_ram','12·phys3','tonnes','a load on a harbour ram',()=>{ const n=pk([45,50,60,90,100,120]), w=pk(WHO); return {v:Q(n),story:w+' reads on a plaque at '+AT()+' that the ram of an old harbour’s water-pressure machine was loaded with '+n+' tonnes of scrap iron.'}; });
