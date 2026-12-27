/* 4·bio3 How Do You Read DNA Letters Off a Machine? (biology, rung 4: whole numbers only). Techniques: sort-and-read, lanes-as-sets,
   flow, two-base, set-code, letter-change, overlap. Numbers only from the page: flow heights are run lengths; letters written in two
   bits (A 00, C 01, G 10, T 11), one colour for each neighbouring pair; codes for sets of 2, 3 or 4 letters, sizes multiplied
   (RN stands for 8); 14 of 20 reads show C; C 200, G 200 in a stretch of 1000, expected CG 40; windows of three letters.
   No link: sort-and-read and lanes-as-sets turn orders and patterns of bands into letters, not counts into counts.
   Fractions wait for rung 5, so the mark is given as a count of reads, not as a share. */
//@nl
const W3_r04bio3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* flow: a flash h times as tall as one letter gives is a run of h letters */
nl('4·bio3.flow',{cite:'the flow technique',mk:()=>({k:pick([2,3,4,5]),L:pick(['T','A','C','G'])}),
  say:(p,x,nm)=>'a read built flow by flow is '+nm+' letters long so far, and the next flow, of '+p.L+', shows a flash '+p.k+' times as tall as one letter gives; give the read’s length after that flow',
  f:(x,p)=>{ const n=wh(x); return n>0&&n<=900?Q(n+p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04bio3(Q(n+p.k),[['the flash is read as one letter, whatever its height',n+1],['the height is taken as the length of the whole read',p.k],['the height multiplies the read',n*p.k],['a tall flash is taken as a fault and dropped',n]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.k+' letters of '+p.L+' = '+r});
/* two-base: one colour for each pair of neighbouring letters */
nl('4·bio3.colours',{cite:'the two-base technique',mk:()=>({}),
  say:(p,x,nm)=>'a strand of '+nm+' letters is reported as one colour for each pair of neighbouring letters; give how many colours the machine reports',
  f:x=>{ const n=wh(x); return n>0&&n>=3&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r04bio3(Q(n-1),[['one colour is given for each letter',n],['each letter is counted in two pairs, the end letters too',2*n],['the two end letters are both left out',n-2]]); },
  ln:(x,p,r)=>'pairs of neighbours = '+qs(x)+' − 1 = '+r});
/* set-code: a coded string stands for the product of its sets’ sizes in plain strings */
nl('4·bio3.code',{cite:'the set-code technique',mk:()=>pick([{c:'R',set:'A or G',s:2},{c:'Y',set:'C or T',s:2},{c:'S',set:'C or G',s:2},{c:'B',set:'not A',s:3},{c:'D',set:'not C',s:3},{c:'N',set:'any letter',s:4}]),
  say:(p,x,nm)=>'a coded string stands for '+nm+' plain strings; one more place is added to it, written '+p.c+' ('+p.set+'); give how many plain strings it now stands for',
  f:(x,p)=>{ const n=wh(x); return n>0&&n*p.s<=999?Q(n*p.s):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04bio3(Q(n*p.s),[['the set’s size is added, not multiplied',n+p.s],['the code letter is taken as one plain letter',n],p.s===4?['N is taken as two letters',2*n]:['the code letter is taken as any letter',4*n],['the code letter is counted as one more string',n+1]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.s+' = '+r});
/* overlap: each window of three moves on by one letter, so the strand is the first window and one letter for each later window */
nl('4·bio3.windows',{cite:'the overlap technique',mk:()=>({}),
  say:(p,x,nm)=>'a strand pulled through a pore is read as '+nm+' windows of three letters, each the one before moved on by a letter; give the strand’s length',
  f:x=>{ const n=wh(x); return n>0&&n>=2&&n<=900?Q(n+2):null; },
  w:x=>{ const n=wh(x); return W3_r04bio3(Q(n+2),[['each window is read as three new letters',3*n],['one letter is taken for each window, the first window’s other two forgotten',n],['the first window’s three letters are added to one for every window',n+3]]); },
  ln:(x,p,r)=>'first window and one letter for each later window: 3 + ('+qs(x)+' − 1) = '+r});
/* letter-change: after the treatment, the reads showing C at a C place count as marked */
nl('4·bio3.marked',{cite:'the letter-change technique',mk:()=>({k:pick([2,3,4,5,6,8])}),
  say:(p,x,nm)=>'after the treatment that turns every unmarked C into T, the count of reads covering one C place is '+nm+', and '+p.k+' of them show T; give how many reads count as marked',
  f:(x,p)=>{ const n=wh(x); return n>0&&n>p.k&&n<=999&&n!==2*p.k?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04bio3(Q(n-p.k),[['the reads showing T are counted as marked',p.k],['every read is counted as marked',n],['the T reads are added on, not taken away',n+p.k]]); },
  ln:(x,p,r)=>'reads showing C = '+qs(x)+' − '+p.k+' = '+r});
/* letter-change: the CG count expected if neighbours were unrelated is C times G, divided by the length */
nl('4·bio3.cg',{cite:'the letter-change technique',mk:()=>pick([{g:200,L:1000},{g:100,L:500},{g:300,L:600},{g:250,L:1000},{g:50,L:100},{g:60,L:120},{g:20,L:100}]),
  say:(p,x,nm)=>'a stretch of '+p.L+' letters holds '+nm+' C letters and '+p.g+' G letters; if neighbours were unrelated, give the CG count expected, C times G divided by the length',
  f:(x,p)=>{ const n=wh(x); return n>0&&n<=p.L&&(n*p.g)%p.L===0?Q(n*p.g/p.L):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04bio3(Q(n*p.g/p.L),[['the product is not divided by the length',n*p.g],['the C and G counts are added',n+p.g],['every C is taken to be followed by a G',n],['the G count is given',p.g]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.g+' ÷ '+p.L+' = '+r});
sd('4·bio3.counts','4·bio3','counts of letters, reads and strings',()=>pick([6,8,10,12,20,20,50,100,200]));
//@st
/* two-base: DNA letters to bits, each letter written in two bits (A 00, C 01, G 10, T 11) */
T('4·bio3.bits','4·bio3','letters','bits','the two-base technique',
  q=>q.v.q===1&&q.v.p>=1&&q.v.p<=20000?{}:null,
  ()=>'each DNA letter is written in two bits as a two-base machine reads it, A as 00, C as 01, G as 10 and T as 11: find the bits those letters take',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>[[x,'each letter is taken as one bit'],[qm(x,Q(4)),'the four letters are taken as four bits each'],[qm(x,Q(8)),'each letter is taken as a whole byte of eight bits']]);
//@src
S('4·bio3.s_strand','4·bio3','letters','a short strand to read',()=>{ const n=pk([12,20,50,100,300,600]), w=pk(WHO); return {v:Q(n),story:w+' is handed the read of a short strand of DNA at '+AT()+': '+n+' letters.'}; });
