/* 30·logi3 How Many Seats, Lifts or Spaces Does a Crowd Need? (logistics, rung 30). Techniques: never-wait, equal-wait, lift, gap.
   Numbers from the page: 60 cars an hour staying 2 hours, a load of 120, spread 120 and width about 11; guests at 0.6 a minute, 15 and
   30 minute sittings, loads 9 and 18, 12 settings, ρ = 0.75 waits 3 × 15 = 45 minutes, 30 settings at ρ = 0.6; 12 floors, 10 people a
   car; 600 cars an hour, gaps of 6 s, follow-on 3 s.
   No link: the gap technique and the car park's 99% tail need e to a power and the bell's 2.33, which are not exact; the lift's highest
   floor and the five-minute share are decimals the page rounds; a door's 1.3 people a metre a second gives thirteenths. */
//@nl
const W_r30logi3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* lift: two passengers bound for N floors at random make N(1 − (1 − 1/N)²) = 2 − 1/N stops on average */
nl('30·logi3.stops',{cite:'the lift technique',mk:()=>({}),
  say:(p,x,nm)=>'a lift car leaves the lobby with 2 people, each bound for one of '+nm+' floors chosen at random and apart from the other; a floor gets a stop unless both skip it: give the average number of stops, N(1 − (1 − 1/N)²)',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=12?Q(2*n-1,n):null; },
  w:x=>{ const n=wh(x); return W_r30logi3(Q(2*n-1,n),[['two people are taken to make two stops, as if they never shared a floor',Q(2)],['the skip chance is used where the stop chance belongs',Q((n-1)*(n-1),n)],['one person’s chance of skipping a floor is given',Q(n-1,n)],['the two are taken to share one stop',Q(1)]]); },
  ln:(x,p,r)=>qs(x)+' × (1 − (1 − 1/'+qs(x)+')²) = '+r});
/* never-wait: the number present is a rare count whose spread is its average, the load; its width is the root */
nl('30·logi3.width',{cite:'the never-wait technique',mk:()=>({}),
  say:(p,x,nm)=>'cars come to a car park as a rare-arrival stream and nobody waits, with a load of '+nm+' cars, so the number present is a rare count whose spread is its average; give its width, the root of the spread',
  f:x=>{ const n=wh(x); if(n===null||n<4||n>999) return null; const s=Math.round(Math.sqrt(n)); return s*s===n?Q(s):null; },
  w:x=>{ const n=wh(x), s=Math.round(Math.sqrt(n)); return W_r30logi3(Q(s),[['the spread is halved, not rooted',Q(n,2)],['the spread is given as the width',Q(n)],['the width is doubled, for both sides of the bell',Q(2*s)]]); },
  ln:(x,p,r)=>'width = √'+qs(x)+' = '+r});
/* equal-wait: the place settings for a set busy-ness are the load over ρ */
nl('30·logi3.places',{cite:'the equal-wait technique',mk:()=>pick([{r:Q(3,4)},{r:Q(3,5)},{r:Q(1,2)},{r:Q(2,3)},{r:Q(4,5)}]),
  say:(p,x,nm)=>'a counter where '+nm+' place settings are busy on average, its load, is to run at a busy-ness of '+qs(p.r)+'; give the place settings it needs, the load over the busy-ness',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1) return null; const r=qd(x,p.r); return r.q===1&&r.p<=999?r:null; },
  w:(x,p)=>W_r30logi3(qd(x,p.r),[['the load is multiplied by the busy-ness',qm(x,p.r)],['the load is taken as the settings needed',x],['the load is divided by the idle share',qd(x,qa(Q(1),qn(p.r)))]]),
  ln:(x,p,r)=>'settings = '+qs(x)+' ÷ '+qs(p.r)+' = '+r});
sd('30·logi3.counts','30·logi3','floors, loads and settings busy',()=>pick([2,3,4,6,9,12,16,18,36,100,120,144,4,9,16,25,36,49,64,81,100,144]));
//@st
const OK_r30logi3=v=>{ if(!v||!(v.p>0)||!nice(v)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30logi3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30logi3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* never-wait: the load, arrivals a minute times the minutes each stays, is the number present on average */
T('30·logi3.load','30·logi3','people a minute','people','the never-wait technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=100)) return null; const t=pk([15,30,10,20,45,60].filter(t=>{ const v=qm(q.v,Q(t)); return OK_r30logi3(v)&&qf(v)>=1&&qf(v)<=5000; })); return t?{t}:null; },
  p=>'that is the rate at which guests come, one by one at random, to a counter where each sits about '+p.t+' minutes and, while there is room, nobody waits; the number present on average is the load, the rate times the time each stays: find it in people',
  (p,x)=>qm(x,Q(p.t)),
  (p,x)=>V_r30logi3(qm(x,Q(p.t)),[[qd(x,Q(p.t)),'the rate is divided by the stay'],[qd(qm(x,Q(p.t)),Q(60)),'the stay is turned into hours while the rate stays a minute'],[qm(x,Q(2*p.t)),'each guest is counted coming and going']]));
/* equal-wait: the wait before service at a place setting run as one window is ρ/(1 − ρ) times the time per visit */
T('30·logi3.wait','30·logi3','minutes','minutes','the equal-wait technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=600)) return null; const m=pk([[2,3],[3,4],[3,5],[4,5],[5,6]].filter(([a,b])=>OK_r30logi3(qm(q.v,Q(a,b-a))))); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is the time each guest takes at a place setting run as its own window, busy a share '+p.a+'/'+p.b+' of the time; the wait before service is ρ/(1 − ρ) times the time per visit: find that wait in minutes',
  (p,x)=>qm(x,Q(p.a,p.b-p.a)),
  (p,x)=>V_r30logi3(qm(x,Q(p.a,p.b-p.a)),[[qm(x,Q(p.a,p.b)),'the busy-ness is taken as the wait’s factor'],[qm(x,Q(p.b,p.b-p.a)),'the time in the system, 1/(μ − λ), is given, one service too many'],[qm(x,Q(p.b-p.a,p.a)),'ρ/(1 − ρ) is turned upside down']]));
//@src
S('30·logi3.s_guests','30·logi3','people a minute','guests coming to a counter',()=>{ const m=pk([[Q(3,5),'0.6'],[Q(1),'1'],[Q(2),'2'],[Q(1,2),'0.5']]), w=pk(WHO); return {v:m[0],story:w+' counts guests coming to a dessert counter at a banquet at '+AT()+': '+m[1]+' a minute, one by one at random.'}; });
