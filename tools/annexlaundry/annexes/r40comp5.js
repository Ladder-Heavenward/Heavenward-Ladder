/* 40·comp5 How Does a Machine Do Arithmetic It Was Not Built For? (algorithms, rung 40). Techniques: limb, Kronecker's, log-store,
   bits-as-log, chance-stream, flip.
   Numbers from the page: base 100 limbs of two decimal digits; n × m word products for n and m limbs; a product of numbers of n and m
   limbs fits in n + m limbs (7 006 652 from 34 12 and 78 56 by hand); x = 100 turns 1 + 2x + 3x² and 4 + 5x into 30 201 and 504,
   giving four coefficients from three and two terms; a coefficient of the product is at most min(n, m) · A · B; L₈ = 3, L₂ = 1, 8 × 2 by
   3 + 1 = 4, a root by halving; the power field holds e + 127; streams of value 0.5 and 0.75 through a both-gate give 0.375.
   Station: limb (bits of each of two numbers to bytes of their product, 64-bit limbs a case). Source: a huge number in bits.
   No link: the flip technique gives settings of inputs where an output can change, a yes-or-no table with nothing to carry along;
   the bits-as-log first guess and the stream's accuracy 1/√n are approximate, not exact. */
//@nl
const W_r40comp5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* limb: a number of d decimal digits in base 100 takes ⌈d/2⌉ limbs */
nl('40·comp5.limbs',{cite:'the limb technique',mk:()=>({}),
  say:(p,x,nm)=>'a whole number '+nm+' decimal digits long is held in base 100, one limb to each pair of digits counted from the lowest; give the limbs it takes',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(Math.ceil(n/2)):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp5(Q(Math.ceil(n/2)),[['one limb is taken for each digit',n],['the digits are doubled, not paired',2*n],[n%2?'the odd top digit is dropped':'one more limb is kept for a carry',n%2?(n-1)/2:n/2+1]]):[]; },
  ln:(x,p,r)=>'two digits a limb: '+qs(x)+' ÷ 2, rounded up, = '+r});
/* limb: schoolbook multiplying of n by m limbs takes n × m word products */
nl('40·comp5.products',{cite:'the limb technique',mk:()=>({m:pick([2,3,4,5,8,10])}),
  say:(p,x,nm)=>'a number of '+nm+' limbs is multiplied by one of '+p.m+' limbs the schoolbook way, every limb of one times every limb of the other; give the word products it takes',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.m<=999?Q(n*p.m):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r40comp5(Q(n*p.m),[['the limbs are added, as for adding',n+p.m],['both numbers are taken as long as the first',n*n],['the limbs of the product are counted, not the word products',n+p.m-1],['each limb is taken once against the other number',2*n]]):[]; },
  ln:(x,p,r)=>qs(x)+' × '+p.m+' = '+r});
/* Kronecker's: polynomials of n and m terms multiply to one of n + m − 1 terms, the blocks read off the product */
nl('40·comp5.terms',{cite:'Kronecker’s technique',mk:()=>({m:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a polynomial of '+nm+' terms, powers 0 upward, is multiplied by one of '+p.m+' terms by putting in x = 100 and making one big product; give how many blocks of digits, one coefficient each, are read off',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=200?Q(n+p.m-1):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r40comp5(Q(n+p.m-1),[['every pair of terms is taken to give its own block',n*p.m],['the terms are added and the shared power 0 counted twice',n+p.m],['the top power is taken as the count of blocks',n+p.m-2]]):[]; },
  ln:(x,p,r)=>'powers 0 to ('+qs(x)+' − 1) + ('+p.m+' − 1): '+qs(x)+' + '+p.m+' − 1 = '+r});
/* Kronecker's: a coefficient of the product is at most min(n, m) · A · B, and the base must be larger */
nl('40·comp5.base',{cite:'Kronecker’s technique',mk:()=>pick([{n:2,m:3,B:5},{n:3,m:2,B:4},{n:3,m:3,B:2},{n:2,m:4,B:9},{n:4,m:3,B:3}]),
  say:(p,x,nm)=>'one polynomial has '+p.n+' terms with largest coefficient '+nm+', the other '+p.m+' terms with largest coefficient '+p.B+', all coefficients whole and not negative; give the largest a coefficient of their product can be, which the base must pass',
  f:(x,p)=>{ const a=wh(x); return a&&a>=2&&Math.min(p.n,p.m)*a*p.B<=999?Q(Math.min(p.n,p.m)*a*p.B):null; },
  w:(x,p)=>{ const a=wh(x); return a?W_r40comp5(Q(Math.min(p.n,p.m)*a*p.B),[['one product of two coefficients is taken as the most',a*p.B],['every pair of terms is taken to land in one coefficient',p.n*p.m*a*p.B],['the largest coefficients are added',a+p.B],['the larger count of terms is used',Math.max(p.n,p.m)*a*p.B]]):[]; },
  ln:(x,p,r)=>'min('+p.n+', '+p.m+') · '+qs(x)+' · '+p.B+' = '+r});
/* log-store: a product's kept log is the sum of the kept logs */
nl('40·comp5.logmul',{cite:'the log-store technique',mk:()=>({b:pick([1,2,3,4])}),
  say:(p,x,nm)=>'two positive numbers are kept as their base-two logs, '+nm+' and '+p.b+'; give the kept log of their product',
  f:(x,p)=>x&&x.p>0?qa(x,Q(p.b)):null,
  w:(x,p)=>x&&x.p>0?W_r40comp5(qa(x,Q(p.b)),[['the logs are multiplied, as the numbers would be',qm(x,Q(p.b))],['the product itself is given, not its log',x.q===1&&x.p+p.b<=9?Math.pow(2,x.p+p.b):null],['the logs are taken away, as for a quotient',qa(x,Q(-p.b))],['one log is doubled, as if the two numbers were the same',qm(x,Q(2))]]):[],
  ln:(x,p,r)=>'L of the product = '+qs(x)+' + '+p.b+' = '+r});
/* log-store: a square root's kept log is half the kept log */
nl('40·comp5.logroot',{cite:'the log-store technique',mk:()=>({}),
  say:(p,x,nm)=>'a positive number is kept as its base-two log, '+nm+'; give the kept log of its square root',
  f:x=>x&&x.p>0?qd(x,Q(2)):null,
  w:x=>x&&x.p>0?W_r40comp5(qd(x,Q(2)),[['the log is doubled, as for a square',qm(x,Q(2))],['the log is halved twice, as for a fourth root',qd(x,Q(4))],['one is taken off the log, as if a shift took away',qa(x,Q(-1))]]):[],
  ln:(x,p,r)=>'a root halves the log: '+qs(x)+' ÷ 2 = '+r});
/* bits-as-log: the eight-bit power field holds e + 127 */
nl('40·comp5.power',{cite:'the bits-as-log technique',mk:()=>({}),
  say:(p,x,nm)=>'a kept number in 32 bits has '+nm+' in its eight bits for the power of two, which hold the power plus 127; give the power, a number above 0 here',
  f:x=>{ const n=wh(x); return n&&n>=129&&n<=254?Q(n-127):null; },
  w:x=>{ const n=wh(x); return n?W_r40comp5(Q(n-127),[['128 is taken off, as for a top bit',n-128],['127 is added, not taken off',n+127],['126 is taken off',n-126]]):[]; },
  ln:(x,p,r)=>qs(x)+' − 127 = '+r});
/* chance-stream: a both-gate on two independent streams multiplies their values */
nl('40·comp5.both',{cite:'the chance-stream technique',mk:()=>({b:pick([Q(1,2),Q(3,4),Q(1,3),Q(2,3),Q(1,4)])}),
  say:(p,x,nm)=>'a chance stream of value '+nm+' and a fresh, independent stream of value '+qs(p.b)+' go into a both-gate; give the value of the stream that comes out',
  f:(x,p)=>x&&x.p>0&&x.p<=x.q?qm(x,p.b):null,
  w:(x,p)=>x&&x.p>0&&x.p<=x.q?W_r40comp5(qm(x,p.b),[['the gate is taken as a chooser, giving the average',qd(qa(x,p.b),Q(2))],['the stream is taken to meet itself, so its value comes out',x],['the values are added',qa(x,p.b)],['the smaller value is taken',qe(x,p.b)?null:(x.p*p.b.q<p.b.p*x.q?x:p.b)]]):[],
  ln:(x,p,r)=>'chance of both = '+qs(x)+' × '+qs(p.b)+' = '+r});
sd('40·comp5.counts','40·comp5','digits, limbs, logs and stream values',()=>pick([pick([5,7,9,12,20,30,100]),pick([2,3,4,6]),pick([130,131,135,140,150]),pick([Q(1,2),Q(3,4),Q(2,3),Q(1,3),Q(3,2),Q(5,2)])]));
//@st
const D_r40comp5=v=>{ let f=v.p/v.q; if(!isFinite(f)||f<1) return false; while(f>=1000) f/=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
/* limb: bits of each of two numbers held in 64-bit limbs to bytes of their product, which fits in n + m limbs */
T('40·comp5.product','40·comp5','bits','bytes','the limb technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p%64!==0||q.v.p<128||q.v.p>3200) return null; const r=Q(q.v.p,4); return D_r40comp5(r)?{n:q.v.p/64}:null; },
  p=>'that is the size of each of two whole numbers held in limbs of 64 bits, '+p.n+' limbs each; their schoolbook product fits in as many limbs as the two have together, and a limb is 8 bytes: find the most bytes the product takes',
  (p,x)=>qd(x,Q(4)),
  (p,x)=>[[qd(x,Q(8)),'the product is taken to be as long as one of the numbers'],[qm(x,Q(2)),'the bits of the product are given, not its bytes'],[Q(p.n*p.n*8),'one limb is kept for every word product'],[qa(qd(x,Q(4)),Q(8)),'one more limb is added for a carry']].filter(([v])=>D_r40comp5(v)&&!qe(v,qd(x,Q(4)))).filter((a,i,A)=>A.findIndex(b=>qe(b[0],a[0]))===i).slice(0,3));
//@src
S('40·comp5.s_big','40·comp5','bits','a huge number in a program',()=>{ const n=pk([128,192,256,320,384,512,640,768]), w=pk(WHO); return {v:Q(n),story:w+' keeps a whole number far too big for one machine word in a program at '+AT()+': it is '+n+' bits long.'}; });
