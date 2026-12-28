/* 16·strc2 How Far Will a Beam Sag? (beams and frames, rung 16). Techniques: bend, section, sliding, sag, area, plate, hull, tower,
   wave, rib. Numbers only from the page: a fibre at y stretches y/R, so the tightest radius is (t/2) over the stretch the face bears
   (dry ash about 1/100); a steel plate under timber worked as all timber, about seventeen times wider; two loose boards have a quarter
   of the glued bending sum; q = VQ/I, τ = q/b, a nail good for 750 N; sag 5wL⁴/(384EI) for an even load on two supports; a tip load on
   a plank fixed at one end sags PL³/(3EI); a plate girder's web V/(τ × depth), 120 MPa over 1500 mm on the page; a crude hogging wave
   gives wL²/16 amidships; a tower's drift wH⁴/8EI, so height costs as its fourth power; a zigzag wall's y² averages a²/3.
   Spans, stiffnesses, widths and other allowed stresses are made-up cases.
   No link: the rib technique (a balance line, own sums and Ad² for skin and ribs, then a cube root to the matching thickness) takes
   several unlike amounts at once and ends in a root of a non-cube. */
//@nl
const W_r16strc2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* wave: brick spread evenly across a strip from −a to a has y² averaging a²/3 */
nl('16·strc2.wave',{cite:'the wave technique',mk:()=>({}),
  say:(p,x,nm)=>'a wall one brick wide is laid in a zigzag reaching '+nm+' units either side of its middle line, so its brick is spread evenly across the strip; give the average of y² over that brick, in square units',
  f:x=>{ const a=wh(x); return a&&a>=1&&a<=50?qd(Q(a*a),Q(3)):null; },
  w:x=>{ const a=wh(x); return W_r16strc2(Q(a*a,3),[['the smooth wave’s a²/2 is used for a zigzag',Q(a*a,2)],['the reach is taken as the whole width of the strip, so a²/12',Q(a*a,12)],['the whole width is squared in place of the reach',Q(4*a*a,3)],['the reach is not squared',Q(a,3)]]); },
  ln:(x,p,r)=>'y² averages a²/3 = '+qs(x)+'²/3 = '+r});
/* sliding: k equal boards stacked, glued, are k² times as stiff as the same boards loose */
nl('16·strc2.glued',{cite:'the sliding technique',mk:()=>({}),
  say:(p,x,nm)=>'a beam is stacked from '+nm+' equal boards; loose, each bends about its own middle and they slide over each other: give how many times the loose stack’s bending sum the glued beam has',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=31?Q(k*k):null; },
  w:x=>{ const k=wh(x); return W_r16strc2(Q(k*k),[['the stiffness is taken to grow as the count of boards',k],['the cube of the depth is carried over as the count cubed',k*k*k],['the count is doubled instead of squared',2*k],['glued and loose are taken as equally stiff',1]]); },
  ln:(x,p,r)=>'loose: '+qs(x)+' · b(h/'+qs(x)+')³/12 = bh³/(12 · '+qs(x)+'²); glued ÷ loose = '+r});
sd('16·strc2.counts','16·strc2','board counts and reaches',()=>pick([2,3,4,5,6,9,12]));
//@st
const PX_r16strc2=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BX_r16strc2={joules:[-9,9],newtons:[-6,9],pascals:[-3,9],metres:[-9,3],grams:[-6,3]};
const OK_r16strc2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of PX_r16strc2){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BX_r16strc2[b]) continue; const [lo,hi]=BX_r16strc2[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=T&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r16strc2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r16strc2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r16strc2=(r,u,c)=>OK_r16strc2(r,u)&&V_r16strc2(r,u,c).length>=2;
const F_r16strc2=a=>a.p/a.q, D_r16strc2=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
if(!SING['kilonewtons a metre']) SING['kilonewtons a metre']='kilonewton a metre';
if(!SING['megapascals']) SING['megapascals']='megapascal';
/* bend: a strip's thickness to its tightest radius, (t/2) over the stretch its outer face bears */
const E_r16strc2=[[Q(1,100),'dry ash, which splits once its outer face is stretched by one hundredth'],[Q(1,50),'a wood that splits once its outer face is stretched by one fiftieth'],[Q(1,200),'a brittle wood that splits once its outer face is stretched by one two-hundredth']];
const WR_r16strc2=(p,x)=>[[qd(x,p.e),'the whole thickness is used, not half of it'],[qd(x,qm(Q(4),p.e)),'the thickness is halved twice'],[qm(qd(x,Q(2)),p.e),'half the thickness is multiplied by the stretch, not divided']];
T('16·strc2.bend','16·strc2','millimetres','millimetres','the bend technique',
  q=>{ if(F_r16strc2(q.v)>40||F_r16strc2(q.v)<1) return null; const c=pk(E_r16strc2.filter(([e])=>G_r16strc2(qd(q.v,qm(Q(2),e)),'millimetres',WR_r16strc2({e},q.v)))); return c?{e:c[0],m:c[1]}:null; },
  p=>'that is the thickness of a strip of '+p.m+'; bent round a form, a fibre at distance y outside the middle stretches by y over the radius, and the outer face sits half the thickness out: find the tightest radius it can be bent to, in millimetres',
  (p,x)=>qd(x,qm(Q(2),p.e)),
  (p,x)=>V_r16strc2(qd(x,qm(Q(2),p.e)),'millimetres',WR_r16strc2(p,x)));
/* section: a steel plate under a timber beam is worked as timber about seventeen times wider */
const WW_r16strc2=(p,x)=>[[qd(x,Q(17)),'the plate is made narrower by the ratio, not wider'],[qm(x,Q(289)),'the ratio of stiffnesses is squared'],[x,'the steel is counted as timber of its own width']];
T('16·strc2.widen','16·strc2','millimetres','millimetres','the section technique',
  q=>F_r16strc2(q.v)<=300&&F_r16strc2(q.v)>=2&&G_r16strc2(qm(q.v,Q(17)),'millimetres',WW_r16strc2({},q.v))?{}:null,
  ()=>'that is the width of a steel plate screwed under a timber beam; steel is about seventeen times as stiff as the wood, so the section is worked as all timber, a piece of the stiffer stuff counting as if widened by the ratio of the stiffnesses: find the width the plate counts as, in millimetres',
  (p,x)=>qm(x,Q(17)),
  (p,x)=>V_r16strc2(qm(x,Q(17)),'millimetres',WW_r16strc2(p,x)));
/* sliding: the shear at a section to the sliding force a metre on the glue line between two equal boards, VQ/I = 3V/(2h) */
const H_r16strc2=[Q(1,10),Q(1,5),Q(3,10),Q(2,5),Q(1,2),Q(3,20)];
const WQ_r16strc2=(p,x)=>[[qd(x,p.h),'the shear is spread evenly over the depth'],[qd(qm(x,Q(3)),qm(Q(4),p.h)),'the distance of the board’s balance point from the middle line is halved'],[qd(qm(x,Q(3)),p.h),'the board’s area is put at the face, not at its own balance point']];
T('16·strc2.slide','16·strc2','kilonewtons','kilonewtons a metre','the sliding technique',
  q=>{ if(F_r16strc2(q.v)>2000) return null; const h=pk(H_r16strc2.filter(h=>G_r16strc2(qd(qm(q.v,Q(3)),qm(Q(2),h)),'kilonewtons a metre',WQ_r16strc2({h},q.v)))); return h?{h}:null; },
  p=>'that is the shear at a section of a beam glued from two equal boards stacked, '+D_r16strc2(qm(p.h,Q(1000)))+' mm deep in all; the glue line carries VQ/I, with Q the top board’s area times a quarter of the depth and I the width times the depth cubed over 12, which comes to 3V over twice the depth: find the sliding force on the glue line, in kilonewtons a metre',
  (p,x)=>qd(qm(x,Q(3)),qm(Q(2),p.h)),
  (p,x)=>V_r16strc2(qd(qm(x,Q(3)),qm(Q(2),p.h)),'kilonewtons a metre',WQ_r16strc2(p,x)));
/* sliding: the sliding force a metre on a line to the shear stress there, q over the width (a kilonewton a metre is a newton a millimetre) */
const WG_r16strc2=(p,x)=>[[qm(x,Q(p.b)),'the force a metre is multiplied by the width'],[qd(x,Q(2*p.b)),'the width is counted on both faces of the line'],[x,'the width is left out']];
T('16·strc2.glue','16·strc2','kilonewtons a metre','megapascals','the sliding technique',
  q=>{ if(F_r16strc2(q.v)>3000) return null; const b=pk([100,50,200,75,150,40].filter(b=>G_r16strc2(qd(q.v,Q(b)),'megapascals',WG_r16strc2({b},q.v)))); return b?{b}:null; },
  p=>'that is the sliding force a metre along a glue line in a beam '+p.b+' mm wide there; a kilonewton a metre is a newton on each millimetre of the line, and divided by the width it is the shear stress on the glue: find that stress in megapascals',
  (p,x)=>qd(x,Q(p.b)),
  (p,x)=>V_r16strc2(qd(x,Q(p.b)),'megapascals',WG_r16strc2(p,x)));
/* sliding: the sliding force a metre to the nail spacing, a nail's strength over the force (not walked back: a reciprocal) */
const WN_r16strc2=(p,x)=>[[qd(Q(2*p.n),x),'each nail is taken to hold twice its strength'],[qd(Q(p.n),qm(Q(2),x)),'each nail is taken to carry only half its strength'],[qd(Q(p.n),qm(Q(1000),x)),'the force a metre is taken as newtons a metre, not newtons a millimetre']];
T('16·strc2.nail','16·strc2','kilonewtons a metre','millimetres','the sliding technique',
  (q,c)=>{ if(F_r16strc2(q.v)>500) return null; const n=pk([750,500,1000,1500,600,800,400,1200].filter(n=>G_r16strc2(qd(Q(n),q.v),'millimetres',WN_r16strc2({n},q.v)))); return n?{n}:null; },
  p=>'that is the sliding force a metre two boards must pass between them, a kilonewton a metre being a newton on each millimetre; nailed in place of glued, with each nail good for '+p.n+' N, every nail takes the force from its own stretch of the line: find how far apart the nails must be, in millimetres',
  (p,x)=>qd(Q(p.n),x),
  (p,x)=>V_r16strc2(qd(Q(p.n),x),'millimetres',WN_r16strc2(p,x)));
/* area: a load at the tip of a plank fixed at one end to the tip's sag, PL³/(3EI), L in m and EI in kN m² */
const TL_r16strc2=[[3,90],[2,16],[2,40],[3,45],[4,320],[1,10],[2,20]];
const WT_r16strc2=(p,x)=>{ const L3=p.L*p.L*p.L; return [[qm(x,Q(1000*L3,p.E)),'the 3 is left out'],[qm(x,Q(1000*L3,8*p.E)),'the even-load plank’s 8 is used for a load at the tip'],[qm(x,Q(1000*p.L*p.L,2*p.E)),'the change in slope, PL²/(2EI), is taken for the sag']]; };
T('16·strc2.tip','16·strc2','kilonewtons','millimetres','the area technique',
  q=>{ if(F_r16strc2(q.v)>50) return null; const c=pk(TL_r16strc2.filter(([L,E])=>G_r16strc2(qm(q.v,Q(1000*L*L*L,3*E)),'millimetres',WT_r16strc2({L,E},q.v)))); return c?{L:c[0],E:c[1]}:null; },
  p=>'that is a load at the free tip of a plank '+p.L+' m long, fixed level at its other end, its stiffness EI '+p.E+' kN m²; the area under M/EI, a triangle, turned about the tip gives the sag PL³/(3EI), in metres: find the tip’s sag in millimetres',
  (p,x)=>qm(x,Q(1000*p.L*p.L*p.L,3*p.E)),
  (p,x)=>V_r16strc2(qm(x,Q(1000*p.L*p.L*p.L,3*p.E)),'millimetres',WT_r16strc2(p,x)));
/* sag: an even load a metre on two supports to the sag at the middle, 5wL⁴/(384EI) */
const SL_r16strc2=[[4,1000],[4,500],[2,250],[6,2700],[4,2000],[8,3200],[2,125]];
const WE_r16strc2=(p,x)=>{ const L4=p.L*p.L*p.L*p.L; return [[qm(x,Q(1000*L4,384*p.E)),'the 5 is left out'],[qm(x,Q(1000*L4,8*p.E)),'the formula of a plank fixed at one end, wL⁴/(8EI), is used'],[qm(x,Q(5000*p.L*p.L*p.L,384*p.E)),'the span is cubed, not taken to the fourth power']]; };
T('16·strc2.sag','16·strc2','kilonewtons a metre','millimetres','the sag technique',
  q=>{ if(F_r16strc2(q.v)>100) return null; const c=pk(SL_r16strc2.filter(([L,E])=>G_r16strc2(qm(q.v,Q(5000*L*L*L*L,384*E)),'millimetres',WE_r16strc2({L,E},q.v)))); return c?{L:c[0],E:c[1]}:null; },
  p=>'that is an even load a metre on a beam '+p.L+' m long resting on two supports, its stiffness EI '+p.E+' kN m²; integrating EI s″ = −M twice, with the supports fixing both constants, gives the sag at the middle 5wL⁴/(384EI), in metres: find it in millimetres',
  (p,x)=>qm(x,Q(5000*p.L*p.L*p.L*p.L,384*p.E)),
  (p,x)=>V_r16strc2(qm(x,Q(5000*p.L*p.L*p.L*p.L,384*p.E)),'millimetres',WE_r16strc2(p,x)));
/* tower: a tower's drift to the drift of one k times as tall, same wind a metre and stiffness: × k⁴ */
const K_r16strc2=[Q(2),Q(3,2),Q(1,2)];
const WK_r16strc2=(p,x)=>[[qm(x,p.k),'the drift is taken to grow as the height'],[qm(x,qm(p.k,p.k)),'the height is squared'],[qm(x,qm(p.k,qm(p.k,p.k))),'the height is cubed, as for a load at the tip']];
T('16·strc2.drift','16·strc2','metres','metres','the tower technique',
  q=>{ if(F_r16strc2(q.v)>3) return null; const k=pk(K_r16strc2.filter(k=>G_r16strc2(qm(q.v,qpow4_r16strc2(k)),'metres',WK_r16strc2({k},q.v)))); return k?{k}:null; },
  p=>'that is the drift at the top of a tower in a steady wind; another tower '+D_r16strc2(p.k)+' times as tall, with the same wind on each metre and the same stiffness, drifts by wH⁴/8EI: find its drift in metres',
  (p,x)=>qm(x,qpow4_r16strc2(p.k)),
  (p,x)=>V_r16strc2(qm(x,qpow4_r16strc2(p.k)),'metres',WK_r16strc2(p,x)));
function qpow4_r16strc2(k){ const s=qm(k,k); return qm(s,s); }
/* plate: the shear on a plate girder to its web's thickness, V over (allowed shear stress × depth) */
const TD_r16strc2=[[120,1500],[100,1000],[120,1000],[150,1000],[100,1500],[125,800]];
const WP_r16strc2=(p,x)=>[[qm(x,Q(2000,p.t*p.d)),'only half the depth is taken to work'],[qm(x,Q(500,p.t*p.d)),'the shear is taken to be shared with the flanges'],[qm(x,Q(1000,200*p.d)),'the flanges’ allowed stress, 200 MPa, is used for the web']];
T('16·strc2.web','16·strc2','kilonewtons','millimetres','the plate technique',
  q=>{ if(F_r16strc2(q.v)>10000) return null; const c=pk(TD_r16strc2.filter(([t,d])=>G_r16strc2(qm(q.v,Q(1000,t*d)),'millimetres',WP_r16strc2({t,d},q.v)))); return c?{t:c[0],d:c[1]}:null; },
  p=>'that is the shear at the end of a girder welded from plates, '+p.d+' mm deep; its thin web carries the shear at no more than '+p.t+' megapascals: find the least thickness of the web, the shear over the allowed stress times the depth, in millimetres',
  (p,x)=>qm(x,Q(1000,p.t*p.d)),
  (p,x)=>V_r16strc2(qm(x,Q(1000,p.t*p.d)),'millimetres',WP_r16strc2(p,x)));
/* hull: a ship's even weight a metre to the hogging bending amidships in a crude crest-amidships wave, wL²/16 */
const WH_r16strc2=(p,x)=>[[qm(x,Q(p.L*p.L,8)),'the hull is taken as a beam on two supports'],[qm(x,Q(p.L*p.L,32)),'the bending at the end of the hanging quarter is given'],[qm(x,Q(p.L*p.L,2)),'the whole weight is taken to hang half a length out']];
T('16·strc2.hog','16·strc2','kilonewtons a metre','kilonewton metres of bending','the hull technique',
  q=>{ if(F_r16strc2(q.v)>1000) return null; const L=pk([20,30,40,60,24,32].filter(L=>G_r16strc2(qm(q.v,Q(L*L,16)),'kilonewton metres of bending',WH_r16strc2({L},q.v)))); return L?{L}:null; },
  p=>'that is the even weight a metre of a ship '+p.L+' m long, in a wave that puts all its buoyancy, twice that a metre, under its middle half, so each end quarter hangs; run from a free end, the bending amidships comes to wL²/16: find that hogging bending in kilonewton metres',
  (p,x)=>qm(x,Q(p.L*p.L,16)),
  (p,x)=>V_r16strc2(qm(x,Q(p.L*p.L,16)),'kilonewton metres of bending',WH_r16strc2(p,x)));
//@src
S('16·strc2.s_strip','16·strc2','millimetres','a strip of wood to bend',()=>{ const n=pk([4,6,8,10,12,20]), w=pk(WHO); return {v:Q(n),story:w+' planes a strip of wood for a chair back at '+AT()+': it is '+n+' mm thick.'}; });
S('16·strc2.s_board','16·strc2','kilonewtons','a load at a plank’s tip',()=>{ const n=pk([1,2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' sets a load on the free tip of a plank fixed at one end at '+AT()+': it presses down with '+n+' kilonewton'+(n===1?'':'s')+'.'}; });
S('16·strc2.s_barge','16·strc2','kilonewtons a metre','a barge’s weight a metre',()=>{ const n=pk([20,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' works out the even weight of a steel barge at '+AT()+': '+n+' kilonewtons on each metre of its length.'}; });
