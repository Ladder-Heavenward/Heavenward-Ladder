/* 16·space3 How Are Station Modules Built and Joined? (spacecraft, rung 16). Techniques: shell, opening, cloth, docking, berthing,
   truss, order, fit. Numbers only from the page: pull round a cylinder p r/t, along it p r/2t (radius 2.15 m); a hatch of 1.6 m² takes
   Δp × area (10⁵ Pa: 160,000 N); straps carry p r a metre round (10⁵ × 1.6), shared every 2.5 cm (4000 N each); a 12 t craft meets a
   420 t station at 0.1 m/s, momentum kept, energy to soak up ½ m v² − ½ (m + M) v'² (60 − 1.7 ≈ 58 J), over 0.1 m; the push apart
   shared by sixteen bolts; a truss's stiffness from its corner tubes by their distance squared; flights at least the mass over a
   flight's load, rounded up (420 ÷ 16 = 26.25, 27). Other radii, walls, hatches, straps, masses, strokes and loads are made-up cases.
   No link: the fit technique (shared drawings, templates, gloved-hand fittings) works on parts and steps, not on amounts. */
//@nl
const W_r16space3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* order: flights at least the mass over each flight's load, rounded up */
nl('16·space3.flights',{cite:'the order technique',mk:()=>({L:pick([16,20,25,10,12])}),
  say:(p,x,nm)=>'a station of '+nm+' tonnes is to be carried up in pieces, and one flight can lift at most '+p.L+' tonnes; give the fewest flights it can take',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.L&&n<=999&&n%p.L!==0?Q(Math.ceil(n/p.L)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16space3(Q(Math.ceil(n/p.L)),[['the share is rounded down, leaving part of the station on the ground',Math.floor(n/p.L)],['the share is left as a fraction, as if a flight could be split',Q(n,p.L)],['one more flight is added after rounding up',Math.ceil(n/p.L)+1],['the load is taken off the mass, not divided into it',n-p.L],['the share is rounded to the nearest, not up',Math.round(n/p.L)===Math.ceil(n/p.L)?null:Math.round(n/p.L)],['the flights are counted in pairs of pieces',Math.ceil(n/(2*p.L))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.L+', rounded up = '+r});
/* truss: corner tubes set k times as far from the middle line stiffen it by k² */
nl('16·space3.corners',{cite:'the truss technique',mk:()=>({}),
  say:(p,x,nm)=>'a truss of square boxes keeps the same corner tubes but sets them '+nm+' times as far from its middle line; metal resists bending by its distance squared: give how many times stiffer it becomes',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(11))?qm(x,x):null,
  w:x=>W_r16space3(qm(x,x),[['the stiffness is taken to grow as the distance',x],['the distance is doubled, not squared',qm(x,Q(2))],['the distance is cubed',qm(x,qm(x,x))],['the stiffness is taken to fall as one over the square',qd(Q(1),qm(x,x))]]),
  ln:(x,p,r)=>'I ∝ d²: '+qs(x)+'² = '+r});
sd('16·space3.counts','16·space3','station masses and distance factors',()=>pick([pick([420,100,250,90,130,75]),pick([2,3,4,Q(3,2),Q(5,2)])]));
//@st
const T0_r16space3=T;
const F_r16space3=a=>a.p/a.q;
const SI_r16space3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16space3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r16space3(v);
const V_r16space3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r16space3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16space3=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r16space3(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* shell: kilopascals of cabin air to megapascals round the wall, p r/t */
T('16·space3.hoop','16·space3','kilopascals','megapascals round the wall','the shell technique',
  q=>{ if(F_r16space3(q.v)<20||F_r16space3(q.v)>200) return null; const c=pk([[Q(43,20),4],[Q(2),4],[Q(3,2),3],[Q(2),5],[Q(43,20),5],[Q(5,2),5],[Q(2),8]].filter(([r,t])=>OK_r16space3(qd(qm(q.v,r),Q(t))))); return c?{r:c[0],t:c[1]}:null; },
  p=>'that is the air pressure held inside a station module, a cylinder of radius '+D_r16space3(p.r)+' m with a wall '+p.t+' mm thick at its thinnest; the pull round the cylinder is the pressure times the radius over the wall: find it in megapascals',
  (p,x)=>qd(qm(x,p.r),Q(p.t)),
  (p,x)=>V_r16space3(qd(qm(x,p.r),Q(p.t)),[[qd(qm(x,p.r),Q(2*p.t)),'the pull along the side, half as large, is used'],[qd(qm(x,p.r),Q(p.t,2)),'the radius is taken as the module’s width'],[qd(qm(x,p.r),Q(1000*p.t)),'the wall is put in metres against kilopascals'],[qd(qm(x,Q(p.t)),p.r),'the radius and the wall are swapped']]));
/* opening: kilopascals of difference to kilonewtons on a hatch, difference times area */
T('16·space3.hatch','16·space3','kilopascals','kilonewtons on the hatch','the opening technique',
  q=>{ if(F_r16space3(q.v)<0.5||F_r16space3(q.v)>200) return null; const A=pk([Q(8,5),Q(1),Q(2),Q(4,5),Q(6,5)].filter(A=>OK_r16space3(qm(q.v,A)))); return A?{A}:null; },
  p=>'that is the difference in air pressure across a closed hatch between two station modules, the hatch '+D_r16space3(p.A)+' m² inside its seal; the pressure presses it with the difference times its area: find the push in kilonewtons',
  (p,x)=>qm(x,p.A),
  (p,x)=>V_r16space3(qm(x,p.A),[[qd(x,p.A),'the difference is divided by the area'],[qm(x,qd(p.A,Q(2))),'the push is shared between the two sides of the hatch'],[qm(x,qm(p.A,Q(1000))),'the kilopascals are taken as pascals the wrong way'],[qm(x,qm(p.A,p.A)),'the area is squared, as if it were a side']]));
/* cloth: kilopascals to kilonewtons on one strap, p r shared every s cm */
T('16·space3.strap','16·space3','kilopascals','kilonewtons','the cloth technique',
  q=>{ if(F_r16space3(q.v)<20||F_r16space3(q.v)>200) return null; const c=pk([[Q(8,5),Q(5,2)],[Q(2),Q(5,2)],[Q(3),Q(2)],[Q(4),Q(5)],[Q(2),Q(4)],[Q(3,2),Q(5)]].filter(([r,s])=>OK_r16space3(qm(q.v,qm(r,qd(s,Q(100))))))); return c?{r:c[0],s:c[1]}:null; },
  p=>'that is the air pressure inside a cloth module of radius '+D_r16space3(p.r)+' m; the pull round it, per metre of its length, is the pressure times the radius, carried by woven straps every '+D_r16space3(p.s)+' cm: find the pull on each strap in kilonewtons',
  (p,x)=>qm(x,qm(p.r,qd(p.s,Q(100)))),
  (p,x)=>V_r16space3(qm(x,qm(p.r,qd(p.s,Q(100)))),[[qm(x,p.r),'the pull per metre is not shared among the straps'],[qm(x,qm(p.r,qd(p.s,Q(200)))),'the pull along the side, half as large, is used'],[qm(x,qm(p.r,qd(p.s,Q(50)))),'the width is used for the radius'],[qm(x,qm(p.r,qd(p.s,Q(10)))),'the centimetres are taken as tenths of a metre']]));
/* docking: metres a second of closing to joules to soak up, ½ v² × m M/(m + M) */
T('16·space3.dock','16·space3','metres a second','joules','the docking technique',
  (q,c)=>{ if(F_r16space3(q.v)<0.02||F_r16space3(q.v)>1) return null; const k=pk([[12,420],[10,90],[20,380],[8,392],[12,388],[15,285]].filter(([m,M])=>OK_r16space3(qm(Q(500*m*M,m+M),qm(q.v,q.v))))); return k?{m:k[0],M:k[1]}:null; },
  p=>'that is the speed at which a craft of '+p.m+' tonnes closes on a station of '+p.M+' tonnes; momentum is kept as they join and move together, and the port’s springs and dampers soak up the energy of motion before less the energy after: find it in joules',
  (p,x)=>qm(Q(500*p.m*p.M,p.m+p.M),qm(x,x)),
  (p,x)=>V_r16space3(qm(Q(500*p.m*p.M,p.m+p.M),qm(x,x)),[[qm(Q(500*p.m),qm(x,x)),'the craft’s whole energy of motion is counted'],[qm(Q(500*p.m*p.m,p.m+p.M),qm(x,x)),'the energy left after they join is given'],[qm(Q(1000*p.m*p.M,p.m+p.M),qm(x,x)),'the half is dropped'],[qm(Q(500*p.m*p.M,p.m+p.M),x),'the speed is not squared']]));
/* docking: joules soaked up over the ring's stroke to the average push, energy over stroke */
T('16·space3.soak','16·space3','joules','newtons','the docking technique',
  q=>{ if(F_r16space3(q.v)<1||F_r16space3(q.v)>5000) return null; const d=pk([100,50,200,80,250].filter(d=>OK_r16space3(qd(q.v,Q(d,1000))))); return d?{d}:null; },
  p=>'that is the energy a docking ring must soak up as a craft joins a station, and its springs and dampers let it sink '+p.d+' mm: find the average push on the ring over that stroke, in newtons',
  (p,x)=>qd(x,Q(p.d,1000)),
  (p,x)=>V_r16space3(qd(x,Q(p.d,1000)),[[qm(x,Q(p.d,1000)),'the energy is multiplied by the stroke'],[qd(x,Q(p.d)),'the stroke is left in millimetres'],[qd(x,Q(p.d,500)),'the push is halved, as if it rose from nothing'],[qd(x,Q(p.d,2000)),'a straight-line spring’s top push is given, twice the average']]));
/* berthing: kilonewtons pushing the halves apart to each bolt's share in kilonewtons, shared by the powered bolts */
T('16·space3.bolts','16·space3','kilonewtons','kilonewtons','the berthing technique',
  q=>{ if(F_r16space3(q.v)<10||F_r16space3(q.v)>2000) return null; const n=pk([16,16,12,24].filter(n=>OK_r16space3(qd(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is the push of the air inside that drives the two halves of a berthing port apart, and '+p.n+' powered bolts hold the seal closed against it: find each bolt’s share in kilonewtons, the least it must be preloaded above',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r16space3(qd(x,Q(p.n)),[[x,'one bolt is taken to hold the whole push'],[qd(x,Q(4)),'the push is shared by the four latches, not the bolts'],[qd(x,Q(2*p.n)),'the push is shared by the bolts on both halves'],[qm(x,Q(p.n)),'the push is multiplied by the bolts']]));
}
//@src
S('16·space3.s_cabin','16·space3','kilopascals','a module’s cabin air',()=>{ const n=pk([100,70,80,90]), w=pk(WHO); return {v:Q(n),story:w+' reads the cabin air of a station module on a test stand at '+AT()+': '+n+' kilopascals.'}; });
S('16·space3.s_close','16·space3','metres a second','a craft closing on a station',()=>{ const n=pk([Q(1,10),Q(1,20),Q(1,5),Q(3,20)]), w=pk(WHO); return {v:n,story:w+' watches a crew craft close on a station from a control room at '+AT()+': '+(n.p/n.q)+' metres a second.'}; });
