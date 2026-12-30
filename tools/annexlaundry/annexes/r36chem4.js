/* 36·chem4 Can Light Be Turned Straight Into Fuel or Current? (chemistry, rung 36). Techniques: water-splitting, dye-cell, light-pump,
   two-colour, light-curve.
   Numbers only from the page: 1240/λ electronvolts a photon against water’s 1.23 eV; shares handed in and collected (0.9 and 0.9);
   0.7 V with no load and V × I a ceiling, the hump’s working point below it (84%, 36·elec); a proton worth about 24 kJ a mole against
   the 50 kJ ATP coin, 3 protons, 64% of photons bending the retinal; red 40, far-red 5, both 65, a ratio of together over the sum;
   the break-even light R_dP_max/(α(P_max − R_d)) with α = 0.05, P_max = 20, R_d = 1. Other shares, voltages, rates and leaves are cases.
   No link: the sunlight-to-hydrogen share (j × 1.23 V over 100 mW) and the hydrogen made (I t/(2 × 96,500)) never come out exact
   with small denominators; the edges straddling water’s levels is a yes or no, not an amount. */
//@nl
const W_r36chem4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* dye-cell: electrons reaching the circuit = photons taken × share handed in × share collected */
nl('36·chem4.dye',{cite:'the dye-cell technique',mk:()=>({h:pick([Q(9,10),Q(4,5),Q(3,4)]),c:pick([Q(9,10),Q(4,5),Q(1,2)])}),
  say:(p,x,nm)=>'a cell coloured by a dye takes '+nm+' photons; a share '+qs(p.h)+' of them hand an electron into the oxide, and a share '+qs(p.c)+' of those electrons is collected: give the electrons that reach the circuit',
  f:(x,p)=>x&&x.p>0?qm(x,qm(p.h,p.c)):null,
  w:(x,p)=>W_r36chem4(qm(x,qm(p.h,p.c)),[['the share collected is forgotten',qm(x,p.h)],['every photon is taken to give an electron',x],['the two shares are averaged, not multiplied',qm(x,qd(qa(p.h,p.c),Q(2)))],['the share handed in is forgotten',qm(x,p.c)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.h)+' × '+qs(p.c)+' = '+r});
/* light-pump: the whole number of protons whose worth covers the 50 kJ ATP coin */
const CE_r36chem4=x=>Math.ceil(50*x.q/x.p-1e-9);
nl('36·chem4.pump',{cite:'the light-pump technique',mk:()=>({}),
  say:(p,x,nm)=>'a proton pushed across a membrane is worth '+nm+' kJ a mole, and making ATP costs about 50 kJ a mole: give the whole number of protons it takes to pay for one ATP',
  f:x=>x&&x.p>0&&qlt(Q(1),x)&&qlt(x,Q(51))?Q(CE_r36chem4(x)):null,
  w:x=>{ const r=CE_r36chem4(x); return W_r36chem4(Q(r),[['the count is rounded down, so the coin is not covered',Q(Math.floor(50*x.q/x.p+1e-9))],['the count is not made whole',qd(Q(50),x)],['one photon’s whole worth is taken to pay for one ATP',Q(1)],['one proton too many is counted for safety',Q(r+1)],['the worth is put over the coin',qd(x,Q(50))]]); },
  ln:(x,p,r)=>'50 ÷ '+qs(x)+', rounded up to a whole proton: '+r});
/* light-pump: photons per ATP = protons ÷ the share of photons that bend the retinal */
nl('36·chem4.flips',{cite:'the light-pump technique',mk:()=>({s:pick([Q(1,2),Q(3,4),Q(2,3),Q(3,5),Q(4,5)])}),
  say:(p,x,nm)=>'a light-driven pump needs '+nm+' protons for one ATP, each photon that bends the retinal moving one proton, and a share '+qs(p.s)+' of the photons taken bend it: give the photons taken for one ATP',
  f:(x,p)=>{ const n=wh(x); return n&&n>0?qd(x,p.s):null; },
  w:(x,p)=>W_r36chem4(qd(x,p.s),[['the protons are multiplied by the share',qm(x,p.s)],['every photon taken is counted as moving a proton',x],['only the photons that fail are counted',qd(qm(x,qsub(Q(1),p.s)),p.s)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.s)+' = '+r});
/* two-colour: the ratio of the rate under both colours to the sum of each alone */
nl('36·chem4.enhance',{cite:'the two-colour technique',mk:()=>pick([{R:40,F:5},{R:30,F:6},{R:20,F:4},{R:50,F:10},{R:24,F:6},{R:8,F:4}]),
  say:(p,x,nm)=>'green algae give '+p.R+' units of oxygen under red light alone, '+p.F+' under far-red alone and '+nm+' under both together: give the ratio of the rate together to the sum of each alone',
  f:(x,p)=>x&&x.p>0?qd(x,Q(p.R+p.F)):null,
  w:(x,p)=>W_r36chem4(qd(x,Q(p.R+p.F)),[['the rate together is set against red alone',qd(x,Q(p.R))],['the ratio is turned over',qd(Q(p.R+p.F),x)],['the rate together is set against far-red alone',qd(x,Q(p.F))],['the two alone are multiplied, not added',qd(x,Q(p.R*p.F))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.R+' + '+p.F+') = '+r});
/* light-curve: break-even light I_c = R_d P_max / (α (P_max − R_d)), the ceiling P_max in hand */
nl('36·chem4.breakeven',{cite:'the light-curve technique',mk:()=>({R:pick([1,2,4,5]),a:pick([Q(1,20),Q(1,10),Q(1,4)])}),
  say:(p,x,nm)=>'a leaf gives out '+p.R+' μmol of carbon dioxide a square metre a second in the dark, its starting slope is '+qs(p.a)+' carbon for each photon, and its ceiling is '+nm+' in the same units: give the break-even light, in μmol of photons a square metre a second',
  f:(x,p)=>x&&qlt(Q(p.R),x)?qd(qm(Q(p.R),x),qm(p.a,qsub(x,Q(p.R)))):null,
  w:(x,p)=>W_r36chem4(qd(qm(Q(p.R),x),qm(p.a,qsub(x,Q(p.R)))),[['the ceiling is left out, as if uptake rose in a straight line',qd(Q(p.R),p.a)],['the breathing is added to the ceiling, not taken off',qd(qm(Q(p.R),x),qm(p.a,qa(x,Q(p.R))))],['the starting slope is left out',qd(qm(Q(p.R),x),qsub(x,Q(p.R)))],['the ceiling over the slope is taken',qd(x,p.a)]]),
  ln:(x,p,r)=>p.R+' × '+qs(x)+' ÷ ('+qs(p.a)+' × ('+qs(x)+' − '+p.R+')) = '+r});
sd('36·chem4.counts','36·chem4','photons, proton worths, rates and ceilings',()=>pick([pick([100,200,50,40,20]),pick([24,20,12,10,25]),pick([3,4,5,6]),pick([65,60,45,36,30]),pick([20,8,10,6])]));
//@st
const D_r36chem4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let m=v.p/v.q; if(!isFinite(m)) return false; while(m>=1000) m/=1000; while(m<1) m*=1000; return Math.abs(m*10-Math.round(m*10))<1e-7; };
const V_r36chem4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!D_r36chem4(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* water-splitting: nanometres of light to electronvolts a photon, 1240/λ */
const PW_r36chem4=x=>V_r36chem4(qd(Q(1240),x),[[qd(x,Q(1240)),'the wavelength is put over 1240'],[qd(Q(124),x),'a nought is dropped from 1240'],[qd(Q(620),x),'the photon is taken to pay for both electrons of a hydrogen, so its energy is halved'],[qd(Q(2480),x),'the energy is doubled for the two electrons each hydrogen needs'],[qd(Q(12400),x),'a nought too many is put on 1240']]);
T('36·chem4.photon','36·chem4','nanometres','electronvolts','the water-splitting technique',
  (q,c)=>{ const v=qd(Q(1240),q.v); return qf(q.v)>=124&&qf(q.v)<=2480&&nice(v)&&D_r36chem4(v)&&PW_r36chem4(q.v).length===3?{}:null; },
  ()=>'that is the wavelength of light falling on a crystal meant to split water, and each photon brings 1240 over its wavelength in nanometres electronvolts, to be set against the 1.23 eV that splitting water needs: find the photon’s energy in electronvolts',
  (p,x)=>qd(Q(1240),x),
  (p,x)=>PW_r36chem4(x));
/* dye-cell: milliamps to the ceiling in milliwatts, the no-load voltage times the current */
const CW_r36chem4=(x,V)=>V_r36chem4(qm(x,V),[[qd(x,V),'the current is divided by the voltage'],[qm(qm(x,V),Q(21,25)),'the working power at the hump’s top is given, not the ceiling'],[qm(qm(x,V),Q(1000)),'milliamps are taken as amps'],[qa(x,V),'the voltage is added to the current']]);
T('36·chem4.ceiling','36·chem4','milliamps','milliwatts','the dye-cell technique',
  q=>{ const V=pk([Q(7,10),Q(1,2),Q(3,5),Q(4,5)].filter(V=>{ const v=qm(q.v,V); return nice(v)&&D_r36chem4(v)&&CW_r36chem4(q.v,V).length===3; })); return V?{V}:null; },
  p=>'that is the current of a cell coloured by a dye, which gives '+qs(p.V)+' V across it with no load, the gap between the oxide’s electron level and the iodide pair’s; voltage times current is a ceiling on its power: find that ceiling in milliwatts',
  (p,x)=>qm(x,p.V),
  (p,x)=>CW_r36chem4(x,p.V));
//@src
S('36·chem4.s_lamp','36·chem4','nanometres','a lamp on a lit crystal',()=>{ const n=pk([310,400,496,620,248]), w=pk(WHO); return {v:Q(n),story:w+' shines a lamp of '+n+' nm on a crystal plate in water at '+AT()+'.'}; });
S('36·chem4.s_dye','36·chem4','milliamps','a dye cell’s current',()=>{ const n=pk([5,10,12,15,16,20]), w=pk(WHO); return {v:Q(n),story:w+' builds a cell coloured with a dye at '+AT()+': it drives '+n+' milliamps into a short wire.'}; });
