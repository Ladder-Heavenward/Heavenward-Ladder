/* 14·elec How Fast Will a Motor Spin Under Load? (electrical engineering, rung 14). Techniques: push-back, turning-effect, half-speed,
   field, braking, self-feeding, set-supply, start. Numbers only from the page: a 12 volt winch of 0.5 ohms, 4 volts a 1,000 turns a
   minute (0.004), 24 amps held still, 8 at 2,000, free at 3,000; 0.04 newton-metres an amp, 0.96 at rest, 0.48 needs 1,500; most power
   V²/(4R) = 72 W at half speed; half field doubles the free speed; a 36 volt hub of 0.4 ohms at 0.12 volts per turn a minute, 330 turns
   giving 9 amps back; a lift motor at 0.2 volts per turn a minute, 0.5 ohms, 40 amps, 220 volts giving 1,000; a start held to 80 amps
   needs 2.25 ohms. Other supplies, constants and resistances are cases.
   No link: self-feeding (its critical resistance is read from a measured curve, not worked from an amount). */
//@nl
const W3_r14elec=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* field: cutting the field current to 1/m cuts the speed constant to 1/m, so the free-running speed is m times as high */
nl('14·elec.field',{cite:'the field technique',mk:()=>({m:pick([2,3,4])}),
  say:(p,x,nm)=>'a motor with a field winding runs free at '+nm+' hundred turns a minute; its field current is cut to '+(p.m===2?'a half':p.m===3?'a third':'a quarter')+', and both its constants with it: give its new free-running speed, in hundreds of turns a minute',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?qm(x,Q(p.m)):null,
  w:(x,p)=>W3_r14elec(qm(x,Q(p.m)),[['a weaker field is taken to slow the motor',qd(x,Q(p.m))],['the speed is taken not to move with the field',x],['the cut is squared',qm(x,Q(p.m*p.m))]]),
  ln:(x,p,r)=>'free speed = V ÷ k, k ÷ '+p.m+': '+qs(x)+' × '+p.m+' = '+r});
sd('14·elec.speeds','14·elec','free-running speeds, in hundreds of turns a minute',()=>pick([3,5,6,10,12,15,20,30]));
//@st
const SI_r14elec=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r14elec=(v,u)=>u?SI_r14elec(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r14elec=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14elec(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DZ_r14elec=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
const sub_r14elec=(a,b)=>qa(a,qn(b)), lt_r14elec=(a,b)=>a.p*b.q<b.p*a.q;
const VOLT_r14elec=[0,-9,9], AMP_r14elec=[0,-9,9], OHM_r14elec=[0,-3,9], WATT_r14elec=[0,-9,9];
/* the cases: supply, speed constant in volts per turn a minute, and winding resistance */
const M_r14elec=[{V:12,k:Q(1,100),R:Q(1,2)},{V:24,k:Q(1,50),R:Q(1,4)},{V:12,k:Q(1,250),R:Q(1,2)},{V:36,k:Q(3,25),R:Q(2,5)},{V:24,k:Q(1,125),R:Q(1,2)},{V:12,k:Q(1,500),R:Q(1,4)},{V:220,k:Q(1,5),R:Q(1,2)},{V:48,k:Q(1,50),R:Q(1,5)}];
const KS_r14elec=k=>DZ_r14elec(k)+' volts per turn a minute';
/* push-back: a supply's volts to the free-running speed, V ÷ k */
T('14·elec.free','14·elec','volts','turns a minute','the push-back technique',
  (q,c)=>{ const k=pk([Q(1,250),Q(3,25),Q(1,5),Q(1,100),Q(1,500),Q(1,50)].filter(k=>qf(q.v)<=400&&OK_r14elec(qd(q.v,k)))); return k?{k}:null; },
  p=>'that is the supply of a motor whose push-back is '+KS_r14elec(p.k)+'; it runs free where its push-back equals its supply and its current falls to nothing: find that speed, in turns a minute',
  (p,x)=>qd(x,p.k),
  (p,x)=>V3_r14elec(qd(x,p.k),[[qd(x,qm(Q(2),p.k)),'half the free-running speed, where power is greatest, is given'],[qm(x,qd(Q(1),qm(p.k,Q(1,10)))),'the constant is taken ten times too small'],[qm(x,qd(Q(1),qm(p.k,Q(10)))),'the constant is taken ten times too big']]));
/* push-back: the speed to the current drawn, (V − k n) ÷ R */
T('14·elec.draw','14·elec','turns a minute','amps','the push-back technique',
  (q,c)=>{ const cs=M_r14elec.filter(m=>qf(qm(m.k,q.v))>=m.V/4&&lt_r14elec(qm(m.k,q.v),Q(m.V))&&OK_r14elec(qd(sub_r14elec(Q(m.V),qm(m.k,q.v)),m.R),AMP_r14elec)); return cs.length?pk(cs):null; },
  p=>'that is the speed of a motor on a '+p.V+' volt supply, with '+DZ_r14elec(p.R)+' ohms in its winding and a push-back of '+KS_r14elec(p.k)+'; its current is the supply less the push-back, over the resistance: find the current, in amps',
  (p,x)=>qd(sub_r14elec(Q(p.V),qm(p.k,x)),p.R),
  (p,x)=>V3_r14elec(qd(sub_r14elec(Q(p.V),qm(p.k,x)),p.R),[[qd(Q(p.V),p.R),'the push-back is forgotten, as if the motor were held still'],[qd(qm(p.k,x),p.R),'the push-back alone is put over the resistance'],[qd(qa(Q(p.V),qm(p.k,x)),p.R),'the push-back is added to the supply'],[sub_r14elec(Q(p.V),qm(p.k,x)),'the resistance is left out']],AMP_r14elec));
/* braking: a speed above free-running to the current sent back, (k n − V) ÷ R */
T('14·elec.brake','14·elec','turns a minute','amps','the braking technique',
  (q,c)=>{ const cs=M_r14elec.filter(m=>lt_r14elec(Q(m.V),qm(m.k,q.v))&&qf(qm(m.k,q.v))<=2*m.V&&OK_r14elec(qd(sub_r14elec(qm(m.k,q.v),Q(m.V)),m.R),AMP_r14elec)); return cs.length?pk(cs):null; },
  p=>'that is the speed a load drives a motor at, above its free-running speed; the motor is on a '+p.V+' volt supply, with '+DZ_r14elec(p.R)+' ohms in its winding and a push-back of '+KS_r14elec(p.k)+', so its current reverses: find the current it sends back, in amps',
  (p,x)=>qd(sub_r14elec(qm(p.k,x),Q(p.V)),p.R),
  (p,x)=>V3_r14elec(qd(sub_r14elec(qm(p.k,x),Q(p.V)),p.R),[[qd(qm(p.k,x),p.R),'the supply is forgotten'],[qd(qa(qm(p.k,x),Q(p.V)),p.R),'the push-back is added to the supply'],[sub_r14elec(qm(p.k,x),Q(p.V)),'the resistance is left out, the volts taken as amps']],AMP_r14elec));
/* turning-effect: the current to the turning effect, c × I */
T('14·elec.torque','14·elec','amps','newton metres of turning push','the turning-effect technique',
  (q,c)=>{ const k=pk([Q(1,25),Q(1,20),Q(1,10),Q(1,50),Q(3,25),Q(1,5)].filter(k=>qf(q.v)<=500&&OK_r14elec(qm(q.v,k)))); return k?{k}:null; },
  p=>'that is the current a motor draws, and its turning effect is in proportion to its current, '+DZ_r14elec(p.k)+' newton-metres for each amp: find its turning effect, in newton-metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r14elec(qm(x,p.k),[[qd(x,p.k),'the current is divided by the constant'],[qm(x,qm(p.k,Q(10))),'the constant is read ten times too big'],[qd(qm(x,p.k),Q(2)),'the turning effect is halved, as at half speed']]));
/* turning-effect: the load's turning effect to the speed on the line, n = (V − T R ÷ c) ÷ k */
const N_r14elec=[{V:220,R:Q(1,2),c:Q(2),k:Q(1,5)},{V:110,R:Q(1,4),c:Q(1),k:Q(1,10)},{V:48,R:Q(1,5),c:Q(1,2),k:Q(1,50)},{V:12,R:Q(1,2),c:Q(1,25),k:Q(1,250)},{V:24,R:Q(1,2),c:Q(1,10),k:Q(1,125)},{V:36,R:Q(2,5),c:Q(1,5),k:Q(3,25)},{V:12,R:Q(1,4),c:Q(1,20),k:Q(1,500)},{V:48,R:Q(1,5),c:Q(1,5),k:Q(1,50)}];
const FN_r14elec=(p,x)=>qd(sub_r14elec(Q(p.V),qd(qm(x,p.R),p.c)),p.k);
T('14·elec.speed','14·elec','newton metres of turning push','turns a minute','the turning-effect technique',
  (q,c)=>{ const cs=N_r14elec.filter(m=>qf(q.v)>0&&lt_r14elec(qd(qm(q.v,m.R),m.c),Q(m.V))&&OK_r14elec(FN_r14elec(m,q.v))); return cs.length?pk(cs):null; },
  p=>'that is the turning effect a load needs from a motor on a '+p.V+' volt supply, with '+DZ_r14elec(p.R)+' ohms in its winding, '+DZ_r14elec(p.c)+' newton-metres for each amp and a push-back of '+KS_r14elec(p.k)+'; it runs where its turning-effect line gives that much: find its speed, in turns a minute',
  FN_r14elec,
  (p,x)=>V3_r14elec(FN_r14elec(p,x),[[qd(Q(p.V),p.k),'the free-running speed is given, as if there were no load'],[qd(qd(qm(x,p.R),p.c),p.k),'the speed is worked from the drop in the winding alone'],[qd(sub_r14elec(Q(p.V),qd(qm(x,p.R),p.c)),qm(Q(2),p.k)),'the speed is halved, as at most power'],[qd(sub_r14elec(Q(p.V),qm(qm(x,p.R),p.c)),p.k),'the turning effect is multiplied by the constant, not divided']]));
/* half-speed: the winding's ohms to the greatest power into motion, V² ÷ 4R */
T('14·elec.half','14·elec','ohms','watts','the half-speed technique',
  (q,c)=>{ const V=pk([6,12,24,36,48].filter(V=>qf(q.v)<=20&&OK_r14elec(qd(Q(V*V),qm(Q(4),q.v)),WATT_r14elec))); return V?{V}:null; },
  p=>'that is the resistance of the winding of a motor on a '+p.V+' volt supply; it gives its greatest power at half its free-running speed, where the push-back is half the supply: find that power, in watts',
  (p,x)=>qd(Q(p.V*p.V),qm(Q(4),x)),
  (p,x)=>V3_r14elec(qd(Q(p.V*p.V),qm(Q(4),x)),[[qd(Q(p.V*p.V),x),'the power drawn held still is given'],[qd(Q(p.V*p.V),qm(Q(2),x)),'the whole draw at half speed is given, the heat counted as work'],[qd(Q(p.V),qm(Q(4),x)),'the supply is not squared']],WATT_r14elec));
/* set-supply: a generator's volts to the motor's speed, (V − I R) ÷ k */
const G_r14elec=[{I:40,R:Q(1,2),k:Q(1,5)},{I:20,R:Q(1,2),k:Q(1,10)},{I:30,R:Q(2,5),k:Q(1,4)},{I:10,R:Q(1,2),k:Q(1,20)},{I:50,R:Q(1,5),k:Q(1,5)}];
T('14·elec.setv','14·elec','volts','turns a minute','the set-supply technique',
  (q,c)=>{ const cs=G_r14elec.filter(m=>lt_r14elec(qm(Q(m.I),m.R),q.v)&&qf(q.v)<=600&&OK_r14elec(qd(sub_r14elec(q.v,qm(Q(m.I),m.R)),m.k))); return cs.length?pk(cs):null; },
  p=>'that is the voltage a generator is set to give a motor fed from it alone; the motor carries '+p.I+' amps through '+DZ_r14elec(p.R)+' ohms in the loop and its push-back is '+KS_r14elec(p.k)+': find the motor’s speed, in turns a minute',
  (p,x)=>qd(sub_r14elec(x,qm(Q(p.I),p.R)),p.k),
  (p,x)=>V3_r14elec(qd(sub_r14elec(x,qm(Q(p.I),p.R)),p.k),[[qd(x,p.k),'the drop in the loop is forgotten'],[qd(qa(x,qm(Q(p.I),p.R)),p.k),'the drop in the loop is added'],[qd(sub_r14elec(x,Q(p.I)),p.k),'the current is taken off as if it were volts']]));
/* start: the supply's volts to the starting resistor that holds the start to I amps, V ÷ I − R */
const ST_r14elec=[{I:80,R:Q(1,2)},{I:48,R:Q(1,2)},{I:20,R:Q(1,4)},{I:40,R:Q(1,5)},{I:24,R:Q(2,5)},{I:60,R:Q(1,2)},{I:10,R:Q(1,2)}];
T('14·elec.start','14·elec','volts','ohms','the start technique',
  (q,c)=>{ const cs=ST_r14elec.filter(m=>lt_r14elec(qm(Q(m.I),m.R),q.v)&&OK_r14elec(sub_r14elec(qd(q.v,Q(m.I)),m.R),OHM_r14elec)); return cs.length?pk(cs):null; },
  p=>'that is the supply a motor is started from; at rest it has no push-back, its winding is '+DZ_r14elec(p.R)+' ohms, and the start is to be held to '+p.I+' amps by a resistor in a row with the winding: find that resistor, in ohms',
  (p,x)=>sub_r14elec(qd(x,Q(p.I)),p.R),
  (p,x)=>V3_r14elec(sub_r14elec(qd(x,Q(p.I)),p.R),[[qd(x,Q(p.I)),'the winding’s own resistance is forgotten'],[qa(qd(x,Q(p.I)),p.R),'the winding’s resistance is added'],[qd(Q(p.I),x),'the current is put over the voltage']],OHM_r14elec));
//@src
S('14·elec.s_batt','14·elec','volts','a motor’s battery',()=>{ const n=pk([12,24,36,48]), w=pk(WHO); return {v:Q(n),story:w+' fits a small motor to a '+n+' volt battery at '+AT()+'.'}; });
S('14·elec.s_spin','14·elec','turns a minute','a motor’s speed',()=>{ const n=pk([500,1000,1500,2000,2500]), w=pk(WHO); return {v:Q(n),story:w+' times a motor at '+AT()+': it spins at '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('14·elec.s_wind','14·elec','ohms','a motor’s winding',()=>{ const n=pk([Q(1,2),Q(1,4),Q(2,5),Q(1),Q(1,5)]), w=pk(WHO); return {v:n,story:w+' measures a motor’s winding at '+AT()+': '+String(n.p/n.q)+' ohms.'}; });
