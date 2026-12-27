/* 9·inde3 How Much Air Must a Workshop Move and Supply? (industrial engineering). Techniques: capture, duct, air-demand, leak, receiver,
   cut-size, many-cones. Numbers only from the page: Q = v(10x² + A), hood 0.3 m square (A = 0.09 m²), three quarters with a flange;
   carrying speeds about 10 (smoke), 15 (sawdust), 20 (grinding dust) m/s; fan 1500 Pa, six tenths efficient; tools 4 sanders at
   8 L/s a half of the time, 2 spray guns 6 L/s three tenths, 6 nail guns 1 L/s a fifth, 3 blow guns 5 L/s a tenth; leaks: loaded
   20 s, idle 60 s, 0.4 kW per L/s, 1.2 L/s through a 1 mm hole, as the width squared; receiver 45 against 30 L/s for 40 s,
   8 and 7 bar; cut size as the root of D over speed times density; eight speed heads, air 1.2 kg/m³; n cones, widths as 1/√n.
   Other hood sizes, distances, pressures, efficiencies, cycles and peaks are made-up cases. All techniques linked. */
//@nl
const W_r09inde3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* many-cones: n cones at the same inlet speed share the flow, each body width shrinking as one over the root of n */
nl('9·inde3.cones',{cite:'the many-cones technique',mk:()=>({n:pick([4,9,16])}),
  say:(p,x,nm)=>'a cyclone of the standard shape is '+nm+' m across its body; the flow is split among '+p.n+' smaller cyclones of the same shape at the same inlet speed; give the body width of each, in metres',
  f:(x,p)=>qpos(x)&&x.q<=4&&x.p<=12?qd(x,Q(Math.sqrt(p.n))):null,
  w:(x,p)=>W_r09inde3(qd(x,Q(Math.sqrt(p.n))),[['the width is divided by the count, not by its root',qd(x,Q(p.n))],['the width is kept, as if only the count changed',x],['the width is multiplied by the root, as if the cones grew',qm(x,Q(Math.sqrt(p.n)))],['the count is halved before dividing',qd(x,Q(p.n/2))],['the width is multiplied by the count, as if each took the whole flow',qm(x,Q(p.n))]]),
  ln:(x,p,r)=>'each width = '+qs(x)+' ÷ √'+p.n+' = '+qs(x)+' ÷ '+Math.sqrt(p.n)+' = '+r});
sd('9·inde3.bodies','9·inde3','cyclone body widths in metres',()=>pick([Q(1),Q(2),Q(3,2),Q(3),Q(1,2),Q(4)]));
//@st
const R_r09inde3=a=>{ const r=n=>{ const t=Math.round(Math.sqrt(n)); return t*t===n?t:null; }; const p=r(a.p), q=r(a.q); return p===null||q===null?null:Q(p,q); };
const V_r09inde3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>9999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* capture: capture speed to the air a hood must draw, v(10x² + A), three quarters of that with a flange */
T('9·inde3.capture','9·inde3','metres a second','cubic metres a second','the capture technique',
  q=>{ if(qf(q.v)>10) return null; const c=pk([[Q(9,100),'0.3',Q(3,10),'0.3'],[Q(1,4),'0.5',Q(1,2),'0.5'],[Q(1,4),'0.5',Q(3,4),'0.75'],[Q(1),'1',Q(1,2),'0.5'],[Q(1),'1',Q(1),'1'],[Q(1),'1',Q(3,2),'1.5']]
      .flatMap(c=>[c.concat([0]),c.concat([1])]).filter(c=>{ const k=qa(qm(Q(10),qm(c[2],c[2])),c[0]), v=qm(q.v,c[4]?qm(k,Q(3,4)):k); return nice(v)&&qf(v)<=20; })); if(!c) return null; return {A:c[0],s:c[1],x:c[2],xs:c[3],fl:c[4]}; },
  p=>'that is the capture speed a fume needs at its source, and a square hood '+p.s+' m on a side'+(p.fl?' with a flat flange round its face':'')+' faces it from '+p.xs+' m away; a plain hood must draw the capture speed times ten times the distance squared plus its face area'+(p.fl?', and a flange saves a quarter of that':'')+': find the air it draws in cubic metres a second',
  (p,x)=>{ const k=qa(qm(Q(10),qm(p.x,p.x)),p.A); return qm(x,p.fl?qm(k,Q(3,4)):k); },
  (p,x)=>{ const g=k=>qm(x,p.fl?qm(k,Q(3,4)):k), k=qa(qm(Q(10),qm(p.x,p.x)),p.A); return V_r09inde3(g(k),[[g(qa(qm(p.x,p.x),p.A)),'the ten is left off the distance squared'],[g(qa(qm(Q(10),p.x),p.A)),'the distance is not squared'],[g(qm(Q(10),qm(p.x,p.x))),'the face area is left out'],[p.fl?qm(x,k):qm(x,qm(k,Q(3,4))),p.fl?'the flange’s saving is forgotten':'a flange’s saving is taken where there is none']]); });
/* duct: flow to the duct's area, flow over the carrying speed; the dust is the case */
T('9·inde3.duct','9·inde3','cubic metres a second','square metres','the duct technique',
  q=>{ if(qf(q.v)>20) return null; const c=pk([[10,'smoke'],[15,'sawdust'],[20,'grinding dust']].filter(c=>nice(qd(q.v,Q(c[0]))))); return c?{c:c[0],d:c[1]}:null; },
  p=>'that is the air a hood draws, carrying '+p.d+', which keeps moving in a duct only at '+p.c+' m a second or more; a duct’s area is the flow over the carrying speed: find the area in square metres',
  (p,x)=>qd(x,Q(p.c)),
  (p,x)=>V_r09inde3(qd(x,Q(p.c)),[[qm(x,Q(p.c)),'the flow is multiplied by the speed'],[qd(Q(p.c),x),'the speed is divided by the flow'],[qd(x,Q(p.c===20?15:20)),'the carrying speed of another dust is used'],[qd(x,Q(p.c*p.c)),'the flow is divided by the speed squared']]));
/* duct: flow to the fan's power, flow times pressure over efficiency */
T('9·inde3.fan','9·inde3','cubic metres a second','watts','the duct technique',
  q=>{ if(qf(q.v)>20) return null; const c=pk([[1000,Q(3,5),'six tenths'],[1500,Q(3,5),'six tenths'],[1200,Q(3,4),'three quarters'],[2000,Q(4,5),'eight tenths'],[1500,Q(3,4),'three quarters']].filter(c=>{ const v=qd(qm(q.v,Q(c[0])),c[1]); return nice(v)&&qf(v)<=60000; })); return c?{P:c[0],e:c[1],es:c[2]}:null; },
  p=>'that is the air a dust system draws, and its hood, duct, bends and collector need '+p.P.toLocaleString('en-US')+' pascals; pressure times flow is the power given to the air, and the fan is '+p.es+' efficient: find the power the fan takes in watts',
  (p,x)=>qd(qm(x,Q(p.P)),p.e),
  (p,x)=>V_r09inde3(qd(qm(x,Q(p.P)),p.e),[[qm(x,Q(p.P)),'the efficiency is left out'],[qm(qm(x,Q(p.P)),p.e),'the power is multiplied by the efficiency, not divided'],[qd(Q(p.P),p.e),'the flow is left out'],[qd(qm(x,Q(p.P)),qa(Q(1),qn(p.e))),'the share lost is used for the efficiency']]));
/* air-demand: one tool's free air to the group's average, count times free air times running share; the tool is the case */
T('9·inde3.share','9·inde3','litres a second','litres a second','the air-demand technique',
  q=>{ if(qf(q.v)>20) return null; const c=pk([['orbital sanders',4,Q(1,2),'half'],['spray guns',2,Q(3,10),'three tenths'],['nail guns',6,Q(1,5),'a fifth'],['blow guns',3,Q(1,10),'a tenth']].filter(c=>nice(qm(q.v,qm(Q(c[1]),c[2]))))); return c?{t:c[0],n:c[1],s:c[2],ss:c[3]}:null; },
  p=>'that is the free air one of '+p.n+' '+p.t+' takes while running, and each runs '+p.ss+' of the time; the group’s average is the count times the free air times the running share: find it in litres a second of free air',
  (p,x)=>qm(x,qm(Q(p.n),p.s)),
  (p,x)=>V_r09inde3(qm(x,qm(Q(p.n),p.s)),[[qm(x,Q(p.n)),'the running share is left out, every tool at full use'],[qm(x,p.s),'the count of tools is left out'],[qd(qm(x,Q(p.n)),p.s),'the count is divided by the running share']]));
/* leak: compressor capacity to the leak loss, capacity times loaded time over the whole cycle */
T('9·inde3.leak','9·inde3','litres a second','litres a second','the leak technique',
  q=>{ if(qf(q.v)>200) return null; const c=pk([[20,60],[10,30],[15,45],[20,40],[30,60],[10,50],[30,90]].filter(([a,b])=>nice(qm(q.v,Q(a,a+b))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is a compressor’s capacity in free air; with every tool off it still loads for '+p.a+' seconds and idles for '+p.b+', over and over, and the leak loss is the capacity times the loaded time over the whole cycle: find the leak in litres a second',
  (p,x)=>qm(x,Q(p.a,p.a+p.b)),
  (p,x)=>V_r09inde3(qm(x,Q(p.a,p.a+p.b)),[[qm(x,Q(p.a,p.b)),'the loaded time is put over the idle time, not the whole cycle'],[qm(x,Q(p.b,p.a+p.b)),'the idle share is taken for the loaded share'],[x,'the whole capacity is taken as leaking']]));
/* leak: air lost to the power that makes it, 0.4 kW for each litre a second */
T('9·inde3.leakpow','9·inde3','litres a second','kilowatts','the leak technique',
  q=>{ const v=qm(q.v,Q(2,5)); return nice(v)&&qf(v)<=200?{}:null; },
  ()=>'that is the free air a plant’s leaks lose, and making compressed air takes about 0.4 kW for each litre a second: find the power lost to the leaks in kilowatts',
  (p,x)=>qm(x,Q(2,5)),
  (p,x)=>V_r09inde3(qm(x,Q(2,5)),[[qm(x,Q(5,2)),'the air is divided by 0.4, not multiplied'],[qm(x,Q(4)),'0.4 is read as 4'],[qm(x,Q(400)),'the power is given in watts, not kilowatts']]));
/* leak: a hole's width to its loss at about 6 bar, 1.2 L/s times the width in mm squared (a square: not walked back) */
T('9·inde3.hole','9·inde3','millimetres','litres a second','the leak technique',
  (q,c)=>{ if(qf(q.v)>6||qf(q.v)<1/2) return null; const v=qm(Q(6,5),qm(q.v,q.v)); return nice(v)?{}:null; },
  ()=>'that is the width of a leaking hole in a compressed-air line at about 6 bar, and a hole 1 mm across loses about 1.2 litres a second of free air, the loss growing as the width squared: find the loss in litres a second',
  (p,x)=>qm(Q(6,5),qm(x,x)),
  (p,x)=>V_r09inde3(qm(Q(6,5),qm(x,x)),[[qm(Q(6,5),x),'the loss is taken to grow in step with the width'],[qm(x,x),'the 1.2 for a 1 mm hole is left out'],[qm(Q(6,5),qm(qd(x,Q(2)),qd(x,Q(2)))),'half the width is squared, as if it were a radius'],[qm(Q(24,5),qm(x,x)),'the width is doubled before squaring, as if it were a radius']]));
/* receiver: the peak's length to the tank volume, (peak − capacity) × time over the pressure gap in bar */
T('9·inde3.tank','9·inde3','seconds','litres','the receiver technique',
  q=>{ if(qf(q.v)>300||qf(q.v)<5) return null; const c=pk([[45,30,1,8,7],[40,30,1,8,7],[50,30,2,9,7],[60,40,2,8,6],[35,30,1,7,6],[50,20,2,8,6]].filter(c=>{ const v=qm(q.v,Q(c[0]-c[1],c[2])); return nice(v)&&qf(v)<=20000; })); return c?{P:c[0],C:c[1],g:c[2],hi:c[3],lo:c[4]}:null; },
  p=>'that is how long a peak lasts in which the tools draw '+p.P+' litres a second of free air from a compressor that gives '+p.C+'; the tank is filled to '+p.hi+' bar and the compressor loads again at '+p.lo+', and a tank gives as free air its volume times the pressure gap over the open air’s 1 bar: find the volume in litres of the smallest tank that carries the peak',
  (p,x)=>qm(x,Q(p.P-p.C,p.g)),
  (p,x)=>V_r09inde3(qm(x,Q(p.P-p.C,p.g)),[[qm(x,Q(p.P,p.g)),'the whole peak is taken, not what is above the compressor'],[qm(x,Q(p.C,p.g)),'the compressor’s capacity is taken for the shortfall'],[qm(x,Q((p.P-p.C)*p.g)),'the volume is multiplied by the pressure gap, not divided'],[qm(x,Q(p.P-p.C,p.hi)),'the full cut-out pressure is used, not the gap']]));
/* cut-size: a cut size to the cut size after a change of inlet speed, grain density or body width, by the root of the ratio */
T('9·inde3.cut','9·inde3','micrometres','micrometres','the cut-size technique',
  q=>{ if(qf(q.v)>100) return null; const c=pk([['the inlet speed is raised from 10 to 40 m a second',Q(1,4)],['the inlet speed is cut from 20 to 5 m a second',Q(4)],['the inlet speed is raised from 20 to 45 m a second',Q(4,9)],['the grains are 500 kg a cubic metre instead of 2,000',Q(4)],['the grains are 4,000 kg a cubic metre instead of 1,000',Q(1,4)],['the body is 4 m across instead of 1 m',Q(4)],['the body is 1 m across instead of 2.25 m',Q(4,9)]].filter(c=>nice(qm(q.v,R_r09inde3(c[1]))))); return c?{s:c[0],r:c[1],k:R_r09inde3(c[1])}:null; },
  p=>'that is the cut size of a cyclone of the standard shape on a dust; the cut size goes as the square root of the body width over the inlet speed times the grains’ density, and now '+p.s+': find the new cut size in micrometres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r09inde3(qm(x,p.k),[[qm(x,p.r),'the root is not taken'],[qd(x,p.k),'the change is put upside down'],[qd(x,p.r),'the change is put upside down and not rooted']]));
/* many-cones: inlet speed to the pressure drop, eight speed heads of ½ × 1.2 × speed² pascals, in kilopascals (a square) */
T('9·inde3.drop','9·inde3','metres a second','kilopascals','the many-cones technique',
  (q,c)=>{ if(qf(q.v)>30||qf(q.v)<5||q.v.q!==1) return null; const v=qm(Q(24,5000),qm(q.v,q.v)); return nice(v)?{}:null; },
  ()=>'that is the inlet speed of a cyclone of the standard shape, which loses about eight speed heads, each half the air’s 1.2 kg a cubic metre times the speed squared, in pascals: find the pressure drop in kilopascals',
  (p,x)=>qm(Q(24,5000),qm(x,x)),
  (p,x)=>V_r09inde3(qm(Q(24,5000),qm(x,x)),[[qm(Q(24,5000),x),'the speed is not squared'],[qm(Q(3,5000),qm(x,x)),'one speed head is taken, not eight'],[qm(Q(48,5000),qm(x,x)),'the half is left out of the speed head'],[qm(Q(24,5),qm(x,x)),'the pascals are given as kilopascals']]));
//@src
S('9·inde3.s_hood','9·inde3','cubic metres a second','air drawn through a hood',()=>{ const c=pk([[Q(1,2),'0.5'],[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(3,4),'0.75']]), w=pk(WHO); return {v:c[0],story:w+' sets a hood at a grinding bench at '+AT()+' to draw '+c[1]+' cubic metres of air a second.'}; });
S('9·inde3.s_tool','9·inde3','litres a second','an air tool’s free air',()=>{ const n=pk([1,2,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' reads the maker’s plate on an air tool at '+AT()+': it takes '+n+' litre'+(n===1?'':'s')+' a second of free air while running.'}; });
S('9·inde3.s_comp','9·inde3','litres a second','a compressor’s free air',()=>{ const n=pk([20,30,40,60,90]), w=pk(WHO); return {v:Q(n),story:w+' fits a compressor in a workshop at '+AT()+' that gives '+n+' litres a second of free air.'}; });
S('9·inde3.s_dust','9·inde3','micrometres','a cyclone’s cut size',()=>{ const n=pk([4,6,8,9,10,12]), w=pk(WHO); return {v:Q(n),story:w+' tests a cyclone on a drier’s dust at '+AT()+': it catches half of the grains '+n+' micrometres across.'}; });
