/* 17·chme13 How Is Hydrogen Made From Natural Gas? (chemical engineering, rung 17). Techniques: reformer, shift, swing-bed, route.
   Numbers only from the page: steam three to one; the reforming balance number rises about tenfold for each 100 °C (650 °C: 1,
   750 °C: 17, 850 °C: 180); the shift gives out 41 MJ per kmol (41 kJ a mole), and the gas holds 3.3 MJ/K per 100 kmol; swing beds keep
   88% of the hydrogen; CH₄ + 2H₂O → CO₂ + 4H₂; 44 kg of carbon dioxide for 16 kg of methane; 52 kWh a kilogram of hydrogen by current;
   0.4 kg of carbon dioxide a kWh on a mixed grid, 0.02 from wind or water. Other amounts, heat capacities and kept shares are made-up cases.
   No link: the shift's balance number e^(4578/T − 4.33) and the trapping of x between trials are never exact. */
//@nl
const W_r17chme13=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const N_r17chme13=v=>!!v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
/* reformer: the balance number rises about tenfold for each 100 °C */
nl('17·chme13.tenfold',{cite:'the reformer technique',mk:()=>({d:pick([100,200,-100])}),
  say:(p,x,nm)=>'the balance number of the reforming change, methane and steam to carbon monoxide and hydrogen, rises about tenfold for each 100 °C, and it is '+nm+' at one outlet temperature; give it at an outlet '+(p.d>0?p.d+' °C hotter':(-p.d)+' °C cooler'),
  f:(x,p)=>{ if(!qpos(x)||!(x.q>=1)) return null; const r=qm(x,p.d===100?Q(10):p.d===200?Q(100):Q(1,10)); return N_r17chme13(r)?r:null; },
  w:(x,p)=>W_r17chme13(qm(x,p.d===100?Q(10):p.d===200?Q(100):Q(1,10)),p.d===100?[['the number is taken to double',qm(x,Q(2))],['ten is added, not multiplied',qa(x,Q(10))],['each 100 °C is taken to multiply it a hundredfold',qm(x,Q(100))]]
    :p.d===200?[['the two tenfolds are added, making twenty',qm(x,Q(20))],['only one tenfold is taken',qm(x,Q(10))],['twenty is added',qa(x,Q(20))]]
    :[['cooler is taken to raise it, as for a change that gives out heat',qm(x,Q(10))],['the number is taken to halve',qd(x,Q(2))],['ten is taken off',qsub(x,Q(10))]]),
  ln:(x,p,r)=>qs(x)+(p.d===100?' × 10':p.d===200?' × 10 × 10':' ÷ 10')+' = '+r});
sd('17·chme13.k','17·chme13','balance numbers',()=>pick([1,2,5,17,18,Q(17,10),Q(9,5)]));
//@st
const SI_r17chme13=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const KJ_r17chme13=v=>nice(v)&&SI_r17chme13(v,3,-9,9), KG_r17chme13=v=>nice(v)&&SI_r17chme13(v,3,-6,3), KWH_r17chme13=v=>nice(v)&&SI_r17chme13(v,3,0,9);
const V_r17chme13=(r,c,ok)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!ok(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const qsub_r17chme13=(a,b)=>qa(a,qn(b));
/* reformer: methane fed to steam mixed in, three molecules of water for each carbon */
T('17·chme13.steam','17·chme13','moles','moles','the reformer technique',
  (q,c)=>qf(q.v)<=20000&&nice(qm(q.v,Q(3)))?{}:null,
  ()=>'that is the methane fed to a reformer once its sulfur is taken out, and steam is mixed in at three molecules of water for each carbon atom, more than the change uses, to keep carbon off the nickel: find the steam, in moles',
  (p,x)=>qm(x,Q(3)),
  (p,x)=>V_r17chme13(qm(x,Q(3)),[[x,'one water for each carbon is fed, only what the change uses'],[qd(x,Q(3)),'the methane is divided by three'],[qm(x,Q(2)),'the two waters of reforming and shift together are fed, with none to spare']],nice));
/* route: methane reformed and shifted, CH₄ + 2H₂O → CO₂ + 4H₂, to the hydrogen made */
T('17·chme13.four','17·chme13','moles','moles','the route technique',
  (q,c)=>qf(q.v)<=10000&&nice(qm(q.v,Q(4)))?{}:null,
  ()=>'that is methane that is reformed and then fully shifted, both changes together CH₄ + 2H₂O → CO₂ + 4H₂, every carbon monoxide becoming one more hydrogen: find the hydrogen made, in moles',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>V_r17chme13(qm(x,Q(4)),[[qm(x,Q(3)),'the reforming change alone is counted, without the shift'],[qm(x,Q(2)),'only the steam’s hydrogen is counted'],[qm(x,Q(8)),'the hydrogen atoms are counted, not the molecules']],nice));
/* shift: carbon monoxide shifted to the heat it gives out, 41 kJ a mole */
T('17·chme13.shift','17·chme13','moles','kilojoules','the shift technique',
  (q,c)=>qf(q.v)<=20000&&KJ_r17chme13(qm(q.v,Q(41)))?{}:null,
  ()=>'that is the carbon monoxide a shift bed turns into hydrogen with steam, and each mole shifted gives out 41 kJ of heat: find the heat given out, in kilojoules',
  (p,x)=>qm(x,Q(41)),
  (p,x)=>V_r17chme13(qm(x,Q(41)),[[qm(x,Q(206)),'the heat the reforming change takes in is used'],[qd(x,Q(41)),'the moles are divided by the heat per mole'],[qm(x,Q(41,2)),'the heat is shared between the two products']],KJ_r17chme13));
/* shift: the heat a bed without cooling coils gives out to how far its gas warms */
T('17·chme13.warm','17·chme13','kilojoules','degrees','the shift technique',
  (q,c)=>{ const k=pk([2,4,5,8,10,12,15,20,25,30,33,40,50,60,80,100].filter(k=>{ const v=qd(q.v,Q(k)); return qf(v)<=300&&qf(v)>=1&&nice(v); })); return k?{k}:null; },
  p=>'that is the heat given out in a shift bed without cooling coils, all of it kept in the gas, and the gas through the bed needs '+p.k+' kilojoules for each degree it warms: find how far the gas warms, in degrees',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r17chme13(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'the heat is multiplied by the heat per degree'],[qd(x,Q(10*p.k)),'the heat per degree is read ten times too large'],[qd(x,Q(41)),'the heat is divided by the heat per mole shifted']],nice));
/* swing-bed: hydrogen fed to the beds to the hydrogen kept, the share kept */
T('17·chme13.kept','17·chme13','moles','moles','the swing-bed technique',
  (q,c)=>{ if(!(qf(q.v)<=20000)) return null; const m=pk([[88,Q(22,25)],[90,Q(9,10)],[80,Q(4,5)],[85,Q(17,20)]].filter(m=>nice(qm(q.v,m[1])))); return m?{n:m[0],s:m[1]}:null; },
  p=>'that is the hydrogen fed to a row of swing beds, which hold back every other gas at pressure and keep '+p.n+' percent of the hydrogen as product, letting the rest go in the tail gas to the reformer’s burners: find the hydrogen kept, in moles',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r17chme13(qm(x,p.s),[[qm(x,qsub_r17chme13(Q(1),p.s)),'the hydrogen in the tail gas is given'],[x,'all the hydrogen is taken to be kept'],[qd(x,p.s),'the hydrogen is divided by the share kept']],nice));
/* route: hydrogen made by current to the kilowatt-hours bought, 52 a kilogram */
T('17·chme13.power','17·chme13','kilograms','kilowatt-hours','the route technique',
  (q,c)=>qf(q.v)<=500&&KWH_r17chme13(qm(q.v,Q(52)))?{}:null,
  ()=>'that is hydrogen made by splitting water with current, and an electrolyser takes about 52 kilowatt-hours for each kilogram: find the energy bought, in kilowatt-hours',
  (p,x)=>qm(x,Q(52)),
  (p,x)=>V_r17chme13(qm(x,Q(52)),[[qm(x,Q(46)),'reforming’s 46 kilowatt-hours a kilogram, in gas, is used'],[qd(x,Q(52)),'the kilograms are divided by the energy per kilogram'],[qm(x,Q(165)),'reforming’s 165 megajoules a kilogram is taken as kilowatt-hours']],KWH_r17chme13));
/* route: current bought to the carbon dioxide made, the carbon of the power */
T('17·chme13.carbon','17·chme13','kilowatt-hours','kilograms','the route technique',
  (q,c)=>{ if(!(qf(q.v)<=50000)) return null; const m=pk([['a mixed grid',Q(2,5),'0.4'],['wind or water',Q(1,50),'0.02']].filter(m=>KG_r17chme13(qm(q.v,m[1])))); return m?{g:m[0],k:m[1],t:m[2]}:null; },
  p=>'that is current bought from '+p.g+', whose power makes about '+p.t+' kg of carbon dioxide for each kilowatt-hour: find the carbon dioxide made, in kilograms',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17chme13(qm(x,p.k),[[qm(x,p.k.p===2?Q(1,50):Q(2,5)),'the other kind of power’s carbon is used'],[qm(x,qm(p.k,Q(1,10))),'the carbon of the power is read ten times too small'],[qm(x,qm(p.k,Q(10))),'the carbon of the power is read ten times too large']],KG_r17chme13));
/* route: methane to the carbon dioxide its carbon makes, 44 kg for each 16 kg */
T('17·chme13.co2','17·chme13','kilograms','kilograms','the route technique',
  (q,c)=>qf(q.v)<=300&&KG_r17chme13(qm(q.v,Q(11,4)))?{}:null,
  ()=>'that is methane fed and burned in a reforming plant, and every carbon atom leaves as carbon dioxide, 44 kg of it for each 16 kg of methane: find the carbon dioxide made, in kilograms',
  (p,x)=>qm(x,Q(11,4)),
  (p,x)=>V_r17chme13(qm(x,Q(11,4)),[[qm(x,Q(4,11)),'the masses are put the wrong way up'],[x,'the carbon dioxide is taken to weigh what the methane did'],[qm(x,Q(11,2)),'two carbon dioxides are counted for each methane, from the two steams']],KG_r17chme13));
//@src
S('17·chme13.s_gas','17·chme13','moles','methane to a reformer',()=>{ const n=pk([100,200,300,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' meters the methane sent from the gas main to a reformer at '+AT()+': '+n.toLocaleString('en-US')+' moles.'}; });
S('17·chme13.s_h2','17·chme13','kilograms','hydrogen wanted',()=>{ const n=pk([10,20,25,50,100]), w=pk(WHO); return {v:Q(n),story:w+' needs hydrogen for a small fuel station at '+AT()+': '+n+' kilograms.'}; });
