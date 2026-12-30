/* 30·stat16 Can You Trust a Trial's Verdict? (statistics, rung 30). Techniques: chain-of-boxes, sharpness-weight, agreement,
   missing-corner, flip-count, two-sided-margin, believed-pass, halfway-update.
   Numbers only from the page: 412 records less 87 copies is 325, less 260 off the question is 65; weights 1/width²
   (widths 1, 2, 0.5, 1 give 1, 0.25, 4, 1), sum 6.25, pooled width 1/√6.25 = 0.4; Q = 3.25 for 4 trials, (Q − 3)/Q;
   trial 2 at 3.5 mirrored about the pool 1.5 to −0.5; margin 2, estimate −0.4, width 0.8, tests 2.0 and 3.0;
   belief 0.3, 0.4, 0.3 on gains 0, 1.5, 2.8 with powers 0.025, 0.32, 0.80, averaged to about 0.38.
   The made-up cases are said as cases. Kilograms a row appear on the page only as gains to be pooled, so no stations:
   number links only.
   No link: the flip count needs the four-cell count, a sum of many chances that does not come out in small fractions;
   the halfway update needs powers of e and bell areas that are not exact. */
//@nl
const W_r30stat16=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r30stat16=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const RT_r30stat16=v=>{ if(!v||!(v.p>0)) return null; const a=isq(v.p), b=isq(v.q); return a&&b?Q(a,b):null; };
/* chain-of-boxes: each box is the one above less what left */
nl('30·stat16.boxes',{cite:'the chain-of-boxes technique',mk:()=>({c:pick([20,40,60,87]),o:pick([100,150,200,260])}),
  say:(p,x,nm)=>'a review’s search finds '+nm+' records; '+p.c+' of them are copies of trials found twice, and of the rest '+p.o+' are off the question: give the records left to read in full, each box the one above less what left',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.c+p.o&&n<=999?Q(n-p.c-p.o):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30stat16(Q(n-p.c-p.o),[['the copies are not taken off',n-p.o],['the records off the question are kept',n-p.c],['the copies are added back, not taken off',n-p.o+p.c]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.c+' − '+p.o+' = '+r});
/* sharpness-weight: a trial's weight is one over its spread, the square of its width */
nl('30·stat16.weight',{cite:'the sharpness-weight technique',mk:()=>({}),
  say:(p,x,nm)=>'a trial reports its gain with width '+nm+'; give its weight in the pool, one over its spread',
  f:x=>{ if(!qpos(x)) return null; const v=qi(qm(x,x)); return OK_r30stat16(v)?v:null; },
  w:x=>W_r30stat16(qi(qm(x,x)),[['the width is not squared',qi(x)],['the spread itself is used, not one over it',qm(x,x)],['one over twice the width is used',qi(qm(x,Q(2)))]]),
  ln:(x,p,r)=>'1 ÷ '+qs(x)+'² = '+r});
/* sharpness-weight: the pooled width is one over the root of the sum of the weights */
nl('30·stat16.pool',{cite:'the sharpness-weight technique',mk:()=>({}),
  say:(p,x,nm)=>'independent trials of one effect are pooled, each weighed by one over its spread, and their weights add to '+nm+'; give the width of the pooled effect',
  f:x=>{ const v=RT_r30stat16(x); return v&&OK_r30stat16(qi(v))?qi(v):null; },
  w:x=>W_r30stat16(qi(RT_r30stat16(x)),[['one over the sum is taken as the width, not as the spread',qi(x)],['the root of the sum is taken as the width, not turned over',RT_r30stat16(x)],['the sum is squared, not rooted',qi(qm(x,x))]]),
  ln:(x,p,r)=>'1 ÷ √'+qs(x)+' = '+r});
/* agreement: the share of the scatter beyond chance is (Q − (k − 1))/Q */
nl('30·stat16.agree',{cite:'the agreement technique',mk:()=>({k:pick([3,4,5,6])}),
  say:(p,x,nm)=>'the weighed square misses of '+p.k+' trials from their pooled effect add to '+nm+', and with agreement the sum would be about the trials less one; give the share of the scatter beyond chance',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.k-1),x)) return null; const v=qd(qsub(x,Q(p.k-1)),x); return OK_r30stat16(v)?v:null; },
  w:(x,p)=>W_r30stat16(qd(qsub(x,Q(p.k-1)),x),[['the trials are not taken less one',qd(qsub(x,Q(p.k)),x)],['the share chance accounts for is given',qd(Q(p.k-1),x)],['the excess is not divided by Q',qsub(x,Q(p.k-1))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+(p.k-1)+') ÷ '+qs(x)+' = '+r});
/* missing-corner: an unpartnered trial e above the pooled gain gets a mirrored partner e below it */
nl('30·stat16.mirror',{cite:'the missing-corner technique',mk:()=>({e:pick([1,2,3])}),
  say:(p,x,nm)=>'the pooled gain is '+nm+', and a blurred trial with no partner sits '+p.e+' above it; give the gain of the mirrored partner put in its place on the far side',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.e),x)) return null; const v=qsub(x,Q(p.e)); return OK_r30stat16(v)?v:null; },
  w:(x,p)=>W_r30stat16(qsub(x,Q(p.e)),[['the blurred trial’s own gain is given',qa(x,Q(p.e))],['the distance from the pool is given as the gain',p.e],['the distance is halved',qsub(x,Q(p.e,2))]]),
  ln:(x,p,r)=>qs(x)+' − '+p.e+' = '+r});
/* two-sided-margin: the test that decides is the margin less the estimate's distance from 0, over the width */
nl('30·stat16.margin',{cite:'the two-sided-margin technique',mk:()=>({d:pick([Q(-2,5),Q(2,5),Q(-1,2),Q(1,4),Q(-1,4)]),w:pick([Q(1,2),Q(4,5),Q(1)])}),
  say:(p,x,nm)=>'two mixes are to be shown alike within a margin of '+nm+' either way; the estimated difference is '+qs(p.d)+' with width '+qs(p.w)+': give the smaller of the two one-sided test numbers, the one that decides',
  f:(x,p)=>{ const a=p.d.p<0?qn(p.d):p.d; if(!qpos(x)||!qlt(a,x)) return null; const v=qd(qsub(x,a),p.w); return OK_r30stat16(v)?v:null; },
  w:(x,p)=>{ const a=p.d.p<0?qn(p.d):p.d; return W_r30stat16(qd(qsub(x,a),p.w),[['the larger of the two is given',qd(qa(x,a),p.w)],['the estimate is left out',qd(x,p.w)],['the gap is multiplied by the width, not divided',qm(qsub(x,a),p.w)]]); },
  ln:(x,p,r)=>{ const a=p.d.p<0?qn(p.d):p.d; return '('+qs(x)+' − '+qs(a)+') ÷ '+qs(p.w)+' = '+r; }});
/* believed-pass: the power averaged over the belief, here two possible gains */
nl('30·stat16.belief',{cite:'the believed-pass technique',mk:()=>({h:pick([Q(1,2),Q(2,3),Q(3,4)]),s:pick([Q(1,4),Q(1,3)])}),
  say:(p,x,nm)=>'a planned trial has power '+nm+' if the gain is as large as hoped; the team believes that gain with chance '+qs(p.h)+', and otherwise a smaller gain at which the power is '+qs(p.s)+': give the believed pass chance',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(1),x)) return null; const v=qa(qm(p.h,x),qm(qsub(Q(1),p.h),p.s)); return OK_r30stat16(v)?v:null; },
  w:(x,p)=>W_r30stat16(qa(qm(p.h,x),qm(qsub(Q(1),p.h),p.s)),[['the power at the hoped gain is quoted',x],['the smaller gain is left out of the average',qm(p.h,x)],['the belief is taken as even',qm(qa(x,p.s),Q(1,2))],['the two chances are swapped',qa(qm(qsub(Q(1),p.h),x),qm(p.h,p.s))]]),
  ln:(x,p,r)=>qs(p.h)+' × '+qs(x)+' + '+qs(qsub(Q(1),p.h))+' × '+qs(p.s)+' = '+r});
sd('30·stat16.counts','30·stat16','records, widths, weights and powers',()=>pick([pick([412,500,640,800]),pick([Q(1,2),2,3,Q(1,3)]),pick([Q(25,4),4,9,16,Q(9,4)]),pick([Q(3,4),Q(4,5),Q(1,2),6,8,12,2,3])]));
