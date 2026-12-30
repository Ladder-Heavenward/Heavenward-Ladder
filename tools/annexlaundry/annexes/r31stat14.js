/* 31·stat14 Are the Dots Clumped, or Just Random? (statistics, rung 31). Techniques: chance-row, neighbour-area, litter, random-disc,
   unlikeness, best-guess-in-place. Numbers only from the page: 100 stones, C(100, 3) triples, chance 3wd̄/S per triple with
   w = 0.05 km, d̄ ≈ 26 km, S = 2500 km²; 60 trees in 10 000 m², K = S/(n(n − 1)) × ordered pairs; about 40 parents with litters of
   one and a half; cover 1 − e^(−λa), uncovered e^(−λa); γ(10) = (3² + 2² + 5² + 2²)/(2 × 4); field spread 16, average 34 cm,
   guess = average + weights × gaps, miss spread = spread less w·c. Other counts, widths, areas, weights and co-spreads are made-up cases.
   No π anywhere: random scatter's πr² is never asked for, only K from counts. Moran's single neighbour score is left without a link:
   its weights grid is a table, not a number. */
//@nl
const W3_r31stat14=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* chance-row: the triples among n dots, C(n, 3) */
nl('31·stat14.triples',{cite:'the chance-row technique',mk:()=>({}),
  say:(p,x,nm)=>'a map marks '+nm+' standing stones, and any three of them might lie in a row; give how many sets of three there are',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=19?Q(n*(n-1)*(n-2)/6):null; },
  w:x=>{ const n=wh(x); return n?W3_r31stat14(Q(n*(n-1)*(n-2)/6),[['pairs are counted, not sets of three',Q(n*(n-1)/2)],['the count is cubed over 6, the stones not taken one at a time',Q(n*n*n,6)],['the order within a set is counted, divided by 3 not 6',Q(n*(n-1)*(n-2)/3)],['the three choices of middle stone are counted as different sets',Q(n*(n-1)*(n-2)/2)]]):[]; },
  ln:(x,p,r)=>qs(x)+' × ('+qs(x)+' − 1) × ('+qs(x)+' − 2) ÷ 6 = '+r});
/* chance-row: rows of three made by chance, triples times 3wd̄/S */
nl('31·stat14.rows',{cite:'the chance-row technique',mk:()=>pick([{w:Q(1,10),d:10,S:300},{w:Q(1,10),d:20,S:600},{w:Q(1,10),d:25,S:375},{w:Q(1,20),d:20,S:600},{w:Q(1,5),d:25,S:750}]),
  say:(p,x,nm)=>'dots scattered at random over a region of '+p.S+' square kilometres, with mean gap '+p.d+' km between two of them, make '+nm+' sets of three; each lies in a row within a strip '+qs(p.w)+' km wide with chance 3wd̄/S: give how many rows chance alone makes',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?qm(x,qd(qm(Q(3*p.d),p.w),Q(p.S))):null; },
  w:(x,p)=>{ const c=qd(qm(Q(3*p.d),p.w),Q(p.S)); return W3_r31stat14(qm(x,c),[['the 3, for the three choices of middle, is left out',qm(x,qd(c,Q(3)))],['the chance per set is given, not the count',c],['the width is left out of the strip',qd(qm(x,Q(3*p.d)),Q(p.S))],['the sets are taken as rows already',x]]); },
  ln:(x,p,r)=>qs(x)+' × 3 × '+qs(p.w)+' × '+p.d+' ÷ '+p.S+' = '+r});
/* litter: parents from offspring, λ = κμ, so the parents are the trees over the average litter */
nl('31·stat14.parents',{cite:'the litter technique',mk:()=>({m:pick([Q(3,2),Q(2),Q(3),Q(4),Q(5,2)])}),
  say:(p,x,nm)=>'a wood of '+nm+' trees is modelled as litters round random parents long gone, each with an average litter of '+qs(p.m)+'; give how many parents the recipe needs',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?qd(x,p.m):null; },
  w:(x,p)=>W3_r31stat14(qd(x,p.m),[['the trees are multiplied by the litter',qm(x,p.m)],['the litter is taken off the trees',qsub(x,p.m)],['the parents are counted as trees too, one more in each litter',qd(x,qa(p.m,Q(1)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.m)+' = '+r});
/* random-disc: the share left uncovered is e^(−λa), so k times the density leaves that share to the power k */
nl('31·stat14.cover',{cite:'the random-disc technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'discs dropped at random leave a share '+nm+' of the ground uncovered, e to the minus their density times their area; the discs are made '+p.k+' times as dense: give the share left uncovered now',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qpow(x,p.k):null,
  w:(x,p)=>W3_r31stat14(qpow(x,p.k),[['the uncovered share is divided by '+p.k+', as if cover grew in step with the density',qd(x,Q(p.k))],['the overlaps are ignored, each layer’s cover added',qsub(Q(1),qm(Q(p.k),qsub(Q(1),x)))],['the covered share is given',qsub(Q(1),qpow(x,p.k))],['the share is left as it was',x]]),
  ln:(x,p,r)=>qs(x)+'^'+p.k+' = '+r});
/* unlikeness: half the average squared difference of readings h apart */
nl('31·stat14.gamma',{cite:'the unlikeness technique',mk:()=>({m:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'topsoil depths are read at spots along a line, and the '+p.m+' pairs of readings 10 m apart have squared differences adding to '+nm+'; give the unlikeness at 10 m, half the average squared difference',
  f:(x,p)=>qpos(x)?qd(x,Q(2*p.m)):null,
  w:(x,p)=>W3_r31stat14(qd(x,Q(2*p.m)),[['the half is left out',qd(x,Q(p.m))],['the sum is halved but not averaged',qd(x,Q(2))],['the sum is averaged over one pair more than there are',qd(x,Q(2*(p.m+1)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (2 × '+p.m+') = '+r});
/* best-guess-in-place: with one reading, the miss spread is the spread less the co-spread squared over the spread */
nl('31·stat14.miss',{cite:'the best-guess-in-place technique',mk:()=>({s:pick([4,5,8,9,10,12,16])}),
  say:(p,x,nm)=>'a reading at one place has co-spread '+nm+' with the reading at an unmeasured spot, and every reading has spread '+p.s+'; the best weight is the co-spread over the spread: give the spread of the guess’s miss, the spread less the weight times the co-spread',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.s))?qsub(Q(p.s),qd(qm(x,x),Q(p.s))):null,
  w:(x,p)=>W3_r31stat14(qsub(Q(p.s),qd(qm(x,x),Q(p.s))),[['the co-spread itself is taken off',qsub(Q(p.s),x)],['the square is not divided by the spread',qlt(qm(x,x),Q(p.s))?qsub(Q(p.s),qm(x,x)):null],['the guess is taken to miss by the whole spread, as a distance rule would',Q(p.s)],['the weight is given, not the miss',qd(x,Q(p.s))]]),
  ln:(x,p,r)=>p.s+' − '+qs(x)+'² ÷ '+p.s+' = '+r});
sd('31·stat14.counts','31·stat14','counts of dots, sums of squares and shares',()=>pick([pick([5,6,8,10,12,15,16,18]),pick([10,20,35,56,120,220,560]),pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4)]),pick([2,3,4,6,8,12,24,30])]));
//@st
const OK_r31stat14=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; const f=v.p/v.q; if(!isFinite(f)||f<1||f>999.9) return false; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const EQ_r31stat14=(a,b)=>a.p*b.q===b.p*a.q;
const V3_r31stat14=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r31stat14(v)||EQ_r31stat14(v,r)||o.some(z=>EQ_r31stat14(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* neighbour-area: the area of a region holding n dots to K(r), S over n(n − 1) times the ordered pairs closer than r */
const W_r31stat14_k=(p,x)=>V3_r31stat14(qd(qm(x,Q(p.m)),Q(p.n*(p.n-1))),[[qd(qm(x,Q(p.m)),Q(p.n*p.n)),'the count is squared below, each dot counted as its own neighbour'],[qd(qm(x,Q(2*p.m)),Q(p.n*(p.n-1))),'the ordered pairs are counted twice over'],[qd(qm(x,Q(p.m)),Q(p.n)),'the pairs are put over the count of dots alone'],[qd(qm(x,Q(p.m)),Q(p.n*(p.n-1)*2)),'the ordered pairs are halved, as if counted once each']]);
T('31·stat14.karea','31·stat14','square metres','square metres','the neighbour-area technique',
  (q,c)=>{ const o=pk([5,6,8,10,12,16,20].flatMap(n=>[4,6,8,10,12,16,18,20,24,30,36,40].map(m=>({n,m,r:pk([2,5,10])}))).filter(o=>{ const r=qd(qm(q.v,Q(o.m)),Q(o.n*(o.n-1))); return o.m<=o.n*(o.n-1)&&nice(r)&&OK_r31stat14(r)&&W_r31stat14_k(o,q.v).length===3; })); return o?Object.assign({},o):null; },
  p=>'that is the area of a wood holding '+p.n+' trees, and '+p.m+' ordered pairs of them, each pair counted both ways, stand closer than '+p.r+' m; the neighbour area is the area over n(n − 1) times those pairs: find it in square metres',
  (p,x)=>qd(qm(x,Q(p.m)),Q(p.n*(p.n-1))),W_r31stat14_k);
/* best-guess-in-place: the field's average depth to the guess at an unmeasured spot, the average plus the weight times a reading's gap */
const W_r31stat14_g=(p,x)=>V3_r31stat14(qa(x,qm(p.w,Q(p.g))),[[qa(x,Q(p.g)),'the weight is taken as one, so the nearby reading is copied'],[qm(p.w,qa(x,Q(p.g))),'the weight is put on the reading itself and the rest of the weight dropped'],[qa(x,qm(qa(Q(1),qn(p.w)),Q(p.g))),'the leftover weight is put on the reading’s gap']]);
T('31·stat14.guess','31·stat14','centimetres','centimetres','the best-guess-in-place technique',
  (q,c)=>{ if(qf(q.v)<10||qf(q.v)>90) return null; const o=pk([2,4,6,8,10,-2,-4,-6].flatMap(g=>[Q(1,2),Q(3,5),Q(1,4),Q(3,4),Q(2,5)].map(w=>({g,w}))).filter(o=>{ const r=qa(q.v,qm(o.w,Q(o.g))); return nice(r)&&OK_r31stat14(r)&&W_r31stat14_g(o,q.v).length===3; })); return o?Object.assign({},o):null; },
  p=>'that is a field’s average depth of topsoil; a spot dug nearby reads '+Math.abs(p.g)+' cm '+(p.g>0?'above':'below')+' that average, and the co-spreads give it a weight of '+qs(p.w)+' for a guess at an unmeasured spot, the rest of the weight going to the average: find the guess in centimetres',
  (p,x)=>qa(x,qm(p.w,Q(p.g))),W_r31stat14_g,{par:1});
//@src
S('31·stat14.s_wood','31·stat14','square metres','a mapped wood',()=>{ const n=pk([400,600,900,1200,3600]), w=pk(WHO); return {v:Q(n),story:w+' maps the trees of a small wood at '+AT()+': it covers '+n.toLocaleString('en-US')+' square metres.'}; });
S('31·stat14.s_soil','31·stat14','centimetres','a field’s topsoil',()=>{ const n=pk([20,25,30,34,40]), w=pk(WHO); return {v:Q(n),story:w+' digs at many spots across a field at '+AT()+': the topsoil averages '+n+' cm deep.'}; });
