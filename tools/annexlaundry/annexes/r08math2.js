/* 8·math2 How Do You Measure Without Marks? (puzzles and recreations, rung 8). Techniques: halving, turning, jug, billiard,
   last-unpayable, stepping, three-way, label, both-pans. Numbers only from the page: a fuse that burns an hour, two ends halving
   what is left, ends lit at a and b going out at b + (1 − (b − a))/2; glasses of 4 and 7 minutes making 9 = 4 · 4 − 7; jugs of 3
   and 5 litres reaching 4; the gcd sets what jugs reach; a ball on a 6 by 4 board, lcm 12; coins 3 and 5, last unpayable
   3 · 5 − 3 − 5 = 7; 35 heads and 94 legs; k weighings tell apart at most 3ᵏ cases; ten stacks, true coins 10 grams, false 9;
   weights 1, 3, 9, 27 reach 40. Other fuse times, glass times, jug sizes, board sizes and coins are made-up cases, said as such.
   Stations (minutes, litres) for the fuse, glass and jug moves; number links for the counts. All techniques linked. */
//@nl
const W3_r08math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const GCD_r08math2=(a,b)=>{ while(b){ [a,b]=[b,a%b]; } return a; };
/* jug: two jugs reach exactly the multiples of their gcd, up to the bigger jug */
nl('8·math2.jugs',{cite:'the jug technique',mk:()=>({B:pick([6,8,9,10,12,15,20,24])}),
  say:(p,x,nm)=>'two unmarked jugs hold '+nm+' and '+p.B+' litres, and may be filled, emptied and poured one into the other; give how many different whole amounts, from 1 litre up to '+p.B+', can be left in a jug',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=2&&a<p.B?Q(p.B/GCD_r08math2(a,p.B)):null; },
  w:(x,p)=>{ const a=wh(x), g=GCD_r08math2(a,p.B); return W3_r08math2(Q(p.B/g),[['every amount up to the bigger jug is taken as reachable',p.B],['the gcd itself is given, not the count of its multiples',g],['only whole jugfuls of the smaller jug are counted',Math.floor(p.B/a)],['the two jugs’ sizes are added',a+p.B]]); },
  ln:(x,p,r)=>'gcd('+qs(x)+', '+p.B+') = '+GCD_r08math2(wh(x),p.B)+'; its multiples up to '+p.B+': '+p.B+' ÷ '+GCD_r08math2(wh(x),p.B)+' = '+r});
/* billiard: a ball from a corner of an a by b board first reaches a corner after lcm(a, b) steps */
nl('8·math2.ball',{cite:'the billiard technique',mk:()=>({b:pick([3,4,5,6,8,9,10,12])}),
  say:(p,x,nm)=>'a ball starts in a corner of a board '+nm+' squares by '+p.b+' and crosses one square, corner to corner, at each step, turning back at each edge; give the steps until it first reaches a corner',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<2||a===p.b||a>200) return null; const r=a*p.b/GCD_r08math2(a,p.b); return r<=999?Q(r):null; },
  w:(x,p)=>{ const a=wh(x), g=GCD_r08math2(a,p.b); return W3_r08math2(Q(a*p.b/g),[['the two sides are multiplied, as if they shared no divisor',a*p.b],['the gcd is given, not the lcm',g],['the two sides are added, one trip along each',a+p.b],['the longer side is given',Math.max(a,p.b)]]); },
  ln:(x,p,r)=>'lcm('+qs(x)+', '+p.b+') = '+qs(x)+' · '+p.b+' ÷ '+GCD_r08math2(wh(x),p.b)+' = '+r});
/* last-unpayable: coins a and b sharing no divisor, the largest unpayable amount ab − a − b */
nl('8·math2.coins',{cite:'the last-unpayable technique',mk:()=>({b:pick([3,4,5,7,8,9,11])}),
  say:(p,x,nm)=>'a machine takes only coins worth '+nm+' and '+p.b+', two values that share no divisor, and gives no change; give the largest amount it cannot be paid',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<2||a===p.b||GCD_r08math2(a,p.b)!==1) return null; const r=a*p.b-a-p.b; return r<=999?Q(r):null; },
  w:(x,p)=>{ const a=wh(x); return W3_r08math2(Q(a*p.b-a-p.b),[['the product of the coins is given',a*p.b],['only one coin is taken off the product',a*p.b-Math.max(a,p.b)],['the first payable amount past the gap is given',a*p.b-a-p.b+1],['the two coins are added',a+p.b]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.b+' − '+qs(x)+' − '+p.b+' = '+r});
/* stepping: heads and legs of hens and rabbits; each rabbit in place of a hen adds 2 legs */
nl('8·math2.legs',{cite:'the stepping technique',mk:()=>({r:rint(2,12)}),
  say:(p,x,nm)=>'hens and rabbits in a yard have '+nm+' heads, and their legs are '+(2*p.r)+' more than twice the heads; give the hens',
  f:(x,p)=>{ const h=wh(x); return h!==null&&h>p.r+1&&h<=500?Q(h-p.r):null; },
  w:(x,p)=>{ const h=wh(x); return W3_r08math2(Q(h-p.r),[['the rabbits are given, not the hens',p.r],['the extra legs are taken as rabbits without halving',h-2*p.r],['the rabbits are added to the heads, not taken off',h+p.r],['the extra legs are given',2*p.r]]); },
  ln:(x,p,r)=>'rabbits = '+(2*p.r)+' ÷ 2 = '+p.r+'; hens = '+qs(x)+' − '+p.r+' = '+r});
/* three-way: k weighings tell apart at most 3ᵏ cases */
nl('8·math2.weigh',{cite:'the three-way technique',mk:()=>({}),
  say:(p,x,nm)=>'a plan on a pan balance must tell apart '+nm+' cases, and each weighing has three outcomes; give the fewest weighings the count of outcomes allows',
  f:x=>{ const n=wh(x); if(n===null||n<4||n>999) return null; let k=0; while(Math.pow(3,k)<n) k++; return Q(k); },
  w:x=>{ const n=wh(x); let k=0; while(Math.pow(3,k)<n) k++; let t=0; while(Math.pow(2,t)<n) t++; return W3_r08math2(Q(k),[['a weighing is taken to have two outcomes',t],['one weighing is added to be safe',k+1],['the power of three is taken just below the cases, not at or above',k-1],['the cases are split in three and counted, not the weighings',Math.ceil(n/3)]]); },
  ln:(x,p,r)=>{ const k=r; return '3^'+(+k-1)+' = '+Math.pow(3,+k-1)+' < '+qs(x)+' ≤ 3^'+k+' = '+Math.pow(3,+k)+', so '+r; }});
/* label: take 1, 2, …, n coins from n stacks; true coins weigh 10 grams, so all-true weighs 10 · n(n + 1)/2 */
nl('8·math2.stacks',{cite:'the label technique',mk:()=>({}),
  say:(p,x,nm)=>'from '+nm+' stacks of coins, 1 coin is taken from the first, 2 from the second and so on, and true coins weigh 10 grams; give the grams the scale shows if every coin taken is true',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=13?Q(5*n*(n+1)):null; },
  w:x=>{ const n=wh(x); return W3_r08math2(Q(5*n*(n+1)),[['the coins are counted, not weighed',n*(n+1)/2],['one coin is taken from every stack',10*n],['the doubled sum is not halved',10*n*(n+1)],['n coins are taken from every stack',10*n*n]]); },
  ln:(x,p,r)=>'1 + 2 + … + '+qs(x)+' = '+(wh(x)*(wh(x)+1)/2)+' coins, × 10 grams = '+r});
/* both-pans: n weights 1, 3, 9, … on either pan or off weigh every whole amount up to (3ⁿ − 1)/2 */
nl('8·math2.pans',{cite:'the both-pans technique',mk:()=>({}),
  say:(p,x,nm)=>'a pan balance has '+nm+' weights, 1 kilogram and each power of three after it, and each may go on either pan or be left off; give the largest whole amount it weighs',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=6?Q((Math.pow(3,n)-1)/2):null; },
  w:x=>{ const n=wh(x); return W3_r08math2(Q((Math.pow(3,n)-1)/2),[['the weights go on one pan only, as with powers of two',Math.pow(2,n)-1],['every placing but the empty one is counted, mirrors too',Math.pow(3,n)-1],['the placings are counted, not the amounts',Math.pow(3,n)],['the largest weight alone is given',Math.pow(3,n-1)]]); },
  ln:(x,p,r)=>'1 + 3 + … + 3^'+(wh(x)-1)+' = (3^'+qs(x)+' − 1) ÷ 2 = '+r});
sd('8·math2.counts','8·math2','jug sizes, board sides, coins, heads, cases and weights',()=>pick([pick([2,3,4,5,6]),pick([3,4,5,7,9]),pick([9,12,24,27,35,40,80]),pick([2,3,4,5,6])]));
//@st
const GCD2_r08math2=(a,b)=>{ while(b){ [a,b]=[b,a%b]; } return a; };
const V3_r08math2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* halving: a fuse lit at its other end as well burns out in half the time it had left */
T('8·math2.fuse','8·math2','minutes','minutes','the halving technique',
  q=>q.v.p>0&&qf(q.v)<=600&&nice(qd(q.v,Q(2)))?{}:null,
  ()=>'that is the burning time left in a rope fuse that burns unevenly; lit now at its other end as well, two flames share what is left and it burns out in half that time: find the minutes until it goes out',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>[[x,'one flame is taken to burn on alone'],[qd(x,Q(4)),'the time is halved twice, once for each flame'],[qm(x,Q(2)),'two flames are taken to make it last twice as long']]);
/* halving: a whole fuse of T minutes, ends lit b minutes apart, goes out at b + (T − b)/2 */
T('8·math2.ends','8·math2','minutes','minutes','the halving technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>600) return null; const b=pk([5,10,15,20,30,45].filter(b=>b<qf(q.v)&&nice(qd(qa(q.v,Q(b)),Q(2))))); return b?{b}:null; },
  p=>'that is how long a whole rope fuse burns from one end; one end is lit, and the other end '+p.b+' minutes later, after which two flames halve what is left: find when it goes out, in minutes from the first lighting',
  (p,x)=>qd(qa(x,Q(p.b)),Q(2)),
  (p,x)=>V3_r08math2(qd(qa(x,Q(p.b)),Q(2)),[[qa(qd(x,Q(2)),Q(p.b)),'the whole fuse is halved, as if none had burned before the second end was lit'],[qd(x,Q(2)),'the late lighting is forgotten'],[qd(qa(x,Q(-p.b)),Q(2)),'the halved rest is given, without the minutes before the second end was lit'],[qa(x,Q(-p.b)),'the rest is not halved']]),{par:1});
/* turning: glasses a and b, a < b < 2a; turning the larger when the smaller runs out a second time hands back 2a − b */
T('8·math2.turn','8·math2','minutes','minutes','the turning technique',
  (q,c)=>{ const a=q.v.q===1?q.v.p:0; if(a<3||a>60) return null; const bs=[]; for(let b=a+1;b<2*a;b++) if(3*b!==4*a) bs.push(b); const b=pk(bs); return b?{b}:null; },
  p=>'that is the run of the smaller of two sand glasses, and the larger runs '+p.b+' minutes; both start together, each is turned when it runs out, and when the smaller runs out a second time the larger is turned once more, handing back what it has run since its turn: find when the larger runs out, in minutes from the start',
  (p,x)=>qa(qm(x,Q(4)),Q(-p.b)),
  (p,x)=>V3_r08math2(qa(qm(x,Q(4)),Q(-p.b)),[[qm(x,Q(2)),'the smaller glass’s second run-out is taken as the answer'],[Q(2*p.b),'the larger glass is left to run its whole time after its first turn'],[qa(qm(x,Q(2)),Q(p.b)),'the larger glass is taken to run its whole time from the last turn'],[qa(qm(x,Q(4)),Q(p.b)),'the handed-back minutes are added on the wrong side']]),{par:1});
/* jug: fill the small jug and pour it into the big one k times, emptying the big one whenever it is full: ka leaves ka mod B */
T('8·math2.pour','8·math2','litres','litres','the jug technique',
  (q,c)=>{ const a=q.v.q===1?q.v.p:0; if(a<2||a>12) return null; const B=pk([5,7,8,9,10,11,12,13,15].filter(B=>B>a&&GCD2_r08math2(a,B)===1)); if(!B) return null; const k=pk([2,3,4,5].filter(k=>k<B&&(k*a)%B!==0&&k*a>B)); return k?{B,k}:null; },
  p=>'that is the size of the smaller of two unmarked jugs, and the larger holds '+p.B+' litres; the smaller is filled and poured into the larger '+p.k+' times, the larger emptied whenever it is full and the pouring carried on: find the litres left in the larger',
  (p,x)=>Q((p.k*x.p)%p.B),
  (p,x)=>V3_r08math2(Q((p.k*x.p)%p.B),[[Q(p.k*x.p),'the larger jug is taken never to be emptied'],[Q(p.B-(p.k*x.p)%p.B),'the room left in the larger jug is given'],[Q(p.k*x.p-p.B),'the larger jug is taken to be emptied only once'],[Q(p.B),'the larger jug is taken to be full']]),{par:1});
//@src
S('8·math2.s_fuse','8·math2','minutes','a fuse or a sand glass',()=>{ const w=pk(WHO); if(Math.random()<0.5) return {v:Q(60),story:w+' lights a rope fuse at '+AT()+' that burns for an hour from end to end: 60 minutes.'}; const n=pk([4,5,6,7,8,9,10,12]); return {v:Q(n),story:w+' finds a sand glass at '+AT()+' that runs for '+n+' minutes.'}; });
S('8·math2.s_jug','8·math2','litres','an unmarked jug',()=>{ const n=pk([3,4,5,7]), w=pk(WHO); return {v:Q(n),story:w+' takes an unmarked jug to a tap at '+AT()+': it holds '+n+' litres.'}; });
