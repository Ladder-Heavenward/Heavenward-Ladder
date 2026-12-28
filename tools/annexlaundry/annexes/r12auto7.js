/* 12·auto7 When Does a Loader Tip Forward? (road vehicles, rung 12). Techniques: tipping-load, counterweight, bending-frame, full-turn,
   rated-load. Numbers only from the page: a loader of 120 kN with its balance point 1.45 m behind the front axle, the load 1.6 m ahead;
   a block of 10 kN 3.0 m behind the front axle; the back half 70 kN, its balance point 1.0 m behind the pins straight and 0.77 m at full
   turn; rated at a half (a third on tracks); loose earth about 16 kN and coal about 8 kN a cubic metre. Other reaches, distances and
   shifts are made-up cases, said as such.
   No link: the bending-frame technique says where the machine turns about and why the back wheels track the front, with no amount. */
//@st
const DS_r12auto7=v=>{ for(let k=0;k<=4;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const qsb_r12auto7=(a,b)=>qa(a,qn(b));
const V3_r12auto7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* tipping-load: the machine's weight to its turning effect about the front axle, weight × the balance point's distance behind it */
T('12·auto7.machine','12·auto7','kilonewtons','kilonewton metres of turning','the tipping-load technique',
  q=>{ const d=pk([Q(29,20),Q(3,2),Q(6,5),Q(8,5),Q(7,5)].filter(d=>qf(q.v)<=400&&nice(qm(q.v,d)))); return d?{d}:null; },
  p=>'that is the weight of a wheel loader with an empty bucket, its balance point '+DS_r12auto7(p.d)+' m behind the front axle, the line it tips over: find its turning effect about the front axle in kilonewton metres',
  (p,x)=>qm(x,p.d),
  (p,x)=>V3_r12auto7(qm(x,p.d),[[qd(x,p.d),'the weight is divided by the distance'],[x,'the weight is taken as the turning effect'],[qm(x,qd(p.d,Q(2))),'the distance is halved, as if the weight sat midway']]));
/* tipping-load: the machine's turning effect about the front axle to the load that just lifts the back wheels, over the reach */
T('12·auto7.tip','12·auto7','kilonewton metres of turning','kilonewtons','the tipping-load technique',
  q=>{ const r=pk([Q(8,5),Q(3,2),Q(2),Q(6,5),Q(5,4)].filter(r=>{ const v=qd(q.v,r); return qf(q.v)<=600&&nice(v); })); return r?{r}:null; },
  p=>'that is the turning effect of a loader’s own weight about its front axle; the load in its bucket, arms level, sits '+DS_r12auto7(p.r)+' m ahead of that axle, and the back wheels lift when the load’s turning effect matches the machine’s: find the tipping load in kilonewtons',
  (p,x)=>qd(x,p.r),
  (p,x)=>V3_r12auto7(qd(x,p.r),[[qm(x,p.r),'the turning effect is multiplied by the reach'],[qd(x,qm(p.r,Q(2))),'the reach is doubled, as if the load acted over both front wheels'],[x,'the turning effect is read as the load']]));
/* counterweight: a block's weight to the tipping load it adds, weight × distance behind the front axle ÷ reach */
T('12·auto7.block','12·auto7','kilonewtons','kilonewtons','the counterweight technique',
  q=>{ const c=pk([[Q(3),Q(8,5)],[Q(5,2),Q(8,5)],[Q(3),Q(3,2)],[Q(3),Q(2)],[Q(12,5),Q(8,5)]].filter(([d,r])=>qf(q.v)<=40&&nice(qm(q.v,qd(d,r))))); return c?{d:c[0],r:c[1]}:null; },
  p=>'that is the weight of a counterweight block bolted '+DS_r12auto7(p.d)+' m behind a loader’s front axle; the load in the bucket sits '+DS_r12auto7(p.r)+' m ahead of the axle: find how much the block raises the tipping load, in kilonewtons',
  (p,x)=>qm(x,qd(p.d,p.r)),
  (p,x)=>V3_r12auto7(qm(x,qd(p.d,p.r)),[[x,'the block is taken to add only its own weight'],[qm(x,p.d),'its turning effect is given, not divided by the reach'],[qm(x,qd(p.r,p.d)),'the two distances are swapped']]));
/* full-turn: the back half's weight to the turning effect lost when its balance point swings c m nearer the front axle */
T('12·auto7.turn','12·auto7','kilonewtons','kilonewton metres of turning','the full-turn technique',
  q=>{ const c=pk([Q(23,100),Q(1,5),Q(1,4),Q(3,10)].filter(c=>qf(q.v)<=200&&nice(qm(q.v,c)))); return c?{c}:null; },
  p=>'that is the weight of the back half of a loader steered by bending its frame, its balance point 1 m behind the pins when straight; at full turn the swing brings it '+DS_r12auto7(p.c)+' m nearer the front axle: find how much its turning effect about the front axle falls, in kilonewton metres',
  (p,x)=>qm(x,p.c),
  (p,x)=>V3_r12auto7(qm(x,p.c),[[qm(x,qsb_r12auto7(Q(1),p.c)),'the new distance behind the pins is used, not the shift'],[qd(x,p.c),'the weight is divided by the shift'],[qm(x,qm(p.c,Q(2))),'the shift is counted on both sides of the pins']]));
/* rated-load: the tipping load at full turn to the rated load, a half on wheels and a third on tracks */
T('12·auto7.rated','12·auto7','kilonewtons','kilonewtons','the rated-load technique',
  q=>{ const m=pk([['wheels',Q(1,2)],['wheels',Q(1,2)],['tracks',Q(1,3)]].filter(m=>qf(q.v)<=500&&nice(qm(q.v,m[1])))); return m?{t:m[0],k:m[1]}:null; },
  p=>'that is the tipping load at full turn of a loader on '+p.t+'; a loader on wheels is rated at a half of it and one on tracks, which jolts more, at a third: find the rated load in kilonewtons',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r12auto7(qm(x,p.k),[[x,'the tipping load itself is taken as the rated load'],[qm(x,p.t==='wheels'?Q(1,3):Q(1,2)),'the other kind of loader’s share is used'],[qm(x,Q(2)),'the load is doubled, not halved, for safety']]));
/* rated-load: the rated load to the bucket's size for a material, kilonewtons ÷ kilonewtons a cubic metre; the material rides as q.sub */
T('12·auto7.bucket','12·auto7','kilonewtons','cubic metres','the rated-load technique',
  (q,c)=>{ const M=[['loose earth',16],['coal',8]]; const m=q.sub?M.find(a=>a[0]===q.sub):pk(M.filter(a=>qf(q.v)<=200&&nice(qd(q.v,Q(a[1]))))); if(!m) return null; const v=qd(q.v,Q(m[1])); return nice(v)&&qf(v)<=20?{sub:m[0],k:m[1],o:m[1]===16?8:16,dealt:!q.sub}:null; },
  p=>'that is a loader’s rated load; '+(p.dealt?'it will carry '+p.sub+', which weighs':'the material weighs')+' about '+p.k+' kN a cubic metre, and a full bucket must weigh no more than the rated load: find the largest bucket in cubic metres',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V3_r12auto7(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'the load is multiplied by the weight a cubic metre'],[qd(x,Q(p.o)),'the other material’s weight is used'],[qd(qm(x,Q(2)),Q(p.k)),'the rated load is doubled back to the tipping load']]));
//@src
S('12·auto7.s_loader','12·auto7','kilonewtons','a wheel loader',()=>{ const n=pk([80,100,120,150,160]), w=pk(WHO); return {v:Q(n),story:w+' weighs a wheel loader with its bucket empty at '+AT()+': '+n+' kN.'}; });
S('12·auto7.s_sheet','12·auto7','kilonewton metres of turning','a loader’s turning effect',()=>{ const n=pk([150,160,174,180,200,240]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that a loader’s own weight, bucket empty, holds it back about its front axle with a turning effect of '+n+' kN m.'}; });
S('12·auto7.s_block','12·auto7','kilonewtons','a counterweight block',()=>{ const n=pk([5,8,10,12,15]), w=pk(WHO); return {v:Q(n),story:w+' is offered an extra counterweight block for a loader at '+AT()+': it weighs '+n+' kN.'}; });
