/* 39·comp8 How Do You Add up Any Stretch of a List Fast? (data structures). Techniques: running-total, two-place, running-number,
   root-block, doubling-block, overlap-least, tree-to-list, hung-list. The page's amounts (takings, buckets, gains) carry no unit,
   so number links only, on the counts the page works: R(j) − R(i − 1); n(n + 1)/2 stretches; best run max(x, E + x); about 3√n
   reads; a cell's width is the lowest 1 of its numeral and a first-i total reads as many cells as i has 1s; the widest power of two
   that fits a stretch; k joins in as many jumps as k has 1s; about log₂ n + k reads. All techniques linked. */
//@nl
const W_r39comp8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PC_r39comp8=n=>n.toString(2).split('1').length-1, BL_r39comp8=n=>n.toString(2).length;
/* running-total: the stretch's total is R(j) − R(i − 1) */
nl('39·comp8.stretch',{cite:'the running-total technique',mk:()=>({r:pick([10,20,30,50,60])}),
  say:(p,x,nm)=>'the running total to the last entry of a stretch is '+nm+', and the running total to the entry just before the stretch begins is '+p.r+'; give the total of the stretch',
  f:(x,p)=>qpos(x)&&qlt(Q(p.r),x)?qsub(x,Q(p.r)):null,
  w:(x,p)=>W_r39comp8(qsub(x,Q(p.r)),[['the two running totals are added',qa(x,Q(p.r))],['the earlier running total is not taken off',x],['the earlier running total is given as the stretch',Q(p.r)]]),
  ln:(x,p,r)=>'R(j) − R(i − 1) = '+qs(x)+' − '+p.r+' = '+r});
/* two-place: a search of every stretch tries n(n + 1)/2 of them */
nl('39·comp8.tries',{cite:'the two-place technique',mk:()=>({}),
  say:(p,x,nm)=>'a list of '+nm+' entries is searched for its longest stretch within a cap by trying every stretch; give how many stretches that search tries',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=44?Q(n*(n+1)/2):null; },
  w:x=>{ const n=wh(x); return W_r39comp8(Q(n*(n+1)/2),[['every start is paired with every end, both ways round',n*n],['the moves of the two-place sweep are given',2*n],['stretches of one entry are left out',n*(n-1)/2]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)+1)+' ÷ 2 = '+r});
/* running-number: the best run ending today is the larger of today alone and today added to the best run ending yesterday */
nl('39·comp8.bestrun',{cite:'the running-number technique',mk:()=>({e:pick([-5,-3,-2,-1,2,3,4,6])}),
  say:(p,x,nm)=>'the best total of a run ending yesterday is '+nm+' and today’s entry is '+(p.e<0?'−'+(-p.e):p.e)+'; give the best total of a run ending today, the larger of today alone and today added to that run',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qa(x,Q(p.e)); return qpos(r)?r:null; },
  w:(x,p)=>W_r39comp8(qa(x,Q(p.e)),[['today alone is taken, starting fresh',Q(p.e)],['today’s entry is left out',x],['the entry is taken off, not added',qsub(x,Q(p.e))],['the entry is counted twice',qa(x,Q(2*p.e))]]),
  ln:(x,p,r)=>'max('+(p.e<0?'−'+(-p.e):p.e)+', '+qs(x)+' + ('+(p.e<0?'−'+(-p.e):p.e)+')) = '+r});
/* root-block: blocks of about √n, about 3√n reads a question */
nl('39·comp8.reads',{cite:'the root-block technique',mk:()=>({}),
  say:(p,x,nm)=>'a list of '+nm+' entries is cut into blocks of root size; give about how many reads a stretch question costs at most, two part blocks and the whole blocks between, three times the root',
  f:x=>{ const n=wh(x); if(!n||n<4) return null; const s=Math.round(Math.sqrt(n)); return s*s===n&&3*s<=999?Q(3*s):null; },
  w:x=>{ const n=wh(x), s=Math.round(Math.sqrt(n)); return W_r39comp8(Q(3*s),[['only the whole blocks are counted',s],['the whole blocks between are left out',2*s],['the list is read entry by entry',n]]); },
  ln:(x,p,r)=>'3 · √'+qs(x)+' = 3 · '+Math.round(Math.sqrt(wh(x)))+' = '+r});
/* doubling-block: cell i holds a block as wide as the lowest 1 of i */
nl('39·comp8.width',{cite:'the doubling-block technique',mk:()=>({}),
  say:(p,x,nm)=>'in a store of doubling width, cell '+nm+' holds the total of a block of entries ending at that entry; give the block’s width, the lowest 1 in the cell’s binary numeral',
  f:x=>{ const i=wh(x); return i&&i>=2&&i<=999?Q(i&-i):null; },
  w:x=>{ const i=wh(x); return W_r39comp8(Q(i&-i),[['the highest 1 is read, not the lowest',Math.pow(2,BL_r39comp8(i)-1)],['the cell is taken to hold every entry up to it',i],['the 1s of the numeral are counted',PC_r39comp8(i)],['the place past the lowest 1 is read',2*(i&-i)],['the places of the numeral are counted',BL_r39comp8(i)]]); },
  ln:(x,p,r)=>qs(x)+' is '+wh(x).toString(2)+' in binary; lowest 1 worth '+r});
/* doubling-block: the first i entries read one cell for each 1 of i */
nl('39·comp8.cells',{cite:'the doubling-block technique',mk:()=>({}),
  say:(p,x,nm)=>'the total of the first '+nm+' entries is read from cells of doubling width, clearing the lowest 1 of the numeral again and again; give how many cells are read',
  f:x=>{ const i=wh(x); return i&&i>=3&&i<=999?Q(PC_r39comp8(i)):null; },
  w:x=>{ const i=wh(x), c=PC_r39comp8(i); return W_r39comp8(Q(c),[['every place of the numeral is counted',BL_r39comp8(i)],['the 0s of the numeral are counted',BL_r39comp8(i)-c],['the 0 reached at the end is counted as a cell',c+1]]); },
  ln:(x,p,r)=>qs(x)+' = '+wh(x).toString(2)+' in binary, one cell for each 1: '+r});
/* overlap-least: the widest power of two that fits the stretch */
nl('39·comp8.span',{cite:'the overlap-least technique',mk:()=>({}),
  say:(p,x,nm)=>'the least of a stretch of '+nm+' entries is read as the lesser of two stored blocks whose width is a power of two, one starting at its first entry and one ending at its last; give that width',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(Math.pow(2,BL_r39comp8(n)-1)):null; },
  w:x=>{ const n=wh(x), k=BL_r39comp8(n)-1; return W_r39comp8(Q(Math.pow(2,k)),[['the power of two that covers the stretch alone is taken',(n&(n-1))===0?2*n:Math.pow(2,k+1)],['the power is given, not two to it',k],['the stretch is halved',Q(n,2)]]); },
  ln:(x,p,r)=>'k = ⌊log₂ '+qs(x)+'⌋ = '+(BL_r39comp8(wh(x))-1)+', width 2^'+(BL_r39comp8(wh(x))-1)+' = '+r});
/* tree-to-list: k steps toward the root take as many jumps as k has 1s */
nl('39·comp8.jumps',{cite:'the tree-to-list technique',mk:()=>({}),
  say:(p,x,nm)=>'each place of a tree stores the places 1, 2, 4, 8 and so on joins toward the root, and a place is to be lifted '+nm+' joins; give how many jumps that takes',
  f:x=>{ const k=wh(x); return k&&k>=3&&k<=999?Q(PC_r39comp8(k)):null; },
  w:x=>{ const k=wh(x), c=PC_r39comp8(k); return W_r39comp8(Q(c),[['one join is taken a jump',k],['every place of the numeral is taken as a jump',BL_r39comp8(k)],['the 0s of the numeral are counted',BL_r39comp8(k)-c]]); },
  ln:(x,p,r)=>qs(x)+' = '+wh(x).toString(2)+' in binary, one jump for each 1: '+r});
/* hung-list: about log₂ n places visited plus the k answers */
nl('39·comp8.report',{cite:'the hung-list technique',mk:()=>({e:pick([4,5,6,7,8,9,10])}),
  say:(p,x,nm)=>'a search tree with sorted lists hung on it holds '+Math.pow(2,p.e).toLocaleString('en-US')+' stored stretches, and a window meets '+nm+' of them; give about how many reads the question costs, log₂ of the count plus the answers',
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&k<=500?Q(p.e+k):null; },
  w:(x,p)=>{ const k=wh(x); return W_r39comp8(Q(p.e+k),[['the answers are left out',p.e],['the levels of the tree are left out',k],['the levels and the answers are multiplied',p.e*k]]); },
  ln:(x,p,r)=>'log₂ '+Math.pow(2,p.e)+' + '+qs(x)+' = '+p.e+' + '+qs(x)+' = '+r});
sd('39·comp8.counts','39·comp8','counts of entries, cells and running totals',()=>pick([pick([5,7,10,11,12,13,20,30]),pick([16,25,100,400,900,2500,10000]),pick([80,110,150,200])]));
