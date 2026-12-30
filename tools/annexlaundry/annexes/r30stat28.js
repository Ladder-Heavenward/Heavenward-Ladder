/* 30·stat28 How Much Surprise Is in a Source? (statistics, rung 30). Techniques: thin-set, spread-surprise, bowl-gap,
   sorting-distance, zip-distance. Numbers only from the page: A with chance ½, B and C with ¼ each, H = 1.5 bits a letter,
   about 2 to the nH typical runs (2 to the 150 for 100 letters); an even spread over width a has h = ln a, a bit is ln 2 nats;
   the bowl gap F(p) − F(q) − F′(q)(p − q), (p − q)² for F = x²; sortings of eight books, d = H(X | Y) + H(Y | X)
   = 2H(X, Y) − H(X) − H(Y); zip lengths 600, 640, 700, 620, 1180 and the share (C(xy) − min) ÷ max.
   Teaching cases: sources with H = 3/2, 7/4 and 2 bits a letter; sortings of 1, 3/2 or 2 bits each; zipped lengths of 300 to
   1200 bytes; widths that are powers of two, so the spread surprise in bits is whole.
   Station: thin-set (a run's length in characters to the power nH, in bits). Number links: spread-surprise (a width to bits),
   bowl-gap (a point to its squared-miss gap), sorting-distance (joint surprise to the distance), zip-distance (a joined zip
   length to the distance).
   All techniques linked; the information gap itself is left to the bowl-gap link's squared-miss case, since its logs are not exact. */
//@nl
const W_r30stat28=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r30stat28=n=>{ let k=0; while(n>1&&n%2===0){ n/=2; k++; } return n===1?k:null; };
/* spread-surprise: an even spread over width a has h = ln a nats, log₂ a bits */
nl('30·stat28.even',{cite:'the spread-surprise technique',mk:()=>({}),
  say:(p,x,nm)=>'an error is spread evenly over a width of '+nm+' millimetres, so its spread surprise is ln of the width in nats; a bit is ln 2 nats: give the spread surprise in bits',
  f:x=>{ const n=wh(x); const k=n&&n>=2&&n<=1024?L2_r30stat28(n):null; return k?Q(k):null; },
  w:x=>{ const n=wh(x), k=L2_r30stat28(n); return W_r30stat28(Q(k),[['the width is given, not its log',n],['the square of the width is used, as for the spread a² ÷ 12',2*k],['the width is halved, as if the log halved it',n/2],['one bit is added for the box the error falls in',k+1]]); },
  ln:(x,p,r)=>'ln '+qs(x)+' ÷ ln 2 = log₂ '+qs(x)+' = '+r});
/* bowl-gap: for the bowl F = x², F(p) − F(q) − 2q(p − q) = (p − q)² */
nl('30·stat28.bowl',{cite:'the bowl-gap technique',mk:()=>pick([{q:Q(1),t:'1'},{q:Q(2),t:'2'},{q:Q(1,2),t:'½'},{q:Q(3),t:'3'},{q:Q(1,4),t:'¼'}]),
  say:(p,x,nm)=>'take the bowl F(x) = x²; give the bowl gap from the point '+nm+' to the point '+p.t+', how far F at the first rises above the tangent line of F at '+p.t,
  f:(x,p)=>qpos(x)&&!qe(x,p.q)?qm(qsub(x,p.q),qsub(x,p.q)):null,
  w:(x,p)=>{ const d=qsub(x,p.q), r=qm(d,d); return W_r30stat28(r,[['the tangent’s slope term is left out',qsub(qm(x,x),qm(p.q,p.q))],['the gap is not squared',d],['the tangent is drawn at the first point, not the second',qsub(qm(Q(2),qm(x,d)),qm(d,d))],['the slope term is added, not taken away',qa(qsub(qm(x,x),qm(p.q,p.q)),qm(Q(2),qm(p.q,d)))]]); },
  ln:(x,p,r)=>qs(x)+'² − '+p.t+'² − 2 × '+p.t+' × ('+qs(x)+' − '+p.t+') = ('+qs(x)+' − '+p.t+')² = '+r});
/* sorting-distance: d = 2H(X, Y) − H(X) − H(Y) */
nl('30·stat28.sort',{cite:'the sorting-distance technique',mk:()=>pick([{a:Q(1),b:Q(1)},{a:Q(1),b:Q(3,2)},{a:Q(3,2),b:Q(3,2)},{a:Q(1),b:Q(2)},{a:Q(2),b:Q(2)}]),
  say:(p,x,nm)=>'two sortings of the same items leave a surprise of '+(qe(p.a,p.b)?qs(p.a)+' bit'+(qe(p.a,Q(1))?'':'s')+' each':qs(p.a)+' and '+qs(p.b)+' bits')+' about a randomly chosen item’s pile, and '+nm+' bits for the pair of piles together; give the sorting distance, H(X | Y) + H(Y | X), in bits',
  f:(x,p)=>{ if(!qpos(x)) return null; const big=qlt(p.a,p.b)?p.b:p.a; if(qlt(x,big)||qlt(qa(p.a,p.b),x)) return null; const d=qsub(qm(Q(2),x),qa(p.a,p.b)); return qpos(d)?d:null; },
  w:(x,p)=>{ const d=qsub(qm(Q(2),x),qa(p.a,p.b)); return W_r30stat28(d,[['only H(X | Y) is counted',qsub(x,p.b)],['the joint surprise is taken once, not twice',qsub(x,qa(p.a,p.b))],['the shared surprise is given instead',qsub(qa(p.a,p.b),x)],['the two sortings’ surprises are added on',qa(qm(Q(2),x),qa(p.a,p.b))]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' − '+qs(p.a)+' − '+qs(p.b)+' = '+r});
/* zip-distance: (C(xy) − min) ÷ max */
nl('30·stat28.zip',{cite:'the zip-distance technique',mk:()=>pick([{a:600,b:400},{a:600,b:500},{a:600,b:450},{a:600,b:300},{a:1200,b:800},{a:600,b:400}]),
  say:(p,x,nm)=>'a zip program shrinks one file to '+p.a.toLocaleString('en-US')+' bytes and another to '+p.b+', and the two joined end to end to '+nm+' bytes; give the zip distance, the joined length less the smaller over the larger',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.a&&n<=p.a+p.b+p.a/2?Q(n-p.b,p.a):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30stat28(Q(n-p.b,p.a),[['the larger is taken off and the smaller put below',Q(n-p.a,p.b)],['the smaller is put below',Q(n-p.b,p.b)],['the joined length is put over the larger without taking anything off',Q(n,p.a)],['the larger is taken off',Q(n-p.a,p.a)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.b+') ÷ '+p.a+' = '+r});
sd('30·stat28.counts','30·stat28','widths, points, surprises and zipped lengths',()=>pick([pick([2,4,8,16,32,64,128]),pick([Q(1,2),Q(3,2),Q(2),Q(5,2),Q(3),Q(4),Q(5)]),pick([Q(3,2),Q(2),Q(5,2),Q(7,4),Q(3)]),pick([700,750,800,900,1000,1100,1300,1500]),pick([650,700,800,900,1000,1300,1400])]));
//@st
const OK_r30stat28=v=>{ if(!v||!(v.p>0)||!nice(v)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30stat28=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r30stat28(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* thin-set: a run of n letters from a source of H bits a letter has about 2 to the nH typical runs: the power nH, in bits */
T('30·stat28.thin','30·stat28','characters','bits','the thin-set technique',
  q=>{ if(!(q.v.q===1&&q.v.p>=4&&q.v.p<=5000)) return null; const c=pk([[Q(3,2),'A with chance ½ and B and C with ¼ each',3],[Q(7,4),'A with chance ½, B with ¼, and C and D with ⅛ each',4],[Q(2),'A, B, C and D with chance ¼ each',4]].filter(([h])=>OK_r30stat28(qm(q.v,h)))); return c?{h:c[0],s:c[1],k:c[2]}:null; },
  p=>'that is the length of a run of letters stamped independently by a machine that gives '+p.s+', an average surprise of '+qs(p.h)+' bit'+(qe(p.h,Q(1))?'':'s')+' a letter; nearly all the chance sits on about 2 to the power (length × surprise) typical runs: find that power, in bits',
  (p,x)=>qm(x,p.h),
  (p,x)=>V_r30stat28(qm(x,p.h),[[x,'each letter is taken as one bit'],[qd(x,p.h),'the length is divided by the surprise'],[p.k===4?qm(x,Q(2)):null,'all runs are counted, as if every letter were equally likely'],[qm(x,Q(p.k)),'the number of letters the machine stamps is taken as the surprise of each']]));
//@src
S('30·stat28.s_run','30·stat28','characters','a run of stamped letters',()=>{ const n=pk([40,80,100,200,400,600]), w=pk(WHO); return {v:Q(n),story:w+' lets a letter-stamping machine run at '+AT()+': it stamps '+n+' letters.'}; });
