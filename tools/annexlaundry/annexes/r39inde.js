/* 39·inde How Does a Machine Know It Is Safe to Move? (industrial engineering, rung 39). Techniques: presence, wrapping-count,
   guard-line, curtain-distance, scan, ladder.
   Numbers only from the page: stainless steel seen at about three quarters of the rated reach, aluminium or copper at a third to a
   half (the third, the safe end, is used); 1000 bars a turn make 4000 counts a turn, 3000 turns a minute give 200,000 changes a
   second; a 16-bit register wraps at 65,536 (the 8- and 10-bit registers below are made-up small cases); S = K T + C with
   K = 2000 mm/s and C = 8 (d − 14), T = 0.15 s and d = 14 or 30 mm giving 300 and 428 mm; a line reading n bits is a table of 2ⁿ rows.
   Scan times and filter times are made-up cases.
   Stations: curtain distance (milliseconds of stopping time to millimetres), presence (rated reach to reach for another metal),
   wrapping-count (turns a minute to kilohertz of count changes).
   No link of its own beyond these: the guard-line and ladder techniques get number links on the rows of a line's table. */
//@nl
const W_r39inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* wrapping-count: the move between two readings of an n-bit register, the count having wrapped past the top */
nl('39·inde.wrap',{cite:'the wrapping-count technique',mk:()=>pick([{n:8,b:250},{n:8,b:240},{n:8,b:230},{n:10,b:1000},{n:10,b:1010}]),
  say:(p,x,nm)=>'a counter of '+p.n+' bits, which wraps to 0 after '+Math.pow(2,p.n).toLocaleString('en-US')+' patterns, read '+p.b.toLocaleString('en-US')+' before a move and '+nm+' after it, counting up past the top; give the move in counts, worked in the same '+p.n+' bits',
  f:(x,p)=>{ const a=wh(x), R=Math.pow(2,p.n); if(a===null||a<1||a>=p.b) return null; const r=a+R-p.b; return r>0&&r<R/2&&r<=999?Q(r):null; },
  w:(x,p)=>{ const a=wh(x), R=Math.pow(2,p.n), r=a+R-p.b; return W_r39inde(Q(r),[['the readings are taken the other way round, before less after',p.b-a],['the after reading is taken as the move',a],['the move is read the long way round the ring',R-r],['the wrap is added twice',r+R]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.b+' + '+Math.pow(2,p.n)+' = '+r});
/* guard-line: a line of n guard switches in a row; every row of its table but the all-closed one gives run 0 */
nl('39·inde.guard',{cite:'the guard-line technique',mk:()=>({}),
  say:(p,x,nm)=>'a run line has '+nm+' guard switches in a row, each 1 when its guard is shut; of the rows of the line’s table, give how many leave run at 0',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)-1):null; },
  w:x=>{ const n=wh(x); return W_r39inde(Q(Math.pow(2,n)-1),[['the rows of the whole table are given',Math.pow(2,n)],['only the rows with one guard open are counted',n],['only the one row that runs is counted',1],['the switches are taken as either, not both',1]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' rows, all but one: '+Math.pow(2,wh(x))+' − 1 = '+r});
/* ladder: a line that reads n bits is a table of 2ⁿ rows to check */
nl('39·inde.rows',{cite:'the ladder technique',mk:()=>({}),
  say:(p,x,nm)=>'a ladder line reads '+nm+' bits, from contacts, timers and latches; give how many rows its table has to check before the change goes in',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r39inde(Q(Math.pow(2,n)),[['each bit is taken to add two rows',2*n],['the bits are squared, not two raised to them',n*n],['the row of all 0s is left out',Math.pow(2,n)-1]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* scan: an input must stay high for a whole scan plus its filter to be sure to be read */
nl('39·inde.scan',{cite:'the scan technique',mk:()=>({f:pick([1,3,5,10])}),
  say:(p,x,nm)=>'a controller’s scan takes '+nm+' milliseconds and an input’s filter adds '+p.f+' '+(p.f===1?'millisecond':'milliseconds')+'; give, in milliseconds, how long a pulse must stay high to be sure of being read',
  f:(x,p)=>{ const s=wh(x); return s!==null&&s>=1&&s<=200?Q(s+p.f):null; },
  w:(x,p)=>{ const s=wh(x); return W_r39inde(Q(s+p.f),[['the filter is left out',s],['only the filter is counted',p.f],['two scans are taken as needed',2*s+p.f]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.f+' = '+r});
sd('39·inde.counts','39·inde','bits, guards, readings and scan times',()=>pick([pick([2,3,4,5,6,8]),pick([2,5,10,20,40,100]),pick([4,10,20,30])]));
//@st
const ok_r39inde=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r39inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r39inde(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* curtain-distance: milliseconds of whole stopping time to millimetres from the danger point, S = 2 mm/ms × T + 8 (d − 14) */
T('39·inde.curtain','39·inde','milliseconds','millimetres','the curtain-distance technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const d=pk([14,20,30,40].filter(d=>{ const r=qa(qm(q.v,Q(2)),Q(8*(d-14))); return nice(r)&&ok_r39inde(r)&&qf(r)<=999.9&&qf(q.v)>=20; })); return d?{d,C:8*(d-14)}:null; },
  p=>'that is the whole stopping time of a press, from a beam broken to the ram at rest; a hand comes on at 2000 mm a second, which is 2 mm a millisecond, and a light curtain sure to see objects '+p.d+' mm across '+(p.C?'lets a hand reach '+p.C+' mm past it before a beam breaks, 8 times ('+p.d+' − 14)':'stops a finger before it reaches past, so 8 times (14 − 14) adds nothing')+': find in millimetres how far from the danger point the curtain must stand',
  (p,x)=>qa(qm(x,Q(2)),Q(p.C)),
  (p,x)=>V_r39inde(qa(qm(x,Q(2)),Q(p.C)),[[qm(x,Q(2)),'the reach-through allowance is left out'],[qa(qm(x,Q(2)),Q(8*p.d)),'the 14 is not taken off the object size'],[qa(x,Q(p.C)),'the hand speed is taken as a metre a second'],[qm(qa(x,Q(p.C)),Q(2)),'the allowance is multiplied by the hand speed too']]),{par:1});
/* presence: a sensor's rated reach, for mild steel, to its reach for a metal it sees less well */
T('39·inde.metal','39·inde','millimetres','millimetres','the presence technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<1||qf(q.v)>40) return null; const m=pk([['a stainless steel part',Q(3,4),'about three quarters of the rated reach'],['an aluminium part',Q(1,3),'a third to a half of the rated reach, the third taken to be safe']].filter(m=>{ const r=qm(q.v,m[1]); return nice(r)&&ok_r39inde(r); })); return m?{m:m[0],k:m[1],s:m[2]}:null; },
  p=>'that is the rated reach of an inductive sensor, the reach for mild steel; '+p.m+' draws less from its field and is seen at '+p.s+': find the reach for that part in millimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r39inde(qm(x,p.k),[[x,'the rated reach is used for every metal'],[qd(x,p.k),'the reach is divided by the share, as if the metal were seen farther'],[qm(x,qa(Q(1),qn(p.k))),'the reduction is taken as the reach left']]));
/* wrapping-count: turns a minute of the motor to kilohertz of count changes, 4 changes a bar */
T('39·inde.edges','39·inde','turns a minute','kilohertz','the wrapping-count technique',
  q=>{ if(!(q.v.p>0)) return null; const b=pk([1000,500,250].filter(b=>{ const r=qm(q.v,Q(4*b,60000)); return nice(r)&&ok_r39inde(r); })); return b?{b}:null; },
  p=>'that is how fast a servo motor turns; the encoder on its shaft has '+p.b+' bars a turn on two tracks a quarter apart, and every change up or down is counted, 4 to a bar: find in kilohertz how many changes a second the counter must catch',
  (p,x)=>qm(x,Q(4*p.b,60000)),
  (p,x)=>V_r39inde(qm(x,Q(4*p.b,60000)),[[qm(x,Q(p.b,60000)),'only one change is counted for each bar'],[qm(x,Q(4*p.b,1000)),'the turns a minute are taken as turns a second'],[qm(x,Q(2*p.b,60000)),'only one track’s changes are counted']]));
//@src
S('39·inde.s_stop','39·inde','milliseconds','a press’s stopping time',()=>{ const n=pk([100,150,200,250,300]), w=pk(WHO); return {v:Q(n),story:w+' times a press with a stop-time meter at '+AT()+': from a beam broken to the ram at rest takes '+n+' milliseconds.'}; });
S('39·inde.s_spin','39·inde','turns a minute','a servo motor’s speed',()=>{ const n=pk([600,1200,1500,3000]), w=pk(WHO); return {v:Q(n),story:w+' reads a servo motor’s top speed off its plate at '+AT()+': '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('39·inde.s_reach','39·inde','millimetres','a sensor’s rated reach',()=>{ const n=pk([4,6,8,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' reads the rated reach of an inductive sensor off its sheet at '+AT()+': '+n+' mm.'}; });
