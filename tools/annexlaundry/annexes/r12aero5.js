/* 12·aero5 How Does a Piston Aero Engine Cope With Height? (aircraft, rung 12). Techniques: thin-air-power, rich-with-height,
   hottest-exhaust, sea-level-holding, full-boost. Numbers only from the page: 170 kW made in the cylinders, 20 kW of rub, 150 kW at the
   propeller; nearly four fifths of the density at 8000 ft; mix 12 near the sea, fuel each kilogram of air up as one over the root of the
   density ratio; full rich 11 to 1, peak about 15.5, mixes 12.5, 14, 15.5, 17, fuel use the same air over the mix; sea-level holding at
   1000 hPa; greatest squeeze 1.5; outside 595 hPa at 14,000 ft gives 893 hPa. Density shares 36/49, 16/25 and 81/100 are cases, chosen so
   the root is exact (the page's 0.963 over 1.225 has none). */
//@nl
const W_r12aero5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!sm(q)||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* thin-air-power: power made in the cylinders goes with the density, the engine's own rub stays */
nl('12·aero5.power',{cite:'the thin-air-power technique',mk:()=>({d:pick([Q(4,5),Q(3,4),Q(9,10),Q(7,10)]),r:pick([10,15,20])}),
  say:(p,x,nm)=>'an engine without a pump on its intake makes '+nm+' kW in its cylinders at full throttle near the sea and spends '+p.r+' kW turning itself; it climbs to where the air keeps '+qs(p.d)+' of its density: give the power left at the propeller, in kW',
  f:(x,p)=>qpos(x)&&qlt(Q(3*p.r),x)&&qlt(x,Q(800))?qsub(qm(x,p.d),Q(p.r)):null,
  w:(x,p)=>W_r12aero5(qsub(qm(x,p.d),Q(p.r)),[['the rub is shrunk with the density too',qm(qsub(x,Q(p.r)),p.d)],['the rub is forgotten',qm(x,p.d)],['the thinner air is forgotten',qsub(x,Q(p.r))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.d)+' − '+p.r+' = '+r});
/* rich-with-height: the mix, air over fuel, shrinks as the root of the density ratio with the knob untouched */
nl('12·aero5.rich',{cite:'the rich-with-height technique',mk:()=>pick([{d:Q(36,49),s:Q(6,7)},{d:Q(16,25),s:Q(4,5)},{d:Q(81,100),s:Q(9,10)}]),
  say:(p,x,nm)=>'a carburettor gives a mix of '+nm+' kg of air for each kg of fuel near the sea; the plane climbs, the mixture knob untouched, to where the air has '+qs(p.d)+' of its sea-level density: give the new mix, in kg of air for each kg of fuel',
  f:(x,p)=>qpos(x)&&qlt(Q(5),x)&&qlt(x,Q(25))?qm(x,p.s):null,
  w:(x,p)=>W_r12aero5(qm(x,p.s),[['the density ratio is used without its square root',qm(x,p.d)],['the mix is taken to grow leaner, the root turned over',qd(x,p.s)],['the mix is taken to stay as it was',x]]),
  ln:(x,p,r)=>qs(x)+' × √('+qs(p.d)+') = '+qs(x)+' × '+qs(p.s)+' = '+r});
/* sea-level-holding: the squeeze an exhaust pump must give, sea-level intake pressure over the outside pressure */
nl('12·aero5.hold',{cite:'the sea-level-holding technique',mk:()=>({}),
  say:(p,x,nm)=>'the outside air’s pressure is '+nm+' hPa, and an exhaust pump holds the intake at 1000 hPa, as at the sea; give the squeeze it must give',
  f:x=>qpos(x)&&qlt(Q(300),x)&&qlt(x,Q(1000))?qd(Q(1000),x):null,
  w:x=>W_r12aero5(qd(Q(1000),x),[['the ratio is turned over',qd(x,Q(1000))],['only the extra is counted, one less than the squeeze',qsub(qd(Q(1000),x),Q(1))],['the fall is taken as a share of 1000 and added to 1',qsub(Q(2),qd(x,Q(1000)))]]),
  ln:(x,p,r)=>'1000 ÷ '+qs(x)+' = '+r});
/* full-boost: the outside pressure where the spill valve shuts, as a share of the sea-level intake pressure: one over the greatest squeeze */
nl('12·aero5.shut',{cite:'the full-boost technique',mk:()=>({}),
  say:(p,x,nm)=>'an exhaust pump can squeeze at most '+nm+' times with its spill valve shut, and below that it holds the intake at sea-level pressure; give the outside pressure at the full-boost height as a share of that sea-level intake pressure',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(4))?qi(x):null,
  w:x=>W_r12aero5(qi(x),[['the squeeze itself is given, multiplied, not divided',x],['the part the pump makes up is given, not the outside share',qsub(Q(1),qi(x))],['only the extra of the squeeze is taken off',qsub(Q(2),x)],['the squeeze is counted twice, once in the pump and once in the intake',qi(qm(x,x))]]),
  ln:(x,p,r)=>'1 ÷ '+qs(x)+' = '+r});
sd('12·aero5.engine','12·aero5','powers, mixes, pressures and squeezes',()=>pick([pick([120,150,160,170,180,200]),pick([10,11,12,14,15]),pick([500,600,625,750,800,875,900]),pick([Q(5,4),Q(4,3),Q(3,2),Q(2),Q(8,5)])]));
//@st
const SI_r12aero5=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<(lo==null?-9:lo)||E>(hi==null?9:hi)) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r12aero5=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r12aero5(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r12aero5=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12aero5(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const L_r12aero5=[0,-3,0];
/* hottest-exhaust: fuel burned full rich (11 to 1) to the fuel burned at a leaner mix, the same air over the mix */
const F_r12aero5_lean=(p,x)=>qm(x,qd(Q(11),p.m)),
  W_r12aero5_lean=(p,x)=>V_r12aero5(F_r12aero5_lean(p,x),[[qm(x,qd(p.m,Q(11))),'the ratio of the mixes is turned over'],[qm(x,qd(qa(p.m,Q(-11)),p.m)),'the fuel saved is given, not the fuel burned'],[x,'the fuel is taken to stay the same whatever the mix'],[qd(x,p.m),'the full-rich mix of 11 is left out'],[qm(x,qd(Q(11),qa(p.m,Q(1)))),'the mix is read one row lean of the one set']],L_r12aero5);
T('12·aero5.lean','12·aero5','litres','litres','the hottest-exhaust technique',
  q=>{ const m=pk([Q(25,2),Q(14),Q(31,2),Q(17),Q(15)].filter(m=>{ const p={m}; return OK_r12aero5(F_r12aero5_lean(p,q.v),L_r12aero5)&&W_r12aero5_lean(p,q.v).length>=2; })); return m?{m}:null; },
  p=>'that is the fuel a piston aero engine burns full rich, at a mix of 11 kg of air for each kg of fuel; leaned at cruise to a mix of '+qs(p.m)+' to 1 with the same air each second, the fuel goes as one over the mix: find the fuel it burns in litres',
  F_r12aero5_lean,W_r12aero5_lean);
/* full-boost: the outside pressure above the full-boost height to the intake pressure, outside times the pump's greatest squeeze */
T('12·aero5.boost','12·aero5','hectopascals','hectopascals','the full-boost technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<150) return null; const s=pk([Q(3,2),Q(2),Q(5,4),Q(4,3)].filter(s=>{ const r=qm(q.v,s); return qf(r)<1000&&OK_r12aero5(r); })); return s?{s}:null; },
  p=>'that is the outside air’s pressure high above the full-boost height of an engine whose exhaust pump squeezes at most '+qs(p.s)+' times, its spill valve fully shut: find the pressure in the intake pipe in hectopascals',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r12aero5(qm(x,p.s),[[qd(x,p.s),'the outside pressure is divided by the squeeze'],[Q(1000),'the intake is taken to hold sea-level pressure still'],[x,'the pump is forgotten'],[qa(x,p.s),'the squeeze is added']]));
//@src
S('12·aero5.s_fuel','12·aero5','litres','fuel burned full rich',()=>{ const n=pk([28,30,34,50,56,62,75]), w=pk(WHO); return {v:Q(n),story:w+' flies a light plane out of '+AT()+' with the mixture knob full in: in an hour it burns '+n+' litres of fuel.'}; });
S('12·aero5.s_high','12·aero5','hectopascals','the outside air high up',()=>{ const n=pk([400,450,500,595,600]), w=pk(WHO); return {v:Q(n),story:w+' climbs a pumped engine plane far above '+AT()+' to where the outside air’s pressure is '+n+' hectopascals.'}; });
