/* 17·mech9 How Is Steam Used Twice? (mechanical engineering, rung 17). Techniques: expansion, cold-wall, middle-pressure, cylinder-size,
   one-way. Numbers only from the page: steam at 1,200 kPa let in for 10 litres, c = p₁v₁ = 12 kJ (kPa times litres is joules), swelling
   to 20 kPa, a fall of 60; each equal factor of fall adds the same work (from 40 to 20 kPa adds c ln 2); m = √(p₁p₂); equal falls in n
   cylinders, each the n-th root of the whole; each cylinder holds c ÷ its lowest pressure; a one-way engine whose ports shut a tenth
   into the return, room at the end 0.05 of the stroke, so the steam is squeezed (0.05 + 0.9) ÷ 0.05 = 19 times. Other pressures,
   volumes and rooms are made-up cases, chosen so roots and logs come out exact.
   No link: the cold-wall technique compares temperature swings read from a steam table; its waste has no sum on the page. */
//@nl
const W_r17mech9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r17mech9=(x,n)=>{ if(!x||!(x.p>0)) return null; const a=Math.round(Math.pow(x.p,1/n)), b=Math.round(Math.pow(x.q,1/n)); return Math.pow(a,n)===x.p&&Math.pow(b,n)===x.q?Q(a,b):null; };
const RC_r17mech9=(x,p)=>[['the whole fall is shared out by the number of cylinders',qd(x,Q(p.n))],[p.n===3?'the square root is taken, as for two cylinders':'the cube root is taken, as for three cylinders',R_r17mech9(x,p.n===3?2:3)],['the whole fall is given to the first cylinder',x],['the falls are taken to add, not multiply',qd(qsub(x,Q(1)),Q(p.n))]];
/* cylinder-size: equal falls in n cylinders in turn, each the n-th root of the whole fall */
nl('17·mech9.root',{cite:'the cylinder-size technique',mk:()=>({n:pick([2,3,3])}),
  say:(p,x,nm)=>'steam falls '+nm+' times in pressure through '+p.n+' cylinders in turn, each taking an equal fall; give each cylinder’s fall',
  f:(x,p)=>{ const r=R_r17mech9(x,p.n); return r&&qlt(Q(1),r)&&W_r17mech9(r,RC_r17mech9(x,p)).length>=3?r:null; },
  w:(x,p)=>W_r17mech9(R_r17mech9(x,p.n),RC_r17mech9(x,p)),
  ln:(x,p,r)=>(p.n===2?'√':'∛')+qs(x)+' = '+r});
/* cylinder-size: neighbouring cylinders stand in the ratio of the fall, so the last of three is the first times the fall squared */
nl('17·mech9.last',{cite:'the cylinder-size technique',mk:()=>({}),
  say:(p,x,nm)=>'steam goes through three cylinders in turn with an equal fall of '+nm+' in each, every cylinder holding the steam swollen to its own lowest pressure; give how many times the first cylinder’s size the last one is',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(n*n):null; },
  w:x=>W_r17mech9(qm(x,x),[['every cylinder is made the same size',Q(1)],['the falls are added, not multiplied',qm(x,Q(2))],['the fall is counted once more, as if the first cylinder grew too',qm(x,qm(x,x))],['only the next cylinder is compared',x]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(x)+' = '+r});
sd('17·mech9.counts','17·mech9','falls of pressure',()=>pick([pick([4,9,16,25,36,64,100]),pick([8,27,64,125,216,1000]),pick([2,3,4,5])]));
//@st
const SI_r17mech9=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17mech9=v=>!!v&&v.p>0&&v.q>=1&&v.p/v.q<=99999&&nice(v)&&SI_r17mech9(v);
const V_r17mech9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17mech9(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r17mech9=a=>a.p/a.q;
const T0_r17mech9=T;
{ /* stations dealt only when the input is positive, the answer shows in four figures and three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17mech9(id,step,i,o,cite,mk.length>1?(q,c)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q,c); return p&&OK_r17mech9(f(p,q.v))&&w(p,q.v).length>=3?p:null; }:q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q); return p&&OK_r17mech9(f(p,q.v))&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
const qsub_r17mech9=(a,b)=>qa(a,qn(b));
/* expansion: the pressure steam is let in at to c = p₁v₁ in joules, kPa times litres */
T('17·mech9.charge','17·mech9','kilopascals','joules','the expansion technique',
  q=>{ const v=pk([2,4,5,8,10,20,25,40].filter(v=>OK_r17mech9(qm(q.v,Q(v)))&&F_r17mech9(q.v)*v<=60000)); return F_r17mech9(q.v)>=100&&F_r17mech9(q.v)<=5000&&v?{v}:null; },
  p=>'that is the pressure of steam let into a cylinder until the piston has swept '+p.v+' litres; the work of its swelling is that pressure times that volume times the log of its fall, and a kilopascal times a litre is a joule: find the pressure times volume in joules',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>V_r17mech9(qm(x,Q(p.v)),[[qd(x,Q(p.v)),'the pressure is divided by the volume'],[qm(x,Q(1000*p.v)),'the litres are taken as cubic metres and the kilo kept'],[qd(qm(x,Q(p.v)),Q(1000)),'the kilopascals are read as pascals'],[qm(x,Q(2*p.v)),'the pushing in and pushing out are both added']]));
/* expansion: the work of a stroke with a fall r to the work for a fall rᵏ, the same steam: k times as much */
T('17·mech9.falls','17·mech9','joules','joules','the expansion technique',
  (q,c)=>{ const m=pk([[2,2],[2,3],[3,2],[4,2],[5,2],[10,2],[10,3],[2,4]].filter(([r,k])=>OK_r17mech9(qm(q.v,Q(k)))&&F_r17mech9(q.v)*k<=60000)); return F_r17mech9(q.v)>=10&&m?{r:m[0],k:m[1]}:null; },
  p=>'that is the work one stroke gives as steam swells, pressure times volume fixed, through a fall of '+p.r+'; each equal factor of fall adds the same work: find the work, in joules, if the same charge swells through a fall of '+Math.pow(p.r,p.k),
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17mech9(qm(x,Q(p.k)),[[qm(x,Q(Math.pow(p.r,p.k-1))),'the work is taken to grow as the fall itself'],[qm(x,Q(p.k*p.k)),'the work is taken to grow as the square of the steps'],[qm(x,Q(p.k+1)),'the first fall is counted twice'],[qd(qm(x,Q(Math.pow(p.r,p.k))),Q(p.r)),'the new fall is divided by the old and taken as the factor']]));
/* middle-pressure: the work of the whole fall to each cylinder's share, equal falls giving equal work */
T('17·mech9.share','17·mech9','joules','joules','the middle-pressure technique',
  (q,c)=>{ const n=pk([2,3].filter(n=>OK_r17mech9(qd(q.v,Q(n))))); return F_r17mech9(q.v)>=10&&F_r17mech9(q.v)<=60000&&n?{n}:null; },
  p=>'that is the work a stroke gives when steam swells, pressure times volume fixed, through its whole fall in one cylinder; the fall is now shared over '+p.n+' cylinders in turn with equal falls, so the logs add to the log of the whole: find each cylinder’s work in joules',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r17mech9(qd(x,Q(p.n)),[[x,'each cylinder is taken to give the whole fall’s work'],[qm(x,Q(p.n)),'the cylinders’ work is taken as the total, so the total grows'],[qd(x,Q(p.n*p.n)),'the share is taken as the fall’s root, squared again'],[qd(qm(x,Q(p.n-1)),Q(p.n)),'the first cylinder’s share is taken off the whole']]));
/* middle-pressure: the top pressure to the pressure between two cylinders, √(p₁ p₂) */
T('17·mech9.mid','17·mech9','kilopascals','kilopascals','the middle-pressure technique',
  (q,c)=>{ if(F_r17mech9(q.v)<50||F_r17mech9(q.v)>5000) return null; const sq=v=>{ const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
    const b=pk([5,10,15,20,25,30,40,45,50,80,90,100].filter(b=>b*4<=F_r17mech9(q.v)&&sq(qm(q.v,Q(b)))&&OK_r17mech9(sq(qm(q.v,Q(b)))))); return b?{b,m:sq(qm(q.v,Q(b)))}:null; },
  p=>'that is the pressure steam enters the first of two cylinders at, and it leaves the second at '+p.b+' kPa; for equal work the two falls must be equal, so the pressure between them is the geometric mean of top and bottom: find it in kilopascals',
  (p,x)=>p.m,
  (p,x)=>V_r17mech9(p.m,[[qd(qa(x,Q(p.b)),Q(2)),'the halfway pressure is taken'],[qd(qsub_r17mech9(x,Q(p.b)),Q(2)),'half the drop is taken'],[qd(x,Q(2)),'the top pressure is halved'],[qd(qm(x,Q(p.b)),Q(2)),'top times bottom is halved, not rooted']]));
/* cylinder-size: c in joules to a cylinder's size in litres, c ÷ its lowest pressure (J ÷ kPa = L) */
T('17·mech9.size','17·mech9','joules','litres','the cylinder-size technique',
  (q,c)=>{ const P=pk([10,20,25,40,50,80,100,200].filter(P=>OK_r17mech9(qd(q.v,Q(P))))); return F_r17mech9(q.v)>=100&&F_r17mech9(q.v)<=60000&&P?{P}:null; },
  p=>'that is the pressure times volume of a charge of steam, fixed as it swells, and a cylinder must hold it swollen to that cylinder’s lowest pressure, '+p.P+' kPa; a joule over a kilopascal is a litre: find the cylinder’s size in litres',
  (p,x)=>qd(x,Q(p.P)),
  (p,x)=>V_r17mech9(qd(x,Q(p.P)),[[qm(x,Q(p.P)),'the pressure times volume is multiplied by the pressure'],[qd(x,Q(1000*p.P)),'the kilopascals are turned to pascals and the litres not'],[qd(x,Q(2*p.P)),'the cylinder is sized at twice its lowest pressure, as if it stopped short'],[qd(Q(p.P),x),'the pressure is put over the work']]));
/* one-way: exhaust pressure to the pressure the trapped steam is squeezed to, (room + stroke left) ÷ room times */
T('17·mech9.squash','17·mech9','kilopascals','kilopascals','the one-way technique',
  (q,c)=>{ if(F_r17mech9(q.v)<5||F_r17mech9(q.v)>200) return null; const m=pk([[Q(1,20),Q(9,10),19],[Q(1,10),Q(9,10),10],[Q(1,20),Q(4,5),17],[Q(1,10),Q(4,5),9],[Q(1,25),Q(23,25),24]].filter(m=>OK_r17mech9(qm(q.v,Q(m[2]))))); return m?{c:m[0],s:m[1],r:m[2]}:null; },
  p=>'that is the pressure a one-way engine exhausts to; its ports are covered with '+qs(p.s)+' of the stroke still to go, and the room at the end is '+qs(p.c)+' of the stroke, so the trapped steam is squeezed from room plus stroke left down to the room: find the pressure it reaches, in kilopascals',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V_r17mech9(qm(x,Q(p.r)),[[qm(x,Q(p.r-1)),'the room at the end is left out of the volume squeezed'],[qa(x,Q(p.r)),'the squeeze is added to the pressure'],[qd(x,Q(p.r)),'the squeeze is taken to lower the pressure'],[qm(x,qd(Q(1),p.c)),'the whole stroke is taken as squeezed']]));
}
//@src
S('17·mech9.s_boiler','17·mech9','kilopascals','a boiler gauge',()=>{ const n=pk([800,1000,1200,1250,1600,2000]), w=pk(WHO); return {v:Q(n),story:w+' reads the steam pressure on a mill engine’s boiler gauge at '+AT()+': '+n.toLocaleString('en-US')+' kPa.'}; });
