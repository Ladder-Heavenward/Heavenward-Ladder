/* 5·eng28 Why Move More Mass More Slowly? (engineering, rung 5). Techniques: same-push, bigger-slower, gather-first, limits.
   Numbers only from the page: push = mass × speed (2 kg at 6 m/s and 4 kg at 3 m/s, 12), energy = ½ mass × speed² = ½ push × speed
   (36 J and 18 J); k times the mass at a k-th of the speed, a k-th of the energy; thrust = stream × speed (1 kg/s at 20 m/s, 4 kg/s at
   5 m/s, 20 N), waste = ½ thrust × speed (200 W and 50 W); falling water gives about 10 J a kilogram a metre (5 m, 50 J); gathering
   ratio = area gathered over area worked on (2 over 0.02 m²); at a fixed thrust each halving of the speed saves half as many watts
   as the one before (200, 100, 50, 25). Other masses, speeds and areas are stated cases. Every technique linked. */
//@nl
const W_r05eng28=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* same-push: k times the mass at a k-th of the speed gives the same push for a k-th of the energy */
nl('5·eng28.same',{cite:'the same-push technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a throw spends '+nm+' joules; the same push is given by throwing '+p.k+' times the mass at one '+['','','half','third','quarter','fifth'][p.k]+' of the speed: give the joules spent now',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,Q(p.k)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r05eng28(qd(x,Q(p.k)),[['the same push is taken to cost the same energy',x],['the speed is squared but the extra mass forgotten',qd(x,Q(p.k*p.k))],['the extra mass is taken to cost more',qm(x,Q(p.k))]]),
  ln:(x,p,r)=>'½ (m v) × v/'+p.k+' = '+qs(x)+' ÷ '+p.k+' = '+r});
/* limits: at a fixed thrust the waste is ½ thrust × speed, so the j-th halving of the speed saves a 2ʲ-th of the first waste */
nl('5·eng28.halve',{cite:'the limits technique',mk:()=>({j:pick([1,2,3])}),
  say:(p,x,nm)=>'a propeller at a fixed thrust leaves '+nm+' watts of waste in its jet; its jet speed is halved '+(p.j===1?'once':p.j===2?'twice':'three times')+': give the watts saved by the '+['','first','second','third'][p.j]+' halving alone',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,Q(Math.pow(2,p.j))); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r05eng28(qd(x,Q(Math.pow(2,p.j))),[['every halving is taken to save as much as the first',qd(x,Q(2))],['the waste before the halving is given, not the saving',qd(x,Q(Math.pow(2,p.j-1)))],['the waste is taken to go as the speed squared, as at a fixed stream',qd(qm(x,Q(3)),Q(Math.pow(4,p.j)))],['all the halvings so far are added',qm(x,Q(Math.pow(2,p.j)-1,Math.pow(2,p.j)))]]),
  ln:(x,p,r)=>'each halving saves half the one before: '+qs(x)+' ÷ 2'+(p.j>1?'^'+p.j:'')+' = '+r});
sd('5·eng28.counts','5·eng28','joules and watts of waste',()=>pick([18,36,50,100,200,400,800]));
//@st
const V_r05eng28=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['kilogram metres a second']='kilogram metre a second';
SING['kilograms a second']='kilogram a second';
/* same-push: kilograms thrown at v m/s to the push, mass × speed */
T('5·eng28.push','5·eng28','kilograms','kilogram metres a second','the same-push technique',
  q=>{ if(qf(q.v)>200) return null; const v=pk([2,3,4,5,6,10].filter(v=>nice(qm(q.v,Q(v))))); return v?{v}:null; },
  p=>'that is a mass thrown off the back of a boat at '+p.v+' metres a second, and the push it gives is its mass times its speed: find the push in kilogram metres a second',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>V_r05eng28(qm(x,Q(p.v)),[[qm(x,Q(p.v*p.v,2)),'the energy, half the mass times the speed squared, is found instead'],[qa(x,Q(p.v)),'the mass and the speed are added'],[qm(x,Q(p.v*p.v)),'the speed is squared']]));
/* same-push: a push given at v m/s to the energy spent, ½ push × speed */
T('5·eng28.energy','5·eng28','kilogram metres a second','joules','the same-push technique',
  q=>{ const v=pk([2,3,4,5,6,10].filter(v=>nice(qm(q.v,Q(v,2))))); return v?{v}:null; },
  p=>'that is the push of a throw at '+p.v+' metres a second, and the energy spent on it is half the push times the speed: find the energy in joules',
  (p,x)=>qm(x,Q(p.v,2)),
  (p,x)=>V_r05eng28(qm(x,Q(p.v,2)),[[qm(x,Q(p.v)),'the half is left out'],[qm(x,Q(p.v*p.v,2)),'the speed is squared again on top of the push'],[x,'the same push is taken to cost the same energy whatever the speed'],[qd(x,Q(2*p.v)),'the push is divided by the speed']]));
/* bigger-slower: a stream of air thrown back at v m/s to the thrust, stream × speed */
T('5·eng28.thrust','5·eng28','kilograms a second','newtons','the bigger-slower technique',
  q=>{ const v=pk([4,5,10,20,40].filter(v=>nice(qm(q.v,Q(v))))); return v?{v}:null; },
  p=>'that is the stream of air a propeller throws back each second, given a speed of '+p.v+' metres a second, and the thrust is the stream times the speed: find the thrust in newtons',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>V_r05eng28(qm(x,Q(p.v)),[[qm(x,Q(p.v*p.v,2)),'the waste, half the stream times the speed squared, is found instead'],[qd(x,Q(p.v)),'the stream is divided by the speed'],[qm(x,Q(p.v,2)),'a half is put in, as for the energy']]));
/* bigger-slower: a thrust given by a jet at v m/s to the waste left in the air behind, ½ thrust × speed */
T('5·eng28.waste','5·eng28','newtons','watts','the bigger-slower technique',
  q=>{ if(qf(q.v)>2000) return null; const v=pk([2,4,5,10,20,40].filter(v=>nice(qm(q.v,Q(v,2))))); return v?{v}:null; },
  p=>'that is the thrust of a propeller whose jet leaves at '+p.v+' metres a second, and the energy left each second in the air behind is half the thrust times the jet’s speed: find that waste in watts',
  (p,x)=>qm(x,Q(p.v,2)),
  (p,x)=>V_r05eng28(qm(x,Q(p.v,2)),[[qm(x,Q(p.v)),'the half is left out'],[qm(x,Q(p.v*p.v,2)),'the thrust is taken as the stream, so the speed is squared'],[qd(x,Q(2*p.v)),'the thrust is divided by the speed']]));
/* gather-first: the head water falls through to the energy each kilogram gives, about 10 joules a kilogram a metre */
T('5·eng28.head','5·eng28','metres','joules a kilogram','the gather-first technique',
  q=>q.v.p>0&&qf(q.v)<=500&&nice(qm(q.v,Q(10)))?{}:null,
  ()=>'that is the head of water held back by a low wall across a river, and every kilogram falls the whole head at the wheel, giving about 10 joules for each kilogram and each metre: find the energy of each kilogram, in joules a kilogram',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>V_r05eng28(qm(x,Q(10)),[[qd(qm(x,x),Q(2)),'half the head squared is taken, as if it were a speed'],[x,'the 10 joules a metre is left out'],[qd(x,Q(10)),'the head is divided by 10']]));
/* gather-first: the area a mirror gathers from to the gathering ratio, over the area worked on */
T('5·eng28.gather','5·eng28','square metres','times','the gather-first technique',
  q=>{ if(qf(q.v)>50) return null; const c=pk([[Q(1,50),'0.02'],[Q(1,20),'0.05'],[Q(1,10),'0.1'],[Q(1,4),'0.25'],[Q(1,2),'0.5']].filter(([a])=>{ const v=qd(q.v,a); return nice(v)&&qf(v)>1; })); return c?{a:c[0],s:c[1]}:null; },
  p=>'that is the area a curved mirror gathers sunlight from, and it throws it onto a pipe that presents '+p.s+' square metres: find the gathering ratio, how many times the sunshine the pipe gets, losses aside',
  (p,x)=>qd(x,p.a),
  (p,x)=>V_r05eng28(qd(x,p.a),[[x,'the gathering ratio is taken as the mirror’s area'],[qm(x,p.a),'the areas are multiplied'],[qd(qa(x,p.a),p.a),'the pipe’s own area is added to the mirror’s']]));
//@src
S('5·eng28.s_stones','5·eng28','kilograms','stones in a boat',()=>{ const n=pk([2,4,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' sits in a small boat on a still pond at '+AT()+' with '+n+' kg of stones to throw.'}; });
S('5·eng28.s_air','5·eng28','kilograms a second','a model airboat’s propeller',()=>{ const n=pk([1,2,4,5,8]), w=pk(WHO); return {v:Q(n),story:w+' tests a model airboat at '+AT()+': its propeller draws '+n+' kg of air a second.'}; });
S('5·eng28.s_river','5·eng28','metres','a river’s fall',()=>{ const n=pk([2,3,4,5,8,10]), w=pk(WHO); return {v:Q(n),story:w+' surveys a slow river at '+AT()+': it falls '+n+' metres past the village.'}; });
