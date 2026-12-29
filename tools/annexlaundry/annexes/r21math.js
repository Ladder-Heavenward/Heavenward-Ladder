/* 21·math Can Dropped Needles Measure Pi? (probability, rung 21). Techniques: share-of-area, needle, say-over-what, four-pin,
   split-in-copies. Numbers only from the page: a point dropped evenly, chance = part's area over the whole; a ribbon cut at x, the
   longer piece cut again, makes a triangle with chance x/(1 − x); n drops with k crossings estimate π as 2ℓn/(dk) (100 drops, 63
   crossings); a random chord beats the triangle's side with chance 1/3, 1/2 or 1/4 by its dropping rule; four pins fail to be corners
   with chance 4 × mean triangle over the region (1/12 on a triangle: 2/3); M(x) = 1 + 2(x − 2)/(x − 1) cars for a kerb 2 to 3 long.
   No amount with a real unit is worked (the ribbon's metre and the boards are only lengths in a ratio), so number links only.
   No station; every technique linked. Answers are shares and counts as fractions; π itself never appears, only its estimate. */
//@nl
const W3_r21math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21math=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* share-of-area: a point dropped evenly in a region; the chance of an event is its part's area over the whole */
nl('21·math.share',{cite:'the share-of-area technique',mk:()=>({a:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a point is dropped evenly in a region of area '+nm+' square units, and the event happens in a part of area '+p.a+(p.a===1?' square unit':' square units')+'; give the chance of the event',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)||x.p<=p.a*x.q) return null; const r=qd(Q(p.a),x); return ok_r21math(r)?r:null; },
  w:(x,p)=>W3_r21math(qd(Q(p.a),x),[['the whole is set over the part',qd(x,Q(p.a))],['the part is taken from the whole and that set over the whole, the chance it does not happen',qd(qa(x,Q(-p.a)),x)],['two outcomes, so a half',Q(1,2)]]),
  ln:(x,p,r)=>'chance = part ÷ whole = '+p.a+' ÷ '+qs(x)+' = '+r});
/* share-of-area: one cut at x, the longer piece cut again evenly; it makes a triangle only in a stretch x of the 1 − x left */
nl('21·math.ribbon',{cite:'the share-of-area technique',mk:()=>({}),
  say:(p,x,nm)=>'a stick is cut once '+nm+' tenths of its length from one end, fewer than five, and the longer piece is cut again at an even place; give the chance the three pieces make a triangle',
  f:x=>{ const n=wh(x); if(!n||n<1||n>4) return null; return Q(n,10-n); },
  w:x=>{ const n=wh(x); return W3_r21math(Q(n,10-n),[['the chance for two even cuts is used, as if both were even in the square',Q(1,4)],['the first cut is set over the whole stick, not over the longer piece',Q(n,10)],['the longer piece is set over the first cut',Q(10-n,n)]]); },
  ln:(x,p,r)=>'x ÷ (1 − x) = '+qs(x)+'/10 ÷ '+(10-wh(x))+'/10 = '+r});
/* needle: n drops with k crossings estimate π as 2ℓn/(dk) */
nl('21·math.needle',{cite:'the needle technique',mk:()=>pick([{k:5,l:1,d:1},{k:6,l:1,d:1},{k:7,l:1,d:1},{k:8,l:1,d:1},{k:9,l:1,d:1},{k:10,l:1,d:1},{k:11,l:1,d:1},{k:12,l:1,d:1},{k:7,l:1,d:2},{k:7,l:3,d:4}]),
  say:(p,x,nm)=>'a needle '+(p.l===p.d?'as long as the boards are wide':p.l+'/'+p.d+' as long as the boards are wide')+' is dropped '+nm+' times and lands across a crack '+p.k+' times; give the estimate of π this makes',
  f:(x,p)=>{ const n=wh(x); if(!n||n<=p.k) return null; const r=Q(2*p.l*n,p.d*p.k); return ok_r21math(r)&&r.p>=5*r.q/2&&r.p<=4*r.q?r:null; },
  w:(x,p)=>{ const n=wh(x); return W3_r21math(Q(2*p.l*n,p.d*p.k),[['the crossing share is given, not the estimate',Q(p.k,n)],['the 2 is left out',Q(p.l*n,p.d*p.k)],['the needle’s length over the boards’ width is turned over',Q(2*p.d*n,p.l*p.k)],['the share is taken as the chance ℓ/d, with no π in it',Q(p.l*n,p.d*p.k)]]); },
  ln:(x,p,r)=>'π ≈ 2ℓn/(dk) = 2 · '+(p.l===p.d?'':p.l+'/'+p.d+' · ')+qs(x)+' ÷ '+p.k+' = '+r});
/* say-over-what: chords drawn by a stated dropping rule beat the triangle's side in a known share: a third, a half or a quarter */
nl('21·math.chord',{cite:'the say-over-what technique',mk:()=>pick([{r:'with both ends dropped evenly on the rim',s:Q(1,3)},{r:'with the middle dropped evenly along a radius',s:Q(1,2)},{r:'with the middle dropped evenly in the disc',s:Q(1,4)}]),
  say:(p,x,nm)=>'chords of a circle, '+nm+' of them, are drawn '+p.r+'; give how many, on average, are longer than a side of the triangle with three equal sides set in the circle',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2) return null; const r=qm(x,p.s); return ok_r21math(r)?r:null; },
  w:(x,p)=>W3_r21math(qm(x,p.s),[['another dropping rule’s share, a third, is used',qm(x,Q(1,3))],['another dropping rule’s share, a half, is used',qm(x,Q(1,2))],['another dropping rule’s share, a quarter, is used',qm(x,Q(1,4))],['the chords that are shorter are counted',qm(x,qa(Q(1),qm(p.s,Q(-1))))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.s)+' = '+r});
/* four-pin: four pins fail to be the corners of a dentless figure with chance 4 × mean triangle over the region */
nl('21·math.pins',{cite:'the four-pin technique',mk:()=>({}),
  say:(p,x,nm)=>'in a dentless region the mean area of the triangle of three points dropped evenly is the region’s area divided by '+nm+'; give the chance that four points dropped evenly are the corners of a dentless four-sided figure',
  f:x=>{ const n=wh(x); if(!n||n<5||n>99) return null; const r=Q(n-4,n); return ok_r21math(r)?r:null; },
  w:x=>{ const n=wh(x); return W3_r21math(Q(n-4,n),[['only one point is taken as able to fall inside',Q(n-1,n)],['the chance a point falls inside is given',Q(4,n)],['the four is put in the share once only',Q(1,n)]]); },
  ln:(x,p,r)=>'1 − 4 · 1/'+qs(x)+' = '+r});
/* split-in-copies: on a line x units long, 2 ≤ x ≤ 3, the mean count of unit rods is 1 + 2(x − 2)/(x − 1); n such lines hold n times it */
nl('21·math.kerb',{cite:'the split-in-copies technique',mk:()=>{ const L=pick([22,24,25,26,28,30]); return {L,M:qa(Q(1),Q(2*(L-20),L-10))}; },
  say:(p,x,nm)=>'rods one unit long are laid one by one, each at an even place among those where it still fits, until none fits, along each of '+nm+' lines '+qs(Q(p.L,10))+' units long; give the mean count of rods on them all',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>60) return null; const r=qm(x,p.M); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const L=p.L; return W3_r21math([qm(x,p.M)][0],[['only one of the two gaps the first rod leaves is counted',qm(x,qa(Q(1),Q(L-20,L-10)))],['the first rod is left out',qm(x,Q(2*(L-20),L-10))],['each line is taken as filled end to end, a rod each unit',qm(x,Q(L,10))],['each line is taken to hold just one rod',x]]); },
  ln:(x,p,r)=>qs(x)+' × (1 + 2('+qs(Q(p.L,10))+' − 2) ÷ ('+qs(Q(p.L,10))+' − 1)) = '+qs(x)+' × '+qs(p.M)+' = '+r});
sd('21·math.counts','21·math','drops, chords, regions and line counts',()=>pick([pick([1,2,3,4]),pick([8,11,14,15,22,33]),pick([12,24,36,60]),pick([3,6,9]),pick([8,12,16])]));
