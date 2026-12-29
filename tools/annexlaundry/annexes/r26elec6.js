/* 26·elec6 What Limits a Real Amplifier? (electrical engineering, rung 26). Techniques: pair, three-amplifier, loop-part, limit,
   one-part, slow-corner. Numbers only from the page: a shared voltage passes at R/(2R_T) (10 kΩ over 2 × 50 kΩ: 0.1); a gap is lifted
   by 1 + 2R/R_G; a crystal gives 4 pC a newton onto 100 pF (50 N: 2 V); a diode loop gives 60 mV more for each tenfold; the offset is
   multiplied by the noise gain 1 + R_f/R_in (2 mV × 100 = 0.2 V); gain times bandwidth is fixed (1 MHz over 100: 10 kHz); a divider's
   quiet opposition is its two resistors side by side. Other resistors, capacitors, gains and products are made-up cases.
   No link: the gap gain needs V_T = 0.0259 V and gives no tidy value; the top speed and the slow corner's margin need 2π and arctan. */
//@nl
const W_r26elec6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r26elec6=v=>!!v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
/* pair: a shared voltage passes a shared-tail pair at R/(2R_T) */
nl('26·elec6.shared',{cite:'the pair technique',mk:()=>({R:pick([10,20])}),
  say:(p,x,nm)=>'two matched transistors share a tail of '+nm+' kΩ, and each feeds a '+p.R+' kΩ resistor; give the gain at which a voltage shared by both inputs gets through to one output',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(Q(p.R),qm(x,Q(2))); return ok_r26elec6(r)?r:null; },
  w:(x,p)=>W_r26elec6(qd(Q(p.R),qm(x,Q(2))),[['the 2 is left out',qd(Q(p.R),x)],['the fraction is turned over',qd(qm(x,Q(2)),Q(p.R))],['the tail is halved again',qd(Q(p.R),qm(x,Q(4)))]]),
  ln:(x,p,r)=>p.R+' ÷ (2 × '+qs(x)+') = '+r});
/* three-amplifier: R_G between the two input amplifiers lifts the gap by 1 + 2R/R_G */
nl('26·elec6.three',{cite:'the three-amplifier technique',mk:()=>({R:pick([10,20,25,50])}),
  say:(p,x,nm)=>'two input amplifiers each feed '+p.R+' kΩ back to their minus inputs, and a resistor R_G of '+nm+' kΩ joins those inputs; give the gain by which the gap between the two wires is lifted',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qa(Q(1),qd(Q(2*p.R),x)); return ok_r26elec6(r)?r:null; },
  w:(x,p)=>W_r26elec6(qa(Q(1),qd(Q(2*p.R),x)),[['the 1 is left out',qd(Q(2*p.R),x)],['only one of the two resistors R is counted',qa(Q(1),qd(Q(p.R),x))],['the fraction is turned over',qa(Q(1),qd(x,Q(2*p.R)))]]),
  ln:(x,p,r)=>'1 + 2 × '+p.R+' ÷ '+qs(x)+' = '+r});
/* loop-part: a diode in the loop gives 60 mV more for each tenfold of input */
nl('26·elec6.decades',{cite:'the loop-part technique',mk:()=>({}),
  say:(p,x,nm)=>'a diode is fed back round an amplifier, so its output is −V_T times the log of the input current over I_s, 60 mV for each tenfold; the input grows by '+nm+' tenfolds: give how many millivolts the output moves',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=16?Q(60*n):null; },
  w:x=>{ const n=wh(x); return W_r26elec6(Q(60*n),[['V_T itself, about 26 mV, is taken as the step for each tenfold',26*n],['the ends are counted, one more step than the tenfolds',60*(n+1)],['the step is taken as 6 mV',6*n]]); },
  ln:(x,p,r)=>qs(x)+' × 60 = '+r});
/* limit: gain times bandwidth is fixed, so the loop's bandwidth is the product over the noise gain */
nl('26·elec6.bw',{cite:'the limit technique',mk:()=>({G:pick([1,2,4,10])}),
  say:(p,x,nm)=>'an amplifier chip’s gain falls to 1 at '+p.G+' MHz, and it is wired for a noise gain of '+nm+'; give the loop’s bandwidth in kHz',
  f:(x,p)=>{ if(!qpos(x)||qlt(x,Q(1))) return null; const r=qd(Q(1000*p.G),x); return ok_r26elec6(r)?r:null; },
  w:(x,p)=>W_r26elec6(qd(Q(1000*p.G),x),[['the answer is left in megahertz',qd(Q(p.G),x)],['the gain is multiplied by the product',qm(x,Q(1000*p.G))],['the product itself is given, as if the gain changed nothing',1000*p.G]]),
  ln:(x,p,r)=>p.G*1000+' kHz ÷ '+qs(x)+' = '+r});
/* one-part: the quiet opposition at a part across the top of a divider is the two resistors side by side */
nl('26·elec6.quiet',{cite:'the one-part technique',mk:()=>({b:pick([1,2,3])}),
  say:(p,x,nm)=>'a divider has '+nm+' kΩ on top and '+p.b+' kΩ below, and a capacitor is to be added across the top; with the input set to 0, give the quiet opposition seen at its place, in kΩ',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(qm(x,Q(p.b)),qa(x,Q(p.b))); return ok_r26elec6(r)?r:null; },
  w:(x,p)=>W_r26elec6(qd(qm(x,Q(p.b)),qa(x,Q(p.b))),[['the two are added, as if in a row',qa(x,Q(p.b))],['the held opposition, the top resistor alone, is given',x],['the product is not divided by the sum',qm(x,Q(p.b))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.b+' ÷ ('+qs(x)+' + '+p.b+') = '+r});
sd('26·elec6.sizes','26·elec6','tails, resistors, tenfolds and gains',()=>pick([pick([5,10,20,25,50]),pick([1,2,3,4,5,6]),pick([10,20,50,100])]));
//@st
const SI_r26elec6=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r26elec6=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26elec6(v);
const V_r26elec6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r26elec6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* loop-part: a push on a crystal giving 4 pC a newton, all of it landing on C pF fed back, to the output's size q/C in volts */
T('26·elec6.charge','26·elec6','newtons','volts','the loop-part technique',
  q=>{ const C=pk([100,200,400,1000].filter(C=>qf(q.v)<=5000&&OK_r26elec6(qm(q.v,Q(4,C))))); return C?{C}:null; },
  p=>'that is the push on a crystal force sensor that gives up 4 pC of charge for each newton; its amplifier holds the minus input at 0 V with '+p.C+' pF fed back, so all the charge lands on that capacitor and the output is q/C in size: find the size of the output in volts',
  (p,x)=>qm(x,Q(4,p.C)),
  (p,x)=>V_r26elec6(qm(x,Q(4,p.C)),[[qm(x,Q(4*p.C)),'the charge is multiplied by the capacitance'],[qm(x,Q(4,p.C*1000)),'picofarads are read as nanofarads'],[qm(x,Q(1,p.C)),'the 4 pC a newton is left out']]));
/* limit: an offset in millivolts at the input to the offset at the output in volts, times the noise gain 1 + R_f/R_in */
T('26·elec6.offset','26·elec6','millivolts','volts','the limit technique',
  q=>{ const o=pk([[99,1],[9,1],[49,1],[19,1],[999,1],[39,1]].filter(([f,i])=>qf(q.v)<=50&&OK_r26elec6(qm(q.v,Q(f+i,1000*i))))); return o?{f:o[0],i:o[1]}:null; },
  p=>'that is the offset a chip acts as if it had in its input; it is wired with '+p.f+' kΩ fed back and '+p.i+' kΩ to the ground, so anything at the inputs comes out times the noise gain 1 + R_f/R_in: find the offset at the output in volts',
  (p,x)=>qm(x,Q(p.f+p.i,1000*p.i)),
  (p,x)=>V_r26elec6(qm(x,Q(p.f+p.i,1000*p.i)),[[qm(x,Q(p.f,1000*p.i)),'the signal gain R_f/R_in is used, not the noise gain'],[qm(x,Q(p.f+p.i,p.i)),'the millivolts are not turned into volts'],[qd(x,Q(1000)),'the gain is left out']]));
//@src
S('26·elec6.s_press','26·elec6','newtons','a press on a force sensor',()=>{ const n=pk([10,20,25,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' presses a crystal force sensor at '+AT()+' with '+n+' newtons.'}; });
S('26·elec6.s_offset','26·elec6','millivolts','a chip’s offset',()=>{ const n=pk([1,2,3,5]), w=pk(WHO); return {v:Q(n),story:w+' reads a chip’s sheet at '+AT()+': it acts as if '+n+' mV sat in its input.'}; });
