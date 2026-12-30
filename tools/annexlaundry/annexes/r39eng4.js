/* 39·eng4 Why Chop Data Into Pieces? (design methods). Techniques: piece-size, paging, reassembly, quota-and-squeeze.
   Numbers only from the page: 2500 bytes in pieces of 512 make 5, 60 bytes lost; pages of 1,024 cells, 5000 = 4 · 1024 + 904;
   8 places, 5 waiting, grant 3; 16 bits as three runs; n items of 2ᵇ patterns take nb bits. Bytes are a live unit, so the piece-size
   technique gets stations (bytes to blocks, a block being one fixed-size piece; bytes to the bytes lost) and a source;
   the rest are number links. All techniques linked. */
//@nl
const W_r39eng4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* paging: the page number is the quotient of the address by the page size */
nl('39·eng4.page',{cite:'the paging technique',mk:()=>({s:pick([256,512,1024])}),
  say:(p,x,nm)=>'a program’s space is cut into pages of '+p.s.toLocaleString('en-US')+' cells, numbered from 0, and every address splits into a page number and a place in the page; give the page number of address '+nm,
  f:(x,p)=>{ const a=wh(x); return a&&a>=p.s&&a%p.s&&a<=99999?Q(Math.floor(a/p.s)):null; },
  w:(x,p)=>{ const a=wh(x), g=Math.floor(a/p.s); return W_r39eng4(Q(g),[['the place in the page is given, not the page',a%p.s],['the pages are counted from 1',g+1],['the address is divided and the part page is rounded up',Math.ceil(a/p.s)+1]]); },
  ln:(x,p,r)=>qs(x)+' = '+p.s+' · '+r+' + '+(wh(x)%p.s)+', so page '+r});
/* paging: the place in the page is the remainder */
nl('39·eng4.place',{cite:'the paging technique',mk:()=>({s:pick([64,128,256,512,1024])}),
  say:(p,x,nm)=>'a program’s space is cut into pages of '+p.s.toLocaleString('en-US')+' cells, and every address splits into a page number and a place in the page, counted from 0; give the place of address '+nm+' in its page',
  f:(x,p)=>{ const a=wh(x); return a&&a>p.s&&a%p.s&&a%p.s<=999&&a<=99999?Q(a%p.s):null; },
  w:(x,p)=>{ const a=wh(x), r=a%p.s; return W_r39eng4(Q(r),[['the page number is given, not the place',Math.floor(a/p.s)],['the place is counted back from the page’s end',p.s-r],['the places are counted from 1',r+1]]); },
  ln:(x,p,r)=>qs(x)+' = '+p.s+' · '+Math.floor(wh(x)/p.s)+' + '+r+', so place '+r});
/* reassembly: grant no more pieces than the receiver has free places */
nl('39·eng4.grant',{cite:'the reassembly technique',mk:()=>({B:pick([8,10,12,16,20,32])}),
  say:(p,x,nm)=>'a receiver has '+p.B+' places for pieces, and '+nm+' pieces are waiting in them; give the most pieces the sender may be granted',
  f:(x,p)=>{ const n=wh(x); return n&&n<p.B?Q(p.B-n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39eng4(Q(p.B-n),[['the waiting pieces are granted',n],['every place is granted, the waiting ones forgotten',p.B],['the waiting pieces are added to the places',p.B+n]]); },
  ln:(x,p,r)=>p.B+' − '+qs(x)+' = '+r+' free'});
/* quota-and-squeeze: runs written as a length and a value bit */
nl('39·eng4.runs',{cite:'the quota-and-squeeze technique',mk:()=>({b:pick([3,4,5,7])}),
  say:(p,x,nm)=>'a row of a picture is squeezed into '+nm+' runs, each written as its length in '+p.b+' bits and its value in 1 bit; give the bits sent',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*(p.b+1)<=999?Q(n*(p.b+1)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r39eng4(Q(n*(p.b+1)),[['the value bit is forgotten',n*p.b],['the bits of one run are added to the runs, not multiplied',n+p.b+1],['each run is taken as two bits',2*n]]); },
  ln:(x,p,r)=>qs(x)+' · ('+p.b+' + 1) = '+r});
sd('39·eng4.counts','39·eng4','counts of addresses, pieces and runs',()=>pick([pick([2,3,4,5,6,7]),pick([700,1300,2952,5000,3100,9000]),pick([9,12,15,20])]));
//@st
const OK_r39eng4=v=>{ if(!v||!(v.p>0)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)/10-f)<1e-7; };
const EQ_r39eng4=(a,b)=>a.p*b.q===b.p*a.q;
const V_r39eng4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||v.q!==1||!OK_r39eng4(v)||v.p>99999||EQ_r39eng4(v,r)||o.some(z=>EQ_r39eng4(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* piece-size: bytes to the pieces they need, rounded up; a block is one fixed-size piece */
T('39·eng4.pieces','39·eng4','bytes','blocks','the piece-size technique',
  (q,c)=>{ if(q.v.q!==1) return null; const n=q.v.p; const s=pk([256,512,1024].filter(s=>n>s&&n%s!==0&&n/s<=500)); return s?{s}:null; },
  p=>'those bytes are cut into numbered pieces of one fixed size, '+p.s.toLocaleString('en-US')+' bytes, each piece stored as one block; the pieces needed are the size over the piece size, rounded up: find the blocks',
  (p,x)=>Q(Math.ceil(x.p/p.s)),
  (p,x)=>V_r39eng4(Q(Math.ceil(x.p/p.s)),[[Q(Math.floor(x.p/p.s)),'the division is rounded down, dropping the part-full last piece'],[Q(x.p%p.s),'the remainder is given, not the count of pieces'],[Q(Math.ceil(x.p/p.s)+1),'a piece is added for the remainder on top of the rounding up'],[Q(Math.ceil(x.p*8/p.s)),'the bits are counted, not the bytes']]));
/* piece-size: bytes to the space lost in the last piece */
T('39·eng4.lost','39·eng4','bytes','bytes','the piece-size technique',
  (q,c)=>{ if(q.v.q!==1) return null; const n=q.v.p; const s=pk([256,512,1024].filter(s=>n>s&&n%s!==0&&n<=99999&&OK_r39eng4(Q(s-n%s)))); return s?{s}:null; },
  p=>'those bytes are cut into numbered pieces of '+p.s.toLocaleString('en-US')+' bytes each, the last piece only partly full; the space paid for and not used is in the last piece only: find the bytes lost',
  (p,x)=>Q(p.s-x.p%p.s),
  (p,x)=>V_r39eng4(Q(p.s-x.p%p.s),[[Q(x.p%p.s),'the bytes in the last piece are given, not the room left in it'],[Q(p.s),'a whole piece is taken as lost'],[Q(Math.ceil(x.p/p.s)*p.s),'the space of all the pieces is given']]));
//@src
S('39·eng4.s_report','39·eng4','bytes','a long report to send',()=>{ const n=pk([1500,2500,3000,5000,7000,10000,1300]), w=pk(WHO); return {v:Q(n),story:w+' has a long report to send down a line at '+AT()+': '+n.toLocaleString('en-US')+' bytes.'}; });
