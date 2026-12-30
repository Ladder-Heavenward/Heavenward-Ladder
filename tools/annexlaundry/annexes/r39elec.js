/* 39·elec How Does a Small Current Become a Large One? (electronics). Techniques: current-gain, base-resistor, three-states,
   transistor-slope, driver, control-path. The live web already holds 39·elec.beta, .base, .out, .vgain and .drive (current-gain,
   base-resistor, three-states, transistor-slope, driver), so this file adds only the control-path technique: the power steered is the
   steered path's own supply times its current, and the power gain is the power controlled over the power the control end takes.
   Numbers from the page: a relay coil of 50 mA; 5, 10 volt supplies. No link: stages in a row multiply current gains (100 × 100),
   whose products pass the number-link limit; the driver station already covers one stage. */
//@nl
/* control-path: the power gain is the power controlled over the power that steers it */
nl('39·elec.pgain',{cite:'the control-path technique',mk:()=>({c:pick([1,2,4,5,10])}),
  say:(p,x,nm)=>'the control end of a transistor takes '+p.c+' milliwatts, and its controlled path, fed by its own supply, carries '+nm+' milliwatts; give its power gain, the power controlled over the power that steers it',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,Q(p.c)); return qlt(Q(1),r)?r:null; },
  w:(x,p)=>{ const r=qd(x,Q(p.c)), o=[]; for(const [why,v] of [['the ratio is turned over',qd(Q(p.c),x)],['the two powers are multiplied',qm(x,Q(p.c))],['the control power is taken off, as if the part made the difference',qsub(x,Q(p.c))],['the two powers are added',qa(x,Q(p.c))],['the power controlled is given as the gain, the control end left out',x]]){ if(!(v.p>0)||v.q>12||v.p>999||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.c+' = '+r});
sd('39·elec.powers','39·elec','milliwatts steered',()=>pick([50,100,250,500,600,900]));
//@st
const OK_r39elec=v=>{ if(!v||!(v.p>0)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)/10-f)<1e-7; };
const EQ_r39elec=(a,b)=>a.p*b.q===b.p*a.q;
const V_r39elec=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r39elec(v)||EQ_r39elec(v,r)||o.some(z=>EQ_r39elec(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* control-path: the current in the controlled path times its own supply's voltage is the power steered */
T('39·elec.steer','39·elec','milliamps','watts','the control-path technique',
  q=>{ const V=pk([5,6,9,10,12,24].filter(V=>{ const y=qm(q.v,Q(V,1000)); return nice(y)&&OK_r39elec(y)&&qf(y)<=500; })); return V?{V}:null; },
  p=>'that current runs in the controlled path of a transistor, fed by its own '+p.V+' volt supply, not by the control end; the power it steers is that supply’s voltage times the current: find the power steered, in watts',
  (p,x)=>qm(x,Q(p.V,1000)),
  (p,x)=>V_r39elec(qm(x,Q(p.V,1000)),[[qm(x,Q(p.V)),'the milliamps are not turned into amps'],[qm(x,Q(3,5000)),'the base’s 0.6 volts is used in place of the supply'],[qd(x,Q(1000*p.V)),'the current is divided by the voltage'],[qm(x,Q(5*p.V-3,5000)),'the base’s 0.6 volts is taken off the supply']]));
//@src
S('39·elec.s_coil','39·elec','milliamps','a relay coil’s current',()=>{ const n=pk([20,25,40,50,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' reads the current a relay coil draws off its label at '+AT()+': '+n+' milliamps.'}; });
