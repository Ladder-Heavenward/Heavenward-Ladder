/* 7·phys4 How Do You Measure a Resistance Exactly? (physics, rung 7). Techniques: range, hidden-resistance, tapped-ring, bridge,
   slide-wire, tenths, four-wire, guard, loop. Numbers only from the page: a 1 mA coil of 50 Ω, bypass 50/(n − 1), top-up 10 V over
   1/1000 A less 50 Ω = 9,950 Ω; a cell 3/2 V open, 5/4 V across 10 Ω, a fall of 1/4 V at 1/8 A, 2 Ω; a 1 mA coil of 100 Ω in a loop
   of 1,000 Ω, range 1000/r mA; arms 100 and 1,000 Ω, 472 Ω gives 4,720 Ω; a standard cell balancing on a metre of wire; rows of
   tenths, switch steps 3 and 7 giving 37/100 of the whole; drive pair 1 A, leads 1/10 Ω each; a loop twice the cable, a : b = 1 : 3,
   x = 4 · 1/4 = 1 km. Standard cells of round voltages and other arms, currents and settings are teaching cases.
   No link: the guard technique makes a current zero whatever the numbers, so it has no amount to carry. */
//@st
const D3_r07phys4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r07phys4=(a,b)=>qa(a,qn(b));
/* range: ohms of a meter's coil to ohms of the bypass for n times its full-scale current, R/(n − 1) */
T('7·phys4.bypass','7·phys4','ohms','ohms','the range technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>99999) return null; const n=pk([2,3,4,5,6,10,11,21,51,101].filter(n=>nice(qd(q.v,Q(n-1)))&&qf(q.v)*(n-1)<=99999)); return n?{n}:null; },
  p=>'that is the resistance of a meter’s coil; to read currents up to '+p.n+' times its full-scale current, a bypass is joined side by side with it to carry all of the current except the meter’s share: find the bypass’s resistance in ohms',
  (p,x)=>qd(x,Q(p.n-1)),
  (p,x)=>D3_r07phys4(qd(x,Q(p.n-1)),[[qd(x,Q(p.n)),'the meter’s own share is forgotten, so the coil is divided by '+p.n],[qm(x,Q(p.n-1)),'the ratio is turned over, so the bypass comes out larger than the coil'],[qd(x,Q(p.n+1)),'the meter is counted as one more road, so the coil is divided by '+(p.n+1)],[x,'the bypass is made equal to the coil']]));
/* range: volts of range to ohms of top-up resistor, V over the full-scale current less the coil */
T('7·phys4.topup','7·phys4','volts','ohms','the range technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const o=[]; [[1000,'1 milliamp'],[100,'10 milliamps']].forEach(([k,s])=>[50,100].forEach(R=>{ const v=SB_r07phys4(qm(q.v,Q(k)),Q(R)); if(v.p>0&&nice(v)&&qf(v)+R<=99999) o.push({k,s,R}); })); return o.length?pk(o):null; },
  p=>'that is the top of the voltage range wanted from a meter that swings fully at '+p.s+', its coil '+p.R+' ohms; a top-up resistor in a row with the coil takes all of the voltage except the meter’s share, so the whole row is that voltage over the full-scale current: find the top-up resistor in ohms',
  (p,x)=>SB_r07phys4(qm(x,Q(p.k)),Q(p.R)),
  (p,x)=>D3_r07phys4(SB_r07phys4(qm(x,Q(p.k)),Q(p.R)),[[qm(x,Q(p.k)),'the coil’s own resistance is not taken off the whole row'],[qa(qm(x,Q(p.k)),Q(p.R)),'the coil is added to the row instead of taken off'],[SB_r07phys4(qd(x,Q(p.k)),Q(-p.R)),'the voltage is multiplied by the full-scale current, not divided, and the coil added on'],[qd(Q(p.k*p.R),Q(1)),'the coil’s resistance over the full-scale current is taken as the row']]));
/* hidden-resistance: volts of fall under load to ohms inside the cell, fall over current */
T('7·phys4.hidden','7·phys4','volts','ohms','the hidden-resistance technique',
  q=>{ if(!(q.v.p>0)) return null; const o=[]; [Q(1,8),Q(1,4),Q(1,2),Q(1),Q(2)].forEach(I=>[Q(3,2),Q(6),Q(9),Q(12)].forEach(E=>{ const v=qd(q.v,I); if(qf(q.v)<qf(E)&&nice(v)&&qf(v)<=1000) o.push({I,E}); })); return o.length?pk(o):null; },
  p=>'that is how far the reading across a cell’s ends falls, from its open reading of '+qs(p.E)+' volts, when it gives a current of '+qs(p.I)+' '+(qf(p.I)>1?'amps':'amp')+' into a load; the fall is spent inside it, on its hidden resistance: find that resistance in ohms',
  (p,x)=>qd(x,p.I),
  (p,x)=>D3_r07phys4(qd(x,p.I),[[qm(x,p.I),'the fall is multiplied by the current, not divided'],[qd(p.I,x),'the current is divided by the fall'],[qd(p.E,p.I),'the open reading is divided by the current, not the fall']]));
/* tapped-ring: ohms of ring between entry and tap to the milliamps of full scale, loop over r times 1 mA */
T('7·phys4.ring','7·phys4','ohms','milliamps','the tapped-ring technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const o=[[1000,100],[500,50],[2000,100]].filter(([L,C])=>qf(q.v)<L-C&&nice(qd(Q(L),q.v))&&qf(qd(Q(L),q.v))>=2); if(!o.length) return null; const m=pk(o); return {L:m[0],C:m[1]}; },
  p=>'that is the part of a tapped ring between the current’s entry and the tap; the ring is kept across a meter whose coil of '+p.C+' ohms swings fully at 1 milliamp, coil and ring making one loop of '+p.L.toLocaleString('en-US')+' ohms: find the full-scale current on that tap, in milliamps',
  (p,x)=>qd(Q(p.L),x),
  (p,x)=>D3_r07phys4(qd(Q(p.L),x),[[SB_r07phys4(qd(Q(p.L),x),Q(1)),'the meter’s own milliamp is left out of the current'],[qd(Q(p.C),x),'the coil’s resistance is used for the whole loop'],[qd(Q(p.L-p.C),x),'the ring alone, without the coil, is used for the loop'],[qd(x,Q(p.L)),'the range is taken to grow with the part of the ring, not as one over it']]));
/* bridge: ohms of the known resistor at balance to ohms of the unknown, times the ratio arms */
T('7·phys4.bridge','7·phys4','ohms','ohms','the bridge technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const o=[[100,1000],[1000,100],[10,100],[100,10],[1000,10000]].filter(([a,b])=>{ const v=qm(q.v,Q(b,a)); return nice(v)&&qf(v)<=99999&&qf(qm(q.v,Q(a+b,a)))<=99999; }); if(!o.length) return null; const m=pk(o); return {a:m[0],b:m[1]}; },
  p=>'that is the setting of the adjustable known resistor in a balance bridge at its balance point; one row is '+p.a.toLocaleString('en-US')+' ohms then '+p.b.toLocaleString('en-US')+' ohms, the other the known resistor then the unknown, and the meter between the middles reads zero, so the two ratios are equal: find the unknown in ohms',
  (p,x)=>qm(x,Q(p.b,p.a)),
  (p,x)=>D3_r07phys4(qm(x,Q(p.b,p.a)),[[qm(x,Q(p.a,p.b)),'the ratio of the arms is turned over'],[x,'the ratio arms are left out'],[qm(x,Q(p.a+p.b,p.a)),'the two arms are added on top']]));
/* slide-wire: centimetres of balance length to volts, against a standard cell's balance */
T('7·phys4.slide','7·phys4','centimetres','volts','the slide-wire technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>100) return null; const o=[[Q(1),40],[Q(1),50],[Q(3,2),60],[Q(2),80],[Q(1),25]].filter(([s,l])=>nice(qm(q.v,qd(s,Q(l))))); if(!o.length) return null; const m=pk(o); return {s:m[0],l:m[1]}; },
  p=>'that is where along a metre of even wire, a steady battery across its ends, a cell balances with no current through it; a standard cell made to give '+qs(p.s)+' '+(qe(p.s,Q(1))?'volt':'volts')+' balances at '+p.l+' centimetres, and two voltages stand as their balance lengths: find the cell’s voltage, in volts',
  (p,x)=>qm(x,qd(p.s,Q(p.l))),
  (p,x)=>D3_r07phys4(qm(x,qd(p.s,Q(p.l))),[[qm(x,qd(Q(p.l),p.s)),'the standard’s length and voltage are put the wrong way up'],[qm(x,p.s),'the standard’s balance length is left out'],[qd(qm(x,p.s),Q(100)),'the length is taken as a share of the whole metre, not of the standard’s length']]));
/* tenths: volts across two rows of tenths to the millivolts at switch steps a and b */
T('7·phys4.tenths','7·phys4','volts','millivolts','the tenths technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>100||!nice(q.v)) return null; const a=pk([1,2,3,4,5,6,7,8,9]), b=pk([1,2,3,4,5,6,7,8,9].filter(b=>b!==a)); return {a,b}; },
  p=>'that is the whole voltage across two rows of resistors that divide a voltage into tenths and then the chosen tenth into tenths again; the first switch is on its step '+p.a+' and the second on its step '+p.b+': find the output, in millivolts',
  (p,x)=>qm(x,Q(100*p.a+10*p.b)),
  (p,x)=>D3_r07phys4(qm(x,Q(100*p.a+10*p.b)),[[qm(x,Q(100*p.b+10*p.a)),'the two switches are read the wrong way round'],[qm(x,Q(100*(p.a+p.b))),'the second row is taken to give tenths of the whole voltage too'],[qm(x,Q(p.a*10+p.b)),'the share is read in hundredths, not changed to millivolts'],[qm(x,Q(10*p.a+p.b,100)),'the share is given in volts, not in millivolts']]));
/* four-wire: millivolts on the sense pair to ohms, over the drive current */
T('7·phys4.four','7·phys4','millivolts','ohms','the four-wire technique',
  q=>{ if(!(q.v.p>0)) return null; const I=pk([Q(1),Q(2),Q(1,2),Q(5),Q(10)].filter(I=>{ const v=qd(q.v,qm(I,Q(1000))); return nice(v)&&qf(v)<=1; })); return I?{I}:null; },
  p=>'that is the reading of a sense pair clipped just inside a drive pair that carries a steady '+qs(p.I)+' '+(qf(p.I)>1?'amps':'amp')+' through a short bar; each lead of the meter is 1/10 ohm, and the sense pair carries almost no current: find the bar’s resistance in ohms',
  (p,x)=>qd(x,qm(p.I,Q(1000))),
  (p,x)=>D3_r07phys4(qd(x,qm(p.I,Q(1000))),[[qd(x,p.I),'the millivolts are taken as volts'],[qa(qd(x,qm(p.I,Q(1000))),Q(1,5)),'the two leads are counted, as in a two-wire reading'],[qm(x,qd(p.I,Q(1000))),'the reading is multiplied by the current, not divided']]));
/* loop: kilometres of cable to kilometres to the fault, twice the cable times a over a + b */
T('7·phys4.loop','7·phys4','kilometres','kilometres','the loop technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const o=[[1,3],[1,4],[1,5],[2,3],[1,7],[3,5],[1,2]].filter(([a,b])=>nice(qm(q.v,Q(2*a,a+b)))); if(!o.length) return null; const m=pk(o); return {a:m[0],b:m[1]}; },
  p=>'that is the length of a buried cable with two cores of the same copper, one touching wet ground at a fault; at the far end the faulty core is joined to the sound one, and at the near end a bridge balances with its ratio arms at '+p.a+' : '+p.b+', the first arm on the faulty core: find the distance to the fault, in kilometres',
  (p,x)=>qm(x,Q(2*p.a,p.a+p.b)),
  (p,x)=>D3_r07phys4(qm(x,Q(2*p.a,p.a+p.b)),[[qm(x,Q(p.a,p.a+p.b)),'the cable’s length is used, not the loop’s, twice as long'],[qm(x,Q(2*p.a,p.b)),'the first arm is set over the second, not over their sum'],[qm(x,Q(2*p.b,p.a+p.b)),'the other arm is used, so the distance is read from the far end round']]));
//@src
S('7·phys4.s_coil','7·phys4','ohms','a meter’s coil',()=>{ const n=pk([50,100,200,500]), w=pk(WHO); return {v:Q(n),story:w+' reads the coil of a bench meter at '+AT()+': '+n+' ohms.'}; });
S('7·phys4.s_cable','7·phys4','kilometres','a buried cable',()=>{ const n=pk([2,3,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' looks up a buried cable between two villages at '+AT()+': it is '+n+' kilometres long.'}; });
