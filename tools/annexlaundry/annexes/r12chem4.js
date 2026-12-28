/* 12·chem4 How Is a Metal Cleaned up After It Leaves the Rock? (chemistry, rung 12). Techniques: bloom, carbon-ledger, blow, boil-off,
   partition, leach-and-win, lost-wax. Numbers only from the page: iron 56, silica 60, oxide Fe₂O₃ 160, two irons for each silica;
   three carbons for each two irons, carbon 12 (36 kg per 112 kg of iron); C + ½O₂ → CO, oxygen 32; silicon 28 to silica 60, lime three
   to one; ZnO 81.4 and zinc 65.4 g a mole, one carbon for each zinc; silver shared 300 times more strongly into zinc than lead, the
   share left the lead over the lead plus 300 times the zinc; rock at 0.5% copper, four fifths recovered; two electrons for each copper,
   iron 55.8 mole for mole; bronze 8.8 g a mL. Other grades, shrinks (2% and 4%) and waxes (0.8 and 0.88 g a mL) are made-up cases.
   All techniques linked. */
//@nl
const W3_r12chem4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* partition: one addition of zinc, z parts for each 100 of lead, leaves 100 ÷ (100 + 300z) of the silver */
nl('12·chem4.share',{cite:'the partition technique',mk:()=>({}),
  say:(p,x,nm)=>'zinc is stirred into molten lead, '+nm+' '+(x&&qe(x,Q(1))?'part':'parts')+' of zinc for each 100 of lead, and silver goes into the zinc 300 times more strongly by share; give the share of the silver left in the lead',
  f:x=>qpos(x)&&!qlt(Q(3),x)?qd(Q(100),qa(Q(100),qm(Q(300),x))):null,
  w:x=>{ const r=qd(Q(100),qa(Q(100),qm(Q(300),x))); return W3_r12chem4(r,[['the share taken into the zinc is given',qsub(Q(1),r)],['the lead is left out of the bottom',qd(Q(100),qm(Q(300),x))],['the 300 is forgotten, so zinc takes silver no more strongly than lead',qd(Q(100),qa(Q(100),x))],['two additions are counted',qm(r,r)]]); },
  ln:(x,p,r)=>'100 ÷ (100 + 300 × '+qs(x)+') = '+r});
/* partition: each addition leaves the same share, so n additions leave that share n times over */
nl('12·chem4.repeat',{cite:'the partition technique',mk:()=>({n:pick([2,2,3])}),
  say:(p,x,nm)=>'each small addition of zinc leaves '+nm+' of the silver in the lead; give the share left after '+p.n+' such additions',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qpow(x,p.n):null,
  w:(x,p)=>W3_r12chem4(qpow(x,p.n),[['the share left is taken once only',x],['the shares are added',qm(x,Q(p.n))],['the share taken, not left, is multiplied',qpow(qsub(Q(1),x),p.n)],['the share is divided by the additions',qd(x,Q(p.n))]]),
  ln:(x,p,r)=>'('+qs(x)+')'+(p.n===2?'²':'³')+' = '+r});
sd('12·chem4.parts','12·chem4','parts of zinc for each 100 of lead, and shares left',()=>pick([pick([1,2,Q(1,2),Q(1,3),Q(2,3),Q(1,6)]),pick([Q(1,2),Q(1,3),Q(1,4),Q(2,3)])]));
//@st
const SI_r12chem4=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const V3_r12chem4=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||o.some(z=>qe(z[0],v))||(si&&!si(v))) continue; o.push([v,why]); } return o.slice(0,3); };
const g_r12chem4=v=>SI_r12chem4(v,0,-6,3), mm_r12chem4=v=>SI_r12chem4(v,-3,-9,3);
/* bloom: kilograms of silica in the ore to kilograms of iron carried off in slag, two irons (56) for each silica (60) */
T('12·chem4.slag','12·chem4','tonnes','tonnes','the bloom technique',
  q=>nice(qm(q.v,Q(28,15)))?{}:null,
  ()=>'that is the silica in an ore fed to a furnace too cool to melt iron; the slag that carries it off takes two irons of 56 g a mole for each silica of 60 g a mole: find the tonnes of iron lost to the slag',
  (p,x)=>qm(x,Q(28,15)),
  (p,x)=>V3_r12chem4(qm(x,Q(28,15)),[[qm(x,Q(14,15)),'one iron is taken for each silica'],[qm(x,Q(2)),'two tonnes of iron are taken for each tonne of silica, the ratio of molecules read as weights'],[qm(x,Q(15,28)),'the molar masses are turned over'],[qm(x,Q(7,10)),'the iron share of the oxide is used instead']]));
/* carbon-ledger: tonnes of iron to the least tonnes of carbon, 36 for each 112 */
T('12·chem4.ledger','12·chem4','tonnes','tonnes','the carbon-ledger technique',
  q=>nice(qm(q.v,Q(9,28)))?{real:0}:nice(qm(q.v,Q(1,2)))?{real:1}:null,
  p=>p.real?'that is iron made in a real blast furnace, which feeds about 500 kg of carbon fuel for each tonne, more than the floor the balanced change sets, for heat and for gas that leaves unspent: find the carbon fed in, in tonnes'
    :'that is iron to be won from its oxide, three carbons of 12 g a mole, each leaving as carbon dioxide, for each two irons of 56 g a mole: find the least carbon it could need, in tonnes',
  (p,x)=>qm(x,p.real?Q(1,2):Q(9,28)),
  (p,x)=>p.real?V3_r12chem4(qm(x,Q(1,2)),[[qm(x,Q(9,28)),'the floor set by the balanced change is taken as what a furnace feeds'],[qm(x,Q(2)),'the rate is turned over'],[qm(x,Q(500)),'the kilograms are written as tonnes'],[qm(x,Q(1,20)),'500 kg is taken as a twentieth of a tonne']])
    :V3_r12chem4(qm(x,Q(9,28)),[[qm(x,Q(3,14)),'one carbon is counted for each iron'],[qm(x,Q(9,14)),'three carbons are counted for each iron, not each two'],[qm(x,Q(33,28)),'the carbon dioxide’s weight is given, not the carbon’s'],[qm(x,Q(28,9)),'the ratio is turned over']]));
/* blow: tonnes of carbon burned to carbon monoxide to tonnes of oxygen, C + ½O₂ → CO */
T('12·chem4.oxy','12·chem4','tonnes','tonnes','the blow technique',
  q=>nice(qm(q.v,Q(4,3)))?{}:null,
  ()=>'that is the carbon burned out of molten iron by blown oxygen, each carbon of 12 g a mole taking half an oxygen molecule of 32 g a mole to leave as carbon monoxide: find the oxygen it takes, in tonnes',
  (p,x)=>qm(x,Q(4,3)),
  (p,x)=>V3_r12chem4(qm(x,Q(4,3)),[[qm(x,Q(8,3)),'a whole oxygen molecule is taken for each carbon, as if it burned to carbon dioxide'],[qm(x,Q(3,4)),'the molar masses are turned over'],[qm(x,Q(1,2)),'half the carbon’s weight is taken, the molar masses left out']]));
/* blow: tonnes of silicon to tonnes of silica, 28 to 60 */
T('12·chem4.silica','12·chem4','tonnes','tonnes','the blow technique',
  q=>nice(qm(q.v,Q(15,7)))?{}:null,
  ()=>'that is the silicon burned out of molten iron, Si + O₂ → SiO₂, silicon 28 g a mole and silica 60: find the silica it makes, in tonnes',
  (p,x)=>qm(x,Q(15,7)),
  (p,x)=>V3_r12chem4(qm(x,Q(15,7)),[[qm(x,Q(8,7)),'only the oxygen taken is counted'],[x,'the silica is taken to weigh what the silicon did'],[qm(x,Q(7,15)),'the molar masses are turned over']]));
/* blow: lime to hold the silica as slag, three to one by weight */
T('12·chem4.lime','12·chem4','tonnes','tonnes','the blow technique',
  q=>nice(qm(q.v,Q(3)))?{}:null,
  ()=>'that is the silica the blow makes in a steel vessel, and lime is added three to one by weight to hold it as slag: find the lime, in tonnes',
  (p,x)=>qm(x,Q(3)),
  (p,x)=>V3_r12chem4(qm(x,Q(3)),[[qd(x,Q(3)),'the three to one is read the wrong way round'],[x,'one tonne of lime is taken for each tonne of silica'],[qm(x,Q(4)),'the silica is counted in with the lime']]));
/* boil-off: moles of zinc boiled off and caught again as zinc oxide, 81.4 g a mole */
T('12·chem4.zinc','12·chem4','moles','grams','the boil-off technique',
  q=>g_r12chem4(qm(q.v,Q(407,5)))?{}:null,
  ()=>'that is the zinc freed from filter dust in a kiln, boiled off and burned back above the bed to zinc oxide, ZnO, 81.4 g a mole: find the grams of oxide caught',
  (p,x)=>qm(x,Q(407,5)),
  (p,x)=>V3_r12chem4(qm(x,Q(407,5)),[[qm(x,Q(327,5)),'zinc’s own 65.4 g a mole is used, as if it were caught as metal'],[qm(x,Q(16)),'only the oxygen is weighed'],[qm(x,Q(12)),'the carbon that freed it is weighed instead']],g_r12chem4));
/* partition: grams of silver in the lead to grams left after one addition of zinc */
T('12·chem4.part','12·chem4','grams','grams','the partition technique',
  q=>{ const z=pk([[Q(1),'1'],[Q(1,2),'half a'],[Q(1,3),'a third of a'],[Q(2,3),'two thirds of a']].filter(z=>g_r12chem4(qm(q.v,qd(Q(1),qa(Q(1),qm(Q(3),z[0]))))))); return z?{z:z[0],t:z[1]}:null; },
  p=>'that is the silver in a batch of molten lead, and zinc is stirred in at '+p.t+' part for each 100 parts of lead; silver goes into the zinc 300 times more strongly by share, so the lead keeps the lead over the lead plus 300 times the zinc: find the grams left in the lead',
  (p,x)=>qm(x,qd(Q(1),qa(Q(1),qm(Q(3),p.z)))),
  (p,x)=>{ const s=qd(Q(1),qa(Q(1),qm(Q(3),p.z))); return V3_r12chem4(qm(x,s),[[qm(x,qa(Q(1),qn(s))),'the silver taken into the zinc is given'],[qm(x,qd(Q(1),qm(Q(3),p.z))),'the lead is left out of the bottom'],[qm(x,qm(s,s)),'the addition is counted twice'],[qm(x,qd(Q(100),qa(Q(100),p.z))),'the 300 is forgotten']],g_r12chem4); });
/* leach-and-win: tonnes of rock to tonnes of copper, grade times share recovered */
T('12·chem4.heap','12·chem4','tonnes','tonnes','the leach-and-win technique',
  q=>{ const c=pk([[Q(1,200),'0.5%'],[Q(1,100),'1%'],[Q(3,200),'1.5%'],[Q(1,50),'2%'],[Q(1,40),'2.5%']].filter(c=>nice(qm(q.v,qm(c[0],Q(4,5)))))); return c?{g:c[0],t:c[1]}:null; },
  p=>'that is rock piled in a heap and watered with weak acid, the rock '+p.t+' copper, and four fifths of the copper is recovered: find the copper won, in tonnes',
  (p,x)=>qm(x,qm(p.g,Q(4,5))),
  (p,x)=>V3_r12chem4(qm(x,qm(p.g,Q(4,5))),[[qm(x,p.g),'the share recovered is left out'],[qm(x,qm(p.g,Q(1,5))),'the fifth lost is taken as won'],[qm(x,qm(qm(p.g,Q(100)),Q(4,5))),'the per cent is read as a share']]));
/* leach-and-win: moles of copper to moles of electrons, two for each copper */
T('12·chem4.current','12·chem4','moles','moles of electrons','the leach-and-win technique',
  q=>nice(qm(q.v,Q(2)))?{}:null,
  ()=>'that is copper to be won from its solution by current, each copper ion short of two electrons: find the moles of electrons the current must bring',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V3_r12chem4(qm(x,Q(2)),[[x,'one electron is counted for each atom'],[qd(x,Q(2)),'the two is divided, not multiplied'],[qm(x,Q(3)),'three electrons are counted for each atom']]));
/* leach-and-win: moles of copper to grams of iron that lay it out, mole for mole, iron 55.8 g a mole */
T('12·chem4.iron','12·chem4','moles','grams','the leach-and-win technique',
  q=>g_r12chem4(qm(q.v,Q(279,5)))?{}:null,
  ()=>'that is copper to be won from its solution by hanging scrap iron in it, iron going into solution mole for mole as copper comes out, iron 55.8 g a mole: find the grams of iron it takes, at least',
  (p,x)=>qm(x,Q(279,5)),
  (p,x)=>V3_r12chem4(qm(x,Q(279,5)),[[qm(x,Q(127,2)),'copper’s 63.5 g a mole is used, gram for gram'],[qm(x,Q(558,5)),'two irons are counted for each copper'],[qm(x,Q(279,10)),'half an iron is counted for each copper']],g_r12chem4));
/* lost-wax: millimetres of casting wanted to millimetres of model, dividing by one less the shrink share */
T('12·chem4.model','12·chem4','millimetres','millimetres','the lost-wax technique',
  q=>{ const c=pk([[Q(1,50),'2%'],[Q(1,25),'4%']].filter(c=>mm_r12chem4(qd(q.v,qa(Q(1),qn(c[0])))))); return c?{s:c[0],t:c[1]}:null; },
  p=>'that is the size wanted for a metal casting, and in a case where the metal shrinks by '+p.t+' in length as it cools, the model is the size wanted divided by one less the shrink: find the model’s size, in millimetres',
  (p,x)=>qd(x,qa(Q(1),qn(p.s))),
  (p,x)=>V3_r12chem4(qd(x,qa(Q(1),qn(p.s))),[[qm(x,qa(Q(1),p.s)),'the size is multiplied by one plus the shrink'],[qm(x,qa(Q(1),qn(p.s))),'the shrink is taken off the size'],[x,'the model is made the size wanted']],mm_r12chem4));
/* lost-wax: grams of wax with its channels to grams of bronze to melt, bronze's density over the wax's */
T('12·chem4.melt','12·chem4','grams','grams','the lost-wax technique',
  q=>{ const c=pk([[Q(4,5),'0.8',Q(11)],[Q(22,25),'0.88',Q(10)]].filter(c=>g_r12chem4(qm(q.v,c[2])))); return c?{t:c[1],k:c[2],w:c[0]}:null; },
  p=>'that is the weight of a wax model with its channels, in a case where the wax is '+p.t+' g a mL and bronze 8.8 g a mL: find the grams of bronze to melt',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r12chem4(qm(x,p.k),[[qd(x,p.k),'the densities are turned over'],[qm(x,Q(44,5)),'bronze’s density alone is used'],[x,'the same weight of bronze is melted as of wax']],g_r12chem4));
//@src
S('12·chem4.s_iron','12·chem4','tonnes','iron from the furnace',()=>{ const n=pk([28,56,70,84,100,112]), w=pk(WHO); return {v:Q(n),story:w+' tracks a ladle of iron from the furnace at '+AT()+': '+n+' tonnes.'}; });
S('12·chem4.s_heap','12·chem4','tonnes','a heap of rock',()=>{ const n=pk([1000,2000,5000,10000,20000]), w=pk(WHO); return {v:Q(n),story:w+' piles crushed copper rock on a lined pad at '+AT()+': '+n.toLocaleString('en-US')+' tonnes.'}; });
S('12·chem4.s_figure','12·chem4','millimetres','a figure to cast',()=>{ const n=pk([48,96,144,192,196,240]), w=pk(WHO); return {v:Q(n),story:w+' plans a bronze figure at '+AT()+': it is to stand '+n+' mm tall.'}; });
S('12·chem4.s_silica','12·chem4','tonnes','silica in an ore',()=>{ const n=pk([3,6,15,30,45]), w=pk(WHO); return {v:Q(n),story:w+' tests a pile of iron ore at '+AT()+': it carries '+n+' tonnes of silica.'}; });
S('12·chem4.s_cu','12·chem4','moles','copper in a strong solution',()=>{ const n=pk([2,5,10,12,15]), w=pk(WHO); return {v:Q(n),story:w+' tests a tank of strong copper solution at '+AT()+': it holds '+n+' moles of copper.'}; });
