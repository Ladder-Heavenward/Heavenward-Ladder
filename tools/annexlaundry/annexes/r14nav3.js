/* 14·nav3 How Does Thin Air Change What a Plane Can Do? (air navigation, rung 14). Techniques: wing-loading, airspeed, ram-rise,
   climb, assumed-temperature. Numbers only from the page: the slowest speed goes as the square root of wing loading over density, the
   landing run as one over the density ratio; the true speed is the dial's times the square root of sea-level density over the density
   where you fly; the probe reads the outside absolute temperature times 1 + 0.2M²; the climb rate is spare thrust times speed over the
   weight (11 530 N at 139 m/s for 98 000 N); thrust falls roughly as the density; full thrust 120 kN up to 30 °C, 10 kN less for each
   10 °C to 90 kN at 60, a cap of a quarter. Density ratios are made-up cases chosen as squares of fractions, said as such, so their
   roots are exact; other speeds, weights and temperatures are made-up cases. All techniques linked. */
//@nl
const W_r14nav3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* airspeed: the Mach number, the true speed over the speed of sound there (a made-up speed of sound, fitted to the true speed) */
const A_r14nav3=x=>[300,320,340,310,330,290,280].find(a=>sm(qd(x,Q(a))))||300;
nl('14·nav3.mach',{cite:'the airspeed technique',mk:()=>({}),
  say:(p,x,nm)=>'a jet’s true speed is '+nm+' m/s where sound travels at '+A_r14nav3(x)+' m/s; give its Mach number',
  f:x=>{ if(!qpos(x)) return null; const a=A_r14nav3(x); return qlt(x,Q(2*a))&&qlt(Q(a,10),x)?qd(x,Q(a)):null; },
  w:x=>{ const a=A_r14nav3(x); return W_r14nav3(qd(x,Q(a)),[['the speed of sound is put over the true speed',qd(Q(a),x)],['sound’s speed at sea level, 340 m/s, is used',qd(x,Q(340))],['the ratio is squared, as the push of the air is',qm(qd(x,Q(a)),qd(x,Q(a)))],['the speed is taken over twice the speed of sound',qd(x,Q(2*a))]]); },
  ln:(x,p,r)=>'M = '+qs(x)+' ÷ '+A_r14nav3(x)+' = '+r});
/* assumed-temperature: the thrust the engine gives for an entered temperature, 1 kN less for each degree past 30 °C */
nl('14·nav3.flex',{cite:'the assumed-temperature technique',mk:()=>({}),
  say:(p,x,nm)=>'an engine gives 120 kN up to 30 °C and 1 kN less for each degree hotter, and on a 15 °C day the crew enter '+nm+' °C; give the thrust it gives, in kN',
  f:x=>{ const n=wh(x); return n&&n>30&&n<=60?Q(150-n):null; },
  w:x=>{ const n=wh(x); return W_r14nav3(Q(150-n),[['full thrust is given, as if the real air were used',Q(120)],['the cut is counted from the real air, 15 °C, not from the corner',Q(135-n)],['each degree is taken to cut 2 kN',Q(180-2*n)],['the cut is added',Q(n+90)]]); },
  ln:(x,p,r)=>'120 − ('+qs(x)+' − 30) = '+r});
sd('14·nav3.speeds','14·nav3','true speeds and assumed temperatures',()=>pick([35,40,45,50,55,60,150,160,200,225,240,250,300]));
//@st
const V_r14nav3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!nice(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SG_r14nav3=[[Q(16,25),Q(4,5)],[Q(9,16),Q(3,4)],[Q(64,81),Q(8,9)],[Q(81,100),Q(9,10)],[Q(4,9),Q(2,3)]];
/* wing-loading: metres a second of slowest speed at sea level to the slowest true speed in thinner air, ÷ √σ */
T('14·nav3.stall','14·nav3','metres a second','metres a second','the wing-loading technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>120) return null; const c=pk(SG_r14nav3.slice(0,4).filter(c=>nice(qd(q.v,c[1])))); return c?{s:c[0],r:c[1]}:null; },
  p=>'that is a plane’s slowest steady speed in sea-level air; at a high airfield the air is '+qs(p.s)+' of sea level’s density, and the slowest speed goes as one over the square root of the density: find it there, in m/s',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r14nav3(qd(x,p.r),[[qd(x,p.s),'the density ratio itself is used, not its root'],[qm(x,p.r),'the root is used the wrong way, so thin air lowers the speed'],[x,'the slowest speed is taken not to change with the air']]));
/* wing-loading: metres of landing run to the run in thinner air, ÷ σ */
T('14·nav3.run','14·nav3','metres','metres','the wing-loading technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>5000) return null; const c=pk(SG_r14nav3.slice(0,4).filter(c=>nice(qd(q.v,c[0])))); return c?{s:c[0],r:c[1]}:null; },
  p=>'that is a plane’s landing run in sea-level air, the touchdown speed squared over twice the braking; at an airfield whose air is '+qs(p.s)+' of sea level’s density, with the same braking: find the run there, in metres',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r14nav3(qd(x,p.s),[[qd(x,p.r),'the square root of the density ratio is used, as for the speed'],[qm(x,p.s),'the ratio is used the wrong way'],[qd(x,qm(p.s,p.s)),'the ratio is squared']]));
/* airspeed: knots on the dial to knots of true speed, × √(ρ₀/ρ) */
T('14·nav3.true','14·nav3','knots','knots','the airspeed technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>600) return null; const c=pk(SG_r14nav3.filter(c=>nice(qd(q.v,c[1])))); return c?{s:c[0],r:c[1]}:null; },
  p=>'that is the calibrated speed an airspeed dial reads, marked as if the air were always sea level’s; where the plane flies the air is '+qs(p.s)+' of sea level’s density: find the true speed through the air, in knots',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r14nav3(qd(x,p.r),[[qd(x,p.s),'the dial is corrected by the density ratio itself, not its root'],[qm(x,p.r),'the root is turned over, so the true speed comes out lower'],[x,'the dial is taken to read the true speed']]));
/* ram-rise: kelvin outside to kelvin on the probe, × (1 + 0.2M²) */
T('14·nav3.probe','14·nav3','kelvin','kelvin','the ram-rise technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>400) return null; const m=pk([Q(1,2),Q(1),Q(1,2)].filter(m=>nice(qm(q.v,qa(Q(1),qm(Q(1,5),qm(m,m))))))); return m?{m}:null; },
  p=>'that is the outside air’s absolute temperature where a jet flies at Mach '+qs(p.m)+'; air brought to rest on its probe warms, so the probe reads the outside temperature times 1 + 0.2M²: find the probe’s reading, in kelvin',
  (p,x)=>qm(x,qa(Q(1),qm(Q(1,5),qm(p.m,p.m)))),
  (p,x)=>V_r14nav3(qm(x,qa(Q(1),qm(Q(1,5),qm(p.m,p.m)))),[[qm(x,qa(Q(1),qm(Q(1,5),p.m))),'the Mach number is not squared'],[qa(x,qm(Q(1,5),qm(p.m,p.m))),'0.2M² is added, not multiplied'],[qd(x,qa(Q(1),qm(Q(1,5),qm(p.m,p.m)))),'the factor is divided out, as when undoing the reading'],[x,'the probe is taken to read the outside air']]));
/* climb: newtons of spare thrust to metres a second of climb, spare power over the weight */
T('14·nav3.climb','14·nav3','newtons','metres a second','the climb technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[139,98],[100,98],[120,100],[80,50],[100,49],[92,98],[150,60]].filter(([v,W])=>nice(qd(qm(q.v,Q(v)),Q(1000*W)))&&qf(q.v)<1000*W)); return c?{v:c[0],W:c[1]}:null; },
  p=>'that is a jet’s spare thrust, its thrust less its drag, climbing at '+p.v+' m/s; it weighs '+p.W+' kN: find the height it gains each second, in m/s',
  (p,x)=>qd(qm(x,Q(p.v)),Q(1000*p.W)),
  (p,x)=>V_r14nav3(qd(qm(x,Q(p.v)),Q(1000*p.W)),[[qd(x,Q(1000*p.W)),'the climb angle, spare thrust over weight, is given, not the rate'],[qd(qm(x,Q(p.v)),Q(p.W)),'the kilonewtons are taken as newtons'],[qd(qm(x,Q(49*p.v)),Q(5000*p.W)),'the spare power is divided by the mass in kilograms, not the weight']]));
/* climb: kilonewtons of sea-level thrust to the thrust higher up, falling in proportion to the density */
T('14·nav3.lapse','14·nav3','kilonewtons','kilonewtons','the climb technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk(SG_r14nav3.concat([[Q(1,2),null],[Q(3,4),null]]).filter(c=>nice(qm(q.v,c[0])))); return c?{s:c[0],r:c[1]}:null; },
  p=>'that is a jet’s full thrust at sea level, and higher up its thrust falls roughly in proportion to the density; the air there is '+qs(p.s)+' of sea level’s density: find the thrust there, in kilonewtons',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r14nav3(qm(x,p.s),[[p.r?qm(x,p.r):null,'the square root of the density ratio is used, as for the true speed'],[qd(x,p.s),'the thrust is taken to grow in thin air'],[x,'the thrust is taken to stay the same, as the least drag does'],[qm(x,qm(p.s,p.s)),'the ratio is squared']]));
//@src
S('14·nav3.s_dial','14·nav3','knots','an airspeed dial',()=>{ const n=pk([120,160,200,240,250]), w=pk(WHO); return {v:Q(n),story:w+' reads the airspeed dial in a climbing plane at '+AT()+': '+n+' knots.'}; });
S('14·nav3.s_air','14·nav3','kelvin','the outside air high up',()=>{ const n=pk([200,220,240,250,260]), w=pk(WHO); return {v:Q(n),story:w+' reads a forecast for cruising height at '+AT()+': the air there is '+n+' kelvin.'}; });
S('14·nav3.s_run','14·nav3','metres','a landing run',()=>{ const n=pk([400,450,600,800,900]), w=pk(WHO); return {v:Q(n),story:w+' reads a light plane’s landing run at sea level off its handbook at '+AT()+': '+n+' metres.'}; });
