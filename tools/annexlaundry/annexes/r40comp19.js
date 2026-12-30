/* 40·comp19 How Does a Disk Remember Where Files Are? (operating systems, rung 40). Techniques: boot-chain, partition-table,
   chain-table, record-tree, intent-log, arm, two-names, recovery, snapshot.
   Numbers only from the page: block = (c × 255 + h) × 63 + (s − 1), c 0, h 32, s 33 giving 2048; table entries of 12, 16 or 28
   places and clusters of 2¹² or 2¹⁵ bytes cap the card at 2²⁴, 2³¹, 2⁴³ bytes; blocks of 4096 bytes hold 1024 numbers of 4 bytes,
   12 direct numbers, then one, two and three levels deep, three reads after the record in the two-deep part; arm at 53, requests
   from 14 to 183, sweep down then up 39 + 169 = 208; one new data block and 3 on its path; a twentieth of the photos change
   each night, copies kept a month. The other counts are made-up cases.
   Stations: record-tree (bytes of a file to the blocks it fills), snapshot (bytes of data to bytes the kept copies cost).
   No link: boot-chain, intent-log and recovery work on orders and survivals, not on amounts; two-names only counts names
   down to zero. */
//@nl
const W_r40comp19=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&r.p*q.q===q.p*r.q)||o.some(z=>z[1].p*q.q===q.p*z[1].q)) continue; o.push([why,q]); } return o.slice(0,3); };
/* partition-table: cylinder 0, head h, sector s to a block number by the mixed base, 63 sectors a track */
nl('40·comp19.chs',{cite:'the partition-table technique',mk:()=>({s:pick([1,2,5,10,17,33,40,63])}),
  say:(p,x,nm)=>'an old disk with 255 heads and 63 sectors a track names a block as cylinder 0, head '+nm+', sector '+p.s+', the sectors counted from 1; give the block number',
  f:(x,p)=>{ const h=wh(x); return h!==null&&h>=1&&h<=15?Q(63*h+p.s-1):null; },
  w:(x,p)=>{ const h=wh(x); return W_r40comp19(Q(63*h+p.s-1),[['the sector is taken as counted from 0',63*h+p.s],['a track is taken as 64 sectors',64*h+p.s-1],['the head and sector are added before multiplying',(h+p.s-1)*63],['the heads are taken as the track’s length',255*h+p.s-1]]); },
  ln:(x,p,r)=>'(0 × 255 + '+qs(x)+') × 63 + ('+p.s+' − 1) = '+r});
/* chain-table: 2ʷ clusters of 2ᶜ bytes cap the disk at 2^(w + c) bytes */
nl('40·comp19.cap',{cite:'the chain-table technique',mk:()=>({c:pick([9,10,11,12,13,14,15])}),
  say:(p,x,nm)=>'a chain table has entries '+nm+' places in twos wide, and each cluster holds 2 to the power '+p.c+' bytes; give the power of two that caps the disk in bytes',
  f:(x,p)=>{ const w=wh(x); return w!==null&&w>=8&&w<=64?Q(w+p.c):null; },
  w:(x,p)=>{ const w=wh(x); return W_r40comp19(Q(w+p.c),[['the powers are multiplied, not added',w*p.c],['the cluster size is left out',w],['the entry width is left out',p.c],['a cluster is taken as one byte and the width doubled',2*w]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' × 2^'+p.c+' = 2^'+r});
/* record-tree: a block of b bytes holds b/4 block numbers of 4 bytes */
nl('40·comp19.fanout',{cite:'the record-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'a disk has blocks of '+nm+' bytes and block numbers of 4 bytes; give how many block numbers one block of numbers holds',
  f:x=>{ const b=wh(x); return b!==null&&b>=64&&b%4===0&&b/4<=999?Q(b/4):null; },
  w:x=>{ const b=wh(x); return W_r40comp19(Q(b/4),[['the bytes are counted as numbers',b],['a number is taken as 8 bytes',b/8],['a number is taken as 2 bytes',b/2]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 4 = '+r});
/* record-tree: 12 direct numbers, then 1024 more one level deep, 1024² two deep; reads after the record by the part a block falls in */
nl('40·comp19.reads',{cite:'the record-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'a file’s record holds 12 direct block numbers, then one number for a block of 1024 numbers, one two levels deep and one three; give how many reads after the record reach block '+nm+' of the file, counting from 0',
  f:x=>{ const n=wh(x); if(n===null||n<0) return null; return Q(n<12?1:n<1036?2:n<1036+1048576?3:4); },
  w:x=>{ const n=wh(x); const r=n<12?1:n<1036?2:n<1036+1048576?3:4, o=[]; [[r+1,'the record itself is counted as a read'],[r-1,'the part above the right one is read'],[r+2,'the blocks of numbers are counted at each level twice'],[n<1024?2:3,'the 12 direct numbers are forgotten, so the parts are split at 1024 and 1024²'],[1,'every block is taken as named straight in the record']].forEach(([v,why])=>{ if(v>=1&&v<=6&&v!==r&&!o.some(z=>wh(z[1])===v)) o.push([why,Q(v)]); }); return o.slice(0,3); },
  ln:(x,p,r)=>qs(x)+(wh(x)<12?' is below 12, a direct number':wh(x)<1036?' is from 12 up to 1035, the one-deep part':' is past 1035, the two-deep part')+', so the reads are '+r});
/* arm: sweep down to the lowest request, then up to the highest */
nl('40·comp19.sweep',{cite:'the arm technique',mk:()=>pick([{lo:14,hi:183},{lo:10,hi:150},{lo:20,hi:199},{lo:5,hi:120},{lo:30,hi:180}]),
  say:(p,x,nm)=>'a disk’s arm is at track '+nm+', and the waiting requests run from track '+p.lo+' up to track '+p.hi+'; sweeping down first, serving all it passes, then turning, give the tracks it travels',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>p.lo&&a<p.hi?Q(a-p.lo+p.hi-p.lo):null; },
  w:(x,p)=>{ const a=wh(x); return W_r40comp19(Q(a-p.lo+p.hi-p.lo),[['the run down to the lowest request is forgotten',p.hi-p.lo],['the arm sweeps up first',p.hi-a+p.hi-p.lo],['the arm is taken down to track 0 before it turns',a+p.hi],['only the trip down is counted',a-p.lo]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.lo+') + ('+p.hi+' − '+p.lo+') = '+r});
/* snapshot: a change writes a new data block and a new block at every level above it, up to a new root */
nl('40·comp19.path',{cite:'the snapshot technique',mk:()=>({}),
  say:(p,x,nm)=>'a disk kept as one tree of block numbers has '+nm+' levels of blocks of numbers above its data, root included, and never writes over a block in use; give how many blocks one change to a data block writes',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=999?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W_r40comp19(Q(n+1),[['the new data block is forgotten',n],['only the data block is written, as if in place',1],['each level is written twice, old and new',2*n+1]]); },
  ln:(x,p,r)=>'1 data block + '+qs(x)+' on its path = '+r});
sd('40·comp19.counts','40·comp19','counts of heads, places, tracks and bytes',()=>pick([pick([2,3,5,8,12,15]),pick([12,16,28,32]),pick([53,60,70,100,512,1024,2048]),pick([5,500,1100,5000,40000])]));
//@st
const D_r40comp19=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; if(f>99999) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const OK_r40comp19=(r,ws)=>D_r40comp19(r)&&ws.every(v=>D_r40comp19(v)&&!(v.p*r.q===r.p*v.q))&&!ws.some((v,i)=>ws.some((u,j)=>j>i&&u.p*v.q===v.p*u.q));
/* record-tree: bytes of a file to the blocks it fills, the last one part full */
T('40·comp19.blocks','40·comp19','bytes','blocks','the record-tree technique',
  (q,c)=>{ if(qf(q.v)<1||qf(q.v)>9e6) return null; const b=pk([512,1024,4096].filter(b=>{ const n=Math.ceil(qf(q.v)/b), fl=Math.floor(qf(q.v)/b); return n>=2&&fl>=1&&n!==fl&&OK_r40comp19(Q(n),[Q(fl),Q(Math.ceil(qf(q.v)/(b*8))),Q(n+1)]); })); return b?{b}:null; },
  p=>'those are the bytes of a file on a disk of blocks of '+p.b.toLocaleString('en-US')+' bytes; the last block is filled only in part, and no block is shared with another file: find the blocks it takes',
  (p,x)=>Q(Math.ceil(qf(x)/p.b)),
  (p,x)=>[[Q(Math.floor(qf(x)/p.b)),'the part-full last block is not counted'],[Q(Math.ceil(qf(x)/(p.b*8))),'the block size is taken in bits, so eight times too big'],[Q(Math.ceil(qf(x)/p.b)+1),'the record block is counted as one of the file’s data blocks']]);
/* snapshot: bytes of data to the bytes nightly snapshots cost, a share 1/n changing each night, k nights kept */
T('40·comp19.snap','40·comp19','bytes','bytes','the snapshot technique',
  (q,c)=>{ const L=[[20,30],[20,10],[10,30],[10,7],[50,30],[25,10]].filter(([n,k])=>OK_r40comp19(qm(q.v,Q(k,n)),[qm(q.v,Q(k)),qd(q.v,Q(n)),qa(q.v,qm(q.v,Q(k,n)))])); const m=pk(L); return m?{n:m[0],k:m[1]}:null; },
  p=>'that is the data on a server whose disk never writes over a block in use; a '+(p.n===20?'twentieth':p.n===10?'tenth':p.n===50?'fiftieth':'twenty-fifth')+' of it changes each night and a snapshot is kept each night for '+p.k+' nights: find the space the snapshots cost together, in bytes',
  (p,x)=>qm(x,Q(p.k,p.n)),
  (p,x)=>[[qm(x,Q(p.k)),'each night’s copy is taken as a full copy'],[qd(x,Q(p.n)),'one night’s cost is given for all the nights'],[qa(x,qm(x,Q(p.k,p.n))),'the live data is counted in the snapshots’ cost']]);
//@src
S('40·comp19.s_photo','40·comp19','bytes','a small picture on a camera card',()=>{ const n=pk([9000,12000,20000,30000,45000,60000]), w=pk(WHO); return {v:Q(n),story:w+' copies a small preview picture off a camera card at '+AT()+': '+n.toLocaleString('en-US')+' bytes.'}; });
S('40·comp19.s_notes','40·comp19','bytes','a folder of notes kept with snapshots',()=>{ const n=pk([20000,40000,50000,60000,80000]), w=pk(WHO); return {v:Q(n),story:w+' sets up nightly snapshots of a folder of notes at '+AT()+': it holds '+n.toLocaleString('en-US')+' bytes.'}; });
