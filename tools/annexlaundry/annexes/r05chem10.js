/* 5·chem10 Where Does Every Kilogram in a Plant Go? (chemistry, rung 5: whole numbers only). Techniques: box, recycle, cycle, cook, loop,
   split-feed, flue. Numbers only from the page: juice 10 parts in 100 sugar boiled to 40 (or, too far, 50); the loop held at one part
   idle gas in ten, a quarter of the A turning over each pass; soda ash: CaCO₃ + 2 NaCl → Na₂CO₃ + CaCl₂; wood 100 t gives 47 t of pulp
   (42 cellulose, 53 dissolved); Na₂CO₃ + Ca(OH)₂ → 2 NaOH + CaCO₃; losses of sodium to sulfur seven to one, salt cake Na₂SO₄ two sodiums
   to one sulfur; 2 H₂S + 3 O₂ and 2 H₂S + SO₂, so half a mole of oxygen for each H₂S; CH₄ 16 grams a mole, CH₄ + 2 O₂.
   No link: the box technique’s free count (unknowns less balances) and the stages that each leave 3 parts in 10 need fractions or
   reach 0; air from oxygen (÷ 0.21) is never whole. */
//@nl
const W3_r05chem10=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<=0||v>99999||v===wh(r)||o.some(z=>wh(z[1])===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* recycle: the idle gas's only exit is the purge, so with the loop held at one part in ten the purge is ten times the idle gas fed */
nl('5·chem10.purge',{cite:'the recycle technique',mk:()=>({}),
  say:(p,x,nm)=>'a reactor loop is fed '+nm+' kilomoles an hour of an idle gas, whose only way out is the purge, and the loop is held at one part idle gas in ten; give the purge, in kilomoles an hour',
  f:x=>{ const n=wh(x); return n&&n>0&&n<=5000?Q(10*n):null; },
  w:x=>{ const n=wh(x); return W3_r05chem10(Q(10*n),[['the purge is taken to be the idle gas alone',n],['the other gas in the purge is given, not the whole purge',9*n],['one in ten is read as one in a hundred',100*n]]); },
  ln:(x,p,r)=>'idle gas: '+qs(x)+' = purge ÷ 10, so purge = '+r});
/* recycle: a quarter of the A entering turns over on each pass, so the A entering the reactor is four times the A turned over */
nl('5·chem10.pass',{cite:'the recycle technique',mk:()=>({}),
  say:(p,x,nm)=>'a reactor turns '+nm+' kilomoles an hour of gas A into product, and only a quarter of the A entering turns over on each pass; give the A entering the reactor, fresh and recycled together, in kilomoles an hour',
  f:x=>{ const n=wh(x); return n&&n>0&&n<=10000?Q(4*n):null; },
  w:x=>{ const n=wh(x); return W3_r05chem10(Q(4*n),[['the A that passes through unturned is given',3*n],['all the A entering is taken to turn over',n],['a quarter is read as a half',2*n]]); },
  ln:(x,p,r)=>'¼ · A in = '+qs(x)+', so A in = 4 · '+qs(x)+' = '+r});
/* loop: salt cake matches the sulfur lost, and NaOH makes up the rest of the sodium, seven sodiums lost to each sulfur */
nl('5·chem10.makeup',{cite:'the loop technique',mk:()=>({}),
  say:(p,x,nm)=>'a pulp mill’s liquor loses '+nm+' kilomoles of sulfur an hour and seven times as much sodium; salt cake, Na₂SO₄, replaces the sulfur and NaOH the rest of the sodium: give the NaOH needed, in kilomoles an hour',
  f:x=>{ const n=wh(x); return n&&n>0&&n<=5000?Q(5*n):null; },
  w:x=>{ const n=wh(x); return W3_r05chem10(Q(5*n),[['the salt cake’s sodium is forgotten',7*n],['the salt cake is taken to bring one sodium for each sulfur',6*n],['the sodium the salt cake brings is given instead',2*n]]); },
  ln:(x,p,r)=>'salt cake s = '+qs(x)+'; NaOH = 7 · '+qs(x)+' − 2 · '+qs(x)+' = '+r});
sd('5·chem10.flows','5·chem10','flows in kilomoles an hour',()=>pick([1,2,3,4,5,8,10,20,90]));
//@st
const V3_r05chem10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* box: kilograms of juice to kilograms of concentrate, the sugar in equal to the sugar out */
T('5·chem10.evap','5·chem10','kilograms','kilograms','the box technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p>50000) return null; const b=pk([40,50].filter(b=>(q.v.p*10)%b===0)); return b?{b}:null; },
  p=>'that is fresh juice fed to an evaporator, 10 parts in every 100 sugar by mass, and it leaves as a concentrate of '+p.b+' parts in every 100; no sugar is made or lost, so the sugar in equals the sugar out: find the concentrate made, in kilograms',
  (p,x)=>qd(qm(x,Q(10)),Q(p.b)),
  (p,x)=>{ const r=qd(qm(x,Q(10)),Q(p.b)); return V3_r05chem10(r,[[qm(x,Q(p.b-10,p.b)),'the water boiled off is given, not the concentrate'],[qd(qm(x,Q(p.b)),Q(10)),'the two shares are turned round'],[qm(x,Q(p.b-10,100)),'the difference of the shares is taken as a share of the juice'],[qm(x,Q(10,100)),'the sugar alone is given'],[x,'nothing is taken to boil off']]); });
/* cycle: moles of soda ash to moles of salt, by the added steps CaCO₃ + 2 NaCl → Na₂CO₃ + CaCl₂ */
T('5·chem10.soda','5·chem10','moles','moles','the cycle technique',
  (q,c)=>q.v.q===1&&q.v.p<=20000?{}:null,
  ()=>'that is soda ash, Na₂CO₃, made from salt and limestone; its five steps, each scaled so the middle products cancel, add up to CaCO₃ + 2 NaCl → Na₂CO₃ + CaCl₂: find the salt taken in, in moles',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V3_r05chem10(qm(x,Q(2)),[[x,'one salt is taken for each soda ash, as step b is written'],[qm(x,Q(4)),'the doubled step b is doubled again'],[qd(x,Q(2)),'the salt is halved, not doubled'],[qm(x,Q(3)),'the salt of step b is added to the two of the whole']]));
/* cook: kilograms of dry chips to kilograms of pulp, 47 in every 100 */
T('5·chem10.cook','5·chem10','kilograms','kilograms','the cook technique',
  (q,c)=>q.v.q===1&&q.v.p%100===0&&q.v.p<=50000?{}:null,
  ()=>'that is dry spruce chips cooked for paper; a box round the cook shows that of every 100 kilograms of wood, 47 kilograms come out as pulp and the rest dissolves: find the pulp, in kilograms',
  (p,x)=>qm(x,Q(47,100)),
  (p,x)=>V3_r05chem10(qm(x,Q(47,100)),[[qm(x,Q(53,100)),'the part that dissolves is given'],[qm(x,Q(42,100)),'the cellulose in the wood is taken as the pulp'],[x,'the whole of the wood is taken to come out as pulp']]));
/* loop: moles of sodium carbonate to moles of sodium hydroxide got back, Na₂CO₃ + Ca(OH)₂ → 2 NaOH + CaCO₃ */
T('5·chem10.lime','5·chem10','moles','moles','the loop technique',
  (q,c)=>q.v.q===1&&q.v.p<=20000?{}:null,
  ()=>'that is sodium carbonate in a mill’s green liquor, and lime turns it back into white liquor by Na₂CO₃ + Ca(OH)₂ → 2 NaOH + CaCO₃: find the sodium hydroxide got back, in moles',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V3_r05chem10(qm(x,Q(2)),[[x,'one NaOH is taken for each carbonate, as for the lime'],[qd(x,Q(2)),'the two is used to divide'],[qm(x,Q(4)),'the two sodiums are counted again on top of the two NaOH']]));
/* split-feed: moles of hydrogen sulfide to moles of oxygen, one third burned, so half a mole of oxygen for each */
T('5·chem10.burn','5·chem10','moles','moles','the split-feed technique',
  (q,c)=>q.v.q===1&&q.v.p%2===0&&q.v.p<=20000?{}:null,
  ()=>'that is hydrogen sulfide fed to a sulfur unit; one third of it is burned by 2 H₂S + 3 O₂ → 2 SO₂ + 2 H₂O and the rest meets the SO₂, so overall each mole of H₂S needs half a mole of oxygen: find the oxygen, in moles',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V3_r05chem10(qd(x,Q(2)),[[qm(x,Q(3,2)),'all of the H₂S is burned'],[x,'one oxygen is taken for each H₂S'],[qm(x,Q(2)),'the half is turned round'],[qd(x,Q(3)),'the share burned is given, not the oxygen']]));
/* flue: grams of methane to moles of oxygen, 16 grams a mole and CH₄ + 2 O₂ → CO₂ + 2 H₂O */
T('5·chem10.flue','5·chem10','grams','moles','the flue technique',
  (q,c)=>q.v.q===1&&q.v.p%8===0&&q.v.p<=40000?{}:null,
  ()=>'that is methane, CH₄, burned in a boiler, at 16 grams a mole; the balanced burning is CH₄ + 2 O₂ → CO₂ + 2 H₂O: find the oxygen it uses, in moles',
  (p,x)=>qd(x,Q(8)),
  (p,x)=>V3_r05chem10(qd(x,Q(8)),[[qd(x,Q(16)),'the mole ratio of two is forgotten'],[qd(x,Q(4)),'the oxygen atoms are counted, not the O₂'],[qm(x,Q(2)),'the grams are not turned into moles']]));
//@src
S('5·chem10.s_juice','5·chem10','kilograms','fresh juice for an evaporator',()=>{ const n=pk([100,200,400,500,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' feeds fresh juice to an evaporator at '+AT()+': '+n.toLocaleString('en-US')+' kilograms in an hour.'}; });
S('5·chem10.s_chips','5·chem10','kilograms','wood chips for a trial cook',()=>{ const n=pk([100,200,300,500,800,1000]), w=pk(WHO); return {v:Q(n),story:w+' weighs dry spruce chips for a trial cook at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
S('5·chem10.s_gas','5·chem10','moles','hydrogen sulfide from a refinery',()=>{ const n=pk([10,20,50,100,200,400]), w=pk(WHO); return {v:Q(n),story:w+' reads the hydrogen sulfide stripped from fuel at '+AT()+': '+n+' moles in a minute.'}; });
