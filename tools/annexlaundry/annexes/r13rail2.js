/* 13·rail2 How Does a Train Change Tracks? (trains, rung 13). Techniques: blade, frog, check-rail, diamond, point-machine, locking.
   Numbers only from the page: near the toe the curve lies at y = x² ÷ (2R), slope x ÷ R; a one in N frog: R = 2GN², length 2GN,
   standard gauge 1.435 m, N 10 giving about 287 m and N 20 about 1148 m; the unguided gap about N times the slot width; the window
   back gauge ≤ b ≤ c − t; a flat diamond's limit about one in eight; line speed 40 m/s, gentle braking 0.5 m/s², 80 s, a timer of
   two minutes common. Other radii, turnout lengths, flange thicknesses, slot widths and braking rates are cases.
   No link: the diamond and point-machine techniques decide by angle limits and proving contacts, not by amounts. */
//@nl
/* frog: a one in N frog gives a turnout curve of radius 2GN², that is 2N² gauges */
nl('13·rail2.radius',{cite:'the frog technique',mk:()=>({}),
  say:(p,x,nm)=>'a turnout’s frog is one in '+nm+', and in the rough model its curve runs from the toe to the frog, reaching a slope of one over that number there and moving across by one gauge; give the curve’s radius in gauges',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=22?Q(2*n*n):null; },
  w:x=>{ const n=wh(x); return [['the 2 is left off',Q(n*n)],['N is not squared, which gives the length in gauges',Q(2*n)],['the 2 is put below the line',Q(n*n,2)]]; },
  ln:(x,p,r)=>'R = 2 × '+qs(x)+'² gauges = '+r});
/* frog: the unguided gap is about N times the width of the slots */
nl('13·rail2.gap',{cite:'the frog technique',mk:()=>({n:pick([6,8,10,12,15,20])}),
  say:(p,x,nm)=>'a one in '+p.n+' frog has slots '+nm+' mm wide for the flanges; rails parting at one in '+p.n+' open by a width only after '+p.n+' times that width, so give the length of the unguided gap, in mm',
  f:(x,p)=>qpos(x)&&qlt(x,Q(80))?qm(x,Q(p.n)):null,
  w:(x,p)=>[['the width is divided by N',qd(x,Q(p.n))],['N is added to the width',qa(x,Q(p.n))],['the gap is counted on both wing rails',qm(x,Q(2*p.n))]],
  ln:(x,p,r)=>p.n+' × '+qs(x)+' = '+r});
sd('13·rail2.counts','13·rail2','frog numbers and slot widths in mm',()=>pick([pick([6,8,9,10,12,15,20]),pick([40,42,45,48,50])]));
//@st
const SI_r13rail2=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13rail2=(v,u)=>u?SI_r13rail2(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13rail2=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13rail2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r13rail2=v=>v.p/v.q, sub_r13rail2=(a,b)=>qa(a,qn(b)), M_r13rail2=[0,-9,3], MM_r13rail2=[-3,-9,3], S_r13rail2=[0,-9,0];
/* blade: how far along the straight from the toe to how far the curve has moved across, x² ÷ (2R), in millimetres */
T('13·rail2.blade','13·rail2','metres','millimetres','the blade technique',
  (q,c)=>{ if(!(F_r13rail2(q.v)<=80)) return null; const R=pk([200,250,300,400,500,1000].filter(R=>OK_r13rail2(qm(qm(q.v,q.v),Q(1000,2*R)),MM_r13rail2))); return R?{R}:null; },
  p=>'that is how far along the straight a turnout’s curve of radius '+p.R+' metres has run from the toe of its blade; near where it leaves, the curve lies the square of that distance over twice the radius across from the straight, so it leaves with the straight’s slope: find how far across it has moved, in millimetres',
  (p,x)=>qm(qm(x,x),Q(1000,2*p.R)),
  (p,x)=>V3_r13rail2(qm(qm(x,x),Q(1000,2*p.R)),[[qm(qm(x,x),Q(1000,p.R)),'the 2 is left off'],[qm(x,Q(1000,2*p.R)),'the distance is not squared'],[qm(x,Q(1000,p.R)),'the slope there, x over R, is taken for the distance across']],MM_r13rail2));
/* frog: a turnout's length from toe to frog to its curve's radius, R = N × length, from x_f = R ÷ N */
T('13·rail2.frog','13·rail2','metres','metres','the frog technique',
  q=>{ if(!(F_r13rail2(q.v)>=5&&F_r13rail2(q.v)<=200)) return null; const N=pk([6,8,10,12,15,20].filter(N=>OK_r13rail2(qm(q.v,Q(N)),M_r13rail2))); return N?{N}:null; },
  p=>'that is the length of a turnout from the toe of its blades to a one in '+p.N+' frog; in the rough model the curve runs from the toe to the frog, where its slope, the length over the radius, has grown to one over '+p.N+': find the curve’s radius, in metres',
  (p,x)=>qm(x,Q(p.N)),
  (p,x)=>V3_r13rail2(qm(x,Q(p.N)),[[qd(x,Q(p.N)),'the length is divided by N'],[qm(x,Q(p.N*p.N)),'N is squared, as in the radius from the gauge'],[qm(x,Q(2*p.N)),'the 2 of the gauge rule is brought in']],M_r13rail2));
/* check-rail: a frog's check gauge to the largest back-to-back a wheelset may have, c − t */
T('13·rail2.check','13·rail2','millimetres','millimetres','the check-rail technique',
  q=>{ if(!(F_r13rail2(q.v)>=100&&F_r13rail2(q.v)<=2000)) return null; const t=pk([25,28,30,32].filter(t=>OK_r13rail2(sub_r13rail2(q.v,Q(t)),MM_r13rail2))); return t?{t}:null; },
  p=>'that is the check gauge at a frog, from the check rail’s face to the nose’s face; the check rail holds the back of the far wheel, the near wheel’s working face lies its back-to-back plus a flange of '+p.t+' mm from it, and that must not pass the check gauge: find the largest back-to-back a wheelset may have, in millimetres',
  (p,x)=>sub_r13rail2(x,Q(p.t)),
  (p,x)=>V3_r13rail2(sub_r13rail2(x,Q(p.t)),[[qa(x,Q(p.t)),'the flange is added, not taken off'],[x,'the flange is forgotten'],[sub_r13rail2(x,Q(2*p.t)),'a flange is taken off for each wheel']],MM_r13rail2),{par:1});
/* locking: an approaching train's line speed to its stopping time, v ÷ b, the least an approach-locking timer may run */
T('13·rail2.lock','13·rail2','metres a second','seconds','the locking technique',
  q=>{ if(!(F_r13rail2(q.v)<=80)) return null; const b=pk([[Q(1,2),'0.5'],[Q(1,4),'0.25'],[Q(2,5),'0.4'],[Q(4,5),'0.8']].filter(([b])=>OK_r13rail2(qd(q.v,b),S_r13rail2))); return b?{b:b[0],t:b[1]}:null; },
  p=>'that is the line speed of a train approaching points whose signal has cleared; braking gently at '+p.t+' metres a second each second, it loses equal speed in equal times, and the points stay locked until it is surely stopped: find that stopping time, the least the timer may run, in seconds',
  (p,x)=>qd(x,p.b),
  (p,x)=>V3_r13rail2(qd(x,p.b),[[qm(x,p.b),'the speed is multiplied by the braking rate'],[qd(x,qm(p.b,Q(2))),'the time is halved, as for the distance’s average speed'],[qd(qm(x,x),qm(Q(2),p.b)),'the stopping distance, the speed squared over twice the rate, is given instead']],S_r13rail2));
//@src
S('13·rail2.s_turnout','13·rail2','metres','a turnout from toe to frog',()=>{ const n=pk([['28.7',Q(287,10)],['57.4',Q(287,5)],['20',Q(20)],['24',Q(24)],['30',Q(30)]]), w=pk(WHO); return {v:n[1],story:w+' paces out a turnout near '+AT()+': from the toe of its blades to its frog is '+n[0]+' metres.'}; });
S('13·rail2.s_speed','13·rail2','metres a second','a line speed over points',()=>{ const n=pk([20,25,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' sets the approach locking for points on a line near '+AT()+' whose trains run at '+n+' metres a second.'}; });
