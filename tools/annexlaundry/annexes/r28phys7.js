/* 28·phys7 Which Heat Quantities Hang Together? (physics, rung 28). Techniques: counting, shared-strength, ratio, three-number,
   slope-jump, symmetric-link.
   Numbers from the page: knobs 2 + P(C − 1), equations C(P − 1), freedoms C − P + 2, one more equation for each reaction or fixed share
   (ice, salt and brine: 2 − 3 + 2 = 1); C + 1 free strengths in a phase; (∂x/∂y)_z = [x, z]/[y, z]; sinking water warms about 0.015 K
   for each megapascal and a kilometre adds about 10 MPa; heat carried per charge Π = Tσ, 200 microvolts per kelvin at 300 K giving
   0.06 joules a coulomb, 0.06 watts for each ampere. Bracket values, temperatures and other thermo-powers are cases.
   No link: the slope-jump test Δc_p Δκ = Tv(Δα)² needs four measured jumps at once, and c_p − c_V = TVα²/κ is only given for water
   to two figures (27 J/K) from rounded inputs. */
//@nl
const W_r28phys7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* counting: freedoms C − P + 2, less one for each reaction among the parts */
nl('28·phys7.free',{cite:'the counting technique',mk:()=>({P:pick([1,2,3]),r:pick([0,0,1])}),
  say:(p,x,nm)=>'a mixture of '+nm+' parts sits at rest in '+p.P+' '+(p.P===1?'phase':'phases')+(p.r?', and one reaction ties the parts':'')+'; give how many knobs it can still choose',
  f:(x,p)=>{ const c=wh(x); if(!c||c<1||c>40) return null; const F=c-p.P+2-p.r; return F>=1?Q(F):null; },
  w:(x,p)=>{ const c=wh(x), F=c-p.P+2-p.r; return W_r28phys7(Q(F),[['the 2 for temperature and pressure is left out',Q(c-p.P-p.r)],[p.r?'the reaction is not counted as an equation':'phases and parts are swapped',p.r?Q(c-p.P+2):Q(p.P-c+2)],['the phases are added, not taken away',Q(c+p.P+2-p.r)],['the parts are taken away, not added',Q(p.P+2-p.r-c)]]); },
  ln:(x,p,r)=>'F = C − P + 2'+(p.r?' − 1':'')+' = '+qs(x)+' − '+p.P+' + 2'+(p.r?' − 1':'')+' = '+r});
/* counting: the knobs before any equation, 2 + P(C − 1) */
nl('28·phys7.knobs',{cite:'the counting technique',mk:()=>({P:pick([2,3,4])}),
  say:(p,x,nm)=>'a mixture of '+nm+' parts sits in '+p.P+' phases that touch, sharing one temperature and one pressure, each phase with shares that add to 1; give how many knobs there are before the equal-cost equations',
  f:(x,p)=>{ const c=wh(x); return c&&c>=1&&c<=40?Q(2+p.P*(c-1)):null; },
  w:(x,p)=>{ const c=wh(x); return W_r28phys7(Q(2+p.P*(c-1)),[['the shares are all counted, though they add to 1',Q(2+p.P*c)],['temperature and pressure are left out',Q(p.P*(c-1))],['the equations, C(P − 1), are counted instead',Q(c*(p.P-1))]]); },
  ln:(x,p,r)=>'knobs = 2 + P(C − 1) = 2 + '+p.P+' · ('+qs(x)+' − 1) = '+r});
/* shared-strength: a phase of C parts has C + 2 strengths tied by one equation */
nl('28·phys7.strength',{cite:'the shared-strength technique',mk:()=>({}),
  say:(p,x,nm)=>'one phase holds '+nm+' parts, so it has a temperature, a pressure and a chemical potential for each part, and doubling every amount ties them by one equation; give how many of them are free',
  f:x=>{ const c=wh(x); return c&&c>=1&&c<=40?Q(c+1):null; },
  w:x=>{ const c=wh(x); return W_r28phys7(Q(c+1),[['the tie is forgotten',Q(c+2)],['the chemical potentials are taken as all tied',Q(2)],['temperature and pressure are left out and the tie kept',Q(c-1)],['only the chemical potentials are counted',Q(c)]]); },
  ln:(x,p,r)=>'free = C + 2 − 1 = '+qs(x)+' + 1 = '+r});
/* ratio: (∂x/∂y)_z = [x, z]/[y, z] */
nl('28·phys7.ratio',{cite:'the ratio technique',mk:()=>({k:pick([Q(1),Q(2),Q(3),Q(1,2),Q(3,2),Q(4)])}),
  say:(p,x,nm)=>'the determinant [y, z] of the slopes of y and z along temperature and pressure is '+nm+', and [x, z] is '+qs(p.k)+'; give the slope of x along y with z held still',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(p.k,x); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r28phys7(qd(p.k,x),[['the ratio is turned upside down',qd(x,p.k)],['the brackets are multiplied',qm(x,p.k)],['the held quantity’s bracket is left out, so [x, z] is taken as the slope',p.k]]),
  ln:(x,p,r)=>'(∂x/∂y)_z = [x, z]/[y, z] = '+qs(p.k)+'/'+qs(x)+' = '+r});
sd('28·phys7.counts','28·phys7','parts, phases and brackets',()=>pick([pick([1,2,3,4,5]),pick([Q(1,2),Q(2),Q(3),Q(4),Q(6)])]));
//@st
const F_r28phys7=v=>v.p/v.q;
const SI_r28phys7=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||F_r28phys7(v)>99999) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r28phys7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!SI_r28phys7(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* three-number: sinking a kilometre in the sea adds about 10 megapascals */
const WS_r28phys7=x=>V_r28phys7(qm(x,Q(10)),[[x,'a kilometre is taken to add one megapascal'],[qm(x,Q(100)),'a kilometre is taken to add a hundred'],[qd(x,Q(10)),'the depth is divided by ten']]);
T('28·phys7.sink','28·phys7','kilometres','megapascals','the three-number technique',
  q=>{ const v=F_r28phys7(q.v); return v>0&&v<=11&&SI_r28phys7(qm(q.v,Q(10)))&&WS_r28phys7(q.v).length===3?{}:null; },
  ()=>'that is how far a parcel of sea water sinks, and each kilometre of water above it adds about 10 megapascals of pressure: find the pressure it gains, in megapascals',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>WS_r28phys7(x));
/* three-number: water at 20 °C squeezed with no heat in warms TVα/c_p, about 0.015 K for each megapascal */
const WT_r28phys7=x=>V_r28phys7(qm(x,Q(3,200)),[[qd(x,Q(3,200)),'the pressure is divided by the slope'],[qm(x,Q(3,20)),'the warming for a kilometre’s sinking is used for each megapascal'],[qm(x,Q(3,2000)),'the slope is read a place too small'],[qm(x,Q(1,1000)),'the temperature is put in as 20 degrees Celsius, not 293 kelvin, about a fifteenth of the slope']]);
T('28·phys7.warm','28·phys7','megapascals','kelvin','the three-number technique',
  q=>{ const v=F_r28phys7(q.v); return v>0&&v<=200&&SI_r28phys7(qm(q.v,Q(3,200)))&&WT_r28phys7(q.v).length===3?{}:null; },
  ()=>'that is the pressure added to water near 20 °C as it sinks slowly, taking in no heat; filling the brackets from its swell, give and heat per degree, its temperature climbs TVα/c_p, about 0.015 kelvin for each megapascal: find how much it warms, in kelvin',
  (p,x)=>qm(x,Q(3,200)),
  (p,x)=>WT_r28phys7(x));
/* symmetric-link: the heat carried per charge is T times the volts per kelvin */
const WP_r28phys7=(x,s)=>V_r28phys7(qm(x,Q(s,1000)),[[qm(x,Q(s,1000000)),'the microvolts are taken as millivolts twice over, giving volts'],[Q(s,1000),'the temperature is left out'],[qm(x,Q(s)),'the microvolts are read as millivolts'],[qd(Q(s*1000),x),'the volts per kelvin are divided by the temperature']]);
T('28·phys7.peltier','28·phys7','kelvin','millivolts','the symmetric-link technique',
  q=>{ const v=F_r28phys7(q.v); if(v<100||v>1000) return null; const s=pk([100,150,200,250].filter(s=>SI_r28phys7(qm(q.v,Q(s,1000)))&&WP_r28phys7(q.v,s).length===3)); return s?{s}:null; },
  p=>'that is the temperature of semiconductor blocks whose temperature difference makes '+p.s+' microvolts for each kelvin; the link grid equals itself turned on its side, so the heat carried per coulomb is T times that: find it in millivolts, millijoules for each coulomb',
  (p,x)=>qm(x,Q(p.s,1000)),
  (p,x)=>WP_r28phys7(x,p.s));
/* symmetric-link: a current through the blocks carries heat at Tσ for each ampere */
const WA_r28phys7=(x,k)=>V_r28phys7(qm(x,Q(k)),[[qd(Q(k),x),'the heat for each ampere is divided by the current'],[qm(x,Q(k,1000)),'the millivolts are taken as volts and turned into milliwatts again'],[qa(x,Q(k)),'the current is added']]);
T('28·phys7.carry','28·phys7','amps','milliwatts','the symmetric-link technique',
  q=>{ const v=F_r28phys7(q.v); if(v<=0||v>50) return null; const c=pk([[300,200],[250,200],[300,150],[400,250],[200,200]].filter(([T,s])=>SI_r28phys7(qm(q.v,Q(T*s/1000)))&&WA_r28phys7(q.v,T*s/1000).length===3)); return c?{T:c[0],s:c[1]}:null; },
  p=>'that is the current through a cooler’s semiconductor blocks at '+p.T+' K, whose temperature difference makes '+p.s+' microvolts for each kelvin, so each coulomb carries '+qs(Q(p.T*p.s,1000))+' millijoules of heat: find the heat carried, in milliwatts',
  (p,x)=>qm(x,Q(p.T*p.s,1000)),
  (p,x)=>WA_r28phys7(x,p.T*p.s/1000));
//@src
S('28·phys7.s_deep','28·phys7','kilometres','sea water sinking',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' follows a float in sinking sea water from '+AT()+': it goes down '+n+' '+(n===1?'kilometre':'kilometres')+'.'}; });
S('28·phys7.s_block','28·phys7','kelvin','a cooler’s blocks',()=>{ const n=pk([250,280,300,320,350,400]), w=pk(WHO); return {v:Q(n),story:w+' reads the blocks of a drinks cooler at '+AT()+': they sit at '+n+' kelvin.'}; });
