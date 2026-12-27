/* 5·chme20 How Does an Ammonia Plant Loop Its Gas? (chemical engineering, rung 5: fractions allowed). Techniques: loop, converter,
   carrier, oil-carrier, hydrogen-fit. Numbers only from the page: fresh gas 1 part argon in 100, purge kept at one part argon in ten;
   N₂ + 3 H₂ → 2 NH₃, so 2 of ammonia for each 3 of hydrogen; ammonia 17 g a mole; a fifth of the hydrogen reacts each pass (a quarter
   and a tenth are cases); liquid hydrogen about 71 kg a cubic metre, liquid ammonia about 682 kg and about 120 kg of hydrogen in it;
   C₇H₈ + 3 H₂ → C₇H₁₄; methanol fit (H₂ − CO₂) ÷ (CO + CO₂) with CO 15 and CO₂ 8, aimed at 2.
   No link: the converter technique (beds, quench, pressure, where fresh gas joins) is a set of design choices with no amount to carry. */
//@nl
const W_r05chme20=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* hydrogen-fit: kmol of CO₂ to add to a gas of h kmol H₂, 15 CO and 8 CO₂ so that (h − 8 − y) ÷ (23 + y) = 2, y = (h − 54) ÷ 3 */
nl('5·chme20.fit',{cite:'the hydrogen-fit technique',mk:()=>({}),
  say:(p,x,nm)=>'a methanol plant’s reformer gas holds '+nm+' kmol of hydrogen with 15 of carbon monoxide and 8 of carbon dioxide; its hydrogen fit is its hydrogen less its carbon dioxide, over its carbon monoxide and carbon dioxide together, and should be 2; give the carbon dioxide to add, in kmol',
  f:x=>qpos(x)&&qlt(Q(54),x)&&qlt(x,Q(2000))?qd(qsub(x,Q(54)),Q(3)):null,
  w:x=>W_r05chme20(qd(qsub(x,Q(54)),Q(3)),[['the added carbon dioxide is not taken off the hydrogen',qd(qsub(x,Q(54)),Q(2))],['the fit of the gas is given, not the carbon dioxide to add',qd(qsub(x,Q(8)),Q(23))],['the carbon dioxide is not taken off the hydrogen at all',qlt(Q(46),qd(x,Q(1)))?qsub(qd(x,Q(2)),Q(23)):null],['the gas’s own carbon dioxide is left out of the top',qlt(Q(46),x)?qd(qsub(x,Q(46)),Q(3)):null]]),
  ln:(x,p,r)=>'('+qs(x)+' − 8 − y) ÷ (23 + y) = 2, so 3y = '+qs(x)+' − 54, y = '+r});
/* loop: kmol of hydrogen that react to the kmol entering the converter, when 1 in k of it reacts each pass */
nl('5·chme20.pass',{cite:'the loop technique',mk:()=>({k:pick([4,5,5,10])}),
  say:(p,x,nm)=>'in an ammonia loop '+nm+' kmol of hydrogen react each hour, and one part in '+p.k+' of the hydrogen entering the converter reacts on each pass; give the hydrogen entering the converter, in kmol an hour',
  f:(x,p)=>qpos(x)&&qlt(x,Q(5001))?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r05chme20(qm(x,Q(p.k)),[['the hydrogen reacted is divided by '+p.k+', not multiplied',qd(x,Q(p.k))],['only the recycled hydrogen is given, not all that enters',qm(x,Q(p.k-1))],['the share is added, not divided into',qa(x,Q(p.k))],['the reacted hydrogen is counted again on top of what enters',qm(x,Q(p.k+1))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1/'+p.k+') = '+r});
sd('5·chme20.counts','5·chme20','kilomoles of hydrogen',()=>pick([Q(60),Q(66),Q(72),Q(78),Q(90),Q(120),Q(135,2)]));
//@st
const V_r05chme20=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* loop: moles of fresh gas to moles of purge, argon 1 in 100 of the fresh gas and 1 in 10 of the purge */
T('5·chme20.purge','5·chme20','moles','moles','the loop technique',
  q=>q.v.p>0&&nice(qd(q.v,Q(10)))?{}:null,
  ()=>'that is the fresh gas fed to an ammonia loop, one part argon in every 100, and argon never reacts, so it leaves only by the purge, which is kept at one part argon in ten: find the purge, in moles',
  (p,x)=>qd(x,Q(10)),
  (p,x)=>V_r05chme20(qd(x,Q(10)),[[qd(x,Q(100)),'the argon is given, not the purge that carries it'],[qd(x,Q(1000)),'the argon is multiplied by a tenth, not divided'],[qm(x,Q(10)),'the fresh gas is multiplied by 10, not divided']]));
/* loop: moles of hydrogen used to moles of ammonia made, 2 for every 3 */
T('5·chme20.ammonia','5·chme20','moles','moles','the loop technique',
  q=>q.v.p>0&&nice(qm(q.v,Q(2,3)))?{}:null,
  ()=>'that is the hydrogen used up in an ammonia loop by N₂ + 3 H₂ → 2 NH₃: find the ammonia made, in moles',
  (p,x)=>qm(x,Q(2,3)),
  (p,x)=>V_r05chme20(qm(x,Q(2,3)),[[qm(x,Q(3,2)),'the ratio is turned upside down'],[x,'moles in are taken to equal moles out, though four molecules make two'],[qd(x,Q(3)),'the 2 of ammonia is left out']]));
/* loop: moles of ammonia to grams, 17 a mole: the mass check */
T('5·chme20.mass','5·chme20','moles','grams','the loop technique',
  q=>q.v.p>0&&qf(q.v)<=3500&&nice(qm(q.v,Q(17)))?{}:null,
  ()=>'that is the ammonia an ammonia loop makes, and the balance is checked by mass, since the moles shrink and the mass does not; ammonia is 17 grams a mole: find its mass, in grams',
  (p,x)=>qm(x,Q(17)),
  (p,x)=>V_r05chme20(qm(x,Q(17)),[[qm(x,Q(14)),'the nitrogen alone is weighed'],[qm(x,Q(3)),'the hydrogen alone is weighed'],[qd(x,Q(17)),'the moles are divided by 17, not multiplied']]));
/* carrier: cubic metres of liquid to kilograms of hydrogen it carries, 120 in ammonia and 71 in liquid hydrogen */
T('5·chme20.carry','5·chme20','cubic metres','kilograms','the carrier technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>500) return null; const m=pk([['liquid ammonia, about 682 kilograms a cubic metre and 3 parts in 17 of that hydrogen, about 120 kilograms of hydrogen a cubic metre',120,'a'],['liquid hydrogen, kept near 20 degrees above the coldest possible, about 71 kilograms a cubic metre',71,'h']].filter(m=>nice(qm(q.v,Q(m[1]))))); return m?{s:m[0],k:m[1],t:m[2]}:null; },
  p=>'that is a ship’s tank of '+p.s+': find the hydrogen it carries, in kilograms',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r05chme20(qm(x,Q(p.k)),p.t==='a'?[[qm(x,Q(682)),'the ammonia is weighed, not the hydrogen in it'],[qm(x,Q(71)),'liquid hydrogen’s figure is used'],[qm(x,Q(204)),'the 1.7 times liquid hydrogen is put on the ammonia’s hydrogen again']]
    :[[qm(x,Q(120)),'liquid ammonia’s figure is used'],[qm(x,Q(682)),'liquid ammonia’s own density is used'],[qd(x,Q(71)),'the volume is divided by the density, not multiplied']]));
/* oil-carrier: moles of toluene to moles of hydrogen loaded, three a molecule */
T('5·chme20.load','5·chme20','moles','moles','the oil-carrier technique',
  q=>q.v.p>0&&nice(qm(q.v,Q(3)))?{}:null,
  ()=>'that is the toluene loaded with hydrogen over a catalyst by C₇H₈ + 3 H₂ → C₇H₁₄, and given back at the far end: find the hydrogen it carries, in moles',
  (p,x)=>qm(x,Q(3)),
  (p,x)=>V_r05chme20(qm(x,Q(3)),[[qm(x,Q(6)),'the hydrogen atoms are counted, not the molecules'],[qd(x,Q(3)),'the toluene is divided by 3, not multiplied'],[qm(x,Q(7)),'the seven carbons are counted']]));
//@src
S('5·chme20.s_fresh','5·chme20','moles','fresh gas for an ammonia loop',()=>{ const n=pk([100,200,500,1000,2000,5000]), w=pk(WHO); return {v:Q(n),story:w+' reads the fresh gas fed to an ammonia loop at '+AT()+': '+n.toLocaleString('en-US')+' moles.'}; });
S('5·chme20.s_tank','5·chme20','cubic metres','a ship’s tank',()=>{ const n=pk([10,20,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' reads the size of a tank on a ship at '+AT()+': '+n+' cubic metres.'}; });
