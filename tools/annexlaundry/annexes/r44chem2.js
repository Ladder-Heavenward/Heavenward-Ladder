/* 44·chem2 Can Counting Ring Levels Predict a Reaction? (organic chemistry). Techniques: twisted-ring, ball-count, ring-current,
   twist-and-count, zero-sum, place-cost, bend-count. No amount with a unit the walk could carry (the shifts in ppm are read as signs and
   sides, not worked on), so no stations and no sources: number links on the counts the page works with.
   Numbers only from the page: a twisted ring of n atoms has its levels in pairs, one alone at the top only when n is odd; a ball's
   full counts are 2(n + 1)², 2, 8, 18, 32, 50, 72 (sixty carbons less ten make 50); an odd chain's middle level is a(1, 0, −1, 0, …)
   (a chain of five: 1/√3 each, shares of a third); the methylbenzene radical's 4/7 and 1/7.
   No link: ring-current and twist-and-count give a side or a verdict (heat or light), not a number; place-cost and the bend-count's
   angles come out as roots or measured degrees. */
//@nl
const W_r44chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0&&v<=999?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* ball-count: a cloud on a ball filled up to shapes of type n holds 2(1 + 3 + … + (2n + 1)) = 2(n + 1)² electrons */
nl('44·chem2.ball',{cite:'the ball-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a cloud on a ball fills every level from the bottom up to the shapes of type '+nm+', 2ℓ + 1 shapes of type ℓ and two electrons to a shape; give the electrons it holds',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=20?Q(2*(n+1)*(n+1)):null; },
  w:x=>{ const n=wh(x); return W_r44chem2(Q(2*(n+1)*(n+1)),[['one electron is put in each shape',(n+1)*(n+1)],['the type itself is squared, not one more',2*n*n],['only the top level’s shapes are filled',2*(2*n+1)],['the shapes are counted as n + 1 to a level',2*(n+1)*(n+2)/2]]); },
  ln:(x,p,r)=>'2(1 + 3 + … + (2 · '+qs(x)+' + 1)) = 2 · ('+qs(x)+' + 1)² = '+r});
/* ball-count: electrons to take away to reach the full count below, 2(n + 1)² */
nl('44·chem2.strip',{cite:'the ball-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a cloud spread over a ball holds '+nm+' electrons, and a ball’s full counts are 2, 8, 18, 32, 50, 72, …, twice a square; give the electrons to take away to reach the full count below',
  f:x=>{ const e=wh(x); if(!e||e<3||e>999) return null; let n=1; while(2*(n+1)*(n+1)<=e) n++; const r=e-2*n*n; return r>0?Q(r):null; },
  w:x=>{ const e=wh(x); let n=1; while(2*(n+1)*(n+1)<=e) n++; let s=1; while((s+1)*(s+1)<=e) s++; return W_r44chem2(Q(e-2*n*n),[['the next full count up is reached by adding',2*(n+1)*(n+1)-e],['the full counts are taken as squares, not twice squares',e-s*s],['one full count too low is aimed at',n>1?e-2*(n-1)*(n-1):null]]); },
  ln:(x,p,r)=>{ const e=wh(x); let n=1; while(2*(n+1)*(n+1)<=e) n++; return 'full count below: 2 · '+n+'² = '+(2*n*n)+'; '+qs(x)+' − '+(2*n*n)+' = '+r; }});
/* twisted-ring: a ring of n atoms with one twist has its levels in pairs, with one alone at the top only when n is odd */
nl('44·chem2.twist',{cite:'the twisted-ring technique',mk:()=>({}),
  say:(p,x,nm)=>'a ring of '+nm+' atoms has one twist, so its levels are 2cos((2k + 1)π/n); give how many different levels it has',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=60?Q(Math.ceil(n/2)):null; },
  w:x=>{ const n=wh(x); return W_r44chem2(Q(Math.ceil(n/2)),[['the flat ring’s count is used, two levels alone',Math.floor(n/2)+1],['every level is taken to stand alone',n],['the lone level at the top is forgotten',Math.floor(n/2)],['the pairs are counted twice and the lone one once',n%2?n:null]]); },
  ln:(x,p,r)=>qs(x)+(wh(x)%2?' is odd: pairs and one alone at the top, ':' is even: every level paired, ')+r});
/* zero-sum: an odd chain of n atoms has its middle level on every other atom, a, 0, −a, 0, …, so each holds 2/(n + 1) of the odd electron */
nl('44·chem2.chain',{cite:'the zero-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain of '+nm+' carbons, an odd number, shares one cloud with one electron left over; give the share of the odd electron on an end carbon',
  f:x=>{ const n=wh(x); return n&&n>=3&&n%2===1&&n<=23?Q(2,n+1):null; },
  w:x=>{ const n=wh(x); return W_r44chem2(Q(2,n+1),[['the odd electron is spread evenly over every carbon',Q(1,n)],['the carbons with 0 are counted, not the others',n>3?Q(2,n-1):null],['the sum of squares is taken over every carbon',Q(1,n+1)],['it is shared between the two ends alone',Q(1,2)]]); },
  ln:(x,p,r)=>'numbers a, 0, −a, … on '+qs(x)+' carbons: ('+qs(x)+' + 1)/2 = '+((wh(x)+1)/2)+' of them are not 0, so a² = '+r});
sd('44·chem2.counts','44·chem2','atoms in a ring or chain, electrons in a cloud',()=>pick([pick([3,5,7,9]),pick([4,5,6,7,8,9,10,16,18]),pick([3,5,7,9,11,13,15]),pick([60,70,36,20,10,40]),pick([1,2,3,4,5])]));
