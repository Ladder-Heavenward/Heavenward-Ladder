/* 20·math2 What Rules Does a Flat Fold Obey? (mathematics, rung 20). Techniques: angle-rule, count-rule, fold-reading,
   fold-then-cut, doubling, one-fold, fold-mechanism, parallel-fold, turning-ring, unit-count.
   Numbers only from the page: alternate angles add to 180° (100 + 80, 70 + 110); M − V = ±2 (three and one at four creases);
   2 · 3 · 2 = 12 layers, 360/12 = 30° wedges; t·2ⁿ, L/2ⁿ, 0.1 mm paper; one fold off a 40 cm square trades two edges for the
   crease; E = 3F/2 (8 faces 12 units, 20 faces 30). The one-fold station keeps the cut corner to 3-4-5 triangles so the crease is
   exact (the page's 10 and 10 give √200). Folds to reach a thickness use logs only on powers of two.
   No link: fold-reading (marks and arrows, no number), fold-mechanism (one corner checked, a yes or no), parallel-fold (each piece
   equals the other page's distance: it hands its input back), turning-ring (square or not, and six by custom). */
//@nl
const W3_r20math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* angle-rule: at a flat corner of four creases, alternate angles add to 180° */
nl('20·math2.angle',{cite:'the angle-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'at a corner of four creases that folds flat, one angle between creases is '+nm+' degrees; give the angle across from it, the next but one going round',
  f:x=>x.p>0&&x.q===1&&x.p<180&&x.p!==90?Q(180-x.p):null,
  w:x=>W3_r20math2(Q(180-x.p),[['the angles are taken to fill the corner in pairs, so the other is 360° less this one',Q(360-x.p)],['angles across from each other are taken as equal',x],['the other three angles are taken as equal shares of what is left',Q(360-x.p,3)]]),
  ln:(x,p,r)=>'alternate angles add to 180°: 180 − '+qs(x)+' = '+r});
/* count-rule: at a flat corner of n creases, mountains and valleys differ by two */
nl('20·math2.count',{cite:'the count-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'a corner of '+nm+' creases folds flat, with more valleys than mountains seen from the coloured side; give how many creases are mountains',
  f:x=>{ const n=wh(x); return n&&n>=4&&n%2===0&&n<=60?Q((n-2)/2):null; },
  w:x=>{ const n=wh(x); return W3_r20math2(Q((n-2)/2),[['the creases are taken to split evenly',n/2],['the valleys are given, not the mountains',(n+2)/2],['the difference of two is taken off the whole count',n-2],['the mountains are taken to be one fewer than the valleys',(n-1)/2]]); },
  ln:(x,p,r)=>'M + V = '+qs(x)+', V − M = 2: M = ('+qs(x)+' − 2) ÷ 2 = '+r});
/* fold-then-cut: a sheet folded into L layers round one point: each layer a wedge of 360°/L */
nl('20·math2.wedge',{cite:'the fold-then-cut technique',mk:()=>({}),
  say:(p,x,nm)=>'a square is folded round its middle into a wedge of '+nm+' layers, all meeting at the centre; give the angle of each layer’s wedge, in degrees',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=36?Q(360,n):null; },
  w:x=>{ const n=wh(x); return W3_r20math2(Q(360,n),[['a half turn is shared out, not a whole turn',Q(180,n)],['the arms of the opened pattern are counted, half the layers',Q(720,n)],['the right angle of the square’s corner is shared out',Q(90,n)]]); },
  ln:(x,p,r)=>'360° ÷ '+qs(x)+' = '+r});
/* doubling: folds in half to reach k times the thickness: log₂ k */
nl('20·math2.folds',{cite:'the doubling technique',mk:()=>({}),
  say:(p,x,nm)=>'a sheet is folded in half again and again until its stack is '+nm+' times as thick as the sheet; give how many folds that takes',
  f:x=>{ const n=wh(x); if(!(n>=2)||n>4096||(n&(n-1))!==0) return null; return Q(Math.round(Math.log2(n))); },
  w:x=>{ const n=wh(x), k=Math.round(Math.log2(n)); return W3_r20math2(Q(k),[['each fold is taken to add one thickness, not double it',n-1],['the thickness is taken to double only every other fold',2*k],['the first sheet is counted as a fold',k+1],['the times are halved once, not counted in doublings',n/2]]); },
  ln:(x,p,r)=>'2ⁿ = '+qs(x)+', so n = log₂ '+qs(x)+' = '+r});
/* unit-count: a solid with F triangular faces has 3F/2 edges, one unit an edge */
nl('20·math2.units',{cite:'the unit-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a solid has '+nm+' triangular faces, and each paper unit makes one of its edges; give how many units it needs',
  f:x=>{ const n=wh(x); return n&&n>=4&&n%2===0&&n<=200?Q(3*n/2):null; },
  w:x=>{ const n=wh(x); return W3_r20math2(Q(3*n/2),[['each edge is counted once for each of its two faces',3*n],['one unit is taken for each face',n],['the faces are taken as four-sided',2*n]]); },
  ln:(x,p,r)=>'E = 3F ÷ 2 = 3 × '+qs(x)+' ÷ 2 = '+r});
sd('20·math2.counts','20·math2','crease, layer, face and thickness counts',()=>pick([4,6,8,12,20,16,32,64,100,110]));
//@st
const V3_r20math2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* doubling: a sheet's thickness to the stack's after n folds in half, t·2ⁿ */
T('20·math2.stack','20·math2','millimetres','millimetres','the doubling technique',
  q=>{ const n=pk([1,2,3,4,5,6,7].filter(n=>{ const v=qm(q.v,Q(Math.pow(2,n))); return nice(v)&&qf(v)<=500; })); return n?{n}:null; },
  p=>'that is the thickness of a sheet of paper folded in half '+p.n+' time'+(p.n===1?'':'s')+', each fold doubling the layers: find the stack’s thickness in millimetres',
  (p,x)=>qm(x,Q(Math.pow(2,p.n))),
  (p,x)=>V3_r20math2(qm(x,Q(Math.pow(2,p.n))),[[qm(x,Q(2*p.n)),'the doublings are added, not multiplied'],[qm(x,Q(Math.pow(4,p.n))),'the fourfold fall of length over thickness is used for the thickness'],[qm(x,Q(Math.pow(2,p.n-1))),'the first fold is not counted'],[qm(x,Q(p.n+1)),'each fold is taken to add one sheet']]));
/* one-fold: a square of side s with one corner folded over along a line cutting 3k and 4k off two edges: outline 4s − 7k + 5k */
T('20·math2.outline','20·math2','centimetres','centimetres','the one-fold technique',
  (q,c)=>{ const k=pk([1,2,3,5,10].filter(k=>q.v.q===1&&q.v.p>4*k&&q.v.p<=200)); return k?{k}:null; },
  p=>'that is the side of a square napkin; one corner is folded over onto it along a line that cuts '+3*p.k+' cm off one edge and '+4*p.k+' cm off the other, so the crease is '+5*p.k+' cm (18a4), and the outline loses those two edge pieces and gains the crease: find the new outline in centimetres',
  (p,x)=>qa(qm(x,Q(4)),Q(-2*p.k)),
  (p,x)=>V3_r20math2(qa(qm(x,Q(4)),Q(-2*p.k)),[[qm(x,Q(4)),'the fold is taken to leave the outline as it was'],[qa(qm(x,Q(4)),Q(-7*p.k)),'the crease is not counted on the new outline'],[qa(qm(x,Q(4)),Q(5*p.k)),'the crease is added and nothing taken off'],[qa(qm(x,Q(4)),Q(-12*p.k)),'the edge pieces and the crease are all taken off']]),{par:1});
//@src
S('20·math2.s_paper','20·math2','millimetres','a sheet of paper',()=>{ const n=pk([[Q(1,10),'0.1'],[Q(1,5),'0.2'],[Q(1,4),'0.25'],[Q(1,2),'0.5'],[Q(1),'1']]), w=pk(WHO); return {v:n[0],story:w+' measures a sheet of paper at '+AT()+' before folding it in half again and again: it is '+n[1]+' mm thick.'}; });
