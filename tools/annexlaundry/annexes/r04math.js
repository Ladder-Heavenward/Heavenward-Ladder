/* 4·math Can You Always Leave Your Opponent a Losing Pile? (games and strategy, rung 4: whole numbers only). Techniques: labelling,
   heap, heap-number, last-move-loses, three-label, bead-box, handback, four-outcome, borrowed-plan. No amount with a unit on the page,
   so no stations and no sources: number links only, on the counts the page works with: a pile of 21 with takes of 1 to 3, lost piles
   the multiples of 4; heaps 3, 4, 5 with heap sum 2 (011 ⊕ 100 ⊕ 101 = 010); the skittle-row heap numbers 0 1 2 3 1 4 3 2 1 4 2 6 for
   rows of 0 to 11; one bead removed for each loss; long chains of 3, 4 and 5 with two boxes handed back; 16 dots and turns = dots +
   doubled lines, the doubled lines the long chains less one.
   No link: last-move-loses (an odd count of heaps of 1 is a parity, not an amount), three-label and four-outcome (labels, not
   counts; the page's table of noughts-and-crosses positions is read, not worked), borrowed-plan (proves a winning move exists
   without naming it). */
//@nl
const W_r04math=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<1||v>999||(r&&wh(r)===v)||o.some(z=>wh(z[1])===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* labelling: takes of 1 to k, so the lost piles are the multiples of k + 1; take the remainder */
nl('4·math.take',{cite:'the labelling technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a pile has '+nm+' counters, a turn takes 1 to '+p.k+' of them, and whoever takes the last counter wins; give how many to take now to leave the other player a lost pile',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<p.k+2||n>999) return null; const r=n%(p.k+1); return r>=1?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), r=n%(p.k+1); return W_r04math(Q(r),[['a multiple of the biggest take is left, not of one more',n%p.k],['what is left over to the next multiple is taken instead',p.k+1-r],['the biggest take is always taken',p.k],['one more than the remainder is taken',r+1<=p.k?r+1:null]]); },
  ln:(x,p,r)=>qs(x)+' = '+(p.k+1)+' × '+Math.floor(wh(x)/(p.k+1))+' + '+r+': take '+r});
/* heap: the heap sum of three heaps, each column in twos added without carrying */
nl('4·math.sum',{cite:'the heap technique',mk:()=>{ for(;;){ const b=rint(1,15), c=rint(1,15); if(b!==c) return {b,c}; } },
  say:(p,x,nm)=>'three heaps of beans hold '+nm+', '+p.b+' and '+p.c+'; write each in twos, add each column without carrying, and give the heap sum as a number',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>31) return null; const r=n^p.b^p.c; return r>=1?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04math(Q(n^p.b^p.c),[['the columns are added with carrying, as in an ordinary sum',n+p.b+p.c],['a column is given 1 if any heap has a 1 there',n|p.b|p.c],['a column is given 1 only if every heap has a 1 there',n&p.b&p.c],['the third heap is left out',n^p.b]]); },
  ln:(x,p,r)=>{ const n=wh(x), L=Math.max(n,p.b,p.c).toString(2).length, b=v=>v.toString(2).padStart(L,'0'); return b(n)+' ⊕ '+b(p.b)+' ⊕ '+b(p.c)+' = '+b(n^p.b^p.c)+', which is '+r; }});
/* heap-number: a row of skittles plays like a heap of its heap number (the page's table, rows 1 to 11) */
const SK_r04math=[0,1,2,3,1,4,3,2,1,4,2,6];
nl('4·math.skittle',{cite:'the heap-number technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of '+nm+' skittle'+(wh(x)===1?'':'s')+' stands on the floor, and a roll knocks down one, or two side by side; give its heap number, the least number missing from the heap numbers of the positions a roll can reach',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=11?Q(SK_r04math[n]):null; },
  w:x=>{ const n=wh(x), g=SK_r04math[n]; let moves=0; for(let i=0;i<n;i++) moves++; for(let i=0;i+1<n;i++) moves++;
    return W_r04math(Q(g),[['the row is taken to play like a heap of beans of its length',n],['the heap number of the row one shorter is used',SK_r04math[n-1]],['one is added to the largest heap number reached, not the least missing one taken',Math.max(...SK_r04math.slice(0,n))+1],['the rolls are counted, as if the heap number were the count of moves',moves]]); },
  ln:(x,p,r)=>'from the table of rows: a row of '+qs(x)+' has heap number '+r});
/* bead-box: each loss removes a bead and beads never come back, so the losses are at most the beads at the start */
nl('4·math.beads',{cite:'the bead-box technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a bead-box machine starts with '+nm+' boxes, each holding '+p.k+' beads, one for each move; every loss removes a bead and none come back; give the most games it can lose',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=200?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04math(Q(n*p.k),[['one loss is allowed for each box',n],['the beads of one box are taken as all',p.k],['the boxes and beads are added',n+p.k],['each loss is taken to remove a bead from every box',p.k===1?null:n*p.k-n]]); },
  ln:(x,p,r)=>'losses ≤ beads = '+qs(x)+' × '+p.k+' = '+r});
/* handback: a long chain is opened; the player in control takes all but two and hands two back */
nl('4·math.chain',{cite:'the handback technique',mk:()=>({}),
  say:(p,x,nm)=>'a long chain of '+nm+' boxes is opened, and it is not the last chain; give how many of its boxes the player in control takes, keeping control',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=60?Q(n-2):null; },
  w:x=>{ const n=wh(x); return W_r04math(Q(n-2),[['the whole chain is taken, handing over control',n],['one box is handed back, not two',n-1],['the two handed back are given',2],['three are handed back',n-3]]); },
  ln:(x,p,r)=>qs(x)+' − 2 = '+r});
/* handback: the turns on a grid of dots are the dots plus the doubled lines, the doubled lines being the long chains less one */
nl('4·math.turns',{cite:'the handback technique',mk:()=>({c:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a game on a grid of '+nm+' dots ends in '+p.c+' long chain'+(p.c===1?'':'s')+', each but the last handed back with one doubled line; give the turns in the game',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=4&&n<=400?Q(n+p.c-1):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04math(Q(n+p.c-1),[['the last chain is counted as a doubled line too',n+p.c],['the doubled lines are left out',n],['each long chain is taken to bring two doubled lines',n+2*p.c-2],['the doubled lines are taken off, not added',n-p.c+1]]); },
  ln:(x,p,r)=>qs(x)+' + ('+p.c+' − 1) = '+r});
sd('4·math.counts','4·math','piles, heaps and dots',()=>pick([pick([21,22,23,25,30,17,13]),pick([3,4,5,6,7,9,11]),pick([16,20,25,30,12])]));
