/* 9·marine2 How Does a Lock Lift a Ship? (boats and ships, rung 9). Techniques: ship-lock, saving-basin, counterweight, balanced-pair,
   graving-dock, floating-dock, platform-lift. Numbers only from the page: lock 300 by 33 m, rise 9 m, filled in 10 minutes at about 149 cubic metres a second; saving
   basins share 2 over (basins + 2); lift tank 112 by 12 m; dock pumps 12 cubic metres a second, sinking rate 63 t a cm; floating dock
   200 by 45 m, 12,000 t, 1,500 t left in its tanks, sea 1.025 t a cubic metre; platform and cradles 3,000 t on 20 winches, 4 under the
   aft stretch. Fresh water weighs 1 t a cubic metre. Other chambers, tanks, docks, rates and platforms are stated as cases (small
   enough that no number passes five figures).
   No link: balanced-pair, whose driving weight is the same floor-area-times-depth sum as the counterweight link; its gears turn no amount. */
//@st
const V_r09marine2=(r,c)=>{ const o=[]; for(const lim of [12,60]) for(const [v,why] of c){ if(o.length>=3) break; if(!v||!(v.p>0)||v.q>lim||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* ship-lock: the rise to one lockful, chamber area times rise */
T('9·marine2.lockful','9·marine2','metres','cubic metres','the ship-lock technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>30) return null; const m=pk([[300,33],[100,12],[200,25],[40,6],[120,12],[60,8]].filter(([L,W])=>{ const v=qm(q.v,Q(L*W)); return nice(v)&&qf(v)<=99999; })); return m?{L:m[0],W:m[1]}:null; },
  p=>'that is the rise of a ship lock whose chamber is '+p.L+' m long and '+p.W+' m wide: find one lockful, the water every passage costs, in cubic metres',
  (p,x)=>qm(x,Q(p.L*p.W)),
  (p,x)=>V_r09marine2(qm(x,Q(p.L*p.W)),[[Q(p.L*p.W),'the rise is left out'],[qm(x,Q(p.L*p.W,2)),'half the rise is taken'],[qm(x,Q(p.L+p.W)),'the length and width are added, not multiplied'],[qm(x,Q(2*p.L*p.W)),'a lockful is counted each way for one passage']]));
/* ship-lock: a lockful to the time it takes to fill, over the average flow */
T('9·marine2.fill','9·marine2','cubic metres','seconds','the ship-lock technique',
  q=>{ if(!(q.v.p>0)) return null; const rs=[50,75,100,120,150,200,250,300].filter(r=>{ const v=qd(q.v,Q(r)); return nice(v)&&qf(v)>=10&&qf(v)<=7200; }), rw=rs.filter(r=>qd(q.v,Q(r)).q===1), r=pk(rw.length?rw:rs); return r?{r}:null; },
  p=>'that is one lockful let into a chamber through tunnels in its walls and holes along its floor, at an average of '+p.r+' cubic metres a second: find the time it takes to fill, in seconds',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V_r09marine2(qd(x,Q(p.r)),[[qd(x,Q(60*p.r)),'the time is given in minutes, not seconds'],[qm(x,Q(p.r)),'the lockful is multiplied by the flow'],[qd(x,Q(2*p.r)),'the chamber is taken to fill from both ends at that flow each'],[qd(Q(p.r),x),'the flow is divided by the lockful'],[qd(x,Q(10*p.r)),'the flow is read one place out']]));
/* saving-basin: a lockful to the water drawn from above, 2 over (basins + 2) of it */
T('9·marine2.basins','9·marine2','cubic metres','cubic metres','the saving-basin technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const n=pk([1,2,3,5].filter(n=>nice(qm(q.v,Q(2,n+2))))); return n?{n}:null; },
  p=>'that is one lockful of a lock with '+(p.n===1?'1 saving basin, as large in floor as the chamber, so the rise splits into 3 equal slices and the basin stores and gives back one slice':p.n+' saving basins, each as large in floor as the chamber, so the rise splits into '+(p.n+2)+' equal slices and the basins store and give back one slice each')+': find the water one passage draws from the upper stretch, in cubic metres',
  (p,x)=>qm(x,Q(2,p.n+2)),
  (p,x)=>V_r09marine2(qm(x,Q(2,p.n+2)),[[qm(x,Q(p.n,p.n+2)),'the share saved is given, not the share drawn'],[qm(x,Q(1,p.n+2)),'only one slice is taken to come from above'],[qa(x,qn(qm(x,Q(p.n,3)))),'each basin is taken to save a third'],[qm(x,Q(2,p.n+1)),'the rise is split into the basins plus one slices']]));
/* counterweight: an error in the tank's water depth to the weight the drive must hold, floor area times the error */
T('9·marine2.depth','9·marine2','centimetres','tonnes','the counterweight technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>50) return null; const m=pk([[112,12],[100,12],[80,10],[90,12],[110,12]].filter(([L,W])=>nice(qm(q.v,Q(L*W,100))))); return m?{L:m[0],W:m[1]}:null; },
  p=>'that is how far the water in the tank of a counterweighted ship lift stands above its set depth; the tank is '+p.L+' m long and '+p.W+' m wide, and fresh water weighs 1 t a cubic metre: find the weight the drive and brakes must hold, in tonnes',
  (p,x)=>qm(x,Q(p.L*p.W,100)),
  (p,x)=>V_r09marine2(qm(x,Q(p.L*p.W,100)),[[qm(x,Q(p.L*p.W)),'the centimetres are taken as metres'],[qm(x,Q(p.L*p.W,1000)),'a centimetre is taken as a thousandth of a metre'],[qm(x,Q(p.L+p.W,100)),'the length and width are added, not multiplied']]));
/* graving-dock: the room the ship takes to the water to pump, the full dock less that room */
T('9·marine2.dock','9·marine2','cubic metres','cubic metres','the graving-dock technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.q>12) return null; const m=pk([[200,30,10],[150,25,8],[100,20,6],[120,20,10],[160,25,10],[60,15,5],[40,12,4],[30,10,4],[20,8,3]].filter(([L,W,D])=>qf(q.v)<L*W*D*0.8&&qf(q.v)>L*W*D*0.02)); return m?{L:m[0],W:m[1],D:m[2],V:m[0]*m[1]*m[2]}:null; },
  p=>'that is the room a ship takes below its waterline, floated into a dry dock '+p.L+' m long and '+p.W+' m wide flooded '+p.D+' m deep: find the water the pumps must take out, in cubic metres',
  (p,x)=>qa(Q(p.V),qn(x)),
  (p,x)=>V_r09marine2(qa(Q(p.V),qn(x)),[[Q(p.V),'the whole dock is pumped, the ship’s room not taken off'],[qa(Q(p.V),x),'the ship’s room is added'],[x,'only the ship’s room is given']]),{par:1});
/* graving-dock: the fall of water since the keel touched to the load on the blocks, by the sinking rate */
T('9·marine2.blocks','9·marine2','centimetres','tonnes','the graving-dock technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>300) return null; const k=pk([20,30,40,63,50].filter(k=>nice(qm(q.v,Q(k)))&&qf(q.v)*k<=99999)); return k?{k}:null; },
  p=>'that is how far the water in a dry dock has fallen since a ship’s keel touched the blocks; the ship sinks 1 cm for every '+p.k+' t put aboard: find the weight now on the blocks, in tonnes',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r09marine2(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the fall is divided by the sinking rate'],[qm(x,Q(p.k,100)),'the fall is taken in metres and the rate in centimetres'],[qm(x,Q(2*p.k)),'the blocks are taken to carry the water’s share as well'],[qa(x,Q(p.k)),'the sinking rate is added once']]));
/* floating-dock: the depth the pontoon floats at to the heaviest ship, the sea it pushes aside less the dock and leftover water */
T('9·marine2.lift','9·marine2','metres','tonnes','the floating-dock technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>8) return null; const m=pk([[200,45,12000,1500],[100,25,2000,300],[160,40,8000,1000],[120,30,4000,500]].filter(([L,W,D,R])=>{ const v=qa(qm(qm(q.v,Q(L*W)),Q(41,40)),Q(-D-R)); return nice(v)&&qf(v)>0&&qf(v)<=99999; })); return m?{L:m[0],W:m[1],D:m[2],R:m[3]}:null; },
  p=>'that is how deep the pontoon of a floating dock '+p.L+' m long and '+p.W+' m wide floats with a ship lifted; the dock weighs '+p.D.toLocaleString('en-US')+' t, its pumps leave '+p.R.toLocaleString('en-US')+' t of water in its tanks, and sea water weighs 1.025 t a cubic metre: find the heaviest ship it can lift, in tonnes',
  (p,x)=>qa(qm(qm(x,Q(p.L*p.W)),Q(41,40)),Q(-p.D-p.R)),
  (p,x)=>{ const B=qm(qm(x,Q(p.L*p.W)),Q(41,40)); return V_r09marine2(qa(B,Q(-p.D-p.R)),[[qa(qm(x,Q(p.L*p.W)),Q(-p.D-p.R)),'sea water is taken to weigh 1 t a cubic metre'],[qa(B,Q(-p.R)),'the dock’s own weight is left in'],[qa(B,Q(-p.D)),'the water the pumps cannot reach is forgotten'],[B,'the whole lift is taken for the ship']]); });
/* platform-lift: the weight over one stretch to each winch's load there, its share of the platform plus the stretch over its winches */
T('9·marine2.winch','9·marine2','tonnes','tonnes','the platform-lift technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; const m=pk([[3000,20,4],[2000,16,2],[1200,12,3],[2400,24,4],[3000,20,2]].filter(([P,N,n])=>nice(qa(Q(P,N),qd(q.v,Q(n)))))); return m?{P:m[0],N:m[1],n:m[2]}:null; },
  p=>'that is the weight of the part of a ship that lies over one stretch of a platform lift; the platform and its cradles weigh '+p.P.toLocaleString('en-US')+' t, shared by '+p.N+' winches, and that stretch has '+p.n+' winches under it: find each winch’s load there, in tonnes',
  (p,x)=>qa(Q(p.P,p.N),qd(x,Q(p.n))),
  (p,x)=>V_r09marine2(qa(Q(p.P,p.N),qd(x,Q(p.n))),[[qd(x,Q(p.n)),'the winch’s share of the platform is left out'],[qa(Q(p.P,p.N),qd(x,Q(p.N))),'the stretch’s weight is spread over every winch, as an average'],[qa(Q(p.P,p.N),x),'one winch is taken to carry the whole stretch'],[qd(qa(Q(p.P),x),Q(p.n)),'the whole platform is put on the stretch’s winches']]));
//@src
S('9·marine2.s_rise','9·marine2','metres','a lock’s rise',()=>{ const n=pk([3,4,5,6,9,12,15]), w=pk(WHO); return {v:Q(n),story:w+'’s boat waits below a lock at '+AT()+': the rise is '+n+' m.'}; });
S('9·marine2.s_aft','9·marine2','tonnes','the heavy stretch of a ship',()=>{ const n=pk([600,800,1200,1600,2000,2400]), w=pk(WHO); return {v:Q(n),story:w+' reads a ship’s weight plan at '+AT()+': the stretch round its engine weighs '+n.toLocaleString('en-US')+' t.'}; });
S('9·marine2.s_fall','9·marine2','centimetres','water falling in a dock',()=>{ const n=pk([5,10,20,30,50,100]), w=pk(WHO); return {v:Q(n),story:w+' watches a mark on a dock wall at '+AT()+': the water falls '+n+' cm.'}; });
