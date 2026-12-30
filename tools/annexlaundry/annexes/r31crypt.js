/* 31·crypt Can You Tell a Picture Is Hiding Something? (cryptography, rung 31). Techniques: evening, even-pairs, neighbour-balance,
   spread-mark, copy, mimic, wheat-and-chaff, gap.
   Numbers only from the page: hiding in a share q shrinks a value pair's gap by 1 − q (a gap of 20 read as 8 gives q = 0.6); a pair's
   χ² with expected half the total, (40 − 10)²/50 = 18; the picture's part of the score has width spread/√n, 50/√10⁶ = 0.05, and a cut
   halfway to strength 1 stands 10 widths clear; a dot less its neighbours' average, 99 − 101 = −2; a letter of code length L comes with
   chance 1/2ᴸ; two packets for every bit; gaps seen 48, 4, 48 against 25, 50, 25 give χ² = (n − 2m)²/n = 92²/100. Other counts,
   spreads and shares are made-up cases.
   No station: greys, dots and packets are counts, so number links only. No link: the neighbour-balance technique ends in an equation
   with a q² term, whose root the page does not work. */
//@nl
const W_r31crypt=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r31crypt=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* evening: last-bit hiding in a share q of the dots shrinks a value pair's gap by the factor 1 − q */
nl('31·crypt.gap',{cite:'the evening technique',mk:()=>({q:pick([Q(1,2),Q(1,4),Q(3,4),Q(1,5),Q(2,5),Q(3,5)])}),
  say:(p,x,nm)=>'in an untouched photo the two counts of a value pair differ by '+nm+'; give the gap after last-bit hiding in a share '+qs(p.q)+' of the dots',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=999?G_r31crypt(qm(x,qa(Q(1),qn(p.q)))):null; },
  w:(x,p)=>W_r31crypt(qm(x,qa(Q(1),qn(p.q))),[['the share used is taken as the factor',qm(x,p.q)],['the gap is taken to stay, since no grey moves more than 1',x],['the gap is taken to shrink by the share, not by the factor',qa(x,qn(p.q))]]),
  ln:(x,p,r)=>'(1 − '+qs(p.q)+') × '+qs(x)+' = '+r});
/* evening: a gap that should be g and reads x gives the share used, q = 1 − x/g */
nl('31·crypt.share',{cite:'the evening technique',mk:()=>({g:pick([10,12,20,24,30,40])}),
  say:(p,x,nm)=>'a value pair’s gap should be '+p.g+' in an untouched photo and reads '+nm+'; give the share of the dots carrying message bits',
  f:(x,p)=>x.p>0&&qlt(x,Q(p.g))?G_r31crypt(qa(Q(1),qn(qd(x,Q(p.g))))):null,
  w:(x,p)=>W_r31crypt(qa(Q(1),qn(qd(x,Q(p.g)))),[['the factor 1 − q is given, not the share',qd(x,Q(p.g))],['the gaps are taken one from the other',qa(Q(p.g),qn(x))],['the gap read is set against the gap lost',qd(x,qa(Q(p.g),qn(x)))]]),
  ln:(x,p,r)=>'1 − '+qs(x)+' ÷ '+p.g+' = '+r});
/* even-pairs: a value pair's χ² against an even split, (a − b)²/(a + b) */
nl('31·crypt.chi',{cite:'the even-pairs technique',mk:()=>({b:pick([2,4,5,6,8,10,12,15,20])}),
  say:(p,x,nm)=>'one grey of a value pair is counted '+nm+' times and the other '+p.b+' times; give the pair’s part of χ², each expected count half the pair’s total',
  f:(x,p)=>{ const a=wh(x); return a&&a>=1&&a!==p.b&&a<=200?G_r31crypt(Q((a-p.b)*(a-p.b),a+p.b)):null; },
  w:(x,p)=>{ const a=wh(x), d=(a-p.b)*(a-p.b); return W_r31crypt(Q(d,a+p.b),[['only one member’s miss is counted',Q(d,2*(a+p.b))],['the whole total is taken as each expected count',Q(a*a+p.b*p.b,a+p.b)],['the misses are over the total, not the half',Q(4*d,a+p.b)],['the gap is not squared',Q(Math.abs(a-p.b))]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.b+')² ÷ ('+qs(x)+' + '+p.b+') = '+r});
/* spread-mark: the picture's own part of the score has width spread/√n */
nl('31·crypt.width',{cite:'the spread-mark technique',mk:()=>pick([{n:'a hundred',r:10},{n:'ten thousand',r:100},{n:'four hundred',r:20},{n:'nine hundred',r:30}]),
  say:(p,x,nm)=>'a picture of '+p.n+' dots has greys of spread width '+nm+'; give the width of its own part of the spread-mark score, its product with the key pattern over the number of dots',
  f:(x,p)=>x.p>0&&x.p<=600?G_r31crypt(qd(x,Q(p.r))):null,
  w:(x,p)=>W_r31crypt(qd(x,Q(p.r)),[['the spread is divided by the dots, not their root',qd(x,Q(p.r*p.r))],['the spread is taken as the width',x],['the spread is multiplied by the root',qm(x,Q(p.r))],['the root is halved',qd(x,Q(p.r/2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ √('+(p.r*p.r)+') = '+r});
/* spread-mark: a cut halfway to the strength stands a/(2w) widths clear of each score */
nl('31·crypt.clear',{cite:'the spread-mark technique',mk:()=>({w:pick([Q(1,20),Q(1,10),Q(1,4),Q(1,2),Q(1,5)])}),
  say:(p,x,nm)=>'a marked picture scores about its strength '+nm+', an unmarked one about 0, and each score has width '+qs(p.w)+'; give how many widths a cut halfway stands from each',
  f:(x,p)=>x.p>0?G_r31crypt(qd(x,qm(Q(2),p.w))):null,
  w:(x,p)=>W_r31crypt(qd(x,qm(Q(2),p.w)),[['the whole strength is counted, not half',qd(x,p.w)],['the width is left out',qd(x,Q(2))],['the strength is multiplied by the width',qm(x,p.w)]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2 ÷ '+qs(p.w)+' = '+r});
/* copy: a dot less the average of its two neighbours estimates the mark there */
nl('31·crypt.copy',{cite:'the copy technique',mk:()=>pick([{a:2,b:4},{a:1,b:1},{a:3,b:5},{a:4,b:4},{a:1,b:3},{a:6,b:8}]),
  say:(p,x,nm)=>'a marked dot reads '+nm+' grey steps above black and its two neighbours '+p.a+' and '+p.b+'; give its estimate of the mark, the dot less its neighbours’ average',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(x,qn(Q(p.a+p.b,2))); return r.p>0?G_r31crypt(r):null; },
  w:(x,p)=>W_r31crypt(qa(x,qn(Q(p.a+p.b,2))),[['both neighbours are taken off in full',qa(x,Q(-p.a-p.b))],['the dot is smoothed with its neighbours and not taken off',qd(qa(x,Q(p.a+p.b)),Q(3))],['only one neighbour is taken off',qa(x,Q(-p.a))]]),
  ln:(x,p,r)=>qs(x)+' − ('+p.a+' + '+p.b+') ÷ 2 = '+r});
/* mimic: fair bits decoded by a prefix code give a letter of code length L with chance 1/2ᴸ */
nl('31·crypt.mimic',{cite:'the mimic technique',mk:()=>({}),
  say:(p,x,nm)=>'fair enciphered bits are decoded by a prefix code, and a letter has a code '+nm+' bits long; give the chance it comes out next',
  f:x=>{ const L=wh(x); return L&&L>=1&&L<=3?Q(1,Math.pow(2,L)):null; },
  w:x=>{ const L=wh(x); return W_r31crypt(Q(1,Math.pow(2,L)),[['one over the length is taken',Q(1,L)],['the length is doubled, not taken as a power',Q(1,2*L)],['one bit too many is counted',Q(1,Math.pow(2,L+1))],['the chance of one bit is given',Q(1,2)]]); },
  ln:(x,p,r)=>'1 ÷ 2^'+qs(x)+' = '+r});
/* wheat-and-chaff: every bit goes out as two packets */
nl('31·crypt.chaff',{cite:'the wheat-and-chaff technique',mk:()=>({}),
  say:(p,x,nm)=>'a message of '+nm+' bits is sent as wheat and chaff; give how many packets go out',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=400?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r31crypt(Q(2*n),[['only the wheat is counted',n],['one chaff packet is taken to cover the whole message',n+1],['each bit is taken to need a packet for each tag and each value',4*n]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' = '+r});
/* gap: n gaps split evenly short and long with m in the middle, against shares 1/4, 1/2, 1/4: χ² = (n − 2m)²/n */
nl('31·crypt.gaps',{cite:'the gap technique',mk:()=>({m:pick([0,1,2,3,4,5])}),
  say:(p,x,nm)=>'a timing signal leaves '+nm+' gaps between packets, '+(p.m===0?'none':p.m)+' of them middling and the rest split evenly between short and long; ordinary traffic falls short, middle and long in shares 1/4, 1/2 and 1/4: give χ²',
  f:(x,p)=>{ const n=wh(x); if(!n||n<=2*p.m||(n-p.m)%2||n>400) return null; return G_r31crypt(Q((n-2*p.m)*(n-2*p.m),n)); },
  w:(x,p)=>{ const n=wh(x), d=(n-2*p.m)*(n-2*p.m); return W_r31crypt(Q(d,n),[['the middle class is left out',Q(d,2*n)],['the misses are not squared',Q(n-2*p.m)],['the misses are over the seen counts, not the expected',null],['the misses are taken over the whole count once',Q(d,4*n)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 2 × '+p.m+')² ÷ '+qs(x)+' = '+r});
sd('31·crypt.counts','31·crypt','counts of greys, dots, bits and gaps',()=>pick([pick([1,2,3]),pick([4,6,8,10,12,16,20]),pick([20,24,40,50,60,100]),pick([5,10,25,50])]));
