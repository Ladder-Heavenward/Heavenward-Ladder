/* 4·bio4 How Often Does a Short Word Turn Up in DNA? (biology, rung 4: whole numbers, powers as the page uses them). Techniques:
   site-count, open-frame, two-mark, ring-code, free-a-codon, change-class. Numbers only from the page: a site of n letters about once in
   every 4ⁿ places (4⁶ = 4096); s cuts leave s + 1 pieces of a line and s of a ring; 4ᵐ self-paired sites of length 2m; three frames a
   strand, six in all; 2ʲ strings for j pairs of P beside P; 6³ and 4⁴ spellings; 6 kinds of change, 6 · 4 · 4 = 96 classes.
   No link: two-mark sorts a colony into three cases by two marks, a reading, not a count; open-frame’s chance of a stop-free run,
   61ⁿ of 64ⁿ, is a share and waits for rung 5 (its frame count is linked). */
//@nl
const W3_r04bio4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* site-count: s cuts leave s + 1 pieces of a line and s pieces of a ring */
nl('4·bio4.pieces',{cite:'the site-count technique',mk:()=>({ring:pick([0,1])}),
  say:(p,x,nm)=>(p.ring?'a ring':'a line')+' of DNA is cut at '+nm+' sites; give how many pieces it leaves',
  f:(x,p)=>{ const n=wh(x); return n>0&&n<=200?Q(p.ring?n:n+1):null; },
  w:(x,p)=>{ const n=wh(x), r=p.ring?n:n+1; return W3_r04bio4(Q(r),[p.ring?['the ring is cut as if it were a line',n+1]:['the line is cut as if it were a ring',n],['one piece fewer than cuts is counted',n-1],['each cut is taken to make two pieces',2*n],['two more pieces than cuts are counted',n+2]]); },
  ln:(x,p,r)=>p.ring?'a ring: pieces = cuts = '+r:'a line: pieces = '+qs(x)+' + 1 = '+r});
/* site-count: a site that is its own reverse complement is fixed by its first half, so 4ᵐ of them have length 2m */
nl('4·bio4.selfpair',{cite:'the site-count technique',mk:()=>({}),
  say:(p,x,nm)=>'give how many sites of '+nm+' letters read the same as their own reverse complement, the first half fixing the rest',
  f:x=>{ const n=wh(x); return n>0&&n%2===0&&n>=2&&n<=8?Q(Math.pow(4,n/2)):null; },
  w:x=>{ const n=wh(x), r=Math.pow(4,n/2); return W3_r04bio4(Q(r),[['every letter is taken as free',Math.pow(4,n)],['the power is taken as times',4*(n/2)],['one letter too many is taken as free',Math.pow(4,n/2+1)],['one letter too few is taken as free',Math.pow(4,n/2-1)],['the four letters are added for each place',4*n]]); },
  ln:(x,p,r)=>'first half of '+qs(x)+' letters is free: 4 to the power '+(wh(x)/2)+' = '+r});
/* open-frame: three frames on each strand, six in all */
nl('4·bio4.frames',{cite:'the open-frame technique',mk:()=>({}),
  say:(p,x,nm)=>'a gene hunt reads each of '+nm+' stretches of DNA in every frame, three on each strand; give how many frames it reads in all',
  f:x=>{ const n=wh(x); return n>0&&n<=150?Q(6*n):null; },
  w:x=>{ const n=wh(x); return W3_r04bio4(Q(6*n),[['only one strand is read',3*n],['one frame is read on each strand',2*n],['six frames are added, not taken for each stretch',n+6]]); },
  ln:(x,p,r)=>qs(x)+' × 6 = '+r});
/* ring-code: each P beside P allows two choices, so j such pairs read 2ʲ strings */
nl('4·bio4.strings',{cite:'the ring-code technique',mk:()=>({}),
  say:(p,x,nm)=>'a groove molecule has '+nm+' ring pairs of P beside P, each reading A paired with T or T with A; give how many strings it reads',
  f:x=>{ const n=wh(x); return n>0&&n>=1&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W3_r04bio4(Q(Math.pow(2,n)),[['the two choices are taken as times, not a power',2*n],['each pair is taken to read any of the four letters',Math.pow(4,n)],['one more string is counted for each pair',n+1],['each pair is taken to read one string',1]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* free-a-codon: a meaning keeps at least one codon, so one with c codons can spare c − 1 */
nl('4·bio4.free',{cite:'the free-a-codon technique',mk:()=>({}),
  say:(p,x,nm)=>'a meaning has '+nm+' codons in the table; give the most of them that can be freed for new meanings, every meaning still reached',
  f:x=>{ const n=wh(x); return n>0&&n>=1&&n<=6?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r04bio4(Q(n-1),[['every one of its codons is taken as free',n],['only one codon is taken ever to be freed',1],['a meaning is taken to need two codons left',n-2],['no codon is taken as free while it is in use',0]]); },
  ln:(x,p,r)=>qs(x)+' − 1 kept = '+r});
/* free-a-codon, the size of a code: an alphabet of a letters and codons of n make aⁿ spellings */
nl('4·bio4.spell',{cite:'the free-a-codon technique',mk:()=>({n:pick([2,3,4])}),
  say:(p,x,nm)=>'a code has '+nm+' letters and spells codons of '+p.n+' letters; give how many spellings it has',
  f:(x,p)=>{ const a=wh(x); return a>0&&a>=2&&a<=8&&Math.pow(a,p.n)<=999?Q(Math.pow(a,p.n)):null; },
  w:(x,p)=>{ const a=wh(x); return W3_r04bio4(Q(Math.pow(a,p.n)),[['the power is turned round',Math.pow(p.n,a)],['the power is taken as times',a*p.n],['one place too few is counted',Math.pow(a,p.n-1)],['the letters and the places are added',a+p.n]]); },
  ln:(x,p,r)=>qs(x)+' to the power '+p.n+' = '+r});
/* change-class: kinds of change, named from the C or T side, times 4 letters before and 4 after */
nl('4·bio4.classes',{cite:'the change-class technique',mk:()=>({}),
  say:(p,x,nm)=>'single-letter changes, each named from the side where the old letter is C or T, come in '+nm+' kinds; each kind is sorted again by the letter before and the letter after, from four each: give the classes',
  f:x=>{ const n=wh(x); return n>0&&n<=12?Q(16*n):null; },
  w:x=>{ const n=wh(x); return W3_r04bio4(Q(16*n),[['a change and its paired change are counted apart',32*n],['only one neighbour is counted',4*n],['the neighbours are added, not multiplied',n+8],['the two neighbours are taken as 4 + 4 choices',8*n]]); },
  ln:(x,p,r)=>qs(x)+' × 4 × 4 = '+r});
sd('4·bio4.counts','4·bio4','counts of cuts, letters and kinds',()=>pick([2,3,4,5,6,6,8]));
//@st
const V3_r04bio4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* site-count: letters of a string to sites, about one in every 4ⁿ places */
T('4·bio4.sites','4·bio4','letters','sites','the site-count technique',
  q=>{ if(q.v.q!==1) return null; const n=pk([2,3,4,5,6].filter(n=>{ const v=qd(q.v,Q(Math.pow(4,n))); return v.q===1&&v.p>=1&&v.p<=999; })); return n?{n}:null; },
  p=>'that is the length of a long string of DNA letters, and a cutting site of '+p.n+' letters turns up by chance about once in every 4 to the power '+p.n+', which is '+Math.pow(4,p.n).toLocaleString('en-US')+', places: find about how many sites it holds',
  (p,x)=>qd(x,Q(Math.pow(4,p.n))),
  (p,x)=>V3_r04bio4(qd(x,Q(Math.pow(4,p.n))),[[qd(x,Q(4*p.n)),'the power is taken as times, 4 × '+p.n],[qd(x,Q(Math.pow(2,p.n))),'each place is taken as a yes-or-no'],[qd(x,Q(Math.pow(4,p.n-1))),'one letter of the site is left out of the count'],[x,'every place is taken to start a site']]));
/* ring-code: letters of a genome to the sites a groove molecule reads, 2ʲ strings each about once in 4ᵏ places */
T('4·bio4.groove','4·bio4','letters','sites','the ring-code technique',
  q=>{ if(q.v.q!==1) return null; const o=[]; [3,4,5,6].forEach(k=>[0,1,2].forEach(j=>{ const v=qd(qm(q.v,Q(Math.pow(2,j))),Q(Math.pow(4,k))); if(v.q===1&&v.p>=1&&v.p<=999) o.push([k,j]); })); const c=pk(o); return c?{k:c[0],j:c[1]}:null; },
  p=>'that is the length of a genome read by a groove molecule of '+p.k+' ring pairs, '+(p.j===0?'none of them P beside P, so it reads one string':p.j+' of them P beside P, so it reads 2 to the power '+p.j+' strings')+', and each string turns up about once in every 4 to the power '+p.k+' places: find about how many sites it reads',
  (p,x)=>qd(qm(x,Q(Math.pow(2,p.j))),Q(Math.pow(4,p.k))),
  (p,x)=>V3_r04bio4(qd(qm(x,Q(Math.pow(2,p.j))),Q(Math.pow(4,p.k))),[[qd(x,Q(Math.pow(4,p.k))),'the pairs that cannot tell A from T are taken to read one string'],[qd(x,Q(Math.pow(2,p.k))),'each ring pair is taken as a yes-or-no'],[qd(qm(x,Q(2*p.j)),Q(Math.pow(4,p.k))),'the strings are taken as 2 × '+p.j],[qd(qm(x,Q(Math.pow(2,p.j))),Q(4*p.k)),'the power is taken as times, 4 × '+p.k],[qm(x,Q(Math.pow(2,p.j))),'every place is taken to be read']]));
//@src
S('4·bio4.s_dna','4·bio4','letters','a stretch of DNA to search',()=>{ const n=pk([4096,8192,12288,16384,32768,49152]), w=pk(WHO); return {v:Q(n),story:w+' has a stretch of DNA to search for sites at '+AT()+': '+n.toLocaleString('en-US')+' letters.'}; });
