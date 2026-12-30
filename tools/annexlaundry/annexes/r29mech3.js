/* 29·mech3 How Does a Power Station Squeeze Out More Work? (mechanical, rung 29). Techniques: table, work-worth, circulation,
   work-weight, precooling.
   Numbers from the page: work worth of heat Q at T is Q(1 − T₀/T), the gas at 1800 K and the surroundings at 300 K; work lost is T₀
   times the entropy made (300 × 0.604 ≈ 181 kJ); the circulation ratio is one over the exit dryness (0.2 gives 5); 30 units of
   electricity and 55 of heat weighted 0.22 (0.40 at 200 °C) share the fuel; cooling lets in about 12 kg of air per kg of hydrogen,
   where burning needs about 34. Other hot temperatures, dryness values and weights are made-up cases.
   No link: the table technique's rows carry four decimals (191.8 + 0.793 × 2392.1), so no reading of it comes out short and exact;
   the circulation push (ρ_water − ρ_riser) g h runs on g = 9.81 and the table's densities, never short and exact either. */
//@nl
const W_r29mech3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r29mech3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* work-worth: the work lost in a part is T₀ times the entropy it makes */
nl('29·mech3.lost',{cite:'the work-worth technique',mk:()=>({t:pick([300,300,280])}),
  say:(p,x,nm)=>'a part of a plant makes '+nm+' kilojoules a kelvin of entropy, with the surroundings at '+p.t+' K as the cold room; give the work worth it destroys, in kilojoules',
  f:(x,p)=>x.p>0?G_r29mech3(qm(x,Q(p.t))):null,
  w:(x,p)=>W_r29mech3(qm(x,Q(p.t)),[['the entropy is divided by T₀, not multiplied',qd(x,Q(p.t))],['the surroundings are read in degrees Celsius',qm(x,Q(p.t-273))],['the entropy made is taken as the work lost',x]]),
  ln:(x,p,r)=>'lost = T₀ × entropy made = '+p.t+' × '+qs(x)+' = '+r});
/* circulation: the circulation ratio is one over the exit dryness */
nl('29·mech3.ratio',{cite:'the circulation technique',mk:()=>({}),
  say:(p,x,nm)=>'water leaves a boiler’s risers with dryness '+nm+', the share of its mass that is steam; give the circulation ratio, the kilograms of water that go round for each kilogram of steam made',
  f:x=>x.p>0&&x.p<x.q?G_r29mech3(qd(Q(1),x)):null,
  w:x=>W_r29mech3(qd(Q(1),x),[['the dryness itself is given',x],['the water left over, 1 − x, is put over the steam',qd(qa(Q(1),qn(x)),x)],['the water left over is given',qa(Q(1),qn(x))],['one over the water left over is given',qd(Q(1),qa(Q(1),qn(x)))]]),
  ln:(x,p,r)=>'ratio = 1 ÷ '+qs(x)+' = '+r});
/* work-weight: electricity's share of the fuel, its units over electricity plus heat weighted by its work weight */
nl('29·mech3.share',{cite:'the work-weight technique',mk:()=>pick([{e:30,k:Q(1,5),ks:'0.2'},{e:20,k:Q(2,5),ks:'0.4'},{e:30,k:Q(1,4),ks:'0.25'},{e:40,k:Q(1,5),ks:'0.2'}]),
  say:(p,x,nm)=>'a plant makes '+p.e+' units of electricity and '+nm+' units of heat from each 100 units of fuel, and its heat has a work weight of '+p.ks+'; give the share of the fuel charged to the electricity',
  f:(x,p)=>x.p>0&&x.p<=(100-p.e)*x.q?G_r29mech3(qd(Q(p.e),qa(Q(p.e),qm(x,p.k)))):null,
  w:(x,p)=>W_r29mech3(qd(Q(p.e),qa(Q(p.e),qm(x,p.k))),[['the fuel is shared by energy, unweighted',qd(Q(p.e),qa(Q(p.e),x))],['the heat’s share is given',qd(qm(x,p.k),qa(Q(p.e),qm(x,p.k)))],['the electricity is weighted too',qd(qm(Q(p.e),p.k),qa(qm(Q(p.e),p.k),qm(x,p.k)))]]),
  ln:(x,p,r)=>p.e+' ÷ ('+p.e+' + '+qs(x)+' × '+p.ks+') = '+r});
sd('29·mech3.amounts','29·mech3','entropies, dryness values and heat units',()=>pick([Q(1,2),Q(1,5),Q(1,10),Q(1,4),1,2,25,50,75]));
//@st
const S4_r29mech3=v=>{ const f=qf(v); return f>0&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const V_r29mech3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* work-worth: kilojoules of heat at T to the most work they could give with the surroundings at 300 K */
T('29·mech3.worth','29·mech3','kilojoules of heat','kilojoules of work','the work-worth technique',
  q=>{ const T0=pk([1800,1200,900,600,1500].filter(T=>{ const v=qm(q.v,Q(T-300,T)); return nice(v)&&S4_r29mech3(v); })); return T0?{T:T0}:null; },
  p=>'that is heat given up at '+p.T.toLocaleString('en-US')+' K, with the surroundings at 300 K as the cold room; its work worth, the most work it could give, is Q(1 − T₀/T): find it in kilojoules',
  (p,x)=>qm(x,Q(p.T-300,p.T)),
  (p,x)=>V_r29mech3(qm(x,Q(p.T-300,p.T)),[[x,'heat is booked as energy, all of it worth work'],[qm(x,Q(300,p.T)),'the share T₀/T is taken, what must be thrown away'],[qm(x,Q(p.T-300,p.T+300)),'the gap is shared over the sum of the temperatures']]));
/* circulation: kilograms of water sent round a boiler loop to the kilograms of steam it makes, times the exit dryness */
T('29·mech3.steam','29·mech3','kilograms','kilograms','the circulation technique',
  q=>{ const r=pk([4,5,8,10].filter(r=>{ const v=qd(q.v,Q(r)); return nice(v)&&S4_r29mech3(v); })); return r?{r}:null; },
  p=>'that is the water sent round a boiler’s loop of downcomers and risers, with a circulation ratio of '+p.r+' kilograms of water round for each kilogram of steam made: find the steam made, in kilograms',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V_r29mech3(qd(x,Q(p.r)),[[qm(x,Q(p.r)),'the water is multiplied by the ratio'],[qd(qm(x,Q(p.r-1)),Q(p.r)),'the water still liquid is given'],[qd(x,Q(p.r+1)),'the steam is counted as well as the water round']]));
/* circulation, read on: steam made to the heat that boiled it, 1317 kJ for each kilogram at 100 bar */
T('29·mech3.boil','29·mech3','kilograms','kilojoules of heat','the circulation technique',
  q=>{ const v=qm(q.v,Q(1317)); return nice(v)&&S4_r29mech3(v)&&qf(v)<=9999?{}:null; },
  ()=>'that is the mass of steam a boiler tube makes from water already at its boiling point, at 100 bar, where boiling takes about 1317 kilojoules for each kilogram: find the heat it took, in kilojoules',
  (p,x)=>qm(x,Q(1317)),
  (p,x)=>V_r29mech3(qm(x,Q(1317)),[[qd(x,Q(1317)),'the steam is divided by the heat to boil it'],[qm(x,Q(2392)),'the boiling heat at the condenser’s 0.1 bar is used'],[qm(x,Q(3375)),'the whole heat held by the steam leaving the boiler is used']]));
/* precooling: kilograms of hydrogen to the most kilograms of air its cold can cool, about 12 to 1 */
T('29·mech3.cool','29·mech3','kilograms','kilograms','the precooling technique',
  q=>{ const v=qm(q.v,Q(12)); return nice(v)&&S4_r29mech3(v)&&qf(q.v)<=50?{}:null; },
  ()=>'that is the liquid hydrogen an air-breathing engine burns, at five times the speed of sound; warmed to 1000 K it soaks up about 14 megajoules a kilogram, while each kilogram of rammed air must shed about 1.18, so the cold lets in about 12 kilograms of air for each kilogram of hydrogen: find the most air, in kilograms',
  (p,x)=>qm(x,Q(12)),
  (p,x)=>V_r29mech3(qm(x,Q(12)),[[qm(x,Q(34)),'the air that burning needs is taken, not what the cold allows'],[qm(x,Q(14)),'the hydrogen’s 14 megajoules are read as kilograms of air'],[qd(x,Q(12)),'the hydrogen is divided by 12']]));
//@src
S('29·mech3.s_loop','29·mech3','kilograms','water round a boiler tube',()=>{ const n=pk([4,5,8,10,20,40]), w=pk(WHO); return {v:Q(n),story:w+' weighs the water that falls through one downcomer of a boiler in one second at '+AT()+': '+n+' kilograms.'}; });
S('29·mech3.s_flame','29·mech3','kilojoules of heat','heat from a flame',()=>{ const n=pk([600,900,1200,1800,3600]), w=pk(WHO); return {v:Q(n),story:w+' books the heat a boiler takes from its burning gas at '+AT()+': '+n.toLocaleString('en-US')+' kilojoules for each kilogram of steam.'}; });
