/* 50·comp8 How Is a Line of Verse Counted? (computing, verse). Techniques: syllable-count, stress-count, length-marking, six-feet,
   core. No amount with a unit on the page, so number links only, on what the page counts: twelve syllables up to the last stress,
   a silent e dropped before a vowel and at the line's end; vowels across a word break merged ("selva oscura", 5 to 4); a long
   worth two shorts, a short one; six feet each lasting four, 6 × 4 = 24; the first four feet long-short-short or long-long, 13 to 17
   syllables; a base of two free places, 2² = 4 fillings, before the core long-short-short-long, then short and long.
   Word lengths and counts beyond the page's are dealt cases.
   No link: the stress-count technique sorts half-lines into five shapes and checks which sounds match, a sorting and not an amount. */
//@nl
const WP_r50comp8=x=>{ const n=wh(x); return n!=null&&n>0?n:null; };
const W3_r50comp8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* syllable-count (French): every written syllable, less each silent e before a vowel and the silent e at the line's end */
nl('50·comp8.french',{cite:'the syllable-count technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a French line has '+nm+' syllables when every written e is said, but '+p.k+' silent e'+(p.k===1?' stands':'s stand')+' before a vowel inside the line and one more ends the line; give the syllables the line is counted as',
  f:(x,p)=>{ const n=WP_r50comp8(x); return n&&n<=40&&n-p.k-1>=2?Q(n-p.k-1):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r50comp8(Q(n-p.k-1),[['the silent e at the line’s end is counted',n-p.k],['the silent e’s before a vowel are counted',n-1],['every written e is counted',n],['each silent e before a vowel is taken to drop two syllables',n-2*p.k-1]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' − 1 = '+r});
/* syllable-count (Italian): word by word, less one for each meeting of vowels across a word break */
nl('50·comp8.merge',{cite:'the syllable-count technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'an Italian line has '+nm+' syllables counted word by word, and in '+p.k+' place'+(p.k===1?'':'s')+' one word ends in a vowel and the next begins with one; give the syllables the line is said in',
  f:(x,p)=>{ const n=WP_r50comp8(x); return n&&n<=40&&n-p.k>=2?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r50comp8(Q(n-p.k),[['the vowels are not merged',n],['each meeting is taken to drop two syllables',n-2*p.k],['each meeting is taken to add a syllable',n+p.k]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' = '+r});
/* length-marking: L longs and s shorts last 2L + s shorts */
nl('50·comp8.length',{cite:'the length-marking technique',mk:()=>({L:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a stretch of Latin verse is marked into '+p.L+' long'+(p.L===1?'':'s')+' and '+nm+' shorts, a long lasting as long as two shorts; give how long the stretch lasts, counted in shorts',
  f:(x,p)=>{ const s=WP_r50comp8(x); return s&&s<=200?Q(2*p.L+s):null; },
  w:(x,p)=>{ const s=wh(x); return W3_r50comp8(Q(2*p.L+s),[['each syllable is counted as one',p.L+s],['the shorts are counted as two and the longs as one',p.L+2*s],['every syllable is counted as two',2*(p.L+s)]]); },
  ln:(x,p,r)=>'2 × '+p.L+' + '+qs(x)+' = '+r});
/* six-feet: of the first four feet, k are long-long; the fifth long-short-short and the sixth two syllables: 17 − k syllables */
nl('50·comp8.syll',{cite:'the six-feet technique',mk:()=>({}),
  say:(p,x,nm)=>'a line of six feet has '+nm+' of its first four feet as long-long and the rest long-short-short; the fifth is long-short-short and the sixth a long and one more syllable: give the syllables in the line',
  f:x=>{ const k=WP_r50comp8(x); return k&&k<=4?Q(17-k):null; },
  w:x=>{ const k=wh(x); return W3_r50comp8(Q(17-k),[['each long-long foot is taken to drop two syllables',17-2*k],['the long-long feet are taken as three syllables and the others as two',13+k],['the sixth foot is taken as three syllables',18-k]]); },
  ln:(x,p,r)=>'17 − '+qs(x)+' = '+r});
/* six-feet: every foot lasts four shorts */
nl('50·comp8.feet',{cite:'the six-feet technique',mk:()=>({}),
  say:(p,x,nm)=>'a run of '+nm+' feet of the long Latin line, each a long and two shorts or two longs, a long worth two shorts; give how long the run lasts, counted in shorts',
  f:x=>{ const n=WP_r50comp8(x); return n&&n<=200?Q(4*n):null; },
  w:x=>{ const n=wh(x); return W3_r50comp8(Q(4*n),[['each foot is taken as three, one a syllable',3*n],['each foot is taken as two, one a long',2*n],['each foot is taken as five, a long and two shorts counted two each',5*n]]); },
  ln:(x,p,r)=>qs(x)+' × 4 = '+r});
/* core: a base of b free places, long or short, gives 2ᵇ fillings */
nl('50·comp8.base',{cite:'the core technique',mk:()=>({}),
  say:(p,x,nm)=>'a line of a family is built on its core with a base of '+nm+' free places before it, each long or short; give how many ways the base can be filled',
  f:x=>{ const b=WP_r50comp8(x); return b&&b<=9?Q(Math.pow(2,b)):null; },
  w:x=>{ const b=wh(x); return W3_r50comp8(Q(Math.pow(2,b)),[['the choices are added, not multiplied',2*b],['the power is turned round',b*b],['each place is taken to have three choices',Math.pow(3,b)]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* core: the commonest line with c cores, two free places, c × 4 core places, then short and long */
nl('50·comp8.cores',{cite:'the core technique',mk:()=>pick([{e:2,d:'the commonest line, ending short and long'},{e:1,d:'the closing line, ending on a long'}]),
  say:(p,x,nm)=>'a line of the family has a base of two free places, then the core long-short-short-long '+nm+' times over, then the ending of '+p.d+'; give its syllables',
  f:(x,p)=>{ const c=WP_r50comp8(x); return c&&c<=60?Q(2+4*c+p.e):null; },
  w:(x,p)=>{ const c=wh(x); return W3_r50comp8(Q(2+4*c+p.e),[['the base is left out',4*c+p.e],['the core is counted once',6+p.e],['the other line’s ending is used',2+4*c+(3-p.e)]]); },
  ln:(x,p,r)=>'2 + 4 × '+qs(x)+' + '+p.e+' = '+r});
sd('50·comp8.counts','50·comp8','syllables, feet and places',()=>pick([pick([1,2,3,4]),pick([6,8,10,11,12,13,14]),pick([2,3,4,5,6])]));
