/* 42·comp11 How Does a Machine Play a Board Game? (computing, rung 42). Techniques: board-record, mask-shift, order-free key,
   quiet-search, chance-point, turned-word, never-taken, past-the-depth, bead-reward, passed-back-reward.
   Numbers from the page: the wide board numbers squares 16 × row + column, AND with 136 tests both edges; a board mask gives the
   square 8 × row + column the bit worth 2 to that power, a step up adds 8, up-right 9; keys by exclusive or of four-bit rows,
   a seen table indexed by the key's low bits; a good throw 1/3 to 4, else 2/3 to 0.5; two dice give 21 different throws;
   a word of n letters stored as n turned strings; beads 4, 4, 4, +3 for a win, +1 for a draw, −1 for a loss.
   No units on the page: number links only. Other row counts, chances and bead counts are cases, said as cases.
   No link: the quiet-search technique's values are gains and losses (−6), which go below zero; the never-taken technique's verdict
   is safe or not proved safe, not a number; the past-the-depth technique compares a plan's length with a depth and names no count;
   the passed-back-reward technique's worths are minus step counts, and its car's rules hold decimals and cosines. */
//@nl
const W_r42comp11=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r42comp11=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* board-record: a square numbered 8 × row + column on the real board has number 16 × row + column on the wide board */
nl('42·comp11.wide',{cite:'the board-record technique',mk:()=>({}),
  say:(p,x,nm)=>'a square of a chessboard is numbered '+nm+' as 8 × row + column, rows and columns counted from 0; give its number on a board twice as wide, numbered 16 × row + column',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=63?Q(n+8*Math.floor(n/8)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42comp11(Q(n+8*Math.floor(n/8)),[['the whole number is doubled, column and all',2*n],['the unused columns are added once, as if every square were in the second row',n+8],['the row and the column are swapped',16*(n%8)+Math.floor(n/8)],['the number is left as it was',n]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'row '+Math.floor(n/8)+', column '+(n%8)+': 16 · '+Math.floor(n/8)+' + '+(n%8)+' = '+r; }});
/* mask-shift: a piece on square s has the bit worth 2 to the power s; a step adds 8 (up), 9 (up-right) or 7 (up-left) to s */
nl('42·comp11.step',{cite:'the mask-shift technique',mk:()=>pick([{d:8,s:'one row up'},{d:9,s:'one square up and to the right'},{d:7,s:'one square up and to the left'}]),
  say:(p,x,nm)=>'in a board mask a pawn’s bit is worth 2 to the power '+nm+', its square numbered 8 × row + column; the pawn steps '+p.s+', its column not on the edge it would cross: give the power of 2 its bit is worth after the shift',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>55) return null; const c=n%8; if((p.d===9&&c===7)||(p.d===7&&c===0)) return null; return Q(n+p.d); },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42comp11(Q(n+p.d),[['the power is multiplied by the step',n*p.d],['the step is taken as 16, the wide board’s row',n+16],[p.d===8?'the step is taken as 9, as for a capture to the right':'the step is taken as 8, as for a plain step up',p.d===8?n+9:n+8],['the shift is made the wrong way',n>p.d?n-p.d:null]]); },
  ln:(x,p,r)=>'a step '+p.s+' adds '+p.d+': '+qs(x)+' + '+p.d+' = '+r});
/* order-free key: a move takes a piece off one square and puts it on another, so the key changes by two exclusive ors */
nl('42·comp11.key',{cite:'the order-free key technique',mk:()=>{ const a=rint(1,15); let b=rint(1,15); if(b===a) b=a===15?1:a+1; return {a,b}; },
  say:(p,x,nm)=>'a position’s key is '+nm+'; a move takes a piece off a square whose row of bits is '+p.a+' and puts it on one whose row is '+p.b+': give the new key, by exclusive or bit by bit',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>255) return null; const r=n^p.a^p.b; return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42comp11(Q(n^p.a^p.b),[['the rows are added, with carries, not taken by exclusive or',n+p.a+p.b],['only the square left is changed',n^p.a],['only the square reached is changed',n^p.b],['the square left is taken away and the square reached added',n-p.a+p.b]]); },
  ln:(x,p,r)=>{ const n=wh(x); return n.toString(2)+' ⊕ '+p.a.toString(2)+' ⊕ '+p.b.toString(2)+' = '+(n^p.a^p.b).toString(2)+', that is '+r; }});
/* order-free key: a seen table of 2ᵏ slots is indexed by the key's low k bits */
nl('42·comp11.slot',{cite:'the order-free key technique',mk:()=>({k:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a seen table has '+Math.pow(2,p.k)+' slots and is indexed by a key’s low '+p.k+' bits; give the slot of the key '+nm,
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1) return null; const r=n%Math.pow(2,p.k); return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), m=Math.pow(2,p.k); return n===null?[]:W_r42comp11(Q(n%m),[['the high bits are taken, the key divided by '+m+' and the remainder dropped',Math.floor(n/m)],['the remainder is taken by the count of bits, '+p.k+', not of slots',n%p.k],['the remainder is taken by one less than the slots',n%(m-1)],['one bit too many is kept',n%(2*m)]]); },
  ln:(x,p,r)=>qs(x)+' = '+Math.floor(wh(x)/Math.pow(2,p.k))+' · '+Math.pow(2,p.k)+' + '+r+': the low bits give slot '+r});
/* chance-point: the value at a dice point is the average weighted by the chances */
nl('42·comp11.avg',{cite:'the chance-point technique',mk:()=>pick([{p:Q(1,3),g:4},{p:Q(1,3),g:6},{p:Q(1,4),g:5},{p:Q(1,6),g:6},{p:Q(1,4),g:8},{p:Q(1,3),g:3}]),
  say:(p,x,nm)=>'after a move the dice are thrown: with chance '+qs(p.p)+' the throw is good and the value after the best reply is '+p.g+', and otherwise it is '+nm+'; give the move’s value at the chance point',
  f:(x,p)=>x.p>0&&x.q<=4?G_r42comp11(qa(qm(p.p,Q(p.g)),qm(qa(Q(1),qn(p.p)),x))):null,
  w:(x,p)=>W_r42comp11(qa(qm(p.p,Q(p.g)),qm(qa(Q(1),qn(p.p)),x)),[['the best throw is taken, as if the player chose the dice',Q(p.g)],['the two values are averaged without their chances',qd(qa(Q(p.g),x),Q(2))],['the chances are swapped',qa(qm(qa(Q(1),qn(p.p)),Q(p.g)),qm(p.p,x))],['the worst throw is taken, as at the opponent’s point',x]]),
  ln:(x,p,r)=>qs(p.p)+' · '+p.g+' + '+qs(qa(Q(1),qn(p.p)))+' · '+qs(x)+' = '+r});
/* chance-point: two dice give 21 different throws, so each chance layer multiplies the tree by 21 */
nl('42·comp11.layer',{cite:'the chance-point technique',mk:()=>({}),
  say:(p,x,nm)=>'a game tree has '+nm+' positions where two dice are about to be thrown, and each throw that differs, doubles once and the rest either way round, makes a branch; give the branches below them',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=47?Q(21*n):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42comp11(Q(21*n),[['the 36 ordered throws are counted, though 3 then 5 and 5 then 3 are one throw',36*n],['the 11 totals are counted, though throws with one total move differently',11*n],['the 6 doubles are left out',15*n]]); },
  ln:(x,p,r)=>qs(x)+' · 21 = '+r});
/* chance-point: two dice of n faces give n(n + 1)/2 different throws: n doubles and n(n − 1)/2 others */
nl('42·comp11.throws',{cite:'the chance-point technique',mk:()=>({}),
  say:(p,x,nm)=>'a race game is played with two dice of '+nm+' faces each; give how many different throws they make, counting a throw and its turn-round once',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=40?Q(n*(n+1)/2):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42comp11(Q(n*(n+1)/2),[['each throw is counted both ways round',n*n],['the doubles are forgotten',n*(n-1)/2],['the totals are counted',2*n-1]]); },
  ln:(x,p,r)=>{ const n=wh(x); return n+' doubles + '+n+' · '+(n-1)+' ÷ 2 others = '+r; }});
/* turned-word: a word of n letters is stored as n strings, each its n letters and a turn mark */
nl('42·comp11.turned',{cite:'the turned-word technique',mk:()=>({}),
  say:(p,x,nm)=>'a word of '+nm+' letters is stored turned at every letter, the first k letters backwards, a turn mark, then the rest; give how many symbols its strings hold, marks included, before any start is shared',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=30?Q(n*(n+1)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42comp11(Q(n*(n+1)),[['the turn marks are forgotten',n*n],['the strings are counted, not their symbols',n],['one string is stored, with its mark',n+1],['a string is stored for each gap between letters',(n-1)*(n+1)]]); },
  ln:(x,p,r)=>qs(x)+' strings of '+qs(x)+' letters and a mark: '+qs(x)+' · '+(wh(x)+1)+' = '+r});
/* bead-reward: a move's chance is its share of the beads; after a game the move played gets r more beads */
nl('42·comp11.bead',{cite:'the bead-reward technique',mk:()=>pick([{c:4,e:4,r:3,s:'won'},{c:2,e:2,r:3,s:'won'},{c:3,e:3,r:1,s:'drawn'},{c:2,e:3,r:1,s:'drawn'},{c:2,e:2,r:-1,s:'lost'},{c:1,e:2,r:3,s:'won'},{c:3,e:4,r:-1,s:'lost'}]),
  say:(p,x,nm)=>'a box of beads for the empty board holds '+p.c+' for a corner, '+p.e+' for an edge and '+nm+' for the centre; the machine plays the centre and the game is '+p.s+', so the centre gains '+(p.r>0?p.r+' bead'+(p.r===1?'':'s'):'nothing and loses one bead')+': give the centre’s new chance',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n+p.r<1||n>20) return null; return G_r42comp11(Q(n+p.r,p.c+p.e+n+p.r)); },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42comp11(Q(n+p.r,p.c+p.e+n+p.r),[['the chance before the game is given',Q(n,p.c+p.e+n)],['the beads are added to the centre but not to the whole box',Q(n+p.r,p.c+p.e+n)],['the share is taken of the other beads, not of all of them',Q(n+p.r,p.c+p.e)],['the game’s beads are given to every move in the box',Q(n+p.r,p.c+p.e+n+3*p.r)]]); },
  ln:(x,p,r)=>'('+qs(x)+' '+(p.r>0?'+ '+p.r:'− 1')+') ÷ ('+p.c+' + '+p.e+' + '+qs(x)+' '+(p.r>0?'+ '+p.r:'− 1')+') = '+r});
sd('42·comp11.counts','42·comp11','square numbers, keys, bead counts and dice faces',()=>pick([pick([6,12,17,22,30,39,45,50]),pick([3,4,5,6,8]),pick([2,4,6,8,10]),pick([41,73,99,150,201])]));
