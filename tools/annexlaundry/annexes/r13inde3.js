/* 13·inde3 How Many Cranes, Forklifts or Robot Carts Does a Plant Need? (industrial engineering, rung 13). Techniques: trip, fleet,
   rope-pull, hoist, door, floor. Numbers only from the page: carts at 1.5 m/s and 0.5 m/s², 120 m, 83 s a leg, 30 s at each end,
   226 s a trip; 40 pallets an hour, a tenth for waiting, free four fifths of the hour, 3.45 so 4 carts; 10 t on four strands,
   0.13 m/s reached in 1 s or snatched in 0.02 s (6.5 m/s²), g = 9.8; 0.13 m/s, drive 0.85; a trolley at 0.5 m/s and 0.25 m/s²;
   a cycle of 286 s, about 12 whole lifts an hour; 6 trucks an hour holding a door 40 minutes, outbound 2 hours; 156 pallets an hour
   in from 6 to 10, 78 out from 7, fullest at 390. Other routes, masses, rates and timetables are cases. Units: metres, seconds,
   tonnes, newtons, watts, all of the live web; no new unit. All techniques linked. */
//@nl
const W3_r13inde3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fleet: trips an hour × trip time × 1.1 for waiting, over 3600 × the free share 0.8, rounded up */
nl('13·inde3.fleet',{cite:'the fleet technique',mk:()=>({P:pick([20,30,40,60])}),
  say:(p,x,nm)=>'a line sends '+p.P+' pallets an hour to the store, one cart trip each, and a trip keeps a cart busy '+nm+' seconds; a tenth is added for waiting at crossings, and each cart is free to work four fifths of the hour: give the carts needed',
  f:(x,p)=>{ const t=wh(x); return t&&t>=60&&t<=900?Q(Math.ceil(p.P*t*11/28800)):null; },
  w:(x,p)=>{ const t=wh(x), e=p.P*t*11/28800, r=Math.ceil(e); return W3_r13inde3(Q(r),[['the count is rounded down, so the carts fall behind',Math.floor(e)],['the waiting at crossings is left out',Math.ceil(p.P*t/2880)],['each cart is taken to work the whole hour',Math.ceil(p.P*t*11/36000)],['the free share is multiplied in, not divided',Math.ceil(p.P*t*11*8/360000)]]); },
  ln:(x,p,r)=>p.P+' × '+qs(x)+' × 1.1 ÷ (3600 × 0.8) = '+(p.P*wh(x)*11/28800).toFixed(2)+', rounded up: '+r});
/* hoist: whole lifts in an hour, from a cycle of x seconds */
nl('13·inde3.lifts',{cite:'the hoist technique',mk:()=>({}),
  say:(p,x,nm)=>'an overhead crane’s cycle, hook on, lift, travel, lower, unhook and back, takes '+nm+' seconds; give the whole lifts it makes in an hour',
  f:x=>{ const t=wh(x); return t&&t>=60&&t<=900?Q(Math.floor(3600/t)):null; },
  w:x=>{ const t=wh(x), r=Math.floor(3600/t); return W3_r13inde3(Q(r),[['the part lift is counted as a whole one',Math.ceil(3600/t)===r?r+1:Math.ceil(3600/t)],['each cycle is counted twice, the lift and the trip back as two',Math.floor(1800/t)],['the cycle is counted without the trip back, as half',Math.floor(7200/t)]]); },
  ln:(x,p,r)=>'3600 ÷ '+qs(x)+' = '+(3600/wh(x)).toFixed(1)+': '+r+' whole lifts'});
/* door: trucks an hour × the hours each holds a door */
nl('13·inde3.doors',{cite:'the door technique',mk:()=>pick([{h:Q(2,3),t:'40 minutes, unloading an inbound truck'},{h:Q(2),t:'2 hours, filling an outbound truck from many inbound ones'},{h:Q(1,2),t:'half an hour, unloading a small van'}]),
  say:(p,x,nm)=>'at a cross-dock '+nm+' trucks an hour come to one side, and each holds a door for '+p.t+'; give how many doors are kept busy on that side',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=40?qm(x,p.h):null; },
  w:(x,p)=>W3_r13inde3(qm(x,p.h),[['each truck is taken to hold a door for an hour',x],['the trucks are divided by the hours, not multiplied',qd(x,p.h)],['the hours one truck holds a door are given',p.h]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.h)+' = '+r});
/* floor: in x an hour for 4 hours, out o an hour from k hours after; fullest when in stops */
nl('13·inde3.floor',{cite:'the floor technique',mk:()=>pick([{o:78,k:1},{o:50,k:2},{o:60,k:1},{o:40,k:0}]),
  say:(p,x,nm)=>'pallets reach a dock floor at '+nm+' an hour for 4 hours, and loading out at '+p.o+' an hour starts '+(p.k===0?'at the same time':p.k+' hour'+(p.k===1?'':'s')+' after the first arrive')+'; the floor’s slope is the rate in less the rate out: give the most pallets on the floor',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.o&&n<=250?Q(4*n-p.o*(4-p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r13inde3(Q(4*n-p.o*(4-p.k)),[['the loading out is forgotten',4*n],['the loading out is taken to start with the arrivals',4*(n-p.o)],['the peak is read when loading starts',p.k>0?n*p.k:null],['the rate out is taken over the whole day',4*n-4*p.o]]); },
  ln:(x,p,r)=>'4 × '+qs(x)+' − '+p.o+' × '+(4-p.k)+' = '+r});
sd('13·inde3.counts','13·inde3','trip times, cycles and rates',()=>pick([pick([120,150,180,226,240,286,300]),pick([4,6,8,9,12]),pick([100,120,156,180])]));
//@st
const SI_r13inde3=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13inde3=(v,u)=>u?SI_r13inde3(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13inde3=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13inde3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const lt_r13inde3=(a,b)=>a.p*b.q<b.p*a.q, N_r13inde3=[0,-6,9], W_r13inde3=[0,-9,9], S_r13inde3=[0,-9,0], G_r13inde3=Q(49,5);
/* trip: a leg's length to its three-part time, D over v plus v over a */
T('13·inde3.leg','13·inde3','metres','seconds','the trip technique',
  (q,c)=>{ const k=pk([[Q(3,2),Q(1,2),'a robot cart with forks'],[Q(1,2),Q(1,4),'a crane’s trolley']].filter(([v,a])=>!lt_r13inde3(q.v,qd(qm(v,v),a))&&qf(q.v)<=400&&OK_r13inde3(qa(qd(q.v,v),qd(v,a)),S_r13inde3))); return k?{v:k[0],a:k[1],t:k[2]}:null; },
  p=>'that is the length of one leg driven by '+p.t+' that runs at up to '+qf(p.v)+' m/s and speeds up and slows at '+qf(p.a)+' m/s²; each leg is a three-part move: find its time, in seconds',
  (p,x)=>qa(qd(x,p.v),qd(p.v,p.a)),
  (p,x)=>V3_r13inde3(qa(qd(x,p.v),qd(p.v,p.a)),[[qd(x,p.v),'speeding up and slowing are forgotten: distance over top speed'],[qa(qd(x,p.v),qd(qm(Q(2),p.v),p.a)),'v over a is added for each end'],[qa(qm(x,p.v),qd(p.v,p.a)),'the distance is multiplied by the speed']],S_r13inde3));
/* trip: one leg's time to the trip's, the leg there and back plus handling at each end */
T('13·inde3.trip','13·inde3','seconds','seconds','the trip technique',
  (q,c)=>{ const h=pk([15,20,30].filter(h=>qf(q.v)<=400&&OK_r13inde3(qa(qm(q.v,Q(2)),Q(2*h)),S_r13inde3))); return h?{h}:null; },
  p=>'that is the time a cart takes for one leg, loaded out and the same empty back, and it spends '+p.h+' seconds at each end lining up, lifting or lowering: find the time one trip keeps it busy, in seconds',
  (p,x)=>qa(qm(x,Q(2)),Q(2*p.h)),
  (p,x)=>V3_r13inde3(qa(qm(x,Q(2)),Q(2*p.h)),[[qa(x,Q(2*p.h)),'the empty leg back is forgotten'],[qm(x,Q(2)),'picking up and setting down are forgotten'],[qa(qm(x,Q(2)),Q(p.h)),'the handling is counted at one end only']],S_r13inde3));
/* rope-pull: a load's mass in tonnes to the pull in each strand, m(g + a) shared among n strands */
T('13·inde3.rope','13·inde3','tonnes','newtons','the rope-pull technique',
  q=>{ const c=pk([[Q(13,100),4,'reaching its 0.13 m/s in a second'],[Q(13,2),4,'snatched from a slack rope to 0.13 m/s in 0.02 s'],[Q(13,100),2,'reaching its 0.13 m/s in a second'],[Q(13,2),1,'snatched from a slack rope to 0.13 m/s in 0.02 s']].filter(([a,n])=>qf(q.v)<=50&&OK_r13inde3(qm(qm(q.v,Q(1000,n)),qa(G_r13inde3,a)),N_r13inde3))); return c?{a:c[0],n:c[1],t:c[2]}:null; },
  p=>'that is the mass of a load on a crane hook, lifted at '+qf(p.a)+' m/s², '+p.t+', on '+(p.n===1?'one strand of rope':p.n+' strands that share it')+'; the rope carries the mass times g plus the acceleration, g = 9.8 m/s²: find the pull in '+(p.n===1?'the strand':'each strand')+', in newtons',
  (p,x)=>qm(qm(x,Q(1000,p.n)),qa(G_r13inde3,p.a)),
  (p,x)=>V3_r13inde3(qm(qm(x,Q(1000,p.n)),qa(G_r13inde3,p.a)),[[qm(qm(x,Q(1000,p.n)),G_r13inde3),'the acceleration is forgotten: only the weight'],[qm(qm(x,Q(1000)),qa(G_r13inde3,p.a)),'the strands are taken not to share the load'],[qm(qm(x,Q(1000,p.n)),p.a),'the weight is forgotten: only mass times acceleration'],[qm(qm(x,Q(1,p.n)),qa(G_r13inde3,p.a)),'the tonnes are taken as kilograms']],N_r13inde3));
/* hoist: the rope force to the motor's power, force × lifting speed ÷ the drive's efficiency */
T('13·inde3.hoist','13·inde3','newtons','watts','the hoist technique',
  q=>{ const c=pk([[Q(13,100),Q(17,20)],[Q(1,10),Q(4,5)],[Q(1,5),Q(4,5)],[Q(1,4),Q(17,20)],[Q(1,5),Q(17,20)]].filter(([v,e])=>qf(q.v)<=500000&&OK_r13inde3(qd(qm(q.v,v),e),W_r13inde3))); return c?{v:c[0],e:c[1]}:null; },
  p=>'that is the force in a crane’s rope while it lifts at '+qf(p.v)+' m/s, and the gears and drum pass on '+qf(p.e)+' of what the motor gives: find the power the motor must give, force times speed over the efficiency, in watts',
  (p,x)=>qd(qm(x,p.v),p.e),
  (p,x)=>V3_r13inde3(qd(qm(x,p.v),p.e),[[qm(x,p.v),'the losses in the gears and drum are forgotten'],[qm(qm(x,p.v),p.e),'the efficiency is multiplied in, not divided'],[qd(x,p.v),'the force is divided by the speed']],W_r13inde3));
//@src
S('13·inde3.s_route','13·inde3','metres','a cart’s route',()=>{ const n=pk([60,90,120,150,240,300]), w=pk(WHO); return {v:Q(n),story:w+' paces out the route a robot cart drives from the end of a line to the store at '+AT()+': '+n+' metres.'}; });
S('13·inde3.s_coil','13·inde3','tonnes','a steel coil',()=>{ const n=pk([2,4,5,8,10,20]), w=pk(WHO); return {v:Q(n),story:w+' reads the tag on a steel coil waiting for the crane at '+AT()+': '+n+' tonnes.'}; });
