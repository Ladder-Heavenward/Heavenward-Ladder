/* 8·chme2 Which Rules of Thumb Size a Plant in an Afternoon? (design and economics, rung 8). Techniques: holdup, tray, exchanger,
   split-order, reaction-step, roof, shell, six-tenths, learning-curve. Numbers only from the page: five (or ten) minutes of flow at
   half full; tray efficiency 0.7, trays 0.6 m apart, 1.2 m above and 1.8 m below; end gaps 25 and 15, plain average while the larger
   is no more than twice the smaller and each about 10 or more; (2n − 2)! ÷ (n!(n − 1)!) orders; 0.5 kg of vapour in each m³ of
   space; the one-foot rule t = 4.9 D (H − 0.3) G ÷ S + 1.5 mm (allowed stresses dealt as cases so the arithmetic comes out exact),
   least thickness 6 mm; the next unit at eight tenths of the cost each time the number built doubles.
   No link: the reaction-step technique is an order of decisions, not an amount; the six-tenths technique raises a capacity ratio
   to 3/5, which is exact only for fifth powers such as 32, all outside the rule's tenfold range. */
//@nl
const W3_r08chme2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const FA_r08chme2=n=>n<=1?1:n*FA_r08chme2(n-1);
/* tray: ideal stages over the tray efficiency, rounded up to whole real trays */
nl('8·chme2.trays',{cite:'the tray technique',mk:()=>({}),
  say:(p,x,nm)=>'a split needs '+nm+' ideal stages and each real tray does about seven tenths of an ideal stage; give the real trays',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=200?Q(Math.ceil(n*10/7)):null; },
  w:x=>{ const n=wh(x), r=Math.ceil(n*10/7); return W3_r08chme2(Q(r),[['real trays are taken to equal ideal stages',n],['the share is rounded down',Math.floor(n*10/7)],['the stages are multiplied by seven tenths',Math.ceil(n*7/10)],['one tray more is added for the top space',r+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 0.7 = '+qs(Q(wh(x)*10,7))+', rounded up: '+r});
/* tray: real trays to the column's height, gaps × 0.6 m + 1.2 m above + 1.8 m below */
nl('8·chme2.height',{cite:'the tray technique',mk:()=>({}),
  say:(p,x,nm)=>'a column holds '+nm+' real trays 0.6 m apart, with 1.2 m above the top tray and 1.8 m below the bottom one; give its height in metres',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=200?qa(qm(Q(n-1),Q(3,5)),Q(3)):null; },
  w:x=>{ const n=wh(x); return W3_r08chme2(qa(qm(Q(n-1),Q(3,5)),Q(3)),[['the trays are counted as gaps',qa(qm(Q(n),Q(3,5)),Q(3))],['the spaces above and below are left out',qm(Q(n-1),Q(3,5))],['only the space above is added',qa(qm(Q(n-1),Q(3,5)),Q(6,5))]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) × 0.6 + 1.2 + 1.8 = '+r});
/* exchanger: the mean of the end gaps, their plain average while the larger is no more than twice the smaller */
nl('8·chme2.gap',{cite:'the exchanger technique',mk:()=>({c:pick([10,12,15,20])}),
  say:(p,x,nm)=>'an exchanger with its streams running opposite ways has a gap of '+nm+' degrees at its hot end and '+p.c+' at its cold end; give the mean gap the rule takes',
  f:(x,p)=>qpos(x)&&!qlt(x,Q(10))&&!qlt(Q(2*p.c),x)&&!qlt(x,Q(p.c,2))?qm(qa(x,Q(p.c)),Q(1,2)):null,
  w:(x,p)=>W3_r08chme2(qm(qa(x,Q(p.c)),Q(1,2)),[['the gaps are taken off each other',qsub(x,Q(p.c))],['the gaps are added and not halved',qa(x,Q(p.c))],['the smaller gap is taken',qlt(x,Q(p.c))?x:Q(p.c)],['the larger gap is taken',qlt(x,Q(p.c))?Q(p.c):x]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.c+') ÷ 2 = '+r});
/* split-order: the orders of columns for n products, (2n − 2)! over n!(n − 1)! */
nl('8·chme2.orders',{cite:'the split-order technique',mk:()=>({}),
  say:(p,x,nm)=>'a mixture of '+nm+' products, lightest to heaviest, is split by columns that each send the lighter part up and the heavier down; give how many orders of splits there are',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=7?Q(FA_r08chme2(2*n-2)/(FA_r08chme2(n)*FA_r08chme2(n-1))):null; },
  w:x=>{ const n=wh(x), r=FA_r08chme2(2*n-2)/(FA_r08chme2(n)*FA_r08chme2(n-1)); return W3_r08chme2(Q(r),[['the products’ orders are counted, n!',FA_r08chme2(n)],['the first cuts only are counted, one after each product but the last',n-1],['each cut is taken to be free, so 2 for each gap after the first',Math.pow(2,n-2)],['the orders of the cuts are counted, (n − 1)!',FA_r08chme2(n-1)],['the formula is read with 2n on top',FA_r08chme2(2*n)/(FA_r08chme2(n)*FA_r08chme2(n))]]); },
  ln:(x,p,r)=>{ const n=wh(x); return (2*n-2)+'! ÷ ('+n+'! × '+(n-1)+'!) = '+r; }});
sd('8·chme2.counts','8·chme2','stages, products and end gaps',()=>pick([pick([3,4,5,6,7]),pick([7,10,14,20,21,28]),pick([12,15,18,20,25,24])]));
//@st
const V3_r08chme2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* holdup: a drum's liquid flow to its volume, the flow × minutes held over the fill share */
T('8·chme2.drum','8·chme2','litres a minute','litres','the holdup technique',
  q=>{ const f=q.v.p/q.v.q; if(f<=0||f>5000) return null; const m=pk([5,10].filter(m=>nice(qm(q.v,Q(2*m))))); return m?{m}:null; },
  p=>'that is the liquid running into a drum sized to hold '+p.m+' minutes of its flow when it is half full, the other half left for the vapour: find the drum’s volume in litres',
  (p,x)=>qm(x,Q(2*p.m)),
  (p,x)=>V3_r08chme2(qm(x,Q(2*p.m)),[[qm(x,Q(p.m)),'the half left empty is forgotten'],[qm(x,Q(p.m,2)),'the holdup is halved instead of doubled'],[qm(x,Q(p.m===5?20:10)),'the other holdup, '+(p.m===5?'ten':'five')+' minutes, is used']]));
/* roof: liquid pumped into a fixed-roof tank to the vapour pushed out by filling, volume × vapour in each m³ of space */
T('8·chme2.breathe','8·chme2','cubic metres','kilograms','the roof technique',
  q=>{ const f=q.v.p/q.v.q; if(f<=0||f>99999) return null; const k=pk([Q(1,2),Q(1,4),Q(1,5)].filter(k=>nice(qm(q.v,k)))); return k?{k}:null; },
  p=>'that is the volume of a light liquid pumped into a tank with a fixed roof, and each cubic metre of the space above the liquid holds about '+(p.k.p/p.k.q)+' kg of its vapour; the gas pushed out equals the volume pumped in: find the vapour lost by filling in kilograms',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r08chme2(qm(x,p.k),[[qd(x,p.k),'the volume is divided by the vapour in each cubic metre'],[x,'each cubic metre is taken to lose a whole kilogram'],[qm(x,qm(p.k,Q(1,2))),'only half the space is taken to be pushed out']]));
/* shell: depth to a course's bottom to its plate thickness by the one-foot rule, 4.9 D (H − 0.3) G ÷ S + 1.5 mm */
T('8·chme2.course','8·chme2','metres','millimetres','the shell technique',
  (q,c)=>{ const f=q.v.p/q.v.q; if(f<3||f>25) return null; const m=pk([[100,1,196],[100,1,196],[30,1,147],[20,1,196],[40,1,196],[30,Q(4,5),147],[20,Q(4,5),196]].filter(([D,G,S])=>{ const G2=typeof G==='number'?Q(G):G, v=qa(qd(qm(qm(Q(49*D,10),G2),qa(q.v,Q(-3,10))),Q(S)),Q(3,2)); return nice(v)&&v.q<=4&&qf(v)>=6&&qf(v)<=60; })); if(!m) return null; return {D:m[0],G:typeof m[1]==='number'?Q(m[1]):m[1],S:m[2]}; },
  p=>'that is the depth from the bottom seam of a course to the top of the liquid in a tank '+p.D+' m across, filled with a liquid '+(p.G.q===1?'as heavy as water':(p.G.p/p.G.q)+' times as heavy as water')+', with steel allowed '+p.S+' MPa; the one-foot rule gives 4.9 × width × (depth − 0.3) × weight against water ÷ stress, plus 1.5 mm for rust: find the thickness in millimetres',
  (p,x)=>qa(qd(qm(qm(Q(49*p.D,10),p.G),qa(x,Q(-3,10))),Q(p.S)),Q(3,2)),
  (p,x)=>{ const k=qd(qm(Q(49*p.D,10),p.G),Q(p.S)), r=qa(qm(k,qa(x,Q(-3,10))),Q(3,2)); return V3_r08chme2(r,[[qa(qm(k,x),Q(3,2)),'the depth is taken at the seam, not 0.3 m above it'],[qm(k,qa(x,Q(-3,10))),'the 1.5 mm for rust is left out'],[qa(qm(qm(k,Q(2)),qa(x,Q(-3,10))),Q(3,2)),'the two sides of the cut are forgotten, so 9.8 is used for 4.9'],[qa(qm(k,qa(x,Q(3,10))),Q(3,2)),'the 0.3 m is added to the depth']]); });
/* learning-curve: the first unit's cost to the cost after k doublings of the number built, × (8/10)ᵏ */
T('8·chme2.learn','8·chme2','thousand dollars','thousand dollars','the learning-curve technique',
  q=>{ const f=q.v.p/q.v.q; if(f<=0||f>5000) return null; const k=pk([1,2,3].filter(k=>nice(qm(q.v,Q(Math.pow(4,k),Math.pow(5,k)))))); return k?{k}:null; },
  p=>'that is the cost of the first of a run of identical packaged units, and each time the number built so far doubles the next costs eight tenths of what it did: find the cost of unit '+Math.pow(2,p.k)+' in thousand dollars',
  (p,x)=>qm(x,Q(Math.pow(4,p.k),Math.pow(5,p.k))),
  (p,x)=>{ const n=Math.pow(2,p.k); return V3_r08chme2(qm(x,Q(Math.pow(4,p.k),Math.pow(5,p.k))),[[qm(x,Q(10-2*p.k,10)),'two tenths is taken off once for each doubling, not eight tenths taken of what is left'],[qm(x,Q(Math.pow(4,n-1),Math.pow(5,n-1))),'eight tenths is taken once for each unit built, not each doubling'],[qm(x,Q(Math.pow(3,p.k),Math.pow(5,p.k))),'six tenths, the size rule’s power, is used'],[qm(x,Q(4,5)),'eight tenths is taken only once'],[qm(x,Q(1,Math.pow(2,p.k))),'the cost is halved at each doubling, as if it fell in step with the number built'],[qm(x,Q(Math.pow(5,p.k),Math.pow(4,p.k))),'the eight tenths is put the wrong way up, so the cost grows']]); });
/* learning-curve: the first unit's cost to the cost of the first two together, the second at eight tenths of the first */
T('8·chme2.pair','8·chme2','thousand dollars','thousand dollars','the learning-curve technique',
  q=>{ const f=q.v.p/q.v.q; return f>0&&f<=20000&&nice(qm(q.v,Q(9,5)))?{}:null; },
  p=>'that is the cost of the first of a run of identical packaged units, and once the number built has doubled to two the next costs eight tenths of the first: find what the first two cost together, in thousand dollars',
  (p,x)=>qm(x,Q(9,5)),
  (p,x)=>V3_r08chme2(qm(x,Q(9,5)),[[qm(x,Q(4,5)),'only the second unit is counted'],[qm(x,Q(2)),'both units are taken to cost the same as the first'],[qm(x,Q(6,5)),'the second unit’s eight tenths is taken off two whole units, not added to the first'],[qm(x,Q(8,5)),'both units are costed at eight tenths']]));
//@src
S('8·chme2.s_flow','8·chme2','litres a minute','a condenser’s liquid',()=>{ const n=pk([100,200,250,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' reads the flow of liquid from a column’s condenser at '+AT()+': '+n.toLocaleString('en-US')+' litres a minute.'}; });
S('8·chme2.s_cost','8·chme2','thousand dollars','a packaged unit',()=>{ const n=pk([100,125,200,250,500]), w=pk(WHO); return {v:Q(n),story:w+' prices the first packaged water-treatment unit built at '+AT()+': '+n+' thousand dollars.'}; });
S('8·chme2.s_depth','8·chme2','metres','a tank course',()=>{ const c=pk([[Q(8),'8'],[Q(10),'10'],[Q(12),'12'],[Q(103,10),'10.3'],[Q(153,10),'15.3']]), w=pk(WHO); return {v:c[0],story:w+' marks the plan of a storage tank at '+AT()+': the liquid will stand '+c[1]+' m above the bottom seam of one course.'}; });
