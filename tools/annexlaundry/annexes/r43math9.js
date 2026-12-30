/* 43·math9 How Do the Digits and Fractions of a Typical Number Behave? (number theory). Techniques: golden-bound, root-distance,
   fair-digit, step-share, halving-map, fold. No amount with a unit on the page, so no stations and no sources: number links only.
   Numbers only from the page: the halving map ? sends 0 to 0, 1 to 1 and each fake sum of neighbours to the average of their images
   (?(1/3) = 1/4, ?(2/5) = 3/8); Mike's number has its 1s at the factorial places 1, 2, 6, 24, 120; writing 1 to 99 takes 189 digits;
   a fold map (az + b)/(cz + d) has whole entries and ad − bc = 1 (7 · 1 − 2 · 3 = 1).
   No link: the golden-bound scores and the step shares are roots and logs that do not come out as fractions (1/√5, log₂ of a fraction);
   the fold rule's moves on a point need complex numbers, not one number in hand. */
//@nl
const W_r43math9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0&&v<=999?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* the halving map by fake sums: walk down from 0/1 and 1/1, each fake sum's image the average of its neighbours' images.
   fwd: fraction a/b to [image numerator, image denominator, the fake sum of the neighbours' images]; back: binary half to fraction */
const HM_r43math9={
  fwd(a,b){ let L=[0,1],H=[1,1],lv=[0,1],hv=[1,1]; for(let i=0;i<40;i++){ const M=[L[0]+H[0],L[1]+H[1]], d=Math.max(lv[1],hv[1])*2, mv=[(lv[0]*d/lv[1]+hv[0]*d/hv[1])/2,d];
      if(M[0]*b===a*M[1]) return {v:mv,fake:[lv[0]+hv[0],lv[1]+hv[1]]}; if(a*M[1]<M[0]*b){ H=M; hv=mv; } else { L=M; lv=mv; } } return null; },
  back(t,s){ let L=[0,1],H=[1,1],lv=[0,1],hv=[1,1]; for(let i=0;i<12;i++){ const M=[L[0]+H[0],L[1]+H[1]], d=Math.max(lv[1],hv[1])*2, mv=[(lv[0]*d/lv[1]+hv[0]*d/hv[1])/2,d];
      if(mv[0]*s===t*mv[1]) return M; if(t*mv[1]<mv[0]*s){ H=M; hv=mv; } else { L=M; lv=mv; } } return null; }};
/* halving-map: a fraction between 0 and 1 to its binary half */
nl('43·math9.halve',{cite:'the halving-map technique',mk:()=>({}),
  say:(p,x,nm)=>'the halving map sends 0 to 0 and 1 to 1, and the fake sum of two neighbouring fractions to the average of their images; give where it sends '+nm,
  f:x=>{ if(!(x.p>0)||x.p>=x.q||x.q>12) return null; const h=HM_r43math9.fwd(x.p,x.q); if(!h) return null; const r=Q(h.v[0],h.v[1]); return r.q<=12&&!qe(r,x)?r:null; },
  w:x=>{ const h=HM_r43math9.fwd(x.p,x.q); if(!h) return []; const b=HM_r43math9.back(x.p,x.q); return W_r43math9(Q(h.v[0],h.v[1]),[['the images are joined by a fake sum, not averaged',Q(h.fake[0],h.fake[1])],['the map is taken to leave the fraction where it is',x],['the map is run backwards',b?Q(b[0],b[1]):null],['the image is read from the top end, 1 less the image',Q(h.v[1]-h.v[0],h.v[1])]]); },
  ln:(x,p,r)=>'?('+qs(x)+') = the average of its neighbours’ images = '+r});
/* halving-map: a binary half back to the fraction the map sends to it */
nl('43·math9.unhalve',{cite:'the halving-map technique',mk:()=>({}),
  say:(p,x,nm)=>'the halving map sends each fake sum of neighbouring fractions to the average of their images, and so sends some fraction to the binary half '+nm+'; give that fraction',
  f:x=>{ if(!(x.p>0)||x.p>=x.q||x.q>8||(x.q&(x.q-1))!==0||x.q===2) return null; const m=HM_r43math9.back(x.p,x.q); return m?Q(m[0],m[1]):null; },
  w:x=>{ const m=HM_r43math9.back(x.p,x.q); if(!m) return []; const h=HM_r43math9.fwd(x.p,x.q); return W_r43math9(Q(m[0],m[1]),[['the map is taken to leave the half where it is',x],['the map is run forwards, not back',h?Q(h.v[0],h.v[1]):null],['the fraction is mirrored, 1 less the right one',Q(m[1]-m[0],m[1])],['the binary digits are read as the denominator, one over the count of digits',Q(1,Math.log2(x.q)+1)]]); },
  ln:(x,p,r)=>'?('+r+') = '+qs(x)+', so the fraction is '+r});
/* root-distance: Mike's number has its n-th 1 at decimal place n! */
nl('43·math9.place',{cite:'the root-distance technique',mk:()=>({}),
  say:(p,x,nm)=>'a decimal has a 1 at each factorial place, 1, 2, 6, 24, …, and 0 everywhere else; give the place of its 1 number '+nm,
  f:x=>{ const n=wh(x); if(!n||n<3||n>6) return null; let f=1; for(let i=2;i<=n;i++) f*=i; return Q(f); },
  w:x=>{ const n=wh(x); let f=1; for(let i=2;i<=n;i++) f*=i; return W_r43math9(Q(f),[['the factorial of one less is taken',f/n],['the count is squared',n*n],['the place is taken as the count times the one before',n*(n-1)],['the factorial of one more is taken',f*(n+1)]]); },
  ln:(x,p,r)=>qs(x)+'! = '+r});
/* fair-digit: the digits used writing 1, 2, 3, … up to n in a row, no leading zeros */
nl('43·math9.digits',{cite:'the fair-digit technique',mk:()=>({}),
  say:(p,x,nm)=>'the counting numbers 1, 2, 3, … are written in a row after a decimal point, with no leading zeros; give how many digits it takes to reach '+nm,
  f:x=>{ const n=wh(x); if(!n||n<10||n>369) return null; return Q(n<100?9+2*(n-9):189+3*(n-99)); },
  w:x=>{ const n=wh(x), r=n<100?9+2*(n-9):189+3*(n-99), L=n<100?2:3; return W_r43math9(Q(r),[['every number is taken as one digit',n],['every number is given as many digits as the last',L*n],['the one-digit numbers are left out',r-9],['every number is given leading zeros, from 0 up',L*(n+1)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return n<100?'9 + 2 · ('+n+' − 9) = '+r:'189 + 3 · ('+n+' − 99) = '+r; }});
/* fold: a map (az + b)/(cz + d) with whole entries and ad − bc = 1 has d = (1 + bc)/a */
nl('43·math9.fold',{cite:'the fold technique',mk:()=>{ const c=pick([[2,3],[3,5],[2,7],[4,5],[3,3],[1,4],[1,5],[2,4],[1,8],[3,7],[1,2],[2,5]]); return {b:c[0],c:c[1]}; },
  say:(p,x,nm)=>'a fold map z ↦ (az + b)/(cz + d) has whole entries with ad − bc = 1; its a is '+nm+', its b is '+p.b+' and its c is '+p.c+'; give d',
  f:(x,p)=>{ const a=wh(x); if(!a||a<2) return null; const t=1+p.b*p.c; return t%a===0?Q(t/a):null; },
  w:(x,p)=>{ const a=wh(x), t=1+p.b*p.c; return W_r43math9(Q(t/a),[['the 1 is taken to the wrong side, so bc − 1 is divided',Q(p.b*p.c-1,a)],['the 1 is left out',Q(p.b*p.c,a)],['a is multiplied, not divided',t*a],['b and c are added, not multiplied',Q(1+p.b+p.c,a)]]); },
  ln:(x,p,r)=>'d = (1 + '+p.b+' · '+p.c+') ÷ '+qs(x)+' = '+r});
sd('43·math9.counts','43·math9','fractions, places and counts',()=>pick([pick([Q(1,3),Q(2,5),Q(3,5),Q(2,3),Q(1,4),Q(3,4),Q(1,8),Q(3,8),Q(5,8),Q(7,8)]),pick([3,4,5,6]),pick([12,25,50,99,100,120,150,200,7,11])]));
sd('43·math9.halves','43·math9','binary halves',()=>pick([Q(1,4),Q(3,4),Q(1,8),Q(3,8),Q(5,8),Q(7,8)]));
