/* 43·crypt6 Can a Chip Keep a Key Safe and Prove What It Runs? (cryptography). Techniques: erase-choice, remapped-flash, table-as-gates, sideways,
   measured-start, signed-report, sealed-room. Numbers only from the page or said as cases: a drive of 10¹² bytes written over in one
   pass at 200 million bytes a second takes 5000 s; one pass is enough for a magnetic drive (the station works it in megabytes, on
   made-up old drives of 4,000 to 40,000 megabytes and rates of 20 to 100 megabytes a second, since bytes have no front part in cards); a key of 32 bytes; a write to an address
   goes to a fresh page and leaves the old one stale; a table of 3 bits in has 8 rows; nine word steps for 32 blocks on words of 32
   bits (a part-filled word costs the same: said in the sentence); R₁ = F(R₀ ∥ F(loader)), a fingerprint of each stage and one of the join.
   No link: the signed-report and sealed-room techniques check a signature and a list of expected values, with no count to work. */
//@nl
const W_r43crypt6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const Z_r43crypt6=(r,c)=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999&&W_r43crypt6(r,c).length===3?r:null;
/* remapped-flash: an address written n times leaves n − 1 stale pages until their blocks are cleared */
const C_r43crypt6st=n=>[['each write is taken to land on the old page, so nothing stale is left counted as the writes',n],['the page now read is counted as stale too',n+1],['only the last old page is taken to be kept',1],['the first write is taken to leave no page',n-2]];
nl('43·crypt6.stale',{cite:'the remapped-flash technique',mk:()=>({}),
  say:(p,x,nm)=>'one address on a flash drive is written a number of times equal to '+nm+', each write going to a fresh page while the map moves; give how many old pages still hold earlier contents until their blocks are cleared',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=500?Z_r43crypt6(Q(n-1),C_r43crypt6st(n)):null; },
  w:x=>W_r43crypt6(Q(wh(x)-1),C_r43crypt6st(wh(x))),
  ln:(x,p,r)=>qs(x)+' writes, all but the last now stale: '+qs(x)+' − 1 = '+r});
/* table-as-gates: a table of k bits in has 2ᵏ rows to read the formulas from */
const C_r43crypt6rw=k=>[['the bits are doubled, not two raised to them',2*k],['the bits are squared',k*k],['the row of all zeros is left out',Math.pow(2,k)-1]];
nl('43·crypt6.rows',{cite:'the table-as-gates technique',mk:()=>({}),
  say:(p,x,nm)=>'a fixed table of a cipher takes a group of bits in, as many as '+nm+', and gives a group out; give how many rows it has to read each output formula from',
  f:x=>{ const k=wh(x); return k!==null&&k>=3&&k<=9?Z_r43crypt6(Q(Math.pow(2,k)),C_r43crypt6rw(k)):null; },
  w:x=>W_r43crypt6(Q(Math.pow(2,wh(x))),C_r43crypt6rw(wh(x))),
  ln:(x,p,r)=>'2 to the '+qs(x)+' = '+r});
/* sideways: blocks turned sideways onto words of w bits take nine word steps for every word of blocks, a part-filled word costing the same */
const C_r43crypt6sd=(n,w)=>{ const k=Math.ceil(n/w); return [['nine steps are counted for every block, as with no turning',9*n],['the words of blocks are counted, not the steps',k],['only one output formula is worked',3*k],['a part-filled word is not counted',9*Math.floor(n/w)],['the steps are shared out as a fraction of a word',Q(9*n,w)]]; };
nl('43·crypt6.side',{cite:'the sideways technique',mk:()=>({w:pick([8,16,32])}),
  say:(p,x,nm)=>'blocks of three bits, as many as '+nm+', go through a table written as three formulas of three word steps each, on words of '+p.w+' bits turned sideways, one block to each place, a part-filled word costing as much as a full one; give the word steps it takes',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=60*p.w?Z_r43crypt6(Q(9*Math.ceil(n/p.w)),C_r43crypt6sd(n,p.w)):null; },
  w:(x,p)=>W_r43crypt6(Q(9*Math.ceil(wh(x)/p.w)),C_r43crypt6sd(wh(x),p.w)),
  ln:(x,p,r)=>'9 · ('+qs(x)+' ÷ '+p.w+', rounded up to whole words) = '+r});
/* measured-start: each stage is fingerprinted, then joined to the running value by one more fingerprint */
const C_r43crypt6ms=n=>[['the join is taken to need no fingerprint of its own',n],['the zero start R₀ is counted as a fingerprint too',2*n+1],['the stages are counted once more for the first program',2*(n+1)]];
nl('43·crypt6.chain',{cite:'the measured-start technique',mk:()=>({}),
  say:(p,x,nm)=>'a measured start loads stages, as many as '+nm+', each fingerprinted before it runs and then joined to the running value as F(R ∥ that fingerprint); give how many fingerprints the chip works in all',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=400?Z_r43crypt6(Q(2*n),C_r43crypt6ms(n)):null; },
  w:x=>W_r43crypt6(Q(2*wh(x)),C_r43crypt6ms(wh(x))),
  ln:(x,p,r)=>'2 · '+qs(x)+' = '+r});
sd('43·crypt6.counts','43·crypt6','writes, bits, blocks and stages',()=>pick([pick([3,4,5,6,7,8]),pick([16,24,32,48,64,96,128,256]),pick([5,8,10,12,20])]));
//@st
/* erase-choice: megabytes of an old magnetic drive to seconds of one pass writing over every place, at R megabytes a second */
const D_r43crypt6=v=>{ const f=v.p/v.q; return isFinite(f)&&v.q<=12&&v.p<=60000&&f>=1; };
T('43·crypt6.pass','43·crypt6','megabytes','seconds','the erase-choice technique',
  (q,c)=>{ const R=pk([20,40,50,80,100].filter(R=>{ const v=qd(q.v,Q(R)); return nice(v)&&isInt(v)&&D_r43crypt6(v)&&D_r43crypt6(qm(v,Q(8)))&&D_r43crypt6(qm(v,Q(3))); })); return R?{R}:null; },
  p=>'that is the size of an old magnetic drive to be given away, written over at '+p.R+' megabytes a second, and one pass over every place is enough for such a drive: find the time to write over it all, in seconds',
  (p,x)=>qd(x,Q(p.R)),
  (p,x)=>[[qm(qd(x,Q(p.R)),Q(8)),'the drive is counted in bits against a rate in bytes'],[qm(qd(x,Q(p.R)),Q(2)),'two passes are written, zeros and then ones, though one is enough'],[qm(qd(x,Q(p.R)),Q(3)),'three passes are written, though one is enough for a magnetic drive']]);
//@src
S('43·crypt6.s_drive','43·crypt6','megabytes','an old drive to erase',()=>{ const n=pk([4000,8000,10000,20000,30000,40000]), w=pk(WHO); return {v:Q(n),story:w+' clears an old magnetic drive at '+AT()+' before it is given away: it holds '+n.toLocaleString('en-US')+' megabytes.'}; });
