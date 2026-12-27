/* 8·chme3 How Are Drops, Creams and Pastes Mixed? (chemical engineering, rung 8). Techniques: fold, drop-smashing, rotor-ring,
   two-ribbon, kneading. Numbers only from the page: 2ⁿ layers after n elements, a 25 mm pipe; drops 8 times finer rise at 1/64 the
   speed and number 512 times as many; a tank of 2,000 L, a head pumping 500 L a minute, 10 passes; a rotor twice as wide at the
   same rim speed turns half as often; raising powder 1.5% of the mix, premixed into ten times its weight of flour; dough three
   times its warmth = flour + room + water + kneading heat (18, 22, 21, target 26, water 17). Other pipe widths, rates and warmths are
   made-up cases. No link: the rotor-ring's tear rate (rim speed over a gap of half a millimetre runs to tens of thousands a second)
   and the two-ribbon band check (a yes or no on each sample). */
//@nl
const W_r08chme3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* fold: n elements leave 2ⁿ layers */
nl('8·chme3.layers',{cite:'the fold technique',mk:()=>({}),
  say:(p,x,nm)=>'a fixed-blade mixer in a slow, thick stream has '+nm+' elements, each splitting and folding the flow; give the layers it leaves, 2 to the power of the elements',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r08chme3(Q(Math.pow(2,n)),[['the layers are taken to grow by two each element',Q(2*n)],['the power is turned round, so the elements are squared',Q(n*n)],['the first element is not counted',Q(Math.pow(2,n-1))],['each element is taken to add one layer',Q(n+1)]]); },
  ln:(x,p,r)=>'layers = 2^'+qs(x)+' = '+r});
/* drop-smashing: drops k times finer, the same fat, number k³ times as many */
nl('8·chme3.drops',{cite:'the drop-smashing technique',mk:()=>({}),
  say:(p,x,nm)=>'a drop smasher makes the drops of an emulsion '+nm+' times finer, the fat the same; give how many times as many drops there are',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(n*n*n):null; },
  w:x=>{ const n=wh(x); return W_r08chme3(Q(n*n*n),[['the count is taken to go as the square of the width, as the skin of one drop does',Q(n*n)],['the ratio is tripled, not cubed',Q(3*n)],['the growth of the total skin is given',Q(n)],['the count is taken to go as one over the width',Q(n)]]); },
  ln:(x,p,r)=>'count goes as 1 ÷ width³: '+qs(x)+'³ = '+r});
/* drop-smashing: a drop k times finer rises at 1/k² the speed */
nl('8·chme3.rise',{cite:'the drop-smashing technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'fat drops in an emulsion rise '+nm+' mm an hour; give how far drops '+p.k+' times finer rise in an hour, in mm, since the speed goes as the square of the width',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,Q(p.k*p.k)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r08chme3(qd(x,Q(p.k*p.k)),[['the speed is taken to go as the width',qd(x,Q(p.k))],['the finer drops are taken to rise faster',qm(x,Q(p.k*p.k))],['the speed is taken to go as the cube of the width',qd(x,Q(p.k*p.k*p.k))]]),
  ln:(x,p,r)=>'rise goes as width²: '+qs(x)+' ÷ '+p.k+'² = '+r});
/* kneading: the water's warmth from the kneading heat, three times the target less flour, room and kneading heat */
nl('8·chme3.water',{cite:'the kneading technique',mk:()=>pick([{T:26,F:18,R:22},{T:26,F:20,R:24},{T:27,F:16,R:20},{T:25,F:18,R:22},{T:28,F:22,R:25}]),
  say:(p,x,nm)=>'a kneader’s heat, found once from a batch, is '+nm+'; dough is to leave it at '+p.T+' °C, the flour is at '+p.F+' °C and the room at '+p.R+' °C; give the water’s warmth, in °C, by the bakers’ rule of three',
  f:(x,p)=>{ if(!qpos(x)||x.q>12) return null; const r=qsub(Q(3*p.T-p.F-p.R),x); return qpos(r)?r:null; },
  w:(x,p)=>W_r08chme3(qsub(Q(3*p.T-p.F-p.R),x),[['the kneading heat is left out',Q(3*p.T-p.F-p.R)],['the kneading heat is added, not taken off',qa(Q(3*p.T-p.F-p.R),x)],['the target is taken twice, not three times',qsub(Q(2*p.T-p.F-p.R),x)],['the target is not tripled at all',qsub(Q(p.T),x)]]),
  ln:(x,p,r)=>'water = 3 × '+p.T+' − ('+p.F+' + '+p.R+' + '+qs(x)+') = '+r});
sd('8·chme3.counts','8·chme3','elements, size ratios and kneading heats',()=>pick([pick([3,4,5,6,8,9,12]),pick([18,20,21,24]),pick([8,16,32,64])]));
//@st
const V_r08chme3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* fold: the pipe's width to each layer's thickness, over 2ⁿ */
T('8·chme3.fold','8·chme3','millimetres','millimetres','the fold technique',
  q=>{ const n=pk([2,3,4,5].filter(n=>nice(qd(q.v,Q(Math.pow(2,n))))&&qf(q.v)<=200)); return n?{n}:null; },
  p=>'that is the width of a pipe carrying a slow, thick stream of two liquids, and a fixed-blade mixer of '+p.n+' elements in it leaves 2 to the power '+p.n+', that is '+Math.pow(2,p.n)+', layers across it: find each layer’s thickness in millimetres',
  (p,x)=>qd(x,Q(Math.pow(2,p.n))),
  (p,x)=>V_r08chme3(qd(x,Q(Math.pow(2,p.n))),[[qd(x,Q(2*p.n)),'the layers are taken as twice the elements'],[qm(x,Q(Math.pow(2,p.n))),'the width is multiplied by the layers'],[qd(x,Q(Math.pow(2,p.n-1))),'the first element is not counted']]));
/* rotor-ring: turns a minute of a rotor to turns for one k times as wide at the same rim speed */
T('8·chme3.scale','8·chme3','turns a minute','turns a minute','the rotor-ring technique',
  q=>{ const k=pk([2,3,4].filter(k=>nice(qd(q.v,Q(k)))&&qf(q.v)<=20000)); return k?{k}:null; },
  p=>'that is how fast a rotor in a slotted ring turns, and a bigger mixer has a rotor '+p.k+' times as wide, kept at the same rim speed and the same gap: find its turns a minute',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r08chme3(qd(x,Q(p.k)),[[x,'the turns a minute are kept, so the rim runs faster'],[qm(x,Q(p.k)),'the wider rotor is taken to turn faster'],[qd(x,Q(p.k*p.k)),'the turns are divided by the square of the width']]));
/* rotor-ring: litres in a tank to minutes for the batch, passes times the tank over the head's pumping */
T('8·chme3.batch','8·chme3','litres','minutes','the rotor-ring technique',
  q=>{ const c=pk([[10,500],[10,250],[5,500],[8,400],[6,300]].filter(([n,r])=>{ const v=qd(qm(q.v,Q(n)),Q(r)); return nice(v)&&qf(v)>=2&&qf(v)<=600; })); return c?{n:c[0],r:c[1]}:null; },
  p=>'that is the paint in a tank, and a rotor-in-a-ring head pumps '+p.r+' litres a minute through itself; the batch is done after '+p.n+' passes, each the tank’s volume over what the head pumps: find the minutes for the batch',
  (p,x)=>qd(qm(x,Q(p.n)),Q(p.r)),
  (p,x)=>V_r08chme3(qd(qm(x,Q(p.n)),Q(p.r)),[[qd(x,Q(p.r)),'only one pass is counted'],[qd(x,Q(p.n*p.r)),'the passes are divided by, not multiplied'],[qd(Q(p.r*p.n),x),'the pumping is divided by the tank']]));
/* two-ribbon: kilograms of cake mix to kilograms of raising powder, 1.5% of it */
T('8·chme3.share','8·chme3','kilograms','kilograms','the two-ribbon technique',
  q=>nice(qm(q.v,Q(3,200)))&&qf(q.v)<=50000?{}:null,
  ()=>'that is a batch of dry cake mix blended in a two-ribbon trough, and raising powder is 1.5% of it by mass: find the raising powder, in kilograms',
  (p,x)=>qm(x,Q(3,200)),
  (p,x)=>V_r08chme3(qm(x,Q(3,200)),[[qm(x,Q(3,20)),'1.5% is read as 15%'],[qm(x,Q(3,2)),'1.5% is read as 1.5 times'],[qm(x,Q(197,200)),'the rest of the mix is given']]));
/* two-ribbon: kilograms of a small ingredient to kilograms of flour for its premix, ten times its weight */
T('8·chme3.premix','8·chme3','kilograms','kilograms','the two-ribbon technique',
  q=>nice(qm(q.v,Q(10)))&&qf(q.v)<=5000?{}:null,
  ()=>'that is the raising powder for a batch, a small ingredient, and it is first stirred by hand into ten times its weight of flour before it goes into the trough: find the flour for the premix, in kilograms',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>V_r08chme3(qm(x,Q(10)),[[qd(x,Q(10)),'the weight is divided by ten'],[qm(x,Q(11)),'the whole premix is given, not its flour'],[qm(x,Q(9)),'the raising powder is counted as one of the ten parts']]));
//@src
S('8·chme3.s_cake','8·chme3','kilograms','a batch of cake mix',()=>{ const n=pk([200,400,600,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' sets a ribbon blender to take a batch of dry cake mix at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
S('8·chme3.s_paint','8·chme3','litres','paint in a mixing tank',()=>{ const n=pk([500,1000,1500,2000,3000,4000]), w=pk(WHO); return {v:Q(n),story:w+' fills a tank with resin and pigment at '+AT()+': '+n.toLocaleString('en-US')+' litres.'}; });
S('8·chme3.s_rotor','8·chme3','turns a minute','a small test mixer',()=>{ const n=pk([1200,1800,2400,3000,3600]), w=pk(WHO); return {v:Q(n),story:w+' runs a small rotor-in-a-ring test mixer at '+AT()+': it turns '+n.toLocaleString('en-US')+' times a minute.'}; });
