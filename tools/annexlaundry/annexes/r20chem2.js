/* 20·chem2 How Can You Prove Which Hand a Molecule Has? (chemistry, rung 20). Techniques: wipe-and-compare, lengthen-shorten,
   strike-out, twin-test, hand-on-an-axis, fix-the-hand. No amount with a unit on the page, so no stations and no sources: number links
   only, on the counts the page works with: n handed carbons give 2ⁿ forms in mirror pairs, one of each pair kept (16 forms, 8 kept);
   a chain with like ends is its own mirror image exactly when its word of r and l reads the same backwards; lengthening a sugar makes a
   pair. Whole numbers throughout.
   No link: wipe-and-compare and twin-test give same-or-different verdicts, not numbers; hand-on-an-axis reads a sign (clockwise or not)
   from D, and fix-the-hand compares signs of readings; none gives a positive count to pass on. */
//@nl
const W3_r20chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* strike-out: n handed carbons allow 2ⁿ forms in mirror pairs; keeping one of each pair leaves 2ⁿ⁻¹ */
nl('20·chem2.keep',{cite:'the strike-out technique',mk:()=>({}),
  say:(p,x,nm)=>'a sugar chain has '+nm+' handed carbons, each with its OH on the right or the left, and of each mirror pair of forms only the one with the lowest handed carbon on the right is kept; give how many forms are left to strike out from',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(Math.pow(2,n-1)):null; },
  w:x=>{ const n=wh(x); return W3_r20chem2(Q(Math.pow(2,n-1)),[['every form is kept, both of each mirror pair',Math.pow(2,n)],['the handed carbons are doubled, not two raised to them',2*n],['the handed carbons are taken as the forms',n],['the forms are halved twice, as if each were in a pair twice',Math.pow(2,n-2)]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' forms ÷ 2 for the mirror pairs = 2^'+(wh(x)-1)+' = '+r});
/* strike-out: a chain with like ends is its own mirror image when its word reads the same backwards; such words number 2 to the half-length, rounded up */
nl('20·chem2.self',{cite:'the strike-out technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain with like ends has '+nm+' handed carbons, its word a string of r and l read top to bottom; read from the other end it is its word reversed with every side swapped, so it is its own mirror image exactly when the word reads the same backwards: give how many words are their own mirror image',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=16?Q(Math.pow(2,Math.ceil(n/2))):null; },
  w:x=>{ const n=wh(x); return W3_r20chem2(Q(Math.pow(2,Math.ceil(n/2))),[['the middle carbon of an odd chain is taken as fixed by the mirror',Math.pow(2,Math.floor(n/2))],['every form is counted',Math.pow(2,n)],['half the forms are taken to be their own mirror image',Math.pow(2,n-1)],['the handed carbons themselves are given',n],['only the all-right and all-left words are counted',2],['half the length is given, not two raised to it',Math.ceil(n/2)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'the first '+Math.ceil(n/2)+' letters fix the rest: 2^'+Math.ceil(n/2)+' = '+r; }});
/* lengthen-shorten: each sugar lengthened by one carbon gives a pair, differing only at the new carbon 2 */
nl('20·chem2.pairs',{cite:'the lengthen-shorten technique',mk:()=>({}),
  say:(p,x,nm)=>'each of '+nm+' different sugars is lengthened by one carbon at its reacting end, the reaction making the new carbon 2 both ways round; give how many sugars come out',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=200?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W3_r20chem2(Q(2*n),[['each sugar is taken to give one longer sugar',n],['a new handed carbon is taken to double the forms twice',4*n],['one more sugar is counted, as if the parents were kept',2*n+1],['the parents and the products are counted together',3*n]]); },
  ln:(x,p,r)=>qs(x)+' × 2 = '+r});
/* lengthen-shorten: shortening wipes carbon 2, so a sugar with n handed carbons shortens to one with n − 1, and 2ⁿ forms fall in pairs onto 2ⁿ⁻¹ */
nl('20·chem2.short',{cite:'the lengthen-shorten technique',mk:()=>({}),
  say:(p,x,nm)=>'a family of sugars with '+nm+' handed carbons is shortened by one carbon, which wipes the hand at carbon 2 and keeps the rest; give how many handed carbons the shorter sugars have',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=12?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r20chem2(Q(n-1),[['two handed carbons are taken to be lost, the old carbon 1 and carbon 2',n-2],['the handed carbons are halved, as the forms are',n%2?null:n/2],['the removed carbon is taken to have been handed, and carbon 2 kept',n+1],['carbon 2’s hand is taken to be kept, so nothing is lost',n],['the forms of the shorter sugars are given, not their handed carbons',Math.pow(2,n-1)]]); },
  ln:(x,p,r)=>qs(x)+' − 1 = '+r});
sd('20·chem2.carbons','20·chem2','handed carbons and sugars',()=>pick([2,3,4,4,5,6,3,8]));
