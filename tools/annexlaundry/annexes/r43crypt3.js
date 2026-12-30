/* 43·crypt3 Why Must Number-Clock Keys Be Made With Care? (cryptography). Techniques: shared-prime, two-power, three-clock, small-key,
   small-neighbour, small-primes. No amount with a unit on the page, so no stations and no sources: number links on the counts and clock
   hours the page works with. Numbers only from the page or said as cases: a gcd of every pair of a million clocks is half a million
   million gcds; a tree of products, pairs then pairs of pairs; 5 × 17 − 12 × 7 = 1; 42³ = 74 088 joined over three clocks, 42³ ≡ 3 on
   the clock of 55; c = (ed − 1)/k; 2² · 3 · 5 = 60 for the bound 5, 61 − 1 = 60 and 23 − 1 = 2 × 11; 3 log 3 ≡ 7 on the clock of 100,
   undone by 67. All techniques linked. */
//@nl
const W_r43crypt3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const Z_r43crypt3=(r,c)=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999&&W_r43crypt3(r,c).length===3?r:null;
const G_r43crypt3=(a,b)=>b?G_r43crypt3(b,a%b):a;
const I_r43crypt3=(a,m)=>{ a=((a%m)+m)%m; for(let i=1;i<m;i++) if(a*i%m===1) return i; return null; };
const P_r43crypt3=n=>{ if(n<2) return false; for(let d=2;d*d<=n;d++) if(n%d===0) return false; return true; };
/* shared-prime: a gcd for every pair of m clocks is m(m − 1)/2 gcds */
const C_r43crypt3pr=m=>[['every pair is counted twice, once from each end',m*(m-1)],['each clock is paired with itself as well',m*m],['each clock is tested against its neighbour only',m-1],['each clock is paired with itself once as well',m*(m+1)/2]];
nl('43·crypt3.pairs',{cite:'the shared-prime technique',mk:()=>({}),
  say:(p,x,nm)=>'a gcd is taken of every pair among '+nm+' printed clocks, one pair at a time; give how many gcds that is',
  f:x=>{ const m=wh(x); return m!==null&&m>=3&&m<=44?Z_r43crypt3(Q(m*(m-1)/2),C_r43crypt3pr(m)):null; },
  w:x=>W_r43crypt3(Q(wh(x)*(wh(x)-1)/2),C_r43crypt3pr(wh(x))),
  ln:(x,p,r)=>qs(x)+' · ('+qs(x)+' − 1) ÷ 2 = '+r});
/* shared-prime: a tree of products over m clocks, m a power of two, makes m − 1 products */
const C_r43crypt3tr=m=>[['only the pairs at the bottom are counted',m/2],['the levels are counted, not the products',Math.round(Math.log2(m))],['one product is counted for each clock',m],['the clocks at the leaves are counted as products too',2*m-1]];
nl('43·crypt3.tree',{cite:'the shared-prime technique',mk:()=>({}),
  say:(p,x,nm)=>'the clocks of a batch of '+nm+' printed locks are multiplied in a tree, in pairs, then pairs of pairs, up to the product of all; give how many products the tree makes',
  f:x=>{ const m=wh(x); return m!==null&&m>=4&&m<=512&&(m&(m-1))===0?Z_r43crypt3(Q(m-1),C_r43crypt3tr(m)):null; },
  w:x=>W_r43crypt3(Q(wh(x)-1),C_r43crypt3tr(wh(x))),
  ln:(x,p,r)=>qs(x)+' ÷ 2 + '+qs(x)+' ÷ 4 + … + 1 = '+qs(x)+' − 1 = '+r});
/* two-power: a with a·e₁ − b·e₂ = 1 is the undo of e₁ on the clock of e₂ */
const C_r43crypt3tp=(e,f,a)=>[['the first power is cut on the clock of '+f+' but not undone',e%f],['the sum is made to come out at −1, not 1',f-a],['the two powers swap roles',e>1&&e<=999?I_r43crypt3(f%e,e):null]];
nl('43·crypt3.twopow',{cite:'the two-power technique',mk:()=>({f:pick([3,5,7,11])}),
  say:(p,x,nm)=>'one notice is locked on one shared clock under two powers that share nothing, '+p.f+' and a first power equal to '+nm+'; give the smallest whole a above 0 for which a times the first power is 1 more than a multiple of '+p.f+', the a of a·e₁ − b·e₂ = 1',
  f:(x,p)=>{ const e=wh(x); if(e===null||e<2||e>999||G_r43crypt3(e,p.f)!==1) return null; const a=I_r43crypt3(e,p.f); return a?Z_r43crypt3(Q(a),C_r43crypt3tp(e,p.f,a)):null; },
  w:(x,p)=>{ const e=wh(x), a=I_r43crypt3(e,p.f); return W_r43crypt3(Q(a),C_r43crypt3tp(e,p.f,a)); },
  ln:(x,p,r)=>qs(x)+' · a ≡ 1 on the clock of '+p.f+': a = '+r});
/* three-clock: a message cubed below the product of three clocks, or the cube root of the joined hour */
const C_r43crypt3c0=m=>[['the power 3 is read as times 3',3*m],['the message is squared, not cubed',m*m],['one clock’s hour, on the clock of 55, is taken, as if the cube went round',m*m*m%55],['the cube is taken once for each of the three clocks',3*m*m*m]];
const C_r43crypt3c1=(h,m)=>[['the joined hour is split in three, as if the root were a third',Q(h,3)],['the joined hour is taken as the message',h],['the root is multiplied by 3 for the three clocks',3*m]];
nl('43·crypt3.cube',{cite:'the three-clock technique',mk:()=>({d:pick([0,0,1])}),
  say:(p,x,nm)=>p.d?'three locked hours of one message under the power 3, on three clocks that share nothing, join by the remainder technique into the hour '+nm+' on the clock of their product, where the cube never went round; give the message':'a message equal to '+nm+', below each of three clocks that share nothing, is locked under the power 3 on all three; give the one hour the three locked hours join into on the clock of their product, which is far above the cube',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2) return null; if(!p.d) return n<=9?Z_r43crypt3(Q(n*n*n),C_r43crypt3c0(n)):null; const m=Math.round(Math.cbrt(n)); return m>=2&&m*m*m===n?Z_r43crypt3(Q(m),C_r43crypt3c1(n,m)):null; },
  w:(x,p)=>{ const n=wh(x); if(!p.d) return W_r43crypt3(Q(n*n*n),C_r43crypt3c0(n)); const m=Math.round(Math.cbrt(n)); return W_r43crypt3(Q(m),C_r43crypt3c1(n,m)); },
  ln:(x,p,r)=>p.d?'the ordinary cube root of '+qs(x)+' = '+r:qs(x)+'³ = '+r});
/* small-key: a trial convergent k/d gives the trial count c = (ed − 1)/k */
const C_r43crypt3sk=(e,d,k)=>[['the 1 is left out',Q(e*d,k)],['the 1 is added, not taken away',Q(e*d+1,k)],['the count is not divided by the top of the convergent',k>1?e*d-1:null],['the power and the home key are added, not multiplied',Q(e+d-1,k)]];
nl('43·crypt3.count',{cite:'the small-key technique',mk:()=>({e:pick([7,11,13,17,19,23,29]),k:pick([1,1,2])}),
  say:(p,x,nm)=>'a convergent of a printed fraction e/n is tried as k/d, with top k = '+p.k+' and a bottom d equal to '+nm+', and the printed power e is '+p.e+'; give the trial count of units (e·d − 1) ÷ k',
  f:(x,p)=>{ const d=wh(x); if(d===null||d<2||d>99||(p.e*d-1)%p.k) return null; return Z_r43crypt3(Q((p.e*d-1)/p.k),C_r43crypt3sk(p.e,d,p.k)); },
  w:(x,p)=>W_r43crypt3(Q((p.e*wh(x)-1)/p.k),C_r43crypt3sk(p.e,wh(x),p.k)),
  ln:(x,p,r)=>'('+p.e+' · '+qs(x)+' − 1) ÷ '+p.k+' = '+r});
/* small-neighbour: the exponent for a bound B is the product of all prime powers up to B */
const E_r43crypt3=B=>{ let L=1; for(let p=2;p<=B;p++) if(P_r43crypt3(p)){ let q=p; while(q*p<=B) q*=p; L*=q; } return L; };
const C_r43crypt3ex=B=>{ let f=1, pr=1, sq=1; for(let i=2;i<=B;i++){ f*=i; if(P_r43crypt3(i)){ pr*=i; sq*=i*i; } } return [['every whole number up to the bound is multiplied in',f],['each prime is taken once, not as its highest power',pr],['the bound itself is left out',E_r43crypt3(B-1)],['the base is raised to the bound, not to the product',Math.pow(2,B)],['each prime is squared',sq]]; };
nl('43·crypt3.exp',{cite:'the small-neighbour technique',mk:()=>({}),
  say:(p,x,nm)=>'a base is raised, on a clock, to the product of all prime powers up to a bound equal to '+nm+', each prime taken to its highest power within the bound; give that exponent',
  f:x=>{ const B=wh(x); return B!==null&&B>=3&&B<=8?Z_r43crypt3(Q(E_r43crypt3(B)),C_r43crypt3ex(B)):null; },
  w:x=>W_r43crypt3(Q(E_r43crypt3(wh(x))),C_r43crypt3ex(wh(x))),
  ln:(x,p,r)=>'the highest prime powers up to '+qs(x)+', multiplied: '+r});
/* small-neighbour: the run finds a prime p once the bound reaches the largest prime power in p − 1 */
const B_r43crypt3=n=>{ let best=1, lp=1; for(let p=2;p<=n;p++) if(n%p===0&&P_r43crypt3(p)){ let q=1; while(n%(q*p)===0) q*=p; if(q>best) best=q; lp=p; } return [best,lp]; };
const C_r43crypt3sm=p=>[['the prime factor is given, not its whole power in p − 1',B_r43crypt3(p-1)[1]],['the other neighbour, p + 1, is split instead',B_r43crypt3(p+1)[0]],['the neighbour itself is taken as the bound',p-1],['only the factor 2 is taken out of the neighbour',(p-1)/2]];
nl('43·crypt3.smooth',{cite:'the small-neighbour technique',mk:()=>({}),
  say:(p,x,nm)=>'a prime equal to '+nm+' divides a clock; give the least bound that the prime powers multiplied into the exponent must reach for a base raised to their product to find this prime, the largest prime power in the prime less 1',
  f:x=>{ const n=wh(x); return n!==null&&n>=7&&n<=999&&P_r43crypt3(n)?Z_r43crypt3(Q(B_r43crypt3(n-1)[0]),C_r43crypt3sm(n)):null; },
  w:x=>W_r43crypt3(Q(B_r43crypt3(wh(x)-1)[0]),C_r43crypt3sm(wh(x))),
  ln:(x,p,r)=>qs(x)+' − 1 = '+(wh(x)-1)+', largest prime power in it: '+r});
/* small-primes: k · L ≡ t on the clock of 100 is undone by the undo of k on the clock of 100 */
const C_r43crypt3lg=(t,k)=>[['the right side is multiplied by k, not by its undo',t*k%100],['k is undone on the clock of 101, not of 100',I_r43crypt3(k,101)*t%101],['the right side is divided by k as an ordinary fraction',Q(t,k)]];
nl('43·crypt3.log',{cite:'the small-primes technique',mk:()=>({k:pick([3,7,9,11,13])}),
  say:(p,x,nm)=>'on the clock of 101 with base 2, the log L of a small prime obeys '+p.k+' · L ≡ t on the clock of 100, where t is equal to '+nm+' cut to the clock of 100; give L between 1 and 99',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>999) return null; const t=n%100, L=I_r43crypt3(p.k,100)*t%100; return t&&L?Z_r43crypt3(Q(L),C_r43crypt3lg(t,p.k)):null; },
  w:(x,p)=>{ const t=wh(x)%100; return W_r43crypt3(Q(I_r43crypt3(p.k,100)*t%100),C_r43crypt3lg(t,p.k)); },
  ln:(x,p,r)=>'L ≡ '+(wh(x)%100)+' × '+I_r43crypt3(p.k,100)+' on the clock of 100 = '+r});
sd('43·crypt3.counts','43·crypt3','clock counts, powers and primes',()=>pick([pick([4,8,16,32,64,128]),pick([5,6,10,12,20,30]),pick([7,17,23,61,97,37,73,101,181]),pick([8,27,64,125,216,343]),pick([3,4,5,6,7,8]),pick([4,5,6,7,8,9])]));
