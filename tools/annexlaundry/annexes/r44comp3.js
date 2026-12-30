/* 44·comp3 How Are Stronger Error-Correcting Codes Built? (coding). Techniques: copy, weight-count, doubling, vote, greedy, nesting,
   list, two-place. Numbers only from the page: 4 words of 5 bits make 32 ÷ 4 = 8 copies; doubling gives the smaller of 2d₁ and d₂
   (even words of length 4 with {0000, 1111}: length 8, 16 words, d = 4); the degree-r value code of m inputs has length 2ᵐ and least
   distance 2 to the m − r (m = 5, r = 1: 32 bits, d = 16, 6 message bits, 7 flips fixed); votes are right while 2t is below the
   distance; a ball of radius 3 in length 23 holds 1 + 23 + 253 + 1771 = 2048; an outer value code of 9 symbols to 15, distance
   15 − 9 + 1 = 7, with H’s code inside (4 bits to 7, distance 3): 105 bits carry 36, distance at least 21; the fitted curve has
   6 + 5 + 4 = 15 unknowns; two places read give the bit with chance at least 1 − 2δ.
   No link: the weight-count technique turns one polynomial in x and y into another, and the only count it gives on its own, the
   size of the check code it divides by, is the copy count already linked. */
//@nl
const W_r44comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const B_r44comp3=(n,r)=>{ let s=0, c=1; for(let i=0;i<=r;i++){ s+=c; c=c*(n-i)/(i+1); } return s; };
/* copy: a straight code of k message bits in words of n bits splits the 2ⁿ words into 2ⁿ⁻ᵏ shifted copies, one leader each */
nl('44·comp3.copies',{cite:'the copy technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a straight code carries '+p.k+' message '+(p.k===1?'bit':'bits')+' in words of '+nm+' bits, and every word that can arrive lies in one shifted copy of the code; give how many copies there are, the leaders the receiver stores',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n-p.k<=9?Q(Math.pow(2,n-p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r44comp3(Q(Math.pow(2,n-p.k)),[['every word that can arrive is counted, not the copies',Math.pow(2,n)],['the code words are counted, one copy each',Math.pow(2,p.k)],['the check bits are counted, not the values they take',n-p.k],['the copies are taken to overlap by one word each',Math.pow(2,n-p.k)-1]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' ÷ 2^'+p.k+' = '+r});
/* greedy: the ball of radius d − 1 that the greedy floor divides 2ⁿ by */
nl('44·comp3.ball',{cite:'the greedy technique',mk:()=>({r:pick([1,2,3])}),
  say:(p,x,nm)=>'the greedy rule runs through the words of '+nm+' bits and keeps each one at least '+(p.r+1)+' from all kept so far; give the count of words within '+p.r+' of one word, the ball its floor divides 2ⁿ by',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<p.r+2) return null; const b=B_r44comp3(n,p.r); return b<=999?Q(b):null; },
  w:(x,p)=>{ const n=wh(x), b=B_r44comp3(n,p.r); return W_r44comp3(Q(b),[['the word itself, at distance 0, is left out',b-1],['only the words at exactly '+p.r+' are counted',B_r44comp3(n,p.r)-B_r44comp3(n,p.r-1)],['the ball of radius '+(p.r+1)+', the distance itself, is taken',B_r44comp3(n,p.r+1)],['each flip is counted once a place, as n times the radius',1+n*p.r]]); },
  ln:(x,p,r)=>{ const n=wh(x); const t=[]; let c=1; for(let i=0;i<=p.r;i++){ t.push(c); c=c*(n-i)/(i+1); } return 'C('+n+', 0)'+(p.r>=1?' + … + C('+n+', '+p.r+')':'')+' = '+t.join(' + ')+' = '+r; }});
/* doubling: (u, u + v) has least distance the smaller of 2d₁ and d₂ */
nl('44·comp3.double',{cite:'the doubling technique',mk:()=>({d:pick([2,3,4,6,8,16])}),
  say:(p,x,nm)=>'a code A of least distance '+nm+' and a code B of the same length and least distance '+p.d+' are doubled into the words (u, u + v); give the least distance of the doubled code',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&a<=99?Q(Math.min(2*a,p.d)):null; },
  w:(x,p)=>{ const a=wh(x); return W_r44comp3(Q(Math.min(2*a,p.d)),[['the two quantities are added, not the smaller taken',2*a+p.d],['the larger of the two is taken',Math.max(2*a,p.d)],['A’s distance is not doubled',Math.min(a,p.d)],['the two distances are added',a+p.d]]); },
  ln:(x,p,r)=>'smaller of 2 · '+qs(x)+' and '+p.d+' = '+r});
/* doubling: the degree-r value code of m inputs has least distance 2 to the m − r */
nl('44·comp3.rm',{cite:'the doubling technique',mk:()=>({r:pick([1,1,2])}),
  say:(p,x,nm)=>'the degree-'+p.r+' value code of '+nm+' inputs lists the value tables of every polynomial of degree at most '+p.r+'; give its least distance',
  f:(x,p)=>{ const m=wh(x); return m!==null&&m>p.r&&m-p.r<=9?Q(Math.pow(2,m-p.r)):null; },
  w:(x,p)=>{ const m=wh(x); return W_r44comp3(Q(Math.pow(2,m-p.r)),[['the length of the tables is given, not the distance',Math.pow(2,m)],['the distance is taken to double with every input but not to halve with the degree',Math.pow(2,m-p.r+1)],['the power is read as a product',2*(m-p.r)],['one is taken off, as for a code of odd length',Math.pow(2,m-p.r)-1]]); },
  ln:(x,p,r)=>'2^('+qs(x)+' − '+p.r+') = '+r});
/* vote: every vote is right while twice the flips is below the least distance */
nl('44·comp3.vote',{cite:'the vote technique',mk:()=>({}),
  say:(p,x,nm)=>'a value code has least distance '+nm+', and t flips spoil at most t of its disjoint flats, so every vote is right while 2t is below the distance; give the most flips the votes outlast',
  f:x=>{ const d=wh(x); return d!==null&&d>=3&&d<=999?Q(Math.floor((d-1)/2)):null; },
  w:x=>{ const d=wh(x), t=Math.floor((d-1)/2); return W_r44comp3(Q(t),[['half the distance is taken, so 2t may equal it',Math.floor(d/2)],['one flip short of the distance is taken',d-1],['the flips are taken to be outlasted up to the distance itself',d],['the half is halved again',Math.floor((d-1)/4)]]); },
  ln:(x,p,r)=>'2t < '+qs(x)+': t = '+r});
/* nesting: a code inside a code has least distance at least D times d */
nl('44·comp3.nest',{cite:'the nesting technique',mk:()=>({d:pick([2,3,4])}),
  say:(p,x,nm)=>'an outer code of least distance '+nm+' over a field sends each of its symbols by an inner code of least distance '+p.d+'; give the least distance the code inside a code is sure of',
  f:(x,p)=>{ const D=wh(x); return D!==null&&D>=2&&D*p.d<=999?Q(D*p.d):null; },
  w:(x,p)=>{ const D=wh(x); return W_r44comp3(Q(D*p.d),[['the two distances are added',D+p.d],['only the outer distance is kept',D],['the distances are multiplied, then one is taken off as for a value code',D*p.d-1],['the inner distance is counted once for each pair of symbols',Math.floor(D/2)*p.d]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.d+' = '+r});
/* nesting: the outer value code of k symbols to n has least distance n − k + 1 */
nl('44·comp3.outer',{cite:'the nesting technique',mk:()=>({n:pick([15,15,63,255])}),
  say:(p,x,nm)=>'an outer value code over a field takes '+nm+' message symbols to '+p.n+' symbols; give its least distance',
  f:(x,p)=>{ const k=wh(x); return k!==null&&k>=1&&k<p.n?Q(p.n-k+1):null; },
  w:(x,p)=>{ const k=wh(x); return W_r44comp3(Q(p.n-k+1),[['the one is left off',p.n-k],['the check symbols are halved, as if the distance were the flips fixed',Math.floor((p.n-k)/2)],['the message symbols are taken as the distance',k],['the one is taken off, not added',p.n-k-1]]); },
  ln:(x,p,r)=>p.n+' − '+qs(x)+' + 1 = '+r});
/* list: Q₀ + Q₁y + Q₂y² with Q₀ of degree at most D, Q₁ at most D − 1, Q₂ at most D − 2 has 3D unknowns */
nl('44·comp3.list',{cite:'the list technique',mk:()=>({}),
  say:(p,x,nm)=>'list decoding fits a curve Q₀(x) + Q₁(x)y + Q₂(x)y², with Q₀ of degree at most '+nm+' and each later Qⱼ one degree lower; give the count of unknown coefficients',
  f:x=>{ const D=wh(x); return D!==null&&D>=2&&3*D<=999?Q(3*D):null; },
  w:x=>{ const D=wh(x); return W_r44comp3(Q(3*D),[['the degrees are added, not the coefficients counted',3*D-3],['every Qⱼ is given the top degree',3*D+3],['only Q₀ is counted',D+1],['the y² part is left out',2*D+1]]); },
  ln:(x,p,r)=>{ const D=wh(x); return (D+1)+' + '+D+' + '+(D-1)+' = '+r; }});
/* two-place: with a share δ of places damaged, the bit read from two places is right with chance at least 1 − 2δ */
nl('44·comp3.two',{cite:'the two-place technique',mk:()=>({}),
  say:(p,x,nm)=>'a share '+nm+' of the places of a word of the code that lists x · r at every r is damaged, and one bit is read from two places at a random r; give the least chance it comes out right',
  f:x=>x&&x.p>0&&x.q<=12&&2*x.p<x.q?qa(Q(1),qm(Q(-2),x)):null,
  w:x=>W_r44comp3(qa(Q(1),qm(Q(-2),x)),[['only one of the two places is taken to be at risk',qa(Q(1),qm(Q(-1),x))],['the chance of a wrong bit is given',qm(Q(2),x)],['the two risks are multiplied, as if both had to go wrong',qa(Q(1),qm(Q(-1),qm(x,x)))],['the chance both are damaged is taken as the share squared and subtracted twice',qa(Q(1),qm(Q(-2),qm(x,x)))]]),
  ln:(x,p,r)=>'1 − 2 · '+qs(x)+' = '+r});
sd('44·comp3.counts','44·comp3','word lengths, inputs, distances and shares of damage',()=>pick([pick([5,6,7,8,9,10,12,23]),pick([3,4,5,6,7,8]),pick([3,7,9,11,15,16,21]),pick([Q(1,10),Q(1,8),Q(1,6),Q(1,4),Q(1,12),Q(1,5),Q(1,3)])]));
//@st
const D_r44comp3=v=>{ if(!v||!(v.p>0)||!(v.q>0)) return false; let f=qf(v); if(!isFinite(f)) return false; while(f>=1000) f/=1000; return f>=1&&Math.abs(f*10-Math.round(f*10))<1e-6; };
const N_r44comp3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D_r44comp3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const L_r44comp3=x=>N_r44comp3(qm(x,Q(35,12)),[[qm(x,Q(7,4)),'only the inner code is counted, 4 bits to 7'],[qm(x,Q(5,3)),'only the outer code is counted, 9 symbols to 15'],[qm(x,Q(23,12)),'only the added check bits are given, not the whole block'],[qm(x,Q(15,4)),'each outer symbol is taken as 4 bits sent as 7 and the 9 symbols forgotten']]);
/* nesting: message bits, in blocks of 36, to bits sent: outer 9 symbols of 4 bits to 15, each symbol sent as 7 bits */
T('44·comp3.block','44·comp3','bits','bits','the nesting technique',
  q=>{ if(q.v.q!==1||q.v.p%36!==0) return null; const r=qm(q.v,Q(35,12)); return nice(r)&&D_r44comp3(r)&&L_r44comp3(q.v).length===3?{}:null; },
  ()=>'those are message bits in blocks of 36, each block 9 symbols of 4 bits that an outer value code takes to 15 symbols, and each symbol is then sent by H’s code as 7 bits: find the bits sent',
  (p,x)=>qm(x,Q(35,12)),
  (p,x)=>L_r44comp3(x));
/* doubling: message bits of the degree-1 value code, m + 1 of them, to its length 2ᵐ */
T('44·comp3.table','44·comp3','bits','bits','the doubling technique',
  (q,c)=>q.v.q===1&&q.v.p>=3&&q.v.p<=10?{k:q.v.p}:null,
  p=>'those are the message bits of a degree-1 value code, one for the constant and one for each input, and its words are value tables, one value at each point, and with m inputs there are 2 to the power m points: find the length of a word in bits',
  (p,x)=>Q(Math.pow(2,p.k-1)),
  (p,x)=>N_r44comp3(Q(Math.pow(2,p.k-1)),[[Q(Math.pow(2,p.k)),'the constant is counted as an input too'],[Q(2*(p.k-1)),'the inputs are doubled, not two raised to them'],[Q(Math.pow(2,p.k-2)),'the least distance, half the length, is given'],[Q((p.k-1)*(p.k-1)),'the power is turned round']]));
//@src
S('44·comp3.s_msg','44·comp3','bits','a message to guard for an archive',()=>{ const n=pk([36,72,108,144,180,216,288,360]), w=pk(WHO); return {v:Q(n),story:w+' has a message to write into an archive at '+AT()+': '+n+' bits.'}; });
S('44·comp3.s_shade','44·comp3','bits','a reading sent as a shade',()=>{ const n=pk([4,5,6,7,8]), w=pk(WHO); return {v:Q(n),story:w+' sends each reading from a weather balloon at '+AT()+' as one of '+Math.pow(2,n)+' shades, written in '+n+' bits.'}; });
