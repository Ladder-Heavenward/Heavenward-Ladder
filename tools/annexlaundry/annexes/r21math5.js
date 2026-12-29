/* 21·math5 How Do Slices Give a Volume? (geometry, rung 21). Techniques: cut-cone, ball-cut, square-slice, spun-skin, balance-path,
   thickening. Numbers only from the page: a solid whose slices shrink toward a point, ends A₁ and A₂ a height h apart, holds
   h(A₁ + √(A₁A₂) + A₂)/3 (square ends a and b: h(a² + ab + b²)/3); the slant of a cut cone is the long side of a right triangle on its
   height and the difference of its end radii (12 and 5: 13); two round beams of radius r crossed square share 16r³/3; a wedge cut
   through a diameter of a beam's end to height h holds 2r²h/3; a box's thickening grows at first by its surface, 2(ab + bc + ca).
   A cubic centimetre is a millilitre. Sizes other than the page's are made-up cases.
   No link: the ball-cut technique's cap πt²(3R − t)/3 and ring πh³/6, the spun-skin 2πR × height and the balance-path 2πY·A
   all carry π; a round cut cone's own volume and side carry π too. */
//@nl
const W3_r21math5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* cut-cone: the slant of a round cut cone is the long side of the right triangle on its height and the difference of its end radii */
const D_r21math5=x=>{ const h=wh(x); if(!h||h<3||h>60) return null; for(let d=1;d<=60;d++){ if(d===h) continue; const s=Math.round(Math.sqrt(h*h+d*d)); if(s*s===h*h+d*d) return d; } return null; };
nl('21·math5.slant',{cite:'the cut-cone technique',mk:()=>({}),
  say:(p,x,nm)=>'a round cone with its top cut off stands '+nm+' cm high, and its end radii differ by '+D_r21math5(x)+' cm; give its slant, the length of its side from rim to rim, in cm',
  f:(x,p)=>{ const d=D_r21math5(x); if(!d) return null; const h=wh(x); return Q(Math.round(Math.sqrt(h*h+d*d))); },
  w:(x,p)=>{ const h=wh(x), d=D_r21math5(x); if(!d) return []; return W3_r21math5(Q(Math.round(Math.sqrt(h*h+d*d))),[['the height and the difference are added',h+d],['the height is taken as the slant',h],['the squares are added but not rooted',h*h+d*d],['the difference of the squares is rooted',Number.isInteger(Math.sqrt(Math.abs(h*h-d*d)))?Math.sqrt(Math.abs(h*h-d*d)):null],['the difference is doubled and added, as if both ends counted',h+2*d]]); },
  ln:(x,p,r)=>'s = √('+qs(x)+'² + '+D_r21math5(x)+'²) = '+r});
/* thickening: a box's thickened volume grows at first by its surface, the slope at 0 being 2(ab + bc + ca) */
nl('21·math5.box',{cite:'the thickening technique',mk:()=>pick([{b:1,c:2},{b:2,c:3},{b:1,c:1},{b:2,c:2},{b:3,c:4},{b:1,c:3}]),
  say:(p,x,nm)=>'a box '+nm+' by '+p.b+' by '+p.c+' cm is wrapped in a layer of thickness r all round; give the slope of the thickened volume at r = 0, in square cm',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qm(Q(2),qa(qm(x,Q(p.b+p.c)),Q(p.b*p.c))); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W3_r21math5(qm(Q(2),qa(qm(x,Q(p.b+p.c)),Q(p.b*p.c))),[['each pair of faces is counted once',qa(qm(x,Q(p.b+p.c)),Q(p.b*p.c))],['the box’s volume is given',qm(x,Q(p.b*p.c))],['the twelve edges’ lengths are added, as if the beams on them came first',qm(Q(4),qa(x,Q(p.b+p.c)))]]),
  ln:(x,p,r)=>'2('+qs(x)+' · '+p.b+' + '+p.b+' · '+p.c+' + '+p.c+' · '+qs(x)+') = '+r});
sd('21·math5.counts','21·math5','heights and box sides',()=>pick([pick([4,8,12,15,16,24,40]),pick([1,2,3,4,5,6])]));
//@st
const OK_r21math5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={metres:[-9,3],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21math5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21math5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21math5=a=>a.p/a.q;
/* cut-cone: a pyramid with its top cut off, square ends a and b cm a side, h cm high, holds h(a² + ab + b²)/3 */
T('21·math5.frustum','21·math5','centimetres','millilitres','the cut-cone technique',
  q=>{ const c=pk([[2,4],[3,6],[4,6],[3,4],[5,10],[6,9],[10,20]].filter(([a,b])=>{ const v=qm(q.v,Q(a*a+a*b+b*b,3)); return F_r21math5(q.v)<=100&&OK_r21math5(v,'millilitres'); })); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the height of a pyramid with its top cut off, its square ends '+p.a+' cm and '+p.b+' cm a side; its slices shrink toward the lost point, so it holds the height times the two end areas and the root of their product, over 3, and a cubic centimetre is a millilitre: find what it holds in millilitres',
  (p,x)=>qm(x,Q(p.a*p.a+p.a*p.b+p.b*p.b,3)),
  (p,x)=>V_r21math5(qm(x,Q(p.a*p.a+p.a*p.b+p.b*p.b,3)),'millilitres',[[qm(x,Q(p.a*p.a+p.b*p.b,2)),'the height is multiplied by the average of the two ends'],[qm(x,Q(p.a*p.a+p.a*p.b+p.b*p.b)),'the sum is not divided by 3'],[qm(x,Q(p.a*p.a+p.b*p.b,3)),'the middle term, the root of the ends’ product, is left out'],[qm(x,Q(p.b*p.b,3)),'only the larger end is used, as for a whole pyramid']]));
/* square-slice: two round beams of radius r crossed square, axes level and meeting, share 16r³/3 */
T('21·math5.beams','21·math5','centimetres','millilitres','the square-slice technique',
  (q,c)=>{ const v=qm(qm(qm(q.v,q.v),q.v),Q(16,3)); return F_r21math5(q.v)<=60&&OK_r21math5(v,'millilitres')?{}:null; },
  ()=>'that is the radius of two round beams crossed at right angles, their axes level and meeting; sliced level, the wood they share has square slices, 4 times the radius squared less the height squared, and adds to 16/3 of the radius cubed, with no π, and a cubic centimetre is a millilitre: find that shared wood in millilitres',
  (p,x)=>qm(qm(qm(x,x),x),Q(16,3)),
  (p,x)=>V_r21math5(qm(qm(qm(x,x),x),Q(16,3)),'millilitres',[[qm(qm(qm(x,x),x),Q(16)),'the 3 from the integral is lost'],[qm(qm(qm(x,x),x),Q(4,3)),'the half chord is used for the square’s side, not the whole chord'],[qm(qm(qm(x,x),x),Q(8)),'the shared wood is taken as the whole cube round it'],[qm(qm(x,x),Q(16,3)),'the radius is squared, not cubed']]));
/* square-slice: a wedge cut through a diameter of a beam's end, climbing to height h at the far edge, holds 2r²h/3 */
T('21·math5.wedge','21·math5','centimetres','millilitres','the square-slice technique',
  (q,c)=>{ const h=pk([3,6,9,10,12,15,20,30].filter(h=>{ const v=qm(qm(q.v,q.v),Q(2*h,3)); return F_r21math5(q.v)<=50&&OK_r21math5(v,'millilitres'); })); return h?{h}:null; },
  p=>'that is the radius of a round beam, and a slanted cut through a diameter of its end climbs its side to '+p.h+' cm at the far edge; sliced square to that diameter, each slice is a right triangle, and the wedge holds two thirds of the radius squared times that height, with no π: find the wedge in millilitres, a cubic centimetre being a millilitre',
  (p,x)=>qm(qm(x,x),Q(2*p.h,3)),
  (p,x)=>V_r21math5(qm(qm(x,x),Q(2*p.h,3)),'millilitres',[[qm(qm(x,x),Q(4*p.h,3)),'each triangle slice is not halved'],[qm(qm(x,x),Q(p.h,3)),'only one side of the diameter is counted'],[qm(qm(x,x),Q(p.h)),'the slices are taken as rectangles of half height, the 2/3 lost'],[qm(x,Q(2*p.h,3)),'the radius is not squared']]));
//@src
S('21·math5.s_beam','21·math5','centimetres','a round beam',()=>{ const n=pk([3,6,9,12,15]), w=pk(WHO); return {v:Q(n),story:w+' measures a round timber beam at '+AT()+': its radius is '+n+' cm.'}; });
S('21·math5.s_bin','21·math5','centimetres','a cut pyramid',()=>{ const n=pk([6,9,12,15,30]), w=pk(WHO); return {v:Q(n),story:w+' measures a stone planter shaped as a pyramid with its top cut off at '+AT()+': it stands '+n+' cm high.'}; });
