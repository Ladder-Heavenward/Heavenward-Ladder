/* 15·stat5 How Do You See a Shape in a Pile of Readings? (statistics, rung 15). Techniques: bin-rule, least-miss bucket, binned-spread,
   bump-sum, grain-age, shape-plot, shared-shape. Numbers only from the page: 64 readings, quartile gap 8, width 2 · 8 ÷ cube root of 64
   = 4; 6 halvings, 7 bins; a bucket's miss is the sum of squared differences from its mean; spread squared 32.5 less 25/12 for bins 5
   wide; tents of half-width w and height 1/(nw), five readings, w = 1, height 0.2; the youngest cluster 412, 418, 421, 425, mean 419;
   the i-th of n sorted readings at the share (i − ½)/n. Other counts, gaps and widths are made-up cases.
   No link: the shared-shape technique averages whole runs rank by rank, lists and not one number in hand. */
//@nl
const W_r15stat5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const CB_r15stat5=n=>{ for(let c=2;c<=12;c++) if(c*c*c===n) return c; return null; };
/* bin-rule, quartile rule: width = 2 × quartile gap ÷ cube root of the count */
nl('15·stat5.width',{cite:'the bin-rule technique',mk:()=>pick([{n:8,c:2},{n:27,c:3},{n:64,c:4},{n:125,c:5},{n:216,c:6},{n:1000,c:10}]),
  say:(p,x,nm)=>'a pile of '+p.n.toLocaleString('en-US')+' readings has a gap of '+nm+' between its quartiles; give the bin width by the quartile rule',
  f:(x,p)=>qpos(x)&&qlt(x,Q(400))?qd(qm(Q(2),x),Q(p.c)):null,
  w:(x,p)=>{ const r=Math.round(Math.sqrt(p.n)); return W_r15stat5(qd(qm(Q(2),x),Q(p.c)),[['the square root of the count is used, not the cube root',r*r===p.n?qd(qm(Q(2),x),Q(r)):null],['the quartile gap is not doubled',qd(x,Q(p.c))],['the gap is divided by the count itself',qd(qm(Q(2),x),Q(p.n))],['the cube root is multiplied, not divided',qm(qm(Q(2),x),Q(p.c))]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' ÷ ∛'+p.n+' = 2 × '+qs(x)+' ÷ '+p.c+' = '+r});
/* bin-rule, halving rule: one more bin than the halvings that bring the count to 1 */
nl('15·stat5.halve',{cite:'the bin-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'a pile holds '+nm+' readings, a power of 2; give the number of bins by the halving rule, one more than the times the count can be halved before it reaches 1',
  f:x=>{ const n=wh(x); if(!n||n<4||n>4096) return null; let m=0; while(Math.pow(2,m)<n) m++; return Math.pow(2,m)===n?Q(m+1):null; },
  w:x=>{ const n=wh(x); let m=0; while(Math.pow(2,m)<n) m++; return W_r15stat5(Q(m+1),[['the one more is forgotten',m],['the count is halved once, not counted in halvings',n/2],['the square root of the count is taken, the older rule',Number.isInteger(Math.sqrt(n))?Math.sqrt(n):null],['the halving that reaches 1 is counted twice',m+2]]); },
  ln:(x,p,r)=>{ const n=wh(x); let m=0; while(Math.pow(2,m)<n) m++; return qs(x)+' halves to 1 in '+m+' steps: '+m+' + 1 = '+r; }});
/* least-miss bucket: a bucket of two counts misses by the squared gap over 2 */
nl('15·stat5.bucket',{cite:'the least-miss bucket technique',mk:()=>({k:pick([1,2,8,9,10,4])}),
  say:(p,x,nm)=>'a bucket stores two neighbouring counts, '+nm+' and '+p.k+', as their mean; give its miss, the sum of squared differences from that mean',
  f:(x,p)=>{ const n=wh(x); return n&&n!==p.k&&n<=40?qd(Q((n-p.k)*(n-p.k)),Q(2)):null; },
  w:(x,p)=>{ const d=Math.abs(wh(x)-p.k); return W_r15stat5(Q(d*d,2),[['the gap is squared but the mean is not used',d*d],['the gap is halved, not squared',Q(d,2)],['only one count’s squared miss is taken',Q(d*d,4)]]); },
  ln:(x,p,r)=>{ const n=wh(x), m=Q(n+p.k,2); return 'mean '+qs(m)+': 2 × ('+qs(x)+' − '+qs(m)+')² = '+r; }});
/* binned-spread: the spread squared from bin middles is too large by h²/12 */
nl('15·stat5.sheppard',{cite:'the binned-spread technique',mk:()=>({h:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a spread squared worked out from bin middles is '+nm+', and the bins are '+p.h+' wide, narrow against the spread; give the corrected spread squared',
  f:(x,p)=>{ const r=qsub(x,Q(p.h*p.h,12)); return qpos(x)&&qlt(Q(p.h*p.h,6),x)&&qlt(x,Q(900))?r:null; },
  w:(x,p)=>W_r15stat5(qsub(x,Q(p.h*p.h,12)),[['the width is not squared',qsub(x,Q(p.h,12))],['the correction is added, not taken off',qa(x,Q(p.h*p.h,12))],['the width squared is taken off whole',qlt(Q(p.h*p.h),x)?qsub(x,Q(p.h*p.h)):null],['the width squared is put over 6',qsub(x,Q(p.h*p.h,6))]]),
  ln:(x,p,r)=>qs(x)+' − '+p.h+'²/12 = '+r});
/* bump-sum: a tent of half-width w over each of n readings stands 1/(nw) high */
nl('15·stat5.tent',{cite:'the bump-sum technique',mk:()=>({w:pick([1,2,Q(1,2),3])}),
  say:(p,x,nm)=>'a smooth outline of '+nm+' readings sets a tent of half-width '+qs(Q(p.w))+' over each, so that all the tents together have area 1; give each tent’s height at its reading',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=12?qi(qm(Q(n),Q(p.w))):null; },
  w:(x,p)=>{ const n=wh(x); return W_r15stat5(qi(qm(Q(n),Q(p.w))),[['the tents are given area 1 each',qi(Q(p.w))],['the full base 2w is used as if the tent were a block',qi(qm(Q(2*n),Q(p.w)))],['the half-width is left out',Q(1,n)]]); },
  ln:(x,p,r)=>'height = 1 ÷ ('+qs(x)+' × '+qs(Q(p.w))+') = '+r});
/* grain-age: the youngest cluster of four overlapping ages, by its mean */
nl('15·stat5.grain',{cite:'the grain-age technique',mk:()=>({a:pick([[6,9,13],[2,5,8],[4,4,6],[3,7,10],[1,6,9]])}),
  say:(p,x,nm)=>'the youngest cluster of overlapping zircon ages in a sandstone is '+nm+' and '+p.a.map(d=>d+' more').join(', ')+', in millions of years; give the oldest the sandstone can be',
  f:(x,p)=>qpos(x)&&wh(x)&&qlt(x,Q(990))?qa(x,Q(p.a[0]+p.a[1]+p.a[2],4)):null,
  w:(x,p)=>W_r15stat5(qa(x,Q(p.a[0]+p.a[1]+p.a[2],4)),[['the single youngest grain is taken',x],['the mean is taken over three, the youngest left out',qa(x,Q(p.a[0]+p.a[1]+p.a[2],3))],['the oldest grain of the cluster is taken',qa(x,Q(p.a[2]))]]),
  ln:(x,p,r)=>qs(x)+' + ('+p.a.join(' + ')+') ÷ 4 = '+r});
/* shape-plot: the i-th of n sorted readings sits at the share (i − ½)/n */
nl('15·stat5.share',{cite:'the shape-plot technique',mk:()=>({i:pick([1,2,3])}),
  say:(p,x,nm)=>'readings are sorted to plot against a claimed shape; give the share of the way through at which the '+['','first','second','third'][p.i]+' of '+nm+' sorted readings sits',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.i&&n<=6?Q(2*p.i-1,2*n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r15stat5(Q(2*p.i-1,2*n),[['the place over the count is taken, the half left off',Q(p.i,n)],['the place over one more than the count',Q(p.i,n+1)],['the half is added, not taken off',Q(2*p.i+1,2*n)]]); },
  ln:(x,p,r)=>'('+p.i+' − ½) ÷ '+qs(x)+' = '+r});
sd('15·stat5.counts','15·stat5','counts of readings, gaps and ages',()=>pick([pick([8,27,64,125,216]),pick([16,32,64,128,256]),pick([3,4,5,6]),pick([412,320,250,580]),pick([Q(65,2),30,18,40])]));
