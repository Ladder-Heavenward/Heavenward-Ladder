/* 14·meas How Does a Sensor Turn the World Into a Signal? (measuring instruments, rung 14). Techniques: thermocouple, off-balance,
   load-cell, small-signal, halving-converter, sampling. Numbers only from the page: about 41 microvolts a degree near the bottom of the
   table and 42.5 near 400 °C; terminals at 25 °C worth 1.000 mV; stretch factor 2, output the supply over four times the gauge's share
   of change (5 V, 0.001 gives 2.5 mV); 2 mV a volt at a full load of 50 kg, 10 V supply; gain 1 + 49.4 kΩ over the gain resistor,
   gain 100; step the reference over two to the bits (2.5 V); four bits, 1.80 V of 2.5 gives 11; a fan at 50 turns a second filmed at 48
   and 52 frames, seen at 2 turns a second; sample at two and a half times the fastest repetition. Other strains, loads, gains, bits and
   frame rates are made-up cases. All techniques linked. */
//@nl
const W_r14meas=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* small-signal: the gain a sensor amplifier's maker gives, 1 + 49 400 ohms over the gain resistor */
nl('14·meas.gain',{cite:'the small-signal technique',mk:()=>({}),
  say:(p,x,nm)=>'a sensor amplifier’s maker gives its gain as 1 + 49 400 ohms over the gain resistor; the resistor is '+nm+' ohms: give the gain',
  f:x=>qpos(x)&&qlt(Q(49),x)?qa(Q(1),qd(Q(49400),x)):null,
  w:x=>W_r14meas(qa(Q(1),qd(Q(49400),x)),[['the 1 is left out',qd(Q(49400),x)],['1 is taken off instead of added',qsub(qd(Q(49400),x),Q(1))],['a zero of 49 400 is dropped',qa(Q(1),qd(Q(4940),x))],['the 1 is added to the resistor',qd(Q(49400),qa(x,Q(1)))]]),
  ln:(x,p,r)=>'G = 1 + 49 400 ÷ '+qs(x)+' = '+r});
/* halving-converter: a held voltage that is a share of the reference ends on the count, the whole part of share × 2ⁿ */
nl('14·meas.count',{cite:'the halving-converter technique',mk:()=>({n:pick([3,4,5])}),
  say:(p,x,nm)=>'a held voltage is '+nm+' of a halving converter’s reference; the converter bisects '+p.n+' times, keeping a 1 when the voltage is above the trial and a 0 when below: give the count it ends on, as a whole number',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(1))) return null; const v=qm(x,Q(Math.pow(2,p.n))), c=Math.floor(v.p/v.q); return c>=1&&v.q>1?Q(c):null; },
  w:(x,p)=>{ const v=qm(x,Q(Math.pow(2,p.n))), c=Math.floor(v.p/v.q), u=qm(x,Q(Math.pow(2,p.n)-1)), h=qm(x,Q(Math.pow(2,p.n-1))); return W_r14meas(Q(c),[['the count is rounded up to the step above',c+1],['the steps are taken as two to the bits less one',Math.floor(u.p/u.q)],['one halving too few is made',Math.floor(h.p/h.q)],['the bits are counted, not the steps',Math.floor(x.p*p.n/x.q)]]); },
  ln:(x,p,r)=>qs(x)+' × 2'+['','','²','³','⁴','⁵'][p.n]+' = '+qs(qm(x,Q(Math.pow(2,p.n))))+', whole part '+r});
/* sampling: a fast repetition seen in frames shows only its smallest move, a false slow */
nl('14·meas.alias',{cite:'the sampling technique',mk:()=>({F:pick([24,25,30,48,50,60])}),
  say:(p,x,nm)=>'a fan turns '+nm+' times a second and is filmed at '+p.F+' frames a second; the film shows only the smallest move from frame to frame: give how many turns a second it seems to make, forward or back',
  f:(x,p)=>{ const n=wh(x); if(!n||n<p.F||n>600) return null; const a=Math.abs(n-Math.round(n/p.F)*p.F); return a>0&&2*a<p.F?Q(a):null; },
  w:(x,p)=>{ const n=wh(x), a=Math.abs(n-Math.round(n/p.F)*p.F); return W_r14meas(Q(a),[['the turns a frame are given, not the turns a second',qd(x,Q(p.F))],['the frames a second are taken off once only',n-p.F],['the forward creep is counted though the fan seems to fall back',n%p.F],['the frame rate less the creep is given',p.F-a]]); },
  ln:(x,p,r)=>{ const n=wh(x), k=Math.round(n/p.F); return qs(x)+' − '+k+' × '+p.F+' = '+(n-k*p.F)+': '+r+' turns a second, '+(n-k*p.F>0?'forward':'back'); }});
sd('14·meas.counts','14·meas','gain resistors, shares and turning rates',()=>pick([pick([100,200,400,500,1000,260]),pick([Q(18,25),Q(3,4),Q(3,8),Q(5,8),Q(2,3),Q(9,20)]),pick([50,52,60,75,100,26])]));
//@st
const PS_r14meas=u=>{ const BS={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)(.*)$/.exec(String(u||'')); if(!m) return null; for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['centi',-2],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS[b]&&w!=='centi') return {e,lo:BS[b][0],hi:BS[b][1]}; } return null; };
const OK_r14meas=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const P=PS_r14meas(u); if(!P) return !!nice(v);
  for(const E of [9,6,3,0,-3,-6,-9]){ if(E<P.lo||E>P.hi) continue; const k=P.e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=BigInt(10)**BigInt(k); else d*=BigInt(10)**BigInt(-k); if(n%d===BigInt(0)){ const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } } return false; };
const V_r14meas=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14meas(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r14meas=a=>a.p/a.q;
/* thermocouple: degrees of the tip above the terminals to millivolts, by the chord's sensitivity */
T('14·meas.tc','14·meas','degrees','millivolts','the thermocouple technique',
  q=>{ if(!(q.v.p>0)||F_r14meas(q.v)>1200) return null; const c=pk([[Q(41,1000),'about 41 microvolts a degree, the chord near the bottom of its table'],[Q(17,400),'about 42.5 microvolts a degree, the chord near 400 °C']].filter(c=>OK_r14meas(qm(q.v,c[0]),'millivolts'))); return c?{s:c[0],t:c[1]}:null; },
  p=>'that is how far a thermocouple’s tip, nickel-chromium welded to nickel-aluminium, sits above the terminals where its wires end; its sensitivity there is '+p.t+': find the voltage it gives, in millivolts',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r14meas(qm(x,p.s),'millivolts',[[qm(x,qm(p.s,Q(1000))),'the microvolts are taken as millivolts'],[qm(x,qd(p.s,Q(1000))),'the microvolts are turned into volts, not millivolts'],[qd(x,p.s),'the degrees are divided by the sensitivity'],[qm(x,qe(p.s,Q(41,1000))?Q(17,400):Q(41,1000)),'the chord from the other end of the table is used']]));
/* thermocouple: millivolts read with the terminals at 25 °C to the voltage looked up, the cold end added */
T('14·meas.cold','14·meas','millivolts','millivolts','the thermocouple technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r14meas(q.v)>60||F_r14meas(q.v)<2) return null; const v=qa(q.v,Q(1)); return OK_r14meas(v,'millivolts')&&V_r14meas(v,'millivolts',[[qa(q.v,Q(-1)),''],[qa(q.v,Q(25)),''],[q.v,'']]).length===3?{}:null; },
  ()=>'that is a thermocouple’s voltage with its terminals at a room’s 25 °C, worth 1.000 mV on the table counted from 0 °C; the instrument adds that cold-end voltage before it looks up the table: find the voltage it looks up, in millivolts',
  (p,x)=>qa(x,Q(1)),
  (p,x)=>V_r14meas(qa(x,Q(1)),'millivolts',[[qa(x,Q(-1)),'the cold end is taken off, not added'],[qa(x,Q(25)),'the room’s 25 degrees are added as millivolts'],[x,'the cold end is left out, as if the terminals were at 0 °C']]),{par:1});
/* off-balance: volts across a strain-gauge bridge to the millivolts out, the supply over four times the gauge's share of change */
T('14·meas.bridge','14·meas','volts','millivolts','the off-balance technique',
  q=>{ if(!(q.v.p>0)||F_r14meas(q.v)>30) return null; const c=pk([[Q(1,1000),'0.001'],[Q(1,2000),'0.0005'],[Q(3,2000),'0.0015'],[Q(1,500),'0.002']].filter(c=>OK_r14meas(qm(q.v,qm(c[0],Q(500))),'millivolts'))); return c?{e:c[0],t:c[1]}:null; },
  p=>'that is the supply across a strain-gauge bridge balanced at rest, one arm a foil gauge of stretch factor 2 now stretched by '+p.t+' of its length; near balance the output is the supply over four times the gauge’s share of change in resistance: find the output in millivolts',
  (p,x)=>qm(x,qm(p.e,Q(500))),
  (p,x)=>V_r14meas(qm(x,qm(p.e,Q(500))),'millivolts',[[qm(x,qm(p.e,Q(2000))),'the four is left out'],[qm(x,qm(p.e,Q(250))),'the stretch factor is left out'],[qm(x,qm(p.e,Q(1000))),'the supply is taken over two, not four'],[qm(x,qm(p.e,Q(1,2))),'the volts are not turned into millivolts']]));
/* load-cell: millivolts out to kilograms, the reading over the supply as a share of the 2 mV a volt rating at full load */
T('14·meas.cell','14·meas','millivolts','kilograms','the load-cell technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[10,50],[10,100],[5,50],[5,20],[10,200]].filter(([V,L])=>F_r14meas(q.v)<=2*V&&OK_r14meas(qm(q.v,Q(L,2*V)),'kilograms'))); return c?{V:c[0],L:c[1]}:null; },
  p=>'that is a load cell’s output with '+p.V+' V of supply sensed at the cell; it is rated 2 millivolts a volt at its full load of '+p.L+' kg, and the reading over the supply is that share of the rating: find the load in kilograms',
  (p,x)=>qm(x,Q(p.L,2*p.V)),
  (p,x)=>V_r14meas(qm(x,Q(p.L,2*p.V)),'kilograms',[[qm(x,Q(p.L,2)),'the reading is not divided by the supply'],[qm(x,Q(p.L,p.V)),'the 2 millivolts a volt is left out'],[qm(x,Q(2*p.L,p.V)),'the rating multiplies instead of divides'],[qm(x,Q(p.L*p.V,2)),'the reading is multiplied by the supply']]));
/* small-signal: millivolts between two wires to volts out of a difference amplifier of gain G */
T('14·meas.amp','14·meas','millivolts','volts','the small-signal technique',
  q=>{ if(!(q.v.p>0)||F_r14meas(q.v)>500) return null; const G=pk([100,50,200,20,10].filter(G=>OK_r14meas(qm(q.v,Q(G,1000)),'volts'))); return G?{G}:null; },
  p=>'that is the gap between a load cell’s two output wires, each sitting near half the supply, fed to a difference amplifier with a gain of '+p.G+'; it multiplies the gap and ignores what the wires share: find the voltage at its output, in volts',
  (p,x)=>qm(x,Q(p.G,1000)),
  (p,x)=>V_r14meas(qm(x,Q(p.G,1000)),'volts',[[qm(x,Q(p.G)),'the millivolts are not turned into volts'],[qm(x,Q(1,1000*p.G)),'the gap is divided by the gain'],[qm(x,Q(p.G-1,1000)),'one is taken off the gain'],[qm(x,Q(p.G,1000000)),'the millivolts are turned into volts twice']]));
/* halving-converter: volts of reference to the step in millivolts, the reference over two to the bits */
T('14·meas.step','14·meas','volts','millivolts','the halving-converter technique',
  q=>{ if(!(q.v.p>0)||F_r14meas(q.v)>20) return null; const n=pk([3,4,5,6,8,10,12].filter(n=>OK_r14meas(qm(q.v,Q(1000,Math.pow(2,n))),'millivolts'))); return n?{n}:null; },
  p=>'that is the reference of a halving converter of '+p.n+' bits; its step is the reference over two to the '+p.n+', which is '+Math.pow(2,p.n).toLocaleString('en-US')+': find the step in millivolts',
  (p,x)=>qm(x,Q(1000,Math.pow(2,p.n))),
  (p,x)=>V_r14meas(qm(x,Q(1000,Math.pow(2,p.n))),'millivolts',[[qm(x,Q(1000,p.n)),'the reference is divided by the bits'],[qm(x,Q(1000,Math.pow(2,p.n-1))),'one halving too few is counted'],[qm(x,Q(1000,2*p.n)),'two times the bits is taken for two to the bits'],[qm(x,Q(1,Math.pow(2,p.n))),'the volts are not turned into millivolts']]));
/* sampling: hertz of the fastest repetition to the sampling rate, two and a half times */
T('14·meas.rate','14·meas','hertz','hertz','the sampling technique',
  q=>{ if(!(q.v.p>0)) return null; return OK_r14meas(qm(q.v,Q(5,2)),'hertz')?{}:null; },
  ()=>'that is the fastest repetition in a signal that matters; sampling must be more than twice as often, and since filters do not cut sharply a real instrument samples at two and a half times: find the sampling rate in hertz',
  (p,x)=>qm(x,Q(5,2)),
  (p,x)=>V_r14meas(qm(x,Q(5,2)),'hertz',[[qm(x,Q(2)),'exactly twice is taken, where more than twice is needed'],[qm(x,Q(1,2)),'the repetition is halved'],[qm(x,Q(2,5)),'the two and a half divides'],[qa(x,Q(5,2)),'two and a half is added']]));
//@src
S('14·meas.s_tip','14·meas','degrees','a kiln thermocouple',()=>{ const n=pk([100,200,300,375,400,500]), w=pk(WHO); return {v:Q(n),story:w+' reads from a kiln’s controller at '+AT()+' that its thermocouple’s tip sits '+n+' degrees above the terminals.'}; });
S('14·meas.s_bridge','14·meas','volts','a bridge supply',()=>{ const n=pk([5,10,12,2]), w=pk(WHO); return {v:Q(n),story:w+' sets the supply across a strain-gauge bridge at '+AT()+': '+n+' volts.'}; });
S('14·meas.s_cell','14·meas','millivolts','a load cell’s output',()=>{ const n=pk([Q(4),Q(8),Q(62,5),Q(16),Q(5)]), w=pk(WHO); return {v:n,story:w+' reads a bench scale’s load cell at '+AT()+': '+(n.q===1?String(n.p):'12.4')+' millivolts.'}; });
