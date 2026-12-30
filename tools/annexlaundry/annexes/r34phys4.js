/* 34·phys4 How Do You Find a Field by Clever Tricks? (electricity and magnetism, rung 34). Techniques: mirror, edge-jump, bent-line,
   grid, weighting, lifting, inside-outside, stored-turn. Numbers only from the page: a bead 1 cm above an earthed sheet, its mirror
   1 cm below; for a ball of radius a, a mirror charge −qa/D at a²/D from the centre; tan θ₂ = (κ₂/κ₁) tan θ₁ (3 tan 45° = 3); balls of
   radius 10 cm and 5 cm, 1 m apart, ball 2 earthed drawing −Q₁ b/D (11.2 nC draws 0.56 nC); plates 1 mm apart, an electron at
   10⁶ m/s giving a pulse of 1 ns; a = (Z₀ + X₀)/3 and e = (2X₀ − Z₀)/3 from the pole and equator readings (−60 and −30 μT give −30
   and 0). Other charges, speeds, radii and readings are cases.
   No link: edge-jump (σ = ε₀E and μ₀K/2 are not exact); lifting (e^(−kh) is not exact); stored-turn (QΦ/2π holds π). */
//@nl
const W_r34phys4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const R_r34phys4=v=>v&&v.p>0&&v.q<=12&&v.p<=999;
/* bent-line: tan θ₂ = (κ₂/κ₁) tan θ₁ */
nl('34·phys4.bend',{cite:'the bent-line technique',mk:()=>pick([{a:1,b:2},{a:1,b:3},{a:2,b:1},{a:3,b:1},{a:2,b:3},{a:3,b:2}]),
  say:(p,x,nm)=>'a field line crosses from matter of field drop '+p.a+' into matter of field drop '+p.b+', with no placed charge on the face, and meets it with tan θ₁ = '+nm+', θ from the upright; give tan θ₂ on the other side',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qm(x,Q(p.b,p.a)); return R_r34phys4(r)?r:null; },
  w:(x,p)=>W_r34phys4(qm(x,Q(p.b,p.a)),[['the field drops are turned over',qm(x,Q(p.a,p.b))],['the line is taken straight through',x],['the field drops are squared',qm(x,Q(p.b*p.b,p.a*p.a))],['the ratio is taken as the new tangent itself',Q(p.b,p.a)]]),
  ln:(x,p,r)=>'tan θ₂ = ('+p.b+'/'+p.a+') · '+qs(x)+' = '+r});
/* mirror: an earthed ball of radius a and a charge q at distance D: mirror charge of size qa/D */
nl('34·phys4.mirrorq',{cite:'the mirror technique',mk:()=>pick([{a:5,D:10},{a:5,D:15},{a:10,D:20},{a:10,D:40},{a:10,D:25}]),
  say:(p,x,nm)=>'a charge of '+nm+' nanocoulombs sits '+p.D+' cm from the centre of an earthed metal ball of radius '+p.a+' cm; give the size of the mirror charge inside the ball, in nanocoulombs, its sign the other one',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qm(x,Q(p.a,p.D)); return R_r34phys4(r)?r:null; },
  w:(x,p)=>W_r34phys4(qm(x,Q(p.a,p.D)),[['the flat sheet’s rule is used, the same size as the charge',x],['the ratio is turned over',qm(x,Q(p.D,p.a))],['the ratio is squared, as for the mirror point',qm(x,Q(p.a*p.a,p.D*p.D))],['the distance from the skin is used, not from the centre',qm(x,Q(p.a,p.D-p.a))]]),
  ln:(x,p,r)=>'q a/D = '+qs(x)+' · '+p.a+'/'+p.D+' = '+r});
/* grid: ball 2 earthed, V₂ = K(Q₁/D + Q₂/b) = 0, so it draws −Q₁ b/D */
nl('34·phys4.earth',{cite:'the grid technique',mk:()=>pick([{b:5,D:100},{b:10,D:100},{b:5,D:50},{b:10,D:50}]),
  say:(p,x,nm)=>'two small metal balls stand '+p.D+' cm apart, far apart for their size; the first holds '+nm+' nanocoulombs and the second, of radius '+p.b+' cm, is earthed; give the size of the charge the second draws, in nanocoulombs, its sign the other one',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qm(x,Q(p.b,p.D)); return R_r34phys4(r)?r:null; },
  w:(x,p)=>W_r34phys4(qm(x,Q(p.b,p.D)),[['the ratio is turned over',qm(x,Q(p.D,p.b))],['earthing is taken to draw the whole charge',x],['the distance is taken in metres and the radius in centimetres',qm(x,Q(p.b*100,p.D))],['the first ball’s radius is used, twice the second’s',qm(x,Q(2*p.b,p.D))]]),
  ln:(x,p,r)=>'Q₁/D + Q₂/b = 0: |Q₂| = '+qs(x)+' · '+p.b+'/'+p.D+' = '+r});
/* inside-outside: the inside part a = (Z₀ + X₀)/3, readings taken as sizes, both the earth's way */
nl('34·phys4.inside',{cite:'the inside-outside technique',mk:()=>({X:pick([15,20,30,40])}),
  say:(p,x,nm)=>'a planet’s field points down at its north pole with size '+nm+' microteslas and north at its equator with size '+p.X+'; give the size of the part from inside, a = (Z₀ + X₀)/3, in microteslas',
  f:(x,p)=>{ const n=wh(x); if(!n||n<p.X||n>2*p.X+60) return null; const r=Q(n+p.X,3); return R_r34phys4(r)?r:null; },
  w:(x,p)=>W_r34phys4(Q(x.p+p.X,3),[['the outside part (2X₀ − Z₀)/3 is given',Q(2*p.X-x.p,3)],['the readings are averaged, halved not divided by three',Q(x.p+p.X,2)],['the pole reading alone is taken',x],['the readings are added and not divided',Q(x.p+p.X)]]),
  ln:(x,p,r)=>'a = ('+qs(x)+' + '+p.X+')/3 = '+r});
sd('34·phys4.reads','34·phys4','tangents, charges and readings',()=>pick([pick([1,2,3,Q(1,2),Q(3,4)]),pick([4,6,10,12,20,30]),pick([40,45,50,60])]));
//@st
const OK_r34phys4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; const f=v.p/v.q; if(!isFinite(f)) return false;
  for(const E of [-9,-6,-3,0,3,6,9]){ const t=f*Math.pow(10,-E); if(t>=1&&t<1000&&Math.abs(t*10-Math.round(t*10))<1e-7) return true; } return false; };
const V_r34phys4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r34phys4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* mirror: a charge D from the centre of an earthed ball of radius a has its mirror point a²/D from the centre */
const BW_r34phys4=(x,a)=>V_r34phys4(qd(Q(a*a),x),[[qd(qm(x,x),Q(a)),'the flip is turned over, D² over a'],[qa(Q(2*a),qn(x)),'the mirror point is put as far inside the skin as the charge is outside, as for a flat sheet'],[qd(Q(a*a),qa(x,Q(-a))),'the distance from the skin is used, not from the centre'],[qd(Q(a),x),'the radius is not squared']]);
T('34·phys4.ball','34·phys4','centimetres','centimetres','the mirror technique',
  (q,c)=>{ const a=pk([5,10,20].filter(a=>qf(q.v)>a&&qf(q.v)<=400&&OK_r34phys4(qd(Q(a*a),q.v))&&BW_r34phys4(q.v,a).length===3)); return a?{a}:null; },
  p=>'that is how far a small charged bead sits from the centre of an earthed metal ball of radius '+p.a+' cm; the pretend charge that gives the ball’s skin potential 0 sits on the line to the bead at the radius squared over that distance from the centre: find that distance in centimetres',
  (p,x)=>qd(Q(p.a*p.a),x),
  (p,x)=>BW_r34phys4(x,p.a));
/* weighting: the pulse lasts while the electron crosses, gap over speed */
const PV_r34phys4=[{s:'one million',k:Q(1)},{s:'two million',k:Q(1,2)},{s:'half a million',k:Q(2)}];
const PW_r34phys4=(x,p)=>{ const t=qm(x,p.k); return V_r34phys4(t,[[qm(t,Q(2)),'the electron is taken to cross at half its speed, as if starting from rest'],[qm(t,Q(1000)),'the millimetres are taken as metres'],[qm(t,Q(10)),'the millimetres are read as centimetres'],[qd(t,Q(10)),'the gap is taken in tenths of a millimetre']]); };
T('34·phys4.pulse','34·phys4','millimetres','nanoseconds','the weighting technique',
  q=>{ const m=pk(PV_r34phys4.filter(p=>OK_r34phys4(qm(q.v,p.k))&&qf(q.v)<=100&&PW_r34phys4(q.v,p).length===3)); return m?{s:m.s,k:m.k}:null; },
  p=>'that is the gap between the flat plates of a vacuum tube; an electron crosses it at a steady '+p.s+' metres a second, and the meter shows current the whole time it moves, not a click when it lands: find how long the pulse lasts in nanoseconds',
  (p,x)=>qm(x,p.k),
  (p,x)=>PW_r34phys4(x,p));
//@src
S('34·phys4.s_bead','34·phys4','centimetres','a bead near a ball',()=>{ const n=pk([10,20,25,40,50]), w=pk(WHO); return {v:Q(n),story:w+' hangs a small charged bead near an earthed metal ball at '+AT()+': it is '+n+' cm from the ball’s centre.'}; });
S('34·phys4.s_gap','34·phys4','millimetres','a gap in a vacuum tube',()=>{ const n=pk([1,2,3,5]), w=pk(WHO); return {v:Q(n),story:w+' measures the gap between the plates of a vacuum tube at '+AT()+': '+n+' mm.'}; });
