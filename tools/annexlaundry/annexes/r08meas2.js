/* 8·meas2 How Does One Meter Measure Anything? (measuring instruments, rung 8). Techniques: range-cost, null-check, lead-cancel,
   cold-resistance, insulation-test, current-loop, equal-share, colour-band. Numbers only from the page: a coil of 2,000 Ω swinging
   fully at 50 μA, 20,000 Ω for each volt of range; corrections up to 0.06 V on a 10 V scale, 0.6%; a platinum coil with 1 Ω leads;
   a filament's share for each degree about 0.0045, running about 2,500 degrees above the room (hot over cold 12.25); insulation at
   500 V reading 2.5 μA, 200 MΩ; a factory test of twice the working voltage plus 1,000 V; 4 to 20 mA for 0 to 5 m, a 250 Ω
   resistor, a 24 V supply and a sensor needing 10 V; twelve boxes a tenfold made within a tenth, six within a fifth, twenty-four
   within a twentieth; tolerance bands brown 1%, red 2%, gold 5%, silver 10%. Made-up cases, said as such: a filament 2,000 degrees
   above the room, testers at 250 and 1,000 V, leads of 2 Ω, other scale lengths and tank depths.
   New unit: megohms (the insulation reading; no unit of the web means a million ohms), led out to kilohms.
   No link: the root that spaces the sizes (the twelfth root of ten) is not a rational; the colour band's digits and power of ten
   name a size by reading, and the link takes the tolerance band, the part with arithmetic. */
//@nl
const W3_r08meas2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* equal-share: a band of about half a step either side; bands of a fifth, a tenth, a twentieth go with 6, 12, 24 boxes a tenfold */
nl('8·meas2.drawer',{cite:'the equal-share technique',mk:()=>({}),
  say:(p,x,nm)=>'standard sizes step by equal shares, and a drawer of twelve boxes a tenfold steps by about a fifth with a band of a tenth either side, half a step; give how many boxes a tenfold a drawer needs whose sizes are made within '+nm+' percent',
  f:x=>{ const n=wh(x); return [5,10,20].includes(n)?Q(120/n):null; },
  w:x=>{ const n=wh(x); return W3_r08meas2(Q(120/n),[['the percent is taken as the count of boxes',n],['the band is taken as the whole step, not half',60/n],['every drawer is given twelve boxes',12],['the percent is set over a hundred, not over the step',100/n],['the band is taken as a quarter of the step',240/n]]); },
  ln:(x,p,r)=>'band '+qs(x)+'%, so a step of about '+(2*wh(x))+'%: 12 × 10 ÷ '+qs(x)+' = '+r});
sd('8·meas2.bands','8·meas2','tolerances in percent',()=>pick([5,10,20]));
//@st
const V3_r08meas2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['megohms']='megohm';
/* range-cost: a 50 μA meter has 20,000 Ω, 20 kΩ, for each volt of range */
T('8·meas2.rowres','8·meas2','volts','kilohms','the range-cost technique',
  q=>q.v.p>0&&qf(q.v)<=4000&&nice(qm(q.v,Q(20)))?{}:null,
  ()=>'that is the range of a voltage meter whose coil swings fully at 50 microamps, so it draws 50 microamps at full scale on every range and has 20,000 ohms for each volt: find its resistance on that range, in kilohms',
  (p,x)=>qm(x,Q(20)),
  (p,x)=>V3_r08meas2(qm(x,Q(20)),[[qm(x,Q(50)),'the full-scale microamps are taken as the ohms for each volt'],[qd(x,Q(20)),'the range is divided by the ohms for each volt'],[qm(x,Q(20000)),'the ohms are given as kilohms with no change'],[Q(2),'the coil’s 2,000 ohms alone are taken']]));
/* range-cost: an ammeter's coil takes its full-scale current times 2,000 Ω on every current range */
T('8·meas2.coilv','8·meas2','microamps','millivolts','the range-cost technique',
  q=>q.v.p>0&&qf(q.v)<=5000&&nice(qm(q.v,Q(2)))?{}:null,
  ()=>'that is the current at which a meter’s coil of 2,000 ohms swings fully; on every current range the bypass beside it carries the same voltage as the coil: find that voltage at full scale, in millivolts',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V3_r08meas2(qm(x,Q(2)),[[qm(x,Q(2000)),'microamps times ohms is given as millivolts with no change of unit'],[qd(x,Q(2)),'the current is divided by the resistance'],[qm(x,Q(20)),'a thousand is taken as a hundred in the change of unit']]));
/* null-check: the largest gap as a share of full scale */
T('8·meas2.gapshare','8·meas2','millivolts','percent','the null-check technique',
  (q,c)=>{ const F=pk([5,10,20,50].filter(F=>q.v.p>0&&qf(q.v)<=100*F&&nice(qd(q.v,Q(10*F))))); return F?{F}:null; },
  p=>'that is the largest gap between a meter’s readings and a balance that draws no current, checked at points across a scale of '+p.F+' volts: find how far any reading may be trusted, as a percent of full scale',
  (p,x)=>qd(x,Q(10*p.F)),
  (p,x)=>V3_r08meas2(qd(x,Q(10*p.F)),[[qd(qm(x,Q(100)),Q(p.F)),'the millivolts are read as volts'],[qd(x,Q(1000*p.F)),'the share is left as a fraction, not turned into percent'],[qd(x,Q(p.F)),'a volt is taken as a hundred millivolts']]));
/* lead-cancel: read through two leads, the leads' resistance adds to the sensor's */
T('8·meas2.twolead','8·meas2','ohms','ohms','the lead-cancel technique',
  (q,c)=>q.v.p>0&&qf(q.v)<=2000&&nice(q.v)?{r:pk([1,1,2])}:null,
  p=>'that is the resistance of a sensor coil far down a cable, read through its two leads, each of '+p.r+(p.r===1?' ohm':' ohms')+', in a row with it: find the resistance the meter sees, in ohms',
  (p,x)=>qa(x,Q(2*p.r)),
  (p,x)=>V3_r08meas2(qa(x,Q(2*p.r)),[[qa(x,Q(p.r)),'only one lead is counted'],[x,'the leads are taken to cancel, as four wires would'],[qa(x,Q(4*p.r)),'each lead is counted twice, going and coming']]),{par:1});
/* cold-resistance: switch-on current = running current × (1 + share × rise) */
T('8·meas2.surge','8·meas2','amps','amps','the cold-resistance technique',
  (q,c)=>{ const m=pk([[2500,Q(49,4),Q(45,4)],[2000,Q(10),Q(9)]].filter(m=>q.v.p>0&&nice(qm(q.v,m[1]))&&qf(qm(q.v,m[1]))<=600)); return m?{rise:m[0],k:m[1],s:m[2]}:null; },
  p=>'that is the running current of a lamp whose filament’s share for each degree is about 0.0045 and which runs '+p.rise.toLocaleString('en-US')+' degrees above the room, so its hot resistance over its cold is 1 + 0.0045 × '+p.rise.toLocaleString('en-US')+': find the current at switch-on, in amps',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r08meas2(qm(x,p.k),[[x,'the cold filament is taken to draw the running current'],[qm(x,p.s),'the 1 is left off the ratio'],[qd(x,p.k),'the ratio is turned over, as if cold were higher']]));
/* insulation-test: resistance = test voltage ÷ current; volts over microamps give megohms */
T('8·meas2.insul','8·meas2','microamps','megohms','the insulation-test technique',
  (q,c)=>{ const V=pk((q.sub?[500]:[500,500,250,1000]).filter(V=>q.v.p>0&&qf(q.v)<=50&&nice(qd(Q(V),q.v))&&qf(qd(Q(V),q.v))<=99999)); return V?{V}:null; },
  p=>'that is the current an insulation tester reads with '+p.V.toLocaleString('en-US')+' volts across the insulation of a mended heater'+(p.V===500?'':' (a '+p.V.toLocaleString('en-US')+' V tester)')+'; by the proportion law the resistance is the voltage over the current: find it in megohms',
  (p,x)=>qd(Q(p.V),x),
  (p,x)=>V3_r08meas2(qd(Q(p.V),x),[[qm(x,Q(p.V)),'the voltage is multiplied by the current'],[qd(x,Q(p.V)),'the current is set over the voltage'],[qd(Q(p.V),qm(x,Q(1000))),'the microamps are read as milliamps']]));
/* insulation-test: megohms to kilohms */
T('8·meas2.mtok','8·meas2','megohms','kilohms','the insulation-test technique',
  q=>q.v.p>0&&qf(q.v)<=99&&nice(qm(q.v,Q(1000)))?{}:null,
  ()=>'that is a resistance in megohms, a megohm being a million ohms and a kilohm a thousand: find it in kilohms',
  (p,x)=>qm(x,Q(1000)),
  (p,x)=>V3_r08meas2(qm(x,Q(1000)),[[qd(x,Q(1000)),'the megohms are divided by a thousand'],[qm(x,Q(100)),'a megohm is taken as a hundred kilohms'],[x,'the two units are taken as the same']]));
/* insulation-test: a factory overvoltage of twice the working voltage plus 1,000 V */
T('8·meas2.overv','8·meas2','volts','volts','the insulation-test technique',
  (q,c)=>q.v.p>0&&qf(q.v)<=1000&&nice(q.v)?{}:null,
  ()=>'that is the working voltage of new insulation; the factory puts twice the working voltage plus 1,000 volts across it for a minute: find the test voltage',
  (p,x)=>qa(qm(x,Q(2)),Q(1000)),
  (p,x)=>V3_r08meas2(qa(qm(x,Q(2)),Q(1000)),[[qm(x,Q(2)),'the 1,000 volts are left off'],[qa(x,Q(1000)),'the working voltage is not doubled'],[qm(qa(x,Q(1000)),Q(2)),'the 1,000 volts are doubled too']]),{par:1});
/* current-loop: a reading gets the same share of its span as the current has of 4 to 20 mA */
T('8·meas2.loopread','8·meas2','milliamps','metres','the current-loop technique',
  (q,c)=>{ if(!(qf(q.v)>4&&qf(q.v)<=20)) return null; const S=pk([5,5,2,4,8,10].filter(S=>nice(qm(qd(qa(q.v,Q(-4)),Q(16)),Q(S))))); return S?{S}:null; },
  p=>'that is the current a depth sensor sends down its loop, 4 milliamps for an empty tank and 20 for a depth of '+p.S+' metres: find the depth, in metres',
  (p,x)=>qm(qd(qa(x,Q(-4)),Q(16)),Q(p.S)),
  (p,x)=>V3_r08meas2(qm(qd(qa(x,Q(-4)),Q(16)),Q(p.S)),[[qm(qd(x,Q(20)),Q(p.S)),'the live zero is forgotten, so 0 milliamps is taken as empty'],[qm(qd(qa(x,Q(-4)),Q(20)),Q(p.S)),'the 4 is taken off the current but not off the span'],[qm(qd(x,Q(16)),Q(p.S)),'the 4 is taken off the span but not off the current']]),{par:1});
/* current-loop: the room's 250 Ω resistor turns the loop current into a voltage */
T('8·meas2.loopv','8·meas2','milliamps','volts','the current-loop technique',
  q=>q.v.p>0&&qf(q.v)<=20&&nice(qd(q.v,Q(4)))?{}:null,
  ()=>'that is the current in a loop that runs through a 250-ohm resistor at the control room’s input: find the voltage across the resistor',
  (p,x)=>qd(x,Q(4)),
  (p,x)=>V3_r08meas2(qd(x,Q(4)),[[qm(x,Q(250)),'milliamps times ohms is given as volts with no change of unit'],[qm(x,Q(4)),'the resistance is turned over'],[qd(x,Q(250)),'the current is divided by the resistance']]));
/* current-loop: the most resistance the wire may have: (supply − 10 V) ÷ 20 mA − 250 Ω */
T('8·meas2.wirebudget','8·meas2','volts','ohms','the current-loop technique',
  (q,c)=>q.v.p>0&&qf(q.v)>15&&qf(q.v)<=100&&nice(q.v)?{}:null,
  ()=>'that is the supply of a current loop whose sensor needs at least 10 volts across it and whose top current is 20 milliamps through a 250-ohm resistor: find the most resistance the wire may have, in ohms',
  (p,x)=>qa(qm(qa(x,Q(-10)),Q(50)),Q(-250)),
  (p,x)=>V3_r08meas2(qa(qm(qa(x,Q(-10)),Q(50)),Q(-250)),[[qm(qa(x,Q(-10)),Q(50)),'the room’s resistor is left in the wire’s share'],[qa(qm(x,Q(50)),Q(-250)),'the sensor’s 10 volts are forgotten'],[qm(x,Q(50)),'both the sensor and the resistor are forgotten']]),{par:1});
/* equal-share: a size made within a tenth reaches up to 11/10 of it */
T('8·meas2.bandtop','8·meas2','kilohms','kilohms','the equal-share technique',
  (q,c)=>q.v.p>0&&qf(q.v)<=5000&&nice(qm(q.v,Q(11,10)))?{}:null,
  ()=>'that is the marked size of a resistor from a drawer of twelve sizes a tenfold, each made within a tenth of its marked size: find the largest size it may truly be, in kilohms',
  (p,x)=>qm(x,Q(11,10)),
  (p,x)=>V3_r08meas2(qm(x,Q(11,10)),[[qa(x,Q(10)),'ten kilohms are added, not a tenth'],[qd(x,Q(10)),'the tenth itself is given'],[qm(x,Q(9,10)),'the bottom of the band is given']]));
/* colour-band: the last band gives the tolerance; the most a resistor may be off */
T('8·meas2.bandoff','8·meas2','ohms','ohms','the colour-band technique',
  (q,c)=>{ const m=pk([['gold',5],['silver',10],['red',2],['brown',1]].filter(m=>q.v.p>0&&qf(q.v)<=99999&&nice(qm(q.v,Q(m[1],100))))); return m?{c:m[0],t:m[1]}:null; },
  p=>'that is the size a resistor’s bands name, and its last band, set apart, is '+p.c+': find the most its true size may be off, in ohms',
  (p,x)=>qm(x,Q(p.t,100)),
  (p,x)=>V3_r08meas2(qm(x,Q(p.t,100)),[[qm(x,Q(p.t===10?5:10,100)),p.t===10?'silver is read as gold':'the band is read as silver, a tenth'],[Q(p.t),'the percent is taken as ohms'],[qm(x,Q(p.t===1?2:1,100)),p.t===1?'brown is read as red':'the band is read as brown, a hundredth']]));
//@src
S('8·meas2.s_loop','8·meas2','milliamps','a loop reading in a control room',()=>{ const n=pk([6,8,10,12,14,16,18,20]), w=pk(WHO); return {v:Q(n),story:w+' reads a tank’s depth loop in a control room at '+AT()+': '+n+' milliamps.'}; });
S('8·meas2.s_meg','8·meas2','megohms','an insulation tester’s dial',()=>{ const n=pk([2,5,10,20,50]), w=pk(WHO); return {v:Q(n),story:w+' reads an insulation tester’s dial on a mended heater at '+AT()+': '+n+' megohms.'}; });
S('8·meas2.s_insul','8·meas2','microamps','an insulation test',()=>{ const n=pk([Q(5,2),Q(5),Q(10),Q(20),Q(25),Q(50)]), w=pk(WHO); return {v:n,sub:'a 500-volt test',story:w+' tests the insulation of a mended heater at '+AT()+' with 500 volts and reads '+qs(n)+' microamps.'}; });
