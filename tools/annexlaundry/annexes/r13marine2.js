/* 13·marine2 How Is the Air Kept Fit to Breathe in a Sealed Hull? (boats and ships, rung 13). Techniques: air-budget, scrubber,
   oxygen-making, trace-gas, breathing-mast, air-free drive, diving-engine. Numbers only from the page: a crew of 40 in 2,000 m³ of
   free air, 21.8 m³ of carbon dioxide a day, a 0.5% limit; scrubber at 0.4% catching 0.9 on a pass; lithium hydroxide 1.09 kg a
   person a day; four moles of electrons and two of water (18 g a mole) for each mole of oxygen; fifty cells in a stack; two moles of
   electrons a mole of hydrogen; an engine burning 0.2 kg a kWh with thirty times that of air; a 100 mbar trip at 0.7 mbar a second;
   oxygen 32 g a mole, a quarter of the moles of electrons; a long tube needs twice a ball's wall, push × radius ÷ strength.
   Other crews, volumes, limits, pushes and strengths are made-up cases of the same rules. No new units.
   No link: the foam for the diving engine's housing (0.335 kg a litre lift) gives no exact amounts worth walking. */
//@nl
const D_r13marine2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!qpos(q)||!sm(q)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r13marine2=v=>v&&qpos(v)&&v.p<=999&&v.q<=12?v:null;
/* breathing-mast: the trip setting over the rate the hull's push falls is how long the engines may run on the hull's air */
nl('13·marine2.trip',{cite:'the breathing-mast technique',mk:()=>({r:pick([Q(7,10),Q(1,2),Q(1),Q(2),Q(4,5)])}),
  say:(p,x,nm)=>'a boat’s breathing mast is shut by a wave, and with the engines drawing on the hull’s air its push falls '+qs(p.r)+' millibars a second; the engines trip when it has fallen '+nm+' millibars: give how many seconds they run',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<=400?R_r13marine2(qd(x,p.r)):null; },
  w:(x,p)=>D_r13marine2(qd(x,p.r),[['the trip is multiplied by the rate',qm(x,p.r)],['the push is taken to fall a millibar a second',x],['the trip is halved, as if the push fell from both ends',qd(qd(x,p.r),Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.r)+' = '+r});
/* air-budget: a gas made each day, as a volume, to the climb of its share, volume over the free air, in percent */
nl('13·marine2.climb',{cite:'the air-budget technique',mk:()=>({A:pick([1000,500,1200,600,2000])}),
  say:(p,x,nm)=>'a sealed hull holds '+p.A.toLocaleString('en-US')+' m³ of free air and its crew breathe out '+nm+' m³ of carbon dioxide a day; the share climbs at the volume made over the free air: give the climb in a day, in percent',
  f:(x,p)=>{ const n=wh(x); return n&&n<=200?R_r13marine2(Q(100*n,p.A)):null; },
  w:(x,p)=>{ const n=wh(x); return D_r13marine2(Q(100*n,p.A),[['the day’s climb is cut into hours',Q(100*n,24*p.A)],['one place too many is put in the percent',Q(1000*n,p.A)],['the free air is taken as twice the hull’s',Q(50*n,p.A)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.A+' × 100 = '+r});
sd('13·marine2.counts','13·marine2','millibars and cubic metres',()=>pick([pick([35,50,70,100,140]),pick([10,12,20,24,30,36])]));
//@st
const F_r13marine2=a=>a.p/a.q, SB_r13marine2=(a,b)=>qa(a,qn(b)), DS_r13marine2=a=>String(+(a.p/a.q).toFixed(4));
const OK_r13marine2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isSafeInteger(v.p)||!Number.isSafeInteger(v.q)) return false; const B={metres:[-9,3],grams:[-6,3],seconds:[-9,0],hertz:[0,9],ohms:[-3,9],volts:[-9,9],amps:[-9,9],pascals:[-3,9],litres:[-3,0],watts:[-9,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r13marine2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13marine2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r13marine2=(r,u,c)=>OK_r13marine2(r,u)&&V_r13marine2(r,u,c).length>=2;
const W_r13marine2=(id,inU,outU,cite,cases,gate,say,R,W,two,extra)=>T(id,'13·marine2',inU,outU,cite,
  two?(q,c)=>{ if(!gate(F_r13marine2(q.v))) return null; const k=pk(cases.filter(p=>G_r13marine2(R(p,q.v),outU,W(p,q.v)))); return k||null; }
     :q=>{ if(!gate(F_r13marine2(q.v))) return null; const k=pk(cases.filter(p=>G_r13marine2(R(p,q.v),outU,W(p,q.v)))); return k||null; },
  say,(p,x)=>R(p,x),(p,x)=>V_r13marine2(R(p,x),outU,W(p,x)),extra);
/* air-budget: a gas made each day, as a volume, to the hours to a limit, gap × free air ÷ volume a day × 24 */
W_r13marine2('13·marine2.limit','cubic metres','hours','the air-budget technique',
  [{A:2000,g:Q(1,2)},{A:2000,g:Q(1)},{A:1000,g:Q(1,2)},{A:1500,g:Q(1)},{A:4000,g:Q(1,4)},{A:3000,g:Q(1,2)},{A:1200,g:Q(1)}],v=>v>=1&&v<=200,
  p=>'that is the carbon dioxide a crew breathe out in a day, as a volume at the hull’s conditions, with the scrubbers off, in a hull of '+p.A.toLocaleString('en-US')+' m³ of free air; its share climbs at the volume over the free air, and the gap to the limit is '+qs(p.g)+' percent of the air: find how long until it reaches the limit, in hours',
  (p,x)=>qd(qm(qm(p.g,Q(p.A,100)),Q(24)),x),
  (p,x)=>[[qd(qm(p.g,Q(p.A,100)),x),'the time is left in days'],[qd(qm(qm(p.g,Q(p.A)),Q(24)),x),'the percent is not turned into a share'],[qd(qm(x,Q(24*100)),qm(p.g,Q(p.A))),'the rate is put over the gap, not the gap over the rate']],1);
/* scrubber: the gas made to the air flow, made ÷ (share wanted × catch on one pass) */
W_r13marine2('13·marine2.flow','cubic metres','cubic metres','the scrubber technique',
  [{s:Q(1,250),k:Q(9,10),t:'0.4'},{s:Q(1,200),k:Q(9,10),t:'0.5'},{s:Q(1,500),k:Q(4,5),t:'0.2'},{s:Q(1,250),k:Q(3,4),t:'0.4'},{s:Q(1,100),k:Q(4,5),t:'1'},{s:Q(1,200),k:Q(1,2),t:'0.5'}],v=>v>0.01&&v<=100,
  p=>'that is the carbon dioxide a crew make in an hour, as a volume; a scrubber catches '+DS_r13marine2(p.k)+' of the gas in the air passing it, and the share is to settle at '+p.t+' percent, where what it takes out matches what is made: find the air flow through the scrubber, in cubic metres an hour',
  (p,x)=>qd(x,qm(p.s,p.k)),
  (p,x)=>[[qd(x,p.k),'the rate made is divided by the catch alone, the share left out'],[qd(x,p.s),'the catch is left out'],[qm(x,qm(p.s,p.k)),'the rate is multiplied by the share and the catch']],1);
/* scrubber: canisters for a small submersible, crew × days × 1.09 kg */
W_r13marine2('13·marine2.lioh','days','kilograms','the scrubber technique',
  [{n:3},{n:2},{n:4},{n:5},{n:10},{n:6},{n:20},{n:5},{n:10}],v=>v>=1&&v<=100&&Number.isInteger(v),
  p=>'that is how long a small submersible with a crew of '+p.n+' may stay down, breathing through canisters of lithium hydroxide used once, 1.09 kg a person a day: find the lithium hydroxide aboard, in kilograms',
  (p,x)=>qm(qm(x,Q(p.n)),Q(109,100)),
  (p,x)=>[[qm(x,Q(109,100)),'one person is counted, not the crew'],[qm(qm(x,Q(p.n)),Q(1)),'the 1.09 kg is taken as 1 kg'],[qm(qa(x,Q(p.n)),Q(109,100)),'the crew and the days are added, not multiplied']]);
/* oxygen-making: moles of oxygen to moles of electrons, four each */
W_r13marine2('13·marine2.elec','moles','moles of electrons','the oxygen-making technique',
  [{}],v=>v>=1&&v<=5000,
  ()=>'that is the oxygen a crew need, made from water by passing a current; each molecule of oxygen takes four electrons: find the electrons it takes, in moles of electrons',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>[[qm(x,Q(2)),'two electrons are taken for each molecule, as for hydrogen'],[x,'one electron is taken for each molecule'],[qd(x,Q(4)),'the moles are divided by four']]);
/* oxygen-making: moles of oxygen to the water used, two moles of water of 18 g each */
W_r13marine2('13·marine2.water','moles','grams','the oxygen-making technique',
  [{}],v=>v>=1&&v<=5000,
  ()=>'that is the oxygen made in a day by splitting pure water; each mole of oxygen takes two moles of water, 18 grams a mole: find the water used, in grams',
  (p,x)=>qm(x,Q(36)),
  (p,x)=>[[qm(x,Q(18)),'one mole of water is taken for each mole of oxygen'],[qm(x,Q(32)),'the oxygen’s own 32 grams a mole is used'],[qm(x,Q(9)),'half a mole of water is taken for each mole of oxygen']]);
/* oxygen-making: the current for one cell to the current through a stack in series, shared by the cells */
W_r13marine2('13·marine2.stack','amps','amps','the oxygen-making technique',
  [{n:50},{n:40},{n:20},{n:25},{n:100},{n:10}],v=>v>=50&&v<=100000,
  p=>'that is the current one cell alone would need to make a crew’s oxygen; '+p.n+' cells are stacked so the same current passes through each in turn, and each makes its own share: find the current through the stack, in amps',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>[[qm(x,Q(p.n)),'the cells are taken to need a current each, added up'],[x,'the stack is taken to need the full current'],[qd(x,Q(2*p.n)),'the current is halved again for the two plates of each cell']]);
/* trace-gas: moles of electrons going into gas to moles of hydrogen, two each */
W_r13marine2('13·marine2.h2','moles of electrons','moles','the trace-gas technique',
  [{}],v=>v>=2&&v<=20000,
  ()=>'those are moles of electrons going into making gas, not charge, as lead batteries near the end of a charge; each mole of hydrogen takes two moles of electrons: find the hydrogen given off, in moles',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>[[qm(x,Q(2)),'the electrons are multiplied by two'],[qd(x,Q(4)),'four electrons are taken, as for oxygen'],[x,'one electron is taken for each molecule']]);
/* breathing-mast: an engine's power to the air it draws in an hour, power × fuel a kWh × air-to-fuel ratio */
W_r13marine2('13·marine2.mast','kilowatts','kilograms','the breathing-mast technique',
  [{f:Q(1,5),r:30},{f:Q(1,5),r:25},{f:Q(1,4),r:30},{f:Q(1,5),r:20}],v=>v>=10&&v<=20000,
  p=>'that is the power of a diesel run through a boat’s breathing mast; it burns '+DS_r13marine2(p.f)+' kg of fuel for each kilowatt hour with '+p.r+' times that mass of air: find the air it draws in an hour, in kilograms',
  (p,x)=>qm(qm(x,p.f),Q(p.r)),
  (p,x)=>[[qm(x,p.f),'the fuel is given, not the air'],[qm(x,Q(p.r)),'the fuel a kilowatt hour is left out'],[qd(qm(x,p.f),Q(p.r)),'the fuel is divided by the ratio']]);
/* air-free drive: moles of electrons from a fuel cell to the oxygen it uses, a quarter of them as moles of 32 g */
W_r13marine2('13·marine2.cell','moles of electrons','grams','the air-free drive technique',
  [{}],v=>v>=1&&v<=20000,
  ()=>'those are moles of electrons a fuel cell gives, joining stored oxygen and hydrogen; a quarter of them is the moles of oxygen used, 32 grams a mole: find the oxygen used, in grams',
  (p,x)=>qm(x,Q(8)),
  (p,x)=>[[qm(x,Q(32)),'one electron is taken for each molecule of oxygen'],[qm(x,Q(16)),'two electrons are taken for each molecule, as for hydrogen'],[qd(x,Q(4)),'the moles of oxygen are given as grams']]);
/* diving-engine: a tube's radius to its wall, push × radius ÷ strength */
W_r13marine2('13·marine2.wall','metres','millimetres','the diving-engine technique',
  [{p:10,s:500},{p:12,s:600},{p:8,s:800},{p:15,s:500},{p:14,s:700},{p:9,s:600}],v=>v>=0.05&&v<=3,
  p=>'that is the radius of a long round tube with domed ends housing a deep craft’s engine; the sea pushes '+p.p+' megapascals on it at the deepest dive and its metal is worked to '+p.s+' megapascals; a long tube carries twice a ball’s squeeze, so its wall is the push times the radius over the strength: find the wall, in millimetres',
  (p,x)=>qm(x,Q(1000*p.p,p.s)),
  (p,x)=>[[qm(x,Q(500*p.p,p.s)),'a ball’s wall is used for the tube'],[qm(x,Q(2000*p.p,p.s)),'the diameter is used, not the radius'],[qm(x,Q(p.p,p.s)),'the wall is left in metres']]);
//@src
S('13·marine2.s_dive','13·marine2','days','a submersible’s time down',()=>{ const n=pk([2,4,5,10,15,20]), w=pk(WHO); return {v:Q(n),story:w+' plans a dive in a small submersible at '+AT()+' with air for '+n+' days down.'}; });
S('13·marine2.s_co2','13·marine2','cubic metres','carbon dioxide breathed out',()=>{ const n=pk([10,16,20,22,24,30,40]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' the carbon dioxide a submarine’s crew breathe out in a day, as a volume: '+n+' cubic metres.'}; });
S('13·marine2.s_o2','13·marine2','moles','oxygen a crew needs',()=>{ const n=pk([250,500,700,1000,1050,1200]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' the oxygen a crew needs in a day: '+n.toLocaleString('en-US')+' moles.'}; });
S('13·marine2.s_engine','13·marine2','kilowatts','a boat’s diesel',()=>{ const n=pk([250,500,800,1000,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' reads the rating of a boat’s diesel at '+AT()+': '+n.toLocaleString('en-US')+' kilowatts.'}; });
