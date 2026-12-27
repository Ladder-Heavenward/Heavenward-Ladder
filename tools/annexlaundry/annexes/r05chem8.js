/* 5·chem8 How Much of What Goes in Ends up in the Product? (chemistry, rung 5: whole numbers only). Techniques: chain-yield,
   product-share, waste-ratio, tree, ester-swap. Numbers only from the page: step yields of 95, 90, 80 and 50 per cent; ethylene oxide
   44 of 173 and 88 of 88; a batch of 12 kg of chemicals and 88 kg of solvents giving 2 kg of medicine, a waste ratio of 49, and the
   floor one over the product share, less one; phenol 94 and acetone 58 grams a mole, one of each; a fat with three chains, one
   methanol (32 grams a mole) for each, fed at twice the balance. Step yields of 60 and 75 per cent, the product masses in the share
   link and the shares in the floor link are stated cases. All techniques linked. */
//@nl
const W3_r05chem8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<=0||v>99999||v===r||o.some(z=>z[1]===v)) continue; o.push([why,v]); } return o.slice(0,3); };
/* chain-yield: the route's yield so far times the next step's yield */
const RY_r05chem8=(a,y)=>W3_r05chem8(a*y/100,[['the step yields are added',a+y],['the points each step loses are taken off the route',a-(100-y)],['the weakest step is taken as the route’s yield',Math.min(a,y)],['the two yields are averaged',(a+y)/2]]);
nl('5·chem8.chain',{cite:'the chain-yield technique',mk:()=>({y:pick([50,60,75,80,90])}),
  say:(p,x,nm)=>'a route’s yield over its steps so far is '+nm+' per cent, and its next step yields '+p.y+' per cent; give the route’s yield after that step, in per cent',
  f:(x,p)=>{ const a=wh(x); if(!(a>0)||a>100||(a*p.y)%100) return null; return RY_r05chem8(a,p.y).length===3?Q(a*p.y/100):null; },
  w:(x,p)=>RY_r05chem8(wh(x),p.y),
  ln:(x,p,r)=>qs(x)+' per cent × '+p.y+' ÷ 100 = '+r});
/* product-share: the wanted product's mass over the mass of everything on the left of the balanced change, in per cent */
const RP_r05chem8=(a,m)=>{ const r=100*m/a; return W3_r05chem8(r,[['the share thrown away is given',100-r],['the product’s grams are given as the share',m],['the left side is divided by the product',100*a/m],['the left side’s grams are given as the share',a]]); };
nl('5·chem8.pshare',{cite:'the product-share technique',mk:()=>({m:pick([11,22,25,44,50])}),
  say:(p,x,nm)=>'the molar masses on the left of a balanced change add to '+nm+' grams, and the wanted product on its right weighs '+p.m+' grams; give the product share, in per cent',
  f:(x,p)=>{ const a=wh(x); if(!(a>0)||a<p.m||(100*p.m)%a) return null; return RP_r05chem8(a,p.m).length===3?Q(100*p.m/a):null; },
  w:(x,p)=>RP_r05chem8(wh(x),p.m),
  ln:(x,p,r)=>p.m+' ÷ '+qs(x)+' × 100 = '+r});
/* waste-ratio: the least waste ratio, one over the product share, less one */
nl('5·chem8.floor',{cite:'the waste-ratio technique',mk:()=>({}),
  say:(p,x,nm)=>'a balanced change keeps '+nm+' per cent of its mass in the wanted product; give the least waste ratio a process using it can reach, one over the product share, less one',
  f:x=>{ const a=wh(x); return a>=2&&a<100&&100%a===0?Q(100/a-1):null; },
  w:x=>{ const a=wh(x); return [['the one is not taken off',100/a],['the share wasted, in per cent, is given',100-a],['one is added instead of taken off',100/a+1]]; },
  ln:(x,p,r)=>'100 ÷ '+qs(x)+' − 1 = '+r});
sd('5·chem8.shares','5·chem8','yields and shares in per cent, and masses on the left of a change',()=>pick([pick([50,60,80,90,100]),pick([2,4,5,10,20,25,50]),pick([44,55,88,100,110,176,200,220])]));
//@st
/* waste-ratio: kilograms of medicine to kilograms of waste, at the page's waste ratio of 49 */
T('5·chem8.waste','5·chem8','kilograms','kilograms','the waste-ratio technique',
  q=>q.v.q===1&&q.v.p>0&&q.v.p<=1500?{}:null,
  ()=>'that is the medicine a plant makes in batches that each take 12 kilograms of starting chemicals and 88 of solvents to give 2 of medicine, a waste ratio of 49, everything that goes in and does not come out as product counted as waste: find the kilograms of waste',
  (p,x)=>qm(x,Q(49)),
  (p,x)=>[[qm(x,Q(50)),'the product is counted as waste too'],[qm(x,Q(5)),'the solvent is left out of the waste'],[qm(x,Q(44)),'only the solvent is counted as waste']]);
/* tree: moles of phenol to grams of its twin, acetone, one of each by moles */
T('5·chem8.twin','5·chem8','moles','grams','the tree technique',
  q=>q.v.q===1&&q.v.p>0&&q.v.p<=1000?{}:null,
  ()=>'that is the phenol, 94 grams a mole, a plant makes from cumene and oxygen, which give one phenol and one acetone, 58 grams a mole, each time: find the grams of acetone it makes with it',
  (p,x)=>qm(x,Q(58)),
  (p,x)=>[[qm(x,Q(94)),'one of each by moles is read as one of each by mass, so the phenol’s grams are given'],[x,'the moles are given, not the grams of acetone'],[qm(x,Q(36)),'the difference of the two molar masses is used']]);
/* ester-swap: moles of fat to grams of methanol fed, three for each fat at 32 grams a mole, at twice the balance */
T('5·chem8.methanol','5·chem8','moles','grams','the ester-swap technique',
  q=>q.v.q===1&&q.v.p>0&&q.v.p<=300?{}:null,
  ()=>'that is the fat, C₅₇H₁₀₄O₆, in a batch of used cooking oil; the swap takes one methanol, 32 grams a mole, for each of a fat’s three chains, and the methanol is fed at twice that balance: find the grams of methanol to feed',
  (p,x)=>qm(x,Q(192)),
  (p,x)=>[[qm(x,Q(96)),'the balance alone is fed, with no excess'],[qm(x,Q(64)),'one methanol is taken for each fat, not for each chain'],[qm(x,Q(384)),'the excess is doubled twice']]);
//@src
S('5·chem8.s_phenol','5·chem8','moles','phenol off a plant',()=>{ const n=pk([10,20,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' reads the hour’s phenol made at a test plant at '+AT()+': '+(n*94).toLocaleString('en-US')+' grams, which is '+n+' moles at 94 grams a mole.'}; });
S('5·chem8.s_med','5·chem8','kilograms','a medicine shipped',()=>{ const n=pk([2,4,10,20,50,100]), w=pk(WHO); return {v:Q(n),story:w+' ships a month’s medicine from a plant at '+AT()+': '+n+' kilograms.'}; });
