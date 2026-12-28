/* 9·phys3 How Does an Instrument Turn a Reading Into a Number? (physics, rung 9). Techniques: speed-rim, sinking-float, remembering,
   pitch-tension, known-weight, squeeze, heated-bead, engine-sum, mixing-line.
   Numbers only from the page: 3600 over the seconds, 45 s for 80, two kilometres 160; liquid 0.800 kg a litre at 20 °C losing 0.001 a
   degree; 0.01 degree high a metre, 4.20 and 14.20 for 1000 m; tension as frequency squared, a tenth up for 1.21; 10 kg on 1 cm²,
   9.8 newtons a kilogram, 980 kPa; methane's lowest mix 5% of the air, a factor 1.5; 4 mg a millisecond; 60 tooth places, 6° a tooth,
   1 ms a tooth for 1000 turns a minute; waters at 10 and 2 °C mixed one part to three.
   Other amounts, rises, pitch ratios, areas, factors, rates and shares are made-up cases. No new units.
   No link: squeeze (the vessel's pressure comes out in ten-thousandths, past the quiz's denominators); the engine's gas-law air
   (8.314 and 14.7 give no usable fractions; its injector and tooth steps are linked). */
//@nl
const W_r09phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* sinking-float: how many thousandths of a kg a litre a float is lighter than the liquid at 20 °C to its tag, 1 thousandth a degree */
nl('9·phys3.tag',{cite:'the sinking-float technique',mk:()=>({}),
  say:(p,x,nm)=>'a glass float is '+nm+' thousandths of a kilogram a litre less heavy than the liquid it sits in is at 20 °C, and the liquid loses 1 thousandth for each degree warmer; give the float’s tag, the temperature in degrees at which the liquid matches it',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=60?Q(20+n):null; },
  w:x=>{ const n=wh(x); return W_r09phys3(Q(20+n),[['warming is taken to make the liquid heavier',n<20?Q(20-n):null],['the 20 degrees it starts at are left out',Q(n)],['each thousandth is taken as two degrees',Q(20+2*n)],['the next float’s tag is read',Q(22+n)]]); },
  ln:(x,p,r)=>'20 + '+qs(x)+' ÷ 1 = '+r});
/* engine-sum: teeth counted past the gap to the crank's angle, 360 over 60 places = 6 degrees a tooth */
nl('9·phys3.tooth',{cite:'the engine-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'a wheel on an engine’s crank has 60 tooth places spaced evenly, two of them left out to make a gap; a sensor counts '+nm+' teeth past the gap; give how many degrees the crank has turned since the gap',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=57?Q(6*n):null; },
  w:x=>{ const n=wh(x); return W_r09phys3(Q(6*n),[['each tooth is taken as a degree',Q(n)],['the two missing places are counted as well',Q(6*n+12)],['360 is shared among the teeth that are there, 58, and rounded',Q(Math.round(360*n/58))],['the gap is counted as one more tooth',Q(6*n+6)]]); },
  ln:(x,p,r)=>qs(x)+' × 360 ÷ 60 = '+r});
sd('9·phys3.counts','9·phys3','float gaps in thousandths and tooth counts',()=>pick([pick([2,4,6,8,10,14]),pick([15,10,30,45,5,20])]));
//@st
const F_r09phys3=a=>a.p/a.q, S_r09phys3=(a,b)=>qa(a,qn(b));
const V_r09phys3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09phys3(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* speed-rim: seconds for an amount of distance to kilometres an hour, the rim's 3600 over t times the amount */
T('9·phys3.rim','9·phys3','seconds','kilometres an hour','the speed-rim technique',
  (q,c)=>{ if(!(F_r09phys3(q.v)>=6)||F_r09phys3(q.v)>120) return null; const a=pk([Q(1),Q(2),Q(1,2)].filter(a=>{ const v=qd(qm(Q(3600),a),q.v); return nice(v)&&F_r09phys3(v)<=500; })); return a?{a}:null; },
  p=>'that is how long a car takes between kilometre posts '+qs(p.a)+' km apart, timed on a watch whose rim marks, at each time t, the number 3600 over t: find its speed, in kilometres an hour',
  (p,x)=>qd(qm(Q(3600),p.a),x),
  (p,x)=>V_r09phys3(qd(qm(Q(3600),p.a),x),[[qd(Q(3600),x),'the rim is read as it is, for one kilometre'],[qd(qm(Q(60),p.a),x),'a minute is used where the hour’s 3600 seconds belong'],[qm(qd(x,Q(3600)),Q(1000)),'the time is put over the 3600'],[qd(Q(3600),qm(x,p.a)),'the rim’s reading is divided by the amount, not multiplied']]));
/* remembering: the gap between an open and a jacketed reading to the depth where they turned, over the rise per metre */
T('9·phys3.turn','9·phys3','degrees','metres','the remembering technique',
  q=>{ if(!(F_r09phys3(q.v)>0)||F_r09phys3(q.v)>40) return null; const c=pk([['0.01',100],['0.02',50],['0.005',200],['0.025',40]].filter(c=>nice(qm(q.v,Q(c[1])))&&F_r09phys3(q.v)*c[1]<=11000)); return c?{t:c[0],k:c[1]}:null; },
  p=>'that is how much higher an open deep-sea thermometer reads than a jacketed one turned over beside it, the sea’s squeeze on the open bulb making it read '+p.t+' degree high for each metre of depth: find the depth at which they turned, in metres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r09phys3(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the difference is multiplied by the rise per metre'],[qm(x,Q(10*p.k)),'the rise per metre is read ten times too small'],[qm(x,Q(p.k,2)),'the difference is shared between the two thermometers'],[qm(x,Q(2*p.k)),'the depth is counted down and back up']]));
/* pitch-tension: a wire's tension to its tension when the pitch is multiplied by k, times k squared */
T('9·phys3.pitch','9·phys3','newtons','newtons','the pitch-tension technique',
  q=>{ if(!(F_r09phys3(q.v)>0)||F_r09phys3(q.v)>20000) return null; const k=pk([Q(2),Q(3,2),Q(4,3),Q(1,2),Q(3),Q(2,3)].filter(k=>nice(qm(q.v,qm(k,k))))); return k?{k}:null; },
  p=>'that is the tension in a steel wire held at a fixed length between two anchors in concrete, and its pitch becomes '+qs(p.k)+' times what it was: find the new tension, in newtons',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r09phys3(qm(x,qm(p.k,p.k)),[[qm(x,p.k),'the tension is taken to go in step with the pitch'],[qm(x,qm(Q(2),p.k)),'the pitch ratio is doubled, not squared'],[qd(x,qm(p.k,p.k)),'the tension is divided by the square'],[qm(x,qm(p.k,qm(p.k,p.k))),'the pitch ratio is cubed']]));
/* known-weight: masses on a tester's piston to the push in kilopascals, 9.8 newtons a kilogram over the area */
T('9·phys3.piston','9·phys3','kilograms','kilopascals','the known-weight technique',
  q=>{ if(!(F_r09phys3(q.v)>0)||F_r09phys3(q.v)>200) return null; const A=pk([Q(1),Q(2),Q(1,2),Q(4),Q(5)].filter(A=>{ const v=qm(q.v,qd(Q(98),A)); return nice(v)&&F_r09phys3(v)<=60000; })); return A?{A}:null; },
  p=>'that is the mass stacked on a tester’s piston '+qs(p.A)+' cm² in area, a square centimetre being 0.0001 m², a kilogram weighing about 9.8 newtons and a pascal a newton on each square metre: find the push on the oil, in kilopascals',
  (p,x)=>qm(x,qd(Q(98),p.A)),
  (p,x)=>V_r09phys3(qm(x,qd(Q(98),p.A)),[[qm(x,qd(Q(100),p.A)),'a kilogram is taken to weigh 10 newtons'],[qm(x,qd(Q(10),p.A)),'the mass is used in place of its weight'],[qm(x,qm(Q(98),p.A)),'the weight is multiplied by the area'],[qm(x,qd(Q(980),p.A)),'the square centimetre is taken as a thousandth of a square metre']]));
/* heated-bead: a reading on a cell set on methane to the true share of another gas's lowest burnable mix, times the maker's factor */
T('9·phys3.bead','9·phys3','percent','percent','the heated-bead technique',
  q=>{ if(!(F_r09phys3(q.v)>0)||F_r09phys3(q.v)>60) return null; const k=pk([Q(3,2),Q(6,5),Q(2),Q(5,4),Q(4,3)].filter(k=>nice(qm(q.v,k))&&F_r09phys3(qm(q.v,k))<=100)); return k?{k}:null; },
  p=>'that is a flammable-gas monitor’s reading, scaled as a share of the lowest burnable mix on a cell set on methane, in air holding another gas for which the maker lists a factor of '+qs(p.k)+': find the true share of that gas’s lowest burnable mix, in percent',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r09phys3(qm(x,p.k),[[x,'the reading is taken to fit every gas'],[qd(x,p.k),'the reading is divided by the factor'],[qa(x,p.k),'the factor is added to the reading']]));
/* heated-bead: a share of methane's lowest burnable mix to the share of the air, the mix being 5% of the air */
T('9·phys3.lel','9·phys3','percent','percent','the heated-bead technique',
  q=>{ if(!(F_r09phys3(q.v)>0)||F_r09phys3(q.v)>100) return null; return nice(qm(q.v,Q(1,20)))?{}:null; },
  ()=>'that is a monitor’s reading for methane, a share of its lowest burnable mix, which is about 5% of the air: find the methane’s share of the air, in percent',
  (p,x)=>qm(x,Q(1,20)),
  (p,x)=>V_r09phys3(qm(x,Q(1,20)),[[x,'the reading is taken as the share of the air'],[qm(x,Q(5)),'the reading is multiplied by 5, not 5 hundredths'],[qd(x,Q(5)),'the reading is divided by 5, not taken as 5 hundredths of it'],[qm(x,Q(1,10)),'the lowest mix is taken as 10% of the air']]));
/* engine-sum: the fuel a cylinder needs to the time the injector stays open, at a set rate */
T('9·phys3.inject','9·phys3','milligrams','milliseconds','the engine-sum technique',
  q=>{ if(!(F_r09phys3(q.v)>0)||F_r09phys3(q.v)>500) return null; const r=pk([3,4,5,6,8].filter(r=>nice(qd(q.v,Q(r))))); return r?{r}:null; },
  p=>'that is the petrol an engine’s computer gives one cylinder, and its injector lets through '+p.r+' mg each millisecond it stays open: find the injector’s open time, in milliseconds',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V_r09phys3(qd(x,Q(p.r)),[[qm(x,Q(p.r)),'the fuel is multiplied by the rate'],[x,'a milligram is taken as a millisecond'],[qd(Q(p.r),x),'the rate is divided by the fuel'],[qm(qd(x,Q(p.r)),Q(1000)),'the time is given in microseconds as if milliseconds']]));
/* engine-sum: the time between teeth to the crank's turns a minute, 60 tooth places a turn, 60,000 ms a minute */
T('9·phys3.teeth','9·phys3','milliseconds','turns a minute','the engine-sum technique',
  (q,c)=>{ if(!(F_r09phys3(q.v)>0)||F_r09phys3(q.v)>50) return null; const v=qd(Q(1000),q.v); return nice(v)&&F_r09phys3(v)>=20&&F_r09phys3(v)<=12000?{}:null; },
  ()=>'that is the time between one tooth and the next on a wheel on an engine’s crank, with 60 tooth places spaced evenly round it, and a minute is 60,000 milliseconds: find the crank’s speed, in turns a minute',
  (p,x)=>qd(Q(1000),x),
  (p,x)=>V_r09phys3(qd(Q(1000),x),[[qd(Q(60000),x),'each tooth is taken as a whole turn'],[qd(Q(50,3),x),'turns a second are given, not a minute'],[qd(Q(500),x),'the tooth places are counted twice over'],[qm(x,Q(1000)),'the time is multiplied, not divided into the minute']]));
/* mixing-line: the warmer water's temperature to a mix's, the same weighted mean as the shares */
T('9·phys3.mix','9·phys3','degrees','degrees','the mixing-line technique',
  (q,c)=>{ if(!(F_r09phys3(q.v)>0)||F_r09phys3(q.v)>40) return null; const B=pk([1,2,3,4].filter(B=>F_r09phys3(q.v)>B)), s=pk([Q(1,4),Q(1,2),Q(1,3),Q(3,4),Q(2,3)]); return B?{B,s}:null; },
  p=>'that is the temperature of a body of surface sea water, and '+qs(p.s)+' part of it is mixed with '+qs(S_r09phys3(Q(1),p.s))+' part of deep water at '+p.B+' °C: find the mix’s temperature, in degrees',
  (p,x)=>qa(qm(p.s,x),qm(S_r09phys3(Q(1),p.s),Q(p.B))),
  (p,x)=>V_r09phys3(qa(qm(p.s,x),qm(S_r09phys3(Q(1),p.s),Q(p.B))),[[qd(qa(x,Q(p.B)),Q(2)),'the mix is put halfway, whatever the shares'],[qa(qm(S_r09phys3(Q(1),p.s),x),qm(p.s,Q(p.B))),'the shares are swapped'],[qm(p.s,x),'the deep water is left out'],[qa(x,Q(p.B)),'the two temperatures are added']]),{par:1});
//@src
S('9·phys3.s_post','9·phys3','seconds','a car between posts',()=>{ const n=pk([45,40,48,60,30,36,24]), w=pk(WHO); return {v:Q(n),story:w+' times a car between two kilometre posts near '+AT()+': '+n+' seconds.'}; });
S('9·phys3.s_mass','9·phys3','kilograms','masses for a gauge tester',()=>{ const n=pk([5,10,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' stacks '+n+' kilograms of masses on a gauge tester at '+AT()+'.'}; });
