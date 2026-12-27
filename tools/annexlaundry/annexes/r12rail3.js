/* 12·rail3 How Do Trains Climb Mountains? (trains). Techniques: toothed-rail, toothed-entry, rope-drive, moving-rope, rating-hill, helper.
   Numbers only from the page: rise 0.20 a metre, rolling drag 0.01 of the weight on a mountain line and 0.002 on freight wagons;
   two climbing cogs of radius 0.35 m; a most ratio of about 2 for each half turn of rope; rope at 6 m/s, cabins of 8, 12 s apart;
   hills of 1 in 100 and 1 in 200; g = 9.8. Other rises, radii, rope speeds and seats are teaching cases.
   Toothed-entry (wheels wear, teeth do not: a share shorter each turn) is left without a link: its only amount, (0.43 − 0.41) ÷ 0.43,
   gives shares the number links cannot keep small, and the rest of it is judgement. The helper technique's coupling forces need a
   whole train laid out wagon by wagon; it gets one par station (the worst coupling with a pusher behind). */
//@nl
/* rope-drive: each half turn of rope round a lined wheel multiplies the most ratio by about 2 */
nl('12·rail3.wrap',{cite:'the rope-drive technique',mk:()=>({}),
  say:(p,x,nm)=>'a rope lies '+nm+' half turns round lined wheels, and each half turn holds a tight side about twice the slack side; give the most ratio, tight over slack, the grooves hold',
  f:x=>x.q===1&&x.p>=1&&x.p<=6?qpow(Q(2),x.p):null,
  w:x=>[['the half turns are multiplied by 2, not 2 multiplied by itself',Q(2*x.p)],['the ratios are added',Q(2+x.p)],['one half turn too few is counted',qpow(Q(2),x.p-1)]],
  ln:(x,p,r)=>'most ratio = 2 to the power of the half turns = 2^'+qs(x)+' = '+r});
sd('12·rail3.turns','12·rail3','half turns of rope',()=>pick([2,3,4,5]));
//@st
const r3dec=v=>{ for(const d of [1,10,100,1000]) if((v.p*d)%v.q===0) return String(v.p*d/v.q/d); return qs(v); };
/* toothed-rail: the train's weight to the pull its cogs must carry, weight × (rise + 0.01) (same unit: a change) */
T('12·rail3.pull','12·rail3','kilonewtons','kilonewtons','the toothed-rail technique',
  q=>{ const r=pk([Q(1,5),Q(1,10),Q(1,4),Q(3,20)].filter(r=>qf(q.v)<=2000&&nice(qm(q.v,qa(r,Q(1,100)))))); return r?{r}:null; },
  p=>'that is the weight of a train on a mountain line whose track rises '+r3dec(p.r)+' m for each metre along it, and rolling drag is 0.01 of the weight: find the pull its cogs must carry up the track, in kilonewtons',
  (p,x)=>qm(x,qa(p.r,Q(1,100))),
  (p,x)=>[[qm(x,p.r),'the rolling drag is left out'],[qm(x,qa(p.r,Q(-1,100))),'the drag is taken off, as if it helped'],[qm(x,qa(p.r,Q(1,10))),'the drag is read as a tenth of the weight']]);
/* toothed-rail: the pull to the turning effect on each cog, its share times its radius */
T('12·rail3.cog','12·rail3','kilonewtons','kilonewton metres of turning','the toothed-rail technique',
  q=>{ const c=pk([[2,Q(7,20)],[2,Q(3,10)],[2,Q(2,5)],[3,Q(7,20)],[2,Q(1,2)]].filter(([n,r])=>qf(q.v)<=1000&&nice(qm(q.v,qd(r,Q(n)))))); return c?{n:c[0],r:c[1]}:null; },
  p=>'a pull of that size is carried up a toothed rail by '+p.n+' climbing cogs, sharing it, each with its teeth on a circle of radius '+r3dec(p.r)+' m: find the turning effect on each cog in kilonewton metres',
  (p,x)=>qm(x,qd(p.r,Q(p.n))),
  (p,x)=>[[qm(x,p.r),'the pull is not shared among the cogs'],[qd(x,qm(Q(p.n),p.r)),'the share is divided by the radius'],[qm(x,qd(qm(p.r,Q(2)),Q(p.n))),'the diameter is used for the radius']]);
/* rating-hill: the train's mass to the pull needed to start it on the hill, mass × 9.8 × (rise + 0.002) */
T('12·rail3.hill','12·rail3','tonnes','kilonewtons','the rating-hill technique',
  q=>{ const r=pk([[Q(1,100),'1 in 100'],[Q(1,200),'1 in 200'],[Q(1,50),'1 in 50']].filter(([r])=>qf(q.v)<=8000&&nice(qm(q.v,qm(Q(49,5),qa(r,Q(1,500))))))); return r?{r:r[0],w:r[1]}:null; },
  p=>'that is the mass of a freight train, engines and all, that may have to start on a hill climbing '+p.w+', curves counted in; rolling drag on its wagons is 0.002 of their weight and g is 9.8: find the pull needed to start it there, in kilonewtons',
  (p,x)=>qm(x,qm(Q(49,5),qa(p.r,Q(1,500)))),
  (p,x)=>[[qm(x,qm(Q(49,5),p.r)),'the rolling drag is left out'],[qm(x,qa(p.r,Q(1,500))),'the tonnes are taken as kilonewtons, g left out'],[qm(x,qm(Q(49,5),qa(p.r,Q(1,50)))),'the drag share is read as 0.02']]);
/* helper: with a second engine pushing at the back, the worst coupling carries the pull needed less that push (an addition: no walk back) */
T('12·rail3.helper','12·rail3','kilonewtons','kilonewtons','the helper technique',
  q=>{ const b=pk([100,150,200,250].filter(b=>isInt(q.v)&&q.v.p>=2*b&&q.v.p<=2000)); return b?{b}:null; },
  p=>'that is the pull a train’s wagons need to climb a hill; a second engine at the back pushes them with '+p.b+' kilonewtons beyond its own climb, and a coupling carries the pull needed behind it less what the engines behind give: find the pull on the front coupling in kilonewtons',
  (p,x)=>qa(x,Q(-p.b)),
  (p,x)=>[[x,'the pushing engine is left out'],[qa(x,Q(p.b)),'the push is added to the pull'],[qa(x,Q(-2*p.b)),'the push is counted twice, once for each end']],{par:1});
/* moving-rope: the time between cabins to their spacing along the rope, rope speed × time */
T('12·rail3.space','12·rail3','seconds','metres','the moving-rope technique',
  q=>{ const v=pk([6,5,4].filter(v=>qf(q.v)>=4&&qf(q.v)<=120&&nice(qm(q.v,Q(v))))); return v?{v}:null; },
  p=>'that is the time between cabins clamping onto a rope that never stops, running at '+p.v+' m/s (in the stations they let go and slow to 0.3 m/s): find how far apart the cabins hang on the rope, in metres',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>[[qd(x,Q(p.v)),'the time is divided by the rope speed'],[qm(x,Q(3,10)),'the 0.3 m/s station speed is used'],[qd(Q(p.v),x),'the speed is divided by the time']]);
/* moving-rope: the time between cabins to the people carried in an hour, 3600 ÷ time × seats (not walked back: a division by the amount) */
T('12·rail3.carry','12·rail3','seconds','people','the moving-rope technique',
  (q,c)=>{ const s=pk([4,6,8].filter(s=>isInt(q.v)&&q.v.p>=4&&q.v.p<=120&&3600%q.v.p===0)); return s?{s}:null; },
  p=>'that is the time between cabins of '+p.s+' seats leaving a station on a rope that never stops, each full: find the people the lift carries in an hour',
  (p,x)=>qm(qd(Q(3600),x),Q(p.s)),
  (p,x)=>[[qd(Q(3600),x),'the seats are left out: cabins, not people'],[qm(qd(Q(60),x),Q(p.s)),'60 seconds are taken for the hour'],[qd(qd(Q(3600),x),Q(p.s)),'the cabins are divided by the seats']]);
//@src
S('12·rail3.s_gap','12·rail3','seconds','time between cabins',()=>{ const n=pk([10,12,15,18,20,24,30]), w=pk(WHO); return {v:Q(n),story:w+' times the cabins leaving a mountain lift station at '+AT()+': one every '+n+' seconds.'}; });
S('12·rail3.s_train','12·rail3','tonnes','a freight train’s mass',()=>{ const n=pk([1250,2500,3750,5000,6250]), w=pk(WHO); return {v:Q(n),story:w+' adds up a freight train at '+AT()+', engines and wagons together: '+n.toLocaleString('en-US')+' tonnes.'}; });
