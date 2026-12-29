/* 21·math2 How Can Cutting and Sweeping Find an Area? (geometry, rung 21). Techniques: cap, arc-figure, crescent, alternate-slice,
   sweep, rod, balance-cut. Numbers only from the page: a cap's chord c and rise s fix its radius, r = c²/(8s) + s/2; the crescents on a
   right triangle's legs add to the triangle, ½ab; a cut through the centroid meets AB at u and AC at v with 1/u + 1/v = 3 and leaves at
   least 4/9 on each side (at most 5/9). Chords, rises, legs and fields are made-up cases.
   No link: the cap's own area ½r²(θ − sin θ), the arc-figure's slices and edges, the alternate slices' half disc πR²/2, the sweep's
   πh² and the rod's πab all carry π. */
//@nl
const W3_r21math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* balance-cut: a cut through the centroid meets one side at u of its length from the corner and the other at v, with 1/u + 1/v = 3 */
nl('21·math2.meet',{cite:'the balance-cut technique',mk:()=>({}),
  say:(p,x,nm)=>'a straight cut through a triangle’s centroid meets one side from a corner '+nm+' twelfths of the way along it, between 6 and 12; give how far along the other side from that corner it meets, as a share of that side',
  f:x=>{ const n=wh(x); if(!n||n<6||n>12) return null; const r=Q(n,3*n-12); return r.q<=12&&r.p<=999?r:null; },
  w:x=>{ const n=wh(x); return W3_r21math2(Q(n,3*n-12),[['the cut is taken as parallel to the far side, the same share on both',Q(n,12)],['the shares themselves, not their reciprocals, are taken to add to 3',Q(36-n,12)],['only the second reciprocal is set to 3 less the first share',Q(12,36-n)]]); },
  ln:(x,p,r)=>'1/v = 3 − 12/'+qs(x)+', v = '+r});
sd('21·math2.counts','21·math2','twelfths along a side',()=>pick([6,8,9,10,12]));
//@st
const OK_r21math2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={metres:[-9,3]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21math2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21math2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21math2=a=>a.p/a.q;
/* cap: a cap's chord and rise fix the circle's radius, r = c²/(8s) + s/2 */
T('21·math2.cap','21·math2','metres','metres','the cap technique',
  (q,c)=>{ const s=pk([[Q(1,2),'0.5'],[Q(1),'1'],[Q(2),'2'],[Q(3),'3'],[Q(4),'4']].filter(([s])=>{ const v=qa(qd(qm(q.v,q.v),qm(s,Q(8))),qd(s,Q(2))); return F_r21math2(q.v)>=0.5&&F_r21math2(q.v)<=80&&OK_r21math2(v,'metres'); })); return s?{s:s[0],ss:s[1]}:null; },
  p=>'that is a chord of a circle, and the cap it cuts off rises '+p.ss+' m at the chord’s middle; the right triangle from the centre to the chord’s middle gives the radius as the chord squared over 8 times the rise, plus half the rise: find the radius in metres',
  (p,x)=>qa(qd(qm(x,x),qm(p.s,Q(8))),qd(p.s,Q(2))),
  (p,x)=>V_r21math2(qa(qd(qm(x,x),qm(p.s,Q(8))),qd(p.s,Q(2))),'metres',[[qd(qm(x,x),qm(p.s,Q(8))),'the half rise is left out'],[qa(qd(qm(x,x),qm(p.s,Q(2))),qd(p.s,Q(2))),'the whole chord is used, not half of it'],[qa(qd(x,Q(2)),p.s),'the half chord and the rise are simply added']]));
/* crescent: the two crescents on a right triangle's legs have the triangle's area, half the product of the legs */
T('21·math2.crescent','21·math2','metres','square metres','the crescent technique',
  q=>{ const b=pk([2,3,4,5,6,8,10,12].filter(b=>{ const v=qm(q.v,Q(b,2)); return F_r21math2(q.v)<=200&&v.q<=4&&F_r21math2(v)<=5000; })); return b?{b}:null; },
  p=>'that is one leg of a right triangle whose other leg is '+p.b+' m, with a half disc drawn outward on each leg and cut by the circle through the three corners; the two crescents left have the triangle’s area, with no π: find their area together in square metres',
  (p,x)=>qm(x,Q(p.b,2)),
  (p,x)=>{ const r=qm(x,Q(p.b,2)), o=[]; [[qm(x,Q(p.b)),'the half is lost from the triangle’s area'],[qm(x,Q(p.b,4)),'one crescent is given, as if the legs were equal'],[qd(qm(x,x),Q(2)),'both legs are taken as the one given']].forEach(([v,why])=>{ if(v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
/* balance-cut: every straight cut through a triangle's centroid leaves at least 4/9 of its area on each side */
T('21·math2.least','21·math2','square metres','square metres','the balance-cut technique',
  q=>{ const v=qm(q.v,Q(4,9)); return v.q<=4&&F_r21math2(v)>=1&&F_r21math2(v)<=50000?{}:null; },
  ()=>'that is the area of a triangular plot cut by a straight line through its centroid, where the three medians meet; whichever way the line runs, the smaller side holds at least four ninths of the plot: find that least area in square metres',
  (p,x)=>qm(x,Q(4,9)),
  (p,x)=>{ const r=qm(x,Q(4,9)), o=[]; [[qm(x,Q(1,2)),'the cut is taken to halve the plot, as a median does'],[qm(x,Q(5,9)),'the most the larger side can hold is given'],[qm(x,Q(1,3)),'a cut through the centroid is taken to leave a third']].forEach(([v,why])=>{ if(v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
//@src
S('21·math2.s_chord','21·math2','metres','the span of a round arch',()=>{ const n=pk([2,4,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' measures the span of an arch cut from a circle at '+AT()+': '+n+' m straight across.'}; });
S('21·math2.s_field','21·math2','square metres','a triangular plot',()=>{ const n=pk([900,1800,2700,3600,4500,8100]), w=pk(WHO); return {v:Q(n),story:w+' reads the area of a triangular plot of land off a plan at '+AT()+': '+n.toLocaleString('en-US')+' square metres.'}; });
