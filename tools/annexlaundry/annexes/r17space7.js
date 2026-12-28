/* 17·space7 How Is a Station Powered and Cooled? (spacecraft, rung 17). Techniques: wing, tracking, night-side, two-loop, radiator.
   Numbers only from the page: the current is the power over the bus voltage (160 V, 124 V inside, 28 V on small satellites) and the cable
   heat goes as its square; the orbit joint turns 360° once an orbit of about 92 minutes (90, 96 and 120 are cases); up to 36 minutes of each orbit in shadow; orbits
   a day are 24 × 60 over the orbit's minutes; the store is the night's energy over the drain share (about 0.35, a third); a loop carries
   the flow times the heat per kilogram per degree times the rise (ammonia 4700; water's 4200 is the textbook value); a radiator glows
   from both faces (292 W a square metre each at 2 °C). Loads, orbits, rises and glows are cases.
   No new units. */
//@nl
const W3_r17space7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when its value is positive and showable and three distinct slips survive */
const NL_r17space7=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
/* wing: at the same power, k times the voltage cuts the current k times and the cable heat k² times */
NL_r17space7('17·space7.cable',{cite:'the wing technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a cable carrying a wing’s power warms by '+nm+' W; the same power is carried at '+p.k+' times the bus voltage, so the current is '+p.k+' times less and the heat goes as the current squared: give the cable’s heat now, in W',
  f:(x,p)=>qd(x,Q(p.k*p.k)),
  w:(x,p)=>W3_r17space7(qd(x,Q(p.k*p.k)),[['the heat is taken to fall as the current, not its square',qd(x,Q(p.k))],['the heat is taken to grow with the voltage squared',qm(x,Q(p.k*p.k))],['the voltage is doubled, not squared',qd(x,Q(2*p.k))],['the heat is taken to stay as it was, the power being the same',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+'² = '+r});
/* night-side: orbits a day, and so cycles of the store, from the orbit's minutes */
NL_r17space7('17·space7.orbits',{cite:'the night-side technique',mk:()=>({}),
  say:(p,x,nm)=>'a station circles the Earth once every '+nm+' minutes, and its batteries run one cycle each orbit: give the cycles in a day of 24 hours',
  f:x=>{ const n=wh(x); return n&&n>=80&&n<=1440?Q(1440,n):null; },
  w:x=>{ const n=wh(x); return W3_r17space7(Q(1440,n),[['an hour is used, not a day',Q(60,n)],['a day is taken as 24 × 100 minutes',Q(2400,n)],['the hours are divided by the minutes',Q(24,n)],['the minutes of a day are halved, as if only the night side counted',Q(720,n)]]); },
  ln:(x,p,r)=>'24 × 60 ÷ '+qs(x)+' = '+r});
sd('17·space7.counts','17·space7','orbit minutes and cable heats',()=>pick([pick([80,90,96,120,144,160]),pick([100,200,300,400,600,900])]));
//@st
const B_r17space7=BigInt, PR_r17space7=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9],['pico',-12]], BS_r17space7={watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: joules raw (whole, at most 99,999, four figures), an SI unit 1.0 to 999.9 with a front part, any other unit nice() */
const S4_r17space7=n=>{ let s=String(n).replace(/0+$/,''); return s.length<=4; };
const OK_r17space7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; if(u==='joules') return v.q===1&&v.p<=99999&&S4_r17space7(v.p);
  const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17space7){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17space7[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&(v.q>1||S4_r17space7(v.p)); const [lo,hi]=BS_r17space7[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17space7(Math.round(v.p)), d=B_r17space7(v.q); if(k>=0) n*=B_r17space7(10)**B_r17space7(k); else d*=B_r17space7(10)**B_r17space7(-k); if(n%d!==B_r17space7(0)) continue; const t=n/d; if(t>=B_r17space7(10)&&t<B_r17space7(10000)) return true; } return false; };
const V_r17space7=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17space7(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17space7=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r17space7(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17space7=(a,b)=>qa(a,qn(b));
/* tracking: minutes to the angle the orbit joint turns in them, once each orbit */
const F_r17space7_joint=(p,x)=>qm(x,Q(360,p.o)),
  W_r17space7_joint=(p,x)=>V_r17space7(F_r17space7_joint(p,x),[[qm(x,Q(360)),'the joint is taken to turn once a minute'],[qm(x,Q(p.o,360)),'the orbit’s minutes and the 360 are swapped'],[qm(x,Q(360,p.o-36)),'only the sunlit part of the orbit is counted for a turn'],[qm(x,Q(180,p.o)),'a half turn is taken for each orbit']],'degrees of angle');
T('17·space7.joint','17·space7','minutes','degrees of angle','the tracking technique',
  (q,c)=>qf(q.v)<=200?PK_r17space7([90,96,92,120].map(o=>({o})),F_r17space7_joint,W_r17space7_joint,'degrees of angle',q):null,
  p=>'that is a stretch of time on a station whose orbit takes '+p.o+' minutes; its orbit joint turns the outer truss once each orbit, so the wings keep facing the Sun: find the angle it turns in that time, in degrees',
  F_r17space7_joint,W_r17space7_joint);
/* wing: watts carried to the bus current, the power over the voltage */
const F_r17space7_amps=(p,x)=>qd(x,Q(p.v)),
  W_r17space7_amps=(p,x)=>V_r17space7(F_r17space7_amps(p,x),[[qd(x,Q(p.o)),'the '+p.o+' volts are used, not the '+p.v],[qd(x,Q(p.v*p.v)),'the power is divided by the voltage squared, as for the heat'],[qd(qm(x,Q(1000)),Q(p.v)),'the watts are taken as kilowatts'],[qm(x,Q(p.v,1000)),'the power is multiplied by the voltage']],'amps');
T('17·space7.amps','17·space7','watts','amps','the wing technique',
  (q,c)=>PK_r17space7([[160,28,'the bus voltage a large station uses'],[124,160,'the voltage the equipment inside the modules uses'],[28,160,'the bus voltage many small satellites use'],[120,28,'a high bus voltage'],[100,28,'a high bus voltage']].map(([v,o,s])=>({v,o,s})),F_r17space7_amps,W_r17space7_amps,'amps',q),
  p=>'that is the power sent along a station’s cables, carried at '+p.v+' volts, '+p.s+': the current is the power over the voltage: find it in amps',
  F_r17space7_amps,W_r17space7_amps);
/* night-side: kilowatts of load to the kilowatt-hours a night in shadow takes */
const F_r17space7_night=(p,x)=>qm(x,Q(p.t,60)),
  W_r17space7_night=(p,x)=>V_r17space7(F_r17space7_night(p,x),[[qm(x,Q(p.t)),'the minutes are not turned into hours'],[qm(x,Q(p.o,60)),'the whole orbit of '+p.o+' minutes is counted, not the shadow'],[qm(x,Q(p.t,100)),'an hour is taken as 100 minutes'],[qm(x,Q(p.o-p.t,60)),'the sunlit part is counted, not the shadow']],'kilowatt-hours');
T('17·space7.night','17·space7','kilowatts','kilowatt-hours','the night-side technique',
  (q,c)=>PK_r17space7([[36,92],[30,90],[45,96],[40,96],[36,96]].map(([t,o])=>({t,o})),F_r17space7_night,W_r17space7_night,'kilowatt-hours',q),
  p=>'that is the load a station’s batteries must carry on the night side; '+p.t+' minutes of each '+p.o+'-minute orbit are spent in the Earth’s shadow: find the energy the store gives each night, in kilowatt-hours',
  F_r17space7_night,W_r17space7_night);
/* night-side: a night's energy to the store installed, drained only to a share */
const F_r17space7_store=(p,x)=>qd(x,p.d),
  W_r17space7_store=(p,x)=>V_r17space7(F_r17space7_store(p,x),[[qm(x,p.d),'the energy is multiplied by the drain share'],[qd(x,sub_r17space7(Q(1),p.d)),'the share left in the store is used, not the share drained'],[x,'the store is drained to empty, sized for one night'],[qm(x,Q(2)),'the store is simply doubled for a spare']],'kilowatt-hours');
T('17·space7.store','17·space7','kilowatt-hours','kilowatt-hours','the night-side technique',
  (q,c)=>PK_r17space7([[Q(7,20),'0.35'],[Q(1,3),'a third'],[Q(1,4),'a quarter'],[Q(2,5),'0.4']].map(([d,s])=>({d,s})),F_r17space7_store,W_r17space7_store,'kilowatt-hours',q),
  p=>'that is the energy a station’s store gives each night; cycled every orbit, thousands of times a year, it is drained only to '+p.s+' of its store: find the store to install, in kilowatt-hours',
  F_r17space7_store,W_r17space7_store);
/* two-loop: an inside water loop's flow to the heat it carries, flow times heat per kilogram per degree times the rise */
const F_r17space7_flow=(p,x)=>qm(x,Q(4200*p.t)),
  W_r17space7_flow=(p,x)=>V_r17space7(F_r17space7_flow(p,x),[[qm(x,Q(4700*p.t)),'the ammonia’s 4700 is used for the water'],[qm(x,Q(4200)),'the rise in temperature is left out'],[qd(qm(x,Q(4200)),Q(p.t)),'the rise is divided, not multiplied'],[qm(x,Q(4200*p.t*2)),'the heat is counted in both loops']],'watts');
T('17·space7.flow','17·space7','kilograms of water a second','watts','the two-loop technique',
  (q,c)=>qf(q.v)<=10?PK_r17space7([5,6,8,10,12,14,15,20].map(t=>({t})),F_r17space7_flow,W_r17space7_flow,'watts',q):null,
  p=>'that is the flow of a pumped water loop past cold plates inside a station; water takes about 4200 joules a kilogram for each degree, and the loop warms by '+p.t+' degrees: find the heat it carries to the wall, in watts',
  F_r17space7_flow,W_r17space7_flow);
/* radiator: watts to shed to the area of radiator wing that glows from both faces */
const F_r17space7_rad=(p,x)=>qd(x,Q(2*p.g)),
  W_r17space7_rad=(p,x)=>V_r17space7(F_r17space7_rad(p,x),[[qd(x,Q(p.g)),'only one face is counted'],[qd(x,Q(4*p.g)),'both faces are counted twice'],[qm(x,Q(2,p.g)),'the 2 is put on top'],[qd(qm(x,Q(1000)),Q(2*p.g)),'the watts are taken as kilowatts']],'square metres');
T('17·space7.rad','17·space7','watts','square metres','the radiator technique',
  (q,c)=>PK_r17space7([292,250,300,200,280,320].map(g=>({g})),F_r17space7_rad,W_r17space7_rad,'square metres',q),
  p=>'that is the heat a station’s ammonia loop must shed; its radiator panels glow '+p.g+' W a square metre from each face, and they glow from both faces: find the radiator area in square metres, before sunlight and earthshine',
  F_r17space7_rad,W_r17space7_rad);
//@src
S('17·space7.s_load','17·space7','kilowatts','a station’s planning load',()=>{ const n=pk([40,50,60,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' plans the night-side load of a station at '+AT()+': '+n+' kilowatts.'}; });
S('17·space7.s_flow','17·space7','kilograms of water a second','a water loop on test',()=>{ const v=pk([Q(1,4),Q(1,2),Q(1),Q(2),Q(3,4)]), w=pk(WHO); return {v,story:w+' times the flow in a station’s inside water loop on a test rig at '+AT()+': '+qs(v)+' kilograms of water a second.'}; });
