/* 30·comp4 How Does a Picture Travel in Fewer Bits? (computing, rung 30). Techniques: sweep-rate, slant, two-grey, neighbour-guess,
   setting-count, layer, coarse-first, moved-block.
   Numbers only from the page: a wire passing tones up to 1,200 cycles a second carries 2,400 dots a second; 1,200 dots a ring, 1,000
   rings, 500 seconds; a drum slow by 1 part in 10,000 lags 0.12 dot a line, 120 dots after 1,000 lines; 8 bits a dot, blocks of 16
   dots with half marked, a = μ − σ, 32 bits against 128; the guess a + b − c and its edge rule (100, 40, 100 gives 40; 60, 70, 64
   gives 66); misses modulo 256 (−248 sent as 8); ten dots give 1,024 settings; seven passes over 64 dots, 1, 1, 2, 4, 8, 16, 32;
   squared misses over three dots (2, 2, 2 gives 12). Other wire limits, ring sizes and pictures are made-up cases.
   No link: the layer technique sorts a page into three pictures and has no amount to work. */
//@nl
const W_r30comp4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* slant: a drum slow by 1 part in N lags n/N of a dot each line, the same every line */
nl('30·comp4.slant',{cite:'the slant technique',mk:()=>{ const c=pick([[1200,10000],[1000,10000],[600,1000],[800,2000],[500,1000]]); return {n:c[0],N:c[1]}; },
  say:(p,x,nm)=>'a swept picture has '+p.n.toLocaleString('en-US')+' dots a ring, and the far drum turns slow by 1 part in '+p.N.toLocaleString('en-US')+'; give how many dots over an upright edge has moved after '+nm+' lines',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10?qm(x,Q(p.n,p.N)):null; },
  w:(x,p)=>W_r30comp4(qm(x,Q(p.n,p.N)),[['the lag of one line is given',Q(p.n,p.N)],['the lag is taken to grow as the square of the lines',qm(qm(x,x),Q(p.n,p.N))],['the ring is divided by the mismatch the wrong way',qm(x,Q(p.N,p.n))],['half the lines are counted, as if each lag were shared by two',qm(x,Q(p.n,2*p.N))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(Q(p.n,p.N))+' = '+r});
/* sweep-rate: a wire of f cycles a second carries 2f dots a second; rings a second for a ring of n dots */
nl('30·comp4.rings',{cite:'the sweep-rate technique',mk:()=>({n:pick([100,200,400,600,1200])}),
  say:(p,x,nm)=>'a wire passes tones up to '+nm+' cycles a second, and each ring of a swept picture holds '+p.n+' dots; give how many rings it sends a second',
  f:(x,p)=>{ const n=wh(x); return n&&n>=50?qm(x,Q(2,p.n)):null; },
  w:(x,p)=>W_r30comp4(qm(x,Q(2,p.n)),[['one dot is taken for each cycle',qm(x,Q(1,p.n))],['the dots a cycle are divided, not multiplied',qm(x,Q(1,2*p.n))],['the ring is multiplied by the tones and not divided',null],['four dots are taken for each cycle',qm(x,Q(4,p.n))]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' ÷ '+p.n+' = '+r});
/* two-grey: a block of m dots costs a map of m bits and two greys of 8 bits */
nl('30·comp4.block',{cite:'the two-grey technique',mk:()=>({}),
  say:(p,x,nm)=>'a block of '+nm+' grey dots is sent as a map of one bit a dot and two greys of 8 bits each; give the bits the block costs',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=900?Q(n+16):null; },
  w:x=>{ const n=wh(x); return W_r30comp4(Q(n+16),[['the block is sent dot by dot at 8 bits',8*n],['only one grey is counted',n+8],['the greys are left out',n],['each grey is counted at one bit',n+2]]); },
  ln:(x,p,r)=>qs(x)+' + 2 · 8 = '+r});
/* two-grey: with half the dots marked, the dark grey is the average less the spread width */
nl('30·comp4.dark',{cite:'the two-grey technique',mk:()=>({s:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a block of 16 dots has average grey '+nm+' and spread width '+p.s+', and 8 of its dots are at or above the average; give the grey sent for the dots below',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.s+1&&n<=255?Q(n-p.s):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp4(Q(n-p.s),[['the grey for the dots above is given',n+p.s],['the spread is used, not its width',n-p.s*p.s],['half the width is taken off',qa(x,Q(-p.s,2))],['the average itself is sent',n]]); },
  ln:(x,p,r)=>'a = μ − σ√(8/8) = '+qs(x)+' − '+p.s+' = '+r});
/* neighbour-guess: a miss below zero is sent modulo 256 */
nl('30·comp4.wrap',{cite:'the neighbour-guess technique',mk:()=>({}),
  say:(p,x,nm)=>'a dot’s miss comes out as minus '+nm+', and misses are kept to 8 bits by working modulo 256; give the number sent',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=254?Q(256-n):null; },
  w:x=>{ const n=wh(x); return W_r30comp4(Q(256-n),[['the sign is dropped',n],['255 is used for the wrap',255-n],['256 is added to the size, not the miss',256+n],['the wrap is taken as 128',n<128?128-n:null]]); },
  ln:(x,p,r)=>'−'+qs(x)+' + 256 = '+r});
/* neighbour-guess: the edge-watching guess from a (left), b (above), c (above left) */
nl('30·comp4.guess',{cite:'the neighbour-guess technique',mk:()=>({b:rint(20,120),c:rint(20,120)}),
  say:(p,x,nm)=>'a dot has a grey of '+nm+' on its left, '+p.b+' above it and '+p.c+' above and to the left; give the edge-watching guess for its grey',
  f:(x,p)=>{ const a=wh(x); if(!a||a>255) return null; const g=p.c>=Math.max(a,p.b)?Math.min(a,p.b):p.c<=Math.min(a,p.b)?Math.max(a,p.b):a+p.b-p.c; return g>0?Q(g):null; },
  w:(x,p)=>{ const a=wh(x), e=p.c>=Math.max(a,p.b)||p.c<=Math.min(a,p.b), g=p.c>=Math.max(a,p.b)?Math.min(a,p.b):p.c<=Math.min(a,p.b)?Math.max(a,p.b):a+p.b-p.c;
    return W_r30comp4(Q(g),[e?['the flat-slope guess a + b − c is used across an edge',a+p.b-p.c]:['the smaller of left and above is taken though no edge runs',Math.min(a,p.b)],['the corner dot is copied',p.c],['the left and above are averaged',Number.isInteger((a+p.b)/2)?(a+p.b)/2:Q(a+p.b,2)],['the dot on the left is copied',a]]); },
  ln:(x,p,r)=>{ const a=wh(x); return p.c>=Math.max(a,p.b)?'c is at or above both: the smaller, '+r:p.c<=Math.min(a,p.b)?'c is at or below both: the larger, '+r:'c lies between: '+qs(x)+' + '+p.b+' − '+p.c+' = '+r; }});
/* setting-count: k dots of two colours make 2ᵏ settings */
nl('30·comp4.settings',{cite:'the setting-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a dot’s setting is the pattern of '+nm+' nearby black-or-white dots already sent; give how many settings the counts must be kept for',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r30comp4(Q(Math.pow(2,n)),[['the colours are counted, two for each dot',2*n],['the dots are squared',n*n],['one dot too few is counted',Math.pow(2,n-1)],['the settings are taken as one more than the dots',n+1]]); },
  ln:(x,p,r)=>'2 to the '+qs(x)+' = '+r});
/* coarse-first: after pass k the receiver has 2ᵏ⁻¹ of every 64 dots */
nl('30·comp4.pass',{cite:'the coarse-first technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a picture of '+nm+' dots is sent in seven passes over a repeating 8 by 8 pattern; give how many of its dots have arrived after pass '+p.k,
  f:(x,p)=>{ const n=wh(x); return n&&n>=64&&n%(64/Math.pow(2,p.k-1))===0?qm(x,Q(Math.pow(2,p.k-1),64)):null; },
  w:(x,p)=>W_r30comp4(qm(x,Q(Math.pow(2,p.k-1),64)),[['the passes are counted from 0',qm(x,Q(Math.pow(2,p.k),64))],['each pass is taken to add one dot in 64',qm(x,Q(p.k,64))],['only that pass’s own dots are counted',qm(x,Q(p.k<=2?1:Math.pow(2,p.k-2),64))],['each pass is taken to bring one dot in 8',qm(x,Q(p.k,8))]]),
  ln:(x,p,r)=>qs(x)+' × '+Math.pow(2,p.k-1)+'/64 = '+r});
/* moved-block: the score of a move is the sum of squared misses over the block */
nl('30·comp4.score',{cite:'the moved-block technique',mk:()=>({}),
  say:(p,x,nm)=>'a candidate move leaves a miss of '+nm+' on each of the three dots of a block row; give the move’s score',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=18?Q(3*n*n):null; },
  w:x=>{ const n=wh(x); return W_r30comp4(Q(3*n*n),[['the misses are added, not squared',3*n],['one miss is squared, not three',n*n],['the sum is squared',9*n*n],['each miss is doubled, not squared',6*n]]); },
  ln:(x,p,r)=>'3 · '+qs(x)+'² = '+r});
sd('30·comp4.counts','30·comp4','counts of dots, lines and misses',()=>pick([pick([2,3,4,5,6,8,10]),pick([64,128,320,640,96,160]),pick([60,64,100,120,200,256]),pick([100,200,500,1000])]));
//@st
const ok_r30comp4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const W_r30comp4s=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r30comp4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* sweep-rate: the wire's top tone to the seconds a page takes, L n / 2f; the page's size is a dealt case */
T('30·comp4.sweep','30·comp4','hertz','seconds','the sweep-rate technique',
  (q,c)=>{ const m=pk([[1000,1200],[500,1200],[800,600],[1000,600],[600,800],[500,1000]].filter(([L,n])=>{ const t=qd(Q(L*n,2),q.v); return ok_r30comp4(t)&&nice(t)&&qf(t)>=1&&qf(t)<=999; })); return m?{L:m[0],n:m[1]}:null; },
  p=>'that is the highest tone a wire passes, and a swept picture of '+p.L.toLocaleString('en-US')+' rings of '+p.n.toLocaleString('en-US')+' dots goes down it, two dots to each cycle: find the seconds the page takes',
  (p,x)=>qd(Q(p.L*p.n,2),x),
  (p,x)=>W_r30comp4s(qd(Q(p.L*p.n,2),x),[[qd(Q(p.L*p.n),x),'one dot is taken for each cycle'],[qd(Q(p.L*p.n,4),x),'four dots are taken for each cycle'],[qd(Q(p.L,2),x),'the rings are counted as if each were one dot'],[qm(qd(Q(p.L*p.n),x),Q(2)),'the two dots a cycle multiply the time']]));
/* two-grey: a grey picture's bits to the bits after two-grey blocks, 32 for every 128 */
T('30·comp4.grey','30·comp4','bits','bits','the two-grey technique',
  q=>{ const r=qm(q.v,Q(1,4)); return ok_r30comp4(r)&&nice(r)?{}:null; },
  ()=>'those are the bits of a grey picture at 8 bits a dot, cut into blocks of 4 by 4 dots and each block sent as a map of 16 bits and two greys of 8 bits: find the bits it is sent in',
  (p,x)=>qm(x,Q(1,4)),
  (p,x)=>W_r30comp4s(qm(x,Q(1,4)),[[qm(x,Q(1,8)),'only the map is counted'],[qm(x,Q(3,8)),'each grey is counted at 16 bits'],[qm(x,Q(4)),'the ratio is turned upside down'],[qm(x,Q(1,16)),'one bit is counted for each block’s dots in a row']]));
//@src
S('30·comp4.s_wire','30·comp4','hertz','a picture wire',()=>{ const n=pk([600,800,1000,1200,1500,2000,2400]), w=pk(WHO); return {v:Q(n),story:w+' tests an old picture wire at '+AT()+': it passes tones up to '+n.toLocaleString('en-US')+' hertz.'}; });
S('30·comp4.s_pic','30·comp4','bits','a grey picture to send',()=>{ const n=pk([800,1600,2000,4000,8000,16000,32000,40000,80000]), w=pk(WHO); return {v:Q(n),story:w+' has a grey picture to send from '+AT()+': '+n.toLocaleString('en-US')+' bits.'}; });
