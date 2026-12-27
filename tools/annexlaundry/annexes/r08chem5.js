/* 8·chem5 What Do the Numbers on a Fat, a Wine or a Resin Measure? (lab methods). Techniques: convert-and-chain, per-gram, iodine,
   recipe, lignin-reading, ring. Numbers only from the page: 1.30 mmol of acid, one for each nitrogen at 14.0 mg a millimole, 1.82% N,
   factors 5.7 and 6.25; four thiosulfate for each O₂; KOH 56.1 mg a millimole, 190 mg/g, three joints a molecule, 3.39 to 1.13 mmol/g,
   1000 ÷ 1.13; oleic acid 282; two thiosulfate for each iodine of 253.8 mg a millimole; lignin 0.15 of the reading; resin 190 g a ring,
   hardener 146 g a mole with six hydrogens. Other resins and hardeners are said as cases.
   No link: the recipe technique says a number belongs to its recipe and only compares samples; it gives nothing to compute. */
//@nl
const W3_r08chem5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r08chem5=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* convert-and-chain: percent nitrogen to percent protein by a measured factor */
nl('8·chem5.protein',{cite:'the convert-and-chain technique',mk:()=>pick([{k:Q(25,4),d:'6.25',t:'6.25, for protein at 16 percent nitrogen',o:Q(57,10)},{k:Q(57,10),d:'5.7',t:'5.7, for wheat protein at about 17.5 percent nitrogen',o:Q(25,4)}]),
  say:(p,x,nm)=>'a food is found to be '+nm+' percent nitrogen, and the label’s factor is '+p.t+'; give its protein, in percent',
  f:(x,p)=>qpos(x)&&qlt(x,Q(17))?OK_r08chem5(qm(x,p.k)):null,
  w:(x,p)=>W3_r08chem5(qm(x,p.k),[['the nitrogen found is taken as the protein',x],['the other factor is used',qm(x,p.o)],['the nitrogen is divided by the factor',qd(x,p.k)]]),
  ln:(x,p,r)=>qs(x)+' × '+p.d+' = '+r+'%'});
/* per-gram: three joints in each fat molecule */
nl('8·chem5.molecules',{cite:'the per-gram technique',mk:()=>({}),
  say:(p,x,nm)=>'a fat’s soap number comes to '+nm+' millimoles of joints cut in each gram, three joints in each fat molecule; give the millimoles of fat molecules in each gram',
  f:x=>qpos(x)&&qlt(x,Q(30))?OK_r08chem5(qd(x,Q(3))):null,
  w:x=>W3_r08chem5(qd(x,Q(3)),[['the joints are taken as the molecules',x],['the joints are multiplied by three',qm(x,Q(3))],['two joints are counted in each molecule',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 3 = '+r+' mmol/g'});
/* per-gram: the average molar mass is a thousand over the millimoles of molecules a gram */
nl('8·chem5.molar',{cite:'the per-gram technique',mk:()=>({}),
  say:(p,x,nm)=>'an oil holds '+nm+' millimoles of fat molecules in each gram; give the average molar mass of its molecules, in grams a mole',
  f:x=>qpos(x)?OK_r08chem5(qd(Q(1000),x)):null,
  w:x=>W3_r08chem5(qd(Q(1000),x),[['the millimoles are taken as moles, so one is divided by them',qd(Q(1),x)],['the millimoles are multiplied by a thousand',qm(Q(1000),x)],['a mole is taken as a hundred millimoles',qd(Q(100),x)]]),
  ln:(x,p,r)=>'1000 ÷ '+qs(x)+' = '+r+' g/mol'});
/* lignin-reading: lignin in percent is 0.15 of the corrected reading */
nl('8·chem5.lignin',{cite:'the lignin-reading technique',mk:()=>({}),
  say:(p,x,nm)=>'a pulp’s lignin reading, brought by the table to half the permanganate used, is '+nm+', and lignin is 0.15 of the reading, in percent; give the lignin, in percent',
  f:x=>qpos(x)&&qlt(x,Q(121))?OK_r08chem5(qm(x,Q(3,20))):null,
  w:x=>W3_r08chem5(qm(x,Q(3,20)),[['the reading is taken as the percent',x],['the reading is divided by 0.15',qd(x,Q(3,20))],['the reading is multiplied by 1.5',qm(x,Q(3,2))]]),
  ln:(x,p,r)=>'0.15 × '+qs(x)+' = '+r+'%'});
/* ring: a hardener's grams per hydrogen, its molar mass over its ring-opening hydrogens */
nl('8·chem5.perh',{cite:'the ring technique',mk:()=>({k:pick([4,6])}),
  say:(p,x,nm)=>'a hardener is '+nm+' grams a mole with '+p.k+' ring-opening hydrogens on the nitrogens of each molecule; give its grams per hydrogen',
  f:(x,p)=>qpos(x)?OK_r08chem5(qd(x,Q(p.k))):null,
  w:(x,p)=>W3_r08chem5(qd(x,Q(p.k)),[['the molar mass is taken as the grams per hydrogen',x],['the molar mass is multiplied by the hydrogens',qm(x,Q(p.k))],['the nitrogens are counted instead, two in each molecule',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r+' g'});
sd('8·chem5.values','8·chem5','shares, readings and molar masses',()=>pick([pick([Q(9,5),2,Q(5,2),3]),pick([20,30,40,60]),pick([Q(339,100),6,9,Q(5,4),1]),pick([146,120,96,104])]));
//@st
['millimoles','milligrams','grams'].forEach(u=>{ if(!SING[u]) SING[u]=u.replace(/s$/,''); });
const V3_r08chem5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* convert-and-chain: acid that took caught ammonia, one for each nitrogen, nitrogen 14 milligrams a millimole */
T('8·chem5.nitrogen','8·chem5','millimoles','milligrams','the convert-and-chain technique',
  q=>{ const v=qm(q.v,Q(14)); return nice(v)&&qf(v)<=50000?{}:null; },
  ()=>'that is the hydrochloric acid that took the ammonia caught from a food boiled in acid, one acid for each ammonia and one ammonia for each nitrogen atom, nitrogen being 14 milligrams a millimole: find the nitrogen, in milligrams',
  (p,x)=>qm(x,Q(14)),
  (p,x)=>V3_r08chem5(qm(x,Q(14)),[[qm(x,Q(28)),'two nitrogen atoms are counted for each acid'],[qd(x,Q(14)),'the millimoles are divided by 14'],[qm(x,Q(7)),'two acid are counted for each nitrogen']]));
/* convert-and-chain: four thiosulfate for each dissolved oxygen molecule */
T('8·chem5.oxygen','8·chem5','millimoles','millimoles','the convert-and-chain technique',
  (q,c)=>{ const v=qd(q.v,Q(4)); return nice(v)?{}:null; },
  ()=>'that is the thiosulfate that read the iodine freed by manganese from a water sample, four thiosulfate for each oxygen molecule dissolved in it: find the dissolved oxygen, in millimoles',
  (p,x)=>qd(x,Q(4)),
  (p,x)=>V3_r08chem5(qd(x,Q(4)),[[qm(x,Q(4)),'the thiosulfate is multiplied by four'],[qd(x,Q(2)),'only the two for each iodine is used'],[x,'the thiosulfate is taken one for one']]));
/* per-gram: base used, stated as the mass of KOH, or loose acid stated as oleic acid, that matches it one for one */
T('8·chem5.match','8·chem5','millimoles','milligrams','the per-gram technique',
  q=>{ const c=pk([['potassium hydroxide','base a fat used when boiled with it',Q(561,10),Q(282),'56.1'],['oleic acid','loose acid in a fat, counted cold by base',Q(282),Q(561,10),'282']].filter(c=>{ const v=qm(q.v,c[2]); return nice(v)&&qf(v)<=50000; })); return c?{yd:c[0],wh0:c[1],M:c[2],o:c[3],t:c[4]}:null; },
  p=>'that is the '+p.wh0+', and it is stated as the '+p.yd+' that matches it one for one, '+p.t+' milligrams a millimole: find that mass, in milligrams',
  (p,x)=>qm(x,p.M),
  (p,x)=>V3_r08chem5(qm(x,p.M),[[qm(x,p.o),'the other yardstick’s molar mass is used'],[qm(x,qm(p.M,Q(3))),'each fat molecule’s three joints are counted again'],[qd(x,p.M),'the millimoles are divided by the molar mass']]));
/* iodine: two thiosulfate for each iodine molecule, 253.8 milligrams a millimole */
T('8·chem5.iodine','8·chem5','millimoles','milligrams','the iodine technique',
  q=>{ const v=qm(q.v,Q(1269,10)); return nice(v)&&qf(v)<=50000?{}:null; },
  ()=>'that is the thiosulfate a blank took beyond a fat sample, two thiosulfate for each iodine molecule the fat took up, iodine being 253.8 milligrams a millimole: find the iodine taken up, in milligrams',
  (p,x)=>qm(x,Q(1269,10)),
  (p,x)=>V3_r08chem5(qm(x,Q(1269,10)),[[qm(x,Q(1269,5)),'the two for each iodine is forgotten'],[qm(x,Q(2538,5)),'the thiosulfate is doubled, not halved'],[qd(x,Q(2)),'the millimoles of iodine are given, not its mass']]));
/* ring: resin to hardener in equal moles of rings and hydrogens */
T('8·chem5.ring','8·chem5','grams','grams','the ring technique',
  (q,c)=>{ const cs=[[190,Q(73,3),'146 grams a mole with six ring-opening hydrogens in each molecule'],[200,Q(24),'24 grams per hydrogen'],[180,Q(30),'30 grams per hydrogen'],[250,Q(25),'25 grams per hydrogen'],[200,Q(20),'20 grams per hydrogen']].filter(a=>{ const v=qd(qm(q.v,a[1]),Q(a[0])); return nice(v)&&qf(v)>=1&&qf(q.v)<=5000; }); const c0=pk(cs); return c0?{E:c0[0],h:c0[1],t:c0[2]}:null; },
  p=>'that is a mass of epoxy resin of '+p.E+' grams per ring, to be set with a hardener of '+p.t+', each hydrogen opening one ring: find the hardener to stir in, in grams',
  (p,x)=>qd(qm(x,p.h),Q(p.E)),
  (p,x)=>V3_r08chem5(qd(qm(x,p.h),Q(p.E)),[[qd(qm(x,Q(p.E)),p.h),'the grams per ring and per hydrogen are swapped'],[qd(x,Q(p.E)),'the rings are found and taken as the hardener'],[qd(qm(x,p.h),Q(100)),'the resin’s grams per ring are taken as 100']]));
//@src
S('8·chem5.s_acid','8·chem5','millimoles','a titration in a food laboratory',()=>{ const n=pk([1,2,3,4,5,6,10]), w=pk(WHO); return {v:Q(n),story:w+' finishes a titration at '+AT()+': it took '+n+' '+(n===1?'millimole':'millimoles')+' of the titrant.'}; });
S('8·chem5.s_resin','8·chem5','grams','resin for a table top',()=>{ const n=pk([100,190,200,380,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' weighs out epoxy resin at '+AT()+': '+n.toLocaleString('en-US')+' grams.'}; });
