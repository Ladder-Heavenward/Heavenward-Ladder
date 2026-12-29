/* 21·eng9 How Do Arcs and Wedges Carry Force? (engineering, rung 21). Techniques: line-contact, wedge-angle, angle-ratio, wrapped-wedge.
   Numbers only from the page: δ = R(1 − cos θ), half-width R sin θ; rolling 30 cm on a radius of 20 cm turns 1.5; squeeze L ÷ tan α,
   drag μL ÷ tan α (μ = 0.3, α = π/4: 0.3 L); toggle P = F ÷ (2 tan θ); crank x = r cos θ, slide r sin θ a unit of turn; drum turn
   s ÷ r (0.2 on 0.5: 0.4); eccentric slope e sin θ ÷ R (e = 0.3, slope at most 0.1); tilted plate stroke 2r tan α. Radii, gives,
   leans and tilts are made-up cases, with slants given by their tangents so every answer is exact (half-widths from right triangles
   such as 3-4-5, 5-12-13, 7-24-25, 8-15-17).
   No link: the wedge's hold test (tan α at most μ) and the eccentric's (slope at most μ) are yes-or-no tests. */
//@nl
const W3_r21eng9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* line-contact: the strip's half-width R sin θ = √(2Rδ − δ²) */
const STRIP_r21eng9={5:1,10:2,13:1,17:2,25:1,26:2,50:2};
nl('21·eng9.half',{cite:'the line-contact technique',mk:()=>({}),
  say:(p,x,nm)=>'a curved platen of radius '+nm+' mm presses into packing that gives '+(STRIP_r21eng9[wh(x)]||1)+' mm; give the half-width of the strip it touches, R sin θ where R(1 − cos θ) is the give, in mm',
  f:x=>{ const R=wh(x), d=STRIP_r21eng9[R]; return d?Q(Math.round(Math.sqrt(2*R*d-d*d))):null; },
  w:x=>{ const R=wh(x), d=STRIP_r21eng9[R]; if(!d) return []; const h=Math.round(Math.sqrt(2*R*d-d*d)); return W3_r21eng9(Q(h),[['the give itself is taken as the half-width',Q(d)],['the height of the strip’s edge above the centre, R cos θ, is taken',Q(R-d)],['the whole width of the strip is given',Q(2*h)]]); },
  ln:(x,p,r)=>{ const R=wh(x), d=STRIP_r21eng9[R]; return 'cos θ = 1 − '+d+'/'+R+'; R sin θ = √(2 · '+R+' · '+d+' − '+d+'²) = '+r; }});
/* angle-ratio: a crank's slide moves r sin θ for each unit of turn */
nl('21·eng9.crank',{cite:'the angle-ratio technique',mk:()=>pick([{s:Q(1),c:null,g:'at mid-stroke, θ = π/2'},{s:Q(1,2),c:null,g:'at θ = π/6'},{s:Q(3,5),c:Q(4,5),g:'where sin θ = 3/5'},{s:Q(4,5),c:Q(3,5),g:'where sin θ = 4/5'}]),
  say:(p,x,nm)=>'a crank pin at '+nm+' cm from the shaft drives a slide along x = r cos θ; give how far the slide moves for each unit of turn '+p.g+', in cm',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?qm(x,p.s):null,
  w:(x,p)=>W3_r21eng9(qm(x,p.s),[[p.c?'the cosine is used for the sine':'',p.c?qm(x,p.c):null],['the slide is taken to move evenly, r for each unit of turn',x],['the whole stroke, 2r, is put in for r',qm(x,qm(Q(2),p.s))],['the sine divides instead of multiplies',qd(x,p.s)]]),
  ln:(x,p,r)=>'r sin θ = '+qs(x)+' × '+qs(p.s)+' = '+r});
/* wrapped-wedge: an eccentric's slope e sin θ ÷ R, steepest at sin θ = 1 */
nl('21·eng9.ecc',{cite:'the wrapped-wedge technique',mk:()=>({R:pick([2,3,4,5,6,10])}),
  say:(p,x,nm)=>'an eccentric roller of radius '+p.R+' cm has its axle set '+nm+' cm off its centre; give its slope where it climbs steepest, at sin θ = 1, the rise for each unit of turn over the face’s travel',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.R))?qd(x,Q(p.R)):null,
  w:(x,p)=>W3_r21eng9(qd(x,Q(p.R)),[['the slope is turned over',qd(Q(p.R),x)],['the full throw, twice the offset, is used',qd(qm(x,Q(2)),Q(p.R))],['the diameter is used for the radius',qd(x,Q(2*p.R))]]),
  ln:(x,p,r)=>'e sin θ ÷ R = '+qs(x)+' × 1 ÷ '+p.R+' = '+r});
sd('21·eng9.sizes','21·eng9','radii, reaches and offsets',()=>pick([pick([5,10,13,17,25,26,50]),pick([1,2,3,5,10])]));
//@st
const OK_r21eng9=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||v.p>99999) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u||'')), w0=m?m[1]:'', T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21eng9=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21eng9(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* wedge-angle: the wall is squeezed with the load over tan α, and the drag is μ times that */
T('21·eng9.drag','21·eng9','newtons','newtons','the wedge-angle technique',
  q=>{ if(qf(q.v)>20000) return null; const t=pk([[Q(1),'1 (the slant is π/4)'],[Q(3,4),'3/4'],[Q(1,2),'1/2'],[Q(4,3),'4/3']]), m=pk([[Q(3,10),'0.3'],[Q(1,4),'0.25'],[Q(1,2),'0.5'],[Q(2,5),'0.4']]); const v=qd(qm(q.v,m[0]),t[0]); return OK_r21eng9(v,'newtons')?{t:t[0],ts:t[1],m:m[0],ms:m[1]}:null; },
  p=>'that is the load on a wedge whose face slants from the load’s line at an angle with tangent '+p.ts+'; it squeezes an upright wall with the load over that tangent, and rubs on the wall with a grip share of '+p.ms+': find the drag on the wall, in newtons',
  (p,x)=>qd(qm(x,p.m),p.t),
  (p,x)=>V_r21eng9(qd(qm(x,p.m),p.t),'newtons',[[qm(qm(x,p.m),p.t),'the tangent multiplies instead of divides'],[qd(x,p.t),'the squeeze is given, not the drag'],[qm(x,p.m),'the slant is left out'],[qd(qm(x,p.m),qm(Q(2),p.t)),'the load is taken as shared between two faces']]));
/* angle-ratio: a toggle drives its die with the knee push over twice the tangent of its links' lean */
T('21·eng9.toggle','21·eng9','newtons','newtons','the angle-ratio technique',
  q=>{ if(qf(q.v)>5000) return null; const t=pk([[Q(1,10),'1/10'],[Q(1,20),'1/20'],[Q(1,4),'1/4'],[Q(3,4),'3/4'],[Q(1,5),'1/5'],[Q(1,2),'1/2']].filter(([t])=>OK_r21eng9(qd(q.v,qm(Q(2),t)),'newtons'))); return t?{t:t[0],s:t[1]}:null; },
  p=>'that is the push square to the line at the knee of a toggle whose two links each lean from that line at an angle with tangent '+p.s+'; the die is driven with the knee push over twice that tangent: find the push on the die, in newtons',
  (p,x)=>qd(x,qm(Q(2),p.t)),
  (p,x)=>V_r21eng9(qd(x,qm(Q(2),p.t)),'newtons',[[qm(x,qm(Q(2),p.t)),'the rule is turned upside down, 2F tan θ'],[qd(x,p.t),'the two links are not taken to share the knee push'],[qd(x,Q(2)),'the lean is left out']]));
/* wrapped-wedge: a plate tilted at α drives a piston at reach r through a stroke of 2 r tan α a turn */
T('21·eng9.stroke','21·eng9','millimetres','millimetres','the wrapped-wedge technique',
  q=>{ if(qf(q.v)>500) return null; const t=pk([[Q(1,10),'1/10'],[Q(1,20),'1/20'],[Q(1,4),'1/4'],[Q(3,4),'3/4'],[Q(1,5),'1/5']].filter(([t])=>OK_r21eng9(qm(q.v,qm(Q(2),t)),'millimetres'))); return t?{t:t[0],s:t[1]}:null; },
  p=>'that is the reach from the shaft of a pump piston driven by a plate tilted at an angle with tangent '+p.s+', a wedge wrapped round a circle: find the piston’s stroke in one turn, in millimetres',
  (p,x)=>qm(x,qm(Q(2),p.t)),
  (p,x)=>V_r21eng9(qm(x,qm(Q(2),p.t)),'millimetres',[[qm(x,p.t),'the reach times the tangent is taken once, not twice'],[qd(qm(x,Q(2)),p.t),'the tangent divides instead of multiplies'],[qm(x,qm(Q(4),p.t)),'the way up and the way down are each counted as a stroke']]));
/* line-contact: rolled without sliding, the platen's face travels R times its turn */
T('21·eng9.roll','21·eng9','millimetres','radians','the line-contact technique',
  q=>{ if(qf(q.v)>2000) return null; const R=pk([20,25,40,50,100,200].filter(R=>{ const v=qd(q.v,Q(R)); return OK_r21eng9(v,'radians')&&qf(v)<=6; })); return R?{R}:null; },
  p=>'that is the length a curved platen of radius '+p.R+' mm rolls across the work without sliding, its face travelling the radius times its turn: find its turn, in radians',
  (p,x)=>qd(x,Q(p.R)),
  (p,x)=>V_r21eng9(qd(x,Q(p.R)),'radians',[[qd(Q(p.R),x),'the radius is put over the length'],[qd(x,Q(2*p.R)),'the diameter is used for the radius'],[qd(qm(x,Q(2)),Q(p.R)),'the length is counted on both edges of the strip']]));
//@src
S('21·eng9.s_load','21·eng9','newtons','a wedge damper',()=>{ const n=pk([1000,2000,3000,4000]), w=pk(WHO); return {v:Q(n),story:w+' weighs the load on a trailer’s wedge damper at '+AT()+': '+n.toLocaleString('en-US')+' newtons.'}; });
S('21·eng9.s_forme','21·eng9','millimetres','a forme on a press',()=>{ const n=pk([100,150,200,300,400]), w=pk(WHO); return {v:Q(n),story:w+' measures the forme on a small press at '+AT()+': '+n+' mm long.'}; });
