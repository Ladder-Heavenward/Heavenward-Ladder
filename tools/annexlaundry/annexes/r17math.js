/* 17·math How Many Games of Chess Could There Be? (combinatorics and counting, rung 17). Techniques: game-size, keep-the-best,
   none-seen, longest-run, log-chart, three-scale. Numbers only from the page: games as the choice count to the power of the length
   (35 to the power 80, about 10 to the power 123), boards as states per square to the power of the squares (13 to the power 64, 3 to the
   power 9 = 19,683, each square empty or marked); blind guessing costs options to the power of the pieces (6 to the power 5 = 7,776);
   none seen in n tries puts the chance below about 3/n (300 tries, 1 in 100); the longest run in n tosses is about log₂ n, one more for
   each doubling; a power law m = c fˢ is a line of slope s on a chart of logs; the middle scale reads c = a × b (4 km/h, 3 h, 12 km).
   Choice counts that are powers of ten, toss counts that are powers of two and size factors that are powers of 2 or 3 are made-up
   cases, so the logs come out exact. No amount with a unit beyond the made-up ruler case, so number links only, no stations. */
//@nl
const W_r17math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const LG_r17math=(n,b)=>{ if(!(n>1)) return null; let k=0, m=n; while(m%b===0){ m/=b; k++; } return m===1?k:null; };
/* game-size: a choice count of 10ᵏ at every turn for n turns gives 10 to the power k·n games */
nl('17·math.games',{cite:'the game-size technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a game offers '+Math.pow(10,p.k)+' legal moves at every turn and lasts '+nm+' turns, so its games number the choice count to the power of the length; give that count as a power of ten, the power only',
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&n<=300&&n%2===0?Q(p.k*n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17math(Q(p.k*n),[['only one player’s moves are counted, half the turns',p.k*n/2],['the log of the choice count is added to the length, not multiplied',p.k+n],['the length is taken as the power, the choice count’s log forgotten',n],['one turn too many is counted',p.k*(n+1)]]); },
  ln:(x,p,r)=>Math.pow(10,p.k)+'^'+qs(x)+' = 10^('+p.k+' × '+qs(x)+'): power '+r});
/* game-size: boards as states per square to the power of the squares, a square empty or holding one of K kinds of mark */
nl('17·math.boards',{cite:'the game-size technique',mk:()=>({K:pick([1,2,3])}),
  say:(p,x,nm)=>'a small board has '+nm+' squares, and each is empty or holds one of '+p.K+' kind'+(p.K===1?'':'s')+' of mark; give the most boards there can be',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>9) return null; const v=Math.pow(p.K+1,n); return v<=999?Q(v):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17math(Q(Math.pow(p.K+1,n)),[['the empty square is forgotten as a state',Math.pow(p.K,n)],['the states and squares are multiplied, not raised to a power',(p.K+1)*n],['the power is turned round',Math.pow(n,p.K+1)],['one square too few is counted',Math.pow(p.K+1,n-1)],['the states are added to the squares',p.K+1+n]]); },
  ln:(x,p,r)=>'('+p.K+' + 1)^'+qs(x)+' = '+r});
/* keep-the-best: blind guessing a word of n places, each one of k letters, costs k to the power n tries */
nl('17·math.blind',{cite:'the keep-the-best technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a die carries '+p.k+' letters and a target word has '+nm+' places; give the tries blind guessing of whole words needs, one in how many rolls is right',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>9) return null; const v=Math.pow(p.k,n); return v<=999?Q(v):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17math(Q(Math.pow(p.k,n)),[['the cost of keeping the best, about the letters times the places, is given',p.k*n],['the power is turned round',Math.pow(n,p.k)],['the last place is taken as free',Math.pow(p.k,n-1)],['the letters are added to the places',p.k+n]]); },
  ln:(x,p,r)=>p.k+'^'+qs(x)+' = '+r});
/* none-seen: no event in n tries puts the chance per try below about 3/n */
nl('17·math.none',{cite:'the none-seen technique',mk:()=>({}),
  say:(p,x,nm)=>'an event has not happened in '+nm+' independent tries; give the ceiling the none-seen bound puts on its chance per try',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=36&&Q(3,n).q<=12?Q(3,n):null; },
  w:x=>{ const n=wh(x); return W_r17math(Q(3,n),[['the chance is taken as one in the tries, as if one had been seen',Q(1,n)],['one less the ceiling is given',Q(n-3,n)],['the ceiling is turned over',Q(n,3)]]); },
  ln:(x,p,r)=>'3 ÷ '+qs(x)+' = '+r});
/* longest-run: in n fair tosses the longest run of one face is about log₂ n */
nl('17·math.run',{cite:'the longest-run technique',mk:()=>({}),
  say:(p,x,nm)=>'a fair coin is tossed '+nm+' times; give the longest run of one face to expect, by the longest-run rule',
  f:x=>{ const n=wh(x); const k=n&&n>=4&&n<=512?LG_r17math(n,2):null; return k?Q(k):null; },
  w:x=>{ const n=wh(x), k=LG_r17math(n,2); return W_r17math(Q(k),[['the run is taken as the tosses one face gets on average',n/2],['the log is taken to base 4, as if a toss had four outcomes',Q(k,2)],['the starting places are counted twice, once for each face',k+1],['only the heads are counted, so the tosses are halved before the log',k-1],['the digits of the toss count are counted instead of taking its log',String(n).length]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+r});
/* longest-run: each doubling of the tosses lengthens the longest run to expect by one */
nl('17·math.double',{cite:'the longest-run technique',mk:()=>({j:pick([1,2,3])}),
  say:(p,x,nm)=>'in a list of fair tosses the longest run to expect is '+nm+'; give it for a list '+Math.pow(2,p.j)+' times as long',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=30?Q(n+p.j):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17math(Q(n+p.j),[['the run is taken to grow as the tosses',n*Math.pow(2,p.j)],['the factor is added, not its doublings',n+Math.pow(2,p.j)],['each doubling is taken to add two',n+2*p.j]]); },
  ln:(x,p,r)=>Math.pow(2,p.j)+' times as long is '+p.j+' doubling'+(p.j===1?'':'s')+': '+qs(x)+' + '+p.j+' = '+r});
/* log-chart: one size multiplied by bᶜ, the other by bᵃ: slope a/c, the power of the law */
nl('17·math.slope',{cite:'the log-chart technique',mk:()=>{ const b=pick([2,3]); return {b,c:pick([1,2,3])}; },
  say:(p,x,nm)=>'across a group one size is multiplied by '+Math.pow(p.b,p.c)+' and another by '+nm+', and on a chart of logs the points lie on a straight line; give its slope, the power the second size goes as',
  f:(x,p)=>{ const n=wh(x); const a=n&&n<=729?LG_r17math(n,p.b):null; return a&&a!==p.c?Q(a,p.c):null; },
  w:(x,p)=>{ const a=LG_r17math(wh(x),p.b); return W_r17math(Q(a,p.c),[['the raw factors are divided, not their logs',Q(wh(x),Math.pow(p.b,p.c))],['the slope is turned over',Q(p.c,a)],['the logs are subtracted, not divided',a-p.c]]); },
  ln:(x,p,r)=>'log '+qs(x)+' ÷ log '+Math.pow(p.b,p.c)+' = '+(LG_r17math(wh(x),p.b))+' ÷ '+p.c+' = '+r});
/* three-scale: a ruler from a on one outer scale to b on the other crosses the middle scale at c = a × b */
nl('17·math.ruler',{cite:'the three-scale technique',mk:()=>({b:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a three-scale chart reads distance = speed × time; a ruler runs from '+nm+' km an hour on the speed scale to '+p.b+' hours on the time scale; give the distance where it crosses the middle scale, in km',
  f:(x,p)=>qpos(x)&&qlt(x,Q(150))?qm(x,Q(p.b)):null,
  w:(x,p)=>W_r17math(qm(x,Q(p.b)),[['the heights are taken as the numbers themselves and added',qa(x,Q(p.b))],['the middle is read as the average of the two numbers, not of their logs',qd(qa(x,Q(p.b)),Q(2))],['the half in the middle scale’s marks is applied to the answer',qd(qm(x,Q(p.b)),Q(2))]]),
  ln:(x,p,r)=>'½(log '+qs(x)+' + log '+p.b+') = ½ log '+r+': c = '+r});
sd('17·math.counts','17·math','turns, squares, tosses and tries',()=>pick([pick([40,80,60,100,30]),pick([3,4,5,6,9]),pick([16,32,64,128,256]),pick([8,16,32,64,128,256,512]),pick([6,9,12,15,30]),pick([4,8,27,9,2,3])]));
