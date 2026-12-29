/* 26·math2 How Does a Squeeze Act Like a Turn? (mathematics, rung 26). Techniques: squeeze, squeeze-angle, speed-angle, squeeze-number.
   No amount with a unit on the page, so no stations and no sources: number links only.
   Numbers from the page: a squeeze by a carries [1, b] to [a, ab] under y = 1/x; cosh u = (e^u + e^(−u))/2, sinh u = (e^u − e^(−u))/2;
   shares combine as (β₁ + β₂)/(1 + β₁β₂), ½ and ½ giving ⅘; e^(2u) = (1 + β)/(1 − β); (a + bj)(a − bj) = a² − b².
   Every technique linked. */
//@nl
const W_r26math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r26math2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* squeeze: a squeeze by a carries the stretch under 1/x from 1 to b onto the stretch from a to ab, keeping its area */
nl('26·math2.area',{cite:'the squeeze technique',mk:()=>({b:pick([2,3,4,5])}),
  say:(p,x,nm)=>'the area under y = 1/x from 1 to '+p.b+' is carried by a squeeze by a = '+nm+' onto a stretch starting at a, with the same area: give where that stretch ends',
  f:(x,p)=>x.p>0&&x.p!==x.q?G_r26math2(qm(x,Q(p.b))):null,
  w:(x,p)=>W_r26math2(qm(x,Q(p.b)),[['the end is shifted by a, not multiplied',qa(x,Q(p.b))],['the end is divided by a, the squeeze taken the wrong way',qd(Q(p.b),x)],['the stretch is taken to keep its length, b − 1',qa(x,Q(p.b-1))]]),
  ln:(x,p,r)=>'[1, '+p.b+'] goes to [a, ab]: ab = '+qs(x)+' × '+p.b+' = '+r});
/* squeeze-angle: the point with p = e^u is (cosh u, sinh u); with e^u = a, cosh u = (a + 1/a)/2 */
nl('26·math2.cosh',{cite:'the squeeze-angle technique',mk:()=>({}),
  say:(p,x,nm)=>'a point on x² − y² = 1 has squeeze angle u with e^u = '+nm+'; give its floor part, cosh u = (e^u + e^(−u))/2',
  f:x=>x.p>0&&x.p!==x.q?G_r26math2(qd(qa(x,qd(Q(1),x)),Q(2))):null,
  w:x=>W_r26math2(qd(qa(x,qd(Q(1),x)),Q(2)),[['the half is forgotten',qa(x,qd(Q(1),x))],['the minus of sinh is used',x.p>x.q?qd(qsub(x,qd(Q(1),x)),Q(2)):qd(qsub(qd(Q(1),x),x),Q(2))],['e^(−u) is left out',qd(x,Q(2))],['cosh u is taken as e^u itself',x]]),
  ln:(x,p,r)=>'cosh u = ('+qs(x)+' + 1/'+qs(x)+')/2 = '+r});
/* squeeze-angle: sinh u = (e^u − e^(−u))/2 for e^u = a above 1 */
nl('26·math2.sinh',{cite:'the squeeze-angle technique',mk:()=>({}),
  say:(p,x,nm)=>'a point on x² − y² = 1 above the floor has squeeze angle u with e^u = '+nm+'; give its upright part, sinh u = (e^u − e^(−u))/2',
  f:x=>x.p>x.q?G_r26math2(qd(qsub(x,qd(Q(1),x)),Q(2))):null,
  w:x=>W_r26math2(qd(qsub(x,qd(Q(1),x)),Q(2)),[['the half is forgotten',qsub(x,qd(Q(1),x))],['the plus of cosh is used',qd(qa(x,qd(Q(1),x)),Q(2))],['e^(−u) is left out',qd(x,Q(2))]]),
  ln:(x,p,r)=>'sinh u = ('+qs(x)+' − 1/'+qs(x)+')/2 = '+r});
/* speed-angle: shares of light's speed combine as (β₁ + β₂)/(1 + β₁β₂) */
nl('26·math2.speed',{cite:'the speed-angle technique',mk:()=>({b:pick([Q(1,2),Q(1,3),Q(1,4),Q(2,3),Q(1,5)])}),
  say:(p,x,nm)=>'a craft passes at '+nm+' of light’s speed and sends a probe forward at '+qs(p.b)+' of light’s speed as measured from the craft; speeds along one line add their squeeze angles: give the probe’s share of light’s speed',
  f:(x,p)=>x.p>0&&x.p<x.q?G_r26math2(qd(qa(x,p.b),qa(Q(1),qm(x,p.b)))):null,
  w:(x,p)=>W_r26math2(qd(qa(x,p.b),qa(Q(1),qm(x,p.b))),[['the shares are added as plain numbers',qa(x,p.b)],['the product is taken away on the bottom',qsub(Q(1),qm(x,p.b)).p>0?qd(qa(x,p.b),qsub(Q(1),qm(x,p.b))):null],['the bottom is taken as 1 + β₁ + β₂',qd(qa(x,p.b),qa(Q(1),qa(x,p.b)))],['the shares are multiplied',qm(x,p.b)]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+qs(p.b)+')/(1 + '+qs(x)+' · '+qs(p.b)+') = '+r});
/* speed-angle: e^(2u) = (1 + β)/(1 − β) */
nl('26·math2.rap',{cite:'the speed-angle technique',mk:()=>({}),
  say:(p,x,nm)=>'a speed is '+nm+' of light’s, and its squeeze angle u has tanh u equal to that share; solve for e^(2u)',
  f:x=>x.p>0&&x.p<x.q?G_r26math2(qd(qa(Q(1),x),qsub(Q(1),x))):null,
  w:x=>W_r26math2(qd(qa(Q(1),x),qsub(Q(1),x)),[['the share is put upside down',qd(qsub(Q(1),x),qa(Q(1),x))],['e^u is given, as if the 2 were left on the other side',null],['the 1 − β on the bottom is left out',qa(Q(1),x)],['1 over 1 − β is given, the top left at 1',qd(Q(1),qsub(Q(1),x))]]),
  ln:(x,p,r)=>'e^(2u) = (1 + '+qs(x)+')/(1 − '+qs(x)+') = '+r});
/* squeeze-number: the squeeze ruler (a + bj)(a − bj) = a² − b² */
nl('26·math2.ruler',{cite:'the squeeze-number technique',mk:()=>({b:pick([Q(1),Q(2),Q(3),Q(1,2)])}),
  say:(p,x,nm)=>'a squeeze number a + bj, with j² = 1, has a = '+nm+' and b = '+qs(p.b)+'; give its squeeze ruler, the number times its flip a − bj',
  f:(x,p)=>{ if(!(x.p>0)) return null; const v=qsub(qm(x,x),qm(p.b,p.b)); return v.p>0?G_r26math2(v):null; },
  w:(x,p)=>W_r26math2(qsub(qm(x,x),qm(p.b,p.b)),[['j² is taken as −1, as in the complex numbers',qa(qm(x,x),qm(p.b,p.b))],['a and b are taken away before squaring',qsub(x,p.b).p>0?qm(qsub(x,p.b),qsub(x,p.b)):null],['the squares are not taken',qsub(x,p.b).p>0?qsub(x,p.b):null],['b is not squared',qsub(qm(x,x),p.b).p>0?qsub(qm(x,x),p.b):null]]),
  ln:(x,p,r)=>qs(x)+'² − '+qs(p.b)+'² = '+r});
sd('26·math2.numbers','26·math2','squeeze factors, shares and parts',()=>pick([pick([2,3,4,5,6,Q(3,2)]),pick([Q(1,2),Q(1,3),Q(2,3),Q(3,5),Q(4,5),Q(1,4)]),pick([2,3,4,5])]));
