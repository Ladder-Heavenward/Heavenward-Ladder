/* 14·cvl How Many Cars Can a Road Carry? (civil engineering, rung 14). Techniques: capacity, grade, edge, three-counter, cycle, amber, ramp,
   ring, pull. Numbers only from the page: free speed 90 km/h, jam crowding 100 cars a km, top at a quarter of their product (2250);
   a truck counts as two cars, a tenth of trucks, two lanes; arriving at k, the back edge moves 0.9k km/h upstream; 1800 an hour on green,
   lost time 8 s, least-delay cycle (1.5 × 8 + 5)/(1 − Y), the other turn 450 an hour; reaction 1 s, braking 3 m/s²; two lanes of 2250;
   a ring of ten cells; zones drawing 600 at 2 km and 400 at 4 km. Other jam crowdings, lane counts and braking on a downhill are cases.
   New unit: cars an hour (a flow past a point; nothing in the web means it), left by the ramp and cycle links into seconds.
   No link: three-counter (the lesser of two running totals, read off a table, not a step on one amount). */
//@nl
const W_r14cvl=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!sm(q)||!(q.p>0)||q.q<1||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* edge: free speed 90, jam 100; arriving at crowding k against a standing queue, the back edge moves (0 − 90k(1 − k/100))/(100 − k) = −0.9k */
nl('14·cvl.edge',{cite:'the edge technique',mk:()=>({}),
  say:(p,x,nm)=>'on a lane whose speed falls in a line from 90 km/h when empty to nothing at 100 cars a km, cars arrive at a crowding of '+nm+' cars a km and meet a standing queue packed at 100; give how fast, in km/h, the queue’s back edge moves upstream',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=99?Q(9*n,10):null; },
  w:x=>{ const n=wh(x); return W_r14cvl(Q(9*n,10),[['the arriving cars’ speed is given',Q(90*(100-n),100)],['the arriving flow is divided by the jam crowding alone',Q(90*n*(100-n),10000)],['the front edge’s speed when the light turns green is given',45],['the arriving crowding is taken as the speed',n]]); },
  ln:(x,p,r)=>'(0 − 90 · '+qs(x)+' · (1 − '+qs(x)+'/100)) ÷ (100 − '+qs(x)+') = −0.9 · '+qs(x)+': '+r+' upstream'});
/* grade: a stream with a tenth of trucks, each counted as two cars, shared over two lanes */
nl('14·cvl.cars',{cite:'the grade technique',mk:()=>({L:pick([2,2,3])}),
  say:(p,x,nm)=>'a motorway with '+p.L+' lanes each way carries '+nm+' vehicles an hour one way, a tenth of them trucks, each truck counted as two cars; give the cars an hour per lane',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<100) return null; const r=Q(11*n,10*p.L); return r.q===1&&r.p<=999?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r14cvl(Q(11*n,10*p.L),[['each truck is counted as one vehicle',Q(n,p.L)],['the stream is not shared among the lanes',Q(11*n,10)],['every vehicle is counted as two cars',Q(2*n,p.L)],['the trucks are counted twice over, as three cars',Q(12*n,10*p.L)]]); },
  ln:(x,p,r)=>qs(x)+' · 9/10 + '+qs(x)+' · 1/10 · 2 = '+qs(Q(11*wh(x),10))+'; ÷ '+p.L+' = '+r});
/* ring: once settled, the moves a tick on a ring of ten cells are the lesser of the cars and the gaps */
nl('14·cvl.ring',{cite:'the ring technique',mk:()=>({}),
  say:(p,x,nm)=>'a ring of ten cells holds '+nm+' cars, and each tick every car whose next cell is empty moves into it; give how many cars move each tick once it has settled',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=9?Q(Math.min(n,10-n)):null; },
  w:x=>{ const n=wh(x); return W_r14cvl(Q(Math.min(n,10-n)),[['every car is taken to move',n],['the gaps are counted whatever the crowding',10-n],['half the cells are taken',5],['one car is taken to wait behind each car',Math.floor(n/2)]]); },
  ln:(x,p,r)=>'the lesser of '+qs(x)+' cars and '+(10-wh(x))+' gaps = '+r});
/* pull: A's trips shared by pull, draw over distance squared: B 600 at 2 km (150), C 400 at 4 km (25) */
nl('14·cvl.pull',{cite:'the pull technique',mk:()=>({}),
  say:(p,x,nm)=>'a zone sends out '+nm+' trips a morning to two zones, one drawing 600 trips 2 km away and one drawing 400 trips 4 km away, shared by draw over distance squared; give the trips to the nearer zone',
  f:x=>{ const n=wh(x); return n!==null&&n>=7&&n%7===0&&n<=1155?Q(6*n/7):null; },
  w:x=>{ const n=wh(x); return W_r14cvl(Q(6*n/7),[['the trips are shared by draw alone',n%5?null:3*n/5],['the distance is not squared',n%4?null:3*n/4],['the farther zone’s trips are given',n/7],['every trip goes to the nearer zone',n]]); },
  ln:(x,p,r)=>'600/2² = 150, 400/4² = 25: '+qs(x)+' · 150/175 = '+r});
sd('14·cvl.counts','14·cvl','crowdings, vehicles, cars on a ring and trips',()=>pick([pick([10,20,28,40,60,72]),pick([1000,1500,1800,2000,3000]),pick([2,3,4,6,7,8]),pick([700,1050,1400,350])]));
//@st
SING['cars an hour']='car an hour';
const SI_r14cvl=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<(lo==null?-9:lo)||E>(hi==null?9:hi)) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r14cvl=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r14cvl(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r14cvl=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14cvl(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r14cvl=(a,b)=>qa(a,qm(b,Q(-1))), QLT_r14cvl=(a,b)=>a.p*b.q<b.p*a.q;
/* capacity: a lane's free speed to the most it carries, free speed times jam crowding over four */
T('14·cvl.cap','14·cvl','kilometres an hour','cars an hour','the capacity technique',
  (q,c)=>{ if(qf(q.v)<20||qf(q.v)>150) return null; const j=pk([100,120,80,150].filter(j=>{ const r=qm(q.v,Q(j,4)); return OK_r14cvl(r)&&V_r14cvl(r,[[qm(q.v,Q(j)),''],[qm(q.v,Q(j,2)),''],[qm(q.v,Q(j,8)),'']]).length>=2; })); return j?{j}:null; },
  p=>'that is the free speed on an empty lane, and speed falls in a line to nothing at a jam crowding of '+p.j+' cars a km; flow is crowding times speed, greatest at half the jam crowding and half the free speed: find the most the lane carries, in cars an hour',
  (p,x)=>qm(x,Q(p.j,4)),
  (p,x)=>V_r14cvl(qm(x,Q(p.j,4)),[[qm(x,Q(p.j)),'the free speed is multiplied by the jam crowding, the two halves left out'],[qm(x,Q(p.j,2)),'only one of the two halves is taken'],[qm(x,Q(p.j,8)),'the product is halved three times'],[Q(p.j*p.j,4),'the jam crowding is squared in place of the speed']]));
/* ramp: the flow coming down a motorway to the gap between cars let on, 3600 s over the room left */
T('14·cvl.ramp','14·cvl','cars an hour','seconds','the ramp technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const cs=[[2,2250],[3,2250],[2,1800],[3,1800],[2,2000]].map(([n,m])=>({n,m})).filter(p=>{ const C=Q(p.n*p.m); if(!QLT_r14cvl(q.v,C)) return false; const r=qd(Q(3600),SUB_r14cvl(C,q.v)); return OK_r14cvl(r,[0,-9,0])&&V_r14cvl(r,[[qd(Q(3600),q.v),''],[qd(Q(3600),C),''],[qd(SUB_r14cvl(C,q.v),Q(60)),'']],[0,-9,0]).length>=2; }); return cs.length?pk(cs):null; },
  p=>'that is the flow coming down a motorway of '+p.n+' lanes, each carrying at most '+p.m.toLocaleString('en-US')+' cars an hour, towards a slip road whose light lets cars on one at a time, no more than the room left: find the seconds between cars let on',
  (p,x)=>qd(Q(3600),SUB_r14cvl(Q(p.n*p.m),x)),
  (p,x)=>V_r14cvl(qd(Q(3600),SUB_r14cvl(Q(p.n*p.m),x)),[[qd(Q(3600),x),'the flow coming down is taken as the room'],[qd(Q(3600),Q(p.n*p.m)),'the flow already on the road is left out'],[qd(Q(3600),SUB_r14cvl(Q(p.m),x)),'one lane’s capacity is used for the road'],[qd(SUB_r14cvl(Q(p.n*p.m),x),Q(60)),'the room is divided by the minutes in an hour, turned over']],[0,-9,0]));
/* cycle: the busiest north-south arrivals to the least-delay cycle, (1.5 × 8 + 5)/(1 − Y), 1800 an hour on green */
T('14·cvl.cycle','14·cvl','cars an hour','seconds','the cycle technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const e=pk([450,300,600,360].filter(e=>{ if(!QLT_r14cvl(qa(q.v,Q(e)),Q(1800))) return false; const r=qd(Q(17*1800),SUB_r14cvl(Q(1800-e),q.v)); return OK_r14cvl(r,[0,-9,0])&&qf(r)<=200&&V_r14cvl(r,[[qd(Q(8*1800),SUB_r14cvl(Q(1800-e),q.v)),''],[Q(17),''],[qd(Q(17*1800),SUB_r14cvl(Q(1800),q.v)),'']],[0,-9,0]).length>=2; })); return e?{e}:null; },
  p=>'that is the arrivals in the busiest north-south lane at a crossing with two turns; the busiest east-west lane brings '+p.e+' an hour, each lane pours out 1800 an hour on green, and 8 seconds a cycle are lost: find the least-delay cycle, one and a half times the lost time plus five seconds over one less the green shares, in seconds',
  (p,x)=>qd(Q(17*1800),SUB_r14cvl(Q(1800-p.e),x)),
  (p,x)=>V_r14cvl(qd(Q(17*1800),SUB_r14cvl(Q(1800-p.e),x)),[[qd(Q(8*1800),SUB_r14cvl(Q(1800-p.e),x)),'the shortest cycle that keeps up is given'],[Q(17),'the green shares are left out'],[qd(Q(17*1800),SUB_r14cvl(Q(1800),x)),'the east-west share is left out'],[qd(Q(17*1800),qa(Q(1800-p.e),x)),'the north-south share is added instead of taken away']],[0,-9,0]));
/* amber: an approach speed to the amber, reaction time plus the speed over twice the braking */
T('14·cvl.amber','14·cvl','metres a second','seconds','the amber technique',
  (q,c)=>{ if(qf(q.v)<5||qf(q.v)>40) return null; const b=pk([[Q(3),0],[Q(4),0],[Q(5,2),1],[Q(2),1]].filter(([b])=>{ const r=qa(Q(1),qd(q.v,qm(Q(2),b))); return OK_r14cvl(r,[0,-9,0])&&V_r14cvl(r,[[qd(q.v,qm(Q(2),b)),''],[qa(Q(1),qd(q.v,b)),''],[qa(Q(1),qd(qm(q.v,q.v),qm(Q(2),b))),'']],[0,-9,0]).length>=2; })); return b?{b:b[0],d:b[1]}:null; },
  p=>'that is a car’s speed towards a crossing'+(p.d?' on a downhill, where braking falls to '+qs(p.b)+' m/s²':', with braking of '+qs(p.b)+' m/s²')+', after a second to react; the amber that leaves no dilemma zone is the reaction time plus the speed over twice the braking: find it in seconds',
  (p,x)=>qa(Q(1),qd(x,qm(Q(2),p.b))),
  (p,x)=>V_r14cvl(qa(Q(1),qd(x,qm(Q(2),p.b))),[[qd(x,qm(Q(2),p.b)),'the reaction time is left out'],[qa(Q(1),qd(x,p.b)),'the 2 under the braking is left out'],[qa(Q(1),qd(qm(x,x),qm(Q(2),p.b))),'the speed is squared, as in the stopping distance'],[qa(Q(1),qd(x,qm(Q(2),Q(3)))),'the level road’s braking is used']],[0,-9,0]));
//@src
S('14·cvl.s_speed','14·cvl','kilometres an hour','a free speed',()=>{ const n=pk([60,80,90,100,120]), w=pk(WHO); return {v:Q(n),story:w+' times cars on an empty lane at '+AT()+': they run at '+n+' km an hour.'}; });
S('14·cvl.s_flow','14·cvl','cars an hour','a count from a bridge',()=>{ const n=pk([300,450,600,900,3000,3600,3900,4200]), w=pk(WHO); return {v:Q(n),story:w+' counts cars from a bridge at '+AT()+': '+n.toLocaleString('en-US')+' an hour.'}; });
S('14·cvl.s_approach','14·cvl','metres a second','a car nearing a crossing',()=>{ const n=pk([10,12,15,18,20]), w=pk(WHO); return {v:Q(n),story:w+' clocks a car nearing a crossing at '+AT()+': '+n+' metres a second.'}; });
