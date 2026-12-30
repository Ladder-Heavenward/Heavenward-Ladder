/* 43·math6 How Do You Find Every Whole Solution? (mathematics, rung 43). Techniques: add-and-factor, square-split, box-diagonal,
   sixth-turn, root-jump, tree-triple, near-miss, neighbours, whole-distance.
   The metres of lawns, crates and posts only name a case; what is found is a count or a whole answer, so number links only, on the
   page's numbers: the lawns with area equal to perimeter, (x − 2)(y − 2) = 4, three of them; a⁴ + 4b⁴ split into
   (a² − 2ab + 2b²)(a² + 2ab + 2b²) (5⁴ + 4⁵ = 17 · 97); the box (w² − u² − v², 2uw, 2vw, w² + u² + v²) (1, 2, 3 gives the diagonal 14);
   the sixth-turn sides m² − n², 2mn − n², m² − mn + n² (3, 1 gives 8, 5, 7); the jump to the other root by the sum of the roots
   (z′ = 3xy − z); two jumps up from each tree triple; the least answers of x² − ny² = 1 (649 for 13); at most 4(AB + 1)(AC + 1)
   further posts (80 for 3 and 4).
   No link: the neighbours technique turns a pair x, x + 1 into X = 2x + 1, a step that only relabels the number. */
//@nl
const W_r43math6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ND_r43math6=n=>{ let c=0; for(let d=1;d<=n;d++) if(n%d===0) c++; return c; };
const PX_r43math6={2:[3,2],3:[2,1],5:[9,4],6:[5,2],7:[8,3],8:[3,1],10:[19,6],11:[10,3],12:[7,2],13:[649,180],14:[15,4],15:[4,1],17:[33,8],18:[17,4],19:[170,39],20:[9,2],21:[55,12],22:[197,42],23:[24,5],24:[5,1],26:[51,10],27:[26,5],28:[127,24],30:[11,2]};
const NM_r43math6={2:1,5:2,10:3,13:18,17:4,26:5};
/* add-and-factor: lawns with xy = 2k(x + y) are (x − 2k)(y − 2k) = 4k², one per divisor of 4k² */
nl('43·math6.lawns',{cite:'the add-and-factor technique',mk:()=>({}),
  say:(p,x,nm)=>'a lawn with whole sides x and y has its area, in square metres, equal to '+nm+' times its perimeter, in metres, so xy = 2k(x + y) with k = '+nm+'; add 4k² to both sides and factor: give how many lawns there are, an x by y lawn counted apart from a y by x one',
  f:x=>{ const k=wh(x); return k!==null&&k>=1&&k<=60?ND_r43math6(4*k*k):null; },
  w:x=>{ const k=wh(x), r=ND_r43math6(4*k*k);
    return W_r43math6(Q(r),[['a lawn and its turn are counted once',(r+1)/2],['k² is added instead of 4k²',ND_r43math6(k*k)],['the negative divisor pairs are counted too, though they give no lengths',2*r],['the square lawn is left out',r-1]]); },
  ln:(x,p,r)=>'(x − '+2*wh(x)+')(y − '+2*wh(x)+') = '+4*wh(x)*wh(x)+', which has '+r+' divisors'});
/* square-split: a⁴ + 4b⁴ = (a² − 2ab + 2b²)(a² + 2ab + 2b²); the smaller factor */
nl('43·math6.split',{cite:'the square-split technique',mk:()=>({b:pick([1,1,2])}),
  say:(p,x,nm)=>'a fourth power plus four times a fourth power splits as a⁴ + 4b⁴ = (a² − 2ab + 2b²)(a² + 2ab + 2b²); for a = '+nm+' and b = '+p.b+', give the smaller factor',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>p.b&&a<=28?a*a-2*a*p.b+2*p.b*p.b:null; },
  w:(x,p)=>{ const a=wh(x), b=p.b; return W_r43math6(Q(a*a-2*a*b+2*b*b),[['the larger factor is given',a*a+2*a*b+2*b*b],['the middle term is left out',a*a+2*b*b],['the factor is read as (a − b)², the b² forgotten',(a-b)*(a-b)],['the middle term is taken with a plus sign and b² not doubled',a*a+2*a*b+b*b]]); },
  ln:(x,p,r)=>qs(x)+'² − 2 · '+qs(x)+' · '+p.b+' + 2 · '+p.b+'² = '+r});
/* box-diagonal: the diagonal w² + u² + v² of the box (w² − u² − v², 2uw, 2vw) */
nl('43·math6.diag',{cite:'the box-diagonal technique',mk:()=>pick([{u:1,v:1},{u:1,v:2},{u:2,v:2},{u:1,v:3},{u:2,v:3}]),
  say:(p,x,nm)=>'a line of fraction slopes through a point of the sphere gives every box with whole edges and a whole diagonal as w² − u² − v², 2uw and 2vw, with diagonal w² + u² + v²; for u = '+p.u+', v = '+p.v+' and w = '+nm+', give the diagonal before any common factor is taken out',
  f:(x,p)=>{ const w=wh(x); return w!==null&&w*w>p.u*p.u+p.v*p.v&&w<=31?w*w+p.u*p.u+p.v*p.v:null; },
  w:(x,p)=>{ const w=wh(x), u=p.u, v=p.v; return W_r43math6(Q(w*w+u*u+v*v),[['the first edge w² − u² − v² is given',w*w-u*u-v*v],['the letters are added, not their squares',w+u+v],['the diagonal is taken as the sum of the three edges',w*w-u*u-v*v+2*u*w+2*v*w],['u² is taken away, not added',w*w-u*u+v*v]]); },
  ln:(x,p,r)=>qs(x)+'² + '+p.u+'² + '+p.v+'² = '+r});
/* sixth-turn: the side m² − mn + n² facing a corner of a sixth of a turn */
nl('43·math6.sixth',{cite:'the sixth-turn technique',mk:()=>({n:pick([1,2,3])}),
  say:(p,x,nm)=>'a triangle with whole sides and a corner of a sixth of a turn has, up to a factor, the sides m² − n² and 2mn − n² about that corner and m² − mn + n² facing it; for m = '+nm+' and n = '+p.n+', give the side facing the corner',
  f:(x,p)=>{ const m=wh(x); return m!==null&&m>p.n&&m<=32?m*m-m*p.n+p.n*p.n:null; },
  w:(x,p)=>{ const m=wh(x), n=p.n; return W_r43math6(Q(m*m-m*n+n*n),[['the third-turn rule m² + mn + n² is used',m*m+m*n+n*n],['the right-angle rule m² + n² is used',m*m+n*n],['a side about the corner, m² − n², is given',m*m-n*n],['the other side about the corner, 2mn − n², is given',2*m*n-n*n]]); },
  ln:(x,p,r)=>qs(x)+'² − '+qs(x)+' · '+p.n+' + '+p.n+'² = '+r});
/* root-jump: the other root of t² − St + c is S − a */
nl('43·math6.jump',{cite:'the root-jump technique',mk:()=>({S:pick([15,30,32,39,87,120,195])}),
  say:(p,x,nm)=>'with the other letters held fixed, a whole answer '+nm+' is one root of a quadratic t² − '+p.S+'t + c with c whole; jump to the other root, found from the sum of the roots, and give it',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&a<p.S?p.S-a:null; },
  w:(x,p)=>{ const a=wh(x); return W_r43math6(Q(p.S-a),[['the roots are taken to add to minus the middle coefficient’s size, so the answer is added on',p.S+a],['the sum of the roots is given, not the other root',p.S],['the middle coefficient is taken as the product of the roots',Q(p.S,a)],['the jump is taken one short',p.S-a-1]]); },
  ln:(x,p,r)=>p.S+' − '+qs(x)+' = '+r});
/* tree-triple: every tree triple past (1, 1, 2) has two jumps up, so 2ᵏ triples lie k jumps above (1, 2, 5) */
nl('43·math6.level',{cite:'the tree-triple technique',mk:()=>({}),
  say:(p,x,nm)=>'each tree triple past (1, 1, 2) has one jump down and two up; give how many tree triples lie '+nm+' jumps up from (1, 2, 5)',
  f:x=>{ const k=wh(x); return k!==null&&k>=1&&k<=9?Math.pow(2,k):null; },
  w:x=>{ const k=wh(x); return W_r43math6(Q(Math.pow(2,k)),[['all three jumps are counted at each step, the one down too',Math.pow(3,k)],['two jumps are added at each step, not doubled',2*k],['the triple (1, 2, 5) is taken as one step up already',Math.pow(2,k+1)],['the triples on every level up to it are added',Math.pow(2,k+1)-2]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* near-miss: the least x above 1 with x² − ny² = 1 */
nl('43·math6.pell',{cite:'the near-miss technique',mk:()=>({}),
  say:(p,x,nm)=>'near misses of x² − dy² = 1 are composed until the miss is 1, or −1 and then squared; for d = '+nm+', give the least x above 1 of an answer',
  f:x=>{ const n=wh(x); return n!==null&&PX_r43math6[n]?PX_r43math6[n][0]:null; },
  w:x=>{ const n=wh(x), [X,Y]=PX_r43math6[n]; return W_r43math6(Q(X),[['the y of the answer is given',Y],['the answer with miss −1 is given, not squared',NM_r43math6[n]||null],['the next answer, from squaring the least one, is given',2*X*X-1],['x is taken one too small',X-1]]); },
  ln:(x,p,r)=>{ const [X,Y]=PX_r43math6[wh(x)]; return X+'² − '+qs(x)+' · '+Y+'² = 1, so x = '+r; }});
/* whole-distance: at most 4(AB + 1)(AC + 1) further points */
nl('43·math6.posts',{cite:'the whole-distance technique',mk:()=>({c:pick([3,4,5,6])}),
  say:(p,x,nm)=>'three posts A, B and C not in a line are a whole number of metres apart, with AB = '+nm+' and AC = '+p.c+'; every further post must be a whole distance from all of them: give the most further posts the whole-distance bound allows',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&4*(a+1)*(p.c+1)<=999?4*(a+1)*(p.c+1):null; },
  w:(x,p)=>{ const a=wh(x), c=p.c; return W_r43math6(Q(4*(a+1)*(c+1)),[['the difference 0 is forgotten, so AB and AC curves only',4*a*c],['the 4 crossings of two curves are forgotten',(a+1)*(c+1)],['two curves are taken to cross at most twice',2*(a+1)*(c+1)],['the curves are added, not paired',4*(a+c+2)]]); },
  ln:(x,p,r)=>'4 · ('+qs(x)+' + 1) · ('+p.c+' + 1) = '+r});
sd('43·math6.counts','43·math6','whole numbers',()=>pick([pick([1,2,3,4,5,6,7,8]),pick([5,10,13,14,15,20,25]),pick([2,3,5,6,7,10,11,12,13,15,17,19])]));
