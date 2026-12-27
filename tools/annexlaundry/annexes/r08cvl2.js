/* 8·cvl2 What Can Floating Carry? (civil engineering, rung 8). Techniques: float, tunnel, bag, trim, launch.
   Numbers only from the page: fresh water 1000 and sea water 1025 kg a cubic metre; a box of 1.5 t, 8.4 m³ under; a tunnel piece
   must weigh 1.05 times its lift once down; air in a lake bag pushes aside its volume of water; 140 kg and 160 kg of water, the
   float point 0.10 m from the balance point; a 3000 t hull balanced 50 m aft of the fore poppet, lift acting 82 to 90 m aft.
   Other boxes, loads, densities of a sunken load's stuff and hulls are made-up cases. All techniques linked. */
//@nl
const W_r08cvl2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* trim: the trim weight goes where its lever product about the old balance point equals the whole mass's times the offset */
nl('8·cvl2.trim',{cite:'the trim technique',mk:()=>pick([{M:160,o:Q(1,10)},{M:120,o:Q(1,10)},{M:200,o:Q(1,10)},{M:100,o:Q(1,5)},{M:150,o:Q(1,5)}]),
  say:(p,x,nm)=>'a body in a deep pool, with its lead, has a mass of '+p.M+' kg, and the space it pushes aside is centred '+qs(p.o)+' m toward its head from its old balance point; '+nm+' kg of lead is added: give how far toward the head the lead must go, in metres, for the body not to turn',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.M))&&!qlt(qm(x,Q(2)),qm(Q(p.M),p.o))?qd(qm(Q(p.M),p.o),x):null,
  w:(x,p)=>W_r08cvl2(qd(qm(Q(p.M),p.o),x),[['the lead’s mass and the whole mass are swapped',qd(qm(x,p.o),Q(p.M))],['the lead is taken off the whole mass first',qd(qm(qsub(Q(p.M),x),p.o),x)],['the lead is set at the float point itself',p.o],['the offset is left out',qd(Q(p.M),x)]]),
  ln:(x,p,r)=>qs(x)+' · d = '+p.M+' · '+qs(p.o)+', d = '+r});
/* launch: the stern lifts when the lift's lever product about the fore poppet reaches the weight's */
nl('8·cvl2.stern',{cite:'the launch technique',mk:()=>pick([{b:50,L:80},{b:50,L:100},{b:40,L:80},{b:60,L:90},{b:50,L:75}]),
  say:(p,x,nm)=>'a hull of '+nm+' tonnes slides stern first down the ways, its balance point '+p.b+' m aft of the fore poppet, and the water’s lift acts '+p.L+' m aft of it; give the lift, in tonnes, at which the stern lifts',
  f:(x,p)=>qpos(x)?qm(x,Q(p.b,p.L)):null,
  w:(x,p)=>W_r08cvl2(qm(x,Q(p.b,p.L)),[['the two levers are swapped',qm(x,Q(p.L,p.b))],['the lift is taken to need the whole weight',x],['the lever difference is used for the weight’s lever',qm(x,Q(p.L-p.b,p.L))],['the weight’s lever product is given, not the lift',qm(x,Q(p.b))]]),
  ln:(x,p,r)=>'lift · '+p.L+' = '+qs(x)+' · '+p.b+', lift = '+r});
sd('8·cvl2.masses','8·cvl2','lead masses and hull weights',()=>pick([pick([10,16,20,25,40]),pick([300,400,600,900])]));
//@st
const qsub_r08cvl2=(a,b)=>qa(a,qn(b)), F_r08cvl2=a=>a.p/a.q, qlt_r08cvl2=(a,b)=>a.p*b.q<b.p*a.q;
const V_r08cvl2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r08cvl2(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* float: cubic metres pushed aside to the lift, the water's mass in kilograms */
T('8·cvl2.push','8·cvl2','cubic metres under water','kilograms','the float technique',
  q=>{ const c=pk([['fresh',1000],['sea',1025]].filter(([s,d])=>nice(qm(q.v,Q(d)))&&F_r08cvl2(q.v)<=90)); return c?{s:c[0],d:c[1]}:null; },
  p=>'that is the space a float takes up below the waterline in '+p.s+' water, '+p.d.toLocaleString('en-US')+' kg a cubic metre; its lift is the weight of the water it pushes aside: find the lift, in kilograms',
  (p,x)=>qm(x,Q(p.d)),
  (p,x)=>V_r08cvl2(qm(x,Q(p.d)),[[qm(x,Q(p.d===1000?1025:1000)),'the other water’s density is used'],[qm(x,Q(10*p.d)),'the 10 newtons a kilogram is put in, giving newtons'],[x,'the cubic metres are taken as kilograms']]));
/* float: kilograms of lift to the load the float may carry, less its own weight */
T('8·cvl2.load','8·cvl2','kilograms','kilograms','the float technique',
  q=>{ const m=pk([100,200,500,1000,1500,2000].filter(m=>F_r08cvl2(q.v)>m&&F_r08cvl2(q.v)<=99999&&nice(q.v))); return m?{m}:null; },
  p=>'that is the lift of a float sunk as far as its freeboard allows, and the float with its share of the deck weighs '+p.m.toLocaleString('en-US')+' kg: find the load it may carry, in kilograms',
  (p,x)=>qsub_r08cvl2(x,Q(p.m)),
  (p,x)=>V_r08cvl2(qsub_r08cvl2(x,Q(p.m)),[[qa(x,Q(p.m)),'the float’s own weight is added, not taken off'],[x,'the float’s own weight is forgotten'],[qsub_r08cvl2(x,Q(2*p.m)),'the float’s own weight is taken off twice']]),{par:1});
/* tunnel: tonnes of lift fully under to the weight the piece must reach, 1.05 times */
T('8·cvl2.sink','8·cvl2','tonnes','tonnes','the tunnel technique',
  q=>nice(qm(q.v,Q(21,20)))&&F_r08cvl2(q.v)<=90000?{}:null,
  ()=>'that is the lift on a sealed tunnel piece fully under in the densest sea it may meet, and once down it must weigh at least 1.05 times its lift: find the weight it must reach, in tonnes',
  (p,x)=>qm(x,Q(21,20)),
  (p,x)=>V_r08cvl2(qm(x,Q(21,20)),[[qm(x,Q(3,2)),'the 1.05 is read as 1.5'],[qd(x,Q(21,20)),'the lift is divided by 1.05'],[qm(x,Q(11,10)),'the margin is read as a tenth'],[qm(x,Q(1,20)),'only the margin is given, not the whole weight']]));
/* bag: kilograms of a sunken load in air to its weight in fresh water, less the water it pushes aside */
T('8·cvl2.wet','8·cvl2','kilograms','kilograms','the bag technique',
  q=>{ const r=pk([2000,2500,4000,5000,8000].filter(r=>nice(qm(q.v,Q(r-1000,r)))&&F_r08cvl2(q.v)<=50000)); return r?{r}:null; },
  p=>'that is the mass of a load lying on a lake bed, its stuff '+p.r.toLocaleString('en-US')+' kg a cubic metre, in fresh water of 1000 kg a cubic metre; its weight in water is its mass less the water it pushes aside: find it in kilograms',
  (p,x)=>qm(x,Q(p.r-1000,p.r)),
  (p,x)=>V_r08cvl2(qm(x,Q(p.r-1000,p.r)),[[x,'the water it pushes aside is forgotten'],[qm(x,Q(1000,p.r)),'the water it pushes aside is given, not its weight in water'],[qm(x,Q(p.r+1000,p.r)),'the water it pushes aside is added']]));
/* bag: kilograms of weight in water to the cubic metres of air that lift it in fresh water */
T('8·cvl2.air','8·cvl2','kilograms','cubic metres','the bag technique',
  q=>nice(qd(q.v,Q(1000)))&&F_r08cvl2(q.v)<=50000?{}:null,
  ()=>'that is the weight in water of a load on a lake bed, and air in an open bag weighs almost nothing and pushes aside its own volume of fresh water, 1000 kg a cubic metre: find the air that just lifts it, in cubic metres',
  (p,x)=>qd(x,Q(1000)),
  (p,x)=>V_r08cvl2(qd(x,Q(1000)),[[qd(x,Q(100)),'the kilograms are turned into cubic metres by 100'],[qd(x,Q(10000)),'the 10 newtons a kilogram is put in as well'],[qd(x,Q(500)),'the bag is taken to push aside only half its air’s volume'],[qd(x,Q(10)),'the kilograms are divided by the 10 newtons a kilogram, not by the water’s density']]));
/* launch: tonnes of lift when the stern rises to the tonnes left on the fore poppet */
T('8·cvl2.fore','8·cvl2','tonnes','tonnes','the launch technique',
  q=>{ const W=pk([500,1000,2000,3000,4000].filter(W=>qlt_r08cvl2(q.v,Q(W))&&F_r08cvl2(q.v)>=W/20&&nice(q.v))); return W?{W}:null; },
  p=>'that is the lift on a hull of '+p.W.toLocaleString('en-US')+' t at the moment its stern rises off the ways, and from then the fore poppet carries all the weight the water does not: find what the fore poppet carries, in tonnes',
  (p,x)=>qsub_r08cvl2(Q(p.W),x),
  (p,x)=>V_r08cvl2(qsub_r08cvl2(Q(p.W),x),[[Q(p.W),'the fore poppet is taken to carry the whole weight'],[x,'the lift is taken as the fore poppet’s load'],[qa(Q(p.W),x),'the lift is added to the weight']]),{par:1});
//@src
S('8·cvl2.s_lift','8·cvl2','tonnes','the lift on a hull being launched',()=>{ const n=pk([1200,1500,1800,1900,2400]), w=pk(WHO); return {v:Q(n),story:w+' works out the water’s lift on a hull sliding down the ways at '+AT()+': '+n.toLocaleString('en-US')+' tonnes when its stern rises.'}; });
S('8·cvl2.s_anchor','8·cvl2','kilograms','a sunken load on a lake bed',()=>{ const n=pk([1000,1500,2000,3000,4000]), w=pk(WHO); return {v:Q(n),story:w+' finds an old load to raise from a lake bed at '+AT()+': it has a mass of '+n.toLocaleString('en-US')+' kg.'}; });
S('8·cvl2.s_box','8·cvl2','cubic metres under water','a floating box',()=>{ const n=pk([4,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' works out how much of a floating box may go under at '+AT()+': '+n+' cubic metres.'}; });
