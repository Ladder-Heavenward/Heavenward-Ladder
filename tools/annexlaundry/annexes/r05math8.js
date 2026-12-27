/* 5·math8 Where Did the Missing Dollar Go? (puzzles, rung 5). Techniques: signed-ledger, two-totals, unfilled-shares,
   product-plus-one, write-it-down, one-worker, backward-doubling, powers-sum, target-search, shared-side. Numbers only from the
   page: $30 paid, $5 sent back, $2 kept, guests $27 down; $1 gum on a $20 note; 17 camels by halves, thirds and ninths, one lent
   to make 18; 2, 3, 7, 43, 1806; $1.10 with $1.00 more, the ball 5 cents; 5 machines, 5 buttons, 5 minutes; a patch full on day
   48, half on day 47; 1 + 7 + 49 + 343 + 2401 = 2801; 12 sticks, four sticks a square less one a shared side.
   Stations on the dollars and cents; number links on herds, sequences, days, powers and sticks.
   No link: two-totals finds the line where the till loses, a reading of a list, and its arithmetic is the change already given;
   target-search is a search over ways to combine numbers, not one step on a number. */
//@nl
const W_r05math8=(r,c)=>{ const R=typeof r==='number'?Q(r):r, o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0&&v<=999?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(R&&qe(q,R))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* unfilled-shares: halves, thirds and ninths leave an eighteenth unclaimed; lend enough to make the herd a multiple of 18 */
nl('5·math8.lend',{cite:'the unfilled-shares technique',mk:()=>({}),
  say:(p,x,nm)=>'a will shares a herd of '+nm+' camels by a half, a third and a ninth, which add to seventeen eighteenths; give the fewest camels to lend so the herd becomes a multiple of 18 and every share comes out whole',
  f:x=>{ const n=wh(x); return n!==null&&n>=12&&n<=900&&n%18>=12?Q(18-n%18):null; },
  w:x=>{ const n=wh(x), r=18-n%18; return W_r05math8(r,[['one camel is always lent, as in the story',1],['the camels left over a multiple of 18 are given',n%18],['the herd is made a multiple of 9 only',(9-n%9)%9],['the herd is made a multiple of 6 only',(6-n%6)%6],['18 is lent whatever the herd',18],['one camel is lent for each of the three heirs',3],['the herd is made up to a multiple of 36, not the least',36-n%36]]); },
  ln:(x,p,r)=>qs(x)+' + '+r+' = '+(wh(x)+ +r)+' = 18 · '+(wh(x)+ +r)/18});
/* product-plus-one: the next number is the last times itself less one, plus one */
nl('5·math8.next',{cite:'the product-plus-one technique',mk:()=>({}),
  say:(p,x,nm)=>'in a run of product-plus-one numbers the latest is '+nm+', and the product of all before it is one less than it; give the next number',
  f:x=>{ const s=wh(x); return s!==null&&s>=2&&s<=31?Q(s*(s-1)+1):null; },
  w:x=>{ const s=wh(x); return W_r05math8(s*(s-1)+1,[['the one is forgotten',s*(s-1)],['only the latest number is used, plus one',s+1],['the latest number is squared and one added',s*s+1],['the product is taken as the latest times one more',s*(s+1)+1]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-1)+' + 1 = '+r});
/* one-worker: one machine makes a button in 5 minutes; m machines make n buttons in 5n ÷ m minutes */
nl('5·math8.buttons',{cite:'the one-worker technique',mk:()=>({m:pick([2,10,20,50,100])}),
  say:(p,x,nm)=>'5 machines make 5 buttons in 5 minutes; give the minutes '+p.m+' machines take to make '+nm+' buttons',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=999?qd(Q(5*n),Q(p.m)):null; },
  w:(x,p)=>W_r05math8(qd(Q(5*x.p),Q(p.m)),[['the quick answer: as many minutes as buttons',x],['one machine is taken to do it all',Q(5*x.p)],['the 5 minutes are forgotten',qd(x,Q(p.m))],['five minutes are taken whatever the count',Q(5)],['more machines are taken to need more minutes',Q(5*p.m)]]),
  ln:(x,p,r)=>'one machine, one button in 5 minutes: 5 · '+qs(x)+' ÷ '+p.m+' = '+r});
/* backward-doubling: a patch that doubles daily and is full on day d covered a 2ᵏ-th of it k days before */
nl('5·math8.patch',{cite:'the backward-doubling technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a patch of weed doubles in area every day and covers the whole pond on day '+nm+'; give the day it covered '+['','half','a quarter','an eighth'][p.k]+' of the pond',
  f:(x,p)=>{ const d=wh(x); return d!==null&&d>=10&&d<=999?Q(d-p.k):null; },
  w:(x,p)=>{ const d=wh(x); return W_r05math8(d-p.k,[['the day is halved, not the patch',Q(d,Math.pow(2,p.k))],['the days back are taken as the fraction’s denominator',d-Math.pow(2,p.k)],['one day too few is gone back',d-p.k+1],['the doubling is read forwards',d+p.k]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' = '+r});
/* powers-sum: 1 + r + … + rⁿ is (rⁿ⁺¹ − 1) ÷ (r − 1) */
nl('5·math8.powers',{cite:'the powers-sum technique',mk:()=>({n:pick([2,3,4])}),
  say:(p,x,nm)=>'a man leads a group of wives, each wife a group of sacks, and so on for '+p.n+' kinds below him, every group holding '+nm+'; add the powers and give the man and everything he leads',
  f:(x,p)=>{ const r=wh(x); if(r===null||r<2||r>20) return null; const s=(Math.pow(r,p.n+1)-1)/(r-1); return s<=999?Q(s):null; },
  w:(x,p)=>{ const r=wh(x), s=(Math.pow(r,p.n+1)-1)/(r-1); return W_r05math8(s,[['the man is not counted',s-1],['the sum is not divided by r − 1',Math.pow(r,p.n+1)-1],['only the last kind is counted',Math.pow(r,p.n)],['each kind is taken as r, not a power',1+r*p.n]]); },
  ln:(x,p,r)=>{ const q=wh(x); return '('+q+' to the power '+(p.n+1)+' − 1) ÷ '+(q-1)+' = '+(Math.pow(q,p.n+1)-1)+' ÷ '+(q-1)+' = '+r; }});
/* shared-side: equal squares of sticks use four sticks a square, less one for each shared side */
nl('5·math8.sticks',{cite:'the shared-side technique',mk:()=>({s:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a figure of '+nm+' equal squares is made of sticks, every stick a side of some square, and '+p.s+(p.s===1?' side is':' sides are')+' shared by two squares; give how many sticks it uses',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=200&&p.s<=2*n-Math.ceil(2*Math.sqrt(n))?Q(4*n-p.s):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05math8(4*n-p.s,[['the shared sides are not taken off',4*n],['two sticks are taken off for each shared side',4*n-2*p.s],['the shared sides are added',4*n+p.s],['each square is taken as three sticks',3*n]]); },
  ln:(x,p,r)=>'4 · '+qs(x)+' − '+p.s+' = '+r});
sd('5·math8.counts','5·math8','herds, days, squares and numbers',()=>pick([pick([17,35,30,40]),pick([2,3,7]),pick([48,30,20,60]),pick([3,4,5,7])]));
//@st
/* signed-ledger: dollars paid at first, less what came back, to what the payers are down (added, not multiplied) */
T('5·math8.ledger','5·math8','dollars','dollars','the signed-ledger technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<10||q.v.p>5000) return null; const k=pk([[5,2],[10,4],[6,3],[10,1]].filter(([b,k])=>b<q.v.p)); return k?{b:k[0],k:k[1]}:null; },
  p=>'that is what guests paid for a room; the hotel sends $'+p.b+' back with a clerk, who keeps $'+p.k+' and returns the rest; give every party a column, a plus for each one who gets and a minus for each one who gives: find how many dollars the guests are down',
  (p,x)=>qa(x,Q(p.k-p.b)),
  (p,x)=>[[qa(x,Q(p.k-p.b+p.k)),'the clerk’s dollars are added to what the guests are down, the riddle’s sum'],[qa(x,Q(-p.b)),'the clerk’s dollars are forgotten'],[qa(x,Q(-p.k)),'only the clerk’s dollars are taken off']],{par:1});
/* write-it-down: cents for two things together, one d cents dearer, to the cheaper one’s price */
T('5·math8.ball','5·math8','cents','cents','the write-it-down technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p>2000) return null; const d=pk([100,50,20,10].filter(d=>d<q.v.p&&(q.v.p-d)%2===0)); return d?{d}:null; },
  p=>'that is what a bat and a ball cost together, and the bat costs '+p.d+' cents more than the ball; write both with one letter and solve: find the ball’s price in cents',
  (p,x)=>qd(qa(x,Q(-p.d)),Q(2)),
  (p,x)=>[[qa(x,Q(-p.d)),'the quick answer: the difference is taken off and not shared'],[qd(x,Q(2)),'the difference is forgotten'],[qd(qa(x,Q(p.d)),Q(2)),'the bat’s price is given']],{par:1});
//@src
S('5·math8.s_room','5·math8','dollars','a room paid for',()=>{ const n=pk([30,45,60,90,120]), w=pk(WHO); return {v:Q(n),story:w+' and two friends pay for a room at '+AT()+': $'+n+' in all.'}; });
S('5·math8.s_bat','5·math8','cents','a bat and a ball',()=>{ const n=pk([110,120,130,150,210]), w=pk(WHO); return {v:Q(n),story:w+' buys a bat and a ball at '+AT()+': '+n+' cents for the two.'}; });
