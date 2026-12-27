/* 5·chme9 How Are Bottles, Film, Fabric and Recycled Pellets Made? (chemical engineering, rung 5: fractions allowed).
   Techniques: pellet, film, layered, bottle, tumble, web, recycle. Numbers only from the page: the melt about one fifth leftover;
   25 mg pellets, 200 holes, 10 knives; film wall = die gap ÷ (widening × pull-out), 2.5 × 12; layers 40, 5, 10, 5, 40 kg an hour of
   100; blank wall ÷ (2.5 × 4); a charge's volume is surface × wall, 0.94 kg a litre; the web's belt 3.2 m wide; bottles 78% of the
   bales, 3% lost as fines. Other widenings, stretches, walls and belt widths are stated as cases.
   All techniques linked. */
//@st
const qsub9=(a,b)=>qa(a,qn(b));
const V_r05chme9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pellet: tonnes of reactor melt to tonnes of plastic, the leftover one fifth */
T('5·chme9.melt','5·chme9','tonnes','tonnes','the pellet technique',
  (q,c)=>nice(qm(q.v,Q(4,5)))?{}:null,
  ()=>'that is the hot melt leaving a polystyrene reactor, about one fifth building molecules that never joined a chain, which are boiled off and sent back; the plastic passes through unchanged: find the plastic in tonnes',
  (p,x)=>qm(x,Q(4,5)),
  (p,x)=>V_r05chme9(qm(x,Q(4,5)),[[qm(x,Q(1,5)),'the leftover sent back is given'],[qm(x,Q(5,4)),'the melt is divided by four fifths instead of multiplied'],[x,'the leftover is taken to stay in the plastic']]));
SING['pellets']='pellet';
/* pellet: grams of melt to pellets of 25 mg */
T('5·chme9.pellets','5·chme9','grams','pellets','the pellet technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=2000?{}:null,
  ()=>'that is the melt pushed through a die plate and cut into pellets of 25 milligrams each: find the number of pellets',
  (p,x)=>qm(x,Q(40)),
  (p,x)=>V_r05chme9(qm(x,Q(40)),[[qd(x,Q(25)),'the grams are divided by 25 without turning them into milligrams'],[qm(x,Q(25)),'the grams are multiplied by the pellet’s 25'],[qm(x,Q(400)),'a pellet is taken as 2.5 milligrams']]));
/* pellet: pellets cut in a minute to the cutter's turns, holes × knives cuts a turn */
T('5·chme9.cutter','5·chme9','pellets','turns','the pellet technique',
  (q,c)=>{ const m=pk([[200,10],[100,10],[100,8],[50,4],[40,5]].filter(([h,k])=>q.v.q===1&&q.v.p%(h*k)===0)); return m?{h:m[0],k:m[1]}:null; },
  p=>'those pellets are cut in one minute from a die plate of '+p.h+' holes by a cutter with '+p.k+' knives, each knife cutting every strand once a turn: find the cutter’s turns in that minute',
  (p,x)=>qd(x,Q(p.h*p.k)),
  (p,x)=>V_r05chme9(qd(x,Q(p.h*p.k)),[[qd(x,Q(p.h)),'the knives are left out'],[qd(x,Q(p.k)),'the holes are left out'],[qd(x,Q(p.h+p.k)),'the holes and knives are added, not multiplied']]));
/* film: millimetres of die gap to millimetres of film, the gap over widening × pull-out */
T('5·chme9.film','5·chme9','millimetres','millimetres','the film technique',
  (q,c)=>{ const m=pk([[Q(5,2),12],[Q(2),10],[Q(3),10],[Q(5,2),8]].filter(([a,b])=>nice(qd(q.v,qm(a,Q(b))))&&qf(q.v)<=5)); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is the gap of a ring die on a blown film line; the bubble is '+qs(p.a)+' times as wide as the die and the top rollers pull '+p.b+' times as fast as the melt leaves, and the wall thins by both ratios at once: find the film’s thickness in millimetres',
  (p,x)=>qd(x,qm(p.a,Q(p.b))),
  (p,x)=>V_r05chme9(qd(x,qm(p.a,Q(p.b))),[[qm(x,qm(p.a,Q(p.b))),'the gap is multiplied by the stretches'],[qd(x,Q(p.b)),'only the pull-out is counted'],[qd(x,qa(p.a,Q(p.b))),'the two stretches are added, not multiplied']]));
/* layered: millimetres of film to millimetres of one layer, its share of the output */
T('5·chme9.layer','5·chme9','millimetres','millimetres','the layered technique',
  (q,c)=>{ const m=pk([['each polyethylene layer',40],['each glue layer',5],['the oxygen stopper',10]].filter(([,k])=>nice(qm(q.v,Q(k,100))))); return m&&qf(q.v)<=5?{w:m[0],k:m[1]}:null; },
  p=>'that is the thickness of a cheese film made in one die from five extruders putting out 40, 5, 10, 5 and 40 kilograms an hour, the plastics weighing about the same a litre, so each layer’s share of the thickness is its extruder’s share of the output: find '+p.w+'’s thickness in millimetres',
  (p,x)=>qm(x,Q(p.k,100)),
  (p,x)=>V_r05chme9(qm(x,Q(p.k,100)),[[qd(x,Q(p.k,100)),'the film is divided by the share'],[qm(x,Q(2*p.k,100)),'the share is doubled, as if that layer came in twice'],[qm(x,Q(100-p.k,100)),'the rest of the film is given']]));
/* bottle: millimetres of blank wall to millimetres of bottle wall, by both stretches */
T('5·chme9.bottle','5·chme9','millimetres','millimetres','the bottle technique',
  (q,c)=>{ const m=pk([[Q(5,2),4],[Q(2),4],[Q(3),4],[Q(2),3]].filter(([a,b])=>nice(qd(q.v,qm(a,Q(b))))&&qf(q.v)<=10)); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is the wall of a warmed blank; the bottle is blown '+qs(p.a)+' times as long and '+p.b+' times as wide as the blank, and the wall thins by both stretches: find the bottle’s wall in millimetres',
  (p,x)=>qd(x,qm(p.a,Q(p.b))),
  (p,x)=>V_r05chme9(qd(x,qm(p.a,Q(p.b))),[[qd(x,Q(p.b)),'only the stretch across is counted'],[qd(x,qa(p.a,Q(p.b))),'the stretches are added, not multiplied'],[qm(x,qm(p.a,Q(p.b))),'the wall is multiplied by the stretches']]));
/* tumble: square metres of mould to litres of powder, a wall of t mm (1 m² by 1 mm is 1 litre) */
T('5·chme9.charge','5·chme9','square metres','litres','the tumble technique',
  (q,c)=>{ const t=pk([3,4,5,6].filter(t=>qf(q.v)*t<=5000)); return t&&nice(qm(q.v,Q(t)))?{t}:null; },
  p=>'that is the inside surface of a tumble mould, and the part is to have a wall '+p.t+' mm thick; the plastic’s volume is the surface times the wall, and a square metre by a millimetre is one litre: find the charge’s volume in litres',
  (p,x)=>qm(x,Q(p.t)),
  (p,x)=>V_r05chme9(qm(x,Q(p.t)),[[qm(x,Q(p.t,1000)),'the wall is turned into metres and the cubic metres are read as litres'],[qm(x,Q(1000*p.t)),'the millimetres are taken as metres before the 1000 litres to the cubic metre'],[qd(x,Q(p.t)),'the surface is divided by the wall']]));
/* tumble: litres of powder to kilograms, polyethylene 0.94 kg a litre */
T('5·chme9.powder','5·chme9','litres','kilograms','the tumble technique',
  (q,c)=>nice(qm(q.v,Q(47,50)))&&qf(q.v)<=60000?{}:null,
  ()=>'that is the volume of polyethylene a tumble mould’s wall needs, and polyethylene weighs 0.94 kilograms a litre: find the powder to weigh out, in kilograms',
  (p,x)=>qm(x,Q(47,50)),
  (p,x)=>V_r05chme9(qm(x,Q(47,50)),[[x,'a litre is taken to weigh a kilogram, as water does'],[qd(x,Q(47,50)),'the litres are divided by the weight a litre'],[qm(x,Q(69,50)),'the bottle plastic’s 1.38 is used']]));
/* web: metres of belt run to square metres laid, the belt's width */
T('5·chme9.belt','5·chme9','metres','square metres','the web technique',
  (q,c)=>{ const w=pk([Q(16,5),Q(2),Q(3),Q(4)].filter(w=>nice(qm(q.v,w))&&qf(qm(q.v,w))<=60000)); return w?{w}:null; },
  p=>'that is the length of belt that runs under a spun web line’s die, and the threads are laid across the whole belt, '+(p.w.q===1?p.w.p:'3.2')+' metres wide: find the fabric laid, in square metres',
  (p,x)=>qm(x,p.w),
  (p,x)=>V_r05chme9(qm(x,p.w),[[qd(x,p.w),'the length is divided by the width'],[qa(x,p.w),'the width is added to the length'],[qm(x,qm(p.w,Q(2))),'the width is counted twice, once for each face of the fabric']]));
/* recycle: tonnes of bottle plastic to tonnes of clean flake, 3% lost as fines in washing */
T('5·chme9.flake','5·chme9','tonnes','tonnes','the recycle technique',
  (q,c)=>nice(qm(q.v,Q(97,100)))?{}:null,
  ()=>'that is the bottle plastic sorted from used bottle bales; it is ground into flakes and washed hot, and about 3% is lost as fines: find the clean flake in tonnes',
  (p,x)=>qm(x,Q(97,100)),
  (p,x)=>V_r05chme9(qm(x,Q(97,100)),[[qm(x,Q(3,100)),'the fines lost are given'],[qd(x,Q(97,100)),'the plastic is divided by its share'],[qsub9(x,Q(3)),'3 tonnes are taken off, not 3%']]));
/* recycle: tonnes of bales to tonnes of bottle plastic, 78% */
T('5·chme9.bales','5·chme9','tonnes','tonnes','the recycle technique',
  (q,c)=>nice(qm(q.v,Q(78,100)))?{}:null,
  ()=>'that is a load of used bottle bales, about 78% bottle plastic, 12% caps and rings that float off, and 10% labels, glue and dirt: find the bottle plastic in tonnes',
  (p,x)=>qm(x,Q(78,100)),
  (p,x)=>V_r05chme9(qm(x,Q(78,100)),[[qm(x,Q(90,100)),'the caps and rings, which float off, are counted with the bottle plastic'],[qm(x,Q(22,100)),'everything but the bottle plastic is given'],[qm(x,Q(88,100)),'only the labels, glue and dirt are taken off']]));
//@src
S('5·chme9.s_melt','5·chme9','tonnes','melt from a reactor',()=>{ const n=pk([5,10,15,20,40,50]), w=pk(WHO); return {v:Q(n),story:w+' reads the melt leaving a polystyrene reactor in a shift at '+AT()+': '+n+' tonnes.'}; });
S('5·chme9.s_bales','5·chme9','tonnes','used bottle bales',()=>{ const n=pk([50,100,150,200,300]), w=pk(WHO); return {v:Q(n),story:w+' weighs the bottle bales delivered to a recycling plant at '+AT()+': '+n+' tonnes.'}; });
S('5·chme9.s_mould','5·chme9','square metres','a tumble mould',()=>{ const n=pk([2,3,4,6,8]), w=pk(WHO); return {v:Q(n),story:w+' measures the inside of a mould for water tanks at '+AT()+': '+n+' square metres.'}; });
