/* 49·comp7 How Do You Rebuild a Language No One Wrote Down? (computing, linguistics). Techniques: etymology, borrowing, grade,
   rebuilt-text, shared-change, contact, name-layer, rhyme-book. No amount with a unit on the page, so number links only, on what the
   page counts: the root's frame C e C with banned pairs (b, d, g the plain voiced stops; p, t, k against the breathy bh, dh, gh);
   a tree of descent where a change on one link reaches every end below it and a feature at the root is only kept; chains of
   "same start" closing characters into classes. Language and character counts are dealt cases.
   No link: etymology, borrowing, rebuilt-text, contact and name-layer work on records, maps and sound matches, not on amounts. */
//@nl
const W3_r49comp7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* rhyme-book: n characters, k "same start" spellings each joining two, no chain closing on itself: n − k start classes */
nl('49·comp7.classes',{cite:'the rhyme-book technique',mk:()=>({k:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a rhyme book reads '+nm+' characters, and '+p.k+' two-character spelling'+(p.k===1?' joins':'s each join')+' two of them by “same start”, no chain closing back on itself; give how many start classes the chains make',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=999?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r49comp7(Q(n-p.k),[['each character is taken as its own class, the chains ignored',n],['the classes are counted as the links plus one',p.k+1],['one class too many is counted, an end of each chain taken as its own',n-p.k+1],['one class too few is counted',n-p.k-1]]); },
  ln:(x,p,r)=>'each link joins two classes into one: '+qs(x)+' − '+p.k+' = '+r});
/* shared-change: a tree forking in two at every split, n ends; the links that hand a change to two or more ends number n − 2 */
nl('49·comp7.links',{cite:'the shared-change technique',mk:()=>({}),
  say:(p,x,nm)=>'a family tree forks in two at every split and has '+nm+' languages at its ends; a change on a link reaches every end below it, and a feature at the root is only kept: give how many links can carry a change shared by two or more languages, the mark of a branch',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=200?Q(n-2):null; },
  w:x=>{ const n=wh(x); return W3_r49comp7(Q(n-2),[['every link is counted, those above a single language too',2*n-2],['the forks are counted, the root’s fork too, though a feature there is only kept',n-1],['one link is counted for each language',n]]); },
  ln:(x,p,r)=>'links: 2 · '+qs(x)+' − 2; less the '+qs(x)+' above single languages: '+qs(x)+' − 2 = '+r});
/* grade: c consonants in each place of the frame C e C, less the banned pairs (either order, a stop twice included) */
nl('49·comp7.roots',{cite:'the grade technique',mk:()=>pick([{b:9,two:false},{b:27,two:true}]),
  say:(p,x,nm)=>'a root’s frame is a consonant, the vowel slot, a consonant, with '+nm+' consonants allowed in each place; no root has two of the plain voiced stops b, d, g'+(p.two?', and none has one of the plain voiceless stops p, t, k with one of the breathy voiced bh, dh, gh':'')+', in either order and a stop twice included: give how many roots the frame allows',
  f:(x,p)=>{ const c=wh(x); return c&&c>=6&&c<=31?Q(c*c-p.b):null; },
  w:(x,p)=>{ const c=wh(x); return W3_r49comp7(Q(c*c-p.b),p.two?[['the second ban is forgotten',c*c-9],['the voiceless and breathy pairs are counted in one order only',c*c-18],['the bans are forgotten',c*c]]
    :[['the ban is forgotten',c*c],['a stop twice, such as b with b, is taken as allowed',c*c-6],['every root holding any plain voiced stop is struck out',(c-3)*(c-3)]]); },
  ln:(x,p,r)=>qs(x)+' × '+qs(x)+' − '+(p.two?'9 − 18':'9')+' = '+r});
sd('49·comp7.counts','49·comp7','counts of languages, characters and consonants',()=>pick([5,6,7,8,10,12,15,18,20,24,30]));
