/* 39·inde2 How Does a Controller Step a Machine Through Its Cycle? (industrial engineering, rung 39). Techniques: step-chart, branch,
   stepping-axis, cylinder, valve-choice.
   Numbers only from the page: a screw of 5 mm a turn, 200 steps a turn split into 8, 1600 pulses a turn, 100 mm/s = 20 turns a second
   = 32,000 pulses a second; bore 40 mm and rod 16 mm, so the pull is (40² − 16²)/40² = 21/25 of the push; a load at half to seven
   tenths of the push; 600 kPa gauge is 7 times open air (700 kPa absolute); 20 cycles a minute. A 10 mm screw, a 16-way split, a
   20 mm bore with a 10 mm rod, other gauges and cycle rates are made-up cases.
   No link: the branch technique (a choice fires one path, a join waits for all) and the valve-choice technique (what a cylinder does
   when power is lost) decide which path or position, not an amount; the stepping-axis turning effect needs 2π and is left out. */
//@nl
const W_r39inde2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* step-chart: one ladder line for each transition of a closed cycle, one for each output */
nl('39·inde2.lines',{cite:'the step-chart technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a step chart runs round a closed cycle of '+nm+' steps, each ended by one transition, and drives '+p.k+' '+(p.k===1?'output':'outputs')+'; give how many ladder lines it takes, one for each transition and one for each output',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=60?Q(n+p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39inde2(Q(n+p.k),[['the outputs are left out',n],['a transition is taken as a line for the set and another for the reset',2*n+p.k],['the cycle is taken to need one transition fewer than its steps',n-1+p.k]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.k+' = '+r});
/* stepping-axis: the carriage's move for one pulse, in thousandths of a millimetre */
nl('39·inde2.res',{cite:'the stepping-axis technique',mk:()=>({}),
  say:(p,x,nm)=>'a screw advances '+nm+' mm a turn, turned by a stepping motor of 200 steps a turn whose driver splits each step into 8; give in thousandths of a millimetre how far the carriage moves for one pulse',
  f:x=>{ const a=wh(x); return a!==null&&a>=1&&a<=40?Q(5*a,8):null; },
  w:x=>{ const a=wh(x); return W_r39inde2(Q(5*a,8),[['the driver’s split into 8 is forgotten',5*a],['the steps are split into 16, not 8',Q(5*a,16)],['the pulses a turn are divided by the advance',Q(8,5*a)]]); },
  ln:(x,p,r)=>qs(x)+' mm ÷ (200 × 8) = '+qs(x)+' × 1000 ÷ 1600 thousandths = '+r});
sd('39·inde2.counts','39·inde2','steps, screw advances and outputs',()=>pick([pick([3,4,5,6,8,10]),pick([1,2,4,5,8,10])]));
//@st
const ok_r39inde2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r39inde2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r39inde2(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* stepping-axis: carriage speed in centimetres a second to the pulse rate in kilohertz */
T('39·inde2.pulse','39·inde2','centimetres a second','kilohertz','the stepping-axis technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[5,8],[10,8],[5,16]].filter(([l,m])=>{ const r=qm(q.v,Q(10*200*m,l*1000)); return nice(r)&&ok_r39inde2(r)&&qf(r)<=400; })); return c?{l:c[0],m:c[1]}:null; },
  p=>'that is the speed of a carriage on a screw that advances '+p.l+' mm a turn, turned by a stepping motor of 200 steps a turn whose driver splits each step into '+p.m+' and takes one pulse for each small step: find the pulse rate in kilohertz',
  (p,x)=>qm(x,Q(10*200*p.m,p.l*1000)),
  (p,x)=>V_r39inde2(qm(x,Q(10*200*p.m,p.l*1000)),[[qm(x,Q(10*200,p.l*1000)),'the driver’s split of each step is forgotten'],[qm(x,Q(200*p.m,p.l*1000)),'the centimetres are taken as millimetres'],[qm(x,Q(10*360*p.m,p.l*1000)),'the 360 degrees of a turn are counted as steps']]));
/* cylinder: the push extending to the pull retracting, on the ring round the rod */
T('39·inde2.ring','39·inde2','newtons','newtons','the cylinder technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[40,16],[20,10],[32,16]].filter(([D,d])=>{ const r=qm(q.v,Q(D*D-d*d,D*D)); return nice(r)&&ok_r39inde2(r); })); return c?{D:c[0],d:c[1]}:null; },
  p=>'that is the push of a double-acting air cylinder going out, bore '+p.D+' mm, rod '+p.d+' mm; going back the rod takes up part of the face, so the air presses on the ring, whose area is ('+p.D+'² − '+p.d+'²) over '+p.D+'² of the bore’s: find the pull going back in newtons',
  (p,x)=>qm(x,Q(p.D*p.D-p.d*p.d,p.D*p.D)),
  (p,x)=>V_r39inde2(qm(x,Q(p.D*p.D-p.d*p.d,p.D*p.D)),[[x,'the pull is taken as the push, on the whole bore'],[qm(x,Q(p.d*p.d,p.D*p.D)),'the rod’s area is used, not the ring'],[qm(x,Q(p.D-p.d,p.D)),'the widths are not squared']]));
/* cylinder: the full push to the most load it should move, half to seven tenths */
T('39·inde2.load','39·inde2','newtons','newtons','the cylinder technique',
  q=>{ if(!(q.v.p>0)) return null; const k=pk([Q(1,2),Q(7,10)].filter(k=>{ const r=qm(q.v,k); return nice(r)&&ok_r39inde2(r); })); return k?{k}:null; },
  p=>'that is the push an air cylinder gives at rest, pressure times area; moving, its seals rub and the pressure behind it sags, so the load it must move is kept to '+(p.k.p===1?'a half':'seven tenths')+' of that push: find the most load it should move, in newtons',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r39inde2(qm(x,p.k),[[x,'the cylinder is sized to exactly the load'],[qm(x,qa(Q(1),qn(p.k))),'the margin is taken as the load'],[qd(x,p.k),'the push is divided by the share']]));
/* cylinder: litres swept in a cycle at line pressure to litres of open air, by the gas law */
T('39·inde2.air','39·inde2','litres','litres of gas','the cylinder technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>50) return null; const g=pk([600,500,400].filter(g=>{ const r=qm(q.v,Q(g+100,100)); return nice(r)&&ok_r39inde2(r); })); return g?{g}:null; },
  p=>'that is the volume an air cylinder sweeps out and back in one cycle, filled at '+p.g+' kPa above the air outside, '+(p.g+100)+' kPa in all; the gas law scales it to open air at 100 kPa: find the open air it eats each cycle, in litres',
  (p,x)=>qm(x,Q(p.g+100,100)),
  (p,x)=>V_r39inde2(qm(x,Q(p.g+100,100)),[[qm(x,Q(p.g,100)),'the gauge pressure is used, not the pressure in all'],[x,'the swept volume is taken as open air'],[qd(x,Q(p.g+100,100)),'the volume is divided by the pressure ratio']]));
/* cylinder: open air a cycle to litres a minute, times the cycles a minute */
T('39·inde2.flow','39·inde2','litres of gas','litres a minute','the cylinder technique',
  q=>{ if(!(q.v.p>0)) return null; const n=pk([10,20,30].filter(n=>{ const r=qm(q.v,Q(n)); return nice(r)&&ok_r39inde2(r)&&qf(r)<=900; })); return n?{n}:null; },
  p=>'that is the open air an air cylinder eats in one cycle, out and back, and the station runs '+p.n+' cycles a minute: find the air it eats in litres a minute, before the hoses are added',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r39inde2(qm(x,Q(p.n)),[[x,'the cycles a minute are forgotten'],[qm(x,Q(2*p.n)),'out and back are counted again'],[qm(x,Q(p.n,60)),'the cycles are taken a second, so divided by 60']]));
//@src
S('39·inde2.s_speed','39·inde2','centimetres a second','a glue nozzle’s top speed',()=>{ const n=pk([5,10,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' sets the top speed of a glue nozzle’s carriage at '+AT()+': '+n+' centimetres a second.'}; });
S('39·inde2.s_push','39·inde2','newtons','an air cylinder’s push',()=>{ const n=pk([400,500,600,750,800,1000]), w=pk(WHO); return {v:Q(n),story:w+' works out the push of a clamp cylinder at rest at '+AT()+': '+n+' newtons.'}; });
S('39·inde2.s_swept','39·inde2','litres','air swept by a cylinder',()=>{ const n=pk([[Q(1,4),'a quarter of a litre'],[Q(1,2),'half a litre'],[Q(1),'1 litre'],[Q(2),'2 litres']]), w=pk(WHO); return {v:n[0],story:w+' works out the volume a cylinder sweeps out and back in one cycle at '+AT()+': '+n[1]+'.'}; });
