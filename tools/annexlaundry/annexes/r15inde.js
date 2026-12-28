/* 15·inde How Big a Machine Holds a Die Shut Against Molten Metal? (process machines, rung 15). Techniques: die-machine, locking-force,
   investment-casting, powder-press, heated-mould. Numbers only from the page: 60 MPa on a 0.12 m² shadow gives 7.2 MN, a tenth added for
   the spike; strips 50 mm apart, lower 88,000 and upper 104,000 mm²; shell 8 mm thick at 1800 kg a cubic metre; iron powder at 600 MPa on
   1790 mm², loose 3 and pressed 6.8 g a cubic centimetre; SMC at 7 MPa on 0.48 m²; a transfer pot a tenth larger than the shadow; twice
   as thick, roughly four times the cure. Other areas, pressures and thicknesses are made-up cases.
   No link: the die-machine technique chooses a machine by the metal, not by an amount. */
//@nl
const F_r15inde=a=>a.p/a.q;
const W_r15inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* locking-force: the upper strip sum, the greatest width on each strip times the strip's width, from the sum of greatest widths */
nl('15·inde.upper',{cite:'the locking-force technique',mk:()=>({s:pick([Q(1,2),Q(1,4),Q(1,5),Q(1,10)]),n:pick([4,5,6,8])}),
  say:(p,x,nm)=>'an outline is cut into '+p.n+' strips, each '+qs(p.s)+' m wide, and the greatest widths on the strips add to '+nm+' metres; give the upper strip sum of its shadow area, in square metres',
  f:(x,p)=>qpos(x)&&F_r15inde(x)<=400?qm(x,p.s):null,
  w:(x,p)=>W_r15inde(qm(x,p.s),[['the widths are added and not multiplied by the strip width',x],['the sum is shared among the strips, as if it were an average width',qd(x,Q(p.n))],['the strips are counted as the strip width',qm(x,Q(p.n))],['half the strip width is used, as for a trapezoid',qm(x,qd(p.s,Q(2)))]]),
  ln:(x,p,r)=>'upper sum = strip width × greatest widths = '+qs(p.s)+' × '+qs(x)+' = '+r});
/* locking-force: straight tops lie halfway between the lower and the upper sums */
nl('15·inde.tops',{cite:'the locking-force technique',mk:()=>({d:pick([2,4,6,8,10,16])}),
  say:(p,x,nm)=>'the lower strip sum of a die’s shadow is '+nm+' square decimetres and the upper sum is '+p.d+' more; give the straight-tops value, which lies halfway between',
  f:(x,p)=>qpos(x)&&F_r15inde(x)<=900?qa(x,Q(p.d,2)):null,
  w:(x,p)=>W_r15inde(qa(x,Q(p.d,2)),[['the two sums are added and not halved',qa(qm(x,Q(2)),Q(p.d))],['the upper sum is given',qa(x,Q(p.d))],['the gap alone is halved',Q(p.d,2)]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+qs(qa(x,Q(p.d)))+') ÷ 2 = '+r});
sd('15·inde.sums','15·inde','strip sums and widths',()=>pick([pick([88,104,96,176,208]),pick([12,16,20,35,40])]));
//@st
const SI_r15inde=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15inde=v=>nice(v)&&SI_r15inde(v);
const V_r15inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15inde(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* locking-force: a shadow area in square metres to the force opening the die, pressure times area, in kilonewtons */
T('15·inde.lock','15·inde','square metres','kilonewtons','the locking-force technique',
  (q,c)=>{ if(qf(q.v)>5) return null; const k=pk([[60,'aluminium in a cold-chamber machine'],[40,'aluminium in a cold-chamber machine'],[100,'magnesium in a cold-chamber machine'],[20,'zinc in a hot-chamber machine'],[30,'zinc in a hot-chamber machine'],[7,'sheet moulding compound in a heated mould']].filter(k=>OK_r15inde(qm(q.v,Q(1000*k[0]))))); return k?{p:k[0],m:k[1]}:null; },
  p=>'that is the shadow area of cavity, runners and overflows seen along a press’s push, for '+p.m+' whose final pressure is '+p.p+' megapascals; the force trying to open the tool is the pressure times the shadow area: find it in kilonewtons',
  (p,x)=>qm(x,Q(1000*p.p)),
  (p,x)=>V_r15inde(qm(x,Q(1000*p.p)),[[qm(x,Q(p.p)),'megapascals times square metres is read as kilonewtons, not meganewtons'],[qd(Q(1000*p.p),x),'the pressure is divided by the area'],[qm(x,Q(1000000*p.p)),'the force is given in newtons'],[qm(x,Q(500*p.p)),'the area is halved, as if one half of the die took the push']]));
/* locking-force: the force that opens a die to the force with a tenth added for the pressure spike at the end of the fast stage */
T('15·inde.spike','15·inde','kilonewtons','kilonewtons','the locking-force technique',
  (q,c)=>{ const v=qm(q.v,Q(11,10)); return qf(q.v)<=50000&&OK_r15inde(v)?{}:null; },
  ()=>'that is the force with which a die-cast metal’s final pressure pushes the die open, and a tenth is added for the pressure spike at the end of the fast stage: find the locking force to plan for, in kilonewtons',
  (p,x)=>qm(x,Q(11,10)),
  (p,x)=>V_r15inde(qm(x,Q(11,10)),[[qm(x,Q(1,10)),'only the tenth is given'],[qm(x,Q(9,10)),'the tenth is taken off'],[qm(x,Q(2)),'the spike is taken to double the force']]));
/* powder-press: the compaction pressure to the press force on a toothed outline's shadow, in kilonewtons */
T('15·inde.press','15·inde','megapascals','kilonewtons','the powder-press technique',
  (q,c)=>{ if(qf(q.v)>2000) return null; const A=pk([1790,1210,1500,800,2000,1250,600].filter(A=>OK_r15inde(qd(qm(q.v,Q(A)),Q(1000))))); return A?{A}:null; },
  p=>'that is the pressure that squeezes iron powder to a compact, and the toothed outline of the part has a shadow of '+p.A.toLocaleString('en-US')+' square millimetres, trapped between its root and tip circles: find the press force in kilonewtons',
  (p,x)=>qd(qm(x,Q(p.A)),Q(1000)),
  (p,x)=>V_r15inde(qd(qm(x,Q(p.A)),Q(1000)),[[qm(x,Q(p.A)),'megapascals times square millimetres is taken as kilonewtons, not newtons'],[qd(qm(x,Q(p.A)),Q(1000000)),'square millimetres are taken as a millionth of a square metre twice'],[qd(qm(x,Q(p.A)),Q(2000)),'the push is shared between the upper and lower punch']]));
/* powder-press: the part's height to the depth of loose powder the die is filled to, pressed 6.8 over loose 3 */
T('15·inde.fill','15·inde','millimetres','millimetres','the powder-press technique',
  (q,c)=>{ const v=qm(q.v,Q(34,15)); return qf(q.v)<=200&&OK_r15inde(v)?{}:null; },
  ()=>'that is the height of a pressed iron part; loose iron powder fills its space at 3 grams a cubic centimetre and is pressed to 6.8, so the die is filled to the pressed over the loose density times the height: find the fill depth in millimetres',
  (p,x)=>qm(x,Q(34,15)),
  (p,x)=>V_r15inde(qm(x,Q(34,15)),[[qm(x,Q(15,34)),'the loose density is put over the pressed'],[qm(x,Q(68,10)),'the height is multiplied by the pressed density alone'],[qa(x,Q(38,10)),'the gap between the densities is added to the height']]));
/* investment-casting: the shell's surface area to its mass, area times thickness times 1800 kg a cubic metre */
T('15·inde.shell','15·inde','square metres','kilograms','the investment-casting technique',
  (q,c)=>{ if(qf(q.v)>20) return null; const t=pk([8,5,6,10,4].filter(t=>OK_r15inde(qd(qm(q.v,Q(1800*t)),Q(1000))))); return t?{t}:null; },
  p=>'that is the surface of a wax tree, and the ceramic shell dipped over it is '+p.t+' mm thick and weighs 1800 kilograms a cubic metre; the shell’s mass is its area times its thickness times its density: find it in kilograms',
  (p,x)=>qd(qm(x,Q(1800*p.t)),Q(1000)),
  (p,x)=>V_r15inde(qd(qm(x,Q(1800*p.t)),Q(1000)),[[qm(x,Q(1800*p.t)),'the thickness is left in millimetres'],[qd(qm(x,Q(1800)),Q(1000)),'the thickness is left out'],[qd(qm(x,Q(1800*p.t)),Q(100)),'the millimetres are turned into metres by 100']]));
/* heated-mould: the shadow of a transfer mould's cavities and channels to the pot's area, about a tenth larger */
T('15·inde.pot','15·inde','square metres','square metres','the heated-mould technique',
  (q,c)=>{ const v=qm(q.v,Q(11,10)); return qf(q.v)<=100&&OK_r15inde(v)?{}:null; },
  ()=>'that is the shadow of a transfer mould’s cavities and channels, and the plunger’s force on the pot must also hold the mould shut, so the pot’s area is made a tenth larger: find the pot’s area in square metres',
  (p,x)=>qm(x,Q(11,10)),
  (p,x)=>V_r15inde(qm(x,Q(11,10)),[[qm(x,Q(9,10)),'the pot is made a tenth smaller'],[qm(x,Q(1,10)),'only the tenth is given'],[qm(x,Q(2)),'the pot is made twice the shadow']]));
/* heated-mould: a cure time to the cure for a part twice as thick, roughly four times */
T('15·inde.cure','15·inde','minutes','minutes','the heated-mould technique',
  (q,c)=>qf(q.v)<=60&&OK_r15inde(qm(q.v,Q(4)))?{}:null,
  ()=>'that is how long a heat-set part takes to cure in a hot mould, the heat soaking in from both faces to the middle; a part twice as thick takes roughly four times as long: find its cure time in minutes',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>V_r15inde(qm(x,Q(4)),[[qm(x,Q(2)),'the cure is taken to grow as the thickness'],[qm(x,Q(8)),'the thickness is cubed'],[qd(x,Q(2)),'the thicker part is taken to cure faster']]));
//@src
S('15·inde.s_shadow','15·inde','square metres','a casting’s shadow',()=>{ const n=pk([12,20,25,48,30,8]), w=pk(WHO); return {v:Q(n,100),story:w+' measures a casting’s outline along the press’s push at '+AT()+': 0.'+(n<10?'0':'')+n+' square metres with its runners and overflows.'}; });
S('15·inde.s_powder','15·inde','megapascals','a powder’s pressure',()=>{ const n=pk([600,500,400,700,800]), w=pk(WHO); return {v:Q(n),story:w+' reads from a powder maker’s sheet at '+AT()+' that iron powder is pressed at '+n+' megapascals.'}; });
