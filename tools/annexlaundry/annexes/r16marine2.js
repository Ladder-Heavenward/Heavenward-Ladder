/* 16·marine2 Why Does a Ship Bend Over Waves? (boats and ships, rung 16). Techniques: calm-water, wave-bending, section-figure,
   stronger-steel, frames-across, frames-along, bending-deck. Numbers only from the page: blocks of 20 m, the shear changing in a
   straight line in each block, bending the area under it; wave bending growing as the length squared; balance line = Σ(area × height)
   over the area (3.424 over 1.06), bending sum about it = Σ(area × height²) plus the pieces' own less the area times the line's height
   squared; stress = bending over section figure, a kN m over a cubic metre being a kPa; 175 MPa in ordinary steel, factor k 0.78 and
   0.72; a plate held along its long edges takes about four times the squeeze; steel's stiffness about 210,000 MPa, 150 MPa on a
   180 m track. Other blocks, ships, sums, figures and tracks are made-up cases.
   No link: the frames-across technique (rings across add nothing to the fore-and-aft bending sum) gives no amount to work with. */
//@nl
const W_r16marine2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* section-figure: the balance line, Σ(area × height) over the area */
nl('16·marine2.line',{cite:'the section-figure technique',mk:()=>({A:pick([Q(1),Q(2),Q(5,4),Q(3,2),Q(1,2),Q(4,5)])}),
  say:(p,x,nm)=>'the fore-and-aft steel of a hull has '+qs(p.A)+' square metres of area in all, and each piece’s area times its height above the keel adds to '+nm+' cubic metres; give the balance line’s height above the keel, in metres',
  f:(x,p)=>qpos(x)&&qlt(x,qm(p.A,Q(20)))?qd(x,p.A):null,
  w:(x,p)=>W_r16marine2(qd(x,p.A),[['the sum is taken as the height, not divided by the area',x],['the sum is multiplied by the area',qm(x,p.A)],['the sum is halved, as for one side',qd(x,qm(p.A,Q(2)))],['the area is put over the sum',qd(p.A,x)]]),
  ln:(x,p,r)=>'n = '+qs(x)+' ÷ '+qs(p.A)+' = '+r});
/* section-figure: the bending sum about the keel shifted to the balance line, less the area times the line's height squared */
nl('16·marine2.shift',{cite:'the section-figure technique',mk:()=>({A:pick([Q(1),Q(2),Q(1,2),Q(3,2)]),n:pick([Q(3),Q(2),Q(4),Q(5,2),Q(3,2)])}),
  say:(p,x,nm)=>'a hull’s fore-and-aft steel, '+qs(p.A)+' square metres in all, has a bending sum about the keel of '+nm+', counted in metres to the fourth, pieces’ own included, and its balance line lies '+qs(p.n)+' m up; give the bending sum about the balance line',
  f:(x,p)=>{ const d=qm(p.A,qm(p.n,p.n)); return qpos(x)&&qlt(qm(d,Q(5,4)),x)?qsub(x,d):null; },
  w:(x,p)=>W_r16marine2(qsub(x,qm(p.A,qm(p.n,p.n))),[['the line’s height is not squared',qsub(x,qm(p.A,p.n))],['the shift is added, not taken off',qa(x,qm(p.A,qm(p.n,p.n)))],['the cross term is counted again, twice the shift taken off',qsub(x,qm(Q(2),qm(p.A,qm(p.n,p.n))))],['the sum is left about the keel',x]]),
  ln:(x,p,r)=>'I = '+qs(x)+' − '+qs(p.A)+' × '+qs(p.n)+'² = '+r});
/* section-figure: the deck figure, the bending sum over the deck's distance from the balance line */
nl('16·marine2.fig',{cite:'the section-figure technique',mk:()=>({D:pick([9,10,12,8]),n:pick([3,4,Q(7,2),Q(5,2)])}),
  say:(p,x,nm)=>'a hull’s bending sum about its balance line is '+nm+', counted in metres to the fourth; the deck is '+p.D+' m above the keel and the balance line '+qs(Q(p.n))+' m: give the deck’s section figure, in cubic metres',
  f:(x,p)=>qpos(x)?qd(x,qsub(Q(p.D),Q(p.n))):null,
  w:(x,p)=>W_r16marine2(qd(x,qsub(Q(p.D),Q(p.n))),[['the deck’s height above the keel is used, not its distance from the line',qd(x,Q(p.D))],['the keel’s figure is given, over the line’s own height',qd(x,Q(p.n))],['the bending sum is multiplied by the distance',qm(x,qsub(Q(p.D),Q(p.n)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.D+' − '+qs(Q(p.n))+') = '+r});
sd('16·marine2.sums','16·marine2','sums of steel area times height',()=>pick([pick([3,4,5,6,8,10]),pick([12,14,15,18,20,24,30,36])]));
//@st
const F_r16marine2=a=>a.p/a.q;
const SI_r16marine2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16marine2=v=>nice(v)&&SI_r16marine2(v);
const ON_r16marine2=v=>nice(v); /* units the walk never writes with a front part (tonnes, square or cubic metres, degrees, hours, bending): plain nice() is enough */
const V_r16marine2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16marine2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const VN_r16marine2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!ON_r16marine2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16marine2=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
SING['m³ of section figure']='m³ of section figure';
/* calm-water: kilonewtons of shear at a block's far end, run from 0 at the stern, to the bending there, the area under a straight shear */
T('16·marine2.calm','16·marine2','kilonewtons','kilonewton metres of bending','the calm-water technique',
  (q,c)=>{ if(F_r16marine2(q.v)>20000) return null; const L=pk([20,10,25,15,12].filter(L=>ON_r16marine2(qm(q.v,Q(L,2))))); return L?{L}:null; },
  p=>'that is the shear at the far end of a hull’s first block from the stern, '+p.L+' m long, where the shear starts from nothing and, the load in the block being even, changes in a straight line: find the bending there, the area under the shear, in kilonewton metres',
  (p,x)=>qm(x,Q(p.L,2)),
  (p,x)=>VN_r16marine2(qm(x,Q(p.L,2)),[[qm(x,Q(p.L)),'the area is taken as a rectangle, not a triangle'],[qd(x,Q(2)),'the block’s length is left out'],[qm(x,Q(p.L,4)),'the mean of the end shears is halved again'],[qd(x,Q(p.L)),'the shear is divided by the length']]));
/* wave-bending: kilonewton metres for one ship to those for one k times as long, same width, fullness and wave factor */
T('16·marine2.wave','16·marine2','kilonewton metres of bending','kilonewton metres of bending','the wave-bending technique',
  (q,c)=>{ if(F_r16marine2(q.v)>99999) return null; const k=pk([2,3,Q(1,2),Q(3,2)].filter(k=>ON_r16marine2(qm(q.v,qm(Q(k),Q(k)))))); return k?{k:Q(k)}:null; },
  p=>'that is the wave bending the rules set for a ship; a ship '+qs(p.k)+' times as long, with the same width, block share and wave factor, has a wave bending that grows as the length squared: find the longer ship’s wave bending in kilonewton metres',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>VN_r16marine2(qm(x,qm(p.k,p.k)),[[qm(x,p.k),'the bending is taken to grow as the length'],[qm(x,qm(p.k,qm(p.k,p.k))),'the length is cubed'],[qd(x,qm(p.k,p.k)),'the square is divided, not multiplied']]));
/* section-figure: kilonewton metres of design bending to megapascals of deck stress, bending over the deck figure */
T('16·marine2.stress','16·marine2','kilonewton metres of bending','megapascals','the section-figure technique',
  (q,c)=>{ if(F_r16marine2(q.v)>99999) return null; const z=pk([[Q(2),Q(3)],[Q(5,2),Q(4)],[Q(12,5),Q(4)],[Q(3,2),Q(2)],[Q(1),Q(3,2)],[Q(4),Q(6)]].filter(([d,k])=>OK_r16marine2(qd(q.v,qm(d,Q(1000)))))); return z?{d:z[0],k:z[1]}:null; },
  p=>'that is the design bending of a hull whose deck figure is '+D_r16marine2(p.d)+' cubic metres and keel figure '+D_r16marine2(p.k)+'; stress is bending over section figure, a kilonewton metre over a cubic metre is a kilopascal, and a megapascal is 1,000 kilopascals: find the largest stress, at the deck, in megapascals',
  (p,x)=>qd(x,qm(p.d,Q(1000))),
  (p,x)=>V_r16marine2(qd(x,qm(p.d,Q(1000))),[[qd(x,qm(p.k,Q(1000))),'the keel’s larger figure is used, which gives the smaller stress'],[qd(x,p.d),'the kilopascals are not turned into megapascals'],[qm(x,qd(p.d,Q(1000))),'the bending is multiplied by the figure'],[qd(x,qm(p.d,Q(100))),'a megapascal is taken as 100 kilopascals']]));
/* stronger-steel: kilonewton metres of design bending to the deck figure needed, bending times k over 175 MPa */
T('16·marine2.need','16·marine2','kilonewton metres of bending','m³ of section figure','the stronger-steel technique',
  q=>{ if(F_r16marine2(q.v)>99999) return null; const k=pk([Q(1),Q(39,50),Q(18,25)].filter(k=>ON_r16marine2(qm(q.v,qd(k,Q(175000)))))); return k?{k}:null; },
  p=>'that is the design bending of a hull built of '+(qe(p.k,Q(1))?'ordinary ship steel, allowed 175 megapascals':'a stronger steel whose factor k is '+D_r16marine2(p.k)+', allowed 175 megapascals over k')+'; a kilonewton metre over a cubic metre is a kilopascal: find the deck figure needed, the bending over the allowed stress, in cubic metres',
  (p,x)=>qm(x,qd(p.k,Q(175000))),
  (p,x)=>VN_r16marine2(qm(x,qd(p.k,Q(175000))),qe(p.k,Q(1))?[[qd(x,Q(175)),'the megapascals are not turned into kilopascals'],[qd(x,Q(17500)),'a megapascal is taken as 100 kilopascals'],[qd(x,Q(350000)),'the stress is doubled, as if deck and keel shared the bending']]
    :[[qd(x,Q(175000)),'the steel’s factor is left out'],[qd(x,qm(p.k,Q(175000))),'the figure is divided by k, not multiplied'],[qm(x,qd(p.k,Q(175))),'the megapascals are not turned into kilopascals']]));
/* stronger-steel: cubic metres of deck figure to the most design bending it can carry, figure times 175 MPa over k */
T('16·marine2.carry','16·marine2','m³ of section figure','kilonewton metres of bending','the stronger-steel technique',
  (q,c)=>{ if(F_r16marine2(q.v)>5) return null; const k=pk([Q(1),Q(39,50),Q(18,25)].filter(k=>ON_r16marine2(qd(qm(q.v,Q(175000)),k)))); return k?{k}:null; },
  p=>'that is a hull’s deck figure, the smaller of its two, and its deck is built of '+(qe(p.k,Q(1))?'ordinary ship steel, allowed 175 megapascals':'a stronger steel whose factor k is '+D_r16marine2(p.k)+', allowed 175 megapascals over k')+'; a kilopascal times a cubic metre is a kilonewton metre: find the most design bending the hull may carry, in kilonewton metres',
  (p,x)=>qd(qm(x,Q(175000)),p.k),
  (p,x)=>VN_r16marine2(qd(qm(x,Q(175000)),p.k),qe(p.k,Q(1))?[[qm(x,Q(175)),'the megapascals are not turned into kilopascals'],[qm(x,Q(17500)),'a megapascal is taken as 100 kilopascals'],[qm(x,Q(350000)),'the deck and keel figures are added']]
    :[[qm(x,Q(175000)),'the steel’s factor is left out'],[qm(qm(x,Q(175000)),p.k),'the allowed stress is multiplied by k, not divided'],[qd(qm(x,Q(175)),p.k),'the megapascals are not turned into kilopascals']]));
/* frames-along: megapascals a short-edge-held plate wrinkles at to megapascals when held along its long edges, about four times */
T('16·marine2.along','16·marine2','megapascals','megapascals','the frames-along technique',
  (q,c)=>{ if(F_r16marine2(q.v)>250) return null; const v=qm(q.v,Q(4)); return OK_r16marine2(v)?{}:null; },
  ()=>'that is the squeeze at which a deck plate held only at frames across, along its short ends, wrinkles; framed along instead, held along its two long edges at the same spacing, it takes about four times that: find the squeeze it now takes, in megapascals',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>V_r16marine2(qm(x,Q(4)),[[qd(x,Q(4)),'the plate held along its long edges is taken to wrinkle sooner'],[qm(x,Q(2)),'each long edge is taken to add one share'],[qm(x,Q(16)),'the four is squared, as if the spacing changed']]));
/* bending-deck: megapascals of deck stress to the millimetres a track of L metres grows, σ/E × L */
T('16·marine2.track','16·marine2','megapascals','millimetres','the bending-deck technique',
  (q,c)=>{ if(F_r16marine2(q.v)>400) return null; const L=pk([210,105,420,70,42,180,140].filter(L=>OK_r16marine2(qm(q.v,Q(L,210))))); return L?{L}:null; },
  p=>'that is the pull on a ship’s deck as she hogs over a wave, and steel stretches by its stress over its stiffness, about 210 thousand megapascals, for each metre: find the growth of a track '+p.L+' m long on that deck, in millimetres',
  (p,x)=>qm(x,Q(p.L,210)),
  (p,x)=>V_r16marine2(qm(x,Q(p.L,210)),[[qd(x,Q(210)),'the stretch for one metre is given, not for the whole track'],[qm(x,Q(p.L,105)),'the stretch is counted both ways, pull and squeeze'],[qm(x,Q(p.L,2100)),'the thousands are miscounted, a tenth of the stretch'],[qm(x,Q(p.L,21)),'the thousands are miscounted, ten times the stretch']]));
//@src
S('16·marine2.s_fig','16·marine2','m³ of section figure','a hull’s deck figure',()=>{ const n=pk([[1,5,'0.2'],[1,4,'0.25'],[3,10,'0.3'],[1,10,'0.1'],[3,20,'0.15']]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' adds up a small coaster’s fore-and-aft steel at '+AT()+': its deck figure is '+n[2]+' cubic metres.'}; });
S('16·marine2.s_bend','16·marine2','kilonewton metres of bending','a loading computer’s bending',()=>{ const n=pk([12000,17500,24000,30000,35000,48000,52500]), w=pk(WHO); return {v:Q(n),story:w+' runs a loading plan through the ship’s loading computer at '+AT()+': it gives a design bending of '+n.toLocaleString('en-US')+' kilonewton metres.'}; });
S('16·marine2.s_shear','16·marine2','kilonewtons','a block’s shear',()=>{ const n=pk([1500,3000,4500,6000,9000]), w=pk(WHO); return {v:Q(n),story:w+' runs weight less buoyancy along a hull from the stern at '+AT()+': the shear at the end of the first block is '+n.toLocaleString('en-US')+' kilonewtons.'}; });
