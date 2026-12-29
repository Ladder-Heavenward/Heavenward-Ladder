/* 21·nav10 How Much Can a Rope Hold? (navigation, rung 21). Techniques: anchor-angle, span, knot-choice, scope, swing. Numbers only
   from the page: separate legs each carry W/(2 cos(θ/2)), W at 120°; a load W at the middle of a span L with sag s pulls each half
   with W/(2 sin α), tan α = 2s/L, close to WL/(4s) for a small sag, so halving the sag doubles the pull; a knot keeps 0.5 to 0.8 of a
   rope's strength (10 kN: 5 to 8); depth from bow to seabed at the highest water, 6 + 1 + 1 = 8 m, cable = scope × depth (5: 40 m),
   the share of the pull that lifts the anchor is 1 over the scope; swing radius = √(cable² − depth²) + the boat's length (10 m).
   Leg leans with cosines 4/5 or 3/5, spans and sags giving tangents 3/4, 5/12 or 7/24, and cables and depths in whole-number right
   triangles are chosen so the trig and the roots come out exact.
   No link: the single sling run round both anchors, 2T cos(45° − θ/4), is exact at no angle the page uses; knot-choice by job is
   words, not amounts. */
//@nl
const W3_r21nav10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21nav10=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* scope: a straight cable meets the seabed at an angle whose sine is one over the scope, the share of its pull that lifts the anchor */
nl('21·nav10.lift',{cite:'the scope technique',mk:()=>({}),
  say:(p,x,nm)=>'an anchor cable is let out at a scope of '+nm+' and runs straight from the bow to the anchor; give the share of its pull that lifts the anchor',
  f:x=>{ if(!(x.p>0)||!(x.q>=1)||x.p<=x.q) return null; const r=qi(x); return ok_r21nav10(r)?r:null; },
  w:x=>W3_r21nav10(qi(x),[['the scope itself is given',x],['the part along the seabed is taken as one less the lifting part',qa(Q(1),qn(qi(x)))],['the sine is squared',qi(qm(x,x))]]),
  ln:(x,p,r)=>'sin β = 1 ÷ '+qs(x)+' = '+r});
/* span: for a small sag the pull is close to WL/(4s), so it goes as one over the sag */
nl('21·nav10.sag',{cite:'the span technique',mk:()=>pick([{k:Q(1,2),ks:'halved'},{k:Q(2),ks:'doubled'},{k:Q(1,3),ks:'cut to a third'},{k:Q(3,2),ks:'made one and a half times as deep'}]),
  say:(p,x,nm)=>'a load at the middle of a nearly level rope pulls it with '+nm+' kilonewtons; the sag is '+p.ks+', the load and span the same: give the new pull in kilonewtons',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(x,p.k); return ok_r21nav10(r)?r:null; },
  w:(x,p)=>W3_r21nav10(qd(x,p.k),[['the pull is taken to grow with the sag',qm(x,p.k)],['the pull is taken to be the load’s alone, whatever the sag',x],['the sag is squared',qd(x,qm(p.k,p.k))]]),
  ln:(x,p,r)=>'pull goes as 1/s: '+qs(x)+' ÷ '+qs(p.k)+' = '+r});
sd('21·nav10.counts','21·nav10','scopes and pulls',()=>pick([pick([3,4,5,6,7]),pick([2,4,6,8,12])]));
//@st
const OK_r21nav10=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav10=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav10(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav10=a=>a.p/a.q, isq_r21nav10=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* anchor-angle: the load on a two-leg anchor to the pull on each anchor, W/(2 cos(θ/2)) */
T('21·nav10.anchor','21·nav10','kilonewtons','kilonewtons','the anchor-angle technique',
  q=>{ const c=pk([[Q(1,2),'an angle of 120° between them'],[Q(4,5),'each leg leaning from upright by an angle whose cosine is 4/5'],[Q(3,5),'each leg leaning from upright by an angle whose cosine is 3/5']].filter(([c])=>F_r21nav10(q.v)<=100&&OK_r21nav10(qd(q.v,qm(Q(2),c)),'kilonewtons'))); return c?{c:c[0],cs:c[1]}:null; },
  p=>'that is the load on a ring held by two separate sling legs from two anchors, with '+p.cs+'; the legs’ up parts carry the load, each its pull times the cosine of its lean: find the pull on each anchor in kilonewtons',
  (p,x)=>qd(x,qm(Q(2),p.c)),
  (p,x)=>V_r21nav10(qd(x,qm(Q(2),p.c)),'kilonewtons',[[qd(x,Q(2)),'the angle is left out, so each anchor takes half'],[qm(x,qd(p.c,Q(2))),'the half load is multiplied by the cosine, not divided'],[qd(x,p.c),'the load is not shared between the two legs'],[qd(x,qm(Q(4),p.c)),'the load is halved twice']]));
/* span: a load at the middle of a span to the pull in each half, W/(2 sin α) with tan α = 2s/L */
T('21·nav10.span','21·nav10','newtons','newtons','the span technique',
  q=>{ const c=pk([[8,3,'3',Q(3,5),Q(4,5),Q(3,4)],[12,Q(5,2),'2.5',Q(5,13),Q(12,13),Q(5,12)],[24,5,'5',Q(5,13),Q(12,13),Q(5,12)],[48,7,'7',Q(7,25),Q(24,25),Q(7,24)]].filter(c=>F_r21nav10(q.v)>=50&&F_r21nav10(q.v)<=5000&&OK_r21nav10(qd(q.v,qm(Q(2),c[3])),'newtons'))); return c?{L:c[0],ss:c[2],s:c[3],c:c[4],t:c[5]}:null; },
  p=>'that is a load hung at the middle of a rope strung across a gap of '+p.L+' m, sagging '+p.ss+' m; each half leans down at α with tan α = 2s/L, and the two halves’ up parts carry the load: find the pull in each half, in newtons',
  (p,x)=>qd(x,qm(Q(2),p.s)),
  (p,x)=>V_r21nav10(qd(x,qm(Q(2),p.s)),'newtons',[[qd(x,qm(Q(2),p.t)),'the small-sag shortcut WL/(4s), the tangent for the sine, is used on a deep sag'],[qd(x,qm(Q(2),p.c)),'the cosine is used in place of the sine'],[qd(x,Q(2)),'the slant is left out, so each half takes half the load'],[qd(x,p.s),'the load is not shared between the halves']]));
/* knot-choice: a rope's straight strength to its knotted strength, the knot's kept share times it */
T('21·nav10.knot','21·nav10','kilonewtons','kilonewtons','the knot-choice technique',
  q=>{ const s=pk([[Q(1,2),'1/2'],[Q(3,5),'3/5'],[Q(7,10),'7/10'],[Q(4,5),'4/5']].filter(([s])=>F_r21nav10(q.v)<=200&&OK_r21nav10(qm(q.v,s),'kilonewtons'))); return s?{s:s[0],ss:s[1]}:null; },
  p=>'that is the strength of a straight rope, which is then tied with a knot that keeps '+p.ss+' of it, its sharpest bend under load setting the limit: find the knotted rope’s rating in kilonewtons',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r21nav10(qm(x,p.s),'kilonewtons',[[x,'the knotted rope is rated at its straight strength'],[qd(x,p.s),'the strength is divided by the kept share'],[qm(x,qa(Q(1),qm(p.s,Q(-1)))),'the share lost is taken as the share kept'],[qm(x,qm(p.s,p.s)),'the kept share is taken twice']]));
/* scope: the water's depth to the cable to let out, (depth + bow's height + tide's rise) × scope */
T('21·nav10.scope','21·nav10','metres','metres','the scope technique',
  (q,c)=>{ const m=pk([[1,1,5],[1,2,5],[Q(3,2),1,6],[1,1,7],[2,1,5],[Q(1,2),Q(3,2),6]].filter(([b,t,s])=>F_r21nav10(q.v)>=2&&F_r21nav10(q.v)<=30&&OK_r21nav10(qm(qa(q.v,qa(Q(b),Q(t))),Q(s)),'metres'))); return m?{b:Q(m[0]),t:Q(m[1]),s:m[2]}:null; },
  p=>'that is the depth of water where a boat anchors, its bow '+qs(p.b)+' m above the water and the tide to rise '+qs(p.t)+' m before it leaves; the cable is a scope of '+p.s+' times the depth from the bow to the seabed at the highest water: find the cable to let out, in metres',
  (p,x)=>qm(qa(x,qa(p.b,p.t)),Q(p.s)),
  (p,x)=>V_r21nav10(qm(qa(x,qa(p.b,p.t)),Q(p.s)),'metres',[[qm(x,Q(p.s)),'the depth is counted from the water’s surface, at the water now'],[qm(qa(x,p.b),Q(p.s)),'the tide is forgotten'],[qm(qa(x,p.t),Q(p.s)),'the bow’s height is forgotten'],[qa(qm(x,Q(p.s)),qa(p.b,p.t)),'only the water is multiplied by the scope']]),{par:1});
/* swing: the cable to the swing radius, √(cable² − depth²) plus the boat's length, the depth taken at the lowest water */
T('21·nav10.swing','21·nav10','metres','metres','the swing technique',
  (q,c)=>{ const n=wh_r21nav10(q.v); if(!n||n<10||n>150) return null; const ds=[]; for(let d=2;3*d<=n;d++){ const r=isq_r21nav10(n*n-d*d); if(r) ds.push([d,r]); } const d=pk(ds), L=pk([8,10,12]); return d?{d:d[0],r:d[1],L}:null; },
  p=>'that is the cable let out by a boat '+p.L+' m long, anchored where the water from bow to seabed is '+p.d+' m at the lowest tide; the cable, the depth and the level reach make a right triangle, and the boat lies beyond the cable’s end: find the radius of the circle it swings in, in metres',
  (p,x)=>Q(p.r+p.L),
  (p,x)=>V_r21nav10(Q(p.r+p.L),'metres',[[qa(x,Q(p.L)),'the swing radius is taken as the cable’s length, plus the boat'],[Q(p.r),'the boat’s own length is left out'],[Q(x.p-p.d+p.L),'the depth is taken straight off the cable'],[x,'the swing radius is taken as the cable’s length']]),{par:1});
const wh_r21nav10=a=>a&&a.q===1&&a.p>0?a.p:null;
//@src
S('21·nav10.s_rope','21·nav10','kilonewtons','a rope’s strength',()=>{ const n=pk([4,6,8,10,12,20]), w=pk(WHO); return {v:Q(n),story:w+' reads a new rope’s straight strength off its label at '+AT()+': '+n+' kilonewtons.'}; });
S('21·nav10.s_depth','21·nav10','metres','water at an anchorage',()=>{ const n=pk([3,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' reads the depth on the sounder before anchoring at '+AT()+': '+n+' m of water.'}; });
