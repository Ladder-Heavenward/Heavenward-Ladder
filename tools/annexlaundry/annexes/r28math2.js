/* 28·math2 How Do You Turn a Hard Optimisation Into a Bowl? (mathematics, rung 28). Techniques: log-bowl, slope-swap, gap-swap,
   touching-ceiling, small-bowl.
   Numbers from the page: the lidless bin xy + 2xz + 2yz under xyz = 32 litres, least sheet 48 square decimetres at 4 × 4 × 2
   (in general a box 2s by 2s by s holds 4s³ and takes 12s² of sheet); cost q², profit p²/4, amount p/2; the drift cost |x| and the
   driver cost (x − 3)²/2, whose gap swap is y²/2 + 3y read at −y; friends at 0, 1 and 5 km, the meeting point 3 → 2.25.
   The bins other than 32 litres are made-up cases.
   No link: the small-bowl technique steps a point and a price together through a run of small problems, with roots in its answer
   ((2, 1)/√5), so no one amount goes in and comes out exact. */
//@nl
const W_r28math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r28math2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* slope-swap: cost q², price p: best profit p²/4, made at q = p/2 */
nl('28·math2.profit',{cite:'the slope-swap technique',mk:()=>({}),
  say:(p,x,nm)=>'a maker’s cost of q hundred items is q², a bowl, and each hundred sells at a price of '+nm+'; she makes where the cost’s slope 2q equals the price: give her best profit, the slope swap of the cost at that price',
  f:x=>x.p>0?G_r28math2(qd(qm(x,x),Q(4))):null,
  w:x=>W_r28math2(qd(qm(x,x),Q(4)),[['the amount made, p/2, is given instead of the profit',qd(x,Q(2))],['the cost is left out, so the takings are given',qd(qm(x,x),Q(2))],['the cost is added to the takings, not taken off',qd(qm(qm(x,x),Q(3)),Q(4))],['the slope is set to the price without the 2, so q = p and the takings p² are given',qm(x,x)]]),
  ln:(x,p,r)=>'q = p/2, π = p·q − q² = '+qs(x)+'²/2 − '+qs(x)+'²/4 = '+r});
/* gap-swap: the gap swap of (x − c)²/2 is y²/2 + cy */
nl('28·math2.gap',{cite:'the gap-swap technique',mk:()=>({c:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a cost (x − '+p.c+')²/2 is a smooth bowl, so its gap swap, the most of xy less the cost over x, is reached where the slope x − '+p.c+' equals y; give the gap swap at y = '+nm,
  f:(x,p)=>x.p>0?G_r28math2(qa(qd(qm(x,x),Q(2)),qm(x,Q(p.c)))):null,
  w:(x,p)=>W_r28math2(qa(qd(qm(x,x),Q(2)),qm(x,Q(p.c))),[['the centre’s part cy is left out',qd(qm(x,x),Q(2))],['the half is forgotten',qa(qm(x,x),qm(x,Q(p.c)))],['cy is taken off, as for the swap read at −y',qa(qd(qm(x,x),Q(2)),qm(x,Q(-p.c)))],['the centre is added once, not times y',qa(qd(qm(x,x),Q(2)),Q(p.c))],['the cost at x = y + '+p.c+' is given, not the gap',qd(qm(qa(x,Q(p.c)),qa(x,Q(p.c))),Q(2))]]),
  ln:(x,p,r)=>'x = y + '+p.c+': xy − (x − '+p.c+')²/2 = '+qs(x)+'²/2 + '+p.c+' · '+qs(x)+' = '+r});
/* touching-ceiling: one round of the meeting-point rule for friends at 0, 1 and 5, weights 1/d */
const D_r28math2=(a,x)=>{ const d=qa(Q(a),qn(x)); return d.p<0?qn(d):d; };
nl('28·math2.meet',{cite:'the touching-ceiling technique',mk:()=>({}),
  say:(p,x,nm)=>'friends sit at 0, 1 and 5 km along a straight road and the meeting point is now at '+nm+' km; each distance is put under a parabola that touches it there, and the parabolas’ sum is least at the average of the friends’ places weighted by 1 over each current distance: give the next meeting point',
  f:x=>{ if(!(x.p>0)) return null; const ds=[0,1,5].map(a=>D_r28math2(a,x)); if(ds.some(d=>d.p===0)) return null; const w=ds.map(d=>qd(Q(1),d)); const top=qa(qa(qm(Q(0),w[0]),qm(Q(1),w[1])),qm(Q(5),w[2])), bot=qa(qa(w[0],w[1]),w[2]); return G_r28math2(qd(top,bot)); },
  w:x=>{ const ds=[0,1,5].map(a=>D_r28math2(a,x)); if(ds.some(d=>d.p===0)) return []; const w=ds.map(d=>qd(Q(1),d)); const r=qd(qa(w[1],qm(Q(5),w[2])),qa(qa(w[0],w[1]),w[2]));
    return W_r28math2(r,[['the plain average of the friends is taken, with no weights',Q(2)],['the middle friend is given, the end point, not one round',Q(1)],['the meeting point is left where it is',x],['each friend is weighted by the distance, not 1 over it',qd(qa(ds[1],qm(Q(5),ds[2])),qa(qa(ds[0],ds[1]),ds[2]))]]); },
  ln:(x,p,r)=>{ const ds=[0,1,5].map(a=>D_r28math2(a,x)); return 'd = '+ds.map(qs).join(', ')+': (0/'+qs(ds[0])+' + 1/'+qs(ds[1])+' + 5/'+qs(ds[2])+') ÷ (1/'+qs(ds[0])+' + 1/'+qs(ds[1])+' + 1/'+qs(ds[2])+') = '+r; }});
sd('28·math2.counts','28·math2','prices and points on a road',()=>pick([2,3,4,6,8,10,Q(1,2),Q(3,2)]));
//@st
const S4_r28math2=v=>{ const f=qf(v); return f>0&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const D2_r28math2=v=>{ let d=v.q; while(d%2===0) d/=2; while(d%5===0) d/=5; return d===1?String(+(v.p/v.q).toFixed(6)):qs(v); };
/* log-bowl: litres held by a lidless bin to the least sheet, 12s² square decimetres for a box 2s by 2s by s holding 4s³ (not walked back) */
T('28·math2.bin','28·math2','litres','square centimetres','the log-bowl technique',
  (q,c)=>{ const s=[Q(1,2),Q(1),Q(3,2),Q(2),Q(5,2),Q(3),Q(4),Q(5),Q(6)].find(s=>qe(qm(Q(4),qm(s,qm(s,s))),q.v)); if(!s) return null; const A=qm(Q(1200),qm(s,s)); return nice(A)&&S4_r28math2(A)?{s}:null; },
  p=>'that is what a lidless bin of sheet metal must hold, in cubic decimetres; its sheet xy + 2xz + 2yz is the average of 3xy, 6xz and 6yz, at least the cube root of their product, with equality when the three are equal, for a box 2s by 2s by s, here '+D2_r28math2(qm(p.s,Q(2)))+' by '+D2_r28math2(qm(p.s,Q(2)))+' by '+D2_r28math2(p.s)+' dm, which takes 12s² square decimetres of sheet: find that least sheet in square centimetres',
  (p,x)=>qm(Q(1200),qm(p.s,p.s)),
  (p,x)=>[[qm(Q(120),qm(p.s,p.s)),'square decimetres are turned into square centimetres by multiplying by 10, not 100'],[qm(Q(400),qm(p.s,p.s)),'only the base is counted'],[qm(Q(2000),qm(p.s,p.s)),'each side is taken as 2s by 2s, as if the box were a cube on a 2s base']]);
//@src
S('28·math2.s_bin','28·math2','litres','a lidless bin to be folded',()=>{ const n=pk([4,32,32,108,256,500]), w=pk(WHO); return {v:Q(n),story:w+' is to fold a lidless bin from sheet metal at '+AT()+': it must hold '+n+' litres.'}; });
