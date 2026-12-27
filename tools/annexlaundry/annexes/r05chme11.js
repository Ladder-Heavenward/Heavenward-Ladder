/* 5·chme11 How Are Heavy Oils Cracked and Cleaned Into Fuel? (chemical engineering, rung 5: whole numbers only). Techniques: coker,
   hydrocracking, sulfur-cleaning, reforming. Numbers only from the page: light products keep 2 hydrogens for each carbon and coke 1 for
   every 2, following 100 carbons (10 in the links too); gas oil brought to 2 hydrogens a carbon by adding H₂; sulfur 32 and H₂ 2 grams a mole, one H₂ at least
   for each sulfur (1.2 t of sulfur needs 75 kg); C₇H₁₄, 98 grams a mole, gives toluene and 3 H₂ (6 of 98). The hydrogen counts in
   the links are stated cases; the coker link takes only counts that leave whole carbons (the page's 150 gives about 33).
   All techniques linked; the volume growth of footing 2 uses tonnes a cubic metre in tenths and is left out. */
//@nl
const W3_r05chme11=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<=0||v>99999||v===r||o.some(z=>z[1]===v)) continue; o.push([why,v]); } return o.slice(0,3); };
/* coker: of N carbons, light at 2 hydrogens each and coke at 1 for every 2, so coke = (4N − 2·H) ÷ 3 */
const RK_r05chme11=(a,N)=>{ const r=(4*N-2*a)/3; return W3_r05chme11(r,[['the light products’ carbons are given, not the coke’s',N-r],['the coke is taken to keep no hydrogen',(2*N-a)/2],['the hydrogen short is taken as the coke’s carbons',2*N-a],['the coke’s hydrogens are given, not its carbons',r/2]]); };
nl('5·chme11.coke',{cite:'the coker technique',mk:()=>({N:pick([10,100])}),
  say:(p,x,nm)=>'a heavy oil holds '+nm+' hydrogens for every '+p.N+' carbons; cracked by heat alone, its light products keep 2 hydrogens for each carbon and its coke 1 hydrogen for every 2 carbons; give how many of the '+p.N+' carbons are left as coke',
  f:(x,p)=>{ const a=wh(x); return a>p.N&&a<2*p.N&&(4*p.N-2*a)%3===0&&RK_r05chme11(a,p.N).length===3?Q((4*p.N-2*a)/3):null; },
  w:(x,p)=>RK_r05chme11(wh(x),p.N),
  ln:(x,p,r)=>'2('+p.N+' − c) + c ÷ 2 = '+qs(x)+', so c = (4 × '+p.N+' − 2 × '+qs(x)+') ÷ 3 = '+r});
/* hydrocracking: hydrogen molecules added to bring 100 carbons to 2 hydrogens each */
const RC_r05chme11=a=>{ const r=(200-a)/2; return W3_r05chme11(r,[['the hydrogen atoms are given, not the molecules',200-a],['the molecules are doubled instead of halved',2*(200-a)],['the feed’s own hydrogen is counted, not what is added',a/2],['the hydrogen already there is given',a]]); };
nl('5·chme11.add',{cite:'the hydrocracking technique',mk:()=>({}),
  say:(p,x,nm)=>'a gas oil holds '+nm+' hydrogens for every 100 carbons, and the light fuels it is cracked into hold 2 for each carbon; give how many hydrogen molecules, H₂, must be added for every 100 carbons',
  f:x=>{ const a=wh(x); return a>100&&a<200&&a%2===0&&RC_r05chme11(a).length===3?Q((200-a)/2):null; },
  w:x=>RC_r05chme11(wh(x)),
  ln:(x,p,r)=>'(200 − '+qs(x)+') ÷ 2 = '+r});
sd('5·chme11.counts','5·chme11','hydrogens for every 10 or 100 carbons',()=>pick([11,14,17,140,146,152,158,164,170,176,182]));
//@st
/* sulfur-cleaning: kilograms of sulfur to the least kilograms of hydrogen, one H₂ of 2 for each sulfur of 32 */
T('5·chme11.clean','5·chme11','kilograms','kilograms','the sulfur-cleaning technique',
  q=>q.v.q===1&&q.v.p>0&&q.v.p%32===0&&q.v.p<=32000?{}:null,
  ()=>'that is the sulfur bound in a batch of diesel, sulfur at 32 grams a mole; a sulfur cleaner pulls each sulfur off as hydrogen sulfide, H₂S, which takes at least one hydrogen molecule, H₂ at 2 grams a mole, for each sulfur: find the least kilograms of hydrogen',
  (p,x)=>qd(x,Q(16)),
  (p,x)=>[[qd(x,Q(32)),'one hydrogen atom, 1 gram a mole, is taken for each sulfur'],[qm(x,Q(17,16)),'the hydrogen sulfide is weighed, not the hydrogen'],[qm(x,Q(2)),'the 2 is multiplied in without turning the sulfur into moles']]);
/* reforming: moles of ring naphtha to the most grams of hydrogen, three H₂ of 2 grams for each ring */
T('5·chme11.reform','5·chme11','moles','grams','the reforming technique',
  q=>q.v.q===1&&q.v.p>0&&q.v.p<=1000?{}:null,
  ()=>'that is a naphtha taken as pure ring molecules, C₇H₁₄ at 98 grams a mole; over platinum each gives up three hydrogen molecules, H₂ at 2 grams a mole, and becomes toluene, C₇H₈ at 92: find the most grams of hydrogen it can give',
  (p,x)=>qm(x,Q(6)),
  (p,x)=>[[qm(x,Q(2)),'one hydrogen molecule is taken for each ring, not three'],[qm(x,Q(92)),'the toluene left is weighed, not the hydrogen'],[qm(x,Q(3)),'the three hydrogen molecules are weighed as three atoms']]);
//@src
S('5·chme11.s_sulfur','5·chme11','kilograms','sulfur in a batch of diesel',()=>{ const n=pk([320,640,960,1200,1600,3200]), w=pk(WHO); return {v:Q(n),story:w+' works out from an assay at '+AT()+' the sulfur bound in a batch of diesel: '+n.toLocaleString('en-US')+' kilograms.'}; });
S('5·chme11.s_naph','5·chme11','moles','naphtha for a reformer',()=>{ const n=pk([5,10,20,50,100]), w=pk(WHO); return {v:Q(n),story:w+' meters ring naphtha into a test reformer at '+AT()+': '+(n*98).toLocaleString('en-US')+' grams, which is '+n+' moles of C₇H₁₄ at 98 grams a mole.'}; });
