/* 37·comp3 How Is Sound Packed, Mixed and Spread Across Speakers? (computing, rung 37). Techniques: guess-and-miss, middle-side,
   pyramid, copy-up, gain-table, shared-gain, fold-four.
   Numbers only from the page: 44 100 samples a second; the guess 2x(k−1) − x(k−2) (113, 118 → 123); a negative miss −n folded to
   2n − 1 (−5 → 9), a positive one to 2n; the step code: steps of 2ᵏ sent as that many ones and a zero, then the rest in k bits
   (9 with k = 2: 110 01, 5 bits, not 16); middle = rounded-down half of L + R, side = L − R (7, 4 → 5, 3 → 7); the pyramid count
   V(N, K) = V(N − 1, K) + V(N, K − 1) + V(N − 1, K − 1), V(N, 0) = 1, V(0, K) = 0 (V(2, 2) = 8, V(3, 4) = 66); the copy-up gain,
   −22 dB copy against a −30 dB outline, −8 dB; the shared gains ℓᵢ ÷ (ℓ₁ + … + ℓN) ((8, 1, 1) → 0.8). Other levels are cases.
   No link: the gain-table technique (a table times a column, not one number in and one out; the shared-gain link is its diagonal case),
   and fold-four (its −3 dB share 0.71 is not exact). */
//@nl
const W_r37comp3=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* guess-and-miss: carry the line on through the last two samples, 2x(k−1) − x(k−2) */
nl('37·comp3.guess',{cite:'the guess-and-miss technique',mk:()=>({d:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a sound’s latest sample is '+nm+' and the one before it was '+p.d+' less; carry the line on through the two and give the guess for the next sample',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.d&&n+p.d<=999?Q(n+p.d):null; },
  w:(x,p)=>{ const n=wh(x); return W_r37comp3(Q(n+p.d),[['the latest sample is taken as the guess',n],['the line is carried on two steps, not one',n+2*p.d],['the rise is taken off, not added',n-p.d]]); },
  ln:(x,p,r)=>'guess = 2 · '+qs(x)+' − '+(wh(x)-p.d)+' = '+r});
/* guess-and-miss: a negative miss −n folds onto the whole numbers as 2n − 1 */
nl('37·comp3.fold',{cite:'the guess-and-miss technique',mk:()=>({}),
  say:(p,x,nm)=>'a sample falls '+nm+' below its guess, so its miss is negative; misses are folded onto whole numbers, 0, −1, 1, −2, 2 going to 0, 1, 2, 3, 4: give the folded number',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=400?Q(2*n-1):null; },
  w:x=>{ const n=wh(x); return W_r37comp3(Q(2*n-1),[['the miss is folded as if it were positive',2*n],['the sign is simply dropped',n],['the negative miss is sent to 2n + 1',2*n+1]]); },
  ln:(x,p,r)=>'−'+qs(x)+' folds to 2 · '+qs(x)+' − 1 = '+r});
/* guess-and-miss: the step code, ⌊n ÷ 2ᵏ⌋ ones, a zero, then k bits */
nl('37·comp3.rice',{cite:'the guess-and-miss technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a folded miss of '+nm+' is sent with steps of '+Math.pow(2,p.k)+': as many ones as whole steps fit, a zero, then the rest in '+p.k+' bit'+(p.k===1?'':'s')+'; give the bits it costs',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1) return null; const s=Math.floor(n/Math.pow(2,p.k)); return s<=40?Q(s+1+p.k):null; },
  w:(x,p)=>{ const n=wh(x), s=Math.floor(n/Math.pow(2,p.k)); return W_r37comp3(Q(s+1+p.k),[['the zero after the ones is left out',s+p.k],['the rest is forgotten, only the ones and the zero sent',s+1],['the whole folded number is sent as ones',n+1+p.k],['the sample is sent plainly in 16 bits',16]]); },
  ln:(x,p,r)=>{ const n=wh(x), m=Math.pow(2,p.k), s=Math.floor(n/m); return qs(x)+' = '+s+' × '+m+' + '+(n-s*m)+': '+s+' one'+(s===1?'':'s')+', a zero and '+p.k+' bit'+(p.k===1?'':'s')+' = '+r; }});
/* middle-side: from the middle m and the side s, L = (2m + last bit of s + s) ÷ 2 */
nl('37·comp3.left',{cite:'the middle-side technique',mk:()=>({s:pick([1,2,3,4,5,6,7])}),
  say:(p,x,nm)=>'a stereo pair is sent as a middle of '+nm+', the rounded-down half of left plus right, and a side of '+p.s+', left less right; give the left channel’s sample',
  f:(x,p)=>{ const m=wh(x); return m&&m>=p.s&&m<=900?Q((2*m+p.s%2+p.s)/2):null; },
  w:(x,p)=>{ const m=wh(x), L=(2*m+p.s%2+p.s)/2; return W_r37comp3(Q(L),[['the dropped half is not put back from the side’s last bit',Math.floor((2*m+p.s)/2)],['the right channel is given',L-p.s],['the whole side is added to the middle',m+p.s],['the middle is taken as the left channel',m]]); },
  ln:(x,p,r)=>{ const m=wh(x), t=2*m+p.s%2; return 'L + R = 2 · '+qs(x)+' + '+(p.s%2)+' = '+t+'; L = ('+t+' + '+p.s+') ÷ 2 = '+r; }});
/* pyramid: the count V(N, K) of lists of N whole numbers whose sizes add to K */
const V_r37comp3=(N,K)=>{ const t=[]; for(let n=0;n<=N;n++){ t[n]=[]; for(let k=0;k<=K;k++) t[n][k]=k===0?1:n===0?0:t[n-1][k]+t[n][k-1]+t[n-1][k-1]; } return t[N][K]; };
const C_r37comp3=(n,k)=>{ let c=1; for(let i=1;i<=k;i++) c=c*(n-k+i)/i; return Math.round(c); };
nl('37·comp3.pyramid',{cite:'the pyramid technique',mk:()=>({N:pick([2,3,4])}),
  say:(p,x,nm)=>'a band’s shape is rounded to a point on the pyramid with '+p.N+' places and '+nm+' pulses, lists of '+p.N+' whole numbers whose sizes add to exactly '+nm+'; give how many points it has',
  f:(x,p)=>{ const K=wh(x); if(!K||K<1||K>30) return null; const v=V_r37comp3(p.N,K); return v<=999?Q(v):null; },
  w:(x,p)=>{ const K=wh(x), N=p.N; return W_r37comp3(Q(V_r37comp3(N,K)),[['the signs are forgotten, only sizes counted',C_r37comp3(N+K-1,N-1)],['the last term of the recurrence is left out',V_r37comp3(N-1,K)+V_r37comp3(N,K-1)],['every place is given a sign, zeros too',Math.pow(2,N)*C_r37comp3(N+K-1,N-1)]]); },
  ln:(x,p,r)=>{ const K=wh(x), N=p.N; return 'V('+N+', '+K+') = V('+(N-1)+', '+K+') + V('+N+', '+(K-1)+') + V('+(N-1)+', '+(K-1)+') = '+V_r37comp3(N-1,K)+' + '+V_r37comp3(N,K-1)+' + '+V_r37comp3(N-1,K-1)+' = '+r; }});
/* shared-gain: a microphone’s gain is its level over the sum of all levels */
nl('37·comp3.shared',{cite:'the shared-gain technique',mk:()=>pick([{a:1,b:1},{a:1,b:2},{a:2,b:2},{a:1,b:3},{a:2,b:3}]),
  say:(p,x,nm)=>'a shared-gain mixer hears a level of '+nm+' at the talker’s microphone and '+p.a+' and '+p.b+' at the other two; give the talker’s microphone’s gain',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qd(x,qa(x,Q(p.a+p.b))); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const r=qd(x,qa(x,Q(p.a+p.b))); return W_r37comp3(r,[['the level is put over the other levels only',qd(x,Q(p.a+p.b))],['the gain is shared equally among the three',Q(1,3)],['the other microphones’ share is given',qd(Q(p.a+p.b),qa(x,Q(p.a+p.b)))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+p.a+' + '+p.b+') = '+r});
/* copy-up: the gain on a copied slice is the outline less the copy, in dB */
nl('37·comp3.copy',{cite:'the copy-up technique',mk:()=>({c:pick([20,24,30,36,40])}),
  say:(p,x,nm)=>'a slice of the band copied up comes out '+nm+' dB below full scale, and the outline sent for that slice is '+p.c+' dB below; give how many dB the copy must be turned down',
  f:(x,p)=>{ const n=wh(x); return n&&n<p.c?Q(p.c-n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r37comp3(Q(p.c-n),[['the two levels are added',p.c+n],['the outline is taken as the gain',p.c],['the copy’s own level is taken as the gain',n]]); },
  ln:(x,p,r)=>'gain = −'+p.c+' − (−'+qs(x)+') = −'+r+' dB: turn it down '+r});
sd('37·comp3.counts','37·comp3','samples, misses, pulses and levels',()=>pick([pick([100,104,109,113,118,122]),pick([1,2,3,4,5,9]),pick([2,3,4,5]),pick([8,5,1,6,12,22])]));
//@st
const D_r37comp3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q, n=0; if(!isFinite(f)) return false; while(f>=1000&&n<8){ f/=1000; n++; } while(f<1&&n<8){ f*=1000; n++; } return f>=1&&f<1000&&Math.abs(f*10-Math.round(f*10))<1e-6; };
const V_r37comp3s=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D_r37comp3(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* guess-and-miss: milliseconds of sound to samples, 44 100 a second */
const RW_r37comp3=x=>V_r37comp3s(qm(x,Q(441,10)),[[qm(x,Q(441)),'the point slips: 441 samples taken for each millisecond'],[qm(x,Q(441,100)),'the point slips the other way: 4.41 samples a millisecond'],[qm(x,Q(441,5)),'left and right are counted as two samples each time'],[qa(x,Q(441,10)),'the 44.1 is added, not multiplied']]);
T('37·comp3.rate','37·comp3','milliseconds','samples','the guess-and-miss technique',
  q=>qf(q.v)<=22&&nice(qm(q.v,Q(441,10)))&&D_r37comp3(qm(q.v,Q(441,10)))&&RW_r37comp3(q.v).length===3?{}:null,
  ()=>'that is a stretch of a recorded note in one channel, taken at 44 100 samples a second, which is 44.1 samples a millisecond: find how many samples it holds',
  (p,x)=>qm(x,Q(441,10)),
  (p,x)=>RW_r37comp3(x));
/* guess-and-miss: samples of a quiet stretch to bits, each folded miss below 2ᵏ costing a zero and k bits */
const QW_r37comp3=(x,k)=>V_r37comp3s(qm(x,Q(k+1)),[[qm(x,Q(k)),'the zero that ends the ones is forgotten'],[qm(x,Q(16)),'the samples are counted at the plain 16 bits each'],[qm(x,Q(k+2)),'a one is counted for each miss though no whole step fits']]);
T('37·comp3.quiet','37·comp3','samples','bits','the guess-and-miss technique',
  q=>{ const k=pk([1,2,3,4].filter(k=>isInt(q.v)&&nice(qm(q.v,Q(k+1)))&&D_r37comp3(qm(q.v,Q(k+1)))&&QW_r37comp3(q.v,k).length===3)); return k?{k}:null; },
  p=>'those are samples of a quiet stretch whose folded misses all fall below '+Math.pow(2,p.k)+', so the step code with steps of '+Math.pow(2,p.k)+' sends each as no ones, a zero, then the rest in '+p.k+' bit'+(p.k===1?'':'s')+': find the bits the stretch costs',
  (p,x)=>qm(x,Q(p.k+1)),
  (p,x)=>QW_r37comp3(x,p.k));
//@src
S('37·comp3.s_note','37·comp3','milliseconds','a stretch of a recorded note',()=>{ const n=pk([1,2,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' cuts a short stretch from a recorded guitar note at '+AT()+': '+n+' millisecond'+(n===1?'':'s')+' long.'}; });
