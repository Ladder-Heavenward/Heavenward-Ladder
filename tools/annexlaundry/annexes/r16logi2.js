/* 16·logi2 How Long Does the Rush-Hour Queue Last? (logistics). Techniques: running-count, merge, leaving-time, town-leaving,
   rush-hour, queue-ending toll, bus-emptying. Numbers only from the page: a bridge of 4,000 cars an hour, arrivals falling to 3,000;
   the merge with room 4,000, main 3,600, ramp 1,200 or 1,800, shares 2/3 and 1/3; 60 s to notice, 120 s to decide; 1,500 cars an hour
   a lane, 30,000 cars, 2 or 4 lanes; the rush over 2,000 cars an hour, 3,000 travellers, early 5, late 20 dollars an hour (cost 6);
   the bus: 3 doors about 1.5 a second, 8 windows and hatches about 0.3 a second. Teaching cases, said as cases: other rates.
   No separate link for the queue-ending toll: its numbers are the rush-hour costs again (the toll at each moment is the queue's cost). */
//@nl
/* merge: the main road's queue growth, in hundreds of cars an hour, from the ramp's offer */
const qfLogi2=a=>a.p/a.q;
nl('16·logi2.merge',{cite:'the merge technique',mk:()=>({R:40,M:36}),
  say:(p,x,nm)=>'the road beyond a merge has room for '+p.R+' hundred cars an hour; the main road offers '+p.M+' hundred and has priority to 2/3 of the room, and the ramp offers '+nm+' hundred with priority to 1/3; give how many hundred cars an hour the main road’s queue grows by',
  f:(x,p)=>{ if(!qpos(x)||qfLogi2(x)>p.R||qfLogi2(x)+p.M<=p.R) return null; const md=(a,b,c)=>[a,b,c].sort((u,v)=>qfLogi2(u)-qfLogi2(v))[1]; const pass=md(Q(p.M),qsub(Q(p.R),x),Q(2*p.R,3)); return qsub(Q(p.M),pass); },
  w:(x,p)=>{ const md=(a,b,c)=>[a,b,c].sort((u,v)=>qfLogi2(u)-qfLogi2(v))[1], r=qsub(Q(p.M),md(Q(p.M),qsub(Q(p.R),x),Q(2*p.R,3))), out=[];
    [['all of the excess over the room is put on the main road',qsub(qa(Q(p.M),x),Q(p.R))],['each road is given just its priority share, though the ramp may need less',qsub(Q(p.M),Q(2*p.R,3))],['the ramp’s queue is given, not the main road’s',qsub(x,Q(p.R,3))],['the main road is taken to pass all it offers',Q(0)],['the ramp is taken to pass nothing',qsub(Q(p.M),Q(p.R))],['the excess over the room is split by priority, 2/3 of it on the main road',qm(qsub(qa(Q(p.M),x),Q(p.R)),Q(2,3))],['the excess over the room is split evenly between the roads',qd(qsub(qa(Q(p.M),x),Q(p.R)),Q(2))]]
      .forEach(([why,v])=>{ if(v&&qpos(v)&&!qe(v,r)&&!out.some(o=>qe(o[1],v))) out.push([why,v]); }); return out.slice(0,3); },
  ln:(x,p,r)=>'main passes the middle of '+p.M+', '+p.R+' − '+qs(x)+' and 2/3 · '+p.R+'; its queue grows by '+r});
sd('16·logi2.offers','16·logi2','a ramp’s offer, in hundreds of cars an hour',()=>pick([6,8,10,12,14,16,18,20,24]));
//@st
SING['cars']='car';
/* running-count: hours of arrivals above the bridge's rate to the queue */
T('16·logi2.grow','16·logi2','hours','cars','the running-count technique',
  q=>{ const c=pk([[5000,4000],[3600,2800],[3000,2000]].filter(([a,s])=>nice(qm(q.v,Q(a-s)))&&qf(q.v)<=12)); return c?{a:c[0],s:c[1]}:null; },
  p=>'that is how long cars arrive at '+p.a.toLocaleString('en-US')+' an hour at a bridge that carries '+p.s.toLocaleString('en-US')+' an hour, with no queue at the start; the queue is the gap upward between the arrival count and the departure count: find the queue at the end, in cars',
  (p,x)=>qm(x,Q(p.a-p.s)),
  (p,x)=>[[qm(x,Q(p.a)),'every car that arrives is counted as queueing'],[qm(x,Q(p.s)),'the cars that crossed are given'],[qd(Q(p.a-p.s),x),'the gap in the rates is divided by the hours']]);
/* running-count: the queue to the wait of the last car to join, the sideways gap */
T('16·logi2.wait','16·logi2','cars','minutes','the running-count technique',
  (q,c)=>{ const s=pk([2000,3000,4000].filter(s=>nice(qd(qm(q.v,Q(60)),Q(s))))); return s?{s}:null; },
  p=>'that is the queue at the foot of a bridge running flat out at '+p.s.toLocaleString('en-US')+' cars an hour; cars cross in the order they came, so the wait of the last to join is the sideways gap, the queue over the bridge’s rate: find that wait in minutes',
  (p,x)=>qd(qm(x,Q(60)),Q(p.s)),
  (p,x)=>[[qd(x,Q(p.s)),'the wait is left in hours'],[x,'the upward gap, the queue, is read as the wait'],[qm(qd(Q(p.s),x),Q(60)),'the bridge’s rate is divided by the queue']]);
/* town-leaving: cars over the outward lanes' flow */
T('16·logi2.town','16·logi2','cars','hours','the town-leaving technique',
  q=>{ const L=pk([2,4].filter(L=>nice(qd(q.v,Q(1500*L))))); return L?{L}:null; },
  p=>'that is the number of cars that must leave a town by one highway; a lane carries about 1,500 cars an hour, and '+(p.L===2?'its 2 outward lanes are used':'all 4 lanes are turned outward')+': find the hours on the road, not counting the time to warn and decide',
  (p,x)=>qd(x,Q(1500*p.L)),
  (p,x)=>[[qd(x,Q(1500)),'only one lane is counted'],[qd(x,Q(3000*p.L)),'each lane is counted twice, once for each way'],[qd(qm(x,Q(60)),Q(1500*p.L)),'the time is given in minutes']]);
/* leaving-time: people in a hall to the seconds it takes to clear */
T('16·logi2.hall','16·logi2','people','seconds','the leaving-time technique',
  (q,c)=>{ if(q.v.q!==1||qf(q.v)>3000) return null; const F=pk([2,3,4,5,6].filter(F=>nice(qd(q.v,Q(F))))); return F?{F,W:pk([20,30,40])}:null; },
  p=>'that is the number of people in a hall when an alarm sounds; it takes 60 s to notice and 120 s to decide and start, the first reaches the narrowest doors after '+p.W+' s, and those doors pass about '+p.F+' people a second: find the seconds to clear the hall',
  (p,x)=>qa(Q(180+p.W),qd(x,Q(p.F))),
  (p,x)=>[[qd(x,Q(p.F)),'the times to notice, decide and walk are left out'],[qa(Q(180),qd(x,Q(p.F))),'the walk to the doors is left out'],[qa(Q(180+p.W),qm(x,Q(p.F))),'the people are multiplied by the flow instead of divided']]);
/* bus-emptying: riders over the exits of the slower case, the bus on its side */
T('16·logi2.bus','16·logi2','people','seconds','the bus-emptying technique',
  (q,c)=>q.v.q===1&&qf(q.v)<=200?{}:null,
  ()=>'that is the number of riders on a bus; upright its 3 doors pass about 1.5 people a second each, and on its side its 8 windows and hatches pass about 0.3 a second each; the exits are sized for the slower case: find the seconds through the exits in that case',
  (p,x)=>qd(x,Q(12,5)),
  (p,x)=>[[qd(x,Q(9,2)),'the upright case, through the doors, is used'],[qd(x,Q(69,10)),'doors, windows and hatches are all counted at once'],[qd(x,Q(3,10)),'one hatch is counted, not eight']]);
/* rush-hour: commuters to the cost each pays when every leaving time costs the same */
T('16·logi2.rush','16·logi2','people','dollars','the rush-hour technique',
  (q,c)=>{ const k=pk([[5,20,2000],[5,20,1000],[4,12,1000]].filter(([b,g,s])=>nice(qm(qd(q.v,Q(s)),Q(b*g,b+g))))); return k&&q.v.q===1?{b:k[0],g:k[1],s:k[2]}:null; },
  p=>'that is the number of commuters who all wish to reach work at 9:00 over a bridge that carries '+p.s.toLocaleString('en-US')+' cars an hour, one each; each prices an hour early at '+p.b+' dollars and an hour late at '+p.g+', and in the settled rush the first car and the last meet no queue and pay the same: find each commuter’s cost in dollars',
  (p,x)=>qm(qd(x,Q(p.s)),Q(p.b*p.g,p.b+p.g)),
  (p,x)=>[[qm(qd(x,Q(p.s)),Q(p.b)),'the whole rush is taken as early'],[qm(qd(x,Q(p.s)),Q(p.b*p.b,p.b+p.g)),'the early and late shares of the rush are swapped'],[qm(qd(x,Q(p.s)),Q(p.g)),'the price of lateness is used for the whole rush']]);
//@src
S('16·logi2.s_town','16·logi2','cars','a town told to leave',()=>{ const n=pk([6000,9000,12000,18000,24000,30000]), w=pk(WHO); return {v:Q(n),story:w+' plans for '+AT()+', which may be told to leave ahead of a storm: about '+n.toLocaleString('en-US')+' cars must drive inland.'}; });
S('16·logi2.s_hall','16·logi2','people','a full hall',()=>{ const n=pk([120,240,360,480,600,720,900]), w=pk(WHO); return {v:Q(n),story:w+' runs a hall at '+AT()+' that holds '+n+' people on a full night.'}; });
//@rg
/* the two running counts at a bridge, read for the queue, its end and the longest wait */
K({id:'16·logi2.counts',step:'16·logi2',title:'the queue between two counts',make(){
  const A=t=>t<=1?4*t+3*t*t-2*t*t*t:5+3*(t-1), D=t=>t<=2?4*t:A(t);
  const fig=plot({x:[0,3],y:[0,10],sx:0.5,sy:2,xl:'hours after 7:00',yl:'cars so far, thousands',parts:[{t:'fn',f:A,from:0,to:3,n:120},{t:'fn',f:D,from:0,to:3,n:120},{t:'text',at:[1.1,6.2],s:'arrived'},{t:'text',at:[1.6,4.6],s:'crossed'}]},'the count of cars arrived and the count crossed, against time');
  const v=pk(['q','end','wait']), lead='A bridge carries 4,000 cars an hour. The upper curve counts the cars that have arrived since 7:00, the lower the cars that have crossed. ';
  if(v==='q'){ const right='1,000', o=four(right,['5,000','4,000','500']); if(!o) return null;
    return card(this,{ix:v,fig,ask:lead+'How many cars are queued at 8:00?',right,opts:o,why:'Running-count technique: the queue is the gap upward between the counts. At 8:00, 5,000 have arrived and 4,000 have crossed, so 1,000 are queued. 5,000 is the arrival count alone.'}); }
  if(v==='end'){ const right='9:00', o=four(right,['8:00','7:30','10:00']); if(!o) return null;
    return card(this,{ix:v,fig,ask:lead+'When does the queue end?',right,opts:o,why:'Running-count technique: the queue lasts until the two counts meet again, at 8,000 cars, two hours after 7:00. 8:00 is when arrivals fall back to the bridge’s rate, where the queue is longest, not where it ends.'}); }
  const right='15 minutes', o=four(right,['1 hour','20 minutes','2 hours']); if(!o) return null;
  return card(this,{ix:v,fig,ask:lead+'How long does the car that arrives at 8:00 wait?',right,opts:o,why:'Running-count technique: a car’s wait is the sideways gap. The 5,000th car arrives at 8:00 and the crossed count reaches 5,000 at 8:15, since the queue of 1,000 over 4,000 an hour is a quarter of an hour. 20 minutes divides by the arrival rate, not the bridge’s.'}); }});
