/* 8·math Can Golden Steps Write Every Number? (number theory, rung 8). Techniques: paving, golden-step, smallest-part, golden-power,
   split-list, two-heap, ratio, drummer, kin, numeral. No amount with a unit on the page (the miles of the mile rule are a head trick
   on golden steps, not a measurement), so no stations and no sources: number links only, on the counts the page works with.
   Numbers only from the page: golden steps 1, 2, 3, 5, 8, 13, … (T(1) = 1, T(2) = 2); the mile rule moves each part up a step;
   φ about 1.618, φ² about 2.618; drum rates 1 and √2 a second; x = n + 1/x gives x² − nx − 1 = 0; spreadsheet columns are base
   twenty-six with digits 1 to 26 (A to Z), two letters reaching ZZ = 702.
   No link: golden-power writes rows of 0s and 1s, a string, not an amount; the ratio technique gives a verdict (the mover wins or
   not), not a number. */
//@nl
const G_r08math=[1,2,3,5,8,13,21,34,55,89,144,233,377,610,987,1597,2584];
const PHI_r08math=(1+Math.sqrt(5))/2;
const W3_r08math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* the greedy golden-step sum, biggest part first */
const Z_r08math=n=>{ const o=[]; while(n>0){ const g=G_r08math.filter(g=>g<=n).pop(); o.push(g); n-=g; } return o; };
/* paving: a strip 2 wide and n long, slabs 1 by 2: T(n) = T(n − 1) + T(n − 2), T(1) = 1, T(2) = 2 */
nl('8·math.pave',{cite:'the paving technique',mk:()=>({}),
  say:(p,x,nm)=>'a path 2 units wide and '+nm+' units long is paved with slabs 1 unit by 2, each lying across it or along it; give how many pavings there are',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=15?Q(G_r08math[n-1]):null; },
  w:x=>{ const n=wh(x); return W3_r08math(Q(G_r08math[n-1]),[['the count is read one place early, for a strip one shorter',G_r08math[n-2]],['the count is read one place late, for a strip one longer',G_r08math[n]],['the two shorter counts are multiplied, not added',G_r08math[n-2]*G_r08math[n-3]],['each slab is taken to lie across, one paving a unit of length',n]]); },
  ln:(x,p,r)=>'T(n) = T(n − 1) + T(n − 2) from T(1) = 1, T(2) = 2: 1, 2, 3, 5, 8, … so T('+qs(x)+') = '+r});
/* golden-step: the greedy rule takes the biggest golden step that fits; what is left */
nl('8·math.greedy',{cite:'the golden-step technique',mk:()=>({}),
  say:(p,x,nm)=>'the greedy rule writes '+nm+' as a golden-step sum, taking first the biggest golden step that fits; give what is left after that first part',
  f:x=>{ const n=wh(x); if(n===null||n<4||n>999||G_r08math.includes(n)) return null; return Q(n-Z_r08math(n)[0]); },
  w:x=>{ const n=wh(x), g=Z_r08math(n)[0], i=G_r08math.indexOf(g); return W3_r08math(Q(n-g),[['the step before the biggest one that fits is taken first',n-G_r08math[i-1]],['the biggest step is given, not what is left',g],['the next step up is taken, and the gap to it given',G_r08math[i+1]-n]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'the biggest golden step at most '+n+' is '+Z_r08math(n)[0]+': '+n+' − '+Z_r08math(n)[0]+' = '+r; }});
/* golden-step: the mile rule, each part of the golden-step sum moved up one step */
nl('8·math.miles',{cite:'the golden-step technique',mk:()=>({}),
  say:(p,x,nm)=>'a distance of '+nm+' miles is changed into kilometres by the mile rule: write it as a golden-step sum, move each part up one golden step and add; give the kilometres the rule gives',
  f:x=>{ const n=wh(x); if(n===null||n<4||n>600) return null; const r=Z_r08math(n).reduce((s,g)=>s+G_r08math[G_r08math.indexOf(g)+1],0); return r<=999?Q(r):null; },
  w:x=>{ const n=wh(x), z=Z_r08math(n), up=k=>G_r08math[G_r08math.indexOf(k)+1], r=z.reduce((s,g)=>s+up(g),0);
    return W3_r08math(Q(r),[['the parts are moved down a step, as for kilometres into miles',z.includes(1)?null:z.reduce((s,g)=>s+G_r08math[G_r08math.indexOf(g)-1],0)],['only the biggest part is moved up',up(z[0])+n-z[0]],['each part is moved up two steps',z.reduce((s,g)=>s+G_r08math[G_r08math.indexOf(g)+2],0)],['the miles are doubled',2*n]]); },
  ln:(x,p,r)=>{ const z=Z_r08math(wh(x)); return qs(x)+' = '+z.join(' + ')+', each up a step: '+z.map(g=>G_r08math[G_r08math.indexOf(g)+1]).join(' + ')+' = '+r; }});
/* smallest-part: in the take-at-most-twice game the winning move takes the smallest part of the heap's golden-step sum */
nl('8·math.nim',{cite:'the smallest-part technique',mk:()=>({}),
  say:(p,x,nm)=>'in the game where each move takes at least one counter and at most twice the last, the first move not the whole heap, a heap of '+nm+' counters is to be played; give the counters the smallest-part technique takes first',
  f:x=>{ const n=wh(x); if(n===null||n<4||n>999||G_r08math.includes(n)) return null; const z=Z_r08math(n); return Q(z[z.length-1]); },
  w:x=>{ const n=wh(x), z=Z_r08math(n); return W3_r08math(Q(z[z.length-1]),[['the largest part is taken',z[0]],['one counter is taken, to keep the limit low',1],['the next part up from the smallest is taken',z.length>2?z[z.length-2]:null],['the heap is halved',n%2===0?n/2:null],['what is left after the largest part is taken',n-z[0]]]); },
  ln:(x,p,r)=>{ const z=Z_r08math(wh(x)); return qs(x)+' = '+z.join(' + ')+': the smallest part is '+r; }});
/* two-heap: the lost pairs are (⌊nφ⌋, ⌊nφ²⌋); the larger heap */
nl('8·math.heaps',{cite:'the two-heap technique',mk:()=>({}),
  say:(p,x,nm)=>'in the two-heap game the lost pairs are the whole parts of nφ and nφ², with φ about 1.618 and φ² about 2.618; give the larger heap of the pair with n = '+nm,
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=380?Q(Math.floor(n*PHI_r08math*PHI_r08math)):null; },
  w:x=>{ const n=wh(x), r=Math.floor(n*PHI_r08math*PHI_r08math); return W3_r08math(Q(r),[['the lost pairs are taken as (n, 2n)',2*n],['the smaller heap, the whole part of nφ, is given',Math.floor(n*PHI_r08math)],['nφ² is rounded up, not down',r+1],['nφ² is taken as n² + n',n*n+n]]); },
  ln:(x,p,r)=>'whole part of '+qs(x)+' · 2.618… = '+r});
/* drummer: fast beats in the first n seconds; the counts ⌊k√2⌋ − ⌊(k − 1)√2⌋ add to ⌊n√2⌋ */
nl('8·math.beats',{cite:'the drummer technique',mk:()=>({}),
  say:(p,x,nm)=>'a slow drum beats once a second and a fast one √2 times as often, and the fast count in second k is ⌊k√2⌋ − ⌊(k − 1)√2⌋; give the fast beats from the start to the end of second '+nm+', all together',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=700?Q(Math.floor(n*Math.SQRT2)):null; },
  w:x=>{ const n=wh(x), r=Math.floor(n*Math.SQRT2); return W3_r08math(Q(r),[['each second is taken to hold one fast beat',n],['each second is taken to hold two fast beats',2*n],['n√2 is rounded up, not down',r+1],['the slow beats are added in',r+n]]); },
  ln:(x,p,r)=>'the counts add up to ⌊'+qs(x)+'√2⌋ = ⌊'+qs(x)+' · 1.414…⌋ = '+r});
/* kin: x = n + 1/x, so x² − nx − 1 = 0, and the quadratic formula puts n² + 4 under the root */
nl('8·math.kinroot',{cite:'the kin technique',mk:()=>({}),
  say:(p,x,nm)=>'a rectangle keeps its shape when '+nm+' squares are cut off, so its long over short x has x = n + 1/x with n = '+nm+'; multiply by x and solve by the quadratic formula: give the number under the root sign',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=30?Q(n*n+4):null; },
  w:x=>{ const n=wh(x); return W3_r08math(Q(n*n+4),[['the −1 is carried into the formula as +1, so 4 is taken away',n*n>4?n*n-4:null],['the 4 is left off, as if the root were of n² alone',n*n],['the 4 is not multiplied in: n² + 1',n*n+1],['n + 2 is squared',(n+2)*(n+2)]]); },
  ln:(x,p,r)=>'x² − '+qs(x)+'x − 1 = 0: '+qs(x)+'² + 4 · 1 = '+r});
/* split-list: below m sit exactly m − 1 members of the two lists together */
nl('8·math.below',{cite:'the split-list technique',mk:()=>({}),
  say:(p,x,nm)=>'the whole parts of φ, 2φ, 3φ, … and of φ², 2φ², 3φ², … share out the counting numbers; give how many members of the two lists together lie below '+nm,
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r08math(Q(n-1),[['the number itself is counted as below it',n],['the two whole parts are taken to add to m − 2',n-2],['only the first list is counted',Math.floor((n-1)/PHI_r08math)],['the two lists are taken to overlap, so the count is halved',n%2===0?n/2:null]]); },
  ln:(x,p,r)=>'⌊m/φ⌋ + ⌊m/φ²⌋ = m − 1 = '+qs(x)+' − 1 = '+r});
/* numeral: a no-zero numeral in base twenty-six; the first of a column's two letters */
nl('8·math.column',{cite:'the numeral technique',mk:()=>({}),
  say:(p,x,nm)=>'a spreadsheet names its columns with no digit for zero, base twenty-six with A to Z worth 1 to 26; column '+nm+' has two letters: give the place in the alphabet of its first letter',
  f:x=>{ const n=wh(x); return n!==null&&n>=27&&n<=702?Q(Math.floor((n-1)/26)):null; },
  w:x=>{ const n=wh(x), a=Math.floor((n-1)/26), b=n-26*a; return W3_r08math(Q(a),[['the second letter’s place is given',b],['the column is divided by 26 as if a zero digit were allowed',Math.floor(n/26)===a?null:Math.floor(n/26)],['the quotient is counted from 0, so one is added',a+1],['the column is divided by 10, as in tens',Math.floor(n/10)]]); },
  ln:(x,p,r)=>{ const n=wh(x), a=Math.floor((n-1)/26); return qs(x)+' = 26 · '+a+' + '+(n-26*a)+', so the first letter is number '+r; }});
sd('8·math.counts','8·math','strip lengths, heaps, columns and seconds',()=>pick([pick([4,5,6,7,8,9,10,12,15]),pick([20,30,40,50,100,150,200]),pick([27,28,52,100,300,702]),pick([1,2,3,4,5])]));
