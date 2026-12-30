/* 40·bio2 How Is a Read Found in a Genome? (bioinformatics, rung 40). Techniques: ending-list, last-column, shared-word, nested-pair,
   hidden-word, score-table, pattern, masking.
   Numbers only from the page: a stretch of n letters with its end mark has n + 1 endings; about log₂ n halvings; for each letter c
   the new block starts at c's start in the first column plus the copies of c above the old block (A at row 2, C 6, G 7, T 9); two
   bits a letter in the last column; an anchor's best chain is one more than the best earlier in both; about n²/2 stretches (here
   counted exactly, n (n + 1)/2); a window of six letters votes for 1 + 6 × 3 = 19 words, 11 windows in a stretch of 16; with one
   added to each count, four sites give (c + 1)/8; chance hits 3 × 1/20 × 1/20 × 8/20 = 0.003 a start, 1.2 in 400 letters.
   Station: the last column's two bits a letter (letters of DNA to bits).
   No link: the masking technique's average surprise is a log that comes out exact only in rare windows. */
//@nl
const W_r40bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r40bio2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* ending-list: halvings to find a block among the sorted endings, log₂ of the rows */
nl('40·bio2.halve',{cite:'the ending-list technique',mk:()=>({}),
  say:(p,x,nm)=>'the ending list of a stretch of genome has '+nm+' rows, sorted as a dictionary would; give how many halvings bring a search down to one row',
  f:x=>{ const n=wh(x); if(n===null||n<4||n>512||(n&(n-1))!==0) return null; return Q(Math.round(Math.log2(n))); },
  w:x=>{ const n=wh(x), k=Math.round(Math.log2(n)); return W_r40bio2(Q(k),[['the rows are halved once',n/2],['one halving too many is counted',k+1],['the rows are read one by one',n]]); },
  ln:(x,p,r)=>'2^'+r+' = '+qs(x)+', so '+r});
/* last-column: the new block's first row, where c starts in the first column plus the copies of c above the old block */
nl('40·bio2.block',{cite:'the last-column technique',mk:()=>pick([{c:'A',s:2},{c:'C',s:6},{c:'G',s:7},{c:'T',s:9}]),
  say:(p,x,nm)=>'in a backward search of the last column, the letter '+p.c+' starts at row '+p.s+' of the first column, and '+nm+' copies of '+p.c+' sit in the last column above the old block; give the first row of the new block',
  f:(x,p)=>{ const k=wh(x); return k!==null&&k>=1&&k<=500?Q(p.s+k):null; },
  w:(x,p)=>{ const k=wh(x); return W_r40bio2(Q(p.s+k),[['the copies above are counted from 1, so one too many is added',p.s+k+1],['the start in the first column is forgotten',k],['the copies are taken off the start',p.s>k?p.s-k:null],['the less one of the block’s end is used here too',p.s+k-1]]); },
  ln:(x,p,r)=>p.s+' + '+qs(x)+' = '+r});
/* shared-word: an anchor's best chain, one more than the best among anchors earlier in both genomes */
nl('40·bio2.chain',{cite:'the shared-word technique',mk:()=>({}),
  say:(p,x,nm)=>'among the anchors earlier in both genomes than a given anchor, the longest chain running forward in both holds '+nm+' anchors; give the longest chain ending at the given anchor',
  f:x=>{ const k=wh(x); return k!==null&&k>=1&&k<=500?Q(k+1):null; },
  w:x=>{ const k=wh(x); return W_r40bio2(Q(k+1),[['the anchor itself is not counted',k],['the anchor is counted in both genomes',k+2],['the chains are doubled, one for each genome',2*k]]); },
  ln:(x,p,r)=>qs(x)+' + 1 = '+r});
/* nested-pair: the stretches the folding table fills, one for each first and last letter */
nl('40·bio2.stretches',{cite:'the nested-pair technique',mk:()=>({}),
  say:(p,x,nm)=>'a strand of RNA has '+nm+' letters, and the folding table has a cell for every stretch from a letter i to a letter j at or after it; give how many cells it fills',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=44?Q(n*(n+1)/2):null; },
  w:x=>{ const n=wh(x); return W_r40bio2(Q(n*(n+1)/2),[['every pair of letters is counted both ways round',n*n],['the stretches of one letter are left out',n*(n-1)/2],['the letters are counted, not the stretches',n]]); },
  ln:(x,p,r)=>qs(x)+' × ('+qs(x)+' + 1) ÷ 2 = '+r});
/* hidden-word: the words a window of k letters votes for with at most one change */
nl('40·bio2.votes',{cite:'the hidden-word technique',mk:()=>({}),
  say:(p,x,nm)=>'a window of '+nm+' letters of DNA votes for every word within one change of it; give how many words it votes for',
  f:x=>{ const k=wh(x); return k!==null&&k>=3&&k<=30?Q(1+3*k):null; },
  w:x=>{ const k=wh(x); return W_r40bio2(Q(1+3*k),[['the window itself is left out',3*k],['four letters are counted at each place, the same one too',1+4*k],['each place is counted once, not three times',1+k]]); },
  ln:(x,p,r)=>'1 + '+qs(x)+' × 3 = '+r});
/* hidden-word: the windows of six letters in a stretch */
nl('40·bio2.windows',{cite:'the hidden-word technique',mk:()=>({k:pick([6,6,8])}),
  say:(p,x,nm)=>'a stretch of DNA has '+nm+' letters; give how many windows of '+p.k+' letters it holds',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=900?Q(n-p.k+1):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40bio2(Q(n-p.k+1),[['the last window is left out',n-p.k],['the windows are taken not to overlap',Math.floor(n/p.k)],['each letter is taken to start a window',n]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' + 1 = '+r});
/* score-table: a letter's share at a place, one added to each count */
nl('40·bio2.share',{cite:'the score-table technique',mk:()=>({s:pick([4,8])}),
  say:(p,x,nm)=>'a letter is seen '+nm+' times at one place of '+p.s+' known sites, and one is added to the count of each of the four letters; give its share at that place',
  f:(x,p)=>{ const c=wh(x); return c!==null&&c>=1&&c<=p.s?G_r40bio2(Q(c+1,p.s+4)):null; },
  w:(x,p)=>{ const c=wh(x); return W_r40bio2(Q(c+1,p.s+4),[['nothing is added',Q(c,p.s)],['one is added on top only',Q(c+1,p.s)],['one is added to the total only, not to each letter',Q(c+1,p.s+1)]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1) ÷ ('+p.s+' + 4) = '+r});
/* pattern: chance hits in a protein, starts times the fixed slots' chances times the length choices */
nl('40·bio2.hits',{cite:'the pattern technique',mk:()=>({}),
  say:(p,x,nm)=>'a pattern C, any two to four letters, C, any three, then one of eight letters is scanned along a protein of '+nm+' letters, every letter taken as one in twenty; give the chance hits, 3 length choices × 1/20 × 1/20 × 8/20 at each start',
  f:x=>{ const n=wh(x); return n!==null&&n>=100&&n<=2000?G_r40bio2(Q(3*n,1000)):null; },
  w:x=>{ const n=wh(x); return W_r40bio2(Q(3*n,1000),[['the length choices are forgotten',Q(n,1000)],['the set of eight letters is taken as one letter',Q(3*n,8000)],['the chance at each start is given',Q(3,1000)]]); },
  ln:(x,p,r)=>qs(x)+' × 3 × 8 ÷ 8000 = '+r});
sd('40·bio2.counts','40·bio2','letters, rows, copies and chains',()=>pick([pick([8,16,32,64,128]),pick([1,2,3,4,5]),pick([6,12,16,20,200,400,600])]));
//@st
const ok_r40bio2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r40bio2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r40bio2(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* last-column: letters of DNA kept in the last column at two bits a letter */
T('40·bio2.twobit','40·bio2','letters','bits','the last-column technique',
  q=>{ if(!(q.v.p>0)||q.v.q!==1) return null; const r=qm(q.v,Q(2)); return nice(r)&&ok_r40bio2(r)?{}:null; },
  ()=>'those are letters of DNA, each one of A, C, G or T, kept in the last column of the sorted rotations; four kinds of letter need two bits each: find the bits the column takes',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V_r40bio2(qm(x,Q(2)),[[qm(x,Q(8)),'each letter is kept as a byte of 8 bits'],[qm(x,Q(4)),'four kinds are taken to need four bits'],[x,'each letter is taken as one bit']]));
//@src
S('40·bio2.s_read','40·bio2','letters','a stretch of genome',()=>{ const n=pk([100,150,200,250,300,500]), w=pk(WHO); return {v:Q(n),story:w+' reads a short stretch of genome at '+AT()+': '+n+' letters.'}; });
