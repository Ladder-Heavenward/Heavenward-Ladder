/* 21·meas How Do You Measure a Machined Surface and Its Errors? (measuring instruments, rung 21). Techniques: offset, slant, dial,
   shaft-line, tapping, three-wire, ridge, departure, metal-share. Numbers only from the page or textbook constants: error = offset ×
   tilt (40 mm × 0.001 = 0.04 mm); a slant errs by about Lθ²/2; wobble 0.08 mm, offset half of it; rim swing 0.40 mm, face 0.10 mm
   over 100 mm, feet 200 and 600 mm back: shims 0.40 and 0.80 mm; drill = size − pitch, metric coarse pitches (M3 0.5, M4 0.7, M5 0.8,
   M6 1, M8 1.25, M10 1.5, M12 1.75, M16 2, M20 2.5, M24 3), turns = distance ÷ lead, lead = grooves × pitch; ridge ≈ s²/(8R)
   (5 mm ball, 0.5 mm step), passes = width ÷ step, time = passes × length ÷ speed (100 mm, 150 mm, 2000 mm a minute: 15 minutes);
   a trough y = Rt u² has its middle line Rt/3 up; metal share 1 − √(1 − c/Rt) (c = Rt/2: 0.29). Other sizes are made-up cases.
   No link: the three-wire technique (the wire P/√3 and the √3/2 of the pitch leave a root in every answer); the mean and root
   departures (4/(9√3) and √(4/45) of Rt, not exact); the peak-to-valley (five stretches' readings, a table, not one amount). */
//@nl
const W3_r21meas=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const RTn_r21meas=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* metal-share: at a depth c below the crests of troughs y = Rt u², the share of metal is 1 − √(1 − c/Rt) */
nl('21·meas.share',{cite:'the metal-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a turned surface traces troughs y = Rt u², u from −1 to 1, and a flat plate is pressed down to a depth '+nm+' of Rt below the crests; give the share of the trace’s length it touches',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(1))) return null; const s=RTn_r21meas(qsub(Q(1),x)); return s?qsub(Q(1),s):null; },
  w:x=>{ const s=RTn_r21meas(qsub(Q(1),x)); if(!s) return []; return W3_r21meas(qsub(Q(1),s),[['the depth share is taken as the metal share',x],['the share below the level is given',s],['the depth share is squared, not rooted',qsub(Q(1),qm(qsub(Q(1),x),qsub(Q(1),x)))],['half the depth share is taken',qm(x,Q(1,2))],['the plate is taken to touch the whole length',Q(1)],['the root of the depth share is taken',RTn_r21meas(x)]]); },
  ln:(x,p,r)=>'share = 1 − √(1 − '+qs(x)+') = 1 − '+qs(RTn_r21meas(qsub(Q(1),x)))+' = '+r});
sd('21·meas.depths','21·meas','depth shares of Rt',()=>pick([Q(3,4),Q(5,9),Q(8,9),Q(7,16),Q(15,16),Q(11,36),Q(24,25)]));
//@st
const OK_r21meas=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21meas=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21meas(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r21meas=(a,b)=>qa(a,qm(b,Q(-1)));
const DC_r21meas=v=>String(+(v.p/v.q).toFixed(4));
/* offset: a scale an offset away from the line of measurement errs by the offset times the tilt */
T('21·meas.offset','21·meas','millimetres','millimetres','the offset technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>500) return null; const k=pk([1,2,3,4,5].filter(k=>OK_r21meas(qm(q.v,Q(k,1000)),'millimetres'))); return k?{k}:null; },
  p=>'that is how far the jaws of a slide caliper grip the work out from the beam that carries its scale; the sliding jaw can tip by '+p.k+' thousandth'+(p.k===1?'':'s')+' of a radian, and a reading taken off the line errs by the offset times the tilt: find the error in millimetres',
  (p,x)=>qm(x,Q(p.k,1000)),
  (p,x)=>V_r21meas(qm(x,Q(p.k,1000)),'millimetres',[[qm(x,Q(p.k*p.k,2000000)),'the slant rule, half the tilt squared, is used off the line'],[qm(x,Q(p.k,500)),'the tilt is counted at both jaws'],[qm(x,Q(p.k,100)),'the thousandths are read as hundredths']]));
/* slant: a length read along a line leaning θ is too large by about Lθ²/2 */
T('21·meas.slant','21·meas','millimetres','millimetres','the slant technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>5000) return null; const k=pk([[20,'a twentieth'],[40,'a fortieth'],[50,'a fiftieth'],[100,'a hundredth']].filter(([n])=>OK_r21meas(qm(q.v,Q(1,2*n*n)),'millimetres'))); return k?{n:k[0],s:k[1]}:null; },
  p=>'that is a length read along a rule that leans '+p.s+' of a radian from the direction wanted; the reading is too large by about the length times the square of the lean, over 2: find the error in millimetres',
  (p,x)=>qm(x,Q(1,2*p.n*p.n)),
  (p,x)=>V_r21meas(qm(x,Q(1,2*p.n*p.n)),'millimetres',[[qm(x,Q(1,p.n)),'the error is taken to grow in step with the lean, as off the line'],[qm(x,Q(1,p.n*p.n)),'the half is lost'],[qm(x,Q(1,2*p.n)),'the lean is halved but not squared']]));
/* dial: a round surface set off its turning line wobbles by twice its offset */
T('21·meas.wobble','21·meas','millimetres','millimetres','the dial technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>20) return null; return OK_r21meas(qm(q.v,Q(1,2)),'millimetres')?{}:null; },
  ()=>'that is the wobble a dial gauge reads on a turning shaft, its largest reading less its least over a whole turn; a round shaft whose centre sits off the turning line comes nearer and goes farther by that offset each way: find the offset in millimetres',
  (p,x)=>qm(x,Q(1,2)),
  (p,x)=>V_r21meas(qm(x,Q(1,2)),'millimetres',[[x,'the wobble is taken as the offset'],[qm(x,Q(2)),'the wobble is doubled, not halved'],[qm(x,Q(1,4)),'it is halved twice']]));
/* shaft-line: the shim at a foot is half the rim swing plus the face slope times the foot's distance */
T('21·meas.shim','21·meas','millimetres','millimetres','the shaft-line technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>5) return null; const k=pk([[Q(1,10),100,200],[Q(1,10),100,600],[Q(1,20),100,400],[Q(1,5),200,300],[Q(1,10),200,400],[Q(1,20),50,300]].filter(([f,D,L])=>OK_r21meas(qa(qm(q.v,Q(1,2)),qm(f,Q(L,D))),'millimetres'))); return k?{f:k[0],D:k[1],L:k[2]}:null; },
  p=>'that is how far a dial gauge’s reading swings from top to bottom on the rim of a coupling as both shafts turn, the motor’s shaft sitting low by half that swing; on the face the gap is '+DC_r21meas(p.f)+' mm wider at the top across a circle '+p.D+' mm wide, so the motor’s shaft points up toward the pump, and its foot stands '+p.L+' mm back from the coupling: find the shim under that foot, half the rim swing plus the face slope times the foot’s distance, in millimetres',
  (p,x)=>qa(qm(x,Q(1,2)),qm(p.f,Q(p.L,p.D))),
  (p,x)=>V_r21meas(qa(qm(x,Q(1,2)),qm(p.f,Q(p.L,p.D))),'millimetres',[[qa(x,qm(p.f,Q(p.L,p.D))),'the rim swing is not halved'],[qm(x,Q(1,2)),'the slope is left out'],[qa(qm(x,Q(1,2)),p.f),'the face swing is added without the foot’s distance']]),{par:1});
/* tapping: drill the hole to the screw's size less its pitch */
const PT_r21meas=[[3,Q(1,2)],[4,Q(7,10)],[5,Q(4,5)],[6,Q(1)],[8,Q(5,4)],[10,Q(3,2)],[12,Q(7,4)],[16,Q(2)],[20,Q(5,2)],[24,Q(3)]];
T('21·meas.drill','21·meas','millimetres','millimetres','the tapping technique',
  (q,c)=>{ const m=PT_r21meas.find(([d])=>qe(q.v,Q(d))); if(!m||!OK_r21meas(SUB_r21meas(q.v,m[1]),'millimetres')) return null; return {P:m[1]}; },
  p=>'that is the size of a metric screw of the usual coarse thread, whose pitch is '+DC_r21meas(p.P)+' mm; before the thread is tapped, the hole is drilled to the screw’s size less its pitch: find the drill’s size in millimetres',
  (p,x)=>SUB_r21meas(x,p.P),
  (p,x)=>V_r21meas(SUB_r21meas(x,p.P),'millimetres',[[SUB_r21meas(x,qm(p.P,Q(2))),'the pitch is taken off twice, once for each side'],[SUB_r21meas(x,qm(p.P,Q(1,2))),'half the pitch is taken off'],[x,'the hole is drilled to the screw’s size, leaving nothing for the thread']]),{par:1});
/* tapping: the turns for a distance are the distance over the lead, the grooves times the pitch */
T('21·meas.turns','21·meas','millimetres','turns','the tapping technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>500) return null; const o=[]; [Q(1,2),Q(1),Q(5,4),Q(3,2),Q(2),Q(5,2),Q(3)].forEach(P=>[1,2,3].forEach(n=>{ const r=qd(q.v,qm(P,Q(n))); if(r.q<=4&&r.p<=60000) o.push([P,n]); })); const k=pk(o); return k?{P:k[0],n:k[1]}:null; },
  p=>'that is how far a screw must move, its thread of pitch '+DC_r21meas(p.P)+' mm wound with '+(p.n===1?'one groove':p.n+' grooves side by side')+', so each turn moves it by its lead, the number of grooves times the pitch: find the turns needed',
  (p,x)=>qd(x,qm(p.P,Q(p.n))),
  (p,x)=>{ const r=qd(x,qm(p.P,Q(p.n))), o=[]; [[qd(x,p.P),'the grooves are forgotten, as if the lead were the pitch'],[qm(qd(x,p.P),Q(p.n)),'the grooves multiply the turns instead of the lead'],[qm(x,qm(p.P,Q(p.n))),'the distance is multiplied by the lead']].forEach(([v,why])=>{ if(v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
/* ridge: a ball cutter of radius R stepping s leaves ridges about s²/(8R) high */
T('21·meas.ridge','21·meas','millimetres','millimetres','the ridge technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>3) return null; const R=pk([1,2,3,4,5,6,8,10,12].filter(R=>2*R>qf(q.v)&&OK_r21meas(qd(qm(q.v,q.v),Q(8*R)),'millimetres'))); return R?{R}:null; },
  p=>'that is the sideways step between passes of a cutter whose end is a ball of radius '+p.R+' mm; the ridge left standing between two troughs is about the step squared over eight times the radius: find the ridge’s height in millimetres',
  (p,x)=>qd(qm(x,x),Q(8*p.R)),
  (p,x)=>V_r21meas(qd(qm(x,x),Q(8*p.R)),'millimetres',[[qd(qm(x,x),Q(4*p.R)),'the whole step is used where its half belongs, giving s²/(4R)'],[qd(x,Q(8*p.R)),'the step is not squared'],[qd(qm(x,x),Q(2*p.R)),'the step is not halved before squaring']]));
/* ridge: time = (width ÷ step) × length ÷ speed */
T('21·meas.passes','21·meas','millimetres','minutes','the ridge technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>2000) return null; const k=pk([[Q(1,2),150,2000],[Q(1,4),200,1000],[Q(1),300,1500],[Q(1,2),100,1000],[Q(1,2),200,2000]].filter(([s,L,v])=>{ const r=qd(qm(q.v,Q(L,v)),s); return r.q<=12&&r.p<=60000; })); return k?{s:k[0],L:k[1],v:k[2]}:null; },
  p=>'that is the width of a face machined by a ball cutter stepping '+DC_r21meas(p.s)+' mm sideways between passes, each pass '+p.L+' mm long, the cutter moving along at '+p.v.toLocaleString('en-US')+' mm a minute; the passes are the width over the step and the time the passes times the length over the speed: find the time in minutes',
  (p,x)=>qd(qm(x,Q(p.L,p.v)),p.s),
  (p,x)=>{ const r=qd(qm(x,Q(p.L,p.v)),p.s), o=[]; [[qd(x,p.s),'the passes are given, not the time'],[qm(x,Q(p.L,p.v)),'the step is left out, as if one pass covered the width'],[qm(qm(x,p.s),Q(p.L,p.v)),'the width is multiplied by the step']].forEach(([v,why])=>{ if(v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
/* departure: the middle line of troughs y = Rt u² sits at their mean height, Rt/3 */
T('21·meas.middle','21·meas','millimetres','millimetres','the departure technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>5) return null; return OK_r21meas(qm(q.v,Q(1,3)),'millimetres')?{}:null; },
  ()=>'that is the crest-to-trough height Rt of a turned surface, each trough near enough y = Rt u² with u from −1 to 1; its middle line is at the mean height, and the mean of u² over that stretch is a third: find how far the middle line sits above the troughs’ bottoms, in millimetres',
  (p,x)=>qm(x,Q(1,3)),
  (p,x)=>V_r21meas(qm(x,Q(1,3)),'millimetres',[[qm(x,Q(1,2)),'the middle line is put halfway up'],[qm(x,Q(2,3)),'the mean height is measured down from the crests'],[qm(x,Q(1,6)),'the area under u² is halved again']]));
//@src
S('21·meas.s_caliper','21·meas','millimetres','a slide caliper',()=>{ const n=pk([20,30,40,50,60,80]), w=pk(WHO); return {v:Q(n),story:w+' grips a block in a slide caliper at '+AT()+': the jaws hold it '+n+' mm out from the beam.'}; });
S('21·meas.s_screw','21·meas','millimetres','a screw to be fitted',()=>{ const n=pk([3,4,5,6,10,16,20,24]), w=pk(WHO); return {v:Q(n),story:w+' picks out a metric screw of the usual coarse thread at '+AT()+': it is '+n+' mm across.'}; });
