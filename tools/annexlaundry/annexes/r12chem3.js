/* 12·chem3 What Can a Phase Diagram Tell a Chemist? (chemistry, rung 12). Techniques: sharp-melt, freedoms, past-the-end, two-curve,
   steam-carry, mixing-metals, fit. Numbers only from the page: freedoms = parts − phases + 2, or + 1 with the pressure held fixed;
   carbon dioxide at 40 °C is about 0.28 g a mL at 8000 kPa and 0.63 at 10 000 kPa, the plain gas law giving 0.135; water and orange oil
   push 91 and 10 kPa, the oil 136 g a mole and water 18; a straight line between the pure metals' cube edges gives the make-up.
   Other pairs of pushes, and the two metals 10 pm apart in the edge link, are made-up cases said as cases. Water's vapour pushes in the
   source are textbook values, rounded.
   No link: sharp-melt and two-curve read a melting range or a chart, with nothing to compute; the fit technique divides by √2, which
   leaves no exact number. */
//@nl
const W3_r12chem3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* freedoms: freedoms = parts − phases + 2, or + 1 with the pressure held fixed */
nl('12·chem3.free',{cite:'the freedoms technique',mk:()=>({k:pick([1,2,3]),fix:pick([0,1])}),
  say:(p,x,nm)=>'a sample made of '+nm+' '+(x&&qe(x,Q(1))?'part':'parts')+' shows '+p.k+' '+(p.k===1?'phase':'phases')+(p.fix?', with the pressure held fixed':'')+'; give its freedoms, the conditions that can still be changed one at a time',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>12) return null; const r=n-p.k+(p.fix?1:2); return r>=1?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), r=n-p.k+(p.fix?1:2); return W3_r12chem3(Q(r),[[p.fix?'the pressure is counted as free though it is held':'the pressure is taken as held fixed',p.fix?n-p.k+2:n-p.k+1],['the phases are added, not taken off',n+p.k+(p.fix?1:2)],['the parts and phases are swapped',p.k-n+(p.fix?1:2)],['the 2 is left off',n-p.k]]); },
  ln:(x,p,r)=>'freedoms = parts − phases + '+(p.fix?1:2)+' = '+qs(x)+' − '+p.k+' + '+(p.fix?1:2)+' = '+r});
/* mixing-metals: the cube's edge runs on a straight line between the pure metals, so the edge gives the make-up */
nl('12·chem3.edge',{cite:'the mixing-metals technique',mk:()=>pick([{a:360,b:350},{a:362,b:352},{a:410,b:400}]),
  say:(p,x,nm)=>'two metals that mix as solids in every share have cubes '+p.a+' pm and '+p.b+' pm along the edge, and a mixed crystal’s edge is '+nm+' pm shorter than the first metal’s; give the share of its atoms that are the second metal, the one with the shorter edge',
  f:(x,p)=>qpos(x)&&qlt(x,Q(10))?qd(x,Q(10)):null,
  w:(x,p)=>W3_r12chem3(qd(x,Q(10)),[['the share of the first metal is given',qsub(Q(1),qd(x,Q(10)))],['the gap in picometres is given as the share, not shared over the 10 pm between the pure metals',x],['the gap is shared over the first metal’s whole edge',qd(x,Q(p.a))],['the mix is taken as half and half',Q(1,2)]]),
  ln:(x,p,r)=>'share = '+qs(x)+' ÷ ('+p.a+' − '+p.b+') = '+r});
/* steam-carry: the vapour holds oil and water in the ratio of their pushes as molecules; times the molar masses, as weights */
nl('12·chem3.weight',{cite:'the steam-carry technique',mk:()=>({}),
  say:(p,x,nm)=>'the vapour over orange peel boiled with steam holds '+nm+' molecules of oil, 136 g a mole, for each molecule of water, 18 g a mole; give the grams of oil that come over for each gram of water',
  f:x=>qpos(x)?qm(x,Q(68,9)):null,
  w:x=>W3_r12chem3(qm(x,Q(68,9)),[['molecules are taken as weights',x],['the molar masses are turned over',qm(x,Q(9,68))],['only the oil’s molar mass is used',qm(x,Q(136))],['the water’s molar mass is left out',qm(x,Q(136))]]),
  ln:(x,p,r)=>qs(x)+' × 136 ÷ 18 = '+r});
sd('12·chem3.counts','12·chem3','parts, gaps in cube edges in pm, and ratios of molecules',()=>pick([pick([1,2,3,4,5]),pick([1,2,3,4,6,7,8,9,Q(5,2),Q(15,2)]),pick([Q(1,2),Q(1,4),Q(3,4),Q(3,2)])]));
//@st
const SI_r12chem3=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const V3_r12chem3=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||o.some(z=>qe(z[0],v))||(si&&!si(v))) continue; o.push([v,why]); } return o.slice(0,3); };
const kPa_r12chem3=v=>SI_r12chem3(v,3,-3,9), g_r12chem3=v=>SI_r12chem3(v,0,-6,3);
/* steam-carry: water's push and an oil's push add, since liquids that do not mix each push in full */
T('12·chem3.push','12·chem3','kilopascals','kilopascals','the steam-carry technique',
  q=>{ if(qf(q.v)>500) return null; const o=pk([5,10,20,25].filter(o=>kPa_r12chem3(qa(q.v,Q(o))))); return o?{o}:null; },
  p=>'that is the vapour push of water at some temperature, and an oil that does not mix with water pushes '+p.o+' kilopascals there; each liquid pushes in full and the pushes add: find the push of the pair, in kilopascals',
  (p,x)=>qa(x,Q(p.o)),
  (p,x)=>V3_r12chem3(qa(x,Q(p.o)),[[qd(qa(x,Q(p.o)),Q(2)),'the two pushes are averaged'],[x,'the oil is taken to add nothing, its push being small'],[qa(x,qn(Q(p.o))),'the oil’s push is taken off, as if it watered the water down']],kPa_r12chem3),{par:1});
/* steam-carry: moles of water that come over to moles of oil, in the ratio of the pushes */
T('12·chem3.carry','12·chem3','moles','moles','the steam-carry technique',
  q=>{ const c=pk([[90,10],[80,20],[75,25],[96,4]].filter(([w,o])=>nice(qm(q.v,Q(o,w))))); return c?{w:c[0],o:c[1]}:null; },
  p=>'that is the water that comes over when an oil is boiled out with steam, in a case where water pushes '+p.w+' kPa and the oil '+p.o+' kPa; the vapour holds the two in the ratio of their pushes, counted in molecules: find the moles of oil that come over',
  (p,x)=>qm(x,Q(p.o,p.w)),
  (p,x)=>V3_r12chem3(qm(x,Q(p.o,p.w)),[[qm(x,Q(p.w,p.o)),'the ratio is turned round'],[qm(x,Q(p.o,p.o+p.w)),'the oil’s share of the whole push is used, not its ratio to water’s'],[qm(x,Q(p.o*136,p.w*18)),'the molar masses are brought in, which give weights, not molecules']]));
/* past-the-end: millilitres of carbon dioxide just past its end point to grams, by the density at the pressure */
T('12·chem3.dense','12·chem3','millilitres','grams','the past-the-end technique',
  q=>{ if(qf(q.v)>2000) return null; const c=pk([[8000,Q(7,25),'0.28'],[10000,Q(63,100),'0.63']].filter(c=>g_r12chem3(qm(q.v,c[1])))); return c?{P:c[0],d:c[1],t:c[2]}:null; },
  p=>'that is the volume of carbon dioxide held at 40 °C, just past its end point, at '+p.P.toLocaleString('en-US')+' kPa, where it is about '+p.t+' g a mL: find the grams it holds',
  (p,x)=>qm(x,p.d),
  (p,x)=>V3_r12chem3(qm(x,p.d),[[qm(x,p.P===8000?Q(63,100):Q(7,25)),'the density at the other pressure is used, as if near the end point a small change of pressure changed little'],[qm(x,Q(27,200)),'the plain gas law’s 0.135 g a mL is used, out by a factor of two near the end point'],[x,'the fluid is taken as heavy as water, a gram a millilitre'],[qd(x,p.d),'the volume is divided by the density']],g_r12chem3));
//@src
S('12·chem3.s_tube','12·chem3','millilitres','carbon dioxide in a strong tube',()=>{ const n=pk([25,50,100,200,400]), w=pk(WHO); return {v:Q(n),story:w+' fills a strong steel cell with carbon dioxide at '+AT()+': it holds '+n+' millilitres.'}; });
S('12·chem3.s_push','12·chem3','kilopascals','water’s vapour push from a table',()=>{ const c=pk([[70,31],[80,47],[90,70],[95,85],[97,91]]), w=pk(WHO); return {v:Q(c[1]),story:w+' reads from a steam table at '+AT()+' that water at '+c[0]+' °C pushes about '+c[1]+' kilopascals.'}; });
