/* 24·meas How Are Volts and Ohms Fixed by Nature? (measuring instruments, rung 24). Techniques: junction-chip, switchable-chip, shelf,
   turns-ratio, electron-pump, carrying. Numbers only from the page: blocks of junctions in doubling sizes switched to minus one, nought
   or plus one (13 = 8 + 4 + 1, any count from −31 to 31 with five blocks); shelves at R_K over a whole number i; currents in the inverse
   ratio of the turns; the clock's share of error passes straight into the volt; a box's line through dated readings read at a middle
   date; standard resistors of 1, 100 and 10 000 ohms, a box of 10 V. Turns, shelves, clock errors, drifts and miss shares are made-up cases.
   No link: the junction chip's own voltage, N f / K_J, and the pump's current, e f, need K_J and e, whose values are not short exact
   numbers; the settling wait after a trip is τ times a log, not exact; the three-standards check comes to 2 and asks nothing. */
//@nl
const W_r24meas=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* switchable-chip: m blocks of sizes 1, 2, 4, … each switched to −1, 0 or +1 reach any whole count up to 2ᵐ − 1 */
nl('24·meas.blocks',{cite:'the switchable-chip technique',mk:()=>({}),
  say:(p,x,nm)=>'a switchable junction chip has '+nm+' blocks of junctions whose sizes double from 1, each block switched to minus one, nought or plus one; give the largest whole count of steps it can call up',
  f:x=>{ const m=wh(x); return m&&m>=2&&m<=9?Q(Math.pow(2,m)-1):null; },
  w:x=>{ const m=wh(x); return W_r24meas(Q(Math.pow(2,m)-1),[['the next doubling, which no block has, is counted',Math.pow(2,m)],['only the largest block is counted',Math.pow(2,m-1)],['the counts below nought are counted too, giving how many counts there are',Math.pow(2,m+1)-1],['each block is taken as one step',m]]); },
  ln:(x,p,r)=>'1 + 2 + … + 2^('+qs(x)+' − 1) = 2^'+qs(x)+' − 1 = '+r});
/* carrying: the straight line through two dated readings, read at a day between */
nl('24·meas.carry',{cite:'the carrying technique',mk:()=>{ const c=pick([[1,30,15],[2,60,20],[3,30,10],[1,40,10],[2,30,15],[3,60,40]]); return {d:c[0],D:c[1],t:c[2]}; },
  say:(p,x,nm)=>'a travelling voltage box reads '+nm+' microvolts above 10 V on day 0 and '+p.d+' microvolt'+(p.d===1?'':'s')+' more on day '+p.D+'; the straight line through its dated readings predicts it on any day between: give its reading on day '+p.t+', in microvolts above 10 V',
  f:(x,p)=>qpos(x)&&x.p<=900?qa(x,Q(p.d*p.t,p.D)):null,
  w:(x,p)=>W_r24meas(qa(x,Q(p.d*p.t,p.D)),[['the reading on day '+p.D+' is used for the day between',qa(x,Q(p.d))],['the box is taken not to drift, so the day-0 reading is kept',x],['the drift is taken off, not added',qpos(qsub(x,Q(p.d*p.t,p.D)))?qsub(x,Q(p.d*p.t,p.D)):null],['the share of the days is turned upside down',qa(x,Q(p.d*p.D,p.t))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.d+' × '+p.t+'/'+p.D+' = '+r});
/* electron-pump: cycles run to electrons moved when one cycle in m carries none */
nl('24·meas.pump',{cite:'the electron-pump technique',mk:()=>({m:pick([2,4,5,10])}),
  say:(p,x,nm)=>'an electron pump driven far too fast runs '+nm+' cycles, and one cycle in '+p.m+' carries no electron while every other cycle carries one; give how many electrons it moves',
  f:(x,p)=>{ const n=wh(x); return n&&n%p.m===0&&n<=999?Q(n*(p.m-1)/p.m):null; },
  w:(x,p)=>{ const n=wh(x); return W_r24meas(Q(n*(p.m-1)/p.m),[['every cycle is counted as one electron',n],['the cycles that miss are counted instead',n/p.m],['each miss is counted as an extra electron',n*(p.m+1)/p.m]]); },
  ln:(x,p,r)=>qs(x)+' × ('+p.m+' − 1)/'+p.m+' = '+r});
sd('24·meas.counts','24·meas','blocks, cycles and box readings',()=>pick([pick([3,4,5,6,7,8]),pick([20,40,60,100,120,200]),pick([12,13,10,5])]));
//@st
const SI_r24meas=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24meas=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24meas(v);
const V_r24meas=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24meas(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* shelf: a strip's resistance on shelf i to shelf j, the shelves at R_K over i */
T('24·meas.shelf','24·meas','ohms','ohms','the shelf technique',
  q=>{ const c=pk([[2,1],[1,2],[2,4],[4,2],[2,3],[3,2],[1,4],[3,1]].filter(([i,j])=>OK_r24meas(qm(q.v,Q(i,j))))); return c?{i:c[0],j:c[1]}:null; },
  p=>'that is the cross voltage over current of a cold strip resting on shelf '+p.i+', and the shelves sit at the ohms constant R_K over a whole number: find the strip’s resistance on shelf '+p.j+' in ohms',
  (p,x)=>qm(x,Q(p.i,p.j)),
  (p,x)=>V_r24meas(qm(x,Q(p.i,p.j)),[[qm(x,Q(p.j,p.i)),'the shelf number is taken to multiply the resistance'],[qm(x,Q(p.i)),'the new shelf’s number is left out'],[qd(x,Q(p.j)),'the old shelf’s number is left out'],[x,'every shelf is taken to give the same resistance']]));
/* turns-ratio: the strip's resistance to a working resistor's, R_s = R_H N₂/N₁ */
T('24·meas.turns','24·meas','ohms','ohms','the turns-ratio technique',
  q=>{ const c=pk([[1,2],[1,4],[1,5],[1,10],[2,5],[3,4],[1,20],[1,100]].filter(([a,b])=>OK_r24meas(qm(q.v,Q(a,b))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the resistance of a cold strip, carried to a working resistor by a bridge whose two currents pass through windings in a superconducting tube, '+p.b+' turns on the strip’s side and '+p.a+' on the resistor’s, set so the detector sees no leftover field: find the resistance the turns set for the resistor, in ohms',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V_r24meas(qm(x,Q(p.a,p.b)),[[qm(x,Q(p.b,p.a)),'the currents are taken in the ratio of the turns, not the inverse'],[qm(x,Q(p.a*p.b)),'the turns are multiplied, not set as a ratio'],[qd(x,Q(p.b)),'the resistor’s turns are left out']]));
/* junction-chip: a clock k parts in a million off makes the volt k parts in a million off */
T('24·meas.clock','24·meas','volts','millivolts','the junction-chip technique',
  q=>{ const k=pk([1,2,5,10,20,50].filter(k=>OK_r24meas(qm(q.v,Q(k,1000)))&&qf(q.v)<=20)); return k?{k}:null; },
  p=>'that is the voltage of a junction chip whose microwave frequency is counted against a clock '+p.k+' part'+(p.k===1?'':'s')+' in a million fast, and the clock’s share of error passes straight into the volt: find the voltage’s error in millivolts',
  (p,x)=>qm(x,Q(p.k,1000)),
  (p,x)=>V_r24meas(qm(x,Q(p.k,1000)),[[qm(x,Q(p.k)),'parts in a million are taken as thousandths'],[qm(x,Q(p.k,1000000)),'the error is left in volts though millivolts are asked'],[qm(x,Q(p.k,2000)),'the error is taken to halve when the polarity is reversed and averaged']]));
//@src
S('24·meas.s_box','24·meas','volts','a travelling voltage box',()=>{ const n=pk([1,10,10]), w=pk(WHO); return {v:Q(n),story:w+' unpacks a travelling voltage box at '+AT()+', still switched on: its output is '+n+' volt'+(n===1?'':'s')+'.'}; });
S('24·meas.s_res','24·meas','ohms','a standard resistor in its oil bath',()=>{ const n=pk([1,100,100,10000]), w=pk(WHO); return {v:Q(n),story:w+' sets a standard resistor in an oil bath at '+AT()+': it is a '+n.toLocaleString('en-US')+' ohm resistor.'}; });
