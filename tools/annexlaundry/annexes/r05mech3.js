/* 5·mech3 How Much Can a Farm Machine Cover and Pull? (mechanical engineering, rung 5: fractions shown as fractions).
   Techniques: coverage, loss, calibrating, spacing, pull, hitch, mixed-crop. Numbers only from the page: a hectare is 10,000 m²,
   so metres wide times km/h over ten gives hectares an hour; working share 0.8; a grain weighs 0.04 g; one drive-wheel turn is 2.5 m,
   a drill 3 m wide, 40 turns; 9 seeds in 10 come up; rows 0.75 m apart, 80,000 seeds a hectare; a kilogram presses with about 10 N;
   back wheels carry 70% of the weight; grip share 0.5 dry, 0.3 wet; a kN pulled a metre each second is a kW; balance point 0.75 m
   ahead of the back axle, axles 2.5 m apart, hitch 0.5 m; maize alone 10 t, beans alone 2 t a hectare. Other widths, fields, turns
   and heights are made-up cases said as cases. New units: hectares an hour (out by field, to hours), kilograms a hectare (out by sow,
   to kilograms). All techniques linked. */
//@nl
const W3_r05mech3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* loss: grains counted on a square metre behind the machine, less the count ahead, times a grain's weight, scaled to a hectare */
nl('5·mech3.loss',{cite:'the loss technique',mk:()=>({k:pick([5,10,15,20]),g:pick([Q(1,25),Q(1,20)])}),
  say:(p,x,nm)=>'a frame of one square metre dropped behind a combine holds '+nm+' grains on average, and dropped in the standing crop ahead of it '+p.k+'; a grain weighs '+qs(p.g)+' g and a hectare is 10,000 square metres: give the machine’s loss in kilograms a hectare',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=400?qm(Q(n-p.k),qm(p.g,Q(10))):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05mech3(qm(Q(n-p.k),qm(p.g,Q(10))),[['the count ahead of the machine is not taken away',qm(Q(n),qm(p.g,Q(10)))],['the grams on a square metre are given, not scaled up to a hectare',qm(Q(n-p.k),p.g)],['the count ahead is added instead of taken away',qm(Q(n+p.k),qm(p.g,Q(10)))]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.k+') × '+qs(p.g)+' g × 10,000 ÷ 1000 = '+r});
/* calibrating: seeds wanted on a square metre are the plants wanted over the share that come up */
nl('5·mech3.seeds',{cite:'the calibrating technique',mk:()=>({s:pick([Q(9,10),Q(4,5),Q(3,4),Q(2,3)])}),
  say:(p,x,nm)=>'a crop should stand at '+nm+' plants on each square metre, and '+qs(p.s)+' of the seeds sown come up: give the seeds to sow on each square metre',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=600?qd(x,p.s):null; },
  w:(x,p)=>W3_r05mech3(qd(x,p.s),[['every seed is taken to come up',x],['the plants are multiplied by the share instead of divided',qm(x,p.s)],['the share that fail is added on as a share of the plants',qm(x,qsub(Q(2),p.s))]]),
  ln:(x,p,r)=>'seeds = plants ÷ share up = '+qs(x)+' ÷ '+qs(p.s)+' = '+r});
/* mixed-crop: the land ratio, each crop's mixed yield over its yield alone, added */
nl('5·mech3.ratio',{cite:'the mixed-crop technique',mk:()=>pick([{a:10,b:Q(4,5),B:2},{a:10,b:Q(1),B:2},{a:8,b:Q(1),B:2},{a:6,b:Q(1,2),B:2},{a:12,b:Q(1),B:3},{a:4,b:Q(1,2),B:1}]),
  say:(p,x,nm)=>'grown alone, maize gives '+p.a+' tonnes a hectare and beans '+qs(Q(p.B))+' '+(p.B===1?'tonne':'tonnes')+'; a mixed hectare gives '+nm+' tonnes of maize and '+qs(p.b)+' '+(qe(p.b,Q(1))?'tonne':'tonnes')+' of beans: give the mix’s land ratio',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.a))?qa(qd(x,Q(p.a)),qd(p.b,Q(p.B))):null,
  w:(x,p)=>W3_r05mech3(qa(qd(x,Q(p.a)),qd(p.b,Q(p.B))),[['the tonnes of the two crops are added as if they were one thing, over the tonnes alone',qd(qa(x,p.b),Q(p.a+p.B))],['the beans are left out',qd(x,Q(p.a))],['both crops are measured against the maize alone',qd(qa(x,p.b),Q(p.a))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.a+' + '+qs(p.b)+' ÷ '+p.B+' = '+r});
sd('5·mech3.counts','5·mech3','grain counts, plants wanted and tonnes',()=>pick([pick([40,45,50,55,60,30]),pick([180,240,270,300]),pick([4,5,6,8,9])]));
//@st
const V3_r05mech3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['hectares an hour']='hectare an hour'; SING['kilograms a hectare']='kilogram a hectare';
/* coverage: kilometres an hour to hectares an hour at full width, never stopping: metres wide times km/h over ten */
T('5·mech3.cover','5·mech3','kilometres an hour','hectares an hour','the coverage technique',
  q=>{ if(qf(q.v)>40) return null; const w=pk([2,3,4,5,6,9,12].filter(w=>nice(qm(q.v,Q(w,10))))); return w?{w}:null; },
  p=>'that is the speed of a machine that cuts a strip '+p.w+' m wide; a hectare is 10,000 square metres: find the hectares it would cover in an hour if it never stopped',
  (p,x)=>qm(x,Q(p.w,10)),
  (p,x)=>V3_r05mech3(qm(x,Q(p.w,10)),[[qm(x,Q(p.w)),'the ten is left out: metres times kilometres an hour are taken as hectares'],[qm(x,Q(p.w,10000)),'the kilometres are not turned into metres before dividing by 10,000'],[qm(x,Q(10*p.w)),'a hectare is taken as 100 square metres']]));
/* coverage: hectares an hour at full width to the hours a field takes, with the working share */
T('5·mech3.field','5·mech3','hectares an hour','hours','the coverage technique',
  (q,c)=>{ const o=[]; [6,8,10,12,16,20,24,30,36,40].forEach(A=>[Q(4,5),Q(3,4),Q(9,10),Q(2,3)].forEach(s=>{ const v=qd(Q(A),qm(q.v,s)); if(nice(v)&&qf(v)<=200&&qf(v)>=1/2) o.push({A,s}); })); return o.length?pk(o):null; },
  p=>'that is what a machine covers in an hour at full width, never stopping; it spends '+qs(p.s)+' of its time in the field cutting at full width, the rest turning and clearing: find the hours it needs for a field of '+p.A+' hectares',
  (p,x)=>qd(Q(p.A),qm(x,p.s)),
  (p,x)=>V3_r05mech3(qd(Q(p.A),qm(x,p.s)),[[qd(Q(p.A),x),'the working share is left out, as if it never turned at the ends'],[qd(qm(Q(p.A),p.s),x),'the field is multiplied by the share instead of the rate'],[qm(Q(p.A),qm(x,p.s)),'the field is multiplied by the hectares an hour'],[qm(Q(p.A),x),'the field is multiplied by the hectares an hour, the share left out'],[qd(qm(x,p.s),Q(p.A)),'the hours are turned upside down']]));
/* calibrating: kilograms of seed caught while the wheel is turned to kilograms a hectare */
T('5·mech3.drill','5·mech3','kilograms','kilograms a hectare','the calibrating technique',
  (q,c)=>{ if(qf(q.v)>50) return null; const o=[[40,Q(5,2),3],[40,Q(5,2),4],[20,Q(5,2),4],[25,Q(2),4],[50,Q(2),4],[50,Q(2),5],[40,Q(5,2),5]].filter(([t,cc,w])=>{ const v=qm(q.v,qd(Q(10000),qm(qm(Q(t),cc),Q(w)))); return nice(v)&&qf(v)<=1000; }); const k=pk(o); return k?{t:k[0],c:k[1],w:k[2]}:null; },
  p=>'that is the seed that falls from a drill '+p.w+' m wide, jacked up, while its drive wheel is turned '+p.t+' times by hand; one turn of the wheel is '+qs(p.c)+' m of travel and a hectare is 10,000 square metres: find the drill’s rate in kilograms a hectare',
  (p,x)=>qm(x,qd(Q(10000),qm(qm(Q(p.t),p.c),Q(p.w)))),
  (p,x)=>V3_r05mech3(qm(x,qd(Q(10000),qm(qm(Q(p.t),p.c),Q(p.w)))),[[qm(x,qd(Q(10000),qm(Q(p.t),p.c))),'the width is left out, so the travel alone is taken as the ground'],[qm(x,qd(Q(10000),qm(Q(p.t),Q(p.w)))),'the travel for one turn is left out'],[qm(x,qd(Q(10000),qm(p.c,Q(p.w)))),'the turns are left out, as if one turn let all of it fall']]));
/* calibrating: kilograms a hectare to the seed a field needs */
T('5·mech3.sow','5·mech3','kilograms a hectare','kilograms','the calibrating technique',
  (q,c)=>{ const A=pk([2,3,4,5,6,8,10,12].filter(A=>nice(qm(q.v,Q(A)))&&qf(q.v)*A<=20000)); return A?{A}:null; },
  p=>'that is the rate a drill is set to sow; the field is '+p.A+' hectares: find the seed it needs, in kilograms',
  (p,x)=>qm(x,Q(p.A)),
  (p,x)=>V3_r05mech3(qm(x,Q(p.A)),[[qd(x,Q(p.A)),'the rate is divided by the field'],[qa(x,Q(p.A)),'the hectares are added to the rate'],[x,'one hectare’s seed is taken for the whole field'],[qm(x,Q(p.A*10)),'each hectare is counted ten times over']]));
/* spacing: the row gap in metres to the gap between seeds along a row, in centimetres */
T('5·mech3.space','5·mech3','metres','centimetres','the spacing technique',
  (q,c)=>{ if(qf(q.v)>4||qf(q.v)<1/10) return null; const N=pk([20000,25000,30000,40000,50000,60000,75000,80000,100000].filter(N=>{ const v=qd(Q(1000000),qm(q.v,Q(N))); return nice(v)&&qf(v)>=1&&qf(v)<=100; })); return N?{N}:null; },
  p=>'that is the gap between the rows of a crop sown at '+p.N.toLocaleString('en-US').replace(/,000$/,' thousand')+' seeds on each hectare, one seed at a time; a hectare is 10,000 square metres: find the gap between seeds along a row, in centimetres',
  (p,x)=>qd(Q(1000000),qm(x,Q(p.N))),
  (p,x)=>V3_r05mech3(qd(Q(1000000),qm(x,Q(p.N))),[[qd(Q(10000),qm(x,Q(p.N))),'the gap is left in metres'],[qd(Q(1000000),Q(p.N)),'the row gap is left out'],[qd(qm(x,Q(p.N)),Q(10000)),'the sum is turned upside down'],[qd(Q(10000000),qm(x,Q(p.N))),'the metres are turned into millimetres, not centimetres'],[qd(Q(100000),qm(x,Q(p.N))),'a hectare is taken as 1,000 square metres']]));
/* pull: a tractor's mass in kilograms to the kilonewtons it presses down with, about 10 newtons a kilogram */
T('5·mech3.weigh','5·mech3','kilograms','kilonewtons','the pull technique',
  q=>qf(q.v)>=500&&qf(q.v)<=20000&&nice(qd(q.v,Q(100)))?{}:null,
  ()=>'that is the mass of a tractor, and a kilogram presses down with about 10 newtons: find how hard it presses down, in kilonewtons',
  (p,x)=>qd(x,Q(100)),
  (p,x)=>V3_r05mech3(qd(x,Q(100)),[[qm(x,Q(10)),'the newtons are not turned into kilonewtons'],[qd(x,Q(1000)),'the 10 newtons a kilogram are left out'],[qd(x,Q(10)),'the kilograms are divided by ten instead of multiplied']]));
/* pull: the weight in kilonewtons to the most the tractor can pull, weight on the driving wheels times their grip share */
T('5·mech3.pull','5·mech3','kilonewtons','kilonewtons of pull','the pull technique',
  q=>{ if(qf(q.v)>200) return null; const o=[]; [[Q(7,10),'only its back wheels drive, and they carry 7/10 of its weight'],[Q(1),'all four wheels drive']].forEach(([b,bs])=>[[Q(1,2),'firm dry soil, where the tyres’ grip share is 1/2',Q(3,10)],[Q(3,10),'wet loose soil, where the tyres’ grip share is 3/10',Q(1,2)]].forEach(([g,gs,g2])=>{ if(nice(qm(q.v,qm(b,g)))) o.push({b,bs,g,gs,g2}); })); return o.length?pk(o):null; },
  p=>'that is how hard a tractor presses down; '+p.bs+', on '+p.gs+': find the most it can pull before its wheels spin, in kilonewtons',
  (p,x)=>qm(x,qm(p.b,p.g)),
  (p,x)=>V3_r05mech3(qm(x,qm(p.b,p.g)),[[qm(x,p.g),'the whole weight is taken to grip, though only the back wheels drive'],[qm(x,p.b),'the grip share is left out'],[qm(x,qm(p.b,p.g2)),'the other soil’s grip share is used'],[qm(x,qm(Q(7,10),p.g)),'only the back wheels’ weight is counted, though all four drive']]));
/* hitch: the weight to the pull at the hitch that lifts the front, weight times its lever over the hitch height */
T('5·mech3.hitch','5·mech3','kilonewtons','kilonewtons of pull','the hitch technique',
  q=>{ if(qf(q.v)>200) return null; const o=[]; [Q(3,4),Q(1,2),Q(1)].forEach(a=>[Q(1,2),Q(1),Q(3,2),Q(2)].forEach(h=>{ if(nice(qd(qm(q.v,a),h))) o.push({a,h}); })); return o.length?pk(o):null; },
  p=>'that is the weight of a tractor, acting as if at one point '+qs(p.a)+' m in front of its back axle; a pull at a hitch '+qs(p.h)+' m above the ground lifts the front once the pull times the height reaches the weight times its distance: find that pull, in kilonewtons',
  (p,x)=>qd(qm(x,p.a),p.h),
  (p,x)=>V3_r05mech3(qd(qm(x,p.a),p.h),[[qd(qm(x,p.h),p.a),'the height and the distance are swapped'],[qm(x,p.a),'the lever product is taken as the pull, not divided by the height'],[qd(x,p.h),'the distance of the balance point is left out'],[qm(x,p.h),'the weight is multiplied by the height']]));
/* hitch: a pull at a low hitch moves weight onto the back axle, pull times height over the gap between the axles, and that weight
   grips at the soil's grip share: the extra pull it is worth (same unit: a change, not a new quantity) */
T('5·mech3.shift','5·mech3','kilonewtons of pull','kilonewtons of pull','the hitch technique',
  q=>{ if(qf(q.v)>200) return null; const o=[]; [Q(1,2),Q(1,3),Q(3,4)].forEach(h=>[Q(5,2),Q(2),Q(3)].forEach(L=>[[Q(1,2),'firm dry soil, grip share 1/2'],[Q(3,10),'wet loose soil, grip share 3/10']].forEach(([g,gs])=>{ if(nice(qm(qd(qm(q.v,h),L),g))) o.push({h,L,g,gs}); }))); return o.length?pk(o):null; },
  p=>'that is the pull at a tractor’s hitch, '+qs(p.h)+' m above the ground, with its axles '+qs(p.L)+' m apart, on '+p.gs+'; before the front lifts, the pull moves weight onto the back axle, pull times hitch height over the gap between the axles, and the back wheels grip on it: find the extra pull that weight is worth, in kilonewtons',
  (p,x)=>qm(qd(qm(x,p.h),p.L),p.g),
  (p,x)=>V3_r05mech3(qm(qd(qm(x,p.h),p.L),p.g),[[qd(qm(x,p.h),p.L),'the weight moved is taken as the extra pull, its grip share left out'],[qm(qd(qm(x,p.L),p.h),p.g),'the height and the gap are swapped'],[qm(qm(x,p.h),p.g),'the gap between the axles is left out'],[qm(qd(x,p.L),p.g),'the hitch height is left out']]));
/* pull: kilonewtons pulled at a speed to kilowatts, one kilonewton pulled a metre each second being one kilowatt */
T('5·mech3.power','5·mech3','kilonewtons of pull','kilowatts','the pull technique',
  q=>{ if(qf(q.v)>200) return null; const v=pk([Q(1),Q(3,2),Q(2),Q(5,2),Q(3)].filter(v=>nice(qm(q.v,v)))); return v?{v}:null; },
  p=>'that is the pull a tractor gives a harrow at '+qs(p.v)+' '+(qe(p.v,Q(1))?'metre':'metres')+' a second; one kilonewton pulled a metre each second is one kilowatt: find the power the pulling takes, in kilowatts',
  (p,x)=>qm(x,p.v),
  (p,x)=>V3_r05mech3(qm(x,p.v),[[qd(x,p.v),'the pull is divided by the speed'],[qa(x,p.v),'the speed is added to the pull'],[qm(x,qm(p.v,Q(18,5))),'the speed is first turned into kilometres an hour']]));
//@src
S('5·mech3.s_mower','5·mech3','kilometres an hour','a mower’s speed',()=>{ const n=pk([5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' drives a hay mower across a field at '+AT()+': '+n+' kilometres an hour.'}; });
S('5·mech3.s_seed','5·mech3','kilograms','seed caught under a drill',()=>{ const n=pk([3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' turns a seed drill’s wheel by hand at '+AT()+' and weighs the seed caught on a sheet: '+n+' kilograms.'}; });
S('5·mech3.s_rate','5·mech3','kilograms a hectare','a seed rate on a sack',()=>{ const n=pk([100,120,150,180,200]), w=pk(WHO); return {v:Q(n),story:w+' reads the rate printed on a sack of wheat seed at '+AT()+': '+n+' kilograms a hectare.'}; });
S('5·mech3.s_rows','5·mech3','metres','a row gap',()=>{ const n=pk([Q(1,2),Q(3,4),Q(1),Q(3,2)]), w=pk(WHO); return {v:n,story:w+' sets a planter at '+AT()+' to sow rows '+qs(n)+' m apart.'}; });
S('5·mech3.s_pull','5·mech3','kilonewtons of pull','a pull on a gauge',()=>{ const n=pk([10,12,15,18,20]), w=pk(WHO); return {v:Q(n),story:w+' reads a gauge on the hitch of a tractor dragging a harrow at '+AT()+': '+n+' kilonewtons of pull.'}; });
S('5·mech3.s_tractor','5·mech3','kilograms','a tractor’s mass',()=>{ const n=pk([3000,4000,5000,6000,8000]), w=pk(WHO); return {v:Q(n),story:w+' reads a tractor’s mass off its plate at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
