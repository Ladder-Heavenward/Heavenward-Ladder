/* 5·chme17 How Is Sour Gas Made Sweet and Its Sulphur Recovered? (chemical engineering, rung 5: whole numbers only).
   Techniques: amine, sour-water, Claus-train, tail-gas, thiol. Numbers only from the page: field gas 2% H₂S and 3% carbon dioxide;
   a pick-up of 0.35 (written 35 moles in every 100; 1 in 4 and 1 in 2 are stated cases); amine solution 30% amine by mass;
   3000 ppm of ammonia in sour water, 3 kg a tonne; steam 0.12 kg a kilogram of water; the furnace leaves a third and each converter
   stage leaves 3 in 10; the tail-gas amine takes back 99 in every 100; 4 RSH + O₂, a quarter mole of oxygen for each thiol.
   Air at 21% oxygen for the thiol unit is left out: it never comes out whole. All techniques linked. */
//@nl
const W_r05chme17=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>99999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* Claus-train: parts of sulphur reaching a converter stage to the parts still in the gas after it, 3 in every 10 */
nl('5·chme17.stage',{cite:'the Claus-train technique',mk:()=>({}),
  say:(p,x,nm)=>'a Claus train’s gas carries '+nm+' parts of sulphur into a stage of reheater, converter and condenser, and each such stage leaves 3 parts in every 10 still in the gas; give the parts left after it',
  f:x=>{ const n=wh(x); return n&&n>=10&&n%10===0&&n<=60000?Q(3*n/10):null; },
  w:x=>{ const n=wh(x); return W_r05chme17(Q(3*n/10),[['the sulphur taken out is given, not what is left',Q(7*n/10)],['3 parts are taken off, not 3 in every 10 left',Q(n-3)],['the furnace’s third is used for the stage',n%3===0?Q(n/3):null],['3 in every 10 is read as 3 in every 100',n%100===0?Q(3*n/100):null],['the stage is taken to take nothing out',Q(n)]]); },
  ln:(x,p,r)=>qs(x)+' × 3 ÷ 10 = '+r});
/* Claus-train: parts of sulphur fed to the furnace to the parts left in the gas after it, a third */
nl('5·chme17.furnace',{cite:'the Claus-train technique',mk:()=>({}),
  say:(p,x,nm)=>'acid gas carrying '+nm+' parts of sulphur is fired in a Claus furnace that burns a third of the H₂S and makes two thirds of the sulphur; give the parts of sulphur still in the gas after the furnace and its condenser',
  f:x=>{ const n=wh(x); return n&&n>=3&&n%3===0&&n<=60000?Q(n/3):null; },
  w:x=>{ const n=wh(x); return W_r05chme17(Q(n/3),[['the sulphur made is given, not what is left',Q(2*n/3)],['each converter’s 3 in 10 is used for the furnace',n%10===0?Q(3*n/10):null],['3 parts are taken off, not a third',Q(n-3)],['nothing is taken to be made in the furnace',Q(n)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 3 = '+r});
sd('5·chme17.parts','5·chme17','parts of sulphur in the gas',()=>pick([30,60,90,100,300,900,1000,3000]));
//@st
const V_r05chme17=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* amine: moles of field gas to moles of acid gas to take, 2% H₂S and 3% carbon dioxide */
T('5·chme17.acid','5·chme17','moles','moles','the amine technique',
  (q,c)=>q.v.q===1&&q.v.p>=20&&q.v.p<=99999&&q.v.p%20===0?{}:null,
  ()=>'that is the field gas a sweetening plant takes in, gas that is 2 parts H₂S and 3 parts carbon dioxide in every 100, both taken up by the amine: find the acid gas to take, in moles',
  (p,x)=>qm(x,Q(5,100)),
  (p,x)=>V_r05chme17(qm(x,Q(5,100)),[[qm(x,Q(2,100)),'only the H₂S is counted, though the amine takes the carbon dioxide too'],[qm(x,Q(3,100)),'only the carbon dioxide is counted'],[qm(x,Q(95,100)),'the sweet gas is given, not the acid gas'],[qm(x,Q(6,100)),'the two shares are multiplied, not added']]));
/* amine: moles of acid gas to moles of amine that must circulate, the acid gas over the pick-up */
T('5·chme17.amine','5·chme17','moles','moles','the amine technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1) return null; const k=pk([[35,100],[35,100],[1,4],[1,2]].filter(([a,b])=>(q.v.p*b)%a===0&&q.v.p*b/a<=99999&&(q.v.p*a)%b===0)); return k?{a:k[0],b:k[1]}:null; },
  p=>'that is the acid gas an amine loop must take from sour gas, and the pick-up is '+p.a+' mole'+(p.a===1?'':'s')+' of acid gas for every '+p.b+' moles of amine, carried away more than the amine brought: find the amine that must circulate, in moles',
  (p,x)=>Q(x.p*p.b,p.a),
  (p,x)=>V_r05chme17(Q(x.p*p.b,p.a),[[Q(x.p*p.a,p.b),'the acid gas is multiplied by the pick-up, not divided'],[x,'one mole of amine is taken for each mole of acid gas'],[Q(x.p*p.b,p.a*2),'the amine is halved, as if it carried acid gas both ways'],[Q(x.p*p.b),'the pick-up’s '+p.b+' is used without its '+p.a]]));
/* amine: kilograms of amine to kilograms of solution, 30% amine by mass */
T('5·chme17.solution','5·chme17','kilograms','kilograms','the amine technique',
  (q,c)=>q.v.q===1&&q.v.p>=3&&q.v.p<=20000&&q.v.p%3===0?{}:null,
  ()=>'that is the amine an amine loop must carry round, made up as a watery solution that is 30 parts amine in every 100 by mass: find the solution that must circulate, in kilograms',
  (p,x)=>qm(x,Q(10,3)),
  (p,x)=>V_r05chme17(qm(x,Q(10,3)),[[qm(x,Q(3,10)),'the amine is multiplied by its share, not divided'],[x,'the solution is taken to be all amine'],[qm(x,Q(7,3)),'only the water is counted'],[qa(x,Q(70)),'70 kilograms of water are added, not shared out']]));
/* sour-water: tonnes of sour water to kilograms of ammonia in it, 3000 parts per million by mass */
T('5·chme17.ammonia','5·chme17','tonnes','kilograms','the sour-water technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=30?{}:null,
  ()=>'that is the sour water a stripper cleans, water holding 3000 parts per million of ammonia by mass, and a tonne is a million grams: find the ammonia in it, in kilograms',
  (p,x)=>qm(x,Q(3)),
  (p,x)=>V_r05chme17(qm(x,Q(3)),[[qm(x,Q(3000)),'the 3000 grams in a tonne are taken as kilograms'],[qm(x,Q(30)),'a million is taken as a hundred thousand'],[x,'one kilogram a tonne is taken'],[qm(x,Q(300)),'parts per million are read as parts per ten thousand']]));
/* sour-water: tonnes of sour water to kilograms of steam, 0.12 kg for each kg of water */
T('5·chme17.strip','5·chme17','tonnes','kilograms','the sour-water technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=500?{}:null,
  ()=>'that is the sour water run down a stripping tower, and the steam that breaks its salt and carries the gases off is 12 kilograms for every 100 kilograms of water: find the steam, in kilograms',
  (p,x)=>qm(x,Q(120)),
  (p,x)=>V_r05chme17(qm(x,Q(120)),[[qm(x,Q(12)),'the tonnes are not turned into kilograms'],[qm(x,Q(1200)),'12 for every 100 is read as 12 for every 10'],[qm(x,Q(1000)),'a kilogram of steam is taken for each kilogram of water'],[qm(x,Q(100)),'12 for every 100 is read as 1 for every 10']]));
/* tail-gas: kilograms of sulphur in a Claus train's tail gas to kilograms lost up the stack, 1 in every 100 */
T('5·chme17.loss','5·chme17','kilograms','kilograms','the tail-gas technique',
  (q,c)=>q.v.q===1&&q.v.p>=100&&q.v.p<=99999&&q.v.p%100===0?{}:null,
  ()=>'that is the sulphur left in the tail gas after the last Claus converter; it is all turned back into H₂S, and a selective amine loop takes back 99 parts in every 100 of it to the front of the furnace: find the sulphur lost up the stack, in kilograms',
  (p,x)=>qm(x,Q(1,100)),
  (p,x)=>V_r05chme17(qm(x,Q(1,100)),[[qm(x,Q(99,100)),'the sulphur sent back is given, not the loss'],[x,'nothing is taken to be caught'],[qm(x,Q(1,10)),'99 in every 100 is read as 9 in every 10'],[qa(x,Q(-99)),'99 kilograms are taken off, not 99 in every 100']]));
/* thiol: moles of thiol to moles of oxygen, 4 RSH + O₂ → 2 RSSR + 2 H₂O */
T('5·chme17.oxygen','5·chme17','moles','moles','the thiol technique',
  (q,c)=>q.v.q===1&&q.v.p>=4&&q.v.p<=99999&&q.v.p%4===0?{}:null,
  ()=>'that is the thiol taken out of a fuel into caustic, and the oxidiser joins the thiols in pairs by 4 RSH + O₂ → 2 RSSR + 2 H₂O: find the oxygen it needs, in moles',
  (p,x)=>qm(x,Q(1,4)),
  (p,x)=>V_r05chme17(qm(x,Q(1,4)),[[qm(x,Q(4)),'the thiol is multiplied by 4, not divided'],[qm(x,Q(1,2)),'one oxygen is taken for each pair of thiols'],[x,'one oxygen is taken for each thiol'],[qm(x,Q(2,4)),'the water’s 2 is used for the oxygen']]));
//@src
S('5·chme17.s_field','5·chme17','moles','field gas to sweeten',()=>{ const n=pk([1000,2000,4000,5000,10000,20000]), w=pk(WHO); return {v:Q(n),story:w+' reads the field gas coming into a sweetening plant at '+AT()+' in an hour: '+n.toLocaleString('en-US')+' moles.'}; });
S('5·chme17.s_water','5·chme17','tonnes','sour water to strip',()=>{ const n=pk([5,10,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' reads the sour water sent to a stripper at '+AT()+' in an hour: '+n+' tonnes.'}; });
