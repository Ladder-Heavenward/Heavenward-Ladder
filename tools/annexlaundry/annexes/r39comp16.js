/* 39·comp16 How Can a Truth Table Be Drawn Small? (computing, rung 39). Techniques: free-row, spare-block, grow-drop-shrink,
   five-family, five-shape, ands-and-marks, shared-split, empty-branch. Numbers from the page: digits 0 to 9 on four bits leave rows
   10 to 15 free; a block of 2³ or 2² rows; the straight tables are the exactly-one of some inputs, perhaps with 1; each H checked
   both ways for each switch row; x y ∨ x z ∨ y z is 5 ands (an or of two pieces costs one and, a not costs none); a tree of
   splits on three inputs has seven splits and eight ends; x₁y₁ ∨ x₂y₂ ∨ x₃y₃ takes six splits with each x beside its y and
   fourteen with all the x's first (2n and 2ⁿ⁺¹ − 2, checked by building the diagrams).
   No amount with a unit on the page: number links only. No link: the spare-block, grow-drop-shrink and empty-branch techniques
   work on a given table's blocks and paths, and their counts cannot be had from a size alone. */
//@nl
const W_r39comp16=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const U_r39comp16=n=>String(n).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
const B_r39comp16=n=>{ let b=0; while(Math.pow(2,b)<n) b++; return b; };
/* free-row: n values on the fewest bits b leave 2ᵇ − n rows that never occur */
nl('39·comp16.free',{cite:'the free-row technique',mk:()=>({}),
  say:(p,x,nm)=>'a circuit takes '+nm+' values, each sent on the fewest bits that can name them all; give how many rows of its table never occur and are free',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999&&(n&(n-1))!==0?Q(Math.pow(2,B_r39comp16(n))-n):null; },
  w:x=>{ const n=wh(x); if(!n) return []; const b=B_r39comp16(n); return W_r39comp16(Q(Math.pow(2,b)-n),[['every row of the table is counted',Q(Math.pow(2,b))],['one bit more than needed is taken',Q(Math.pow(2,b+1)-n)],['the rows that do occur are counted',Q(n)],['the bits are counted, not the rows',Q(b)]]); },
  ln:(x,p,r)=>{ const b=B_r39comp16(wh(x)); return qs(x)+' values need '+b+' bits: 2'+U_r39comp16(b)+' − '+qs(x)+' = '+r; }});
/* five-family: the straight tables of n inputs, the exactly-one of any set of inputs, with or without 1: 2ⁿ⁺¹ */
nl('39·comp16.straight',{cite:'the five-family technique',mk:()=>({}),
  say:(p,x,nm)=>'a table is straight when it is the exactly-one of some of its inputs, perhaps with 1; give how many straight tables there are on '+nm+' inputs',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=8?Q(Math.pow(2,n+1)):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp16(Q(Math.pow(2,n+1)),[['the tables with 1 are left out',Q(Math.pow(2,n))],['only the single inputs and their nots are counted',Q(2*n)],['every table of the inputs is counted',n<=3?Q(Math.pow(2,Math.pow(2,n))):null],['the empty set of inputs is left out',Q(Math.pow(2,n+1)-2)]]):[]; },
  ln:(x,p,r)=>'2'+U_r39comp16(wh(x))+' sets of inputs × 2, with or without 1 = '+r});
/* five-family: tables of n inputs that are their own mirror: half the rows fix the other half, 2 to the 2ⁿ⁻¹ */
nl('39·comp16.mirror',{cite:'the five-family technique',mk:()=>({}),
  say:(p,x,nm)=>'a table is its own mirror when notting every input nots the output, so each row fixes the row with every input turned over; give how many such tables there are on '+nm+' inputs',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=4?Q(Math.pow(2,Math.pow(2,n-1))):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp16(Q(Math.pow(2,Math.pow(2,n-1))),[['the rows are halved but not raised as a power',Q(Math.pow(2,n-1))],['every table is counted',n<=3?Q(Math.pow(2,Math.pow(2,n))):null],['half of all the tables is taken',n<=3?Q(Math.pow(2,Math.pow(2,n)-1)):null],['the rows are counted, not the tables',Q(Math.pow(2,n))]]):[]; },
  ln:(x,p,r)=>'2'+U_r39comp16(wh(x))+' rows in '+Math.pow(2,wh(x)-1)+' pairs, each pair 1 choice of 2: 2'+U_r39comp16(Math.pow(2,wh(x)-1))+' = '+r});
/* five-shape: an H with k switches has 2ᵏ switch rows, each bar checked both ways */
nl('39·comp16.hchecks',{cite:'the five-shape technique',mk:()=>({}),
  say:(p,x,nm)=>'an H shape in a switch net is driven by '+nm+' switches, each open or shut; give how many checks of its bar are made, one each way for each switch row',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=8?Q(2*Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp16(Q(2*Math.pow(2,n)),[['the bar is checked one way only',Q(Math.pow(2,n))],['each switch is checked once each way, not each row',Q(2*n)],['the switch rows are taken as the square of the switches',Q(2*n*n)]]):[]; },
  ln:(x,p,r)=>'2 ways × 2'+U_r39comp16(wh(x))+' switch rows = '+r});
/* ands-and-marks: an either of m different boths of two inputs: m ands, and m − 1 more for the ors */
nl('39·comp16.ands',{cite:'the ands-and-marks technique',mk:()=>({}),
  say:(p,x,nm)=>'a circuit is the either of '+nm+' boths, each of two inputs and no two alike, rewritten with two-input ands and nots as marks; give the size of its graph, its count of ands',
  f:x=>{ const m=wh(x); return m&&m>=2&&m<=400?Q(2*m-1):null; },
  w:x=>{ const m=wh(x); return m?W_r39comp16(Q(2*m-1),[['the ors are taken to cost nothing',Q(m)],['one and is counted for each both and each or, with an or too many',Q(2*m)],['each or is taken to cost three gates, for its nots',Q(m+3*(m-1))]]):[]; },
  ln:(x,p,r)=>qs(x)+' ands for the boths + '+qs(x)+' − 1 for the ors = '+r});
/* shared-split: a tree of splits on n inputs, before shrinking, has 2ⁿ − 1 splits */
nl('39·comp16.tree',{cite:'the shared-split technique',mk:()=>({}),
  say:(p,x,nm)=>'a table of '+nm+' inputs is split on each input in turn into a full tree, not yet shrunk; give how many splits the tree has',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(Math.pow(2,n)-1):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp16(Q(Math.pow(2,n)-1),[['the ends are counted, not the splits',Q(Math.pow(2,n))],['one split is counted for each input',Q(n)],['only the last row of splits is counted',Q(Math.pow(2,n-1))]]):[]; },
  ln:(x,p,r)=>'1 + 2 + … + 2'+U_r39comp16(wh(x)-1)+' = 2'+U_r39comp16(wh(x))+' − 1 = '+r});
/* shared-split: x₁y₁ ∨ … ∨ xₙyₙ takes 2n splits with each x beside its y, 2ⁿ⁺¹ − 2 with all the x's first */
nl('39·comp16.order',{cite:'the shared-split technique',mk:()=>({b:pick([0,1])}),
  say:(p,x,nm)=>'the table x₁y₁ ∨ x₂y₂ ∨ … is built from '+nm+' such pairs, and its shrunk diagram is made with '+(p.b?'every x first and then every y':'each x beside its y')+'; give how many splits it has',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=8?Q(p.b?Math.pow(2,n+1)-2:2*n):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r39comp16(Q(p.b?Math.pow(2,n+1)-2:2*n),[['the order is taken not to matter',Q(p.b?2*n:Math.pow(2,n+1)-2)],['the full tree is counted, not the shrunk diagram',Q(Math.pow(2,2*n)-1)],['the splits are counted as the inputs and one more',Q(2*n+1)]]):[]; },
  ln:(x,p,r)=>p.b?'all x first: 2'+U_r39comp16(wh(x)+1)+' − 2 = '+r:'each x beside its y: 2 × '+qs(x)+' = '+r});
sd('39·comp16.counts','39·comp16','counts of inputs, values and pairs',()=>pick([pick([2,3,4,5,6]),pick([3,5,6,7,9,10,12,20,26]),pick([2,3,4])]));
