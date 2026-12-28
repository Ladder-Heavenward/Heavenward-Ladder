/* 13·meas6 How Does a pH Meter Measure Acid? (measuring instruments, rung 13). Techniques: glass, reference, buffer, conductivity, one-ion.
   Numbers only from the page: about 59 mV a tenfold step at room temperature; glass about a hundred million ohms against a ten-megohm meter
   (59 × 10/110); buffers at pH 7 and 4, a line of about 56.5 mV a step; a standard of 1413 µS/cm, cell constant about 1; ions about
   2 parts in 100 faster for each degree, restated at 25 °C; an ion of two charges moves half the step. Meter ohms other than 10 megohms,
   probe slopes of 50, 56 and 60 mV, cell constants of 1/10, 1/2, 2 and 10, and sample temperatures of 10, 15 and 20 °C are cases.
   No link: the reference technique (a steady half-cell, a seeping junction) is about where the step comes from and how it goes wrong, with no
   amount worked on the page. Conductivity readings have no unit in the live web and none to join (no factor to dissolved salt on the page),
   so the conductivity technique is two number links. */
//@nl
const N_r13meas6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q<1||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* buffer: a sample's reading above the pH 7 buffer's, on a line falling s mV a step, to its pH: 7 − reading ÷ s */
nl('13·meas6.ph',{cite:'the buffer technique',mk:()=>({s:pick([50,56,59,60])}),
  say:(p,x,nm)=>'two buffers set a pH probe’s line so it falls '+p.s+' mV for each pH step, and a sample reads '+nm+' mV above the reading in the pH 7 buffer; give the sample’s pH',
  f:(x,p)=>{ if(!qpos(x)) return null; const d=qd(x,Q(p.s)); return qlt(d,Q(6))?qsub(Q(7),d):null; },
  w:(x,p)=>{ const d=qd(x,Q(p.s)); return N_r13meas6(qsub(Q(7),d),[['the line is read as rising, so the steps are added to 7',qa(Q(7),d)],['the pH 7 point is left out, so the steps alone are given',d],['the ideal 59 mV step is used, not the probe’s own line',p.s===59?null:qsub(Q(7),qd(x,Q(59)))],['the reading is divided into the step, not by it',qsub(Q(7),qd(Q(p.s),x))]]); },
  ln:(x,p,r)=>'pH = 7 − '+qs(x)+' ÷ '+p.s+' = '+r});
/* conductivity: a probe's conductance to the liquid's conductivity, times the cell constant */
nl('13·meas6.cell',{cite:'the conductivity technique',mk:()=>({k:pick([Q(1,10),Q(1,2),Q(2),Q(10)])}),
  say:(p,x,nm)=>'a conductivity probe whose cell constant, its gap over its plate area, is '+qs(p.k)+' a centimetre reads '+nm+' microsiemens in a liquid; give the liquid’s conductivity in microsiemens a centimetre',
  f:(x,p)=>qpos(x)?qm(x,p.k):null,
  w:(x,p)=>N_r13meas6(qm(x,p.k),[['the reading is divided by the cell constant',qd(x,p.k)],['the reading is taken as the liquid’s own value, as if every probe were alike',x],['the cell constant is added',qa(x,p.k)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+' = '+r});
/* conductivity: a reading at T °C restated at 25 °C, divided by 1 − 0.02 × (25 − T) */
nl('13·meas6.warm',{cite:'the conductivity technique',mk:()=>pick([{T:20,s:Q(9,10)},{T:15,s:Q(4,5)},{T:10,s:Q(7,10)}]),
  say:(p,x,nm)=>'a liquid at '+p.T+' °C reads a conductivity of '+nm+' microsiemens a centimetre, and its ions move about 2 parts in 100 slower for each degree below 25 °C; give its conductivity restated at 25 °C',
  f:(x,p)=>qpos(x)?qd(x,p.s):null,
  w:(x,p)=>N_r13meas6(qd(x,p.s),[['the share is taken off the reading instead of divided out',qm(x,p.s)],['the reading is left as it was, as if temperature did not matter',x],['the share is divided in twice',qd(qd(x,p.s),p.s)]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 − 0.02 × '+(25-p.T)+') = '+qs(x)+' ÷ '+qs(p.s)+' = '+r});
/* one-ion: an electrode for an ion of two charges moves 59 ÷ 2 mV a tenfold step */
nl('13·meas6.ion',{cite:'the one-ion technique',mk:()=>({}),
  say:(p,x,nm)=>'an electrode for an ion of two charges moves about 59 mV over the ion’s charge for each tenfold change of the ion; give how many millivolts it moves over '+nm+' tenfold steps',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=12?Q(59*n,2):null; },
  w:x=>{ const n=wh(x); return N_r13meas6(Q(59*n,2),[['the charge is left out, as for an ion of one charge',Q(59*n)],['the step is multiplied by the charge, not divided',Q(118*n)],['the steps are left out, so one step is given',Q(59,2)],['the step is halved twice',Q(59*n,4)]]); },
  ln:(x,p,r)=>'59 ÷ 2 × '+qs(x)+' = '+r});
sd('13·meas6.counts','13·meas6','probe readings and tenfold steps',()=>pick([1,2,3,4,5,6,28,56,59,100,112,118,150,200,300,500,1000]));
//@st
const B_r13meas6=BigInt, PR_r13meas6=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r13meas6={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r13meas6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r13meas6){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r13meas6[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r13meas6[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r13meas6(Math.round(v.p)), d=B_r13meas6(v.q); if(k>=0) n*=B_r13meas6(10)**B_r13meas6(k); else d*=B_r13meas6(10)**B_r13meas6(-k); if(n%d!==B_r13meas6(0)) continue; const t=n/d; if(t>=B_r13meas6(10)&&t<B_r13meas6(10000)) return true; } return false; };
const V_r13meas6=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13meas6(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r13meas6=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ok=cs.filter(p=>{ try{ return OK_r13meas6(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
SING['pH steps']='pH step';
/* glass: pH steps between two solutions to the voltage the glass moves, 59 mV a step */
const F_r13meas6_glass=(p,x)=>qm(x,Q(59)),
  W_r13meas6_glass=(p,x)=>V_r13meas6(F_r13meas6_glass(p,x),[[qm(x,Q(59,2)),'the half step of an ion of two charges is used'],[qa(x,Q(59)),'59 is added to the steps, not multiplied'],[qm(x,Q(590)),'a tenfold step is taken as ten times the voltage step'],[qd(Q(59),x),'59 is divided by the steps']],'millivolts');
T('13·meas6.glass','13·meas6','pH steps','millivolts','the glass technique',
  q=>qf(q.v)<=14?PK_r13meas6([{}],F_r13meas6_glass,W_r13meas6_glass,'millivolts',q):null,
  ()=>'that is how many pH steps, tenfold changes of hydrogen ions, lie between two solutions, and a wet glass bulb’s voltage moves by the same step, about 59 mV at room temperature, for each tenfold change: find how far its voltage moves, in millivolts',
  F_r13meas6_glass,W_r13meas6_glass);
/* glass: the glass's voltage to what a meter of R megohms shows, its share R ÷ (100 + R) */
const F_r13meas6_load=(p,x)=>qm(x,Q(p.R,100+p.R)),
  W_r13meas6_load=(p,x)=>V_r13meas6(F_r13meas6_load(p,x),[[qm(x,Q(100,100+p.R)),'the glass’s share is given, not the meter’s'],[x,'the meter is taken to draw nothing, as a pH meter’s input does'],[qm(x,Q(p.R,100)),'the meter’s ohms are set over the glass’s alone'],[qd(x,Q(100+p.R)),'the voltage is divided by the ohms added up']],'millivolts');
T('13·meas6.load','13·meas6','millivolts','millivolts','the glass technique',
  (q,c)=>PK_r13meas6([10,25,50,100,300,400].map(R=>({R})),F_r13meas6_load,W_r13meas6_load,'millivolts',q),
  p=>'that is the voltage across a glass bulb of about 100 megohms, read with an ordinary meter of only '+p.R+' megohms, which takes its share, '+p.R+' over 100 + '+p.R+', of the voltage while the glass keeps the rest: find what the meter shows, in millivolts',
  F_r13meas6_load,W_r13meas6_load);
//@src
S('13·meas6.s_two','13·meas6','pH steps','two solutions on a pH probe',()=>{ const n=pk([1,2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' dips a pH probe in two solutions at '+AT()+': the second holds '+(n===1?'ten':'10 to the power '+n)+' times fewer hydrogen ions than the first, '+n+' pH step'+(n===1?'':'s')+' higher.'}; });
S('13·meas6.s_buf','13·meas6','pH steps','two buffers for a pH meter',()=>{ const [a,b]=pk([[4,7],[7,10],[4,10]]), w=pk(WHO); return {v:Q(b-a),story:w+' sets a pH meter with buffers of pH '+a+' and pH '+b+' at '+AT()+': they stand '+(b-a)+' pH steps apart.'}; });
