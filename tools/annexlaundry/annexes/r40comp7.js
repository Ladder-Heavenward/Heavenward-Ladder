/* 40·comp7 How Does Data Sit in Memory? (computing). Techniques: step, field-row, padding, spare-bit, ring, editor-buffer, path-copy, one-copy.
   Numbers only from the page: a grid of 3 rows and 4 columns of 8-byte numbers from address 1000 (row step 32, column step 8);
   stars of four 8-byte fields, cache lines of 64 bytes (500 lines against 125); a record of a 1-byte flag, an 8-byte number, a 2-byte count
   and a 4-byte label, 24 bytes as written, 16 largest first, 15 as the sum of the fields; next start a + ((s − a mod s) mod s);
   small whole numbers kept as 2x + 1; a ring of 8 cells, waiting = w − r (13 and 9 give 4); a gap at the cursor, moving it costs the
   distance; a path copy writes the nodes on the path and the new one; one copy of every tree, equal trees at equal addresses.
   Other record cases and grid sizes are made-up teaching cases, said as cases. Every technique has a link. */
//@nl
const W_r40comp7=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q<1||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* step: a cell's address in a grid laid row after row, base + r · (C · E) + c · E */
nl('40·comp7.addr',{cite:'the step technique',mk:()=>({B:pick([0,100,200,400]),R:pick([4,5,6,8,10]),C:pick([3,4,6]),E:pick([2,4,8]),c:rint(1,2)}),
  say:(p,x,nm)=>'a grid of '+p.R+' rows and '+p.C+' columns of '+p.E+'-byte numbers is laid row after row from address '+p.B+', rows and columns counted from 0; give the address of the cell in row '+nm+', column '+p.c,
  f:(x,p)=>{ const r=wh(x); if(!r||r<1||r>=p.R) return null; const a=p.B+r*p.C*p.E+p.c*p.E; return a<=999?Q(a):null; },
  w:(x,p)=>{ const r=wh(x); if(!r) return []; const a=p.B+r*p.C*p.E+p.c*p.E; return W_r40comp7(Q(a),[['the grid is read column after column, the steps swapped',p.B+r*p.E+p.c*p.R*p.E],['the size of a number is left out, so indexes are counted as bytes',p.B+r*p.C+p.c],['the row step is taken from the count of rows, not of columns',p.B+r*p.R*p.E+p.c*p.E],['the base address is left out',r*p.C*p.E+p.c*p.E]]); },
  ln:(x,p,r)=>p.B+' + '+qs(x)+' · '+(p.C*p.E)+' + '+p.c+' · '+p.E+' = '+r});
/* padding: the next start after a field ending at a, for a field of s bytes: a rounded up to a multiple of s */
nl('40·comp7.start',{cite:'the padding technique',mk:()=>({s:pick([2,4,8])}),
  say:(p,x,nm)=>'the fields of a record so far end at byte '+nm+', and the next field is a '+p.s+'-byte number, which must start at a multiple of its own size; give the byte where it starts',
  f:(x,p)=>{ const a=wh(x); return a&&a>=1&&a<=990&&a%p.s!==0?Q(Math.ceil(a/p.s)*p.s):null; },
  w:(x,p)=>{ const a=wh(x); if(!a) return []; const r=Math.ceil(a/p.s)*p.s; return W_r40comp7(Q(r),[['no padding is left, so the field starts where the last ended',a],['a whole field’s size is added as padding',a+p.s],['the start is rounded down, on top of the last field',Math.floor(a/p.s)*p.s],['the start is rounded to a multiple of 8 whatever the field’s size',Math.ceil(a/8)*8]]); },
  ln:(x,p,r)=>qs(x)+' rounded up to a multiple of '+p.s+': '+qs(x)+' + ('+p.s+' − '+qs(x)+' mod '+p.s+') = '+r});
/* spare-bit: a small whole number x rides in the cell as 2x + 1, last bit 1 */
nl('40·comp7.tag',{cite:'the spare-bit technique',mk:()=>({}),
  say:(p,x,nm)=>'a language keeps the small whole number '+nm+' in its cell with no box, marked by a last bit of 1; give the number the cell holds',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=499?Q(2*n+1):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp7(Q(2*n+1),[['the number is doubled but not marked, as a box address would end in 0',2*n],['the mark is added without the shift',n+1],['the mark is taken off instead of put on',2*n-1]]):[]; },
  ln:(x,p,r)=>'2 · '+qs(x)+' + 1 = '+r});
/* spare-bit: read back, x = (w − 1) ÷ 2 for a cell whose remainder by two is 1 */
nl('40·comp7.untag',{cite:'the spare-bit technique',mk:()=>({}),
  say:(p,x,nm)=>'a cell holds '+nm+', and its remainder by two is 1, so it carries a small whole number with no box; give that number',
  f:x=>{ const w=wh(x); return w&&w>=3&&w%2===1?Q((w-1)/2):null; },
  w:x=>{ const w=wh(x); return w?W_r40comp7(Q((w-1)/2),[['the cell is halved without taking the mark off first',Q(w,2)],['the mark is taken off but not halved',w-1],['the cell is read as the number itself',w],['the mark is added back before halving',(w+1)/2]]):[]; },
  ln:(x,p,r)=>'('+qs(x)+' − 1) ÷ 2 = '+r});
/* ring: a press goes into cell w mod n */
nl('40·comp7.cell',{cite:'the ring technique',mk:()=>({n:pick([8,8,16,5,10])}),
  say:(p,x,nm)=>'a line runs round a ring of '+p.n+' cells numbered from 0, and the count of items written so far is '+nm+'; give the cell the next item goes into',
  f:(x,p)=>{ const w=wh(x); return w&&w>p.n&&w%p.n!==0?Q(w%p.n):null; },
  w:(x,p)=>{ const w=wh(x); return w?W_r40comp7(Q(w%p.n),[['the times round the ring are given, not the remainder',Math.floor(w/p.n)],['the cells are counted from 1',w%p.n+1],['the remainder is taken from the ring’s size',p.n-w%p.n]]):[]; },
  ln:(x,p,r)=>qs(x)+' mod '+p.n+' = '+r});
/* ring: items waiting = written − read */
nl('40·comp7.wait',{cite:'the ring technique',mk:()=>({n:pick([8,16,32]),r:pick([3,5,9,12,20])}),
  say:(p,x,nm)=>'a ring of '+p.n+' cells counts '+nm+' items written and '+p.r+' read, both counts never wrapped; give how many items are waiting',
  f:(x,p)=>{ const w=wh(x); return w&&w>p.r&&w-p.r<=p.n?Q(w-p.r):null; },
  w:(x,p)=>{ const w=wh(x); return w?W_r40comp7(Q(w-p.r),[['the cells still free are given',p.n-(w-p.r)],['the written count is taken as the number waiting',w],['the counts are added',w+p.r],['the counts are cut to cells first and taken one from the other the wrong way',(p.r%p.n)-(w%p.n)]]):[]; },
  ln:(x,p,r)=>'waiting = '+qs(x)+' − '+p.r+' = '+r});
/* editor-buffer: moving the cursor from after letter k to the end moves n − k letters across the gap */
nl('40·comp7.gap',{cite:'the editor-buffer technique',mk:()=>({k:pick([2,3,4,5,7,10]),g:pick([4,6,8])}),
  say:(p,x,nm)=>'a text of '+nm+' letters is held with a gap of '+p.g+' empty cells at the cursor, which stands after letter '+p.k+'; give how many letters move when the cursor goes to the end',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k+1?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r40comp7(Q(n-p.k),[['every letter is taken to move, as in a text kept as one row',n],['the letters before the cursor are counted',p.k],['the empty cells of the gap are counted as moving too',n-p.k+p.g]]):[]; },
  ln:(x,p,r)=>'letters after the cursor: '+qs(x)+' − '+p.k+' = '+r});
/* path-copy: each name added below the bottom of a full search tree of d levels copies the d nodes on its path and makes one new node */
nl('40·comp7.path',{cite:'the path-copy technique',mk:()=>({d:pick([3,4,5,6,10])}),
  say:(p,x,nm)=>'a search tree full on every level has '+p.d+' levels, and '+nm+' names are added one at a time below its bottom level, every old version kept readable; give how many nodes are written in all, the copies on each path and the new nodes',
  f:(x,p)=>{ const k=wh(x); return k&&k>=2&&k*(p.d+1)<=999?Q(k*(p.d+1)):null; },
  w:(x,p)=>{ const k=wh(x); return k?W_r40comp7(Q(k*(p.d+1)),[['the new nodes are forgotten',k*p.d],['the whole tree is copied for each name',k*Math.pow(2,p.d)],['only the new nodes are counted, as if the tree were changed in place',k],['one path is copied for all the names together',p.d+k]]):[]; },
  ln:(x,p,r)=>qs(x)+' names × ('+p.d+' copies + 1 new) = '+r});
/* one-copy: a tree whose two parts are always equal, d levels of nodes above a leaf, is kept as d + 1 nodes through the table */
nl('40·comp7.share',{cite:'the one-copy technique',mk:()=>({}),
  say:(p,x,nm)=>'a tree is built like (x + 1) × (x + 1), each node’s two parts equal, with '+nm+' levels of nodes above one kind of leaf; made through a table of parts, give how many nodes are kept',
  f:x=>{ const d=wh(x); return d&&d>=2&&d<=8?Q(d+1):null; },
  w:x=>{ const d=wh(x); return d?W_r40comp7(Q(d+1),[['every node is drawn out as in a tree with nothing shared',Math.pow(2,d+1)-1],['the leaf is left out',d],['only the bottom level is shared',Math.pow(2,d)]]):[]; },
  ln:(x,p,r)=>'one node for each level and one leaf: '+qs(x)+' + 1 = '+r});
sd('40·comp7.counts','40·comp7','counts of names, cells and letters',()=>pick([pick([1,2,3,4]),pick([3,7,15,31,63]),pick([9,13,17,21,25,30,45]),pick([5,6,7,11,13,21])]));
//@st
const OK_r40comp7=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!nice(v)||v.p/v.q>99999) return false; const T=BigInt(10);
  for(let E=-12;E<=12;E+=3){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r40comp7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r40comp7(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* field-row: bytes of a row of records with F 8-byte fields to the bytes a one-field loop brings in from a row for each field */
T('40·comp7.fields','40·comp7','bytes','bytes','the field-row technique',
  (q,c)=>{ if(q.v.q!==1) return null; const F=pk([2,3,4,5,6].filter(F=>{ const r=qd(q.v,Q(F)); return r.q===1&&OK_r40comp7(r)&&V_r40comp7(r,[[q.v,''],[qm(q.v,Q(F)),''],[qd(q.v,Q(8)),''],[qd(q.v,Q(2*F)),'']]).length===3; })); return F?{F}:null; },
  p=>'that is a row of records, each of '+p.F+' fields of 8 bytes, and a loop reads one field of every record; kept instead as a row for each field, the loop brings in only that field’s row: find the bytes it brings in',
  (p,x)=>qd(x,Q(p.F)),
  (p,x)=>V_r40comp7(qd(x,Q(p.F)),[[x,'the rows of fields are taken to bring in as much as the records'],[qd(x,Q(8)),'the 8 bytes of a number are taken as the count of fields'],[qm(x,Q(p.F)),'the bytes are multiplied by the fields'],[qd(x,Q(2*p.F)),'half a field is taken as read']]));
/* padding: bytes of a row of records laid out as written to the bytes when the fields go largest first */
const PAD_r40comp7=[[24,16,15,'a 1-byte flag, an 8-byte number, a 2-byte count and a 4-byte label'],[12,8,6,'a 1-byte flag, a 4-byte number and a 1-byte mark'],[24,16,10,'a 1-byte flag, an 8-byte number and a 1-byte mark'],[16,12,10,'a 1-byte flag, a 4-byte number, a 1-byte flag and a 4-byte number']];
T('40·comp7.pack','40·comp7','bytes','bytes','the padding technique',
  (q,c)=>{ if(q.v.q!==1) return null; const m=pk(PAD_r40comp7.filter(([a,b,s])=>{ const r=qm(q.v,Q(b,a)); return r.q===1&&OK_r40comp7(r)&&V_r40comp7(r,[[qm(q.v,Q(s,a)),''],[q.v,''],[qm(q.v,Q(a-b,a)),''],[qm(q.v,Q(a,b)),'']]).length===3; })); return m?{a:m[0],b:m[1],s:m[2],t:m[3]}:null; },
  p=>'that is a row of records of '+p.t+', laid in that order with each field at a multiple of its size, '+p.a+' bytes a record; laid largest first instead, a record takes '+p.b+' bytes: find the bytes the row then takes',
  (p,x)=>qm(x,Q(p.b,p.a)),
  (p,x)=>V_r40comp7(qm(x,Q(p.b,p.a)),[[qm(x,Q(p.s,p.a)),'each record is taken as the sum of its fields, '+p.s+' bytes, with no rounding'],[x,'the order of the fields is taken not to matter'],[qm(x,Q(p.a-p.b,p.a)),'the bytes saved are given, not the bytes left'],[qm(x,Q(p.a,p.b)),'the ratio is turned over']]));
/* step: bytes of a grid of R rows laid row after row to the step of the row index */
T('40·comp7.rowstep','40·comp7','bytes','bytes','the step technique',
  (q,c)=>{ if(q.v.q!==1) return null; const R=pk([3,4,5,8,10].filter(R=>{ const r=qd(q.v,Q(R)); return r.q===1&&r.p%8===0&&OK_r40comp7(r)&&V_r40comp7(r,[[q.v,''],[qd(r,Q(8)),''],[Q(8),''],[qm(q.v,Q(R)),'']]).length===3; })); return R?{R}:null; },
  p=>'that is the size of a grid of '+p.R+' rows of 8-byte numbers laid row after row: find the step of the row index, the bytes the address moves when the row goes up by one',
  (p,x)=>qd(x,Q(p.R)),
  (p,x)=>V_r40comp7(qd(x,Q(p.R)),[[Q(8),'the step of the column index is given'],[qd(x,Q(8*p.R)),'the columns are counted, not the bytes in a row'],[x,'the whole grid is taken as one step'],[qm(x,Q(p.R)),'the size is multiplied by the rows']]));
//@src
S('40·comp7.s_grid','40·comp7','bytes','a grid of numbers in memory',()=>{ const n=pk([960,1200,2400,4800,9600,12000,24000,48000]), w=pk(WHO); return {v:Q(n),story:w+' lays a grid of 8-byte numbers in memory at '+AT()+': it takes '+n.toLocaleString('en-US')+' bytes.'}; });
S('40·comp7.s_recs','40·comp7','bytes','a row of records',()=>{ const n=pk([1200,2400,4800,9600,12000,24000,48000]), w=pk(WHO); return {v:Q(n),story:w+' keeps a row of records in memory at '+AT()+': '+n.toLocaleString('en-US')+' bytes in all.'}; });
