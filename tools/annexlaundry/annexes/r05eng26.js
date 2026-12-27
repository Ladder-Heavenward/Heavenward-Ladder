/* 5·eng26 Why Spread a Load Over More Area and Time? (engineering, rung 5). Techniques: spread-area, sharing-beam, gradual-entry, stagger.
   Numbers only from the page: 800 N on 400 cm² of boot or 4000 cm² of snowshoe (2 and 0.2 N/cm², a newton a square centimetre being
   10 kilopascals); each layer down wider, so lower pressure; a sharing beam, 1200 N on arms 30 and 30 cm (600 and 600) or 20 and 40 cm
   (800 and 400); a flat shear 600 N over 1 cm against a slanted one over 6 cm, 100 N; a staggered brick spreads its load to two below.
   Other areas, arms, strokes and widenings are stated cases. Every technique linked. */
//@st
const V_r05eng26=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* spread-area: newtons of load to kilopascals of pressure over A square centimetres (1 N/cm² = 10 kPa) */
T('5·eng26.press','5·eng26','newtons','kilopascals','the spread-area technique',
  q=>{ const A=pk([100,200,400,500,1000,2000,4000,5000].filter(A=>{ const v=qm(q.v,Q(10,A)); return nice(v)&&qf(v)>=0.1&&qf(v)<=5000; })); return A?{A}:null; },
  p=>'that is a load that bears on '+p.A.toLocaleString('en-US')+' square centimetres of a surface, and the surface feels the force over the area, a newton on each square centimetre being 10 kilopascals: find the pressure in kilopascals',
  (p,x)=>qm(x,Q(10,p.A)),
  (p,x)=>V_r05eng26(qm(x,Q(10,p.A)),[[qd(x,Q(p.A)),'the newtons a square centimetre are taken as kilopascals'],[qd(x,Q(10*p.A)),'the 10 is used the wrong way'],[qm(x,Q(p.A,10)),'the area is put on top'],[x,'the load itself is taken as what the surface feels']]));
/* spread-area: a layer k times as wide as the one above bears the same load at a k-th of the pressure */
T('5·eng26.layer','5·eng26','kilopascals','kilopascals','the spread-area technique',
  q=>{ const k=pk([2,3,4,5,10].filter(k=>nice(qd(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the pressure under one layer of a track bed, and the layer below spreads the same load over '+p.k+' times the area: find the pressure on the layer below in kilopascals',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r05eng26(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'the wider layer is taken to feel more'],[x,'the pressure is taken to pass down unchanged, like the load'],[qd(x,Q(p.k*p.k)),'the widening is squared']]));
/* sharing-beam: a load on a beam on a free pin to the share of the support on the shorter arm, inverse to the arms */
T('5·eng26.beam','5·eng26','newtons','newtons','the sharing-beam technique',
  q=>{ const c=pk([[30,30],[20,40],[10,20],[20,30],[10,30],[15,45],[20,60]].filter(([a,b])=>nice(qm(q.v,Q(b,a+b))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the load on a beam that rocks on a free pin, joining two supports '+p.a+' cm and '+p.b+' cm from the pin; the turns about the pin balance: find '+(p.a===p.b?'what each support carries':'what the support nearer the pin carries')+', in newtons',
  (p,x)=>qm(x,Q(p.b,p.a+p.b)),
  (p,x)=>V_r05eng26(qm(x,Q(p.b,p.a+p.b)),[[qm(x,Q(p.a,p.a+p.b)),'the shares are taken in the ratio of the arms, not inversely'],[qd(x,Q(2)),'the shares are taken as equal wherever the pin is'],[x,'one support is taken to carry the whole load, as on a stiff frame over a stone'],[qm(x,Q(2)),'the load is counted on each support and added']]));
/* gradual-entry: the peak force of a flat cut over 1 cm to the peak force of a slanted one over s cm, the work the same */
T('5·eng26.slant','5·eng26','newtons','newtons','the gradual-entry technique',
  q=>{ const s=pk([2,3,4,5,6,8,10].filter(s=>nice(qd(q.v,Q(s))))); return s?{s}:null; },
  p=>'that is the peak force of a flat blade that cuts through its whole width over 1 cm of stroke; slanted, the blade does the same work spread over '+p.s+' cm of stroke: find the peak force now, in newtons',
  (p,x)=>qd(x,Q(p.s)),
  (p,x)=>V_r05eng26(qd(x,Q(p.s)),[[qm(x,Q(p.s)),'the force is multiplied by the stroke, as for the work'],[x,'the slant is taken to change nothing'],[qd(x,Q(p.s-1)),'the stroke is counted one centimetre short'],[qd(x,Q(p.s*p.s)),'the stroke is squared']]));
/* gradual-entry: peak force over a stroke of s cm to the work done, in joules (a newton over 100 cm is a joule) */
T('5·eng26.work','5·eng26','newtons','joules','the gradual-entry technique',
  q=>{ const s=pk([1,2,4,5,6,10].filter(s=>nice(qm(q.v,Q(s,100))))); return s?{s}:null; },
  p=>'that is the force a blade pushes with, the same along a stroke of '+p.s+' cm; the work is the force times the distance, and a newton over a metre is a joule: find the work in joules',
  (p,x)=>qm(x,Q(p.s,100)),
  (p,x)=>V_r05eng26(qm(x,Q(p.s,100)),[[qm(x,Q(p.s)),'the centimetres are not turned into metres'],[qd(x,Q(p.s)),'the force is divided by the stroke'],[qm(x,Q(p.s,10)),'a metre is taken as 10 cm']]));
/* stagger: the load on a brick to the load on each of the two whole bricks under it */
T('5·eng26.bond','5·eng26','newtons','newtons','the stagger technique',
  q=>nice(qd(q.v,Q(2)))?{}:null,
  ()=>'that is the load a brick carries in a wall laid half a brick along in each row, so it sits across a joint and bears on two whole bricks below: find the load on each brick below, in newtons',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r05eng26(qd(x,Q(2)),[[x,'the load is taken to go straight down onto one brick, as over a line of joints'],[qm(x,Q(2)),'the load is doubled, not shared'],[qd(x,Q(4)),'it is shared again in the row below as well']]));
//@src
S('5·eng26.s_hiker','5·eng26','newtons','a walker’s weight',()=>{ const n=pk([500,600,700,800,900,1000]), w=pk(WHO); return {v:Q(n),story:w+' stands on soft snow at '+AT()+' with a pack, weighing '+n+' N in all.'}; });
S('5·eng26.s_cart','5·eng26','newtons','the load on one side of a cart',()=>{ const n=pk([600,900,1200,1800,2400]), w=pk(WHO); return {v:Q(n),story:w+' loads a cart at '+AT()+': one side of it carries '+n.toLocaleString('en-US')+' N.'}; });
