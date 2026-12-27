/* 5·eng20 How Does Friction Hold a Joint? (engineering, rung 5). Techniques: hold, fit, clamp, rubbing-weld, let-go.
   Numbers only from the page: a fifth of 2000 N on each of two faces, 800 N; steel grows 0.000012 of its width a degree, so a 100 mm
   hole grows 0.0012 mm a degree, and a shaft 0.1 mm over plus 0.02 mm of room takes 100 degrees; a solid nut 1000 → 200 N, a spring
   1000 → 900 N; drag 0.5 × 20 kN, rubbing at 2 m/s, 20 kW, for 5 seconds 100 kJ; rollers 0.25 × 5000 N, four of them, 5000 N.
   Other shares, counts, widths, speeds and times are stated cases. Every technique linked. */
//@st
const V_r05eng20=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>12||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* hold: the squeeze on each face to the hold, share × squeeze added over the faces */
T('5·eng20.hold','5·eng20','newtons','newtons','the hold technique',
  q=>{ const m=pk([[Q(1,5),2],[Q(1,5),1],[Q(1,4),2],[Q(1,2),1],[Q(1,5),4],[Q(1,4),3]].filter(([s,n])=>qf(q.v)<=50000&&nice(qm(q.v,qm(s,Q(n)))))); return m?{s:m[0],n:m[1]}:null; },
  p=>'that is the squeeze on each face of a joint held by friction alone, with '+p.n+(p.n===1?' face that':' faces, each of which')+' can carry at most '+qs(p.s)+' of its squeeze along itself before it slips: find the hold, the most load the joint carries, in newtons',
  (p,x)=>qm(x,qm(p.s,Q(p.n))),
  (p,x)=>V_r05eng20(qm(x,qm(p.s,Q(p.n))),[[qm(x,p.s),'only one face of the joint is counted'],[qm(x,Q(p.n)),'the grip share is left out, as if each face carried its whole squeeze'],[qd(qm(x,Q(p.n)),p.s),'the squeeze is divided by the grip share instead of multiplied'],[qm(x,qm(p.s,Q(2*p.n))),'each face is counted twice']]));
/* fit: a steel ring's hole width to the degrees it must be heated to slip over a shaft that is too large */
T('5·eng20.fit','5·eng20','millimetres','degrees','the fit technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<10||q.v.p>1000) return null; const m=pk([[10,2,'0.1','0.02'],[5,1,'0.05','0.01'],[10,5,'0.1','0.05'],[20,4,'0.2','0.04']].filter(([a,b])=>{ const v=qd(Q((a+b)*10000,12),q.v); return nice(v)&&qf(v)>=20&&qf(v)<=500; })); return m?{a:m[0],b:m[1],as:m[2],bs:m[3]}:null; },
  p=>'that is the width of the hole in a steel ring, and steel grows by 12 millionths of its width for each degree it warms; the shaft is '+p.as+' mm wider than the hole, and the ring needs '+p.bs+' mm more of room to slip on: find how many degrees the ring must be heated',
  (p,x)=>qd(Q((p.a+p.b)*10000,12),x),
  (p,x)=>V_r05eng20(qd(Q((p.a+p.b)*10000,12),x),[[qd(Q(p.a*10000,12),x),'the ring is heated only until its hole matches the shaft, with no room to slip it on'],[qd(Q(p.b*10000,12),x),'only the room is counted, not the amount the shaft is over'],[Q((p.a+p.b)*10000,12),'the hole’s width is left out, as if the share grew a whole millimetre'],[qd(Q((p.a+p.b)*10000,12),Q(100)),'the growth of the page’s 100 mm hole is used whatever the width']]));
/* clamp: the squeeze when new to the squeeze left a month on, after a soft post creeps */
T('5·eng20.clamp','5·eng20','newtons','newtons','the clamp technique',
  q=>{ const m=pk([[Q(1,5),'drawn by a solid nut, which keeps only a fifth of it'],[Q(9,10),'pressed through a spring that follows the post, which keeps nine tenths of it']].filter(([k])=>qf(q.v)<=50000&&nice(qm(q.v,k)))); return m?{k:m[0],t:m[1]}:null; },
  p=>'that is the squeeze a clamp gives a soft battery post when it is new; the post creeps, and the clamp is '+p.t+' a month on: find the squeeze left, in newtons',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r05eng20(qm(x,p.k),[[qm(x,qa(Q(1),qn(p.k))),'the squeeze lost is given, not the squeeze left'],[x,'the clamp is taken to hold its squeeze for good'],[qm(x,qe(p.k,Q(1,5))?Q(9,10):Q(1,5)),'the other kind of clamp’s share is used']]));
/* rubbing-weld: the press on the faces to the heat made each second, drag share × press × rubbing speed */
T('5·eng20.weld','5·eng20','kilonewtons','kilowatts','the rubbing-weld technique',
  q=>{ const v=pk([1,2,3].filter(v=>qf(q.v)<=500&&nice(qm(q.v,Q(v,2))))); return v?{v}:null; },
  p=>'that is the press of one bar spun against another, the faces dragging at half the press, and they rub past each other at '+p.v+' metre'+(p.v===1?'':'s')+' a second; the heat made is the drag times the rubbing speed: find it in kilowatts',
  (p,x)=>qm(x,Q(p.v,2)),
  (p,x)=>V_r05eng20(qm(x,Q(p.v,2)),[[qm(x,Q(p.v)),'the drag share is left out, so the whole press is taken as drag'],[qd(x,Q(2)),'the rubbing speed is left out'],[qd(x,Q(2*p.v)),'the drag is divided by the speed instead of multiplied'],[qa(qd(x,Q(2)),Q(p.v)),'the speed is added to the drag']]));
/* rubbing-weld: kilowatts of heat to the kilojoules made in the seconds of rubbing */
T('5·eng20.heat','5·eng20','kilowatts','kilojoules of heat','the rubbing-weld technique',
  q=>{ const t=pk([4,5,6,8,10].filter(t=>qf(q.v)<=5000&&nice(qm(q.v,Q(t))))); return t?{t}:null; },
  p=>'that is the heat a rubbing weld makes at its faces each second, and the spin runs '+p.t+' seconds before the hard push: find the heat made, kilowatts times seconds, in kilojoules',
  (p,x)=>qm(x,Q(p.t)),
  (p,x)=>V_r05eng20(qm(x,Q(p.t)),[[qd(x,Q(p.t)),'the kilowatts are divided by the seconds'],[qa(x,Q(p.t)),'the seconds are added to the kilowatts'],[x,'the kilowatts are taken as the heat made'],[qm(x,Q(60*p.t)),'the seconds are read as minutes']]));
/* let-go: the squeeze on each roller to the pull at which the coupling parts, ramp share × squeeze added over the rollers */
T('5·eng20.letgo','5·eng20','newtons','newtons','the let-go technique',
  q=>{ const n=pk([3,6,8].filter(n=>qf(q.v)<=20000&&nice(qm(q.v,Q(n,4))))); return n?{n}:null; },
  p=>'that is the squeeze a spring puts on each of '+p.n+' rollers that hold a fuel probe’s collar over a ramp, and the ramp share is a quarter: find the let-go pull, the pull at which the joint parts, in newtons',
  (p,x)=>qm(x,Q(p.n,4)),
  (p,x)=>V_r05eng20(qm(x,Q(p.n,4)),[[qd(x,Q(4)),'only one roller is counted'],[qm(x,Q(p.n)),'the ramp share is left out'],[qd(x,Q(4*p.n)),'the squeeze is shared among the rollers instead of added over them'],[qm(x,Q(4*p.n)),'the squeeze is divided by the share instead of multiplied']]));
//@src
S('5·eng20.s_clamp','5·eng20','newtons','a clamp’s squeeze on each face',()=>{ const n=pk([500,1000,1500,2000,3000]), w=pk(WHO); return {v:Q(n),story:w+' tightens the bolts of a two-part clamp on a round post at '+AT()+': each half is squeezed on with '+n.toLocaleString('en-US')+' newtons.'}; });
S('5·eng20.s_press','5·eng20','kilonewtons','the press of a rubbing weld',()=>{ const n=pk([10,20,30,40]), w=pk(WHO); return {v:Q(n),story:w+' sets a rubbing welder at '+AT()+' to press two steel bars together with '+n+' kilonewtons.'}; });
S('5·eng20.s_ring','5·eng20','millimetres','the hole of a steel ring',()=>{ const n=pk([50,100,125,200,250]), w=pk(WHO); return {v:Q(n),story:w+' measures the hole of a steel ring at '+AT()+': it is '+n+' mm across.'}; });
