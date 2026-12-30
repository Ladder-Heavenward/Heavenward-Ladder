/* 46·inde2 How Do You Keep Track of Which Version Was Built and What Connects to What? (industrial engineering). Techniques: baseline,
   merge-of-changes, built-against-approved, interface-page, N-squared, interface-change.
   No amount with a unit is worked on the page (the 300 mm, 40 mm, 24 V and 6 bar are values written on drawings and pages, not
   computed), so no stations and no sources: number links only, on the counts the page works with. Numbers only from the page: seven
   parts give 7 × 6 = 42 cells off the line, n(n − 1) in general; a part’s row and column name every page it may break; changes drawn
   apart are checked pair by pair for a shared item.
   No link: the baseline technique names versions by a chain of approved arrows, built-against-approved compares item by item, and the
   interface page lists exchanges; they decide and record, and count nothing a learner can work. */
//@nl
const W_r46inde2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* N-squared: n parts on the corner-to-corner line leave n(n − 1) cells off it, each a decision */
nl('46·inde2.cells',{cite:'the N-squared technique',mk:()=>({}),
  say:(p,x,nm)=>'a grid of joints sets '+nm+' parts on its corner-to-corner line, the row sending and the column receiving; give how many cells off the line must each be decided',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=31?Q(n*(n-1)):null; },
  w:x=>{ const n=wh(x); return W_r46inde2(Q(n*(n-1)),[['the cells on the line are counted too',n*n],['a cell and its mirror are taken as one joint',n*(n-1)/2],['only one part’s row is counted',n-1]]); },
  ln:(x,p,r)=>qs(x)+' · ('+qs(x)+' − 1) = '+r});
/* interface-change: a part's row and column off the line name every page a change to it may break */
nl('46·inde2.rowcol',{cite:'the interface-change technique',mk:()=>({}),
  say:(p,x,nm)=>'a grid of joints holds '+nm+' parts, and a change touches one of them; give how many cells of that part’s row and column, off the corner-to-corner line, must be read for pages the change may break',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=200?Q(2*(n-1)):null; },
  w:x=>{ const n=wh(x); return W_r46inde2(Q(2*(n-1)),[['only the row, what the part sends, is read',n-1],['the cell on the line is counted in both row and column',2*n],['the cell on the line is counted once',2*n-1]]); },
  ln:(x,p,r)=>'2 · ('+qs(x)+' − 1) = '+r});
/* merge-of-changes: changes drawn apart from one version are checked pair by pair for a shared item */
nl('46·inde2.pairs',{cite:'the merge-of-changes technique',mk:()=>({}),
  say:(p,x,nm)=>'the board holds changes drawn apart from one version, '+nm+' of them, and checks each pair for a shared item before any merge; give how many pairs it checks',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=45?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r46inde2(Q(n*(n-1)/2),[['each pair is checked in both orders',n*(n-1)],['each change is checked against itself too',n*n],['each change is checked once',n]]); },
  ln:(x,p,r)=>qs(x)+' · ('+qs(x)+' − 1) ÷ 2 = '+r});
sd('46·inde2.counts','46·inde2','counts of parts, items and changes',()=>pick([3,4,5,6,7,8,10,12]));
