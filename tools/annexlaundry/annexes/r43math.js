/* 43·math Can Every Pattern of Lamps Be Switched Off? (mathematics, rung 43: vectors of bits on the clock of 2). Techniques: lamp,
   switch-game, flip-flop, loop-space, free-sets, two-team, snake, backward-rule.
   No amount with a unit on the page, so no stations and no sources: number links only, on the counts the page works with
   (2ᵏ answers for k lost; 2^(2n − 1) reachable patterns and the cap n⌊n/2⌋; 5 marbles through three flip-flops read 101 = 5;
   links − dots + pieces, 8 − 6 + 1 = 3; 2^(n/2) clubs of pairs; n − 1 sessions; rule 90 and the six rules that run backwards,
   three of them with every output turned over).
   No link: the snake technique gives its longest lengths (4, 7, 13, 26, 50, 98) by machine search, not by a step a learner can take
   on a number. */
//@nl
const W_r43math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* lamp: Ax = b, when it has an answer, has 2ᵏ of them, k the dimension A loses */
nl('43·math.ways',{cite:'the lamp technique',mk:()=>({}),
  say:(p,x,nm)=>'a lamp board’s grid on the clock of 2 loses a space of dimension '+nm+', and a pattern can be switched off; give how many plans of presses switch it off',
  f:x=>{ const k=wh(x); return k!==null&&k>=1&&k<=9?Q(Math.pow(2,k)):null; },
  w:x=>{ const k=wh(x); return W_r43math(Q(Math.pow(2,k)),[['two plans are counted for each lost dimension, not doubled',2*k],['the lost dimension is squared',k*k],['the plan with no presses is left out',Math.pow(2,k)-1],['one plan is taken, as for an undo',1]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* lamp: a row of N lamps whose grid loses dimension k reaches 2^(N − k) patterns that can be switched off */
nl('43·math.clear',{cite:'the lamp technique',mk:()=>({k:pick([1,1,2])}),
  say:(p,x,nm)=>'a board of '+nm+' lamps has a grid on the clock of 2 that loses a space of dimension '+p.k+'; give how many patterns of lamps can be switched off',
  f:(x,p)=>{ const N=wh(x); return N!==null&&N>p.k&&N<=12&&N-p.k<=9?Q(Math.pow(2,N-p.k)):null; },
  w:(x,p)=>{ const N=wh(x); return W_r43math(Q(Math.pow(2,N-p.k)),[['every pattern is taken to clear',Math.pow(2,N)],['the lost space is counted, not what is reached',Math.pow(2,p.k)],['the dimension reached is given, not the patterns in it',N-p.k],['the lost dimension is halved off, not taken away',Math.pow(2,N)/Math.pow(2,2*p.k)]]); },
  ln:(x,p,r)=>'reached: dimension '+qs(x)+' − '+p.k+', so 2^'+(wh(x)-p.k)+' = '+r});
/* switch-game: from a setting on an n by n board, the row and column switches reach 2^(2n − 1) patterns */
nl('43·math.reach',{cite:'the switch-game technique',mk:()=>({}),
  say:(p,x,nm)=>'a square board of lamps, '+nm+' on a side, has a switch for each row and each column, and flipping every row is the same as flipping every column; give how many patterns the switches reach from one setting',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=5?Q(Math.pow(2,2*n-1)):null; },
  w:x=>{ const n=wh(x); return W_r43math(Q(Math.pow(2,2*n-1)),[['the two plans that agree are counted apart',Math.pow(2,2*n)],['the switches are counted, not the patterns',2*n],['the lamps are taken as the dimension',n*n<=9?Math.pow(2,n*n):null],['the dimension 2n − 1 is given',2*n-1]]); },
  ln:(x,p,r)=>'2^(2 · '+qs(x)+' − 1) = '+r});
/* switch-game: setting each row last to at most half lit leaves at most n⌊n/2⌋ lamps lit */
nl('43·math.halving',{cite:'the switch-game technique',mk:()=>({}),
  say:(p,x,nm)=>'a square board of lamps is '+nm+' on a side, with row and column switches; once the columns are set, each row more than half lit is flipped; give the most lamps that can be left lit',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=40?Q(n*Math.floor(n/2)):null; },
  w:x=>{ const n=wh(x); return W_r43math(Q(n*Math.floor(n/2)),[['half the board is taken, rounded the other way',n*Math.ceil(n/2)],['one row’s half is given',Math.floor(n/2)],['half of every lamp, n² ÷ 2, is taken without rounding each row',n*n%2===0?null:Q(n*n,2)],['every lamp is counted',n*n]]); },
  ln:(x,p,r)=>qs(x)+' · ⌊'+qs(x)+'/2⌋ = '+r});
/* flip-flop: k flip-flops in a chain, all pointing left, read from the bottom up after n marbles, give n on the clock of 2ᵏ */
nl('43·math.flip',{cite:'the flip-flop technique',mk:()=>({k:pick([3,3,4,5])}),
  say:(p,x,nm)=>'a chain of '+p.k+' flip-flops all start pointing left, each passing its right-hand marbles to the next, and '+nm+' marbles are dropped in the top; read the states from the bottom up as a number in twos, 1 for pointing right, and give it',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>999) return null; const r=n%Math.pow(2,p.k); return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), r=n%Math.pow(2,p.k), rev=parseInt(r.toString(2).padStart(p.k,'0').split('').reverse().join(''),2); return W_r43math(Q(r),[['the states are read from the top down',rev],['every flip-flop is taken to show the drops on the clock of 2',n%2?Math.pow(2,p.k)-1:null],['the marbles are taken as read whole, with no clock',n],['the states are read with 1 for pointing left',Math.pow(2,p.k)-1-r]]); },
  ln:(x,p,r)=>qs(x)+' on the clock of 2^'+p.k+' = '+r});
/* flip-flop: each flip-flop passes on half its marbles, the odd one going to the side it starts on (left: off the board) */
nl('43·math.down',{cite:'the flip-flop technique',mk:()=>({j:pick([2,3])}),
  say:(p,x,nm)=>'a chain of flip-flops all start pointing left; each passes its right-hand marbles down and its left-hand ones off the board; '+nm+' marbles go in the top: give how many reach flip-flop '+p.j+' from the top',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1) return null; const r=Math.floor(n/Math.pow(2,p.j-1)); return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), d=Math.pow(2,p.j-1), r=Math.floor(n/d); return W_r43math(Q(r),[['the odd marble is sent down, not off the board',Math.ceil(n/d)],['each flip-flop is taken to pass all its marbles on',n],['only the first flip-flop is taken to halve',Math.floor(n/2)],['the marbles are halved once too often',Math.floor(n/(2*d))]]); },
  ln:(x,p,r)=>'⌊'+qs(x)+' ÷ '+Math.pow(2,p.j-1)+'⌋ = '+r});
/* loop-space: the loop sets of a graph have dimension links − dots + pieces */
nl('43·math.loops',{cite:'the loop-space technique',mk:()=>pick([{d:6,c:1},{d:5,c:1},{d:8,c:2},{d:10,c:1},{d:7,c:3},{d:12,c:2}]),
  say:(p,x,nm)=>'a graph has '+p.d+' dots, '+nm+' links and '+p.c+' '+(p.c===1?'piece':'pieces')+'; give the dimension of its loop sets, the number of really different loops',
  f:(x,p)=>{ const e=wh(x); if(e===null||e>99) return null; const r=e-p.d+p.c; return r>0?Q(r):null; },
  w:(x,p)=>{ const e=wh(x); return W_r43math(Q(e-p.d+p.c),[['the pieces are left out',e-p.d],['the pieces are taken away, not added',e-p.d-p.c],['the dots reached are taken as the loops',p.d-p.c],['every link is taken as a loop',e]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.d+' + '+p.c+' = '+r});
/* free-sets: with even clubs and even overlaps the residents pair off, and any choice of pairs is a club: 2^(n/2) */
nl('43·math.eventown',{cite:'the free-sets technique',mk:()=>({}),
  say:(p,x,nm)=>'a town has '+nm+' residents, and the law asks only that every club and every overlap of two clubs be even; pairing the residents off, give how many clubs there can be',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n%2===0&&n<=18?Q(Math.pow(2,n/2)):null; },
  w:x=>{ const n=wh(x); return W_r43math(Q(Math.pow(2,n/2)),[['the odd-club bound, one club for each resident, is used',n],['every set of residents is counted',n<=9?Math.pow(2,n):null],['the pairs are counted, not the choices of them',n/2],['the empty club is left out',Math.pow(2,n/2)-1]]); },
  ln:(x,p,r)=>'2^('+qs(x)+'/2) = '+r});
/* two-team: the pairs of n players cannot be split into fewer than n − 1 sessions of two teams */
nl('43·math.sessions',{cite:'the two-team technique',mk:()=>({}),
  say:(p,x,nm)=>'a club of '+nm+' players holds sessions in which two named teams play each other and the rest sit out, and every pair must meet exactly once; give the fewest sessions',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r43math(Q(n-1),[['every pair is given its own session',n*(n-1)/2],['the players are halved, as for one round of pairs',n%2===0?n/2:null],['one session is counted for each player',n],['a session is saved by the last player',n-2]]); },
  ln:(x,p,r)=>qs(x)+' − 1 = '+r});
/* two-team: the pairs to be met, n(n − 1)/2, the sum the proof splits over the sessions */
nl('43·math.pairs',{cite:'the two-team technique',mk:()=>({}),
  say:(p,x,nm)=>'in a club of '+nm+' players every pair must meet exactly once over the sessions; give how many meetings there are in all',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=45?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r43math(Q(n*(n-1)/2),[['each pair is counted twice, once from each end',n*(n-1)],['each player is paired with all n',n*n],['the sessions are given, not the meetings',n-1]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* backward-rule: a rule's name is its table read from 111 down to 000 in twos; every output turned over gives 255 less it */
nl('43·math.turn',{cite:'the backward-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'a one-line cell rule is named '+nm+', its table of 8 outputs read from 111 down to 000 as a number in twos; give the name of the rule with every output turned over',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=254?Q(255-n):null; },
  w:x=>{ const n=wh(x), rev=parseInt(n.toString(2).padStart(8,'0').split('').reverse().join(''),2); return W_r43math(Q(255-n),[['the table is read the other way, from 000 up',rev],['256, the count of rules, is taken from it',256-n],['the outputs are left as they were',n],['the outputs are turned over and also read from 000 up',255-rev]]); },
  ln:(x,p,r)=>'11111111 − '+wh(x).toString(2).padStart(8,'0')+' = 255 − '+qs(x)+' = '+r});
sd('43·math.counts','43·math','lost dimensions, board sides, marbles, links, residents and rule names',()=>pick([pick([1,2,3,4,5]),pick([3,4,5,6,10]),pick([5,7,9,11,13,20]),pick([8,10,12,15]),pick([6,8,10,12,16]),pick([90,150,170,204,30])]));
