/* 17·bio7 How Do You Compare Two Piles of Reads? (genetics, rung 17). Techniques: share, tilt, copy, pool. Numbers only from the page:
   genes of 1, 2 and 4 kb with 200, 400, 400 warm reads and 400, 400, 1200 cold, per-length sums 500 and 900; R = 512, G = 128,
   tilt 2 and glow 8; a dye bend of 0.5 at glow 5; two copies in the parent, three for one gained, log₂ ⁴⁄₂ = 1 for two gained;
   a part p of the cells changed gives 2 + p copies a cell; tag shares 120 in 1,200,000 and 40 in 1,600,000, a tilt of −2 over ten
   doublings, r = 0.8. The page’s amounts are reads, kilobases and log ratios, none of which the web carries, so number links only.
   Every technique is linked; logs only where they come out whole (powers of two). */
//@nl
const W_r17bio7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const L2_r17bio7=x=>{ const n=wh(x); if(!n||n<1) return null; const k=Math.log2(n); return Number.isInteger(k)?k:null; };
/* share: a gene's reads over its length, then over the sum of its sample's per-length values (the sum is the number carried in) */
nl('17·bio7.share',{cite:'the share technique',mk:()=>pick([{r:200,L:1},{r:400,L:2},{r:400,L:4},{r:1200,L:4},{r:400,L:1}]),
  say:(p,x,nm)=>'a gene '+p.L+' kb long has '+p.r+' reads in a sample whose per-length values, reads over kilobases, add to '+nm+'; give the gene’s share of the copies in its sample',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.r/p.L&&n<=99999?Q(p.r/p.L,n):null; },
  w:(x,p)=>W_r17bio7(Q(p.r/p.L,wh(x)),[['the length step is skipped',Q(p.r,wh(x))],['the reads are multiplied by the length instead of divided',Q(p.r*p.L,wh(x))],['the per-length value is given, not set over the sum',Q(p.r/p.L)],['the sum is set over the per-length value',Q(wh(x),p.r/p.L)]]),
  ln:(x,p,r)=>'('+p.r+' ÷ '+p.L+') ÷ '+qs(x)+' = '+r});
/* tilt: a spot's glow, the average of log₂ red and log₂ green, both brightnesses powers of two */
nl('17·bio7.glow',{cite:'the tilt technique',mk:()=>({g:pick([32,64,128,256,512])}),
  say:(p,x,nm)=>'a spot on a two-colour slide reads '+nm+' in red and '+p.g+' in green; give its glow, the average of log₂ red and log₂ green',
  f:(x,p)=>{ const k=L2_r17bio7(x); return k!=null&&k>=1?Q(k+Math.log2(p.g),2):null; },
  w:(x,p)=>{ const k=L2_r17bio7(x), j=Math.log2(p.g); return W_r17bio7(Q(k+j,2),[['the tilt, log₂ red less log₂ green, is given instead',k>j?Q(k-j):j>k?Q(j-k):null],['the two logs are added and not halved',Q(k+j)],['the log of the average brightness is taken, as if the average of logs were the log of the average',(()=>{ const m=Math.log2((wh(x)+p.g)/2); return Number.isInteger(m)?Q(m):Q(k+j+1,2); })()]]); },
  ln:(x,p,r)=>'(log₂ '+qs(x)+' + log₂ '+p.g+') ÷ 2 = ('+L2_r17bio7(x)+' + '+Math.log2(p.g)+') ÷ 2 = '+r});
/* tilt: a spot's tilt as read, less the dye's bend at its glow, gives the true tilt */
nl('17·bio7.bend',{cite:'the tilt technique',mk:()=>({b:pick([Q(1,2),Q(1,4),Q(3,4)])}),
  say:(p,x,nm)=>'a spot reads a tilt of '+nm+', and at its glow the smooth curve through the genes that should not change sits at '+qs(p.b)+'; give its tilt once the dye’s bend is taken off',
  f:(x,p)=>qlt(p.b,x)&&qlt(x,Q(13))?qsub(x,p.b):null,
  w:(x,p)=>W_r17bio7(qsub(x,p.b),[['the bend is added, not taken off',qa(x,p.b)],['the tilt is read as it stands, the dye taken for biology',x],['the tilt is divided by the bend',qd(x,p.b)]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(p.b)+' = '+r});
/* copy: a whole culture with n copies of a chromosome against the parent's 2 reads log₂(n/2) */
nl('17·bio7.copy',{cite:'the copy technique',mk:()=>({}),
  say:(p,x,nm)=>'every cell of a strain carries '+nm+' copies of a chromosome where the parent carries 2; give the tilt of the probes along it, log₂ of test over parent',
  f:x=>{ const n=wh(x); if(!n||n<4) return null; return L2_r17bio7(Q(n/2))!=null&&n%2===0?Q(L2_r17bio7(Q(n/2))):null; },
  w:x=>{ const n=wh(x), k=Math.log2(n/2); return W_r17bio7(Q(k),[['the extra copies are counted, not the log of the ratio',Q(n-2)],['the ratio is given without its log',Q(n/2)],['log₂ of the copies is taken without dividing by the parent’s 2',Q(k+1)]]); },
  ln:(x,p,r)=>'log₂ ('+qs(x)+' ÷ 2) = '+r});
/* copy: in a mixed culture, a part of the cells carries one extra copy; the average is 2 + p copies a cell */
nl('17·bio7.mix',{cite:'the copy technique',mk:()=>({k:pick([1,2])}),
  say:(p,x,nm)=>'in a culture, '+nm+' cells in every 100 carry '+(p.k===1?'one extra copy':'two extra copies')+' of a chromosome and the rest the usual 2; give the average copies a cell',
  f:(x,p)=>{ const n=wh(x); return n&&n<=100?qa(Q(2),Q(n*p.k,100)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17bio7(qa(Q(2),Q(n*p.k,100)),[['the whole culture is taken to carry the change',Q(2+p.k)],['the changed part alone is counted, not added to the 2',Q(n*p.k,100)],['the extra copies are taken to replace the usual 2',Q(n*(2+p.k),100)]]); },
  ln:(x,p,r)=>'2 + '+qs(x)+'/100 · '+p.k+' = '+r});
/* pool: a tag whose share fell to one m-th over D doublings of the pool grows at r = 1 + tilt/D of the pool's pace */
nl('17·bio7.pool',{cite:'the pool technique',mk:()=>({D:pick([5,6,8,10,12])}),
  say:(p,x,nm)=>'over '+p.D+' doublings of a pool, one tag’s share of the reads falls to its share at the start divided by '+nm+'; give how fast cells with that tag grow, as a share of the pool’s pace',
  f:(x,p)=>{ const k=L2_r17bio7(x); return k!=null&&k>=1&&k<p.D?qsub(Q(1),Q(k,p.D)):null; },
  w:(x,p)=>{ const k=L2_r17bio7(x); return W_r17bio7(qsub(Q(1),Q(k,p.D)),[['the tilt’s size is taken as the pace',Q(k,p.D)],['the tilt is added, though the share fell',qa(Q(1),Q(k,p.D))],['the fall itself is set over the doublings, with no log',qlt(Q(wh(x),p.D),Q(1))?qsub(Q(1),Q(wh(x),p.D)):null]]); },
  ln:(x,p,r)=>'tilt = log₂ (1/'+qs(x)+') = −'+L2_r17bio7(x)+'; 1 + (−'+L2_r17bio7(x)+')/'+p.D+' = '+r});
sd('17·bio7.counts','17·bio7','reads, brightnesses, per-length sums and copy counts',()=>pick([pick([400,500,600,800,900,1000]),pick([4,8,16,32,64,128,256,512]),pick([10,20,25,50]),pick([2,4,8])]));
