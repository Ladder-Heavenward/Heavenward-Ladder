/* 17·chme17 How Much Energy Does It Cost to Pull Carbon Dioxide or Mercury From a Gas? (chemical engineering, rung 17).
   Techniques: floor, solvent-loop, station, air-handling, regenerate, carbon-injection, dry-sorbent.
   Numbers only from the page: 18.5 tonnes of solution round the loop for each tonne caught (54 g a kg each loop); 85 kJ for each mole
   to undo the amine's hold; about 3.4 GJ a tonne of reboiler heat, newer blends near 2.5, the hold part 1.93; each MJ of drawn steam
   costs about a quarter MJ of electricity; fans at 100 Pa, 0.6 efficient; air faces at 1.5 m/s; a solid bed warmed by
   80 degrees at 1.5 kJ a kg a degree; 178 kJ a mole to split calcium carbonate, 70 to undo a solid amine's hold; carbon dosed at 50 mg a
   cubic metre; 60 mg of hydrogen chloride a cubic metre; about 1.0 kg of lime for each kg of acid, fed at 2 to 3 times that.
   Other pressure losses, face speeds, pick-ups, swings and doses are made-up cases.
   No link: the floor technique needs RT ln(1/y), which is not exact for any share the page uses; the carbon-injection rate,
   ln(1/0.30) over 50, is not exact either, so its link works from a dose for one tenfold cut. */
//@nl
const W_r17chme17=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* carbon-injection: each tenfold cut in mercury costs the same extra dose, so n tenfold cuts cost n times the dose for one */
nl('17·chme17.tenfold',{cite:'the carbon-injection technique',mk:()=>({n:pick([2,3])}),
  say:(p,x,nm)=>'powdered carbon blown into a flue at '+nm+' mg a cubic metre leaves 1 part in 10 of the mercury, each extra gram taking a fixed share of what is left; give the dose, in mg a cubic metre, that leaves 1 part in '+(p.n===2?'100':'1,000'),
  f:(x,p)=>qpos(x)&&qlt(x,Q(300))?qm(x,Q(p.n)):null,
  w:(x,p)=>W_r17chme17(qm(x,Q(p.n)),[['the dose is taken to grow with the cut itself, ten times the dose for each tenfold',qm(x,Q(p.n===2?10:100))],['the dose for one tenfold cut is given again',x],['the tenfold cuts are added to the dose, not multiplied',qa(x,Q(p.n))],['one tenfold cut too few is costed',qm(x,Q(p.n-1))]]),
  ln:(x,p,r)=>p.n+' tenfold cuts × '+qs(x)+' = '+r});
sd('17·chme17.doses','17·chme17','carbon doses for one tenfold cut, in mg a cubic metre',()=>pick([24,30,40,48,50,96]));
//@st
const DS_r17chme17=v=>String(Math.round(v.p/v.q*1000)/1000);
const SI_r17chme17=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chme17=v=>!!v&&v.p>0&&nice(v)&&SI_r17chme17(v);
const V_r17chme17=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chme17(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r17chme17=q=>q&&q.v&&q.v.p>0&&q.v.q>=1;
/* solvent-loop: tonnes of carbon dioxide caught to tonnes of solution round the loop, 18.5 a tonne */
T('17·chme17.loop','17·chme17','tonnes','tonnes','the solvent-loop technique',
  q=>P_r17chme17(q)&&qf(q.v)<=2000&&OK_r17chme17(qm(q.v,Q(37,2)))?{}:null,
  ()=>'that is carbon dioxide caught by an amine loop between two towers; each kilogram of solution picks up and gives back about 54 g of it each loop, so each tonne caught needs about 18.5 tonnes of solution round the loop: find the solution circulated, in tonnes',
  (p,x)=>qm(x,Q(37,2)),
  (p,x)=>V_r17chme17(qm(x,Q(37,2)),[[qm(x,Q(27,500)),'the pick-up for each kilogram is multiplied in, not divided'],[qd(x,Q(37,2)),'the tonnes caught are divided by 18.5'],[qm(x,Q(37,20)),'18.5 is read as 1.85'],[qm(x,Q(37)),'the solution is counted twice, once each way round the loop']]));
/* solvent-loop: moles released in the stripper to the heat to undo the amine's hold, 85 kJ a mole */
T('17·chme17.hold','17·chme17','moles','kilojoules','the solvent-loop technique',
  q=>P_r17chme17(q)&&qf(q.v)<=50000&&OK_r17chme17(qm(q.v,Q(85)))?{}:null,
  ()=>'that is the carbon dioxide released in an amine plant’s stripper; undoing the amine’s hold takes about 85 kJ for each mole released, one of the three parts of the reboiler’s heat: find that part, in kilojoules',
  (p,x)=>qm(x,Q(85)),
  (p,x)=>V_r17chme17(qm(x,Q(85)),[[qm(x,Q(407,10)),'the 40.7 kJ a mole that boils the steam is used in place of the hold'],[qd(x,Q(85)),'the moles are divided by the hold energy'],[qm(x,Q(68)),'the 0.8 mole of steam for each mole is put on the hold as well'],[qm(x,Q(85,1000)),'the kilojoules are turned into megajoules but still called kilojoules']]));
/* solvent-loop: tonnes caught to the reboiler's heat in megajoules, about 3.4 GJ a tonne, newer blends 2.5 */
T('17·chme17.steam','17·chme17','tonnes','megajoules','the solvent-loop technique',
  q=>{ if(!P_r17chme17(q)||qf(q.v)>500) return null; const k=pk([[3400,'a simple amine, about 3.4 GJ a tonne in all'],[2500,'a newer blend, near 2.5 GJ a tonne in all']].filter(([k])=>OK_r17chme17(qm(q.v,Q(k))))); return k?{k:k[0],s:k[1]}:null; },
  p=>'that is carbon dioxide caught by '+p.s+'; the reboiler’s heat is the warming of the solution, the hold energy and the steam out of the top together: find that heat, in megajoules',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17chme17(qm(x,Q(p.k)),[[qm(x,Q(p.k,1000)),'the gigajoules are not turned into megajoules'],[qm(x,Q(1930)),'only the hold part, about 1.93 GJ a tonne, is counted'],[qm(x,Q(p.k/4)),'the quarter that drawn steam costs in electricity is put on here'],[qm(x,Q(p.k*10)),'a tonne is taken as ten thousand kilograms']]));
/* station: megajoules of steam drawn from the turbine to the electricity it would have made, about a quarter */
T('17·chme17.penalty','17·chme17','megajoules','megajoules','the station technique',
  q=>P_r17chme17(q)&&OK_r17chme17(qm(q.v,Q(1,4)))?{}:null,
  ()=>'that is reboiler steam drawn from a power station’s own turbine between its middle and last stages, steam that would have gone on to make electricity; each MJ drawn costs about a quarter of an MJ of electricity: find the electricity lost, in megajoules',
  (p,x)=>qm(x,Q(1,4)),
  (p,x)=>V_r17chme17(qm(x,Q(1,4)),[[x,'the steam is counted as if it were electricity'],[qm(x,Q(5,18)),'the megajoules are divided by 3.6 as if turned into kilowatt-hours'],[qm(x,Q(3,4)),'the share that would have been lost anyway is given'],[qm(x,Q(4)),'the steam is multiplied by four, not divided']]));
/* air-handling: cubic metres of air to the fan's work, volume times pressure lost over efficiency */
T('17·chme17.fan','17·chme17','cubic metres','joules','the air-handling technique',
  q=>{ if(!P_r17chme17(q)) return null; const d=pk([100,60,150,120].filter(d=>OK_r17chme17(qm(q.v,Q(d*5,3))))); return d?{d}:null; },
  p=>'that is the air an air-capture contactor moves; it loses '+p.d+' Pa going through, and the fans are 0.6 efficient, so their work is the volume times the pressure lost over the efficiency: find the fans’ work, in joules',
  (p,x)=>qm(x,Q(p.d*5,3)),
  (p,x)=>V_r17chme17(qm(x,Q(p.d*5,3)),[[qm(x,Q(p.d)),'the fans’ efficiency is left out'],[qm(x,Q(p.d*3,5)),'the work is multiplied by the efficiency, not divided'],[qd(x,Q(p.d*5,3)),'the volume is divided by the pressure lost'],[qm(x,Q(p.d*5,3000)),'the pascals are taken as kilopascals']]));
/* air-handling: cubic metres a second of air to the contactor's face, flow over a slow face speed */
T('17·chme17.face','17·chme17','cubic metres a second','square metres','the air-handling technique',
  q=>{ if(!P_r17chme17(q)) return null; const v=pk([Q(3,2),Q(2),Q(5,2)].filter(v=>OK_r17chme17(qd(q.v,v)))); return v?{v}:null; },
  p=>'that is the air an air-capture plant must move; to lose very little pressure the air passes the contactors slowly, at '+DS_r17chme17(p.v)+' m/s: find the face the contactors need, in square metres',
  (p,x)=>qd(x,p.v),
  (p,x)=>V_r17chme17(qd(x,p.v),[[qm(x,p.v),'the flow is multiplied by the face speed'],[x,'the flow is read as the face, as if the air went 1 m/s'],[qd(x,qm(p.v,Q(60))),'the face speed is taken as metres a minute'],[qd(x,qm(p.v,Q(2))),'the speed is counted twice, in and out of the face']]));
/* regenerate: moles of carbon dioxide caught to kilograms of solid bed turned, over its pick-up each turn */
T('17·chme17.bed','17·chme17','moles','kilograms','the regenerate technique',
  q=>{ if(!P_r17chme17(q)) return null; const u=pk([Q(2),Q(3,2),Q(1,2)].filter(u=>OK_r17chme17(qd(q.v,u)))); return u?{u}:null; },
  p=>'that is carbon dioxide caught on a solid amine bed, and the bed picks up '+DS_r17chme17(p.u)+' mole'+(qf(p.u)>1?'s':'')+' of it for each kilogram each turn: find the bed turned, in kilograms',
  (p,x)=>qd(x,p.u),
  (p,x)=>V_r17chme17(qd(x,p.u),[[qm(x,p.u),'the moles are multiplied by the pick-up'],[qm(x,Q(44,1000)),'the carbon dioxide’s own mass is given, not the bed'],[x,'the bed is taken to hold a mole a kilogram'],[qd(x,qm(p.u,Q(2))),'the pick-up is counted twice, once on and once off']]));
/* regenerate: kilograms of bed to the heat to warm it through its swing, 1.5 kJ a kg a degree */
T('17·chme17.warm','17·chme17','kilograms','kilojoules','the regenerate technique',
  q=>{ if(!P_r17chme17(q)||qf(q.v)>60000) return null; const s=pk([[80,20],[75,25],[70,30]].filter(([s])=>OK_r17chme17(qm(q.v,Q(3*s,2))))); return s?{s:s[0],a:s[1]}:null; },
  p=>'that is a solid sorbent bed, warmed from '+p.a+' °C to about 100 °C to give its gas back; it takes about 1.5 kJ a kilogram for each degree: find the heat to warm it, in kilojoules',
  (p,x)=>qm(x,Q(3*p.s,2)),
  (p,x)=>V_r17chme17(qm(x,Q(3*p.s,2)),[[qm(x,Q(3,2)),'the swing is left out, one degree used'],[qm(x,Q(p.s)),'the heat for each degree is left out'],[qm(x,Q(150)),'the end temperature is used, not the swing'],[qm(x,Q(3*p.s,2000)),'the kilojoules are turned into megajoules but still called kilojoules']]));
/* regenerate: moles to the splitting or hold energy, a kiln at 178 kJ a mole or a solid amine at 70 */
T('17·chme17.split','17·chme17','moles','kilojoules','the regenerate technique',
  q=>{ if(!P_r17chme17(q)) return null; const m=pk([['calcium carbonate split in a kiln near 900 °C',178,70],['a solid amine bed warmed near 100 °C',70,178]].filter(m=>OK_r17chme17(qm(q.v,Q(m[1]))))); return m?{s:m[0],k:m[1],o:m[2]}:null; },
  p=>'that is carbon dioxide got back from '+p.s+', which takes about '+p.k+' kJ for each mole before any warming: find that heat, in kilojoules',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17chme17(qm(x,Q(p.k)),[[qm(x,Q(p.o)),'the other route’s energy for each mole is used'],[qd(x,Q(p.k)),'the moles are divided by the energy for each mole'],[qm(x,Q(p.k*1000)),'the kilojoules are counted as joules'],[qm(x,Q(p.k,44)),'the energy is shared over 44 grams as if the moles were grams']]));
/* carbon-injection: cubic metres of flue gas to the grams of carbon blown in at a dose in mg a cubic metre */
T('17·chme17.carbon','17·chme17','cubic metres','grams','the carbon-injection technique',
  q=>{ if(!P_r17chme17(q)) return null; const d=pk([50,20,40,100,80].filter(d=>OK_r17chme17(qm(q.v,Q(d,1000))))); return d?{d}:null; },
  p=>'that is flue gas from a coal boiler, dosed with powdered carbon at '+p.d+' mg in each cubic metre to take its mercury: find the carbon blown in, in grams',
  (p,x)=>qm(x,Q(p.d,1000)),
  (p,x)=>V_r17chme17(qm(x,Q(p.d,1000)),[[qm(x,Q(p.d)),'the milligrams are not turned into grams'],[qm(x,Q(p.d,1000000)),'the milligrams are turned into kilograms'],[qm(x,Q(p.d,100)),'a gram is taken as a hundred milligrams'],[qd(x,Q(p.d,1000)),'the volume is divided by the dose']]));
/* dry-sorbent: cubic metres of flue gas to grams of hydrogen chloride carried, 60 mg a cubic metre */
T('17·chme17.acid','17·chme17','cubic metres','grams','the dry-sorbent technique',
  q=>P_r17chme17(q)&&OK_r17chme17(qm(q.v,Q(3,50)))?{}:null,
  ()=>'that is flue gas carrying about 60 mg of hydrogen chloride in each cubic metre: find the acid it carries, in grams',
  (p,x)=>qm(x,Q(3,50)),
  (p,x)=>V_r17chme17(qm(x,Q(3,50)),[[qm(x,Q(60)),'the milligrams are not turned into grams'],[qm(x,Q(3,50000)),'the milligrams are turned into kilograms'],[qm(x,Q(3,5)),'a gram is taken as a hundred milligrams']]));
/* dry-sorbent: kilograms of acid gas to kilograms of lime fed, about 1.0 balanced times the feed ratio */
T('17·chme17.lime','17·chme17','kilograms','kilograms','the dry-sorbent technique',
  q=>{ if(!P_r17chme17(q)||qf(q.v)>5000) return null; const r=pk([Q(2),Q(5,2),Q(3)].filter(r=>OK_r17chme17(qm(q.v,r)))); return r?{r}:null; },
  p=>'that is hydrogen chloride in a flue; the balanced feed is about 1.0 kg of hydrated lime for each kg of acid, and most of each grain stays unused, so the lime is fed at a feed ratio of '+DS_r17chme17(p.r)+': find the lime fed, in kilograms',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r17chme17(qm(x,p.r),[[x,'the balanced amount is fed and the feed ratio forgotten'],[qd(x,p.r),'the acid is divided by the feed ratio'],[qm(x,qm(p.r,Q(2))),'the two moles of acid each mole of lime takes are put on again'],[qa(x,p.r),'the feed ratio is added, not multiplied']]));
//@src
S('17·chme17.s_caught','17·chme17','tonnes','carbon dioxide caught in a day',()=>{ const n=pk([20,40,200,1000,100]), w=pk(WHO); return {v:Q(n),story:w+' reads the day’s log of a capture plant at '+AT()+': '+n.toLocaleString('en-US')+' tonnes of carbon dioxide caught.'}; });
S('17·chme17.s_flue','17·chme17','cubic metres','a sample of flue gas',()=>{ const n=pk([1000,2000,5000,10000,50000]), w=pk(WHO); return {v:Q(n),story:w+' meters the flue gas through a test duct at '+AT()+': '+n.toLocaleString('en-US')+' cubic metres.'}; });
S('17·chme17.s_moles','17·chme17','moles','gas freed from a test bed',()=>{ const n=pk([100,200,300,600,1000]), w=pk(WHO); return {v:Q(n),story:w+' counts the carbon dioxide freed from a test column at '+AT()+': '+n.toLocaleString('en-US')+' moles.'}; });
S('17·chme17.s_hour','17·chme17','tonnes','carbon dioxide caught in a shift',()=>{ const n=pk([20,40,200,400,1000]), w=pk(WHO); return {v:Q(n),story:w+' reads a capture plant’s meter at the end of a shift at '+AT()+': '+n.toLocaleString('en-US')+' tonnes of carbon dioxide caught.'}; });
S('17·chme17.s_steam','17·chme17','megajoules','steam drawn from a turbine',()=>{ const n=pk([2700,3400,2000,5000,1000]), w=pk(WHO); return {v:Q(n),story:w+' reads the steam drawn from a station’s turbine for its capture plant in an hour at '+AT()+': '+n.toLocaleString('en-US')+' megajoules.'}; });
