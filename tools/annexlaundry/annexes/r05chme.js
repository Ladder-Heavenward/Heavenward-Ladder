/* 5·chme How Many Numbers Must You Know Before a Balance Can Be Solved? (chemical engineering, rung 5: whole numbers only).
   Techniques: flowsheet-count, anchor, run-count. Numbers only from the page: unknowns listed once against the units' own balances, the
   two whole-plant balances adding nothing; wet cake at 55 per cent water dried to 10 per cent, 100 kg giving 50 kg; air in at 0.01 and out
   at 0.05 kg of water a kg of dry air, picking up 0.04 (50 kg of water off needs 1250 kg of dry air); reforming makes 3 hydrogens a run,
   the shift 1. The counts of unknowns and balances, the cake waters in and out (20 and 50 per cent out beside the page's 10) and the run counts in the links are stated cases. All techniques linked. */
//@nl
const W3_r05chme=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<=0||v>99999||v===r||o.some(z=>z[1]===v)) continue; o.push([why,v]); } return o.slice(0,3); };
/* flowsheet-count: unknowns listed once less the units' own balances is the free count */
const RF_r05chme=(a,b)=>W3_r05chme(a-b,[['the balances are not taken off',a],['the two whole-plant balances are counted on top of the units’ own',a-b-2],['the balances are added, not taken off',a+b],['the balances are given',b]]);
nl('5·chme.free',{cite:'the flowsheet-count technique',mk:()=>({b:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a process of several units lists '+nm+' unknown flows and shares, each once, and its units give '+p.b+' balances of their own; give how many more readings or choices it needs before every stream can be found',
  f:(x,p)=>{ const a=wh(x); return a>p.b&&a<=60&&RF_r05chme(a,p.b).length===3?Q(a-p.b):null; },
  w:(x,p)=>RF_r05chme(wh(x),p.b),
  ln:(x,p,r)=>'free count = unknowns − balances = '+qs(x)+' − '+p.b+' = '+r});
/* anchor: a chosen batch of 100 kg of wet cake, the dry solid passing through, to the kilograms of product at o per cent water */
const RA_r05chme=(a,o)=>{ const r=(100-a)*100/(100-o); return W3_r05chme(r,[['the dry solid alone is given',100-a],['the two water shares are taken from each other',100-(a-o)],['the solid is divided by the share of water, not by the share of solid',(100-a)*100/o],['the water driven off is given',100-r]]); };
nl('5·chme.dry',{cite:'the anchor technique',mk:()=>({o:pick([10,20,50])}),
  say:(p,x,nm)=>'a chosen batch of 100 kilograms of wet cake is '+nm+' per cent water and leaves the dryer at '+p.o+' per cent water, the dry solid passing through unchanged; give the kilograms of dried product',
  f:(x,p)=>{ const a=wh(x); return a>p.o&&a<100&&((100-a)*100)%(100-p.o)===0&&RA_r05chme(a,p.o).length===3?Q((100-a)*100/(100-p.o)):null; },
  w:(x,p)=>RA_r05chme(wh(x),p.o),
  ln:(x,p,r)=>'solid = 100 − '+qs(x)+' = '+(100-wh(x))+' kilograms, which is '+(100-p.o)+' per cent of the product: '+(100-wh(x))+' × 100 ÷ '+(100-p.o)+' = '+r});
/* run-count: hydrogen out from the run counts of reforming (3 each run) and the shift (1 each run) */
const RH_r05chme=(a,s)=>W3_r05chme(3*a+s,[['one hydrogen is counted for each run of the reforming too',a+s],['the shift reaction is forgotten',3*a],['three hydrogens are counted for each run of both',3*(a+s)],['the shift’s hydrogen is taken away',3*a-s]]);
nl('5·chme.h2',{cite:'the run-count technique',mk:()=>({s:pick([10,20,30,40])}),
  say:(p,x,nm)=>'in a hydrogen plant the reforming, CH₄ + H₂O → CO + 3 H₂, runs '+nm+' kilomoles an hour and the shift, CO + H₂O → CO₂ + H₂, runs '+p.s+' kilomoles an hour; give the kilomoles of hydrogen made an hour',
  f:(x,p)=>{ const a=wh(x); return a>=p.s&&a<=300&&RH_r05chme(a,p.s).length===3?Q(3*a+p.s):null; },
  w:(x,p)=>RH_r05chme(wh(x),p.s),
  ln:(x,p,r)=>'3 × '+qs(x)+' + '+p.s+' = '+r});
sd('5·chme.counts','5·chme','unknowns, waters in per cent and run counts',()=>pick([pick([4,5,6,7,8,9,10,12]),pick([28,40,55,60,64,75,80]),pick([30,40,60,90,100])]));
//@st
/* anchor: kilograms of water a dryer drives off to kilograms of dry air, the dry air passing through and picking up 4 in every 100 */
T('5·chme.air','5·chme','kilograms of water','kilograms','the anchor technique',
  q=>q.v.q===1&&q.v.p>0&&q.v.p<=999?{}:null,
  ()=>'that is the water a dryer drives out of a wet cake; the dry air passes through unchanged, coming in with 1 kilogram of water for every 100 kilograms of dry air and leaving with 5, so every 100 kilograms of dry air pick up 4: find the kilograms of dry air needed',
  (p,x)=>qm(x,Q(25)),
  (p,x)=>[[qm(x,Q(20)),'only the water the air leaves with is used, 5 in 100'],[qm(x,Q(100)),'only the water the air comes in with is used, 1 in 100'],[qm(x,Q(4)),'the water is multiplied by the 4 picked up, not divided into 100']]);
//@src
S('5·chme.s_water','5·chme','kilograms of water','water driven off a cake',()=>{ const n=pk([10,20,50,100,200,300,500]), w=pk(WHO); return {v:Q(n),story:w+' works out the water a rotary dryer at '+AT()+' drives off one batch of wet cake: '+n+' kilograms.'}; });
