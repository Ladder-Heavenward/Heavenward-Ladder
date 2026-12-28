/* 20·eng3 How Does a Flat Drawing Fix a Solid? (engineering, rung 20). Techniques: three-view, two-outline, cut-and-square, plan,
   size-once, weld-sign, three-axis, shadow, one-eye, rubbing. Numbers only from the page: a face sloping 3 up over 4 deep, 5 long
   (front view 3 high, top view 4 deep); floor plan at 1 to 50 (4.2 m wall to 8.4 cm, 5.6 cm back to 2.8 m); three holes each within
   0.1 mm, chained 0.3 mm; the one-eye pane 2 m ahead, eye 1.5 m up, x = 2 × 1.5 / (1.5 − z) (rows 0.3, 0.6, 0.9 m to 2.5, 10/3, 5 m).
   Other scales, pane distances and eye heights are made-up cases.
   No link: three-view and two-outline (which coordinates are kept, a yes or no), weld-sign (reading a sign), three-axis (the shrink
   √(2/3) is not rational, and the full-length habit gives the length back unchanged), shadow (the offset equals the stand-out: it
   hands its input back), rubbing (full size: again the input unchanged). */
//@nl
const W3_r20eng3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* size-once: holes sized in a chain, each from the one before and each within t tenths of a mm, put the last hole within n·t tenths of the edge */
nl('20·eng3.chain',{cite:'the size-once technique',mk:()=>({t:pick([1,2,5])}),
  say:(p,x,nm)=>'a plate has '+nm+' holes in a row, each sized from the one before it in a chain, and each size may be out by '+qs(Q(p.t,10))+' mm; give how far, in mm, the last hole may be from where it is drawn, measured from the plate’s left edge',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=30?Q(n*p.t,10):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r20eng3(Q(n*p.t,10),[['each hole is taken as sized from the left edge, so the errors do not add',Q(p.t,10)],['the first hole is taken to sit exactly, so one error is left out',Q((n-1)*p.t,10)],['each error is counted twice, once each way',Q(2*n*p.t,10)]]); },
  ln:(x,p,r)=>'errors add along the chain: '+qs(x)+' × '+qs(Q(p.t,10))+' = '+r});
sd('20·eng3.holes','20·eng3','holes in a row on a plate',()=>pick([2,3,4,5,6,8,10]));
//@st
const V3_r20eng3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* plan: metres in the building to centimetres on a plan drawn at 1 to n */
T('20·eng3.plan','20·eng3','metres','centimetres','the plan technique',
  q=>{ const n=pk([20,50,100].filter(n=>{ const v=qm(q.v,Q(100,n)); return nice(v)&&qf(v)>=0.5&&qf(v)<=80; })); return n?{n}:null; },
  p=>'that is a length in a building drawn on a floor plan at a scale of 1 to '+p.n+', so every length on the paper times '+p.n+' is the length in the building: find the length on the paper in centimetres',
  (p,x)=>qm(x,Q(100,p.n)),
  (p,x)=>V3_r20eng3(qm(x,Q(100,p.n)),[[qm(x,Q(100*p.n)),'the length is multiplied by the scale instead of divided'],[qd(x,Q(p.n)),'the metres are not turned into centimetres'],[qm(x,Q(100)),'the scale is forgotten and the full length drawn'],[qm(x,Q(10,p.n)),'a metre is taken as ten centimetres']]));
/* cut-and-square: a face sloping 3 up over 4 deep shows 3 high in front and 4 deep from above; its true length is 5 */
T('20·eng3.slope','20·eng3','centimetres','centimetres','the cut-and-square technique',
  q=>{ const c=pk([[3,'high in the front view'],[4,'deep in the top view']].filter(c=>nice(qm(q.v,Q(5,c[0])))&&qf(q.v)<=200)); return c?{k:c[0],s:c[1]}:null; },
  p=>'that is how '+p.s+' a slanted face of a bracket shows; the face rises 3 for every 4 of depth, so its slope is 5 for every 3 of rise and every 4 of depth (18a4), and only a view square to it shows it true: find its true length in centimetres',
  (p,x)=>qm(x,Q(5,p.k)),
  (p,x)=>V3_r20eng3(qm(x,Q(5,p.k)),[[x,'the main view is taken to show the face true'],[qm(x,Q(7-p.k,p.k)),'the length is read from the other main view'],[qm(x,Q(7,p.k)),'the rise and the depth are added, not put through the right-triangle rule'],[qm(x,Q(p.k,5)),'the fraction is turned over']]));
/* one-eye: a row z up an imagined pane P ahead of an eye H up lands on the ground P·H/(H − z) from the spot */
T('20·eng3.eye','20·eng3','metres','metres','the one-eye technique',
  (q,c)=>{ const z=qf(q.v); const o=[[2,Q(3,2)],[1,Q(3,2)],[2,Q(2)],[3,Q(2)],[1,Q(2)]].filter(([P,H])=>{ const h=qf(H); if(!(z>0&&z<h)) return null; const v=qd(qm(Q(P),H),qa(H,qm(q.v,Q(-1)))); return nice(v)&&qf(v)<=30; }); const c0=pk(o); return c0?{P:c0[0],H:c0[1]}:null; },
  p=>'that is how high a row of a picture sits on an imagined upright pane '+p.P+' m in front of a marked spot, with the eye '+qs(p.H)+' m above the spot; the row is carried along the ray from the eye down to the ground, and by similar triangles it lands '+p.P+' × '+qs(p.H)+' ÷ ('+qs(p.H)+' − the row’s height) from the spot (18f7): find that distance in metres',
  (p,x)=>qd(qm(Q(p.P),p.H),qa(p.H,qm(x,Q(-1)))),
  (p,x)=>{ const d=qa(p.H,qm(x,Q(-1))); return V3_r20eng3(qd(qm(Q(p.P),p.H),d),[[qd(qm(Q(p.P),p.H),x),'the row’s own height is used where the drop below the eye belongs'],[qd(qm(Q(p.P),p.H),qa(p.H,x)),'the row’s height is added to the eye’s, not taken from it'],[qd(qm(Q(p.P),d),p.H),'the fraction is turned over, so the rows crowd in instead of spreading'],[qa(Q(p.P),x),'the row’s height is added to the pane’s distance']]); });
//@src
S('20·eng3.s_wall','20·eng3','metres','a wall for a floor plan',()=>{ const n=pk([Q(3),Q(4),Q(5),Q(6),Q(21,5),Q(9,2),Q(5,2)]), w=pk(WHO); return {v:n,story:w+' measures a wall of a flat at '+AT()+' to draw a plan: it is '+qs(n).replace('21/5','4.2').replace('9/2','4.5').replace('5/2','2.5')+' metres long.'}; });
S('20·eng3.s_row','20·eng3','metres','a row of a pavement picture',()=>{ const n=pk([[Q(3,10),'0.3'],[Q(3,5),'0.6'],[Q(9,10),'0.9'],[Q(1,2),'0.5'],[Q(1),'1']]), w=pk(WHO); return {v:n[0],story:w+' rules a row of a pavement picture at '+AT()+' on an imagined upright pane: the row is '+n[1]+' metres up.'}; });
