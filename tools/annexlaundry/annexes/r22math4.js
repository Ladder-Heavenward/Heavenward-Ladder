/* 22·math4 How Many Ways Can You Tie or Lace? (combinatorics and counting, rung 22). Techniques: knot-word, walk-count, unfolding,
   grip, braid-shuffle. Numbers only from the page: cₙ = 2ⁿ⁻¹ − cₙ₋₁ = (2ⁿ − (−1)ⁿ)/3 walks end at C (1, 1, 3, 5, 11, 21); knots of h
   moves 2ʰ⁻³ − cₕ₋₃ (1, 1, 3, 5, 11, 21, 43; 85 up to nine); columns 4 cm apart, pairs 3 cm apart, slant 5 cm, criss-cross 4 + 10 × 5
   = 54 cm; a slant grips with 4/5 of the pull, criss-cross 9P, bow tie 4.2P; the bobbins come home after the least count every loop
   length divides. Other gaps and spacings are cases in the same right-triangle shapes (3, 4, 5 and 5, 12, 13).
   No link: the knot-word technique codes knots as letters; its counts are the walk-count links. */
//@nl
const W_r22math4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const C_r22math4=n=>(Math.pow(2,n)-(n%2?-1:1))/3, K_r22math4=h=>Math.pow(2,h-3)-C_r22math4(h-3);
/* walk-count: walks of n steps on a triangle from L that end at C */
nl('22·math4.walks',{cite:'the walk-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a walk on the corners L, R and C of a triangle starts at L and steps each time to one of the other two corners; give how many walks of '+nm+' steps end at C',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=10?Q(C_r22math4(n)):null; },
  w:x=>{ const n=wh(x); return W_r22math4(Q(C_r22math4(n)),[['the walks already at C one step before are not taken off',Math.pow(2,n-1)],['every walk is counted',Math.pow(2,n)],['the sign of the end piece is flipped',(Math.pow(2,n)+(n%2?-1:1))/3],['the walks are shared evenly among the three corners',Math.round(Math.pow(2,n)/3)]]); },
  ln:(x,p,r)=>'(2^'+qs(x)+' − (−1)^'+qs(x)+') ÷ 3 = '+r});
/* walk-count: tie knots of h moves number 2ʰ⁻³ − cₕ₋₃ */
nl('22·math4.knots',{cite:'the walk-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a tie knot of '+nm+' moves is a word in L, R and C that starts at L, never repeats a letter twice in a row, and ends L R C or R L C; give how many such knots there are',
  f:x=>{ const h=wh(x); return h&&h>=3&&h<=12?Q(K_r22math4(h)):null; },
  w:x=>{ const h=wh(x); return W_r22math4(Q(K_r22math4(h)),[['every word of that length is counted as a knot',Math.pow(2,h-1)],['the walks that end at C are not taken off',Math.pow(2,h-3)],['only the walks that end at C are counted',C_r22math4(h-3)],['the walks are one step too long',h<12?K_r22math4(h+1):null]]); },
  ln:(x,p,r)=>'2^('+qs(x)+' − 3) − c_'+(wh(x)-3)+' = '+Math.pow(2,wh(x)-3)+' − '+C_r22math4(wh(x)-3)+' = '+r});
/* walk-count: tie knots of at most h moves */
nl('22·math4.total',{cite:'the walk-count technique',mk:()=>({}),
  say:(p,x,nm)=>'tie knots are words in L, R and C that start at L, never repeat a letter twice in a row, and end L R C or R L C; give how many knots there are of at most '+nm+' moves',
  f:x=>{ const h=wh(x); if(!h||h<4||h>11) return null; let s=0; for(let g=3;g<=h;g++) s+=K_r22math4(g); return Q(s); },
  w:x=>{ const h=wh(x); let s=0; for(let g=3;g<=h;g++) s+=K_r22math4(g); return W_r22math4(Q(s),[['the knots of exactly that many moves are given',K_r22math4(h)],['the longest knots are left out',s-K_r22math4(h)],['the walks ending at C are not taken off',Math.pow(2,h-2)-1]]); },
  ln:(x,p,r)=>{ const h=wh(x), a=[]; for(let g=3;g<=h;g++) a.push(K_r22math4(g)); return a.join(' + ')+' = '+r; }});
/* braid-shuffle: the bobbins come home after the least count both loop lengths divide */
nl('22·math4.home',{cite:'the braid-shuffle technique',mk:()=>({b:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'one round of a braid is a shuffle of the bobbin places with one loop of '+nm+' places and one of '+p.b+'; give the rounds after which every bobbin is home',
  f:(x,p)=>{ const a=wh(x); if(!a||a<2||a>12) return null; const g=(u,v)=>v?g(v,u%v):u; return Q(a*p.b/g(a,p.b)); },
  w:(x,p)=>{ const a=wh(x), g=(u,v)=>v?g(v,u%v):u; return W_r22math4(Q(a*p.b/g(a,p.b)),[['the loop lengths are multiplied',a*p.b],['the loop lengths are added',a+p.b],['the longer loop is taken alone',Math.max(a,p.b)],['the shorter loop is taken alone',Math.min(a,p.b)]]); },
  ln:(x,p,r)=>'the least count that '+qs(x)+' and '+p.b+' divide = '+r});
sd('22·math4.counts','22·math4','steps, moves and loop lengths',()=>pick([pick([3,4,5,6,7,8,9]),pick([2,3,4,6,8]),pick([5,6,7,8,9,10])]));
//@st
const D_r22math4=v=>nice(v)&&[1,2,5,10].includes(v.q)&&qf(v)<=999;
/* unfolding: the gap between the columns to the slant piece, a right triangle of gap and spacing */
T('22·math4.slant','22·math4','centimetres','centimetres','the unfolding technique',
  q=>{ const c=pk([[3,4,5],[4,3,5],[5,12,13],[12,5,13]].filter(([a,b,h])=>D_r22math4(qm(q.v,Q(h,a)))&&D_r22math4(qm(q.v,Q(b,a))))); return c?{a:c[0],b:c[1],h:c[2]}:null; },
  p=>'that is the gap between the two columns of a shoe’s holes, and the pairs of holes are spaced '+qs(Q(p.b,p.a))+' of the gap apart up the shoe; a slant piece runs one gap across and one spacing up, the long side of a right triangle: find its length in centimetres',
  (p,x)=>qm(x,Q(p.h,p.a)),
  (p,x)=>[[qm(x,Q(p.a+p.b,p.a)),'the gap and the spacing are added'],[qm(x,Q(p.b,p.a)),'the spacing is taken as the slant'],[qm(x,Q(p.h,p.b)),'the gap is taken as the upright side']]);
/* unfolding: a slant piece to the length of a criss-cross lace, one level piece and 2(n − 1) slants */
T('22·math4.criss','22·math4','centimetres','centimetres','the unfolding technique',
  (q,c)=>{ const o=[]; [2,3,4,5,6,8].forEach(g=>[4,5,6,7].forEach(n=>{ const v=qa(Q(g),qm(q.v,Q(2*(n-1)))); if(qf(q.v)>g&&D_r22math4(v)) o.push([g,n]); })); const k=pk(o); return k?{g:k[0],n:k[1]}:null; },
  p=>'that is the length of each slant piece of a criss-cross lace through '+p.n+' pairs of holes in two columns '+p.g+' cm apart; the lace runs level across the top pair once and slants for every other piece: find the lace’s length in centimetres',
  (p,x)=>qa(Q(p.g),qm(x,Q(2*(p.n-1)))),
  (p,x)=>[[qm(x,Q(2*(p.n-1))),'the level piece at the top is left out'],[qa(Q(p.g),qm(x,Q(2*p.n))),'two slants are counted for every pair'],[qa(Q(p.g),qm(x,Q(p.n-1))),'one slant is counted for every step down, not two']]);
/* grip: the pull along the lace to the pull drawing the columns together */
T('22·math4.grip','22·math4','newtons','newtons','the grip technique',
  q=>{ const c=pk([[4,5,'c',4],[4,5,'c',5],[4,5,'c',6],[3,5,'c',6],[4,5,'b',6],[3,5,'b',6]].filter(([a,h,k,n])=>D_r22math4(qm(q.v,qa(Q(1),qm(Q(a,h),Q(k==='c'?2*(n-1):4))))))); return c?{a:c[0],h:c[1],k:c[2],n:c[3]}:null; },
  p=>'that is the steady pull along '+(p.k==='c'?'a criss-cross lace through '+p.n+' pairs of holes, level across the top pair and slanting everywhere else, '+(2*(p.n-1))+' slants':'a bow-tie lace through six pairs of holes, level across the top pair, with six upright pieces and four slants')+'; each slant runs '+p.a+' parts across for every '+p.h+' of its length, and a piece draws the columns together by the pull times its across share: find the pull drawing them together, in newtons',
  (p,x)=>qm(x,qa(Q(1),qm(Q(p.a,p.h),Q(p.k==='c'?2*(p.n-1):4)))),
  (p,x)=>{ const s=p.k==='c'?2*(p.n-1):4, up=Q(p.a===4?3:4,p.h); return [[qm(x,Q(1+s)),'each slant is taken to draw with the whole pull'],[qm(x,qm(Q(p.a,p.h),Q(s))),'the level piece at the top is left out'],
    p.k==='c'?[qm(x,qa(Q(1),qm(up,Q(s)))),'the upright share of each slant is used, not its across share']:[qm(x,qa(Q(1),qm(Q(p.a,p.h),Q(10)))),'the upright pieces are taken to grip like slants']]; });
//@src
S('22·math4.s_shoe','22·math4','centimetres','the columns of a shoe’s holes',()=>{ const n=pk([2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' measures a shoe at '+AT()+': its two columns of holes are '+n+' cm apart.'}; });
S('22·math4.s_pull','22·math4','newtons','a pull on a lace',()=>{ const n=pk([10,20,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' pulls the ends of a boot’s lace at '+AT()+' with '+n+' newtons.'}; });
