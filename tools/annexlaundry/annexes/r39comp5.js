/* 39·comp5 How Does a Computer Find a Key Among Billions? (computing). Techniques: sorted-file, wide-node, growing-hash, carry-merge,
   merge-in-levels, least-greatest, some-rows, stand-alone. Numbers only from the page: fifty records a block, five hundred lines an index
   block, a lookup one read an index level plus one; b/2 to b children, log_b n levels, 500 branches; the remainder on 2ⁱ, or on 2ⁱ⁺¹
   below s (12 mod 4 = 0); pieces the sizes of the 1s of n in twos (11 = 8 + 2 + 1); log_r(n/M) rewrites, ten at a time, 10⁶ to 10⁹ is 3;
   runs of a hundred blocks keep one pair; an index on a share s is log_b(1/s) levels shorter; k rows cost about log_b n reads plus k over
   the rows a block holds. Ratios of 2 and 4 in the merge cases, and blocks of 100 or 200 readings, are made-up cases.
   No link: stand-alone rewriting of a test (year(d) = 2025 to an interval) changes the form of a test, not an amount (its read count is
   linked); least-greatest keeps one pair a run of blocks, a plain division already drawn by the sorted-file block count, and which runs
   it skips depends on the values, not on a count. */
//@nl
const W_r39comp5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const LV_r39comp5=(n,b)=>{ let L=0, c=1; while(c<n){ c*=b; L++; } return L; };
const PW_r39comp5=(x,b)=>{ for(const c of [2,3,5,10]){ let i=0, v=1; while(v<x){ v*=c; i++; } if(v!==x) continue; let j=0, w=1; while(w<b){ w*=c; j++; } if(w===b) return Q(i,j); } return null; };
/* sorted-file: records to data blocks, so many a block */
nl('39·comp5.blocks',{cite:'the sorted-file technique',mk:()=>({r:pick([20,25,50,100])}),
  say:(p,x,nm)=>'a sorted file on a drive holds '+nm+' records, '+p.r+' to a block; give the data blocks it fills',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.r&&n%p.r===0?Q(n/p.r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39comp5(Q(n/p.r),[['an index block is counted with each data block',2*n/p.r],['one block is counted for every record',n],['the records a block are counted twice over',n%(2*p.r)===0?n/(2*p.r):null],['one block more is kept for overflow',n/p.r+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.r+' = '+r});
/* wide-node: the levels of a full tree with b branches a node holding n keys */
nl('39·comp5.levels',{cite:'the wide-node technique',mk:()=>({b:pick([2,10,16,100,500])}),
  say:(p,x,nm)=>'a search tree on a drive gives each node '+p.b+' branches, all full, and holds '+nm+' keys; give the levels a lookup reads, one read a level',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.b+1&&n<=99999?Q(LV_r39comp5(n,p.b)):null; },
  w:(x,p)=>{ const n=wh(x), L=LV_r39comp5(n,p.b); return W_r39comp5(Q(L),[['the levels of a two-way tree are counted',p.b===2?null:LV_r39comp5(n,2)],['the count is rounded down',L-1],['the top level, kept in memory or not, is counted twice',L+1],['the keys are divided by the branches once',Math.ceil(n/p.b)]]); },
  ln:(x,p,r)=>p.b+'^'+(LV_r39comp5(wh(x),p.b)-1)+' < '+qs(x)+' ≤ '+p.b+'^'+LV_r39comp5(wh(x),p.b)+', so '+r});
/* growing-hash: split buckets in a fixed turn, the remainder on 2^i, or on 2^(i+1) below s */
nl('39·comp5.bucket',{cite:'the growing-hash technique',mk:()=>{ const N=pick([4,8]); return {N,s:rint(1,N-1)}; },
  say:(p,x,nm)=>'a growing hash file began this round with '+p.N+' buckets and has already split the first '+p.s+'; a key’s scramble is '+nm+'; give the bucket it goes to',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>999) return null; const a=n%p.N, r=a<p.s?n%(2*p.N):a; return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), a=n%p.N, r=a<p.s?n%(2*p.N):a; return W_r39comp5(Q(r),[['the split is forgotten, so the remainder on '+p.N+' is kept',a],['every bucket is taken as split',n%(2*p.N)],['the quotient is taken, not the remainder',Math.floor(n/p.N)],['the remainder is taken on '+(p.N-1)+' buckets',n%(p.N-1)]]); },
  ln:(x,p,r)=>{ const n=wh(x), a=n%p.N; return qs(x)+' mod '+p.N+' = '+a+(a<p.s?', below '+p.s+', so '+qs(x)+' mod '+(2*p.N)+' = ':', not below '+p.s+', so ')+r; }});
/* carry-merge: the pieces are the 1s of n written in twos */
nl('39·comp5.pieces',{cite:'the carry-merge technique',mk:()=>({}),
  say:(p,x,nm)=>'a structure taking additions is kept as sorted pieces merged like carries, and holds '+nm+' items; give how many pieces it has',
  f:x=>{ const n=wh(x); if(!n||n<3||n>99999) return null; let c=0, m=n; while(m){ c+=m&1; m>>=1; } return Q(c); },
  w:x=>{ const n=wh(x); let c=0, m=n, l=0; while(m){ c+=m&1; m>>=1; l++; } return W_r39comp5(Q(c),[['the places of n in twos are counted, not its 1s',l],['the 0s are counted',l-c],['half the items are taken as pieces of two',Math.floor(n/2)],['one piece more is counted for the newest item',c+1]]); },
  ln:(x,p,r)=>qs(x)+' in twos is '+wh(x).toString(2)+': '+r+' ones'});
/* merge-in-levels: each entry is rewritten log_r(n/M) times */
nl('39·comp5.rewrites',{cite:'the merge-in-levels technique',mk:()=>({r:pick([2,4,10])}),
  say:(p,x,nm)=>'writes are gathered in memory and runs merged '+p.r+' at a time, and the data is '+nm+' times what memory holds; give how many times each entry is rewritten',
  f:(x,p)=>{ const n=wh(x); if(!n||n<p.r) return null; const v=PW_r39comp5(n,p.r); return v&&v.q===1?v:null; },
  w:(x,p)=>{ const n=wh(x), v=PW_r39comp5(n,p.r); return W_r39comp5(v,[['the ratio is divided by the runs merged at once',n%p.r===0?n/p.r:null],['the log is taken in twos',p.r===2?null:PW_r39comp5(n,2)],['the first write is counted as a rewrite',v?v.p+1:null],['a level is counted one short',v?v.p-1:null]]); },
  ln:(x,p,r)=>'log_'+p.r+' '+qs(x)+' = '+r});
/* some-rows: an index on a share 1/k of the rows is log_b k levels shorter */
nl('39·comp5.saved',{cite:'the some-rows technique',mk:()=>({b:pick([4,8,10,16,100])}),
  say:(p,x,nm)=>'a wide-node index with '+p.b+' branches a node keeps only one row in '+nm+'; give how many levels shorter it is than an index on every row',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?PW_r39comp5(n,p.b):null; },
  w:(x,p)=>{ const n=wh(x), v=PW_r39comp5(n,p.b); return W_r39comp5(v,[['the index is taken to be the share’s size times faster',n],['the log is taken in twos',PW_r39comp5(n,2)],['the share is divided by the branches',Q(n,p.b)]]); },
  ln:(x,p,r)=>'log_'+p.b+' '+qs(x)+' = '+r});
/* stand-alone: k rows found by the index, the levels plus k over the rows a block */
nl('39·comp5.found',{cite:'the stand-alone technique',mk:()=>({L:pick([3,4]),r:pick([10,20,50])}),
  say:(p,x,nm)=>'a test served by a sorted index '+p.L+' levels deep picks '+nm+' rows lying together, '+p.r+' to a block; give the reads it costs',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.r&&n%p.r===0?Q(p.L+n/p.r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39comp5(Q(p.L+n/p.r),[['every row is taken as a read',n<=999-p.L?p.L+n:null],['the levels are left out',n/p.r],['a read is counted for each level and each row of a block',p.L*(n/p.r)]]); },
  ln:(x,p,r)=>p.L+' + '+qs(x)+' ÷ '+p.r+' = '+r});
sd('39·comp5.counts','39·comp5','counts of keys, records and ratios',()=>pick([pick([11,12,13,21,100,1000]),pick([4,8,16,64,100,1000,10000]),pick([250,500,1000,2000,5000])]));
//@st
/* sorted-file: readings gathered in time order to the blocks they fill */
T('39·comp5.fill','39·comp5','readings','blocks','the sorted-file technique',
  q=>{ const k=pk([50,100,200].filter(k=>q.v.q===1&&q.v.p%k===0&&q.v.p/k<=60000)); return k?{k}:null; },
  p=>'those readings are written to a drive in the order they arrive, '+p.k+' readings to a block: find the blocks they fill',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>[[x,'each reading is taken as a block'],[qm(x,Q(p.k)),'the readings are multiplied by the readings a block'],[qa(qd(x,Q(p.k)),Q(1)),'a thin-index block is added, though the readings need none in time order']]);
/* merge-in-levels: the bytes gathered to the bytes the merges rewrite, log_r(n/M) times each */
T('39·comp5.rewrite','39·comp5','bytes','bytes','the merge-in-levels technique',
  (q,c)=>{ const m=pk([[1000,10,3],[100,10,2],[64,4,3],[16,2,4],[8,2,3]].filter(([R,r,L])=>nice(qm(q.v,Q(L)))&&qf(q.v)*L<=60000)); return m?{R:m[0],r:m[1],L:m[2]}:null; },
  p=>'that is the data a log gathers; memory holds '+({1000:'a thousandth',100:'a hundredth',64:'a sixty-fourth',16:'a sixteenth',8:'an eighth'})[p.R]+' of it, and runs are merged '+p.r+' at a time, so each entry is rewritten log to the base '+p.r+' of '+p.R+' times, '+p.L+': find the bytes the merges write in all',
  (p,x)=>qm(x,Q(p.L)),
  (p,x)=>[[x,'each entry is taken to be written once'],[qm(x,Q(p.L+1)),'the first write out of memory is counted with the merges'],[qm(x,Q(p.R)),'the ratio is taken as the rewrites']]);
//@src
S('39·comp5.s_read','39·comp5','readings','a weather station’s log',()=>{ const n=pk([1000,2000,5000,10000,20000,50000]), w=pk(WHO); return {v:Q(n),story:w+' downloads a day’s log from a weather station at '+AT()+': '+n.toLocaleString('en-US')+' readings.'}; });
