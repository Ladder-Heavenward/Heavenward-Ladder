/* 42·comp7 How Do You Draw and Colour a Network Neatly? (computing). Techniques: spring, pinned-mean, layer, arc, up-right,
   turn-count, first-free, most-crowded. Numbers only from the page: pull d²/ℓ and push ℓ²/d, balanced at d = ℓ; a cube pinned at
   (−3, −3) to (3, 3) with its inner square at (−1, −1), a third; a stand-in dot on each layer a long link passes; left quarter turns
   less right = 4 round a face; some gap at a dot of d links is at most a full turn over d; colours at most the most links plus one.
   No unit on the page: number links only.
   No link: arc and up-right test orders and crossings, not amounts; most-crowded picks the next dot, and on a two-sided graph its
   answer is always two. */
//@nl
const W_r42comp7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* spring: the pull along a link is d²/ℓ */
nl('42·comp7.pull',{cite:'the spring technique',mk:()=>({l:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'in a spring drawing with spring length '+p.l+', two joined dots are '+nm+' apart; give the pull along their link',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(qm(x,x),Q(p.l)); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>W_r42comp7(qd(qm(x,x),Q(p.l)),[['the distance is not squared',qd(x,Q(p.l))],['the push, ℓ²/d, is given instead',qd(Q(p.l*p.l),x)],['the spring length multiplies instead of divides',qm(qm(x,x),Q(p.l))]]),
  ln:(x,p,r)=>'d²/ℓ = '+qs(x)+'² ÷ '+p.l+' = '+r});
/* spring: the push between any two dots is ℓ²/d */
nl('42·comp7.push',{cite:'the spring technique',mk:()=>({l:pick([2,3,4,6])}),
  say:(p,x,nm)=>'in a spring drawing with spring length '+p.l+', two dots are '+nm+' apart; give the push between them',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(Q(p.l*p.l),x); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>W_r42comp7(qd(Q(p.l*p.l),x),[['the spring length is not squared',qd(Q(p.l),x)],['the pull, d²/ℓ, is given instead',qd(qm(x,x),Q(p.l))],['the distance multiplies instead of divides',qm(Q(p.l*p.l),x)]]),
  ln:(x,p,r)=>'ℓ²/d = '+p.l+'² ÷ '+qs(x)+' = '+r});
/* pinned-mean: a cube's face pinned at ±s; each inner corner, the mean of its three neighbours, lands at ±s/3 */
nl('42·comp7.inner',{cite:'the pinned-mean technique',mk:()=>({}),
  say:(p,x,nm)=>'a cube’s corners are drawn flat with one face pinned at the corners of a square whose corners sit '+nm+' across and as far up or down from the middle, and each other corner set at the mean of its three neighbours; give how far across from the middle each inner corner lands',
  f:x=>{ if(!qpos(x)) return null; const v=qd(x,Q(3)); return v.q<=12&&v.p<=999?v:null; },
  w:x=>W_r42comp7(qd(x,Q(3)),[['the inner corner is set halfway to its pinned neighbour',qd(x,Q(2))],['the pinned corner is counted for two of the three neighbours',qm(x,Q(2,3))],['the mean is taken over four, as if a corner had four neighbours',qd(x,Q(4))]]),
  ln:(x,p,r)=>'a = t·A with b + d = 0: t = 1/3, so '+qs(x)+' ÷ 3 = '+r});
/* layer: a link from layer a down to layer b needs a stand-in dot on each layer strictly between */
nl('42·comp7.standin',{cite:'the layer technique',mk:()=>({b:pick([1,1,2,3])}),
  say:(p,x,nm)=>'in a layered drawing a link runs from a dot on layer '+nm+' down to a dot on layer '+p.b+'; give how many stand-in dots it needs',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=p.b+2&&a<=999?Q(a-p.b-1):null; },
  w:(x,p)=>{ const a=wh(x); return W_r42comp7(Q(a-p.b-1),[['the layers are subtracted with no one taken off',a-p.b],['a stand-in is put on the end layers too',a-p.b+1],['the layer number is read as the stand-ins',a],['one stand-in is taken to serve the whole link',1]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.b+' − 1 = '+r});
/* turn-count: once round a face, left quarter turns less right ones is 4 */
nl('42·comp7.turns',{cite:'the turn-count technique',mk:()=>({}),
  say:(p,x,nm)=>'going once round a face of a drawing along grid lines, the wires make '+nm+' right quarter turns, counting turns at dots and bends; give the left quarter turns',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n+4<=999?Q(n+4):null; },
  w:x=>{ const n=wh(x); return W_r42comp7(Q(n+4),[['left and right are taken to balance',n],['the full turn is counted as two quarter turns',n+2],['the full turn is taken off, not added',n-4],['the full turn is counted as 360',n+360]]); },
  ln:(x,p,r)=>'left − right = 4: '+qs(x)+' + 4 = '+r});
/* turn-count: at a dot with d links, some gap between neighbouring links is at most a full turn over d */
nl('42·comp7.angle',{cite:'the turn-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a dot in a drawing has '+nm+' links; give the largest angle, in degrees, that the narrowest gap between neighbouring links can be',
  f:x=>{ const d=wh(x); if(d===null||d<2||d>60) return null; const v=Q(360,d); return v.q<=12?v:null; },
  w:x=>{ const d=wh(x); return W_r42comp7(Q(360,d),[['a half turn is shared, not a full one',Q(180,d)],['one gap too few is counted',d>2?Q(360,d-1):null],['one gap too many is counted',Q(360,d+1)],['a quarter turn is shared',Q(90,d)]]); },
  ln:(x,p,r)=>'360 ÷ '+qs(x)+' = '+r});
/* first-free: any order uses at most the most links at a dot plus one colours */
nl('42·comp7.colours',{cite:'the first-free technique',mk:()=>({}),
  say:(p,x,nm)=>'in a timetable graph no exam is linked to more than '+nm+' others, and the exams are coloured in any order, each with the first free slot; give the most slots this can use',
  f:x=>{ const d=wh(x); return d!==null&&d>=1&&d<=998?Q(d+1):null; },
  w:x=>{ const d=wh(x); return W_r42comp7(Q(d+1),[['the exam’s own slot is forgotten',d],['two slots beyond the links are counted',d+2],['each link is taken to need two slots',2*d],['the bound for flat graphs is used',6]]); },
  ln:(x,p,r)=>qs(x)+' + 1 = '+r});
sd('42·comp7.counts','42·comp7','distances, layers, turns and links',()=>pick([pick([2,3,4,5,6,8,9,12]),pick([1,2,3,4,5,6]),pick([3,4,5,6,8,10])]));
