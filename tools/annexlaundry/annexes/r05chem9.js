/* 5·chem9 How Do You Turn a Formula Into a Recipe? (chemistry, rung 5: whole numbers only). Techniques: batch, shared-oxide, unity,
   norm, gas. Numbers only from the page: lime 56 and limestone 100 grams a mole, carbon dioxide 44, one lime for each limestone;
   dolomite brings one lime with each magnesia; the one-melter formula divides by the melters' total; potash and soda feldspar take
   6 silicas each and lime feldspar 2, the silica left being quartz (126 hundredths of a mole less 66 and 6 leaves 54); the starch unit
   C₆H₁₀O₅, 162 grams a mole, takes one water and gives 3 methanes and 3 carbon dioxides (the source turns grams into units). The moles in the links are stated cases.
   All techniques linked. */
//@nl
const W3_r05chem9=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<=0||v>99999||v===r||o.some(z=>z[1]===v)) continue; o.push([why,v]); } return o.slice(0,3); };
/* shared-oxide: the lime wanted less what the dolomite already brings is the limestone's share */
const RD_r05chem9=(a,d)=>W3_r05chem9(a-d,[['the limestone is found from the lime alone, as if the dolomite brought none',a],['the dolomite’s lime is added, not taken away',a+d],['the dolomite’s moles are given',d],['the dolomite is taken to bring two limes for each magnesia',a-2*d]]);
nl('5·chem9.shared',{cite:'the shared-oxide technique',mk:()=>({d:pick([2,3,5,7,10])}),
  say:(p,x,nm)=>'a glass batch must bring '+nm+' moles of lime, and dolomite, which brings one lime with each magnesia, already brings '+p.d+' moles of it to meet the magnesia; give the moles of limestone that must bring the rest',
  f:(x,p)=>{ const a=wh(x); return a>p.d&&a<=999&&RD_r05chem9(a,p.d).length===3?Q(a-p.d):null; },
  w:(x,p)=>RD_r05chem9(wh(x),p.d),
  ln:(x,p,r)=>'limestone = lime wanted − lime from dolomite = '+qs(x)+' − '+p.d+' = '+r});
/* unity: a glaze's silica over its melters' total is its silica in the one-melter formula */
const RU_r05chem9=(a,m)=>W3_r05chem9(a/m,[['the silica is left undivided',a],['the silica is multiplied by the melters’ total',a*m],['the melters’ total is taken away',a-m],['the melters’ total is added',a+m]]);
nl('5·chem9.unity',{cite:'the unity technique',mk:()=>({m:pick([2,4,5,10])}),
  say:(p,x,nm)=>'in a glaze batch the melters add to '+p.m+' moles and the silica to '+nm+' moles; give the silica in the one-melter formula',
  f:(x,p)=>{ const a=wh(x); if(!(a>0)||a%p.m||a>999) return null; return RU_r05chem9(a,p.m).length===3?Q(a/p.m):null; },
  w:(x,p)=>RU_r05chem9(wh(x),p.m),
  ln:(x,p,r)=>'silica ÷ melters = '+qs(x)+' ÷ '+p.m+' = '+r});
/* norm: the silica left as quartz once every feldspar has taken its silica */
const RN_r05chem9=(a,f,l)=>W3_r05chem9(a-6*f-2*l,[['quartz is handed the silica first, so it takes it all',a],['the lime feldspar’s silica is forgotten',a-6*f],['the lime feldspar is given six silicas too',a-6*(f+l)],['each feldspar is given one silica',a-f-l]]);
nl('5·chem9.quartz',{cite:'the norm technique',mk:()=>({f:pick([5,6,8,10,11]),l:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a rock’s analysis holds '+nm+' hundredths of a mole of silica, and its oxides make '+p.f+' hundredths of potash and soda feldspar, which take 6 silicas each, and '+p.l+' hundredths of lime feldspar, which takes 2 each; give the hundredths of silica left as quartz',
  f:(x,p)=>{ const a=wh(x); if(!(a>0)||a>999) return null; const r=a-6*p.f-2*p.l; return r>0&&RN_r05chem9(a,p.f,p.l).length===3?Q(r):null; },
  w:(x,p)=>RN_r05chem9(wh(x),p.f,p.l),
  ln:(x,p,r)=>qs(x)+' − 6 × '+p.f+' − 2 × '+p.l+' = '+r});
sd('5·chem9.moles','5·chem9','moles of oxide in a batch, a glaze or a rock',()=>pick([pick([90,100,120,126,150]),pick([12,15,20,24,30,40]),pick([8,10,12,20])]));
//@st
/* batch: grams of lime a glass must hold to grams of limestone to weigh in, 100 for every 56 */
T('5·chem9.lime','5·chem9','grams','grams','the batch technique',
  q=>q.v.q===1&&q.v.p>0&&q.v.p%14===0&&q.v.p<=19600?{}:null,
  ()=>'that is the lime, CaO at 56 grams a mole, a glass batch must leave; it is bought as limestone, CaCO₃ at 100 grams a mole, which gives off carbon dioxide in the furnace and leaves one lime for each: find the grams of limestone to weigh in',
  (p,x)=>qm(x,Q(100,56)),
  (p,x)=>[[x,'the limestone is weighed in as the lime it leaves'],[qm(x,Q(44,56)),'only the carbon dioxide is counted'],[qm(x,Q(144,56)),'the gas is added on top of the limestone again']]);
/* gas: moles of starch units to moles of gas, 3 methanes and 3 carbon dioxides for each */
T('5·chem9.gas','5·chem9','moles','moles of gas','the gas technique',
  q=>q.v.q===1&&q.v.p>0&&q.v.p<=2000?{}:null,
  ()=>'that is the plant waste fed to a digester, counted in units of C₆H₁₀O₅, the repeating unit of starch and cellulose; with one water the microbes split each unit into 3 methanes and 3 carbon dioxides: find the moles of gas made, methane and carbon dioxide together',
  (p,x)=>qm(x,Q(6)),
  (p,x)=>[[qm(x,Q(3)),'only the methane is counted'],[x,'one molecule of gas is taken for each unit'],[qm(x,Q(7)),'the water taken in is counted as gas too']]);
//@src
S('5·chem9.s_lime','5·chem9','grams','lime for a glass batch',()=>{ const n=pk([56,112,280,560,1120]), w=pk(WHO); return {v:Q(n),story:w+' plans a glass batch at '+AT()+' that must leave '+n.toLocaleString('en-US')+' grams of lime in the glass.'}; });
S('5·chem9.s_feed','5·chem9','moles','plant waste for a digester',()=>{ const n=pk([2,5,10,20,50,100]), w=pk(WHO); return {v:Q(n),story:w+' weighs dry plant waste into a small test digester at '+AT()+': '+(n*162).toLocaleString('en-US')+' grams, which is '+n+' moles of the unit C₆H₁₀O₅ at 162 grams a mole.'}; });
