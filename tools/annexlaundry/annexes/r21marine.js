/* 21·marine How Is a Sail Shaped and Trimmed? (boats and ships, rung 21). Techniques: seam-round, front-round, flow-yarn, twist,
   depth-place. Numbers only from the page: a level 2 m across bowed 0.2 m deep is an arc of radius R with R² = 1² + (R − 0.2)², R = 2.6 m;
   the extra cloth grows as the depth squared (half the depth, a quarter of the extra); the front round less the mast's forward bend is
   the cloth pushed into depth (120 less 60 leaves 60 mm); a stripe's depth and the place of its deepest point as parts in a hundred of its
   chord (0.24 ÷ 2.0 = 12, 0.9 ÷ 2.0 = 45). Other chords, depths, rounds and bends are cases.
   No link: the flow-yarn technique reads yarns, with nothing to compute; the twist technique's felt-wind angles come from arctan and
   are never exact; the arc's own length 2Rθ needs an arcsine, so the extra cloth is linked only through its square law. */
//@nl
const W_r21marine=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* seam-round: making a level k times as deep needs k² times the extra cloth */
nl('21·marine.deeper',{cite:'the seam-round technique',mk:()=>({}),
  say:(p,x,nm)=>'a level of a sail is cut '+nm+' times as deep across the same chord; give the factor by which the extra cloth the curve needs grows',
  f:x=>qpos(x)&&x.p<=12&&x.q<=4&&!qe(x,Q(1))?qm(x,x):null,
  w:x=>W_r21marine(qm(x,x),[['the extra cloth is taken to grow as the depth',x],['the factor is doubled, not squared',qm(x,Q(2))],['the extra is taken to grow as the cube',qm(qm(x,x),x)],['the extra is taken to shrink with depth',qd(Q(1),qm(x,x))]]),
  ln:(x,p,r)=>'extra ∝ depth²: '+qs(x)+'² = '+r});
/* depth-place: a stripe's depth as parts in a hundred of its chord */
nl('21·marine.share',{cite:'the depth-place technique',mk:()=>({c:pick([200,250,300,400,150])}),
  say:(p,x,nm)=>'a stripe across a sail has a chord of '+p.c+' cm and is '+nm+' cm deep at its deepest; give its depth in parts in a hundred of the chord',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.c,4))?qd(qm(x,Q(100)),Q(p.c)):null,
  w:(x,p)=>W_r21marine(qd(qm(x,Q(100)),Q(p.c)),[['the chord is put over the depth',qd(qm(Q(p.c),Q(100)),x)],['the depth is taken against half the chord',qd(qm(x,Q(200)),Q(p.c))],['the depth in centimetres is read as the share',x]]),
  ln:(x,p,r)=>'100 × '+qs(x)+' ÷ '+p.c+' = '+r});
sd('21·marine.counts','21·marine','depth factors and stripe depths',()=>pick([pick([2,3,Q(1,2),Q(3,2),Q(4,3)]),pick([12,15,18,20,24,30,36])]));
//@st
const PR_r21marine=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BS_r21marine={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
const OK_r21marine=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of PR_r21marine){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BS_r21marine[b]) continue; const [lo,hi]=BS_r21marine[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21marine=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21marine(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21marine=a=>a.p/a.q, sub_r21marine=(a,b)=>qa(a,qn(b));
/* seam-round: metres of depth to metres of arc radius, R = ((c/2)² + h²) ÷ (2h) */
T('21·marine.radius','21·marine','metres','metres','the seam-round technique',
  (q,c)=>{ const h=F_r21marine(q.v); if(h<0.05||h>2) return null; const C=pk([2,3,4,5,6,8,10].filter(cc=>h*4<=cc&&OK_r21marine(qd(qa(Q(cc*cc,4),qm(q.v,q.v)),qm(Q(2),q.v)),'metres'))); return C?{c:C}:null; },
  p=>'that is how deep a level of a sail bows across a chord of '+p.c+' m; taken as an arc of a circle, the radius R, R less the depth and half the chord make a right triangle, R² = (half chord)² + (R − depth)²: find R in metres',
  (p,x)=>qd(qa(Q(p.c*p.c,4),qm(x,x)),qm(Q(2),x)),
  (p,x)=>{ const r=qd(qa(Q(p.c*p.c,4),qm(x,x)),qm(Q(2),x)); return V_r21marine(r,'metres',[[qd(Q(p.c*p.c,4),qm(Q(2),x)),'the depth squared is dropped'],[qd(qa(Q(p.c*p.c),qm(x,x)),qm(Q(2),x)),'the whole chord is used where its half belongs'],[qd(qa(Q(p.c*p.c,4),qm(x,x)),x),'the 2 under the line is forgotten'],[qd(sub_r21marine(Q(p.c*p.c,4),qm(x,x)),qm(Q(2),x)),'the depth squared is taken away, not added']]); });
/* seam-round: millimetres of extra cloth at one depth to millimetres at a depth k times as great, × k² */
T('21·marine.cloth','21·marine','millimetres','millimetres','the seam-round technique',
  q=>{ const k=pk([[Q(2),'twice'],[Q(3),'three times'],[Q(1,2),'half'],[Q(3,2),'one and a half times']].filter(([k])=>F_r21marine(qm(q.v,qm(k,k)))<=500&&OK_r21marine(qm(q.v,qm(k,k)),'millimetres'))); return k?{k:k[0],ks:k[1]}:null; },
  p=>'that is the extra cloth, beyond the straight chord, that a curved level of a sail needs at one depth; the extra grows as the square of the depth: find the extra cloth in millimetres for a level cut '+p.ks+' as deep across the same chord',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r21marine(qm(x,qm(p.k,p.k)),'millimetres',[[qm(x,p.k),'the extra is taken to grow as the depth'],[qd(x,qm(p.k,p.k)),'the square is divided, not multiplied'],[qm(x,qm(Q(2),p.k)),'the depth factor is doubled, not squared']]));
/* front-round: millimetres of front round to millimetres pushed into depth, less the mast's forward bend */
T('21·marine.front','21·marine','millimetres','millimetres','the front-round technique',
  (q,c)=>{ const r=F_r21marine(q.v); if(r<20||r>400) return null; const b=pk([10,20,30,40,50,60,80].filter(b=>b<r&&OK_r21marine(sub_r21marine(q.v,Q(b)),'millimetres'))); return b?{b}:null; },
  p=>'that is how far the middle of a mainsail’s front edge is cut out from the straight line between its ends, and the mast it is set on is bent forward '+p.b+' mm at the middle; the mast’s bend takes up some of the round, and the rest is pushed back into the sail as depth: find the cloth pushed into depth in millimetres',
  (p,x)=>sub_r21marine(x,Q(p.b)),
  (p,x)=>V_r21marine(sub_r21marine(x,Q(p.b)),'millimetres',[[qa(x,Q(p.b)),'the bend is added, as if bending made the sail fuller'],[x,'the mast’s bend is left out'],[Q(p.b),'the bend itself is taken as the depth'],[sub_r21marine(x,Q(2*p.b)),'the bend is counted twice']]),{par:1});
/* depth-place: metres of a stripe's chord to metres back of its deepest point, the place share × chord */
T('21·marine.place','21·marine','metres','metres','the depth-place technique',
  q=>{ const c=F_r21marine(q.v); if(c<1/2||c>20) return null; const C=pk([[45,'45'],[40,'40'],[50,'50'],[35,'35']].filter(([n])=>OK_r21marine(qm(q.v,Q(n,100)),'metres'))); return C?{n:C[0]}:null; },
  p=>'that is the chord of a stripe printed across a sail, and photographed from below its deepest point lies '+p.n+' parts in a hundred of the chord back from the front edge: find how far back that is, in metres',
  (p,x)=>qm(x,Q(p.n,100)),
  (p,x)=>V_r21marine(qm(x,Q(p.n,100)),'metres',[[qm(x,Q(100-p.n,100)),'the place is measured from the back edge'],[qd(x,Q(p.n,100)),'the chord is divided by the share'],[qm(x,Q(p.n,10)),'parts in a hundred are read as parts in ten']]));
//@src
S('21·marine.s_sail','21·marine','metres','a level of a sail',()=>{ const n=pk([[Q(1,5),'0.2'],[Q(1,4),'0.25'],[Q(3,10),'0.3'],[Q(2,5),'0.4'],[Q(1,2),'0.5']]), w=pk(WHO); return {v:n[0],story:w+' measures how deep a level of a mainsail bows at '+AT()+': '+n[1]+' m.'}; });
S('21·marine.s_luff','21·marine','millimetres','a sail’s front round',()=>{ const n=pk([80,100,120,150,180]), w=pk(WHO); return {v:Q(n),story:w+' lays out a mainsail’s front edge on the loft floor at '+AT()+': its middle stands '+n+' mm out from the straight line.'}; });
