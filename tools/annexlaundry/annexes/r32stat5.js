/* 32·stat5 How Close Is the Bell Approximation? (statistics, rung 32). Techniques: half-step, tangent-bell, log-piece, skew-term,
   third-moment-cap, skew-percentile, slope-across, pairing, rare-count-bill, bunch. Numbers only from the page: read P(S ≤ k) at
   k + ½ and P(S ≥ k) at k − ½; a fair coin's count has average n/2 and width √n/2 (100 tosses, 50 and 5); g(x) = x², slope 2μ, width
   2μσ/√n (40 × 0.2/5 = 1.6 m²); κ_r of an exponential gap (r − 1)!, adding over parts; γ/√n, excess κ₄/(nσ⁴); the cap Cρ/(σ³√n) with
   C below one half, ρ = σ³ for a coin; E X⁴ = 3σ⁴, E X⁶ = 15σ⁶, gain 1 + 3aσ²; 1 · 3 · 5 ⋯ (2k − 1) pairings, Var(XY) = σ⁴ + c²;
   23 people, 253 pairs, 43 pairs sharing a person with a pair, itself counted; windows of 10 in 1000 tosses, 991; a bunch starts with
   chance ½ · (½)¹⁰; bunch average = hit average over the bunch size, 2.
   No link: the skew-term and skew-percentile techniques need the bell's Φ and φ and its percentiles, never exact. */
//@nl
const W_r32stat5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r32stat5=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const RT_r32stat5=n=>{ if(!(n>0)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* half-step: where to read the bell for a count of whole numbers */
const HS_r32stat5=[['at most',1,'at most k is read at k + ½'],['fewer than',-1,'fewer than k is at most k − 1, read at k − ½'],['at least',-1,'at least k is read at k − ½'],['more than',1,'more than k is at least k + 1, read at k + ½']];
nl('32·stat5.half',{cite:'the half-step technique',mk:()=>{ const c=pick(HS_r32stat5); return {w:c[0],s:c[1],l:c[2]}; },
  say:(p,x,nm)=>'a count of heads is read from the bell with the half step; give the point at which to read the bell for the chance of '+p.w+' '+nm+' heads',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?qa(x,Q(p.s,2)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r32stat5(qa(x,Q(p.s,2)),[['the bell is read at the count itself, losing half a bar',x],['the half step is taken the wrong way',qa(x,Q(-p.s,2))],['a whole step is taken',qa(x,Q(p.s))]]):[]; },
  ln:(x,p,r)=>p.l.replace(/k/g,qs(x))+' = '+r});
/* half-step: the rescaled point for at least k heads in n tosses of a fair coin, (k − ½ − n/2) ÷ (√n/2) */
nl('32·stat5.z',{cite:'the half-step technique',mk:()=>({n:pick([16,36,64,100,144])}),
  say:(p,x,nm)=>'a fair coin is tossed '+p.n+' times, so its count of heads has average '+(p.n/2)+' and spread width '+(RT_r32stat5(p.n)/2)+'; give the rescaled point at which the bell is read, with the half step, for the chance of at least '+nm+' heads more than the average',
  f:(x,p)=>{ const d=wh(x); if(!d||d<1||d>p.n/2) return null; const r=Q(2*d-1,RT_r32stat5(p.n)); return OK_r32stat5(r)?r:null; },
  w:(x,p)=>{ const d=wh(x), s=RT_r32stat5(p.n); return d?W_r32stat5(Q(2*d-1,s),[['no half step is taken',Q(2*d,s)],['the half step is taken the wrong way',Q(2*d+1,s)],['the spread squared is used in place of the width',Q(2*(2*d-1),p.n)],['the width is not halved',Q(2*d-1,2*s)]]):[]; },
  ln:(x,p,r)=>'('+qs(x)+' − ½) ÷ '+(RT_r32stat5(p.n)/2)+' = '+r});
/* tangent-bell: the spread of the square of an average, (2μ)² σ²/n */
nl('32·stat5.tvar',{cite:'the tangent-bell technique',mk:()=>({s:pick([Q(1,4),Q(1,2),Q(1),Q(4)]),n:pick([4,9,16,25,36])}),
  say:(p,x,nm)=>'readings with average '+nm+' and spread '+qs(p.s)+' are averaged '+p.n+' at a time, and the average is squared; give the spread of the square by its tangent, (2μ)² × spread ÷ n',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qm(qm(Q(4),qm(x,x)),p.s),Q(p.n)); return OK_r32stat5(r)?r:null; },
  w:(x,p)=>W_r32stat5(qd(qm(qm(Q(4),qm(x,x)),p.s),Q(p.n)),[['the slope is not squared',qd(qm(qm(Q(2),x),p.s),Q(p.n))],['the slope is taken as μ, not 2μ',qd(qm(qm(x,x),p.s),Q(p.n))],['the spread is not divided by n',qm(qm(Q(4),qm(x,x)),p.s)],['the spread is divided by √n',qd(qm(qm(Q(4),qm(x,x)),p.s),Q(RT_r32stat5(p.n)))]]),
  ln:(x,p,r)=>'(2 × '+qs(x)+')² × '+qs(p.s)+' ÷ '+p.n+' = '+r});
/* log-piece: n exponential gaps of average 1, the r-th piece n(r − 1)! */
nl('32·stat5.kappa',{cite:'the log-piece technique',mk:()=>({r:pick([2,3,4])}),
  say:(p,x,nm)=>'a wait is the total of '+nm+' independent gaps, each exponential with average 1 minute, whose log pieces are κ_r = (r − 1)!; give the total’s κ'+['','','₂','₃','₄'][p.r],
  f:(x,p)=>{ const n=wh(x), f=[1,1,1,2,6][p.r]; return n&&n*f<=999?Q(n*f):null; },
  w:(x,p)=>{ const n=wh(x), f=[1,1,1,2,6][p.r]; return n?W_r32stat5(Q(n*f),[['one gap’s piece is given',Q(f)],['the pieces are taken to multiply, not add',n<=6?Q(Math.pow(f,n)):null],['r! is used, not (r − 1)!',Q(n*f*p.r)],['the number of gaps is given',Q(n)]]):[]; },
  ln:(x,p,r)=>qs(x)+' × ('+p.r+' − 1)! = '+r});
/* log-piece: the lopsidedness of a rescaled sum of n alike parts, γ/√n */
nl('32·stat5.skew',{cite:'the log-piece technique',mk:()=>({g:pick([2,4,6])}),
  say:(p,x,nm)=>'one part has lopsidedness '+p.g+', and '+nm+' independent alike parts are added; give the lopsidedness of the total',
  f:(x,p)=>{ const n=wh(x), s=RT_r32stat5(n); if(!n||!s||n<4) return null; const r=Q(p.g,s); return OK_r32stat5(r)?r:null; },
  w:(x,p)=>{ const n=wh(x), s=RT_r32stat5(n); return s?W_r32stat5(Q(p.g,s),[['the lopsidedness is divided by n, as the excess is',Q(p.g,n)],['the lopsidedness is taken to add over the parts',Q(p.g*n)],['the lopsidedness is taken to stay',Q(p.g)]]):[]; },
  ln:(x,p,r)=>p.g+' ÷ √'+qs(x)+' = '+r});
nl('32·stat5.excess',{cite:'the log-piece technique',mk:()=>({e:pick([6,3,2,12])}),
  say:(p,x,nm)=>'one part has excess '+p.e+', and '+nm+' independent alike parts are added; give the excess of the total',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2) return null; const r=Q(p.e,n); return OK_r32stat5(r)?r:null; },
  w:(x,p)=>{ const n=wh(x), s=RT_r32stat5(n); return n?W_r32stat5(Q(p.e,n),[['the excess is divided by √n, as the lopsidedness is',s?Q(p.e,s):null],['the excess is taken to stay',Q(p.e)],['the excess is divided by n²',Q(p.e,n*n)],['the excess is taken to add over the parts',Q(p.e*n)]]):[]; },
  ln:(x,p,r)=>p.e+' ÷ '+qs(x)+' = '+r});
/* third-moment-cap: with C taken as one half, the cap is ρ/(2σ³√n), here in percent */
nl('32·stat5.cap',{cite:'the third-moment-cap technique',mk:()=>({n:pick([4,16,25,100,400,2500])}),
  say:(p,x,nm)=>'a sum of '+p.n.toLocaleString('en-US')+' independent alike parts, each with third absolute moment over spread width cubed, ρ ÷ σ³, of '+nm+' (1 for a fair coin), is read from the bell; taking C as one half, give the cap on the error at every point, in percent',
  f:(x,p)=>{ if(!(x.p>0)||qlt(x,Q(1))) return null; const r=qd(qm(x,Q(50)),Q(RT_r32stat5(p.n))); return OK_r32stat5(r)&&!qlt(Q(100),r)?r:null; },
  w:(x,p)=>{ const s=RT_r32stat5(p.n); return W_r32stat5(qd(qm(x,Q(50)),Q(s)),[['the cap is divided by n, not √n',qd(qm(x,Q(50)),Q(p.n))],['the one half is left out',qd(qm(x,Q(100)),Q(s))],['the cap is left as a share, not a percent',qd(x,Q(2*s))],['ρ ÷ σ³ is left out',Q(50,s)]]); },
  ln:(x,p,r)=>'½ × '+qs(x)+' ÷ √'+p.n+' = '+r+' percent'});
/* slope-across: E X⁴ = 3σ⁴, E X⁶ = 15σ⁶ for a bell of average 0 */
nl('32·stat5.moment',{cite:'the slope-across technique',mk:()=>({r:pick([4,6])}),
  say:(p,x,nm)=>'a bell-shaped reading has average 0 and spread σ² = '+nm+'; moving the slope across, give the average of its '+(p.r===4?'fourth':'sixth')+' power',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=p.r===4?qm(Q(3),qm(x,x)):qm(Q(15),qm(x,qm(x,x))); return OK_r32stat5(r)?r:null; },
  w:(x,p)=>{ const r4=qm(x,x), r6=qm(x,r4); return W_r32stat5(p.r===4?qm(Q(3),r4):qm(Q(15),r6),p.r===4?[['the 3 from moving the slope is left out',r4],['the spread is not squared',qm(Q(3),x)],['the factor is taken as 4, the power',qm(Q(4),r4)]]:[['only the last step’s 5 is kept',qm(Q(5),r6)],['the factor 3 for the fourth power is used',qm(Q(3),r6)],['the spread is squared, not cubed',qm(Q(15),r4)]]); },
  ln:(x,p,r)=>p.r===4?'E X⁴ = 3σ⁴ = 3 × ('+qs(x)+')² = '+r:'E X⁶ = 15σ⁶ = 15 × ('+qs(x)+')³ = '+r});
nl('32·stat5.gain',{cite:'the slope-across technique',mk:()=>({a:pick([Q(1,3),Q(1,6),Q(1,9),Q(1,12),Q(1,4)])}),
  say:(p,x,nm)=>'bell-shaped noise of average 0 and spread '+nm+' passes an amplifier with a slight bend, g(x) = x + ('+qs(p.a)+')x³; give the plain gain with which the output follows the input, the slope averaged over the noise',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(Q(1),qm(qm(Q(3),p.a),x)); return OK_r32stat5(r)?r:null; },
  w:(x,p)=>W_r32stat5(qa(Q(1),qm(qm(Q(3),p.a),x)),[['the 3 of the cube’s slope is left out',qa(Q(1),qm(p.a,x))],['the bend is taken to leave the gain at 1',Q(1)],['the 1 is left out',qm(qm(Q(3),p.a),x)]]),
  ln:(x,p,r)=>'1 + 3 × '+qs(p.a)+' × '+qs(x)+' = '+r});
/* pairing: 1 · 3 · 5 ⋯ (2k − 1) ways to pair 2k readings */
nl('32·stat5.pairs',{cite:'the pairing technique',mk:()=>({}),
  say:(p,x,nm)=>'the average of a product of '+nm+' jointly bell-shaped readings is a sum over every way to split them into pairs; give how many pairings the sum has',
  f:x=>{ const n=wh(x); if(!n||n<4||n%2||n>10) return null; let r=1; for(let i=n-1;i>1;i-=2) r*=i; return Q(r); },
  w:x=>{ const n=wh(x); if(!n) return []; let r=1; for(let i=n-1;i>1;i-=2) r*=i; return W_r32stat5(Q(r),[['the readings are halved',Q(n/2)],['each pair is counted both ways',Q(r*Math.pow(2,n/2))],['every pair of readings is counted once',Q(n*(n-1)/2)],['the first reading is paired with each other one and the rest left',Q(n-1)]]); },
  ln:(x,p,r)=>{ const n=wh(x), a=[]; for(let i=1;i<n;i+=2) a.push(i); return a.join(' · ')+' = '+r; }});
nl('32·stat5.pvar',{cite:'the pairing technique',mk:()=>({s:pick([1,2,3,4])}),
  say:(p,x,nm)=>'two bell readings of average 0 each have spread '+p.s+' and lean together with co-spread '+nm+'; give the spread of their product, σ⁴ + c²',
  f:(x,p)=>{ if(!(x.p>0)||qlt(Q(p.s),x)) return null; const r=qa(Q(p.s*p.s),qm(x,x)); return OK_r32stat5(r)?r:null; },
  w:(x,p)=>W_r32stat5(qa(Q(p.s*p.s),qm(x,x)),[['the average of X²Y² is given, the square of the average not taken off',qa(Q(p.s*p.s),qm(Q(2),qm(x,x)))],['the lean is left out',Q(p.s*p.s)],['the spread is not squared',qa(Q(p.s),qm(x,x))]]),
  ln:(x,p,r)=>p.s+'² + ('+qs(x)+')² = '+r});
/* rare-count-bill: pairs of people, and pairs sharing a person with a given pair */
nl('32·stat5.people',{cite:'the rare-count-bill technique',mk:()=>({}),
  say:(p,x,nm)=>nm+' people meet and each pair of them may share a birthday; give how many pairs the count of matches runs over',
  f:x=>{ const n=wh(x); return n&&n>=3&&n*(n-1)/2<=999?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return n?W_r32stat5(Q(n*(n-1)/2),[['each pair is counted both ways',Q(n*(n-1))],['each person is paired with themselves too',Q(n*(n+1)/2)],['the people are halved',n%2?null:Q(n/2)]]):[]; },
  ln:(x,p,r)=>qs(x)+' × ('+qs(x)+' − 1) ÷ 2 = '+r});
nl('32·stat5.nbr',{cite:'the rare-count-bill technique',mk:()=>({}),
  say:(p,x,nm)=>'among '+nm+' people, a pair’s neighbourhood is every pair sharing a person with it, the pair itself counted; give how many pairs it holds',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=400?Q(2*n-3):null; },
  w:x=>{ const n=wh(x); return n?W_r32stat5(Q(2*n-3),[['the pair itself is left out',Q(2*n-4)],['only one of its two people is counted',Q(n-1)],['the two people are each counted with everyone, themselves too',Q(2*n)]]):[]; },
  ln:(x,p,r)=>'2 × ('+qs(x)+' − 2) + 1 = '+r});
/* bunch: windows, bunch starts and the bunch average */
nl('32·stat5.windows',{cite:'the bunch technique',mk:()=>({r:pick([5,8,10,12])}),
  say:(p,x,nm)=>'a coin is tossed '+nm+' times and every window of '+p.r+' tosses in a row is checked for all heads; give how many windows there are',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2*p.r&&n<=999?Q(n-p.r+1):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r32stat5(Q(n-p.r+1),[['the 1 is left off',Q(n-p.r)],['the tosses are cut into separate windows',n%p.r===0?Q(n/p.r):null],['every toss is taken to start a window',Q(n)]]):[]; },
  ln:(x,p,r)=>qs(x)+' − '+p.r+' + 1 = '+r});
nl('32·stat5.start',{cite:'the bunch technique',mk:()=>({}),
  say:(p,x,nm)=>'a bunch of all-heads windows of '+nm+' tosses starts at a window that is all heads and follows a tail, with chance ½ × (½) to the power '+nm+'; give the one in how many tosses’ places a bunch starts, on average',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=8?Q(Math.pow(2,n+1)):null; },
  w:x=>{ const n=wh(x); return n?W_r32stat5(Q(Math.pow(2,n+1)),[['the tail before is left out',Q(Math.pow(2,n))],['the window is doubled, not two raised to it',Q(2*n)],['the tail is counted twice',Q(Math.pow(2,n+2))]]):[]; },
  ln:(x,p,r)=>'2^('+qs(x)+' + 1) = '+r});
nl('32·stat5.bunch',{cite:'the bunch technique',mk:()=>({b:pick([2,3,4])}),
  say:(p,x,nm)=>'rare hits are expected '+nm+' times on average, and they come in bunches of '+p.b+' hits on average; give the expected number of bunches, the count that is close to a rare count',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,Q(p.b)); return OK_r32stat5(r)?r:null; },
  w:(x,p)=>W_r32stat5(qd(x,Q(p.b)),[['the hits are counted as a rare count',x],['the hits are multiplied by the bunch size',qm(x,Q(p.b))],['one is taken off for the first bunch',qsub(qd(x,Q(p.b)),Q(1))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.b+' = '+r});
sd('32·stat5.seed','32·stat5','counts of heads, parts and people',()=>pick([pick([4,9,16,25,36,64,100,144]),pick([4,9,16,25,36,100]),pick([6,8,10,23,30]),pick([Q(1,2),Q(1),Q(2),Q(3,2)]),pick([55,60,70,80])]));
//@st
/* tangent-bell: one reading's spread width to the width of the square of the average, 2μ × σ/√n */
const DV_r32stat5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!isFinite(v.p/v.q)) return false; const f=v.p/v.q; if(f<1||f>=1000) return false; return Math.abs(f*10-Math.round(f*10))<1e-9; };
const TB_r32stat5=[[20,25],[30,25],[20,100],[10,16],[25,4],[40,16],[15,9]];
T('32·stat5.area','32·stat5','metres','square metres','the tangent-bell technique',
  q=>{ const c=pk(TB_r32stat5.filter(([m,n])=>DV_r32stat5(qd(qm(q.v,Q(2*m)),Q(Math.round(Math.sqrt(n))))))); return c?{m:c[0],n:c[1],s:Math.round(Math.sqrt(c[1]))}:null; },
  p=>'that is the spread width of one paced reading of a square plot’s side, which averages '+p.m+' m over '+p.n+' readings; the area is the average squared, and its tangent has slope 2 × '+p.m+': find the spread width of the area in square metres',
  (p,x)=>qd(qm(x,Q(2*p.m)),Q(p.s)),
  (p,x)=>[[qm(x,Q(2*p.m)),'the width is not divided by the root of the number of readings'],[qd(qm(x,Q(p.m)),Q(p.s)),'the slope is taken as the side, not twice it'],[qd(qm(x,Q(2*p.m)),Q(p.n)),'the width is divided by the number of readings, not its root']].filter(z=>DV_r32stat5(z[0])));
//@src
S('32·stat5.s_pace','32·stat5','metres','paced readings',()=>{ const c=pk([[Q(1,5),'0.2'],[Q(1,10),'0.1'],[Q(2,5),'0.4'],[Q(1,2),'0.5']]), w=pk(WHO); return {v:c[0],story:w+' paces the side of a plot many times at '+AT()+', and one reading has a spread width of '+c[1]+' m.'}; });
