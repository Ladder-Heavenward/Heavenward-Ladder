/* 12·cvl How Is Ground Cut, Bored and Anchored? (civil engineering, rung 12). Techniques: cut-off, share-of-roof, grinding,
   three-grade, jacking, lining, bolting, ground-and-support, suction, hanging-line, weightless-wall, underwater-cut.
   Numbers only from the page: copper $8,000 a tonne, 90% recovered, $20 a tonne to treat, $2.50 a tonne of waste; rock 2,500 kg a cubic
   metre, the roof's weight its density times 10 times the depth; rooms 6 m and pillars 10 m; grinding number 14, energy the grinding
   number times the fall in 10 over the square root of the size (100, 25 and 10,000 micrometres); froth share (f − t) ÷ (c − t);
   3.8 m² of outside a metre of pipe, drag 10,000 N a square metre, face 165,000 N; flow is speed times area, 1.5 m a second; a bolt
   holds 100,000 N with a factor of 2; suction times a 50 m² lid; 1,000 N a metre of hanging pipe; gas at least 11 times the swept volume
   for a push steady within a tenth. Other grades, sizes, densities, drags, lids and steadiness shares are made-up cases said as cases.
   No link: ground-and-support's meeting point has no small exact answer on the page's rates; weightless-wall and underwater-cut use the
   same weight-and-area products as share-of-roof and suction. */
//@nl
const W3_r12cvl=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const rt_r12cvl=x=>{ const a=Math.round(Math.sqrt(x.p)), b=Math.round(Math.sqrt(x.q)); return a*a===x.p&&b*b===x.q?Q(a,b):null; };
/* bolting: on a square grid the spacing is the square root of one bolt's patch */
nl('12·cvl.grid',{cite:'the bolting technique',mk:()=>({}),
  say:(p,x,nm)=>'bolts hanging a loose slab stand on a square grid, each carrying a patch of '+nm+' square metres; give the grid’s spacing, in metres',
  f:x=>qpos(x)?rt_r12cvl(x):null,
  w:x=>{ const r=rt_r12cvl(x); return W3_r12cvl(r,[['the patch is halved, not rooted',qd(x,Q(2))],['the patch is taken as the spacing',x],['the patch is shared among the four corners',qd(x,Q(4))],['the root is doubled',qm(r,Q(2))]]); },
  ln:(x,p,r)=>'spacing = √'+qs(x)+' = '+r});
sd('12·cvl.patches','12·cvl','bolt patches in square metres',()=>pick([1,4,9,Q(9,4),Q(16,9),Q(1,4),Q(4,9),16]));
//@st
const SI_r12cvl=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const V3_r12cvl=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||o.some(z=>qe(z[0],v))||(si&&!si(v))) continue; o.push([v,why]); } return o.slice(0,3); };
const kPa_r12cvl=v=>SI_r12cvl(v,3,-3,9), kN_r12cvl=v=>SI_r12cvl(v,3,-6,9), sub_r12cvl=(a,b)=>qa(a,qn(b));
/* cut-off: a grade in per cent to the dollars of copper recovered from a tonne of rock */
T('12·cvl.value','12·cvl','percent','dollars','the cut-off technique',
  q=>qf(q.v)<=20&&nice(qm(q.v,Q(72)))?{}:null,
  ()=>'that is the copper grade of a rock, copper selling at $8,000 a tonne and the plant recovering 90% of the copper in it: find the value of the copper recovered from a tonne of the rock, in dollars',
  (p,x)=>qm(x,Q(72)),
  (p,x)=>V3_r12cvl(qm(x,Q(72)),[[qm(x,Q(80)),'the share recovered is left out'],[qm(x,Q(7200)),'the per cent is read as a share'],[qm(x,Q(324,5)),'the 90% is taken twice']]));
/* cut-off: value a tonne less the cost of treating it is the margin */
T('12·cvl.margin','12·cvl','dollars','dollars','the cut-off technique',
  (q,c)=>{ const k=pk([15,20,25].filter(k=>qf(q.v)>k+1&&qf(q.v)<=2000&&nice(sub_r12cvl(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the value of the copper recovered from a tonne of ore, and mining and treating the tonne costs $'+p.k+': find the margin a tonne, in dollars',
  (p,x)=>sub_r12cvl(x,Q(p.k)),
  (p,x)=>V3_r12cvl(sub_r12cvl(x,Q(p.k)),[[qa(x,Q(p.k)),'the cost is added, not taken off'],[x,'the cost is left out'],[qm(sub_r12cvl(x,Q(p.k)),Q(9,10)),'the 90% recovered is taken off again']]),{par:1});
/* cut-off: a tonne of ore's margin to the tonnes of waste it pays to move, $2.50 a tonne */
T('12·cvl.strip','12·cvl','dollars','tonnes','the cut-off technique',
  q=>qf(q.v)<=5000&&nice(qm(q.v,Q(2,5)))?{}:null,
  ()=>'that is the margin a tonne of ore earns over its cost, and moving a tonne of waste rock off it costs $2.50: find the tonnes of waste it pays to move, the break-even stripping ratio',
  (p,x)=>qm(x,Q(2,5)),
  (p,x)=>V3_r12cvl(qm(x,Q(2,5)),[[qm(x,Q(5,2)),'the margin is multiplied by the cost of moving waste'],[qm(x,Q(1,25)),'the $2.50 is read as $25'],[x,'a tonne of waste is taken to cost a dollar']]));
/* share-of-roof: the depth of a seam to the roof's weight on a square metre of open ground, density times 10 times the depth */
T('12·cvl.ground','12·cvl','metres','kilopascals','the share-of-roof technique',
  q=>{ const d=pk([[2500,'2,500'],[2600,'2,600']].filter(d=>qf(q.v)<=2000&&kPa_r12cvl(qm(q.v,Q(d[0],100))))); return d?{d:d[0],t:d[1]}:null; },
  p=>'that is the depth of a flat seam under rock of '+p.t+' kilograms a cubic metre, and the roof’s weight on a square metre of ground is the density times 10 times the depth: find it in kilopascals',
  (p,x)=>qm(x,Q(p.d,100)),
  (p,x)=>V3_r12cvl(qm(x,Q(p.d,100)),[[qm(x,Q(p.d,1000)),'the 10 newtons a kilogram are left out'],[qm(x,Q(p.d*10)),'the answer in pascals is written as kilopascals'],[qm(x,Q(p.d,100000)),'the density is taken in tonnes a cubic metre, not kilograms']],kPa_r12cvl));
/* share-of-roof: the load on open ground to the load on a pillar, times its share of roof over its own area */
T('12·cvl.pillar','12·cvl','kilopascals','kilopascals','the share-of-roof technique',
  q=>{ const c=pk([[10,6],[10,10],[20,10],[15,5]].filter(([W,B])=>kPa_r12cvl(qm(q.v,Q((W+B)*(W+B),W*W))))); return c?{W:c[0],B:c[1]}:null; },
  p=>'that is the roof’s weight on a square metre of open ground over a seam mined as rooms '+p.B+' m wide between square pillars '+p.W+' m across, and each pillar holds up its own square and half of every room beside it: find the load on a square metre of pillar, in kilopascals',
  (p,x)=>qm(x,Q((p.W+p.B)*(p.W+p.B),p.W*p.W)),
  (p,x)=>V3_r12cvl(qm(x,Q((p.W+p.B)*(p.W+p.B),p.W*p.W)),[[qm(x,Q(p.W+p.B,p.W)),'the share is taken along one side only, not squared'],[x,'the pillar is taken to hold only the rock above itself'],[qm(x,Q((p.W+2*p.B)*(p.W+2*p.B),p.W*p.W)),'the whole of each room beside it is counted, not half']],kPa_r12cvl));
/* grinding: tonnes ground to kilowatt hours, the grinding number times the fall in 10 over the square root of the size */
T('12·cvl.grind','12·cvl','tonnes','kilowatt hours','the grinding technique',
  q=>{ if(qf(q.v)>2000) return null; const c=pk([[14,10000,100],[14,10000,25],[10,2500,100],[12,10000,400],[10,10000,25]].filter(([g,F,P])=>nice(qm(q.v,qm(Q(g),qa(Q(10,Math.sqrt(P)),Q(-10,Math.sqrt(F)))))))); return c?{g:c[0],F:c[1],P:c[2]}:null; },
  p=>'that is ore ground from '+p.F.toLocaleString('en-US')+' micrometres down to '+p.P+', in a case where its grinding number is '+p.g+' kWh a tonne; a tonne takes the grinding number times the fall in 10 over the square root of the size: find the energy, in kilowatt hours',
  (p,x)=>qm(x,qm(Q(p.g),qa(Q(10,Math.sqrt(p.P)),Q(-10,Math.sqrt(p.F))))),
  (p,x)=>V3_r12cvl(qm(x,qm(Q(p.g),qa(Q(10,Math.sqrt(p.P)),Q(-10,Math.sqrt(p.F))))),[[qm(x,qm(Q(p.g),Q(10,Math.sqrt(p.P)))),'only the product’s size is used, the feed’s left out'],[qm(x,qm(Q(p.g),qa(Q(10,Math.sqrt(p.P)),Q(10,Math.sqrt(p.F))))),'the feed’s term is added, not taken off'],[qm(x,Q(p.g)),'the grinding number is taken as the energy a tonne']]));
/* three-grade: tonnes of feed to tonnes of froth, (f − t) ÷ (c − t) */
T('12·cvl.froth','12·cvl','tonnes','tonnes','the three-grade technique',
  q=>{ const c=pk([['0.7',Q(1,40)],['1.3',Q(1,20)],['2.5',Q(1,10)]].filter(c=>qf(q.v)<=5000&&nice(qm(q.v,c[1])))); return c?{f:c[0],s:c[1]}:null; },
  p=>'that is the ore fed to froth tanks, in a case where the feed tests '+p.f+'% copper, the froth 24.1% and the tailings 0.1%; the froth’s share of the rock is the feed’s grade less the tailings’, over the froth’s less the tailings’: find the froth, in tonnes',
  (p,x)=>qm(x,p.s),
  (p,x)=>{ const f=parseFloat(p.f)*10; return V3_r12cvl(qm(x,p.s),[[qm(x,Q(f,240)),'the tailings’ grade is not taken off the feed’s'],[qm(x,Q(240,f-1)),'the share is turned over'],[qm(x,Q(f+1,240)),'the tailings’ grade is added to the feed’s, not taken off']]); });
/* jacking: metres of pipe to square metres of outside */
T('12·cvl.skin','12·cvl','metres','square metres','the jacking technique',
  q=>{ const c=pk([[Q(19,5),'3.8'],[Q(5,2),'2.5'],[Q(2),'2']].filter(c=>qf(q.v)<=1000&&nice(qm(q.v,c[0])))); return c?{a:c[0],t:c[1]}:null; },
  p=>'that is the length of concrete pipe pushed through the ground, each metre with '+p.t+' square metres of outside: find the outside surface the ground drags on, in square metres',
  (p,x)=>qm(x,p.a),
  (p,x)=>V3_r12cvl(qm(x,p.a),[[qd(x,p.a),'the length is divided by the outside a metre'],[x,'one square metre is taken for each metre'],[qm(x,qm(p.a,Q(2))),'the inside is counted with the outside']]));
/* jacking: square metres of outside to kilonewtons of drag, the ground's drag on each square metre */
T('12·cvl.drag','12·cvl','square metres','kilonewtons','the jacking technique',
  q=>{ const k=pk([10,12,15].filter(k=>kN_r12cvl(qm(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the outside surface of a pipe being pushed through the ground, and in a case where the ground drags on each square metre with '+(p.k*1000).toLocaleString('en-US')+' newtons: find the drag, in kilonewtons',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V3_r12cvl(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the surface is divided by the drag'],[qm(x,Q(p.k*1000)),'the newtons are written as kilonewtons'],[x,'the drag is taken as a kilonewton a square metre']],kN_r12cvl));
/* jacking: the drag along the pipe plus the face load is the jack's push */
T('12·cvl.face','12·cvl','kilonewtons','kilonewtons','the jacking technique',
  (q,c)=>{ if(qf(q.v)>50000) return null; const F=pk([165,150,200,250,300].filter(F=>kN_r12cvl(qa(q.v,Q(F))))); return F?{F}:null; },
  p=>'that is the ground’s drag along a pipe being jacked, and in a case where the cutting face needs another '+p.F+' kilonewtons to push: find the jack’s push, in kilonewtons',
  (p,x)=>qa(x,Q(p.F)),
  (p,x)=>V3_r12cvl(qa(x,Q(p.F)),[[x,'the face load is left out'],[qa(x,Q(2*p.F)),'the face is counted twice'],[sub_r12cvl(x,Q(p.F)),'the face load is taken off']],kN_r12cvl),{par:1});
/* lining: cubic metres a second needed to the square metres of open area, flow over the speed allowed */
T('12·cvl.liner','12·cvl','cubic metres a second','square metres','the lining technique',
  q=>{ const c=pk([[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(3),'3']].filter(c=>nice(qd(q.v,c[0])))); return c?{s:c[0],t:c[1]}:null; },
  p=>'that is the flow a lined water main must carry, and in a case where water may run no faster than '+p.t+' metres a second, the flow is the speed times the open area: find the least open area, in square metres',
  (p,x)=>qd(x,p.s),
  (p,x)=>V3_r12cvl(qd(x,p.s),[[qm(x,p.s),'the flow is multiplied by the speed'],[x,'the speed is left out'],[qd(x,qm(p.s,p.s)),'the speed is squared']]));
/* bolting: a bolt's hold in kilonewtons to its patch in square metres, the hold over 2 over the slab's weight a square metre */
T('12·cvl.patch','12·cvl','kilonewtons','square metres','the bolting technique',
  q=>{ const c=pk([[2500,1],[2500,2],[2000,1],[2500,Q(1,2)]].filter(([d,t])=>nice(qd(q.v,qm(Q(d,50),Q(t)))))); return c?{d:c[0],t:Q(c[1])}:null; },
  p=>'that is what a rock bolt holds, counted on with a factor of 2, and in a case where the loose slab is '+qs(p.t)+' m thick and its rock '+p.d.toLocaleString('en-US')+' kilograms a cubic metre, the slab weighs its density times 10 times its thickness on each square metre: find the patch one bolt can carry, in square metres',
  (p,x)=>qd(x,qm(Q(p.d,50),p.t)),
  (p,x)=>V3_r12cvl(qd(x,qm(Q(p.d,50),p.t)),[[qd(x,qm(Q(p.d,100),p.t)),'the factor of 2 is left out'],[qd(x,qm(Q(p.d,500),p.t)),'the 10 newtons a kilogram are left out'],[qd(x,qm(Q(p.d,25),p.t)),'the factor of 2 is taken twice']]));
/* suction: kilopascals of suction to kilonewtons on the lid, suction times the lid's area */
T('12·cvl.suction','12·cvl','kilopascals','kilonewtons','the suction technique',
  q=>{ const A=pk([20,50,80].filter(A=>kN_r12cvl(qm(q.v,Q(A))))); return A?{A}:null; },
  p=>'that is the suction under the lid of a bucket anchor, how far the water pressure there is below the sea’s on top, and the lid is '+p.A+' square metres in a case: find the push on the lid, in kilonewtons',
  (p,x)=>qm(x,Q(p.A)),
  (p,x)=>V3_r12cvl(qm(x,Q(p.A)),[[qd(x,Q(p.A)),'the suction is divided by the area'],[x,'the area is left out'],[qm(x,Q(p.A*1000)),'kilopascals times square metres are taken as newtons written as kilonewtons']],kN_r12cvl));
/* hanging-line: metres of pipe hanging to the seabed to kilonewtons held at the top, its weight in water a metre */
T('12·cvl.hang','12·cvl','metres','kilonewtons','the hanging-line technique',
  q=>{ const w=pk([[Q(1),'1,000'],[Q(3,2),'1,500'],[Q(2),'2,000']].filter(w=>kN_r12cvl(qm(q.v,w[0])))); return w?{w:w[0],t:w[1]}:null; },
  p=>'that is the length of a steel pipe hanging in a curve from a platform to where it touches the seabed, and in a case where it weighs '+p.t+' newtons a metre in water, the seabed carrying what lies on it: find what the top holds up, in kilonewtons',
  (p,x)=>qm(x,p.w),
  (p,x)=>V3_r12cvl(qm(x,p.w),[[qm(x,qd(p.w,Q(2))),'half the hanging length is taken, as if the seabed carried half'],[qm(x,qm(p.w,Q(1000))),'newtons are written as kilonewtons'],[x,'the weight a metre is left out']],kN_r12cvl));
/* hanging-line: the swept volume to the least gas, so the push stays within a share of steady */
T('12·cvl.cushion','12·cvl','cubic metres','cubic metres','the hanging-line technique',
  q=>{ const c=pk([[11,'a tenth'],[21,'a twentieth'],[6,'a fifth']].filter(c=>nice(qm(q.v,Q(c[0])))&&qf(q.v)<=1000)); return c?{k:c[0],t:c[1]}:null; },
  p=>'that is the volume a gas-cushion piston sweeps over a deck’s full heave, and the push may rise by no more than '+p.t+'; pressure times volume stays fixed, so the gas must be at least '+p.k+' times the swept volume: find the least gas, in cubic metres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V3_r12cvl(qm(x,Q(p.k)),[[qm(x,Q(p.k-1)),'one over the share is taken, not one plus it'],[qd(x,Q(p.k)),'the swept volume is divided, not multiplied'],[qm(x,Q(p.k+1,p.k)),'the share is added to the swept volume']]));
//@src
S('12·cvl.s_grade','12·cvl','percent','a copper grade',()=>{ const c=pk([[Q(1,2),'0.5'],[Q(4,5),'0.8'],[Q(1),'1'],[Q(5,4),'1.25'],[Q(2),'2']]), w=pk(WHO); return {v:c[0],story:w+' has a core of rock assayed at '+AT()+': it is '+c[1]+'% copper.'}; });
S('12·cvl.s_depth','12·cvl','metres','a seam’s depth',()=>{ const n=pk([100,200,300,400]), w=pk(WHO); return {v:Q(n),story:w+' maps a flat seam at '+AT()+': it lies '+n+' metres down.'}; });
S('12·cvl.s_hang','12·cvl','metres','a hanging pipe',()=>{ const n=pk([500,1000,1500]), w=pk(WHO); return {v:Q(n),story:w+' surveys a pipe hung from a platform at '+AT()+': '+n.toLocaleString('en-US')+' metres of it hang before it touches the seabed.'}; });
S('12·cvl.s_bolt','12·cvl','kilonewtons','a rock bolt',()=>{ const n=pk([100,150,200]), w=pk(WHO); return {v:Q(n),story:w+' tests a steel rock bolt at '+AT()+': it holds '+n+' kilonewtons.'}; });
S('12·cvl.s_flow','12·cvl','cubic metres a second','a town’s water',()=>{ const n=pk([Q(3,2),Q(3),Q(9,2),Q(6)]), w=pk(WHO); return {v:n,story:w+' reads the town’s water demand at '+AT()+': '+qs(n)+' cubic metres a second.'}; });
S('12·cvl.s_ore','12·cvl','tonnes','ore to the mill',()=>{ const n=pk([100,200,400,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' sends ore to the mill at '+AT()+': '+n.toLocaleString('en-US')+' tonnes.'}; });
