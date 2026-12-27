/* 4·math2 How Can One Call Save All the Prisoners but One? (puzzles, rung 4: whole numbers only). Techniques: parity-call,
   counting-signal, pile-the-wrong, flip-to-name, shared-coins. Numbers only from the page: a line of hats, only the back player at
   risk; a hundred held apart, the counter speaks at ninety-nine, his count plus one if the bulb is on being the others who have
   switched; three players, 2 · 2 · 2 = 8 ways for the hats; eight coins at places 0 to 7, turn the coin where the row now and the row
   wanted differ (011 and 101 differ at 110, coin 6), sixty-four squares with six bits; three diners, a coin for each pair.
   No units on the page: number links only. Every technique linked. */
//@nl
const W_r04math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<1||v>999||v===r||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* parity-call: everyone but the back player is sure to be right */
nl('4·math2.line',{cite:'the parity-call technique',mk:()=>({}),
  say:(p,x,nm)=>'a line of '+nm+' people wear black or white hats, and the back player calls whether the black hats he sees are an even or an odd count; give how many of the line are sure to name their own hat rightly',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r04math2(n-1,[['the back player is counted as sure too',n],['each is taken to be right half the time, as with guessing',n%2===0?n/2:null],['the first two are taken to be at risk',n-2],['only the back player is taken to be sure',1],['one more is counted for the call itself',n+1]]); },
  ln:(x,p,r)=>qs(x)+' − 1, all but the back player = '+r});
/* counting-signal: the counter's count, plus one if the bulb is on, is the others who have switched */
nl('4·math2.bulb',{cite:'the counting-signal technique',mk:()=>({}),
  say:(p,x,nm)=>'the one player who clears the bulb has counted to '+nm+', and the bulb is now on; every other player sets it once only: give how many others have switched it on so far',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=997?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W_r04math2(n+1,[['the bulb now on is not counted',n],['the counter is counted among the others as well',n+2],['the bulb on is taken off the count, not added',n-1]]); },
  ln:(x,p,r)=>qs(x)+' + 1, the bulb on = '+r});
/* pile-the-wrong: n players' hats fall in 2 · 2 · … ways, one 2 for each */
nl('4·math2.ways',{cite:'the pile-the-wrong technique',mk:()=>({}),
  say:(p,x,nm)=>'a coin toss gives each of '+nm+' players a red or a blue hat; give how many ways the hats can fall, all equally likely',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r04math2(Math.pow(2,n),[['the two colours are added for each player, not multiplied',2*n],['the players are multiplied by themselves',n*n],['the way with every hat one colour is left out',Math.pow(2,n)-1],['one player too many is counted',Math.pow(2,n+1)],['one player too few is counted',Math.pow(2,n-1)]]); },
  ln:(x,p,r)=>'2 multiplied '+qs(x)+' times = '+r});
/* flip-to-name: turn the coin whose place has a 1 where the row now and the row wanted differ */
nl('4·math2.flip',{cite:'the flip-to-name technique',mk:()=>({w:rint(1,7)}),
  say:(p,x,nm)=>'on a row of eight coins at places 0 to 7, the parity row of the heads names place '+nm+' and the place wanted is '+p.w+'; give the place of the one coin to turn, the place with a 1 exactly where the two rows in twos differ',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=7&&n!==p.w?Q(n^p.w):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04math2(n^p.w,[['the coin at the wanted place is turned',p.w],['the places are added',n+p.w>7?null:n+p.w],['the smaller place is taken from the bigger',Math.abs(n-p.w)],['the coin at the place named now is turned',n],['the coin is put where the rows agree, not where they differ',7^(n^p.w)],['the places are added and 8 taken off',n+p.w-8],['the row where they differ is read backwards',parseInt((n^p.w).toString(2).padStart(3,'0').split('').reverse().join(''),2)]]); },
  ln:(x,p,r)=>{ const b=v=>v.toString(2).padStart(3,'0'); return b(wh(x))+' and '+b(p.w)+' differ at '+b(wh(x)^p.w)+' = place '+r; }});
/* shared-coins: every pair of diners shares a coin */
nl('4·math2.coins',{cite:'the shared-coins technique',mk:()=>({}),
  say:(p,x,nm)=>'a table of '+nm+' diners wants to learn whether one of them paid, without learning who, and every pair of them tosses a secret coin; give how many coins are tossed',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=40?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r04math2(n*(n-1)/2,[['each pair is counted twice, once from each diner',n*(n-1)],['one coin is taken for each diner',n],['the coins one diner sees are given',n-1],['each diner is paired with herself too',n*(n+1)/2],['each diner is counted with every diner, herself too',n*n]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
sd('4·math2.counts','4·math2','players, diners and places',()=>pick([pick([5,100,20,12]),pick([3,4,5,6]),pick([1,2,3,4,5,6,7]),pick([98,99,40])]));
