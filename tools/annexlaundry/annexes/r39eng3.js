/* 39·eng3 How Does Stored State Carry a Program? (design methods). Techniques: hold-and-serve, route-program, counter-and-table,
   climbing. No amount with a unit on the page, so number links only, on its counts: the server looks at latch count mod n
   (13 = 8 · 1 + 5); n latches hold 2ⁿ patterns of waiting; n bars name 2ⁿ commands (4 bars, 16); a counter of n catches steps
   through 2ⁿ states and comes back to 0. No link: the climbing technique names what is stored and fed back higher up, not an amount. */
//@nl
const W_r39eng3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* hold-and-serve: the server looks at the latch its count leaves as remainder */
nl('39·eng3.latch',{cite:'the hold-and-serve technique',mk:()=>({n:pick([5,6,8,10,12])}),
  say:(p,x,nm)=>'one server steps round '+p.n+' latches numbered from 0, at each step looking at the latch its count leaves as remainder by '+p.n+'; give the latch it looks at when its count is '+nm,
  f:(x,p)=>{ const c=wh(x); return c&&c>p.n&&c<=9999&&c%p.n?Q(c%p.n):null; },
  w:(x,p)=>{ const c=wh(x); return W_r39eng3(Q(c%p.n),[['the rounds are read, not the remainder',Math.floor(c/p.n)],['the latches are counted from 1',c%p.n+1],['one round is taken off and no more',c-p.n]]); },
  ln:(x,p,r)=>qs(x)+' = '+p.n+' · '+Math.floor(wh(x)/p.n)+' + '+r+', so latch '+r});
/* hold-and-serve: a row of n latches holds 2ⁿ patterns of waiting */
nl('39·eng3.patterns',{cite:'the hold-and-serve technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of '+nm+' latches, one for each source, holds who is waiting; give how many patterns of waiting it can hold',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r39eng3(Q(Math.pow(2,n)),[['one pattern a latch is counted',n],['two states a latch are added, not multiplied',2*n],['the count is squared',n*n],['the pattern with nobody waiting is left out',Math.pow(2,n)-1]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* route-program: n bars, each dark or light, name 2ⁿ commands, so c commands need ⌈log₂ c⌉ bars */
nl('39·eng3.bars',{cite:'the route-program technique',mk:()=>({}),
  say:(p,x,nm)=>'a traveller reads codes of bars written on its path, each bar dark or light, and the codes must tell '+nm+' commands apart; give the fewest bars a code needs',
  f:x=>{ const c=wh(x); return c&&c>=3&&c<=99999?Q(Math.ceil(Math.log2(c)-1e-9)):null; },
  w:x=>{ const c=wh(x), b=Math.ceil(Math.log2(c)-1e-9); return W_r39eng3(Q(b),[['one bar is taken for each command',c],['each bar is taken to tell two commands apart, so the count is halved',Math.ceil(c/2)],['the bars are rounded down, leaving some commands without a code',Math.floor(Math.log2(c)+1e-9)],['a bar is added to mark the start of the code',b+1]]); },
  ln:(x,p,r)=>'2^'+(+r-1)+' < '+qs(x)+' ≤ 2^'+r+', so '+r+' bars'});
/* counter-and-table: a counter of n catches steps through 2ⁿ states and comes back to 0 */
nl('39·eng3.state',{cite:'the counter-and-table technique',mk:()=>({n:pick([3,4,5])}),
  say:(p,x,nm)=>'a counter of '+p.n+' catches starts at step 0 and adds one at each tick, coming back to 0 after its last state, and its state is the address of the table’s row; give the row it reads after '+nm+' ticks',
  f:(x,p)=>{ const t=wh(x), m=Math.pow(2,p.n); return t&&t>m&&t<=9999&&t%m?Q(t%m):null; },
  w:(x,p)=>{ const t=wh(x), m=Math.pow(2,p.n); return W_r39eng3(Q(t%m),[['the remainder is taken by the catches, not by the states they name',t%p.n],['the times round are read, not the state',Math.floor(t/m)],['the counter is taken to stop at its last state',m-1],['the rows are counted from 1',t%m+1]]); },
  ln:(x,p,r)=>qs(x)+' = '+Math.pow(2,p.n)+' · '+Math.floor(wh(x)/Math.pow(2,p.n))+' + '+r+', so row '+r});
sd('39·eng3.counts','39·eng3','counts of latches, steps and commands',()=>pick([pick([2,3,4,5,6,7,8]),pick([13,17,21,29,35,45,50,100]),pick([6,10,12,20,26,40])]));
