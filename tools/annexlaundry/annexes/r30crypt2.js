/* 30·crypt2 Can a Small Bias Break a Big Cipher? (cryptography, rung 30). Techniques: difference-count, pile-up, lean-count,
   agreement, add-turn-mix, lean-test.
   Numbers only from the page: a lean of ε over N tries moves a count by about εN against a width of √N/2; leans multiply,
   ε = 2ⁿ⁻¹ε₁⋯εₙ (two leans of a quarter give an eighth); an equation holding in 12 rows of 16 leans by 12/16 − 1/2; a lean of an
   eighth over 256 pairs stands 2 · 1/8 · 16 = 4 widths out; a register chosen half the time agrees ½ · 1 + ½ · ½ = ¾ of the time;
   an early byte with chance 1/256 over many keys has average 100 and width about 10, and a count of 200 stands 10 widths out.
   Other leans, counts, key numbers and 3-bit and 2-bit tables of 8 and 4 rows are made-up cases.
   No amount with a unit on the page, so no stations and no sources: number links only.
   No link: the add-turn-mix technique works on the bits of words, not on amounts; the difference-count and agreement techniques'
   setting counts (41 × 31 = 1271, 2¹³ + 2¹⁷ + 2¹⁵) are past what a link may hand on, so their counts go through the width links. */
//@nl
const W_r30crypt2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r30crypt2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const RT_r30crypt2=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* pile-up: two independent leans, ε = 2ε₁ε₂, the first a lean of one over a whole count */
nl('30·crypt2.pile',{cite:'the pile-up technique',mk:()=>({k:pick([Q(1,4),Q(1,2),Q(1,3),Q(1,6)])}),
  say:(p,x,nm)=>'one bit leans by one over '+nm+' and an independent bit by '+qs(p.k)+'; give the lean of their exclusive-or',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?G_r30crypt2(qm(Q(2,n),p.k)):null; },
  w:(x,p)=>{ const n=wh(x), e=Q(1,n); return W_r30crypt2(qm(qm(Q(2),e),p.k),[['the leans are added',qa(e,p.k)],['the factor 2 is left out',qm(e,p.k)],['the weaker lean is taken as the chain’s',qlt(e,p.k)?e:p.k],['the factor 2 is put once for each bit',qm(Q(4),qm(e,p.k))]]); },
  ln:(x,p,r)=>'2 × 1/'+qs(x)+' × '+qs(p.k)+' = '+r});
/* lean-count: an equation that holds in r rows of a table's R rows leans by r/R − 1/2 (12 of 16 rows: a quarter) */
nl('30·crypt2.rows',{cite:'the lean-count technique',mk:()=>pick([{b:4,R:16},{b:3,R:8},{b:3,R:8},{b:2,R:4}]),
  say:(p,x,nm)=>'an exclusive-or of input and output bits of a '+p.b+'-bit table holds in '+nm+' of its '+p.R+' rows; give its lean',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.R/2&&n<=p.R?G_r30crypt2(Q(2*n-p.R,2*p.R)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30crypt2(Q(2*n-p.R,2*p.R),[['the chance it holds is given, not the lean',Q(n,p.R)],['the rows past half are taken over half the rows',Q(2*n-p.R,p.R)],['the rows where it fails are used',Q(p.R-n,p.R)],['the rows past half are counted, not made a share',Q(n-p.R/2)]]); },
  ln:(x,p,r)=>qs(x)+'/'+p.R+' − 1/2 = '+r});
/* lean-count: a lean of ε moves a count over N tries by about εN */
nl('30·crypt2.excess',{cite:'the lean-count technique',mk:()=>({e:pick([Q(1,20),Q(1,8),Q(1,10),Q(1,4),Q(1,16)])}),
  say:(p,x,nm)=>'a bit leans by '+qs(p.e)+' toward 0, and it is counted over '+nm+' known pairs; give by how much the count of zeros stands above half the pairs, on average',
  f:(x,p)=>{ const n=wh(x); return n&&n>=4?G_r30crypt2(qm(x,p.e)):null; },
  w:(x,p)=>W_r30crypt2(qm(x,p.e),[['the count of zeros is given, not its excess',qm(x,qa(Q(1,2),p.e))],['the lean is squared',qm(x,qm(p.e,p.e))],['the excess is halved',qm(x,qm(p.e,Q(1,2)))],['the lean is doubled, as for a sign’s average',qm(x,qm(p.e,Q(2)))]]),
  ln:(x,p,r)=>qs(p.e)+' × '+qs(x)+' = '+r});
/* lean-count: how many widths the right count stands out, εN ÷ (√N/2) = 2ε√N */
nl('30·crypt2.widths',{cite:'the lean-count technique',mk:()=>({e:pick([Q(1,8),Q(1,4),Q(1,6),Q(1,10),Q(1,16),Q(1,12)])}),
  say:(p,x,nm)=>'a chain leans by '+qs(p.e)+', and its plain and cipher side is counted over '+nm+' known pairs, a count whose width is the root of the pairs over 2; give how many widths the lean moves the count',
  f:(x,p)=>{ const n=wh(x), s=n&&n>=4?RT_r30crypt2(n):null; return s?G_r30crypt2(qm(Q(2*s),p.e)):null; },
  w:(x,p)=>{ const s=RT_r30crypt2(wh(x)); return W_r30crypt2(qm(Q(2*s),p.e),[['the 2 in the width is forgotten',qm(Q(s),p.e)],['the count’s move is not divided by the width',qm(x,p.e)],['the width is taken as the root of the pairs, without the half',qm(Q(s),p.e)],['the width is taken as a quarter of the pairs, the spread',qm(Q(4),p.e)]]); },
  ln:(x,p,r)=>'2 × '+qs(p.e)+' × √'+qs(x)+' = 2 × '+qs(p.e)+' × '+RT_r30crypt2(wh(x))+' = '+r});
/* agreement: a register chosen with chance c, and agreeing by luck half the time otherwise, agrees c + (1 − c)/2 of the time */
nl('30·crypt2.agree',{cite:'the agreement technique',mk:()=>({}),
  say:(p,x,nm)=>'a combined stream sends one register’s bit with chance '+nm+' and another register’s bit otherwise, the two independent; give the chance that the output agrees with the first register',
  f:x=>qpos(x)&&qlt(x,Q(1))?G_r30crypt2(qm(qa(Q(1),x),Q(1,2))):null,
  w:x=>W_r30crypt2(qm(qa(Q(1),x),Q(1,2)),[['the lucky agreements are left out',x],['the stream is taken to agree only by luck',Q(1,2)],['every lucky agreement is counted in full',qa(x,qsub(Q(1),x))],['the lucky half is added to the chosen chance',qa(x,Q(1,2))]]),
  ln:(x,p,r)=>qs(x)+' × 1 + (1 − '+qs(x)+') × ½ = '+r});
/* lean-test: an early byte counted over many keys, (count − average) ÷ width */
nl('30·crypt2.early',{cite:'the lean-test technique',mk:()=>pick([{a:100,w:10,k:'25,600'},{a:25,w:5,k:'6,400'},{a:36,w:6,k:'9,216'},{a:64,w:8,k:'16,384'}]),
  say:(p,x,nm)=>'one early byte of a keystream is counted over '+p.k+' keys; with no lean, at chance 1 in 256, the count would average '+p.a+' with a width of about '+p.w+'; the count seen is '+nm+': give how many widths it stands above chance',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.a?G_r30crypt2(Q(n-p.a,p.w)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30crypt2(Q(n-p.a,p.w),[['the excess is compared with the average, not the width',Q(n-p.a,p.a)],['the average is not taken away',Q(n,p.w)],['the spread is used for the width',Q(n-p.a,p.w*p.w)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.a+') ÷ '+p.w+' = '+r});
sd('30·crypt2.counts','30·crypt2','counts of rows, pairs and keys',()=>pick([pick([10,12,14,16]),pick([64,100,144,256,400,900]),pick([120,150,200,40,35,480]),pick([Q(1,2),Q(1,4),Q(1,8),Q(3,4),Q(1,3)])]));
