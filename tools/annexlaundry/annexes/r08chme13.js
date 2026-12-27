/* 8·chme13 How Are Liquid Fuels Made From Gas, Coal, Tar Sand or Wood? (chemical engineering, rung 8). Techniques: gasifying,
   chain-growth, gas-to-liquid, methanol-upgrading, fast-cracking, hot-water, upgrading. Numbers only from the page: the chain fit
   needs 2 hydrogen a carbon monoxide, coal gas carries one hydrogen for two (one for one and one for four are cases), each mole
   shifted becomes a mole of hydrogen; a chain stops with share 1 − growth share at each link, average 1 ÷ stopping share (1/10
   gives 10); a link CH₂ 14 g a mole leaves water 18, methanol 32 (read here per mole); fast cracking 65 bio-oil, 15 char, 20 gas in 100; oil sand one
   tenth bitumen, nine tenths caught (both given in kilograms from tonnes); a coker leaves a sixth or so as coke; bitumen thinned 43 to 100 (20, 25, 50 and 100 are
   cases). */
//@nl
const W_r08chme13=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* chain-growth: a chain stops with a fixed share at each link, so the average chain is one over that share */
nl('8·chme13.avg',{cite:'the chain-growth technique',mk:()=>({}),
  say:(p,x,nm)=>'chains grow from syngas a link at a time, and at each link a chain stops with share '+nm+' and grows again otherwise; give the average chain length, in links',
  f:x=>qpos(x)&&qlt(x,Q(1))?qi(x):null,
  w:x=>W_r08chme13(qi(x),[['the growth share is used, not the stopping share',qi(qsub(Q(1),x))],['the first link is not counted',qsub(qi(x),Q(1))],['a link is counted twice',qa(qi(x),Q(1))],['the stopping share is taken as the length',qm(x,Q(10))]]),
  ln:(x,p,r)=>'average = 1 ÷ '+qs(x)+' = '+r});
/* upgrading: bitumen thinned with t parts of a light liquid to 100 parts is t ÷ (100 + t) thinner */
nl('8·chme13.thin',{cite:'the upgrading technique',mk:()=>({}),
  say:(p,x,nm)=>'bitumen is thinned with '+nm+' cubic metres of a light liquid for every 100 cubic metres of bitumen, so it can be piped; give the thinner’s share of the mix',
  f:x=>qpos(x)&&qlt(x,Q(100))?qd(x,qa(Q(100),x)):null,
  w:x=>W_r08chme13(qd(x,qa(Q(100),x)),[['the thinner is taken over the bitumen, not over the mix',qd(x,Q(100))],['the bitumen’s share is given',qd(Q(100),qa(Q(100),x))],['the thinner is taken off the bitumen, not added',qlt(x,Q(100))?qd(x,qsub(Q(100),x)):null]]),
  ln:(x,p,r)=>qs(x)+' ÷ (100 + '+qs(x)+') = '+r});
sd('8·chme13.counts','8·chme13','stopping shares and parts of thinner',()=>pick([Q(1,10),Q(1,5),Q(1,4),Q(1,3),Q(1,2),20,25,50,100,60]));
//@st
const V_r08chme13=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qf(v)>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const RL_r08chme13={'1,2':'one hydrogen for every two carbon monoxides','1,1':'one hydrogen for each carbon monoxide','1,4':'one hydrogen for every four carbon monoxides'};
/* gasifying: moles of carbon monoxide in a gas with r hydrogen each to the moles to shift for a fit of 2: c(2 − r) ÷ 3 */
T('8·chme13.shift','8·chme13','moles','moles','the gasifying technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>99999) return null; const r=pk([[1,2],[1,1],[1,4]].filter(([a,b])=>nice(qm(q.v,Q(2*b-a,3*b))))); return r?{a:r[0],b:r[1]}:null; },
  p=>'that is the carbon monoxide in a batch of gas from a coal gasifier, which carries '+RL_r08chme13[p.a+','+p.b]+'; the chain reactor needs two hydrogens for each carbon monoxide, and in the shift reactor each mole of carbon monoxide shifted becomes a mole of hydrogen: find the carbon monoxide to shift, in moles',
  (p,x)=>qm(x,Q(2*p.b-p.a,3*p.b)),
  (p,x)=>V_r08chme13(qm(x,Q(2*p.b-p.a,3*p.b)),[[qm(x,Q(2*p.b-p.a,p.b)),'the carbon monoxide shifted is not taken off the carbon monoxide'],[qm(x,Q(2*p.b-p.a,2*p.b)),'the hydrogen the shift makes is forgotten'],[qm(x,Q(2,3)),'the hydrogen already in the gas is forgotten']]));
/* gas-to-liquid: moles of carbon monoxide joined as links to grams of water, one water of 18 grams for each */
T('8·chme13.water','8·chme13','moles','grams','the gas-to-liquid technique',
  q=>q.v.p>0&&qf(q.v)<=5000&&nice(qm(q.v,Q(18)))?{}:null,
  ()=>'that is the carbon monoxide a gas-to-liquid plant’s reactor joins into chains; each mole takes two hydrogens and becomes one link, CH₂, and its oxygen leaves as one water at 18 grams a mole: find the water made, in grams',
  (p,x)=>qm(x,Q(18)),
  (p,x)=>V_r08chme13(qm(x,Q(18)),[[qm(x,Q(14)),'the link’s 14 grams is used for the water'],[qm(x,Q(28)),'carbon monoxide’s 28 grams is used'],[qm(x,Q(16)),'only the oxygen, 16 grams, is counted'],[qm(x,Q(36)),'a water is counted for each of the two hydrogens']]));
/* methanol-upgrading: moles of methanol to grams of olefin at best, one link of 14 grams each */
T('8·chme13.methanol','8·chme13','moles','grams','the methanol-upgrading technique',
  q=>q.v.p>0&&qf(q.v)<=5000&&nice(qm(q.v,Q(14)))?{}:null,
  ()=>'that is methanol blown through a bed of catalyst grains whose cages let out only small pieces; each methanol, 32 grams a mole, gives at best one link CH₂ of 14 grams to the ethylene and propylene, and its oxygen leaves as water: find the most olefin made, in grams',
  (p,x)=>qm(x,Q(14)),
  (p,x)=>V_r08chme13(qm(x,Q(14)),[[qm(x,Q(32)),'the methanol’s own 32 grams is taken as the olefin'],[qm(x,Q(18)),'the water’s 18 grams is used'],[qm(x,Q(28)),'a whole ethylene, 28 grams, is taken from each methanol']]));
/* fast-cracking: tonnes of dry wood to tonnes of one product, 65 bio-oil, 15 char, 20 gas in 100 */
T('8·chme13.crack','8·chme13','tonnes','kilograms','the fast-cracking technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>99) return null; const m=pk([['bio-oil',13,20],['char',3,20],['gas',1,5]].filter(([n,a,b])=>nice(qm(q.v,Q(1000*a,b))))); return m?{n:m[0],a:m[1],b:m[2]}:null; },
  p=>'that is dry wood dropped into a hot sand bed for fast cracking, which turns each 100 tonnes into about 65 of bio-oil, 15 of char and 20 of gas: find the '+p.n+' made, in kilograms',
  (p,x)=>qm(x,Q(1000*p.a,p.b)),
  (p,x)=>{ const S=[['bio-oil',13,20],['char',3,20],['gas',1,5]]; return V_r08chme13(qm(x,Q(1000*p.a,p.b)),S.filter(s=>s[0]!==p.n).map(s=>[qm(x,Q(1000*s[1],s[2])),'the share of the '+s[0]+' is used']).concat([[qm(x,Q(1000*(p.b-p.a),p.b)),'the rest of the wood is given, not the '+p.n],[qm(x,Q(p.a,p.b)),'the tonnes are not turned to kilograms']])); });
/* hot-water: tonnes of oil sand to tonnes of bitumen caught, one tenth bitumen, nine tenths caught */
T('8·chme13.sand','8·chme13','tonnes','kilograms','the hot-water technique',
  q=>q.v.p>0&&qf(q.v)<=99&&nice(qm(q.v,Q(90)))?{}:null,
  ()=>'that is oil sand dug, crushed and washed with hot water; it is one tenth bitumen, and the froth floated off catches nine tenths of that: find the bitumen caught, in kilograms',
  (p,x)=>qm(x,Q(90)),
  (p,x)=>V_r08chme13(qm(x,Q(90)),[[qm(x,Q(100)),'the share caught is left out'],[qm(x,Q(900)),'the bitumen’s tenth is left out'],[qm(x,Q(10)),'the share left behind is given'],[qm(x,Q(9,100)),'the tonnes are not turned to kilograms']]));
/* upgrading: tonnes of bitumen's heaviest part fed to a coker to tonnes of coke left, a sixth */
T('8·chme13.coke','8·chme13','tonnes','tonnes','the upgrading technique',
  q=>q.v.p>0&&qf(q.v)<=99999&&nice(qm(q.v,Q(1,6)))?{}:null,
  ()=>'that is the heaviest part of a bitumen, cracked by heat in a coker to take carbon out, and a sixth or so of it is left as solid coke: find the coke, in tonnes',
  (p,x)=>qm(x,Q(1,6)),
  (p,x)=>V_r08chme13(qm(x,Q(1,6)),[[qm(x,Q(5,6)),'the liquid is given, not the coke'],[qm(x,Q(6)),'the bitumen is multiplied by six, not divided'],[qa(x,Q(-1,6)),'a sixth of a tonne is taken off']]));
//@src
S('8·chme13.s_meoh','8·chme13','moles','methanol for a test bed',()=>{ const n=pk([10,20,50,100]), w=pk(WHO); return {v:Q(n),story:w+' weighs out methanol for a test of a cage catalyst at '+AT()+': '+n+' moles.'}; });
S('8·chme13.s_wood','8·chme13','tonnes','wood chips for a cracking plant',()=>{ const n=pk([20,40,100,200,400]), w=pk(WHO); return {v:Q(n),story:w+' weighs a day’s dried wood chips at '+AT()+': '+n+' tonnes.'}; });
S('8·chme13.s_co','8·chme13','moles','carbon monoxide in coal gas',()=>{ const n=pk([30,60,90,120,240]), w=pk(WHO); return {v:Q(n),story:w+' analyses a sample of gas from a coal gasifier at '+AT()+': it holds '+n+' moles of carbon monoxide.'}; });
