/* 7·auto3 How Many Riders Can a Bus Carry, and How Fast Do They Board? (road vehicles). Techniques: standing-floor, weight,
   axle-share, stop-time, stop-limit. Numbers only from the page: 30 seats (22 with 8 taken out), 9 or 13 square metres of standing
   floor, 4 riders a square metre planned and 8 packed; rated 18 000 kg full, 11 000 kg empty, 70 kg a rider; axles 6 m apart, the
   riders' balance point 3 m or 4.5 m behind the front axle, a back seat 1.5 m behind the back axle (7.5 m behind the front); on 3 s,
   off 2 s, doors 4 s; 20 s to pull in and out; 3600 s an hour; planned loads 66 and 74. Other counts are made-up cases.
   New unit: buses an hour (no live unit counts vehicles through a place in an hour), led out to people by the planned load.
   All techniques linked. */
//@st
const V3_r07auto3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>12||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['buses an hour']='bus an hour';
/* standing-floor: square metres of standing floor to riders, seats plus floor times density */
T('7·auto3.floor','7·auto3','square metres','people','the standing-floor technique',
  (q,c)=>{ if(qf(q.v)<2||qf(q.v)>30) return null; const o=[]; [30,22].forEach(s=>[[4,'planned for every day'],[8,'packed tight, the ceiling for short bursts']].forEach(([d,dw])=>{ const v=qm(q.v,Q(d)); if(v.q===1) o.push({s,d,dw}); })); return o.length?pk(o):null; },
  p=>'that is the standing floor of a city bus with '+p.s+' seats, and riders stand '+p.d+' to a square metre, '+p.dw+': find the riders the bus carries, in people',
  (p,x)=>qa(Q(p.s),qm(x,Q(p.d))),
  (p,x)=>V3_r07auto3(qa(Q(p.s),qm(x,Q(p.d))),[[qm(x,Q(p.d)),'the seats are left out'],[qa(Q(p.s),x),'each square metre is taken to hold one rider'],[qm(qa(Q(p.s),x),Q(p.d)),'the seats are multiplied by the density too'],[qa(Q(p.s),qm(x,Q(12-p.d))),'the other density is used']]),{par:1});
/* weight: the empty weight to the weight left for riders under the 18 000 kg limit */
T('7·auto3.room','7·auto3','kilograms','kilograms','the weight technique',
  (q,c)=>q.v.q===1&&q.v.p>=6000&&q.v.p<=16000?{}:null,
  ()=>'that is the empty weight of a two-axle city bus, with fuel and driver, and the bus is rated at 18,000 kg when full: find the weight left for riders, in kilograms',
  (p,x)=>Q(18000-x.p),
  (p,x)=>V3_r07auto3(Q(18000-x.p),[[x,'the empty weight is taken as the room for riders'],[Q(18000),'the full limit is taken as the room for riders'],[Q(18000+x.p),'the empty weight is added to the limit']]),{par:1});
/* weight: weight for riders to the riders it allows, 70 kg each */
T('7·auto3.riders','7·auto3','kilograms','people','the weight technique',
  (q,c)=>qf(q.v)>=140&&qf(q.v)<=60000?{}:null,
  ()=>'that is the weight a bus may carry as riders, each rider counted at 70 kg for planning and only whole riders counted: find the riders it allows, in people',
  (p,x)=>Q(Math.floor(qf(x)/70)),
  (p,x)=>V3_r07auto3(Q(Math.floor(qf(x)/70)),[[Q(Math.ceil(qf(x)/70)),'the share of a rider left over is counted as one more'],[Q(Math.floor(qf(x)/7)),'each rider is counted at 7 kg, a slip of ten'],[Q(Math.floor(qf(x)/35)),'two riders are counted to every 70 kg'],[Q(Math.floor(qf(x)/700)),'each rider is counted at 700 kg, a slip of ten']]));
/* axle-share: riders' weight to the back axle's share, their distance behind the front axle over the 6 m wheelbase */
T('7·auto3.axle','7·auto3','kilograms','kilograms','the axle-share technique',
  (q,c)=>{ if(qf(q.v)>20000) return null; const d=pk([['3',Q(1,2),'spread along the floor'],['4.5',Q(3,4),'crowded towards the back door'],['7.5',Q(5,4),'on the back seat, 1.5 m behind the back axle']].filter(d=>nice(qm(q.v,d[1])))); return d?{d:d[0],k:d[1],w:d[2]}:null; },
  p=>'that is the weight of riders '+p.w+', their balance point '+p.d+' m behind the front axle of a bus whose axles are 6 m apart; take lever products about the front axle: find the riders’ weight on the back axle, in kilograms',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r07auto3(qm(x,p.k),[[qm(x,qa(Q(1),qm(p.k,Q(-1)))),'the front axle’s share is given'],[qd(x,Q(2)),'half the weight is put on each axle'],[qd(x,p.k),'the wheelbase is put over the distance'],[x,'the whole weight is put on the back axle']]));
/* stop-time: riders getting on to the stop time, one door with the times added or a door for each stream */
T('7·auto3.stop','7·auto3','people','seconds','the stop-time technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1||q.v.p>60) return null; return {k:pk([2,4,6,8]),two:pk([0,1])}; },
  p=>'that many riders get on a bus at a stop, each taking about 3 s, and '+p.k+' get off, each taking about 2 s, '+(p.two?'getting on at the front door and off at the back door, the two streams side by side':'all through one door, in turn')+'; opening and closing the doors takes 4 s: find the stop time, in seconds',
  (p,x)=>p.two?Q(4+Math.max(3*x.p,2*p.k)):Q(4+3*x.p+2*p.k),
  (p,x)=>V3_r07auto3(p.two?Q(4+Math.max(3*x.p,2*p.k)):Q(4+3*x.p+2*p.k),[[Q(4+3*x.p+2*p.k),'the two doors’ times are added, though they run at once'],[Q(4+Math.min(3*x.p,2*p.k)),'the quicker door is taken'],[Q(3*x.p+2*p.k),'the door’s opening and closing is left out, and every rider counted in turn'],[Q(4+3*x.p),'the riders getting off are left out'],[Q(4+2*x.p+2*p.k),'the riders getting on are counted at 2 s, as if their tickets were bought before']]),{par:1});
/* stop-limit: the stop time to the buses a stopping place can pass in an hour, with 20 s to pull in and out */
T('7·auto3.limit','7·auto3','seconds','buses an hour','the stop-limit technique',
  (q,c)=>q.v.q===1&&q.v.p>=4&&q.v.p<=340&&3600%(q.v.p+20)===0?{}:null,
  ()=>'that is the stop time of each bus at a stopping place that holds one bus at a time, and each bus also holds it about 20 s to pull in and out: find how many buses it can pass in an hour',
  (p,x)=>Q(3600/(x.p+20)),
  (p,x)=>V3_r07auto3(Q(3600/(x.p+20)),[[qd(Q(3600),x),'the time to pull in and out is left out'],[Q(3600/(x.p+40)),'pulling in and out is counted twice'],[Q(60/(x.p+20)),'an hour is taken as 60 s']]));
/* stop-limit: buses an hour to riders an hour, at the planned load */
T('7·auto3.load','7·auto3','buses an hour','people','the stop-limit technique',
  (q,c)=>{ if(qf(q.v)>500) return null; const L=pk([[66,30],[74,22]]); return nice(qm(q.v,Q(L[0])))?{L:L[0],s:L[1]}:null; },
  p=>'that many buses an hour pass the stopping place, each with '+p.s+' seats carrying '+p.L+' riders at the planned load: find the riders the street carries in an hour, in people',
  (p,x)=>qm(x,Q(p.L)),
  (p,x)=>V3_r07auto3(qm(x,Q(p.L)),[[qm(x,Q(p.s)),'only the seated riders are counted'],[qa(x,Q(p.L)),'the load is added, not multiplied'],[qd(Q(p.L),x),'the load is shared among the buses']]));
//@src
S('7·auto3.s_floor','7·auto3','square metres','a bus’s standing floor',()=>{ const n=pk([8,9,10,12,13]), w=pk(WHO); return {v:Q(n),story:w+' measures the standing floor of a city bus at '+AT()+': '+n+' square metres.'}; });
S('7·auto3.s_empty','7·auto3','kilograms','an empty bus on the scales',()=>{ const n=pk([10500,11000,11500,12000,13000]), w=pk(WHO); return {v:Q(n),story:w+' weighs an empty city bus, with fuel and driver, at '+AT()+': '+n.toLocaleString('en-US')+' kg.'}; });
S('7·auto3.s_board','7·auto3','people','riders at a stop',()=>{ const n=pk([6,8,10,12,15]), w=pk(WHO); return {v:Q(n),story:w+' counts the riders getting on a bus at a busy stop at '+AT()+': '+n+'.'}; });
S('7·auto3.s_buses','7·auto3','buses an hour','buses past a busy stop',()=>{ const n=pk([20,25,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' counts the buses through a busy stopping place at '+AT()+' in the rush: '+n+' buses an hour.'}; });
