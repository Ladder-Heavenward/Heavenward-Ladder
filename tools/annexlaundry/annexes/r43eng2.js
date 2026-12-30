/* 43·eng2 How Do Repeating Sequences Keep Order and Secrets? (engineering). Techniques: cycle-number, offset, wired-sequence, climbing.
   The page's amounts are counts (blocks, labels, samples, rows, channels, cells), not quantities with units, so no stations and no
   sources: number links on those counts. Numbers only from the page or said as cases: labels 0 to 7 on the clock of 8 (block 13
   carries 5), at most 7 unanswered; 20 samples in 4 rows of 5 sent down the columns, place j carries 5 (j mod 4) + ⌊j/4⌋; a run of 4
   wiped lands one slip in each row; station s at tick t on channel t + s of 5; a row of 3 cells has 2³ = 8 states and runs through at
   most 7.
   No link: the climbing technique points up the ladder to finite fields and has no count of its own. */
//@nl
const W_r43eng2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const Z_r43eng2=(r,c)=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999&&W_r43eng2(r,c).length===3?r:null;
/* cycle-number: block k carries k on the clock of n */
const C_r43eng2lb=(k,n)=>[['the times round the clock are given, not the place on it',Math.floor(k/n)],['the labels are counted from 1, not 0',k%n+1],['the clock is taken one short, labels 0 to '+(n-2),k%(n-1)],['the label is counted back from the top',n-k%n]];
nl('43·eng2.label',{cite:'the cycle-number technique',mk:()=>({n:pick([8,8,16,4])}),
  say:(p,x,nm)=>'a link labels its blocks 0 to '+(p.n-1)+' and round again, block k carrying k on the clock of '+p.n+', blocks counted from 0; give the label of the block whose number is equal to '+nm,
  f:(x,p)=>{ const k=wh(x); if(k===null||k<=p.n||k>999||k%p.n===0) return null; return Z_r43eng2(Q(k%p.n),C_r43eng2lb(k,p.n)); },
  w:(x,p)=>W_r43eng2(Q(wh(x)%p.n),C_r43eng2lb(wh(x),p.n)),
  ln:(x,p,r)=>qs(x)+' on the clock of '+p.n+' = '+r});
/* cycle-number: with labels on a clock of n, at most n − 1 blocks may be unanswered at once */
const C_r43eng2wn=n=>[['as many unanswered as labels are allowed, so an old copy and a new block can share a label',n],['half the labels are kept back',n/2],['one block more than the labels is allowed',n+1]];
nl('43·eng2.window',{cite:'the cycle-number technique',mk:()=>({}),
  say:(p,x,nm)=>'a link labels its blocks round a clock with labels as many as '+nm+'; give the most blocks it may leave unanswered at once without an old copy and a new block ever sharing a label',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=256&&n%2===0?Z_r43eng2(Q(n-1),C_r43eng2wn(n)):null; },
  w:x=>W_r43eng2(Q(wh(x)-1),C_r43eng2wn(wh(x))),
  ln:(x,p,r)=>qs(x)+' − 1 = '+r});
/* offset: R rows of L samples sent down the columns; sent place j carries sample L (j mod R) + ⌊j/R⌋ */
const C_r43eng2pl=(j,R,L)=>[['rows and columns are swapped',R*(j%L)+Math.floor(j/L)],['the samples are taken as sent in order',j],['the row and the place in it are swapped',(j%R)+L*Math.floor(j/R)]];
nl('43·eng2.place',{cite:'the offset technique',mk:()=>pick([{R:4,L:5},{R:3,L:5},{R:4,L:6},{R:5,L:4},{R:3,L:8}]),
  say:(p,x,nm)=>'a recorder writes samples numbered from 0 in '+p.R+' rows of '+p.L+' and sends them down the columns; give the number of the sample sent at the place, counted from 0, equal to '+nm,
  f:(x,p)=>{ const j=wh(x); if(j===null||j<1||j>=p.R*p.L) return null; const s=p.L*(j%p.R)+Math.floor(j/p.R); return s?Z_r43eng2(Q(s),C_r43eng2pl(j,p.R,p.L)):null; },
  w:(x,p)=>W_r43eng2(Q(p.L*(wh(x)%p.R)+Math.floor(wh(x)/p.R)),C_r43eng2pl(wh(x),p.R,p.L)),
  ln:(x,p,r)=>p.L+' · ('+qs(x)+' on the clock of '+p.R+') + ⌊'+qs(x)+' ÷ '+p.R+'⌋ = '+r});
/* offset: a run of b wiped samples, interleaved over R rows, puts at most ⌈b/R⌉ slips in any row */
const C_r43eng2bu=(b,R)=>[['the run is taken as sent in order, all in one word',b],['the slips are rounded down, not up',Math.floor(b/R)],['the run is shared as a fraction',Q(b,R)],['each row is taken to get one slip whatever the run',1]];
nl('43·eng2.burst',{cite:'the offset technique',mk:()=>({R:pick([3,4,5,6,8])}),
  say:(p,x,nm)=>'a scratch wipes a run of samples, as many as '+nm+', in the order sent, and the samples were interleaved over '+p.R+' rows; give the most slips the run puts in any one row',
  f:(x,p)=>{ const b=wh(x); return b!==null&&b>p.R&&b<=999&&b%p.R!==0?Z_r43eng2(Q(Math.ceil(b/p.R)),C_r43eng2bu(b,p.R)):null; },
  w:(x,p)=>W_r43eng2(Q(Math.ceil(wh(x)/p.R)),C_r43eng2bu(wh(x),p.R)),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.R+', rounded up = '+r});
/* offset: station s at tick t hops to channel t + s on the clock of C */
const C_r43eng2hp=(t,s,C)=>[['the channel is not cut on the clock of '+C,t+s],['the start is taken away, not added',((t-s)%C+C)%C],['the tick and start are multiplied',t*s%C]];
nl('43·eng2.hop',{cite:'the offset technique',mk:()=>{ const C=pick([5,7,11]); return {C,s:rint(1,C-1)}; },
  say:(p,x,nm)=>'radio stations hop through '+p.C+' channels in one order, station s at tick t using channel t + s on the clock of '+p.C+'; give the channel station '+p.s+' uses at the tick equal to '+nm,
  f:(x,p)=>{ const t=wh(x); if(t===null||t<1||t>999) return null; const c=(t+p.s)%p.C; return c&&t+p.s>=p.C?Z_r43eng2(Q(c),C_r43eng2hp(t,p.s,p.C)):null; },
  w:(x,p)=>W_r43eng2(Q((wh(x)+p.s)%p.C),C_r43eng2hp(wh(x),p.s,p.C)),
  ln:(x,p,r)=>qs(x)+' + '+p.s+' on the clock of '+p.C+' = '+r});
/* wired-sequence: a row of n two-valued cells runs through at most 2ⁿ − 1 states before it repeats */
const C_r43eng2ws=n=>[['the all-zero state, which only gives itself, is counted',Math.pow(2,n)],['the cells are doubled, not two raised to them',2*n-1],['the cells are squared',n*n]];
nl('43·eng2.states',{cite:'the wired-sequence technique',mk:()=>({}),
  say:(p,x,nm)=>'a key generator is a row of two-valued cells, as many as '+nm+', shifted each tick with the new cell the clock-2 sum of the cells its wiring picks; give the most states it can run through, from a start that is not all zeros, before it repeats',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=9?Z_r43eng2(Q(Math.pow(2,n)-1),C_r43eng2ws(n)):null; },
  w:x=>W_r43eng2(Q(Math.pow(2,wh(x))-1),C_r43eng2ws(wh(x))),
  ln:(x,p,r)=>'2 to the '+qs(x)+' − 1 = '+r});
sd('43·eng2.counts','43·eng2','block numbers, labels, ticks and cells',()=>pick([pick([13,21,29,37,45,100]),pick([8,16,32,4]),pick([3,4,5,6,7,9,10,11,14]),pick([3,4,5,6,7,8])]));
