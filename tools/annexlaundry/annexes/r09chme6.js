/* 9·chme6 How Do You Dry a Gas, or Dry Something With Steam? (chemical engineering, rung 9). Techniques: turning-wheel, heat-swing,
   steam-drying. Numbers only from the page: water load 6 g a kilogram down to 0.1 (a drop of 5.9; 3, 4 and 5 are cases), 3600 seconds
   an hour; 36 kg of water an hour, turns of 12 hours (8 and 24 are cases), 8 kg of water useful for each 100 kg of beads (10 and 12 are
   cases); heat to boil at 1 bar 2676 − 419 = 2257 kJ a kilogram. All techniques linked. */
//@st
const V_r09chme6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const N_r09chme6=v=>v.q<=12&&v.p<=99999;
/* turning-wheel: kilograms of dry air a second to grams of water taken out a second, the air flow times the drop in water load */
T('9·chme6.wheel','9·chme6','kilograms a second','grams','the turning-wheel technique',
  q=>{ if(!(q.v.p>0)) return null; const d=pk([Q(59,10),Q(3),Q(4),Q(5)].filter(d=>N_r09chme6(qm(q.v,d))&&qf(qm(q.v,d))<=20000)); return d?{d}:null; },
  p=>'that is the air a turning wheel dries, counted as dry air, and the wheel brings its water load down by '+qs(p.d)+' grams of water in each kilogram: find the water taken out each second, in grams',
  (p,x)=>qm(x,p.d),
  (p,x)=>V_r09chme6(qm(x,p.d),[[qd(x,p.d),'the air is divided by the drop'],[qa(x,p.d),'the drop is added to the air'],[qm(x,qa(p.d,Q(1,10))),'the load before is used, not the drop'],[qm(x,qm(p.d,Q(1000))),'the grams are counted as kilograms']]));
/* turning-wheel: grams of water a second to kilograms an hour, 3600 seconds an hour */
T('9·chme6.hour','9·chme6','grams','kilograms an hour','the turning-wheel technique',
  q=>q.v.p>0&&N_r09chme6(qm(q.v,Q(18,5)))&&qf(q.v)<=20000?{}:null,
  ()=>'that is the water a drying wheel takes out of air each second, and an hour is 3,600 seconds: find the water it takes out, in kilograms an hour',
  (p,x)=>qm(x,Q(18,5)),
  (p,x)=>V_r09chme6(qm(x,Q(18,5)),[[qm(x,Q(3600)),'the grams are not turned into kilograms'],[qm(x,Q(3,50)),'an hour is taken as 60 seconds'],[qd(x,Q(1000)),'the seconds are not turned into hours'],[qd(x,Q(18,5)),'the 3.6 divides, not multiplies'],[qm(x,Q(36)),'the 3.6 is read as 36'],[qm(x,Q(60)),'only a minute is counted']]));
/* heat-swing: kilograms of water arriving an hour to kilograms a bed must hold in one turn */
T('9·chme6.hold','9·chme6','kilograms an hour','kilograms','the heat-swing technique',
  q=>{ if(!(q.v.p>0)) return null; const h=pk([8,12,24].filter(h=>N_r09chme6(qm(q.v,Q(h)))&&qf(q.v)*h<=20000)); return h?{h}:null; },
  p=>'that is the water a gas carries into a pair of heat-swing beds, and each bed catches it for a turn of '+p.h+' hours before the beds swap: find the water one bed must hold, in kilograms',
  (p,x)=>qm(x,Q(p.h)),
  (p,x)=>V_r09chme6(qm(x,Q(p.h)),[[qm(x,Q(2*p.h)),'both beds’ turns are counted for one bed'],[qd(x,Q(p.h)),'the water is divided by the hours'],[qm(x,Q(p.h/2)),'the turn is shared between the two beds'],[qm(x,Q(24)),'a whole day is counted']]));
/* heat-swing: kilograms of water a bed must hold to kilograms of beads, at u kg of water useful for each 100 kg */
T('9·chme6.beads','9·chme6','kilograms','kilograms','the heat-swing technique',
  q=>{ if(!(q.v.p>0)) return null; const u=pk([8,10,12].filter(u=>N_r09chme6(qm(q.v,Q(100,u)))&&qf(q.v)*100/u<=20000)); return u?{u}:null; },
  p=>'that is the water one heat-swing bed must catch in its turn, and its sieving beads can usefully take up '+p.u+' kilograms of water for every 100 kilograms of beads, leaving room for the catching edge: find the beads in the bed, in kilograms',
  (p,x)=>qm(x,Q(100,p.u)),
  (p,x)=>V_r09chme6(qm(x,Q(100,p.u)),[[qm(x,Q(p.u,100)),'the water is multiplied by the share, not divided'],[qm(x,Q(p.u)),'the water is multiplied by '+p.u],[qm(x,Q(2*100,p.u)),'both beds are counted in one'],[qm(x,Q(100,p.u+100)),'the water is counted in with the beads']]));
/* steam-drying: kilograms of water boiled out of a solid to kilojoules let out as steam, 2257 a kilogram at 1 bar */
T('9·chme6.steam','9·chme6','kilograms','kilojoules of heat','the steam-drying technique',
  q=>q.v.p>0&&N_r09chme6(qm(q.v,Q(2257)))&&qf(q.v)<=32?{}:null,
  ()=>'that is the water a steam dryer boils out of a wet solid, let out of the loop as the same mass of steam at 1 bar, where boiling takes 2676 less 419, 2257 kilojoules a kilogram: find the heat that steam carries to be used again, in kilojoules',
  (p,x)=>qm(x,Q(2257)),
  (p,x)=>V_r09chme6(qm(x,Q(2257)),[[qm(x,Q(2676)),'the whole heat of the steam is used, not the heat to boil'],[qm(x,Q(419)),'the water’s own heat is used'],[qm(x,Q(3095)),'the two heats are added'],[qd(x,Q(2257)),'the water is divided by the heat']]));
//@src
S('9·chme6.s_air','9·chme6','kilograms a second','air into a dry room',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' reads the air fed to a battery plant’s dry room at '+AT()+': '+n+' kilogram'+(n===1?'':'s')+' of dry air a second.'}; });
S('9·chme6.s_water','9·chme6','kilograms an hour','water in a gas',()=>{ const n=pk([12,24,36,48,60]), w=pk(WHO); return {v:Q(n),story:w+' works out the water a gas plant’s gas carries at '+AT()+': '+n+' kilograms an hour.'}; });
S('9·chme6.s_pulp','9·chme6','kilograms','water in wet pulp',()=>{ const n=pk([2,3,4,5,10]), w=pk(WHO); return {v:Q(n),story:w+' weighs the water a dryer must boil out of a batch of wet beet pulp each second at '+AT()+': '+n+' kilograms.'}; });
