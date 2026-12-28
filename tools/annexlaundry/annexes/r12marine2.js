/* 12·marine2 Will the Ship Come Back Upright? (boats and ships, rung 12). Techniques: metacentre, loading, loose-liquid, split-tank,
   inclining, open-deck. Numbers only from the page: a box barge 60 m by 12 m floating 3 m deep, float point 1.5 m, metacentre 4 m
   above it (width squared over twelve times the draught); 2000 t at 6.0 m, 3000 t at 5.0 m, 500 t at 11.0 m, 300 t at 0.8 m, 5800 t
   in all; fuel 0.9 t a cubic metre in a tank 12 m by 10 m, 900 t m, a ship of 5550 t; one lengthwise wall quarters the rise, two
   ninth it; 20 t moved 8 m on a ship of 2000 t, a plumb 5 m long swinging 0.16 m; sea water 1.025 t a cubic metre.
   Other widths, loads, tanks and ships are made-up cases. The open-deck technique is the loose-liquid sum over a deck’s width and
   rides in the surface link as its sea-water-on-deck case. */
//@st
SING['tonne metres']='tonne metre';
const D_r12marine2=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const F_r12marine2=a=>a.p/a.q;
const SI_r12marine2=v=>{ if(!v||!(v.p>0)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r12marine2=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r12marine2(v)>99999||qe(v,r)||(si&&!SI_r12marine2(v))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* metacentre: a box's draught to its metacentre's height above the keel, T/2 + B²/(12T) */
T('12·marine2.meta','12·marine2','metres','metres','the metacentre technique',
  (q,c)=>{ const t=F_r12marine2(q.v); if(t<1||t>12) return null; const B=pk([12,10,6,18,24,20,8].filter(B=>{ const v=qa(qd(q.v,Q(2)),qd(Q(B*B),qm(Q(12),q.v))); return SI_r12marine2(v)&&nice(v); })); return B?{B}:null; },
  p=>'that is the draught of a box-shaped barge '+p.B+' m wide floating upright; her float point is half the draught up, and for a box the metacentre stands the width squared over twelve times the draught above it: find the metacentre’s height above the keel, in metres',
  (p,x)=>qa(qd(x,Q(2)),qd(Q(p.B*p.B),qm(Q(12),x))),
  (p,x)=>V_r12marine2(qa(qd(x,Q(2)),qd(Q(p.B*p.B),qm(Q(12),x))),[[qd(Q(p.B*p.B),qm(Q(12),x)),'the float point’s height is left out'],[qa(x,qd(Q(p.B*p.B),qm(Q(12),x))),'the float point is put at the waterline, not half the draught up'],[qa(qd(x,Q(2)),qd(Q(p.B),qm(Q(12),x))),'the width is not squared'],[qa(qd(x,Q(2)),qd(Q(p.B*p.B),x)),'the twelve is left out']],1));
/* loading: tonnes of a load to its lever product about the keel, weight times height */
T('12·marine2.moment','12·marine2','tonnes','tonne metres','the loading technique',
  q=>{ if(F_r12marine2(q.v)<1||F_r12marine2(q.v)>20000) return null; const c=pk([['cargo in the holds',Q(5)],['boxes stowed on deck',Q(11)],['fuel in the bottom tanks',Q(4,5)],['stores between decks',Q(8)],['the empty ship herself, as her book gives her',Q(6)]].filter(c=>nice(qm(q.v,c[1]))&&F_r12marine2(qm(q.v,c[1]))<=99999)); return c?{s:c[0],h:c[1]}:null; },
  p=>'that is a weight on a cargo ship, '+p.s+', with its balance point '+D_r12marine2(p.h)+' m above the keel: find its lever product about the keel, weight times height, in tonne metres',
  (p,x)=>qm(x,p.h),
  (p,x)=>V_r12marine2(qm(x,p.h),[[qd(x,p.h),'the weight is divided by its height'],[qm(x,qd(p.h,Q(2))),'the height is halved, as if taken to the middle of the load'],[qa(x,p.h),'the height is added to the weight']]));
/* loading: the sum of lever products to the balance point's height, over the whole weight */
T('12·marine2.kg','12·marine2','tonne metres','metres','the loading technique',
  q=>{ const c=pk([[5800,2000],[5550,2000],[2000,1200],[3000,1500],[4000,2500],[6000,2500],[1000,600],[500,300],[200,120],[8000,3000],[1500,900],[2500,1000],[10000,4000],[400,250],[100,60]].filter(([W,E])=>{ const v=qd(q.v,Q(W)); return SI_r12marine2(v)&&nice(v)&&F_r12marine2(v)>=1/5&&F_r12marine2(v)<=40; })); return c?{W:c[0],E:c[1]}:null; },
  p=>'that is the sum, over every weight aboard a ship, of the weight times its height above the keel, and she weighs '+p.W.toLocaleString('en-US')+' t in all, '+p.E.toLocaleString('en-US')+' t of it the empty ship: find the height of her balance point above the keel, in metres',
  (p,x)=>qd(x,Q(p.W)),
  (p,x)=>V_r12marine2(qd(x,Q(p.W)),[[qd(x,Q(p.E)),'the sum is divided by the empty ship’s weight alone'],[qd(x,Q(p.W*10)),'the weight is taken in kilonewtons, ten times the tonnes'],[qd(x,Q(p.W-p.E)),'the sum is divided by the loads alone'],[qd(x,Q(2*p.W)),'the sum is halved as well']],1));
/* loose-liquid: a tank's width to its turning share, weight a cubic metre times length times width cubed over twelve */
T('12·marine2.surf','12·marine2','metres','tonne metres','the loose-liquid technique',
  (q,c)=>{ const b=F_r12marine2(q.v); if(q.v.q>4||b<1||b>60) return null; const k=pk([['fuel',Q(9,10),12],['fuel',Q(9,10),10],['fuel',Q(9,10),4],['fresh water',Q(1),12],['fresh water',Q(1),6],['fresh water',Q(1),3],['sea water lying across an open car deck',Q(41,40),20],['sea water',Q(41,40),8],['sea water',Q(41,40),2]].filter(([s,r,L])=>{ const v=qm(qm(r,Q(L)),qd(qm(q.v,qm(q.v,q.v)),Q(12))); return nice(v)&&F_r12marine2(v)<=99999; })); return k?{s:k[0],r:k[1],L:k[2]}:null; },
  p=>'that is the width of a free surface of '+p.s+', '+D_r12marine2(p.r)+' t a cubic metre, '+p.L+' m long, in a ship that leans; the liquid runs to the low side and turns against her by its weight a cubic metre times the length times the width cubed over twelve: find that turning share, in tonne metres',
  (p,x)=>qm(qm(p.r,Q(p.L)),qd(qm(x,qm(x,x)),Q(12))),
  (p,x)=>V_r12marine2(qm(qm(p.r,Q(p.L)),qd(qm(x,qm(x,x)),Q(12))),[[qm(qm(p.r,Q(p.L)),qd(qm(x,x),Q(12))),'the width is squared, not cubed'],[qm(qm(p.r,Q(p.L)),qm(x,qm(x,x))),'the twelve is left out'],[qm(p.r,qd(qm(x,qm(x,x)),Q(12))),'the length is left out'],[qm(Q(p.L),qd(qm(x,qm(x,x)),Q(18))),'two thirds of the width is taken as the arm, as for the barge’s wedges']]));
/* loose-liquid: the turning share to the seeming rise of the balance point, over the ship's weight */
T('12·marine2.rise','12·marine2','tonne metres','metres','the loose-liquid technique',
  q=>{ const W=pk([2000,2500,4000,5000,6000,5550,8000].filter(W=>{ const v=qd(q.v,Q(W)); return SI_r12marine2(v)&&nice(v)&&F_r12marine2(v)<=5; })); return W?{W}:null; },
  p=>'that is the turning share of a loose liquid in a part-full tank of a ship of '+p.W.toLocaleString('en-US')+' t; it acts as if her balance point had risen by that share over her weight: find the seeming rise, in metres',
  (p,x)=>qd(x,Q(p.W)),
  (p,x)=>V_r12marine2(qd(x,Q(p.W)),[[qd(x,Q(10*p.W)),'the weight is taken in kilonewtons, ten times the tonnes'],[qd(x,Q(2*p.W)),'the share is halved, as if half the liquid moved'],[qd(x,Q(p.W,2)),'the share is doubled, as if the liquid left both sides'],[qd(qm(x,Q(9,10)),Q(p.W)),'the liquid’s weight a cubic metre is counted a second time']],1));
/* split-tank: lengthwise walls into n equal parts divide the turning share by n squared */
T('12·marine2.split','12·marine2','tonne metres','tonne metres','the split-tank technique',
  q=>{ const n=pk([2,3].filter(n=>nice(qd(q.v,Q(n*n))))); return n?{n}:null; },
  p=>'that is the turning share of the loose liquid in a part-full tank, and lengthwise walls now split it into '+p.n+' equal tanks side by side; each part’s width enters cubed: find the turning share of all the parts together, in tonne metres',
  (p,x)=>qd(x,Q(p.n*p.n)),
  (p,x)=>V_r12marine2(qd(x,Q(p.n*p.n)),[[qd(x,Q(p.n)),'the share is divided by the number of parts, not its square'],[qd(x,Q(p.n*p.n*p.n)),'the share is divided by the cube, forgetting there are '+p.n+' parts'],[x,'the walls are taken to change nothing, as a wall across the tank nearly would']]));
/* inclining: a test weight moved across the deck to the balance point's sideways move, weight times distance over the ship's weight */
T('12·marine2.incl','12·marine2','tonnes','metres','the inclining technique',
  q=>{ const w=F_r12marine2(q.v); if(w<1||w>200) return null; const c=pk([[8,2000],[10,2000],[6,3000],[8,4000],[12,3000],[10,5000]].filter(([d,W])=>{ const v=qm(q.v,Q(d,W)); return SI_r12marine2(v)&&nice(v); })); return c?{d:c[0],W:c[1]}:null; },
  p=>'that is a test weight moved '+p.d+' m across the deck of a ship that weighs '+p.W.toLocaleString('en-US')+' t with the weights aboard; her balance point moves sideways by the weight times the distance over her weight: find that move, in metres',
  (p,x)=>qm(x,Q(p.d,p.W)),
  (p,x)=>V_r12marine2(qm(x,Q(p.d,p.W)),[[qm(x,Q(p.d,2*p.W)),'the distance is halved, as if measured from the middle'],[qd(qm(x,Q(p.d)),qa(Q(p.W),x)),'the test weights are added to the ship’s weight a second time'],[qm(x,Q(1,p.W)),'the distance is left out'],[qm(x,Q(p.d)),'the ship’s weight is left out']],1));
/* inclining: the sideways move to the stability gap, over the lean share a plumb line reads */
T('12·marine2.gap','12·marine2','metres','metres','the inclining technique',
  q=>{ const c=pk([[Q(4,25),5],[Q(1,5),5],[Q(1,10),4],[Q(3,20),6],[Q(1,4),5],[Q(1,5),4],[Q(1,10),5],[Q(1,4),2],[Q(3,10),3]].filter(([s,L])=>{ const v=qd(qm(q.v,Q(L)),s); return SI_r12marine2(v)&&nice(v)&&F_r12marine2(v)<=100; })); return c?{s:c[0],L:c[1]}:null; },
  p=>'that is how far a ship’s balance point moved sideways when a test weight crossed her deck, and a plumb line '+p.L+' m long swung '+D_r12marine2(p.s)+' m across its batten, so the lean share is the swing over the length; the stability gap is the sideways move over the lean share: find it, in metres',
  (p,x)=>qd(qm(x,Q(p.L)),p.s),
  (p,x)=>V_r12marine2(qd(qm(x,Q(p.L)),p.s),[[qd(qd(p.s,Q(p.L)),x),'the lean share is divided by the sideways move'],[qd(x,p.s),'the plumb line’s length is left out'],[qm(x,qd(p.s,Q(p.L))),'the move is multiplied by the lean share']],1));
//@src
S('12·marine2.s_cargo','12·marine2','tonnes','cargo to load',()=>{ const n=pk([200,300,500,1000,2000,3000]), w=pk(WHO); return {v:Q(n),story:w+' plans the loading of a small cargo ship at '+AT()+': '+n.toLocaleString('en-US')+' tonnes of cargo.'}; });
S('12·marine2.s_draught','12·marine2','metres','a barge’s draught',()=>{ const n=pk([2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' reads the marks on a box-shaped deck barge at '+AT()+': she floats '+n+' m deep.'}; });
S('12·marine2.s_test','12·marine2','tonnes','test weights',()=>{ const n=pk([10,20,25,30,40]), w=pk(WHO); return {v:Q(n),story:w+' sets out test weights for an inclining test at '+AT()+': '+n+' tonnes of them.'}; });
