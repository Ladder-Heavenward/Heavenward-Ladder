/* 39·comp3 How Do Clever Layouts Save Time and Memory? (computing). Techniques: pair-cancel, best-run, middle-of-repeats, halving-layout,
   halved-height, small-block, marching-minima, column-throw. Numbers only from the page: more than half of a stream; best run ending here
   is the larger of the day alone and the last run plus the day; the middle is bad only if at least half the repeats are; halving gives
   about 2n²/B misses against n², B = 8 four times fewer; level by level log2 n − log2 B lines (20 − 3 = 17); small blocks 2n³/log2 n
   against n³, six times fewer for 4096; house and shop: the price plus 1 dollar for each km (prices 3, 2, 4, 1; the cost a km stated in
   dollars is the page’s “1 for each km”).
   No link: column-throw counts comparisons only up to a fixed multiple, with no exact count; the factor (4pq)^(k/2) of middle-of-repeats
   comes out with denominators far past 12 after one pair, so only its count of failures needed is linked. */
//@nl
const W_r39comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L_r39comp3=n=>{ let b=0; while(Math.pow(2,b)<n) b++; return Math.pow(2,b)===n?b:null; };
/* pair-cancel: the fewest copies of one value that make it more than half of a stream */
nl('39·comp3.half',{cite:'the pair-cancel technique',mk:()=>({}),
  say:(p,x,nm)=>'a stream holds '+nm+' values, read once with one candidate and one count; give the fewest copies of one value that make it more than half, so that it is sure to survive as the candidate',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(Math.floor(n/2)+1):null; },
  w:x=>{ const n=wh(x), r=Math.floor(n/2)+1; return W_r39comp3(Q(r),[['exactly half is taken as enough',n/2],['half is rounded up, which for an odd count is already more than half',n%2?null:Math.ceil(n/2)],['two more than half are asked for',r+1],['the commonest value is taken to need only a third',Math.ceil(n/3)],['half less one is taken',r-2]]); },
  ln:(x,p,r)=>'more than half of '+qs(x)+': '+qs(x)+' ÷ 2 = '+(wh(x)/2)+', so '+r});
/* middle-of-repeats: the middle of k repeats is wrong only if at least half of them are */
nl('39·comp3.middle',{cite:'the middle-of-repeats technique',mk:()=>({}),
  say:(p,x,nm)=>'an estimate is repeated '+nm+' times, an odd count, and the middle value is reported; give the fewest wrong repeats that can make the middle wrong',
  f:x=>{ const n=wh(x); return n&&n>=3&&n%2===1&&n<=999?Q((n+1)/2):null; },
  w:x=>{ const n=wh(x); return W_r39comp3(Q((n+1)/2),[['one wild repeat is taken to spoil it, as it would an average',1],['every repeat must be wrong',n],['half is rounded down',(n-1)/2]]); },
  ln:(x,p,r)=>'at least half of '+qs(x)+': ('+qs(x)+' + 1) ÷ 2 = '+r});
/* best-run: the best run ending today is the larger of today alone and the last such run plus today */
nl('39·comp3.run',{cite:'the best-run technique',mk:()=>({d:pick([-5,-3,-1,1,2,4])}),
  say:(p,x,nm)=>'the best run of days ending yesterday totals '+nm+', and today’s takings are '+p.d+'; give the best run ending today',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qa(x,Q(p.d)); return qpos(r)?(qlt(r,Q(p.d))?Q(p.d):r):null; },
  w:(x,p)=>W_r39comp3(qa(x,Q(p.d)),[['the run is restarted at today alone',Q(p.d)],['today is left out',x],['today’s takings are taken the wrong way',qsub(x,Q(p.d))]]),
  ln:(x,p,r)=>'the larger of '+p.d+' and '+qs(x)+' + ('+p.d+') = '+r});
/* halving-layout: about 2n²/B misses against n², B/2 times fewer */
nl('39·comp3.fewer',{cite:'the halving-layout technique',mk:()=>({}),
  say:(p,x,nm)=>'a grid is turned on its side with lines of memory holding '+nm+' pixels each; give how many times fewer misses halving makes than going row by row, about 2n² over the line against n²',
  f:x=>{ const n=wh(x); return n&&n>=4&&n%2===0&&n<=64?Q(n/2):null; },
  w:x=>{ const n=wh(x); return W_r39comp3(Q(n/2),[['each piece is taken to be read but not written',n],['the misses are taken to fall by the line length squared',n<=30?n*n/2:null],['the line length is halved twice',n%4===0?n/4:null]]); },
  ln:(x,p,r)=>'n² ÷ (2n² ÷ '+qs(x)+') = '+qs(x)+' ÷ 2 = '+r});
/* halved-height: level by level, a path touches log2 n − log2 B lines */
nl('39·comp3.lines',{cite:'the halved-height technique',mk:()=>pick([{B:8,b:3},{B:16,b:4},{B:4,b:2},{B:32,b:5}]),
  say:(p,x,nm)=>'a full search tree of height '+nm+' is stored level by level, with lines of '+p.B+' keys; give the lines a look from the root to a leaf touches',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.b+1&&n<=60?Q(n-p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39comp3(Q(n-p.b),[['every level is taken to touch a new line',n],['the line length is taken off instead of its log',n>p.B?n-p.B:null],['the height is divided by the log of the line',n%p.b===0?n/p.b:null],['the log of the line is added',n+p.b]]); },
  ln:(x,p,r)=>qs(x)+' − log₂ '+p.B+' = '+qs(x)+' − '+p.b+' = '+r});
/* small-block: n³ against 2n³/log2 n, log2 n over 2 times fewer */
nl('39·comp3.blocks',{cite:'the small-block technique',mk:()=>({}),
  say:(p,x,nm)=>'a table of '+nm+' rows of as many bits is filled by small blocks of log₂ of that many bits, each computed once; give how many times fewer steps that takes than the plain n³, the total being 2n³ over log₂ n',
  f:x=>{ const n=wh(x), b=n?L_r39comp3(n):null; return b&&b>=2?qd(Q(b),Q(2)):null; },
  w:x=>{ const b=L_r39comp3(wh(x)); return W_r39comp3(qd(Q(b),Q(2)),[['the tables are taken to cost nothing',b],['the blocks are taken to save their own size squared',b*b/2],['the 2 is put on top',2*b]]); },
  ln:(x,p,r)=>'n³ ÷ (2n³ ÷ log₂ '+qs(x)+') = '+L_r39comp3(wh(x))+' ÷ 2 = '+r});
/* marching-minima: the cost in a row of the table, the price plus 1 for each km between house and shop */
nl('39·comp3.cost',{cite:'the marching-minima technique',mk:()=>pick([{s:4,c:2},{s:7,c:4},{s:9,c:1},{s:12,c:3}]),
  say:(p,x,nm)=>'a house stands at '+nm+' km along a road and a shop at '+p.s+' km sells at a price of '+p.c+', each km of travel adding 1; give the entry for that house and shop in the cost table',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=40?Q(p.c+Math.abs(n-p.s)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39comp3(Q(p.c+Math.abs(n-p.s)),[['the travel is left out',p.c],['the house’s place is used, not its distance from the shop',p.c+n],['the travel is counted there and back',p.c+2*Math.abs(n-p.s)],['the price is left out',Math.abs(n-p.s)]]); },
  ln:(x,p,r)=>p.c+' + |'+qs(x)+' − '+p.s+'| = '+r});
sd('39·comp3.counts','39·comp3','counts of values, repeats and places',()=>pick([pick([5,7,9,11,15,21]),pick([8,16,20,32,64,256,1024,4096]),pick([1,3,6,8,10])]));
//@st
const V_r39comp3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* marching-minima: the distance from house to shop to the cost there, the price plus a dollar a km */
T('39·comp3.trip','39·comp3','kilometres','dollars','the marching-minima technique',
  (q,c)=>{ const pr=pk([1,2,3,4]); return qf(q.v)>0&&qf(q.v)<=500&&nice(qa(q.v,Q(pr)))?{pr}:null; },
  p=>'that is the distance along a road from a house to a shop that sells at '+p.pr+' dollars, and each km of travel adds a dollar to what the house pays: find the cost to that house, in dollars, its entry in the table of houses against shops',
  (p,x)=>qa(x,Q(p.pr)),
  (p,x)=>V_r39comp3(qa(x,Q(p.pr)),[[x,'the price is left out'],[qa(qm(x,Q(2)),Q(p.pr)),'the travel is counted there and back'],[qm(x,Q(p.pr)),'the price is multiplied by the distance'],[qa(x,Q(p.pr+1)),'a dollar is added for the shop’s own km as well']]),{par:1});
//@src
S('39·comp3.s_house','39·comp3','kilometres','a house along a road',()=>{ const n=pk([1,3,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' lives along a straight road out of '+AT()+', '+n+' km from the nearest shop.'}; });
