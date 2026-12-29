/* 28·chem2 Which Way Will a Reaction Go When Heat Says One Thing and Disorder Another? (chemistry, rung 28). Techniques:
   heat-is-not-enough, least-stable-first, ring-opening, step-chain, mineral-thermometer, trapped-sample, yield-speed, per-tonne,
   argon-dilution.
   Numbers from the page: a chain of steps beats no engine, at best 1 − T_c/T_h; per tonne of ammonia at least 178 kg hydrogen and
   822 kg nitrogen, of sulfuric acid 327 kg sulfur, 489 kg oxygen and 184 kg water, of nitric acid 270 kg ammonia; the loop carries the
   fresh feed over the share turned per pass (15%); an unreactive gas entering at a share a and held at b is let go at a/b of the
   fresh feed (0.3% and 10%); p_CO = 2/(2 + argon per O₂) (3 : 1 and 1 : 3); 2 × 27/(3 × 16) = 1.125 kg aluminium a kilogram of
   oxygen. The cold side at 300 K, the other shares and the plant's feeds are made-up cases.
   No link: the turning temperatures, ring counts and mineral warmths go through ln K and e, not exact here; the least-stable hill
   ratio 0.7³ × 1.5² and the brine's 2.7 mol/kg come out only as roundings. */
//@nl
const W_r28chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r28chem2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* step-chain: the hydrogen's work over the hot heat is at most 1 − T_c/T_h, the cold side at 300 K */
nl('28·chem2.best',{cite:'the step-chain technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain of steps splits water with its hot step at '+nm+' K and its cold step at 300 K; it is a heat engine, so give the most the hydrogen’s work can be as a share of the heat taken in hot',
  f:x=>{ const n=wh(x); return n&&n>300&&n<=3000?G_r28chem2(qsub(Q(1),qd(Q(300),x))):null; },
  w:x=>W_r28chem2(qsub(Q(1),qd(Q(300),x)),[['the share lost as cold heat is given',qd(Q(300),x)],['the temperatures are put the other way up',qd(qsub(x,Q(300)),Q(300))],['the warmths are taken in degrees Celsius',qsub(Q(1),qd(Q(27),qsub(x,Q(273))))],['enough steps are taken to beat the engine, giving all of it',Q(1)]]),
  ln:(x,p,r)=>'1 − T_c ÷ T_h = 1 − 300 ÷ '+qs(x)+' = '+r});
/* argon-dilution: each O₂ makes two CO, so with r argon to each O₂ the CO's share of the gas is 2/(2 + r) */
nl('28·chem2.dilute',{cite:'the argon-dilution technique',mk:()=>({}),
  say:(p,x,nm)=>'a stainless steel melt is blown with oxygen mixed with argon, '+nm+' moles of argon to each mole of O₂, and each O₂ burns carbon to two CO; give the pressure of carbon monoxide in the gas, in bar at one bar in all',
  f:x=>x.p>0?G_r28chem2(qd(Q(2),qa(Q(2),x))):null,
  w:x=>W_r28chem2(qd(Q(2),qa(Q(2),x)),[['each O₂ is taken to make one CO',qi(qa(Q(1),x))],['the argon’s share is given',qd(x,qa(Q(2),x))],['the oxygen is counted in the gas as well as the CO',qd(Q(2),qa(Q(3),x))],['the argon is left out',Q(1)]]),
  ln:(x,p,r)=>'p_CO = 2 ÷ (2 + '+qs(x)+') = '+r});
sd('28·chem2.inputs','28·chem2','hot temperatures and argon shares',()=>pick([600,900,1100,1200,1500,1800,Q(1,3),1,2,3,Q(1,2)]));
//@st
const S4_r28chem2=v=>{ const f=qf(v); return f>=0.001&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const V_r28chem2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!S4_r28chem2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const RAW_r28chem2=[['ammonia','hydrogen',178,'nitrogen',822],['ammonia','nitrogen',822,'hydrogen',178],['sulfuric acid','sulfur',327,'oxygen',489],['sulfuric acid','water',184,'sulfur',327],['nitric acid','ammonia',270,'oxygen',1016]];
/* per-tonne: tonnes of product to the least kilograms of one raw material, from the balanced equation */
T('28·chem2.raw','28·chem2','tonnes','kilograms','the per-tonne technique',
  q=>{ const c=pk(RAW_r28chem2.filter(c=>{ const v=qm(q.v,Q(c[2])); return (!q.sub||q.sub===c[0])&&nice(v)&&S4_r28chem2(v)&&qf(v)<1000; })); return c?{pr:c[0],raw:c[1],k:c[2],o:c[3],ok:c[4]}:null; },
  p=>'that is how much '+p.pr+' a plant makes; by its balanced equations a tonne of it takes at least '+p.k+' kg of '+p.raw+' and '+p.ok.toLocaleString('en-US')+' kg of '+p.o+': find the least '+p.raw+' it takes, in kilograms',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r28chem2(qm(x,Q(p.k)),[[qm(x,Q(p.ok)),'the other raw material’s figure is read'],[qm(x,Q(1000-p.k)),'the rest of the tonne is taken'],[qm(x,Q(p.k,10)),'a tonne is taken as 100 kg'],[Q(p.k),'one tonne’s figure is given whatever the amount']]));
/* per-tonne: the fresh feed to the feed the loop carries, fresh over the share turned each pass */
T('28·chem2.loop','28·chem2','tonnes','tonnes','the per-tonne technique',
  q=>{ const c=pk([[Q(3,20),'15%'],[Q(1,4),'25%'],[Q(1,5),'20%'],[Q(1,10),'10%']].filter(c=>{ const v=qd(q.v,c[0]); return nice(v)&&S4_r28chem2(v)&&qf(v)<=5000; })); return c?{s:c[0],t:c[1]}:null; },
  p=>'that is a plant’s fresh feed; each pass over the catalyst turns only '+p.t+' of what it is fed into product, and the rest is sent back round the loop: find what the loop carries, in tonnes',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r28chem2(qd(x,p.s),[[qm(x,p.s),'the feed is multiplied by the share turned'],[qd(x,qa(Q(1),qn(p.s))),'the share left unturned is divided into the feed'],[qa(x,qm(x,p.s)),'the share turned is added to the feed'],[x,'the loop is taken to carry only the fresh feed']]));
/* per-tonne: the fresh feed to the gas let go, a/b of it for an unreactive gas entering at a share a and held at b */
T('28·chem2.purge','28·chem2','tonnes','tonnes','the per-tonne technique',
  q=>{ const c=pk([[Q(3,1000),Q(1,10),'0.3%','10%'],[Q(1,200),Q(1,10),'0.5%','10%'],[Q(3,1000),Q(3,50),'0.3%','6%'],[Q(1,100),Q(1,5),'1%','20%']].filter(c=>{ const v=qm(q.v,qd(c[0],c[1])); return nice(v)&&S4_r28chem2(v); })); return c?{a:c[0],b:c[1],ta:c[2],tb:c[3]}:null; },
  p=>'that is the fresh feed of an ammonia plant’s loop; argon, which never reacts, is '+p.ta+' of it and is held at '+p.tb+' of the loop, so argon in must equal argon out with the gas let go: find the gas let go, in tonnes',
  (p,x)=>qm(x,qd(p.a,p.b)),
  (p,x)=>V_r28chem2(qm(x,qd(p.a,p.b)),[[qm(x,p.a),'only the argon in the feed is let go'],[qm(x,qd(p.b,p.a)),'the shares are put the other way up'],[qm(x,p.b),'the loop’s share is taken of the fresh feed']]));
/* argon-dilution: kilograms of dissolved oxygen to the aluminium that takes it, 2 × 27 ÷ (3 × 16) = 9/8 a kilogram */
T('28·chem2.deox','28·chem2','kilograms','kilograms','the argon-dilution technique',
  q=>{ const v=qm(q.v,Q(9,8)); return nice(v)&&S4_r28chem2(v)&&qf(q.v)<=800?{}:null; },
  ()=>'that is the oxygen left dissolved in a steel melt; aluminium takes it as 2Al + 3O → Al₂O₃, with aluminium 27 and oxygen 16 to the mole: find the least aluminium to add, in kilograms',
  (p,x)=>qm(x,Q(9,8)),
  (p,x)=>V_r28chem2(qm(x,Q(9,8)),[[qm(x,Q(8,9)),'the masses are put the other way up'],[qm(x,Q(27,16)),'one aluminium is taken for each oxygen'],[qm(x,Q(9,4)),'the 2 and 3 are both put on top'],[x,'a kilogram of aluminium is taken for each kilogram of oxygen']]));
//@src
S('28·chem2.s_batch','28·chem2','tonnes','a small plant’s output',()=>{ const n=pk([1,2,3,4,5]), s=pk(['ammonia','sulfuric acid','nitric acid']), w=pk(WHO); return {v:Q(n),sub:s,story:w+' runs a small pilot plant at '+AT()+' that makes '+n+' tonne'+(n===1?'':'s')+' of '+s+' a day.'}; });
S('28·chem2.s_feed','28·chem2','tonnes','a plant’s fresh feed',()=>{ const n=pk([3,6,9,12,15,30]), w=pk(WHO); return {v:Q(n),story:w+' logs the fresh gas fed to an ammonia plant’s loop at '+AT()+' in one hour: '+n+' tonnes.'}; });
S('28·chem2.s_oxy','28·chem2','kilograms','oxygen in a melt',()=>{ const n=pk([4,8,12,16,24]), w=pk(WHO); return {v:Q(n),story:w+' reads the oxygen dissolved in a heat of stainless steel at '+AT()+': '+n+' kilograms in the whole melt.'}; });
