/* 22·bio2 What Does a Count of Zero Tell You? (biology, rung 22). Techniques: held-share, two-readings, sites, coverage, pile-up,
   most-votes, tag. Numbers from the page: 100 beetles in 200 squares, a mean of 0.5; 37 failures in 200 impulses; one packet 0.4 mV,
   answers averaging 0.68 mV, so about 1.70 packets; mean answer 2.4 mV, variance 0.48: 6 packets, variance 3, p = 1/2, 12 sites;
   400,000 reads of 150 letters on 12,000,000 letters, coverage 5; background 2 reads a window, a count of 12, factor 13/11;
   passes wrong with chance 0.1, three passes; tags of ten letters, 4¹⁰ tags, 1000 molecules.
   No link: the held-share rule 1 − e^(−m), the zero-term readings −ln P₀ and e^(−c), and the clash chance e^(−pairs/M) give exact
   rationals only at powers of e; their inputs (the mean, the coverage, the expected clashing pairs) are linked instead. */
//@nl
const W_r22bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const C_r22bio2=(n,k)=>{ let r=1; for(let i=1;i<=k;i++) r=r*(n-k+i)/i; return Math.round(r); };
/* held-share: the mean count a square, which the held share 1 − e^(−m) is built on */
nl('22·bio2.mean',{cite:'the held-share technique',mk:()=>({n:pick([10,20,40,50,100,200])}),
  say:(p,x,nm)=>'a survey of '+p.n+' equal squares of heath counts '+nm+' beetles of one kind in all; give the mean count a square, the m in the held share 1 − e to the minus m',
  f:(x,p)=>{ const k=wh(x); return k!==null&&k>=1?Q(k,p.n):null; },
  w:(x,p)=>W_r22bio2(Q(wh(x),p.n),[['the squares are put over the beetles',Q(p.n,wh(x))],['a nought is dropped from the count of squares',Q(wh(x)*10,p.n)],['the count is halved, not divided by the squares',Q(wh(x),2)]]),
  ln:(x,p,r)=>'m = '+qs(x)+' ÷ '+p.n+' = '+r});
/* sites: the number of release sites, n = mean ÷ p with p = 1 − variance ÷ mean */
nl('22·bio2.sites',{cite:'the sites technique',mk:()=>({v:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a nerve ending’s count of packets an impulse has a mean of '+nm+' and a variance of '+p.v+'; with n sites each releasing with chance p apart from the others, the mean is np and the variance np(1 − p): give the number of sites n',
  f:(x,p)=>qpos(x)&&qlt(Q(p.v),x)?qd(qm(x,x),qa(x,Q(-p.v))):null,
  w:(x,p)=>W_r22bio2(qd(qm(x,x),qa(x,Q(-p.v))),[['the variance over the mean is taken as p itself',qd(qm(x,x),Q(p.v))],['the mean is multiplied by p, not divided',qa(x,Q(-p.v))],['the mean is divided by the variance',qd(x,Q(p.v))]]),
  ln:(x,p,r)=>'p = 1 − '+p.v+' ÷ '+qs(x)+', n = mean ÷ p = '+qs(x)+'² ÷ ('+qs(x)+' − '+p.v+') = '+r});
/* sites: the chance each site releases, p = 1 − variance ÷ mean */
nl('22·bio2.chance',{cite:'the sites technique',mk:()=>({v:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a nerve ending’s count of packets an impulse has a mean of '+nm+' and a variance of '+p.v+', the binomial spread np(1 − p) against the mean np; give the chance p that one site releases its packet',
  f:(x,p)=>qpos(x)&&qlt(Q(p.v),x)?qa(Q(1),qn(qd(Q(p.v),x))):null,
  w:(x,p)=>W_r22bio2(qa(Q(1),qn(qd(Q(p.v),x))),[['the variance over the mean is taken as p, not 1 − p',qd(Q(p.v),x)],['the mean is put over the variance',qd(x,Q(p.v))],['the variance is taken off the mean, not divided into it',qa(x,Q(-p.v))]]),
  ln:(x,p,r)=>'p = 1 − variance ÷ mean = 1 − '+p.v+' ÷ '+qs(x)+' = '+r});
/* coverage: N reads of L letters on G letters, c = NL/G; N in thousands, G in thousands of letters */
nl('22·bio2.cover',{cite:'the coverage technique',mk:()=>({L:pick([100,150,200,250]),G:pick([3000,4000,5000,6000,12000])}),
  say:(p,x,nm)=>'short reads, '+nm+' thousand of them, each '+p.L+' letters long, start at random places on a genome of '+(p.G/1000)+' million letters; give the coverage, the times each letter is read on average',
  f:(x,p)=>{ const k=wh(x); return k!==null&&k>=1?Q(k*p.L,p.G):null; },
  w:(x,p)=>{ const k=wh(x); return W_r22bio2(Q(k*p.L,p.G),[['the read length is left out',Q(k*1000,p.G)],['the reads are counted, not their letters, with the thousands kept',Q(k,p.G)],['the genome is put over the letters read',Q(p.G,k*p.L)],['the thousands are dropped from the reads',Q(k*p.L,p.G*1000)]]); },
  ln:(x,p,r)=>'c = NL ÷ G = '+qs(x)+' 000 × '+p.L+' ÷ '+(p.G/1000)+' 000 000 = '+r});
/* pile-up: the tail from k on is at most the term at k times (k + 1)/(k + 1 − λ) */
nl('22·bio2.tail',{cite:'the pile-up technique',mk:()=>({l:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a window of reads has a background of '+p.l+' read'+(p.l===1?'':'s')+' from the control and holds '+nm+'; give the factor by which the chance of that count or more is at most the chance of exactly that count, (k + 1) over (k + 1 − λ)',
  f:(x,p)=>{ const k=wh(x); return k!==null&&k>p.l&&k>=2?Q(k+1,k+1-p.l):null; },
  w:(x,p)=>{ const k=wh(x); return W_r22bio2(Q(k+1,k+1-p.l),[['the 1 is left off top and bottom',k>p.l?Q(k,k-p.l):null],['the ratio of the next term, λ over k + 1, is given',Q(p.l,k+1)],['the background is added, not taken away, below',Q(k+1,k+1+p.l)]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1) ÷ ('+qs(x)+' + 1 − '+p.l+') = '+r});
/* most-votes: the ways to choose the fewest wrong passes that overturn the vote, C(n, (n + 1)/2) */
nl('22·bio2.votes',{cite:'the most-votes technique',mk:()=>({}),
  say:(p,x,nm)=>'one molecule is read in '+nm+' passes, an odd number, and the letter most passes agree on is kept, so the vote is wrong only when more than half the passes are; give how many ways the fewest passes that overturn it can be chosen, the count that leads the chance of a wrong vote',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=11&&n%2===1?Q(C_r22bio2(n,(n+1)/2)):null; },
  w:x=>{ const n=wh(x); return W_r22bio2(Q(C_r22bio2(n,(n+1)/2)),[['the fewest wrong passes are counted, not the ways to choose them',Q((n+1)/2)],['every pattern of right and wrong passes is counted',Q(Math.pow(2,n))],['one wrong pass more than half is taken as needed',Q(C_r22bio2(n,(n+3)/2))]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'C('+n+', '+(n+1)/2+') = '+r; }});
/* tag: expected pairs of molecules that share a tag, n(n − 1)/(2M) with M = 4 to the letters */
nl('22·bio2.pairs',{cite:'the tag technique',mk:()=>({L:pick([2,3,4])}),
  say:(p,x,nm)=>'molecules, '+nm+' of them, each get a random tag of '+p.L+' letters, one of 4 to the '+p.L+', '+Math.pow(4,p.L)+', tags; give the expected number of pairs that share a tag, the pairs over the tags',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2?Q(n*(n-1),2*Math.pow(4,p.L)):null; },
  w:(x,p)=>{ const n=wh(x), M=Math.pow(4,p.L); return W_r22bio2(Q(n*(n-1),2*M),[['the molecules are set against the tags, not the pairs',Q(n,M)],['each pair is counted twice',Q(n*(n-1),M)],['the square of the molecules is used, not the pairs',Q(n*n,M)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return n+' × '+(n-1)+' ÷ (2 × '+Math.pow(4,p.L)+') = '+r; }});
sd('22·bio2.counts','22·bio2','counts of passes, reads, beetles and molecules',()=>pick([3,5,7,9,11,12,13,16,20,32,40,50,100,400,Q(6),Q(12,5)]));
//@st
const OK_r22bio2=v=>{ if(!v||!(v.p>0)||!nice(v)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r22bio2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* two-readings: the mean answer in millivolts over one packet's size gives the mean packets released an impulse */
T('22·bio2.packets','22·bio2','millivolts','plain numbers','the two-readings technique',
  (q,c)=>{ const k=pk([Q(2,5),Q(1,2),Q(1,4)].filter(k=>{ const v=qd(q.v,k); return nice(v)&&qf(v)>=1/2&&qf(v)<=20; })); return k?{k}:null; },
  p=>'that is the mean answer of a muscle to one impulse down its nerve, and the single steps the ending gives between impulses, one packet each, average '+({'2/5':'0.4','1/2':'0.5','1/4':'0.25'})[qs(p.k)]+' millivolts; the mean answer over one packet’s size is the mean number of packets released: find that mean count',
  (p,x)=>qd(x,p.k),
  (p,x)=>V_r22bio2(qd(x,p.k),[[qm(x,p.k),'the answer is multiplied by the packet’s size'],[qd(p.k,x),'the packet’s size is put over the answer'],[qd(x,qm(p.k,p.k)),'the answer is divided by the square of the size, as a variance is']]));
//@src
S('22·bio2.s_answer','22·bio2','millivolts','a muscle’s mean answer',()=>{ const c=pk([[Q(12,5),'2.4'],[Q(2),'2'],[Q(3),'3'],[Q(6,5),'1.2'],[Q(8,5),'1.6'],[Q(1),'1']]), w=pk(WHO); return {v:c[0],story:w+' records from a frog’s muscle at '+AT()+': its answers to the nerve’s impulses average '+c[1]+' millivolts.'}; });
