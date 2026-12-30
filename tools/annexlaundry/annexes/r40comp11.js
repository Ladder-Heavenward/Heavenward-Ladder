/* 40·comp11 How Does a Program Become Machine Code? (computing, rung 40). Techniques: operand, fewest-register, tile, ordering,
   exit-and-break, jump-table, address-list, joining, shortest-program, reading-back.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with.
   Numbers only from the page: field f of record i at b + s i + f (40 + 3 × 4 + 0 = 52); a leaf needs one register, equal children one
   more; a load ready three turns after it starts, LOAD ADD LOAD ADD 8 turns against 5 with the loads first; a subtotal at each change of
   key and once more at the end; a chain of k tests (k + 1)/2 on average (4.5 for eight); a · b + c · d as 7 pile instructions and 13
   pile moves, each operation taking two and giving one; addresses inside a piece moved by its start (607 to 637 at 30); 7 instruction
   kinds, 7 + 49 sequences of length one and two, 343 of length three.
   No link: tile finds the least cost on a given tree, which needs the whole tree and its tiles, not one count; reading-back turns
   numbers into lines and shapes, with nothing to count. */
//@nl
const W_r40comp11=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r40comp11=n=>{ let k=0; while((1<<(k+1))<=n) k++; return k; };
/* operand: field f of record i in a list of records of s cells from base b is at b + s i + f */
nl('40·comp11.field',{cite:'the operand technique',mk:()=>{ const s=pick([2,3,4,5]); return {b:pick([40,100,200]),s,f:rint(0,s-1)}; },
  say:(p,x,nm)=>'a list of records of '+p.s+' cells each starts at cell '+p.b+', records and fields counted from 0; give the cell that holds field '+p.f+' of record '+nm,
  f:(x,p)=>{ const i=wh(x); return i!==null&&i>=1&&p.b+p.s*i+p.f<=999?Q(p.b+p.s*i+p.f):null; },
  w:(x,p)=>{ const i=wh(x); return W_r40comp11(Q(p.b+p.s*i+p.f),[['the records are counted from 1, so one record too many is passed',p.b+p.s*(i-1)+p.f],['the index is not multiplied by the size',p.b+i+p.f],['the base is left out',p.s*i+p.f],['the field is multiplied by the size, the index added',p.b+i+p.s*p.f],['the field’s offset is left out',p.b+p.s*i+p.s]]); },
  ln:(x,p,r)=>p.b+' + '+p.s+' × '+qs(x)+' + '+p.f+' = '+r});
/* fewest-register: a balanced tree of 2ᵏ leaves needs k + 1 registers, one more at each level of equal children */
nl('40·comp11.regs',{cite:'the fewest-register technique',mk:()=>({}),
  say:(p,x,nm)=>'a sum is an expression tree balanced to '+nm+' leaves, every node with two children that need equal numbers of registers; give the fewest registers that work it out',
  f:x=>{ const n=wh(x); return n!==null&&n>=8&&n<=512&&(n&(n-1))===0?Q(L2_r40comp11(n)+1):null; },
  w:x=>{ const n=wh(x), k=L2_r40comp11(n); return W_r40comp11(Q(k+1),[['the one more at the top node is forgotten',k],['one register is taken for each leaf',n],['one register is taken for each pair of leaves',n/2],['one more is added at the leaves too',k+2]]); },
  ln:(x,p,r)=>'1 for a leaf, one more at each of the '+L2_r40comp11(wh(x))+' levels above: '+r});
/* ordering: n loads each followed by its add wait two turns each; with every load first and n ≥ 3 no add waits */
nl('40·comp11.order',{cite:'the ordering technique',mk:()=>({}),
  say:(p,x,nm)=>'a chip runs '+nm+' loads, each followed at once by an add that needs it, and a load’s value is ready three turns after the load starts; all the loads, each into a register of its own, are moved before the adds: give how many turns this saves',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=249?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r40comp11(Q(2*n),[['the turns of the plain order are given, not the saving',4*n],['each wait is taken as one turn',n],['the last add is taken to wait still',2*n-2]]); },
  ln:(x,p,r)=>'plain: 4 × '+qs(x)+'; loads first: 2 × '+qs(x)+'; saved '+r});
/* exit-and-break: a subtotal at each change of key and once more after the last line */
nl('40·comp11.breaks',{cite:'the exit-and-break technique',mk:()=>({}),
  say:(p,x,nm)=>'a list sorted by shop has its key change '+nm+' times from one line to the next; a subtotal is printed at each change and once more after the last line: give how many subtotals are printed',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=500?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W_r40comp11(Q(n+1),[['the last group, with no change after it, is left out',n],['the first group is also given its own subtotal before any change',n+2],['the lines are counted in pairs, so the changes are halved',n%2===0?n/2+1:null],['a change is taken to close two groups',2*n],['each change is taken to print a subtotal for each side, and the end one more',2*n+1]]); },
  ln:(x,p,r)=>qs(x)+' changes + 1 at the end = '+r});
/* jump-table: a chain of k tests, the cases equally common, takes (1 + 2 + … + k)/k = (k + 1)/2 tests on average */
nl('40·comp11.chain',{cite:'the jump-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a choice among '+nm+' equally common cases is made by a chain of tests in order, the case found at test 1, 2 and so on; give the tests it takes on average',
  f:x=>{ const k=wh(x); return k!==null&&k>=2&&k<=60?Q(k+1,2):null; },
  w:x=>{ const k=wh(x); return W_r40comp11(Q(k+1,2),[['the last case’s tests are taken for every case',k],['half the cases are taken as the average',Q(k,2)],['the table’s one test and one jump are given',2],['one test is left off each case',Q(k-1,2)]]); },
  ln:(x,p,r)=>'(1 + … + '+qs(x)+') ÷ '+qs(x)+' = ('+qs(x)+' + 1) ÷ 2 = '+r});
/* address-list: a sum of n products on a pile machine: 2n pushes of one move, n multiplies and n − 1 adds of three moves */
nl('40·comp11.pile',{cite:'the address-list technique',mk:()=>({}),
  say:(p,x,nm)=>'a sum of '+nm+' products of two cells each, as a·b + c·d is a sum of two, is compiled for a pile machine; each push puts one value on the pile, and each operation takes two off and puts one on: give how many pile moves it makes',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=120?Q(8*n-3):null; },
  w:x=>{ const n=wh(x); return W_r40comp11(Q(8*n-3),[['the instructions are counted, not the moves',4*n-1],['each operation is taken as two moves',6*n-2],['the register machine’s instructions are counted',3*n-1],['one add too many is counted',8*n]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' pushes + 3 × ('+qs(x)+' + '+qs(x)+' − 1) = '+r});
/* joining: every address inside a piece moves by the piece's start */
nl('40·comp11.reloc',{cite:'the joining technique',mk:()=>({s:pick([30,50,100,200])}),
  say:(p,x,nm)=>'a piece compiled apart, counted from cell 0, is placed with its start at cell '+p.s+'; an address inside it reads '+nm+': give that address after joining',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&a+p.s<=999?Q(a+p.s):null; },
  w:(x,p)=>{ const a=wh(x); return W_r40comp11(Q(a+p.s),[['the address is left as it was',a],['the address is moved the wrong way',a>p.s?a-p.s:null],['the start is taken as the address',p.s],['the address is moved twice, once in each pass',a+2*p.s],['the start is taken as counted from 1, so the move is one short',a+p.s-1]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.s+' = '+r});
/* shortest-program: k instruction kinds give k + k² + … + kᴸ sequences up to length L */
nl('40·comp11.search',{cite:'the shortest-program technique',mk:()=>({L:pick([2,3])}),
  say:(p,x,nm)=>'a search for the shortest program may use '+nm+' kinds of instruction, and tries every sequence of length 1, then 2'+(p.L===3?', then 3':'')+': give how many sequences it tries in all',
  f:(x,p)=>{ const k=wh(x); if(k===null||k<2||k>30) return null; let t=0, m=1; for(let i=1;i<=p.L;i++){ m*=k; t+=m; } return t<=999?Q(t):null; },
  w:(x,p)=>{ const k=wh(x); let t=0, m=1; for(let i=1;i<=p.L;i++){ m*=k; t+=m; } return W_r40comp11(Q(t),[['only the longest sequences are counted',m],['the length is taken as a multiplier, not a power',k*p.L],['the empty sequence is counted too',t+1],['the search is taken to stop one length short',t-m]]); },
  ln:(x,p,r)=>{ const k=wh(x); return (p.L===3?k+' + '+k+'² + '+k+'³':k+' + '+k+'²')+' = '+r; }});
sd('40·comp11.counts','40·comp11','records, leaves, cases and instruction kinds',()=>pick([2,3,4,5,6,7,8,9,10,12,16,32,64]));
