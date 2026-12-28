/* 14·rail How Far Does a Train Need to Stop? (trains, rung 14). Techniques: let-out, delay, brake-percentage, curve, release-speed,
   colour-count. Numbers only from the page: the drop runs down the pipe at about 250 m/s (750 m, 3 s; 20 m/s, 30 m more); halves
   closing at 0.4 m/s, each changing by half, a rear half of 1 200 000 kg, over 0.6 s (400 kN); braked weight over weight (600 over 500,
   120 percent; 525 over 500, 105 percent), braking in proportion (0.8 to 0.7); d = (v² − u²)/(2b), b = 0.7, curves moved back by 3, 5
   and 7 seconds of running; release: 3v + v²/1.4 within 50 m; with n colours the gap is the braking distance, one block of it over
   n − 1, and the train (2500 m, 400 m). Other brakings at the beacon (0.5, 0.8, 1 m/s each second) are made-up cases. Other lengths, speeds and weights are made-up cases.
   No link: let-out (the handle's four places and what the pipe does are a reading, with no amount to work). */
//@nl
const W_r14rail=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* brake-percentage: the braking a train counts on goes in proportion to its brake percentage */
nl('14·rail.pct',{cite:'the brake-percentage technique',mk:()=>pick([{a:120,b:105},{a:100,b:80},{a:150,b:120},{a:120,b:90},{a:80,b:100}]),
  say:(p,x,nm)=>'a train with a brake percentage of '+p.a+' counts on slowing by '+nm+' m/s each second; a change in its make-up moves its brake percentage to '+p.b+', and the braking goes in proportion: give the new braking in m/s each second',
  f:(x,p)=>qpos(x)&&qlt(x,Q(20))?qm(x,Q(p.b,p.a)):null,
  w:(x,p)=>W_r14rail(qm(x,Q(p.b,p.a)),[['the percentages are put the wrong way up',qm(x,Q(p.a,p.b))],['the change in percentage is taken off the braking itself',qa(x,Q(p.b-p.a,100))],['the braking is taken not to change',x],['the braking is taken to go as the square root, as the speed does',null]]),
  ln:(x,p,r)=>qs(x)+' × '+p.b+' ÷ '+p.a+' = '+r});
sd('14·rail.brakes','14·rail','braking in m/s each second',()=>pick([Q(4,5),Q(7,10),Q(1),Q(1,2),Q(6,5),Q(3,5)]));
//@st
const F_r14rail=a=>a.p/a.q;
const SI_r14rail=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r14rail=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!SI_r14rail(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r14rail=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* delay: metres of train to the seconds a brake drop takes to reach the rear, at 250 m/s */
T('14·rail.delay','14·rail','metres','seconds','the delay technique',
  q=>F_r14rail(q.v)>=50&&F_r14rail(q.v)<=3000&&SI_r14rail(qd(q.v,Q(250)))?{}:null,
  ()=>'that is the length of a train braked by letting air out of one pipe, and the fall in pressure runs back along the pipe at about 250 metres a second: find how long the drop takes to reach the rear, in seconds',
  (p,x)=>qd(x,Q(250)),
  (p,x)=>V_r14rail(qd(x,Q(250)),[[qd(x,Q(340)),'the speed of sound in open air is used'],[qd(x,Q(500)),'the average delay, half the full one, is given'],[qd(Q(250),x),'the wave speed is divided by the length']]));
/* delay: metres a second to the extra stopping distance, speed × half the delay to the rear */
T('14·rail.late','14·rail','metres a second','metres','the delay technique',
  q=>{ if(F_r14rail(q.v)>60) return null; const L=pk([500,750,1000,1500].filter(L=>SI_r14rail(qm(q.v,Q(L,500))))); return L?{L}:null; },
  p=>'that is the speed of a train '+p.L+' metres long whose brake drop runs back along its pipe at 250 metres a second, so its braking grows evenly from front to back: find how much farther it runs than its brakes alone allow, in metres',
  (p,x)=>qm(x,Q(p.L,500)),
  (p,x)=>V_r14rail(qm(x,Q(p.L,500)),[[qm(x,Q(p.L,250)),'the full delay is used, not half of it'],[Q(p.L,500),'the half delay in seconds is given as the distance'],[qm(x,Q(p.L,1000)),'the delay is halved twice']]));
/* delay: metres a second of closing speed to the mean push through a coupler, mass × half the closing speed ÷ time */
T('14·rail.push','14·rail','metres a second','kilonewtons','the delay technique',
  (q,c)=>{ if(F_r14rail(q.v)>3) return null; const m=pk([[1200,Q(3,5),'0.6'],[600,Q(1,2),'0.5'],[900,Q(3,5),'0.6'],[1000,Q(4,5),'0.8']].filter(m=>SI_r14rail(qd(qm(q.v,Q(m[0],2)),m[1])))); return m?{M:m[0],t:m[1],d:m[2]}:null; },
  p=>'that is the speed at which the rear half of a braking train closes on its front half, the rear half being '+p.M.toLocaleString('en-US')+' tonnes; the halves then move together, so the rear half loses half the closing speed, and the coupler springs spread it over '+p.d+' seconds: find the mean push through the coupler, in kilonewtons',
  (p,x)=>qd(qm(x,Q(p.M,2)),p.t),
  (p,x)=>V_r14rail(qd(qm(x,Q(p.M,2)),p.t),[[qd(qm(x,Q(p.M)),p.t),'the rear half is taken to lose the whole closing speed'],[qm(x,Q(p.M,2)),'the momentum lost is given, not spread over the time'],[qm(qm(x,Q(p.M,2)),p.t),'the time multiplies instead of divides']]));
/* brake-percentage: tonnes of braked weight to the brake percentage, over the train's weight */
T('14·rail.pctst','14·rail','tonnes','percent','the brake-percentage technique',
  q=>{ if(F_r14rail(q.v)>3000) return null; const W=pk([400,500,600,800,1000,1200].filter(W=>SI_r14rail(qd(qm(q.v,Q(100)),Q(W)))&&F_r14rail(q.v)*100/W<=100&&F_r14rail(q.v)*100/W>=40)); return W?{W}:null; },
  p=>'that is the sum of the braked weights painted on the vehicles of a train of '+p.W+' tonnes in all: find its brake percentage, its braked weight over its weight as a percentage',
  (p,x)=>qd(qm(x,Q(100)),Q(p.W)),
  (p,x)=>V_r14rail(qd(qm(x,Q(100)),Q(p.W)),[[qd(Q(100*p.W),x),'the weight is put over the braked weight'],[qd(x,Q(p.W)),'the share is not made a percentage'],[qm(qd(x,Q(p.W)),Q(10)),'the share is multiplied by 10, not 100']]));
/* curve: metres a second to the distance from full speed v down to u, (v² − u²)/(2b) */
T('14·rail.stop','14·rail','metres a second','metres','the curve technique',
  (q,c)=>{ if(F_r14rail(q.v)>100) return null; const k=pk([[Q(7,10),0],[Q(1,2),0],[Q(4,5),0],[Q(1),0],[Q(7,10),10],[Q(1,2),20],[Q(4,5),10]].filter(([b,u])=>F_r14rail(q.v)>u+1&&SI_r14rail(qd(qa(qm(q.v,q.v),Q(-u*u)),qm(Q(2),b))))); return k?{b:k[0],u:k[1]}:null; },
  p=>'that is the speed of a train whose computer counts on braking at '+D_r14rail(p.b)+' metre'+(qe(p.b,Q(1))?'':'s')+' a second each second, and it must '+(p.u?'be down to '+p.u+' metres a second':'stop')+' at a point ahead; the stopping curve allows v² = u² + 2bd: find how far before that point full braking must already be working, in metres',
  (p,x)=>qd(qa(qm(x,x),Q(-p.u*p.u)),qm(Q(2),p.b)),
  (p,x)=>V_r14rail(qd(qa(qm(x,x),Q(-p.u*p.u)),qm(Q(2),p.b)),[[qd(qa(qm(x,x),Q(-p.u*p.u)),p.b),'the 2 is left out'],[p.u?qd(qm(x,x),qm(Q(2),p.b)):qd(x,qm(Q(2),p.b)),p.u?'the lower speed is left out':'the speed is not squared'],[p.u?qd(qm(qa(x,Q(-p.u)),qa(x,Q(-p.u))),qm(Q(2),p.b)):qm(qm(x,x),qd(p.b,Q(2))),p.u?'the drop in speed is squared, not the difference of squares':'the braking is put on top']]));
/* curve: metres a second to how far a curve is moved back, the speed times the build-up, warning and driver times */
T('14·rail.back','14·rail','metres a second','metres','the curve technique',
  q=>{ if(F_r14rail(q.v)>100) return null; const k=pk([[3,'the computer’s braking curve: the brakes take 3 seconds to build up'],[5,'the warning curve: 3 seconds of build-up and 2 for a warning to be heeded'],[7,'the permitted curve: 3 seconds of build-up and 4 for a driver to act']].filter(k=>SI_r14rail(qm(q.v,Q(k[0]))))); return k?{t:k[0],s:k[1]}:null; },
  p=>'that is a train’s speed, and its computer draws '+p.s+'; each such curve is the stopping curve moved back by the distance run in its time: find how far it is moved back, in metres',
  (p,x)=>qm(x,Q(p.t)),
  (p,x)=>V_r14rail(qm(x,Q(p.t)),[[qm(x,Q(p.t,2)),'the train is taken to slow during that time, averaging half its speed'],[qm(x,Q(3)),'only the brakes’ build-up is counted'],[qm(x,Q(p.t+3)),'the build-up is counted twice'],[qd(x,Q(p.t)),'the speed is divided by the time']]));
/* release-speed: metres a second at the last beacon to the clear stretch needed, build-up run plus braking distance */
T('14·rail.release','14·rail','metres a second','metres','the release-speed technique',
  (q,c)=>{ if(F_r14rail(q.v)<1||F_r14rail(q.v)>15) return null; const b=pk([[Q(7,10),'0.7'],[Q(1,2),'0.5'],[Q(1),'1'],[Q(4,5),'0.8']].filter(b=>SI_r14rail(qa(qm(q.v,Q(3)),qd(qm(q.v,q.v),qm(Q(2),b[0])))))); return b?{b:b[0],d:b[1]}:null; },
  p=>'that is the speed a train may still have as it passes the last beacon before a red signal; its brakes take 3 seconds to build up and it then slows at '+p.d+' metre'+(p.d==='1'?'':'s')+' a second each second: find the clear stretch it needs beyond the signal, its build-up run plus its braking distance, in metres',
  (p,x)=>qa(qm(x,Q(3)),qd(qm(x,x),qm(Q(2),p.b))),
  (p,x)=>V_r14rail(qa(qm(x,Q(3)),qd(qm(x,x),qm(Q(2),p.b))),[[qd(qm(x,x),qm(Q(2),p.b)),'the build-up run is left out'],[qa(qm(x,Q(3)),qd(qm(x,x),p.b)),'the 2 in twice the braking is left out'],[qm(x,Q(3)),'only the build-up run is counted']]));
/* brake-percentage: percent to the braking a train can count on, in proportion, 0.8 m/s each second at 120 percent */
T('14·rail.braking','14·rail','percent','metres a second each second','the brake-percentage technique',
  q=>F_r14rail(q.v)>=30&&F_r14rail(q.v)<=100&&SI_r14rail(qd(q.v,Q(150)))?{}:null,
  ()=>'that is a train’s brake percentage, and in a rough first model the braking it can count on goes in proportion to it, a train of 120 percent counting on 0.8 metres a second each second: find the braking this one counts on, in metres a second each second',
  (p,x)=>qd(x,Q(150)),
  (p,x)=>V_r14rail(qd(x,Q(150)),[[qd(Q(96),x),'the proportion is turned over'],[qd(x,Q(100)),'the percentage is taken as the braking itself'],[qd(qm(x,Q(4)),Q(500)),'the percentage is read as a share of 0.8']]));
/* curve: metres a second each second of braking to the stopping distance from a set speed, v²/(2b) */
T('14·rail.reach','14·rail','metres a second each second','metres','the curve technique',
  (q,c)=>{ if(F_r14rail(q.v)<1/10||F_r14rail(q.v)>3) return null; const v=pk([20,30,40,50].filter(v=>SI_r14rail(qd(Q(v*v),qm(Q(2),q.v))))); return v?{v}:null; },
  p=>'that is the braking a train counts on, and it runs at '+p.v+' metres a second toward a point where it must stop; its stopping curve is the speed squared over twice the braking: find how far before the point full braking must be working, in metres',
  (p,x)=>qd(Q(p.v*p.v),qm(Q(2),x)),
  (p,x)=>V_r14rail(qd(Q(p.v*p.v),qm(Q(2),x)),[[qd(Q(p.v*p.v),x),'the 2 is left out'],[qd(Q(p.v),qm(Q(2),x)),'the speed is not squared'],[qm(Q(p.v*p.v),qd(x,Q(2))),'the braking is put on top']]));
/* colour-count: metres of braking distance to the gap behind a train, braking distance + one block of it over n − 1 + the train */
T('14·rail.gap','14·rail','metres','metres','the colour-count technique',
  (q,c)=>{ if(F_r14rail(q.v)<200||F_r14rail(q.v)>9000) return null; const k=pk([[2,'two'],[3,'three'],[4,'four']].map(n=>[n,pk([200,300,400])]).filter(([n,L])=>SI_r14rail(qa(qa(q.v,qd(q.v,Q(n[0]-1))),Q(L))))); return k?{n:k[0][0],w:k[0][1],L:k[1]}:null; },
  p=>'that is a train’s braking distance on a line whose signals show '+p.w+' colours, so the braking distance is shared among '+(p.n-1)+' block'+(p.n===2?'':'s')+'; the train is '+p.L+' metres long: find how far behind it a following train must be, the braking distance plus one block plus the train, in metres',
  (p,x)=>qa(qa(x,qd(x,Q(p.n-1))),Q(p.L)),
  (p,x)=>V_r14rail(qa(qa(x,qd(x,Q(p.n-1))),Q(p.L)),[[qa(qa(x,qd(x,Q(p.n))),Q(p.L)),'the braking distance is shared among as many blocks as colours'],[qa(qd(x,Q(p.n-1)),Q(p.L)),'the braking distance itself is left out'],[qa(x,Q(p.L)),'the block is left out, as on a moving block'],[qa(x,qd(x,Q(p.n-1))),'the train’s own length is left out']]));
//@src
S('14·rail.s_len','14·rail','metres','a train’s length',()=>{ const n=pk([400,500,750,1000,1500]), w=pk(WHO); return {v:Q(n),story:w+' paces out a freight train waiting at '+AT()+': '+n.toLocaleString('en-US')+' metres long.'}; });
S('14·rail.s_bw','14·rail','tonnes','braked weights added up',()=>{ const n=pk([320,400,450,480,600]), w=pk(WHO); return {v:Q(n),story:w+' adds up the braked weights painted on a freight train’s vehicles at '+AT()+': '+n+' tonnes.'}; });
S('14·rail.s_speed','14·rail','metres a second','a train’s speed',()=>{ const n=pk([7,14,10,20,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' reads a train’s speed off its screen near '+AT()+': '+n+' metres a second.'}; });
