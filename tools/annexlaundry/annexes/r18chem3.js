/* 18·chem3 How Do You Turn a Colour or Signal Into an Amount? (analysis and lab methods). Techniques: standard-ladder, coupled-dye,
   fading-dye, own-light, spike, split-share, radical-counter, carbon-count. Numbers from the page: copper reads 0.060 absorbance units
   for each milligram a litre (the 0.050 and 0.12 ladders are stated cases); a strong sample diluted to twice, five or ten times its volume;
   each bleached dye takes two electrons and each oxygen freed gives four; a purple radical turned pale, two taken by each catcher on the
   page (three and four are stated cases); a spiked line of slope 1.2; chains of six and seven carbons; particles one plus the split share
   times the molecules (the shares split are stated cases).
   No link: the coupled-dye technique tells sugars apart by speed (a verdict), and its one-standard line is the standard-ladder link;
   the own-light technique is the same reading as the standard ladder, done with a lamp of the element (the line station cites it). */
//@nl
const W_r18chem3=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* fading-dye: micromoles a litre of dye bleached to micromoles a litre of oxygen freed, 2 electrons a dye over 4 an oxygen */
nl('18·chem3.oxygen',{cite:'the fading-dye technique',mk:()=>({}),
  say:(p,x,nm)=>'lit leaf parts bleach '+nm+' micromoles a litre of a blue dye; each dye molecule takes two electrons, and each oxygen molecule made from water frees four: give the micromoles a litre of oxygen freed',
  f:x=>qpos(x)?qd(x,Q(2)):null,
  w:x=>W_r18chem3(qd(x,Q(2)),[['the two and the four are turned round',qm(x,Q(2))],['one oxygen is counted for each dye',x],['the two electrons each dye takes are left out',qd(x,Q(4))]]),
  ln:(x,p,r)=>qs(x)+' × 2 electrons ÷ 4 = '+r});
/* radical-counter: radicals made pale over the number each catcher takes */
nl('18·chem3.catch',{cite:'the radical-counter technique',mk:()=>({k:pick([2,2,3,4])}),
  say:(p,x,nm)=>'a lasting purple radical loses '+nm+' micromoles a litre to a sample after a fixed time, and each molecule of the catcher in it turns '+p.k+' radicals pale; give the micromoles a litre of catcher',
  f:(x,p)=>qpos(x)?qd(x,Q(p.k)):null,
  w:(x,p)=>W_r18chem3(qd(x,Q(p.k)),[['the number each catcher takes is multiplied in',qm(x,Q(p.k))],['one radical is counted for each catcher',x],['the number each catcher takes is subtracted',qsub(x,Q(p.k))],['the fall is halved whatever the catcher',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
/* carbon-count: peak area over the carbons in the molecule, in proportion to its moles */
nl('18·chem3.carbon',{cite:'the carbon-count technique',mk:()=>({c:pick([5,6,7,8])}),
  say:(p,x,nm)=>'a flame detector gives a peak of area '+nm+' for a chain of '+p.c+' carbons, none joined to oxygen; give the area over the carbons, the number in proportion to its moles',
  f:(x,p)=>qpos(x)?qd(x,Q(p.c)):null,
  w:(x,p)=>W_r18chem3(qd(x,Q(p.c)),[['the area is taken as the moles',x],['the area is multiplied by the carbons',qm(x,Q(p.c))],['one carbon is left out of the count, as for a carbon joined to oxygen',qd(x,Q(p.c-1))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.c+' carbons = '+r});
/* split-share: the particles are one plus the split share times the molecules */
nl('18·chem3.split',{cite:'the split-share technique',mk:()=>pick([{s:Q(1,10),t:'a tenth'},{s:Q(1,5),t:'a fifth'},{s:Q(1,4),t:'a quarter'},{s:Q(1,2),t:'half'}]),
  say:(p,x,nm)=>'a solution is made with '+nm+' micromoles of a molecule, and '+p.t+' of them split, each into two radicals; give the micromoles of particles in the solution, the count the freezing point answers to',
  f:(x,p)=>qpos(x)?qm(x,qa(Q(1),p.s)):null,
  w:(x,p)=>W_r18chem3(qm(x,qa(Q(1),p.s)),[['only the split molecules are counted',qm(x,p.s)],['each split molecule is counted as three particles',qm(x,qa(Q(1),qm(p.s,Q(2))))],['every molecule is taken to split',qm(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' × (1 + '+qs(p.s)+') = '+r});
/* spike: the reading with nothing added over the slope, where the line meets the axis taken positive */
nl('18·chem3.spike',{cite:'the spike technique',mk:()=>pick([{k:Q(6,5),t:'1.2'},{k:Q(3,2),t:'1.5'},{k:Q(2),t:'2'},{k:Q(4),t:'4'}]),
  say:(p,x,nm)=>'portions of one sample spiked with known amounts read '+nm+' with nothing added, and the line rises '+p.t+' for each milligram a litre added; give the unknown in milligrams a litre, where the line meets the axis taken positive',
  f:(x,p)=>qpos(x)?qd(x,p.k):null,
  w:(x,p)=>W_r18chem3(qd(x,p.k),[['the reading with nothing added is taken as the amount',x],['the reading is multiplied by the slope',qm(x,p.k)],['the slope is taken off the reading',qsub(x,p.k)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.t+' = '+r});
sd('18·chem3.readings','18·chem3','readings, areas and masses',()=>pick([24,36,48,60,120,240,250,300,400,420,480,500]));
//@st
const V_r18chem3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* standard-ladder (own-light): absorbance units to milligrams a litre, over the ladder's slope */
T('18·chem3.line','18·chem3','absorbance units','milligrams a litre','the standard-ladder technique',
  q=>{ if(qf(q.v)>2) return null; const c=pk([[Q(3,50),'0.060'],[Q(1,20),'0.050'],[Q(3,25),'0.12']].filter(([k])=>{ const v=qd(q.v,k); return nice(v)&&qf(v)>=0.1&&qf(v)<=500; })); return c?{k:c[0],t:c[1]}:null; },
  p=>'that is what a sample reads on the straight stretch of a ladder of standards that rises '+p.t+' absorbance units for each milligram a litre, the line through the blank: find the amount in milligrams a litre',
  (p,x)=>qd(x,p.k),
  (p,x)=>V_r18chem3(qd(x,p.k),[[qm(x,p.k),'the reading is multiplied by the slope'],[x,'the reading is taken as the amount'],[qd(x,qm(p.k,Q(10))),'the slope is read ten times too big']]));
/* standard-ladder: a diluted sample's amount back up to the sample's own */
T('18·chem3.dilute','18·chem3','milligrams a litre','milligrams a litre','the standard-ladder technique',
  q=>{ const n=pk([2,5,10].filter(n=>nice(qm(q.v,Q(n)))&&qf(q.v)*n<=900)); return n?{n}:null; },
  p=>'that is the amount read in a strong sample after it was diluted with water to '+p.n+' times its volume, to bring it onto the straight stretch: find the amount in the sample itself, in milligrams a litre',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r18chem3(qm(x,Q(p.n)),[[qd(x,Q(p.n)),'the dilution is applied again instead of undone'],[qm(x,Q(p.n-1)),'only the water added is counted'],[x,'the dilution is forgotten'],[qa(x,Q(p.n)),'the dilution is added']]));
//@src
S('18·chem3.s_tap','18·chem3','absorbance units','tap water read for copper',()=>{ const n=pk([[3,100,'0.03'],[6,100,'0.06'],[12,100,'0.12'],[18,100,'0.18'],[24,100,'0.24'],[3,10,'0.3']]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' sprays tap water into a flame lit by a copper lamp at '+AT()+': it reads '+n[2]+' absorbance units.'}; });
