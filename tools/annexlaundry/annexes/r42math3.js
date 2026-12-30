/* 42·math3 How Big Can a Family Be Without a Forbidden Pattern? (combinatorics). Techniques: round, helper, full-run, shadow,
   pairwise-meeting, square-free, colour-count, sumset. No amount with a unit on the page (the café's prices only label the sets
   whose sums are counted), so no stations and no sources: number links on the counts the page works with. Numbers only from the
   page: a matching M joins n jobs into n − |M| runs; at most C(n, ⌊n/2⌋) committees, 6 for four members; the cascade
   5 = C(4, 3) + C(2, 2) gives a shadow of at least 8; at most C(n − 1, k − 1) pairwise-meeting sets for n ≥ 2k and n − 2k + 2
   colours for the apart graph; (n/2)(1 + √(4n − 3)) links with no square, 21 for n = 7; (1 − 1/(r − 1)) n²/2 links across
   r − 1 equal parts; |A| + |B| − 1 ≤ |A + B| ≤ |A||B|, five totals for three mains and two sides.
   No link: the round technique labels each job by its longest run ending there, which needs the whole order, not one count. */
//@nl
const W_r42math3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const Z_r42math3=(r,c)=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999&&W_r42math3(r,c).length===3?r:null;
const B_r42math3=(n,k)=>{ if(k<0||k>n) return 0; let v=1; for(let i=1;i<=k;i++) v=v*(n-k+i)/i; return Math.round(v); };
/* helper: a matching M in the two-sided graph of jobs joins the n jobs into n − |M| runs */
const C_r42math3hp=(n,m)=>[['the links of the matching are counted, not the runs',m],['one run too many is counted',n-m+1],['each link is taken to join three jobs',n-2*m],['the links are added, not taken off',n+m]];
nl('42·math3.runs',{cite:'the helper technique',mk:()=>({m:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'an order on '+nm+' jobs gives a two-sided graph of starts and finishes, and a matching in it has '+p.m+' '+(p.m===1?'link':'links')+', each joining two jobs into one run; give how many runs the jobs fall into',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.m&&n<=400?Z_r42math3(Q(n-p.m),C_r42math3hp(n,p.m)):null; },
  w:(x,p)=>W_r42math3(Q(wh(x)-p.m),C_r42math3hp(wh(x),p.m)),
  ln:(x,p,r)=>'n − |M| = '+qs(x)+' − '+p.m+' = '+r});
/* full-run: a family with no member inside another has at most C(n, ⌊n/2⌋) members */
const C_r42math3fr=n=>{ const h=Math.floor(n/2); return [['half of all subsets are taken',Math.pow(2,n-1)],['all subsets are taken',Math.pow(2,n)],['the choosing number next to the middle is used',B_r42math3(n,h-1)],['one subset of each size is taken',n+1]]; };
nl('42·math3.committees',{cite:'the full-run technique',mk:()=>({}),
  say:(p,x,nm)=>'a club of '+nm+' members sets up committees, no committee holding all the members of another; give the most committees there can be',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=12?Z_r42math3(Q(B_r42math3(n,Math.floor(n/2))),C_r42math3fr(n)):null; },
  w:x=>W_r42math3(Q(B_r42math3(wh(x),Math.floor(wh(x)/2))),C_r42math3fr(wh(x))),
  ln:(x,p,r)=>'C('+qs(x)+', '+Math.floor(wh(x)/2)+') = '+r});
/* shadow: m triples cast at least the cascade's shadow of pairs */
const K_r42math3=m=>{ let rem=m, out=[]; for(let k=3;k>=1&&rem>0;k--){ let a=k; while(B_r42math3(a+1,k)<=rem) a++; out.push([a,k]); rem-=B_r42math3(a,k); } return out; };
const S_r42math3=m=>K_r42math3(m).reduce((s,[a,k])=>s+B_r42math3(a,k-1),0);
const C_r42math3sh=m=>{ const c=K_r42math3(m); return [['each triple is taken to cast one pair',m],['each triple’s three pairs are counted as if none were shared',3*m],['only the first step of the cascade is kept',B_r42math3(c[0][0],2)],['the bottom of each step is not dropped',c.reduce((s,[a,k])=>s+B_r42math3(a,k),0)+1]]; };
nl('42·math3.shadow',{cite:'the shadow technique',mk:()=>({}),
  say:(p,x,nm)=>'a tea shop sells '+nm+' different gift boxes of three teas each, and every pair of teas in a box is tasted together; give the fewest pairs that can have been tasted',
  f:x=>{ const m=wh(x); return m!==null&&m>=2&&m<=120?Z_r42math3(Q(S_r42math3(m)),C_r42math3sh(m)):null; },
  w:x=>W_r42math3(Q(S_r42math3(wh(x))),C_r42math3sh(wh(x))),
  ln:(x,p,r)=>{ const c=K_r42math3(wh(x)); return qs(x)+' = '+c.map(([a,k])=>'C('+a+', '+k+')').join(' + ')+', shadow ≥ '+c.map(([a,k])=>'C('+a+', '+(k-1)+')').join(' + ')+' = '+r; }});
/* pairwise-meeting: n ≥ 2k, at most C(n − 1, k − 1) k-member sets every two of which meet */
const C_r42math3pm=(n,k)=>[['all the k-member sets are counted',B_r42math3(n,k)],['the sets missing one member are counted',B_r42math3(n-1,k)],['half of all the k-member sets are taken',B_r42math3(n,k)%2===0?B_r42math3(n,k)/2:null],['only the sets of the arcs round a circle are counted',n]];
nl('42·math3.meet',{cite:'the pairwise-meeting technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a class of '+nm+' students works in groups of '+p.k+', and every two groups chosen must share a student; give the most groups that can be chosen',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2*p.k+1&&n<=30?Z_r42math3(Q(B_r42math3(n-1,p.k-1)),C_r42math3pm(n,p.k)):null; },
  w:(x,p)=>W_r42math3(Q(B_r42math3(wh(x)-1,p.k-1)),C_r42math3pm(wh(x),p.k)),
  ln:(x,p,r)=>'C('+qs(x)+' − 1, '+p.k+' − 1) = C('+(wh(x)-1)+', '+(p.k-1)+') = '+r});
/* pairwise-meeting: the apart graph K(n, k) is coloured with n − 2k + 2 colours by least members */
const C_r42math3ap=(n,k)=>[['one colour too few: the last 2k − 1 members are not given a colour',n-2*k+1],['one colour for each least member up to n − k + 1',n-k+1],['each member is given a colour',n],['the members are counted less k',n-k]];
nl('42·math3.colours',{cite:'the pairwise-meeting technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'the '+p.k+'-member subsets of '+nm+' members are dots, joined when they share no member; colouring each by its least member while it is small enough, give how many colours this uses',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2*p.k+1&&n<=300?Z_r42math3(Q(n-2*p.k+2),C_r42math3ap(n,p.k)):null; },
  w:(x,p)=>W_r42math3(Q(wh(x)-2*p.k+2),C_r42math3ap(wh(x),p.k)),
  ln:(x,p,r)=>'n − 2k + 2 = '+qs(x)+' − '+(2*p.k)+' + 2 = '+r});
/* square-free: a two-sided graph with n dots a side and no four-cycle has at most (n/2)(1 + √(4n − 3)) links, exact when 4n − 3 is a square */
const R_r42math3=n=>{ const s=Math.round(Math.sqrt(4*n-3)); return s*s===4*n-3?s:null; };
const C_r42math3sq=n=>[['the no-triangle bound n²/4 is used',(n*n)%4===0?n*n/4:Q(n*n,4)],['the 1 inside the bracket is left out',Q(n*R_r42math3(n),2)],['the halving is left out',n*(1+R_r42math3(n))],['every taster is taken to taste every tea',n*n]];
nl('42·math3.square',{cite:'the square-free technique',mk:()=>({}),
  say:(p,x,nm)=>'a tasting has '+nm+' tasters and as many teas, and no two tasters may taste the same two teas; give the most tastings there can be',
  f:x=>{ const n=wh(x); if(n===null||n<3||n>200||!R_r42math3(n)) return null; return Z_r42math3(qm(Q(n,2),Q(1+R_r42math3(n))),C_r42math3sq(n)); },
  w:x=>W_r42math3(qm(Q(wh(x),2),Q(1+R_r42math3(wh(x)))),C_r42math3sq(wh(x))),
  ln:(x,p,r)=>'('+qs(x)+'/2)(1 + √'+(4*wh(x)-3)+') = ('+qs(x)+'/2)(1 + '+R_r42math3(wh(x))+') = '+r});
/* colour-count: n dots in r − 1 equal parts, every two in different parts joined: (1 − 1/(r − 1)) n²/2 links */
const C_r42math3cc=(n,r)=>[['every pair of dots is joined',n*(n-1)/2],['the n²/2 is not cut by the parts',n*n/2],['the share for one part more is used',Q((r-1)*n*n,2*r)],['the parts are taken as r, not r − 1',Q(r*n*n,2*(r+1))]];
nl('42·math3.parts',{cite:'the colour-count technique',mk:()=>({r:pick([3,4,5])}),
  say:(p,x,nm)=>'a graph of '+nm+' dots is split into '+(p.r-1)+' equal parts, and every two dots in different parts are joined; give how many links the graph has',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=4&&n<=40&&n%(p.r-1)===0?Z_r42math3(qm(Q((p.r-2)*n*n,p.r-1),Q(1,2)),C_r42math3cc(n,p.r)):null; },
  w:(x,p)=>W_r42math3(qm(Q((p.r-2)*wh(x)*wh(x),p.r-1),Q(1,2)),C_r42math3cc(wh(x),p.r)),
  ln:(x,p,r)=>'(1 − 1/'+(p.r-1)+') · '+qs(x)+'² ÷ 2 = '+r});
/* sumset: the fewest totals of A + B is |A| + |B| − 1 */
const C_r42math3ss=(a,b)=>[['every pair is taken to give its own total',a*b],['the rising list is taken to have one total too many',a+b],['one total fewer than pairs is taken',a*b-1],['only the larger set is counted',Math.max(a,b)]];
nl('42·math3.totals',{cite:'the sumset technique',mk:()=>({b:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a menu has '+nm+' main dishes and '+p.b+' side dishes, all with different prices; give the fewest different totals a meal of one of each can have',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=2&&a<=300?Z_r42math3(Q(a+p.b-1),C_r42math3ss(a,p.b)):null; },
  w:(x,p)=>W_r42math3(Q(wh(x)+p.b-1),C_r42math3ss(wh(x),p.b)),
  ln:(x,p,r)=>'|A| + |B| − 1 = '+qs(x)+' + '+p.b+' − 1 = '+r});
sd('42·math3.counts','42·math3','counts of jobs, members, boxes and tasters',()=>pick([3,4,5,6,7,7,8,10,12,13,21,31]));
