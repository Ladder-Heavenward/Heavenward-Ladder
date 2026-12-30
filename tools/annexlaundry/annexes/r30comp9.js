/* 30·comp9 Can a Machine Toss a Fair Coin? (computing, rung 30). Techniques: loop, clock, lag-shift-carry, combined, fair-toss test,
   cleaning, pool, under-the-curve.
   Numbers only from the page: middle squares (four digits from an eight-digit square; the link works the same way on two digits
   from a four-digit square, said as a case); x ← (ax + c) on a clock of m, with m = 16, a = 5, c = 3; x_n = x_(n−2) + x_(n−5)
   keeping the last digit; multiply by 6 and add the carry, the last digit out and the rest the carry; loops 4, 5, 6 with lcm 60;
   a count of ones against average n/2 and width √n/2 (5110 of 10,000, width 50); the throw-again rule costs 1/(p(1 − p)) source bits
   a fair bit, 0.7 keeping 0.21 of the source bits; or-but-not-both turns ½ + e into ½ − 2e²; an event whose commonest value turns up
   once in 16 is worth 4 bits; pool i gathers 2 × 2ⁱ bits; 128 bits at 2 a reseed and 10 reseeds a second, under 7 s.
   Other seeds, clocks and rates are made-up cases.
   No link: the under-the-curve technique keeps points by a test against e^(−x²/2) and ln u, never exact; the planes test is read
   off a plot; a shift recipe works on the bits of a word, not on an amount. */
//@nl
const W_r30comp9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r30comp9=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const RT_r30comp9=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const GCD_r30comp9=(a,b)=>b?GCD_r30comp9(b,a%b):a, LCM_r30comp9=(a,b)=>a/GCD_r30comp9(a,b)*b;
const MOD_r30comp9=(a,m)=>((a%m)+m)%m;
/* loop: a two-digit middle square, the square written with four digits and the middle two kept */
nl('30·comp9.mid',{cite:'the loop technique',mk:()=>({}),
  say:(p,x,nm)=>'a two-digit middle-square recipe squares its last number, '+nm+', writes the square with four digits and keeps the middle two; give the next number',
  f:x=>{ const n=wh(x); if(!n||n<10||n>99) return null; const m=Math.floor(n*n/10)%100; return m>0?Q(m):null; },
  w:x=>{ const n=wh(x), s=n*n; return W_r30comp9(Q(Math.floor(s/10)%100),[['the first two digits are kept',Math.floor(s/100)],['the last two digits are kept',s%100],['the number is doubled, not squared',Math.floor(2*n/10)%100],['the square is not written with four digits, so the wrong pair is read',s<1000?Math.floor(s/10):null]]); },
  ln:(x,p,r)=>{ const s=wh(x)*wh(x); return qs(x)+'² = '+String(s).padStart(4,'0')+', middle two: '+r; }});
/* clock: x ← (ax + c), keeping the remainder on m */
nl('30·comp9.clock',{cite:'the clock technique',mk:()=>pick([{m:16,a:5,c:3},{m:16,a:5,c:1},{m:8,a:5,c:3},{m:32,a:5,c:1},{m:10,a:3,c:7},{m:12,a:7,c:5}]),
  say:(p,x,nm)=>'a clock recipe multiplies its last number, '+nm+', by '+p.a+', adds '+p.c+' and keeps the remainder on dividing by '+p.m+'; give the next number',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>=p.m) return null; const r=(p.a*n+p.c)%p.m; return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp9(Q((p.a*n+p.c)%p.m),[['the remainder is not taken',p.a*n+p.c],['the '+p.c+' is added before multiplying',(p.a*(n+p.c))%p.m],['the '+p.c+' is added after the remainder is taken',(p.a*n)%p.m+p.c],['the quotient is kept, not the remainder',Math.floor((p.a*n+p.c)/p.m)]]); },
  ln:(x,p,r)=>p.a+' × '+qs(x)+' + '+p.c+' = '+(p.a*wh(x)+p.c)+', remainder on '+p.m+': '+r});
/* lag: x_n = x_(n−2) + x_(n−5), keeping the last digit */
nl('30·comp9.lag',{cite:'the lag, shift and carry technique',mk:()=>({k:rint(1,9)}),
  say:(p,x,nm)=>'a lag recipe adds the number two places back, '+nm+', to the number five places back, '+p.k+', and keeps the last digit; give the new number',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>9) return null; const r=(n+p.k)%10; return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp9(Q((n+p.k)%10),[['the tens are kept',n+p.k],['the two are multiplied',(n*p.k)%10],['the one is taken from the other',Math.abs(n-p.k)],['the last number is added in too',null]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.k+' = '+(wh(x)+p.k)+', last digit: '+r});
/* carry: multiply by a, add the carry; the last digit goes out */
nl('30·comp9.carryout',{cite:'the lag, shift and carry technique',mk:()=>({a:pick([6,7,9]),c:rint(1,5)}),
  say:(p,x,nm)=>'a carry recipe multiplies its last digit, '+nm+', by '+p.a+' and adds the carry kept from the step before, '+p.c+'; give the digit it sends out, the last digit of the result',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>9) return null; const r=(p.a*n+p.c)%10; return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), t=p.a*n+p.c; return W_r30comp9(Q(t%10),[['the new carry is sent out instead',Math.floor(t/10)],['the whole result is sent out',t],['the carry is left out',(p.a*n)%10]]); },
  ln:(x,p,r)=>p.a+' × '+qs(x)+' + '+p.c+' = '+(p.a*wh(x)+p.c)+': out '+r});
nl('30·comp9.carry',{cite:'the lag, shift and carry technique',mk:()=>({a:pick([6,7,9]),c:rint(1,5)}),
  say:(p,x,nm)=>'a carry recipe multiplies its last digit, '+nm+', by '+p.a+' and adds the carry kept from the step before, '+p.c+'; give the new carry, the result without its last digit',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>9) return null; const r=Math.floor((p.a*n+p.c)/10); return r>0?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), t=p.a*n+p.c; return W_r30comp9(Q(Math.floor(t/10)),[['the last digit is kept as the carry',t%10],['the old carry is left out',Math.floor(p.a*n/10)],['the whole result is kept as the carry',t]]); },
  ln:(x,p,r)=>p.a+' × '+qs(x)+' + '+p.c+' = '+(p.a*wh(x)+p.c)+': carry '+r});
/* combined: the loop of a sum of three clocks is the least common multiple of their loops */
nl('30·comp9.lcm',{cite:'the combined technique',mk:()=>pick([{a:5,b:6},{a:4,b:5},{a:5,b:7},{a:3,b:4},{a:6,b:10},{a:4,b:9}]),
  say:(p,x,nm)=>'three small clock recipes with loops of '+nm+', '+p.a+' and '+p.b+' are added as fractions, keeping the part after the point; give the loop of the sum',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>30) return null; const r=LCM_r30comp9(LCM_r30comp9(n,p.a),p.b); return r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp9(Q(LCM_r30comp9(LCM_r30comp9(n,p.a),p.b)),[['the loops are multiplied, though they share a factor',n*p.a*p.b],['the longest loop is taken',Math.max(n,p.a,p.b)],['the loops are added',n+p.a+p.b],['only the last two loops are matched',LCM_r30comp9(p.a,p.b)]]); },
  ln:(x,p,r)=>'lcm('+qs(x)+', '+p.a+', '+p.b+') = '+r});
/* fair-toss test: count of ones in n bits against average n/2 and width √n/2 */
nl('30·comp9.ones',{cite:'the fair-toss test technique',mk:()=>pick([{n:16},{n:36},{n:64},{n:100},{n:400},{n:2500},{n:10000}]),
  say:(p,x,nm)=>'a stream of '+p.n.toLocaleString('en-US')+' bits holds '+nm+' ones; fair tosses would give an average of '+(p.n/2).toLocaleString('en-US')+' and a width of the root of '+p.n.toLocaleString('en-US')+' over 2: give how many widths the count stands above the average',
  f:(x,p)=>{ const n=wh(x); if(!n||n<=p.n/2||n>p.n) return null; return G_r30comp9(Q(n-p.n/2,RT_r30comp9(p.n)/2)); },
  w:(x,p)=>{ const n=wh(x), w=RT_r30comp9(p.n)/2; return W_r30comp9(Q(n-p.n/2,w),[['the spread n/4 is used for the width',Q(n-p.n/2,p.n/4)],['the width is taken as the root of n, not half of it',Q(n-p.n/2,2*w)],['the average is not taken away',Q(n,w)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.n/2+') ÷ '+RT_r30comp9(p.n)/2+' = '+r});
/* cleaning: the throw-again rule costs 1/(p(1 − p)) source bits a fair bit */
nl('30·comp9.cost',{cite:'the cleaning technique',mk:()=>({}),
  say:(p,x,nm)=>'a source gives independent bits that are 1 with chance '+nm+', made fair by the throw-again rule: pairs 10 and 01 kept, 11 and 00 dropped; give the source bits it costs on average for each fair bit',
  f:x=>qpos(x)&&qlt(x,Q(1))?G_r30comp9(qi(qm(x,qsub(Q(1),x)))):null,
  w:x=>{ const k=qm(x,qsub(Q(1),x)); return W_r30comp9(qi(k),[['the pairs are counted, not the bits in them',qi(qm(Q(2),k))],['the chance a pair is kept is given',qm(Q(2),k)],['every pair is taken as kept',2],['only the ones are waited for',qi(x)]]); },
  ln:(x,p,r)=>'1 ÷ ('+qs(x)+' × (1 − '+qs(x)+')) = '+r});
/* cleaning: or-but-not-both of two independent bits, each 1 with chance ½ + e, is 1 with chance ½ − 2e² */
nl('30·comp9.xor',{cite:'the cleaning technique',mk:()=>({}),
  say:(p,x,nm)=>'two independent bits are each 1 with chance '+nm+'; give the chance that their or-but-not-both is 1',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(1))) return null; const e=qsub(x,Q(1,2)); return G_r30comp9(qsub(Q(1,2),qm(Q(2),qm(e,e)))); },
  w:x=>{ const e=qsub(x,Q(1,2)); return W_r30comp9(qsub(Q(1,2),qm(Q(2),qm(e,e))),[['the 2 is left off the squared lean',qsub(Q(1,2),qm(e,e))],['the chance that they agree is given',qa(Q(1,2),qm(Q(2),qm(e,e)))],['the lean is doubled, not squared',qsub(Q(1,2),qm(Q(2),qlt(e,Q(0))?qn(e):e))],['the chance is squared, as if both had to be 1',qm(x,x)]]); },
  ln:(x,p,r)=>{ const e=qsub(x,Q(1,2)); return 'lean '+qs(e)+': ½ − 2 × ('+qs(e)+')² = '+r; }});
/* pool: pool i is drained every 2ⁱ reseeds and gathers 2 bits a reseed */
nl('30·comp9.pool',{cite:'the pool technique',mk:()=>({}),
  say:(p,x,nm)=>'every pool gathers 2 unseen bits a reseed, and pool number '+nm+' is drained only on reseeds whose number 2 to the power '+nm+' divides; give the bits it holds when it is drained',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=8?Q(2*Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r30comp9(Q(2*Math.pow(2,n)),[['the reseeds between drains are given, not the bits',Math.pow(2,n)],['the pool number is doubled, not 2 raised to it',2*n],['the 2 bits are added, not multiplied',Math.pow(2,n)+2]]); },
  ln:(x,p,r)=>'2 × 2^'+qs(x)+' = '+r});
/* pool: the first pool that gathers at least the bits needed, the least i with 2 × 2ⁱ at least that */
nl('30·comp9.whichpool',{cite:'the pool technique',mk:()=>({}),
  say:(p,x,nm)=>'pool i gathers 2 × 2 to the power i unseen bits before it is drained, and '+nm+' unseen bits shut out anyone who learned the state; give the first pool that gathers enough',
  f:x=>{ const n=wh(x); if(!n||n<3||n>999) return null; let i=0; while(2*Math.pow(2,i)<n) i++; return Q(i); },
  w:x=>{ const n=wh(x); let i=0; while(2*Math.pow(2,i)<n) i++; let j=0; while(Math.pow(2,j)<n) j++; return W_r30comp9(Q(i),[['the 2 bits a reseed are left out',j],['the next pool is taken, to be safe',i+1],['the pool before is taken',i-1],['the reseeds are counted, not the pools',Math.ceil(n/2)]]); },
  ln:(x,p,r)=>'2 × 2^'+r+' = '+(2*Math.pow(2,0)*Math.pow(2,Number(r)))+' ≥ '+qs(x)+', so pool '+r});
/* pool: an event whose commonest value turns up once in 2ᵏ is worth k guess-proof bits */
nl('30·comp9.guessproof',{cite:'the pool technique',mk:()=>({}),
  say:(p,x,nm)=>'the commonest value of a timing event turns up once in '+nm+'; give the event’s guess-proof bits',
  f:x=>{ const n=wh(x); if(!n||n<4||n>4096||(n&(n-1))!==0) return null; return Q(Math.round(Math.log2(n))); },
  w:x=>{ const n=wh(x), k=Math.round(Math.log2(n)); return W_r30comp9(Q(k),[['the one-in count is taken as the bits',n],['the count is halved, as for a coin',n/2],['one bit too many is counted',k+1]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+r});
sd('30·comp9.counts','30·comp9','seeds, counts of ones and chances',()=>pick([pick([12,23,37,45,58,64,71,86,93]),pick([1,2,3,4,5,6,7,8,9]),pick([Q(7,10),Q(3,4),Q(2,3),Q(1,4),Q(1,3),Q(3,5),Q(4,5)]),pick([16,32,64,128,256]),pick([60,65,70,215,230,1325,5110,5150])]));
//@st
const ok_r30comp9=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30comp9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r30comp9(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pool: the unseen bits a pool must gather to the seconds until it locks an onlooker out, 2 bits a reseed, r reseeds a second */
const WP_r30comp9=(x,r)=>V_r30comp9(qd(x,Q(2*r)),[[qd(x,Q(r)),'the 2 bits a reseed are left out'],[qd(x,Q(2)),'the reseeds are counted, not the seconds'],[qm(x,Q(2,r)),'the 2 bits multiply instead of divide']]);
T('30·comp9.lockout','30·comp9','bits','seconds','the pool technique',
  q=>{ const r=pk([10,10,5,20].filter(r=>{ const t=qd(q.v,Q(2*r)); return ok_r30comp9(t)&&nice(t)&&qf(t)<=999&&WP_r30comp9(q.v,r).length===3; })); return r?{r}:null; },
  p=>'that is how many unseen bits a pool must gather to shut out someone who has learned the recipe’s state; every pool gathers 2 unseen bits a reseed and the recipe reseeds '+p.r+' times a second: find in seconds how long the pool takes to gather them',
  (p,x)=>qd(x,Q(2*p.r)),
  (p,x)=>WP_r30comp9(x,p.r));
/* cleaning: source bits to fair bits by the throw-again rule, n·p(1 − p) */
const CL_r30comp9=[['7 tenths',Q(7,10)],['a half',Q(1,2)],['4 fifths',Q(4,5)],['3 fifths',Q(3,5)],['9 tenths',Q(9,10)]];
const WC_r30comp9=(x,c)=>{ const k=qm(c,qsub_r30comp9(Q(1),c)); return V_r30comp9(qm(x,k),[[qm(x,qm(Q(2),k)),'the chance a pair is kept is used for each bit, not each pair'],[qd(x,Q(2)),'every pair is taken as kept'],[qm(x,qm(c,c)),'only pairs of two ones are counted'],[qm(x,qd(k,Q(2))),'the bits are halved into pairs twice']]); };
const qsub_r30comp9=(a,b)=>qa(a,qn(b));
T('30·comp9.clean','30·comp9','bits','bits','the cleaning technique',
  q=>{ const c=pk(CL_r30comp9.filter(c=>{ const v=qm(q.v,qm(c[1],qsub_r30comp9(Q(1),c[1]))); return ok_r30comp9(v)&&nice(v)&&qf(v)>=1&&WC_r30comp9(q.v,c[1]).length===3; })); return c?{s:c[0],c:c[1]}:null; },
  p=>'those are independent bits from a noise source, each 1 with chance '+p.s+'; the throw-again rule takes them in pairs, sends 1 for 10 and 0 for 01 and drops 11 and 00: find the fair bits they give on average',
  (p,x)=>qm(x,qm(p.c,qsub_r30comp9(Q(1),p.c))),
  (p,x)=>WC_r30comp9(x,p.c));
//@src
S('30·comp9.s_noise','30·comp9','bits','a noise source',()=>{ const n=pk([400,800,1000,2000,5000,10000]), w=pk(WHO); return {v:Q(n),story:w+' reads the bits of a noise source from the hiss of a circuit at '+AT()+': '+n.toLocaleString('en-US')+' bits.'}; });
