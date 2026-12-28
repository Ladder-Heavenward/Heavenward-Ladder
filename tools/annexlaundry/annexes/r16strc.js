/* 16·strc Where Will a Loaded Beam Crack? (beams and frames, rung 16). Techniques: balance of forces and of moments, shear-from-load,
   moment-from-shear, most-bending, deep-beam, section. Numbers only from the page: an even load gives each support wL/2; the shear at a cut
   is the support's push less the load so far, V = wL/2 − wx; the bending is the area under the shear, M = (w/2)x(L − x), greatest at the
   middle, wL²/8; σ_m = 6M/(bh²) on edge, the ratio of the sides more laid flat; twice the depth, four times the strength; an I's flanges
   from bending ÷ (stress × depth); a grade's value set at the stress 1 board in 20 fails below. Spans, sizes and allowed stresses
   are made-up cases.
   No link: the balance technique (already a live Work link, 16·strc.balance). */
//@nl
const W_r16strc=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* one board in twenty: of a batch of a grade, the boards expected to fail below the grade's value */
nl('16·strc.fifth',{cite:'the one-board-in-twenty rule',mk:()=>({}),
  say:(p,x,nm)=>'a grade’s strength is set at the stress that about 1 board in 20 fails below; a batch of '+nm+' boards of that grade is tested: give how many are expected to break below it',
  f:x=>{ const n=wh(x); return n&&n>=20&&n%20===0&&n<=4000?Q(n/20):null; },
  w:x=>{ const n=wh(x); return W_r16strc(Q(n/20),[['one board in ten is counted',n/10],['the boards that hold above the value are counted',n-n/20],['one board is expected whatever the size of the batch',1],['one in twenty is read as one in two',n/2]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 20 = '+r});
/* deep-beam: depth counts by its square, so a beam k times as deep, same width, is k² times as strong */
nl('16·strc.depthsq',{cite:'the deep-beam technique',mk:()=>({}),
  say:(p,x,nm)=>'a joist is made '+nm+' times as deep, its width and wood unchanged; the greatest stress is 6M/(bh²): give how many times the bending it can carry at the same stress',
  f:x=>qpos(x)&&x.q<=3&&x.p>x.q&&x.p<=31?qm(x,x):null,
  w:x=>W_r16strc(qm(x,x),[['the strength is taken to grow as the depth',x],['the depth is cubed, as in a stiffness',qm(x,qm(x,x))],['the depth is doubled instead of squared',qm(Q(2),x)],['the square is put on the width, which did not change',Q(1)]]),
  ln:(x,p,r)=>'strength goes as h²: '+(x.q===1?qs(x):'('+qs(x)+')')+'² = '+r});
sd('16·strc.counts','16·strc','batch sizes and depth ratios',()=>pick([20,40,60,100,200,400,2,3,4,Q(3,2),Q(5,2)]));
//@st
const PX_r16strc=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BX_r16strc={joules:[-9,9],newtons:[-6,9],pascals:[-3,9],metres:[-9,3],grams:[-6,3]};
const OK_r16strc=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of PX_r16strc){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BX_r16strc[b]) continue; const [lo,hi]=BX_r16strc[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=T&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r16strc=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r16strc(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r16strc=(r,u,c)=>OK_r16strc(r,u)&&V_r16strc(r,u,c).length>=2;
const F_r16strc=a=>a.p/a.q, D_r16strc=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
if(!SING['kilonewtons a metre']) SING['kilonewtons a metre']='kilonewton a metre';
if(!SING['square millimetres']) SING['square millimetres']='square millimetre';
if(!SING['megapascals']) SING['megapascals']='megapascal';
/* most-bending: an even load a metre to the greatest bending, at the middle, wL²/8 */
const WM_r16strc=(p,x)=>[[qm(x,Q(p.L*p.L,4)),'the quarter for a load at one point is used'],[qm(x,Q(p.L,8)),'the span is not squared'],[qm(x,Q(p.L*p.L,2)),'the whole load is taken to act half a span from one support'],[qm(x,Q(p.L*p.L,12)),'the 12 of a beam built in at both ends is used']];
T('16·strc.most','16·strc','kilonewtons a metre','kilonewton metres of bending','the most-bending technique',
  q=>{ if(F_r16strc(q.v)>500) return null; const L=pk([4,6,8,2,3,5,10,12].filter(L=>G_r16strc(qm(q.v,Q(L*L,8)),'kilonewton metres of bending',WM_r16strc({L},q.v)))); return L?{L}:null; },
  p=>'that is an even load a metre on a beam resting on supports at its two ends, '+p.L+' m apart; the shear falls from wL/2 at one end to −wL/2 at the other and crosses zero at the middle, where the bending is greatest, wL²/8: find that greatest bending in kilonewton metres',
  (p,x)=>qm(x,Q(p.L*p.L,8)),
  (p,x)=>V_r16strc(qm(x,Q(p.L*p.L,8)),'kilonewton metres of bending',WM_r16strc(p,x)));
/* shear-from-load: an even load a metre to the shear at a cut x from the left support, w(L/2 − x) */
const CUT_r16strc=[[6,1],[6,2],[8,1],[8,3],[4,1],[10,2],[10,4],[12,2],[12,5],[5,2]];
const WC_r16strc=(p,x)=>[[qm(x,Q(p.x)),'only the load so far is counted, the support’s push left out'],[qm(x,Q(p.L,2)),'the support’s push is given, the load so far left out'],[qm(x,Q(p.L+2*p.x,2)),'the load so far is added to the support’s push']];
T('16·strc.cut','16·strc','kilonewtons a metre','kilonewtons','the shear-from-load technique',
  q=>{ if(F_r16strc(q.v)>500) return null; const c=pk(CUT_r16strc.filter(([L,x])=>G_r16strc(qm(q.v,Q(L-2*x,2)),'kilonewtons',WC_r16strc({L,x},q.v)))); return c?{L:c[0],x:c[1]}:null; },
  p=>'that is an even load a metre on a beam '+p.L+' m long resting on supports at its ends, each pushing up half the load; cut it in thought '+p.x+' m from the left support, and the shear there is that support’s push less the load laid on so far: find the shear at the cut in kilonewtons',
  (p,x)=>qm(x,Q(p.L-2*p.x,2)),
  (p,x)=>V_r16strc(qm(x,Q(p.L-2*p.x,2)),'kilonewtons',WC_r16strc(p,x)));
/* moment-from-shear: an even load a metre to the bending at a cut, the area under the shear so far, (w/2)x(L − x) */
const WB_r16strc=(p,x)=>[[qm(x,Q(p.x)),'the area under the load is taken, not the area under the shear'],[qm(x,Q(p.x*p.x,2)),'the support’s turning effect is left out, only the load’s kept'],[qm(x,Q(p.L*p.L,8)),'the greatest bending, at the middle, is given for every cut']];
T('16·strc.bend','16·strc','kilonewtons a metre','kilonewton metres of bending','the moment-from-shear technique',
  q=>{ if(F_r16strc(q.v)>500) return null; const c=pk(CUT_r16strc.filter(([L,x])=>G_r16strc(qm(q.v,Q(x*(L-x),2)),'kilonewton metres of bending',WB_r16strc({L,x},q.v)))); return c?{L:c[0],x:c[1]}:null; },
  p=>'that is an even load a metre on a beam '+p.L+' m long on supports at its ends; the bending at a cut '+p.x+' m from the left support is the area under the shear up to the cut, which comes to half the load a metre times '+p.x+' times '+(p.L-p.x)+': find the bending there in kilonewton metres',
  (p,x)=>qm(x,Q(p.x*(p.L-p.x),2)),
  (p,x)=>V_r16strc(qm(x,Q(p.x*(p.L-p.x),2)),'kilonewton metres of bending',WB_r16strc(p,x)));
/* deep-beam: bending at a cut to the greatest stress at the faces, 6M/(bh²), M in kN m and b, h in mm */
const BH_r16strc=[[50,100],[100,200],[50,200],[100,300],[75,200],[40,200],[100,100],[60,100]];
const WF_r16strc=(p,x)=>[[qm(x,Q(6000000,p.h*p.b*p.b)),'the beam is taken as laid flat, width and depth swapped'],[qm(x,Q(1000000,p.b*p.h*p.h)),'the 6 is left out'],[qm(x,Q(3000000,p.b*p.h*p.h)),'the stress is taken halfway between the middle and the face']];
T('16·strc.face','16·strc','kilonewton metres of bending','megapascals','the deep-beam technique',
  q=>{ if(F_r16strc(q.v)>300) return null; const c=pk(BH_r16strc.filter(([b,h])=>G_r16strc(qm(q.v,Q(6000000,b*h*h)),'megapascals',WF_r16strc({b,h},q.v)))); return c?{b:c[0],h:c[1]}:null; },
  p=>'that is the bending at a cut through a solid beam '+p.b+' mm wide and '+p.h+' mm deep, standing on edge; while it springs back the greatest stress, at its top and bottom faces, is 6M/(bh²), and a kilonewton metre is a million newton millimetres: find that stress in megapascals',
  (p,x)=>qm(x,Q(6000000,p.b*p.h*p.h)),
  (p,x)=>V_r16strc(qm(x,Q(6000000,p.b*p.h*p.h)),'megapascals',WF_r16strc(p,x)));
/* deep-beam: the greatest stress on edge to the stress laid flat, times the ratio of the sides */
const R_r16strc=[Q(2),Q(3),Q(4),Q(3,2),Q(5,2),Q(5)];
const WL_r16strc=(p,x)=>[[qm(x,qm(p.r,p.r)),'the ratio is squared, as the depth is'],[qd(x,p.r),'laid flat is taken to be the stronger way'],[x,'the same wood is taken to carry the same stress either way']];
T('16·strc.flat','16·strc','megapascals','megapascals','the deep-beam technique',
  q=>{ if(F_r16strc(q.v)>200) return null; const r=pk(R_r16strc.filter(r=>G_r16strc(qm(q.v,r),'megapascals',WL_r16strc({r},q.v)))); return r?{r}:null; },
  p=>'that is the greatest stress in a joist standing on edge, its depth '+D_r16strc(p.r)+' times its width; laid flat under the same bending, its width becomes its depth, and 6M/(bh²) grows by the ratio of the sides: find the greatest stress laid flat, in megapascals',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r16strc(qm(x,p.r),'megapascals',WL_r16strc(p,x)));
/* section: bending to carry to the area of each flange of an I, bending ÷ (allowed stress × depth) */
const SH_r16strc=[[200,200],[250,200],[200,250],[250,400],[200,500],[125,400],[160,250]];
const WS_r16strc=(p,x)=>[[qm(x,Q(500000,p.s*p.h)),'the bending is split between the two flanges, though each one’s force times the depth carries it whole'],[qm(x,Q(2000000,p.s*p.h)),'the lever is taken as half the depth'],[qm(x,Q(6000000,p.s*p.h)),'the solid block’s 6 is carried over to the I']];
T('16·strc.flange','16·strc','kilonewton metres of bending','square millimetres','the section technique',
  q=>{ if(F_r16strc(q.v)>2000) return null; const c=pk(SH_r16strc.filter(([s,h])=>G_r16strc(qm(q.v,Q(1000000,s*h)),'square millimetres',WS_r16strc({s,h},q.v)))); return c?{s:c[0],h:c[1]}:null; },
  p=>'that is the bending a steel beam must carry; it is made an I '+p.h+' mm deep with nearly all its metal in two flanges, each working at the '+p.s+' megapascals allowed, so the bending over the stress is about one flange’s area times the depth: find the area of each flange, in square millimetres',
  (p,x)=>qm(x,Q(1000000,p.s*p.h)),
  (p,x)=>V_r16strc(qm(x,Q(1000000,p.s*p.h)),'square millimetres',WS_r16strc(p,x)));
//@src
S('16·strc.s_joist','16·strc','kilonewtons a metre','the load a metre on a floor beam',()=>{ const n=pk([1,2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' works out the even load on a floor beam at '+AT()+': '+n+' kilonewton'+(n===1?'':'s')+' on each metre of its length.'}; });
