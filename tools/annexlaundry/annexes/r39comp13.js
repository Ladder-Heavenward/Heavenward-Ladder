/* 39·comp13 How Do Gates Multiply and Divide? (computing, rung 39). Techniques: select-and-skip, serial-sum, Booth, three-to-two,
   trial-subtract, reciprocal-step, turn-by-shifts, add-three, pair-root, halving-gcd.
   Numbers from the page: gates of delay 15 ps; a 64-place chain waits 2 · 64 · 15 = 1920 ps; blocks of 8 chosen wait 2kτ + 2(n/k)τ = 480 ps,
   skipped 4kτ + 2(n/k)τ = 720 ps; one bit a tick, n ticks; 124 = 128 − 4 as two signed digits; three bits at a time, 32 copies for
   64 places; 64 → 43 → … → 2 in 10 levels; 13 ÷ 3 by trial subtraction; x(2 − dx), places double; digits of 5 or more get 3
   before the shift, leaving 2v − 10; √200 → 14 remainder 4; gcd(1920, 1080) = 120. Tick lengths and other sizes are cases.
   Stations: select-and-skip (picoseconds of gate delay to picoseconds of wait) and serial-sum (bits of width to nanoseconds, ticks of a
   given length). No new units.
   No link: the turn-by-shifts technique's angles and its factor 0.6073 are not exact. */
//@nl
const W_r39comp13=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const BO_r39comp13=y=>{ let c=0, prev=0; for(let i=0;i<=11;i++){ const b=(y>>i)&1; if(b!==prev) c++; prev=b; } return c; };
const PC_r39comp13=y=>{ let c=0; while(y){ c+=y&1; y>>=1; } return c; };
const RU_r39comp13=y=>{ let c=0, prev=0; for(let i=0;i<=11;i++){ const b=(y>>i)&1; if(b&&!prev) c++; prev=b; } return c; };
/* Booth: the nonzero signed digits dᵢ = yᵢ₋₁ − yᵢ of a multiplier, one addition or subtraction each */
nl('39·comp13.booth',{cite:'the Booth technique',mk:()=>({}),
  say:(p,x,nm)=>'a chip multiplies by '+nm+', rewriting its bits as signed digits dᵢ = yᵢ₋₁ − yᵢ, each −1, 0 or 1; give how many additions and subtractions the nonzero digits cost',
  f:x=>{ const y=wh(x); return y&&y>=3&&y<=999?Q(BO_r39comp13(y)):null; },
  w:x=>{ const y=wh(x); return y?W_r39comp13(Q(BO_r39comp13(y)),[['one addition a 1 bit is counted, as without signed digits',PC_r39comp13(y)],['one step a run of 1s is counted, not two',RU_r39comp13(y)],['one step a bit of the multiplier is counted',y.toString(2).length]]):[]; },
  ln:(x,p,r)=>qs(x)+' in twos is '+wh(x).toString(2)+': a digit at each end of every run of 1s, '+r});
/* Booth: three bits at a time halve the copies */
nl('39·comp13.copies',{cite:'the Booth technique',mk:()=>({}),
  say:(p,x,nm)=>'a chip multiplies numbers of '+nm+' places, taking the multiplier’s bits three at a time, overlapping by one, for digits from −2 to 2; give the shifted copies to add',
  f:x=>{ const n=wh(x); return n&&n>=4&&n%2===0&&n<=256?Q(n/2):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp13(Q(n/2),[['one copy a bit is kept, as without rewriting',n],['three bits at a time are taken to give a third as many',n%3===0?n/3:null],['the overlap is forgotten, a copy for every two bits less one',n/2-1],['a quarter as many are taken',n%4===0?n/4:null]]):[]; },
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
/* three-to-two: each level turns every three numbers into two, m → m − ⌊m/3⌋, down to 2 */
const CS_r39comp13=m=>{ let l=0; while(m>2){ m-=Math.floor(m/3); l++; } return l; };
nl('39·comp13.csa',{cite:'the three-to-two technique',mk:()=>({}),
  say:(p,x,nm)=>'a tree of rows of three-bit adders brings '+nm+' numbers down to two, every three becoming two at each level and any left over passing on; give its levels',
  f:x=>{ const m=wh(x); return m&&m>=3&&m<=999?Q(CS_r39comp13(m)):null; },
  w:x=>{ const m=wh(x); if(!m) return []; let h=0; while(Math.pow(2,h+1)<=m) h++; return W_r39comp13(Q(CS_r39comp13(m)),[['each level is taken to halve the numbers',h],['one number is taken off at each level, as by adding one after another',m-2],['each level is taken to divide by three',Math.max(1,Math.ceil(Math.log(m/2)/Math.log(3)))]]); },
  ln:(x,p,r)=>{ let m=wh(x); const s=[m]; while(m>2){ m-=Math.floor(m/3); s.push(m); } return s.join(' → ')+': '+r+' levels'; }});
/* trial-subtract: the quotient from bringing down one bit at a time and trying the divisor */
nl('39·comp13.trial',{cite:'the trial-subtract technique',mk:()=>({d:pick([3,5,6,7,11,13])}),
  say:(p,x,nm)=>'a chip divides '+nm+' by '+p.d+' in twos, bringing down one bit at a time into the remainder and trying to take away '+p.d+', each try a quotient bit; give the quotient',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.d&&n<=999&&n%p.d!==0?Q(Math.floor(n/p.d)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r39comp13(Q(Math.floor(n/p.d)),[['the remainder is given',n%p.d],['a negative try is kept as a 1, so the quotient is rounded up',Math.ceil(n/p.d)],['the quotient bits are read in the wrong order',parseInt(Math.floor(n/p.d).toString(2).split('').reverse().join(''),2)]]):[]; },
  ln:(x,p,r)=>qs(x)+' = '+p.d+' · '+r+' + '+(wh(x)%p.d)});
/* reciprocal-step: the miss is squared each step, so correct places double */
nl('39·comp13.places',{cite:'the reciprocal-step technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a small table starts a reciprocal with '+nm+' correct bits, and each step x(2 − dx) squares the miss; give the correct bits after '+p.k+' step'+(p.k===1?'':'s'),
  f:(x,p)=>{ const c=wh(x); return c&&c>=2&&c*Math.pow(2,p.k)<=999?Q(c*Math.pow(2,p.k)):null; },
  w:(x,p)=>{ const c=wh(x); return c?W_r39comp13(Q(c*Math.pow(2,p.k)),[['one bit a step is gained',c+p.k],['the bits are multiplied by the steps',c*p.k],['the bits are squared each step',p.k===1?c*c:null],['one step too few is counted',c*Math.pow(2,p.k-1)]]):[]; },
  ln:(x,p,r)=>qs(x)+' · 2 to the power '+p.k+' = '+r});
/* reciprocal-step: one step from a start g toward 1/d, x₁ = g(2 − dg) */
nl('39·comp13.recip',{cite:'the reciprocal-step technique',mk:()=>({g:pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4)])}),
  say:(p,x,nm)=>'a chip seeks one over '+nm+' with multiplications only, starting from '+qs(p.g)+'; give the value after one step x(2 − dx)',
  f:(x,p)=>{ if(!(x.p>0)) return null; const t=qsub(Q(2),qm(x,p.g)); return t.p>0?qm(p.g,t):null; },
  w:(x,p)=>{ const t=qsub(Q(2),qm(x,p.g)); return t.p>0?W_r39comp13(qm(p.g,t),[['the step is taken as d times the start squared',qm(qm(p.g,p.g),x)],['the start is not multiplied back in',t],['the miss 1 − dg is given, not the new value',qsub(Q(1),qm(x,p.g))]]):[]; },
  ln:(x,p,r)=>qs(p.g)+' · (2 − '+qs(x)+' · '+qs(p.g)+') = '+r});
/* add-three: a digit of 5 or more gets 3 before the shift, leaving 2v − 10 plus the bit shifted in */
nl('39·comp13.digit',{cite:'the add-three technique',mk:()=>({b:pick([0,1])}),
  say:(p,x,nm)=>'a four-bit decimal digit holds '+nm+' before a shift that brings in a '+p.b+' from below; with 3 added first to any digit of 5 or more, give the digit left after the shift',
  f:(x,p)=>{ const v=wh(x); if(!v||v<1||v>9) return null; const r=v>=5?2*v-10+p.b:2*v+p.b; return r>0?Q(r):null; },
  w:(x,p)=>{ const v=wh(x); if(!v) return []; const r=v>=5?2*v-10+p.b:2*v+p.b; return W_r39comp13(Q(r),[['the 3 is left out',2*v+p.b],['the 3 goes in after the doubling',(2*v+p.b+3)%16],['the bit from below is forgotten',v>=5?2*v-10:2*v],['3 is added whatever the digit',(2*v+6+p.b)%16]]); },
  ln:(x,p,r)=>(wh(x)>=5?'2('+qs(x)+' + 3) + '+p.b+' = 16 + ':'2 · '+qs(x)+' + '+p.b+' = ')+r});
/* pair-root: bits brought down two at a time give the whole-number root */
nl('39·comp13.root',{cite:'the pair-root technique',mk:()=>({}),
  say:(p,x,nm)=>'a chip takes the whole-number root of '+nm+', bringing its bits down two at a time and trying 4r + 1 each time; give the root',
  f:x=>{ const n=wh(x); if(!n||n<5||n>999) return null; const r=Math.floor(Math.sqrt(n)); return r*r===n?null:Q(r); },
  w:x=>{ const n=wh(x); if(!n) return []; const r=Math.floor(Math.sqrt(n)); return W_r39comp13(Q(r),[['the remainder is given',n-r*r],['the root is rounded up',r+1],['the bits are brought down one at a time, as for halving',Math.floor(n/2)]]); },
  ln:(x,p,r)=>r+'² = '+(+r*+r)+' ≤ '+qs(x)+' < '+(+r+1)+'²'});
/* halving-gcd: shifts, last-bit tests and subtraction */
const GC_r39comp13=(a,b)=>b?GC_r39comp13(b,a%b):a;
const OD_r39comp13=n=>{ while(n%2===0) n/=2; return n; };
nl('39·comp13.gcd',{cite:'the halving-gcd technique',mk:()=>({b:pick([240,360,96,135,120,72])}),
  say:(p,x,nm)=>'a small chip finds the greatest common divisor of '+nm+' and '+p.b+' by halving both while both are even, halving either while it alone is even, and taking the smaller from the larger while both are odd; give it',
  f:(x,p)=>{ const a=wh(x); return a&&a>=2&&a<=99999&&a!==p.b?Q(GC_r39comp13(a,p.b)):null; },
  w:(x,p)=>{ const a=wh(x); if(!a) return []; const g=GC_r39comp13(a,p.b); return W_r39comp13(Q(g),[['the shared factors of 2 are halved away and not put back',OD_r39comp13(g)],['the halvings of only one number are put back as shared',g*2],['the gap between the two is given',Math.abs(a-p.b)],['the smaller number is given',Math.min(a,p.b)]]); },
  ln:(x,p,r)=>'gcd('+qs(x)+', '+p.b+') = '+r});
sd('39·comp13.nums','39·comp13','numbers held in twos',()=>pick([pick([13,11,124,200,243,143]),pick([8,16,32,64]),pick([5,6,7,8,9]),pick([1920,1080,480])]));
//@st
const OK_r39comp13=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!nice(v)||v.p/v.q>99999) return false; const T=BigInt(10);
  for(let E=-12;E<=12;E+=3){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r39comp13=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r39comp13(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* select-and-skip: picoseconds of one gate's delay to the adder's wait, in gate delays 2kτ + 2(n/k)τ chosen, 4kτ + 2(n/k)τ skipped */
const SK_r39comp13=[[64,8,'select'],[64,8,'skip'],[16,4,'select'],[16,4,'skip'],[32,4,'select'],[32,8,'skip']];
T('39·comp13.wait','39·comp13','picoseconds','picoseconds','the select-and-skip technique',
  q=>{ if(!(q.v.p>0)||q.v.p/q.v.q>100) return null; const out=SK_r39comp13.filter(([n,k,m])=>{ const c=(m==='select'?2*k:4*k)+2*n/k, v=qm(q.v,Q(c)); return OK_r39comp13(v)&&V_r39comp13(v,[[qm(q.v,Q(2*n)),''],[qm(q.v,Q(m==='select'?4*k+2*n/k:2*k+2*n/k)),''],[qm(q.v,Q(m==='select'?2*k:4*k)),''],[qm(q.v,Q(2*n/k)),'']]).length===3; }); const c=pk(out); return c?{n:c[0],k:c[1],m:c[2]}:null; },
  p=>'that is the delay of one gate in an adder of '+p.n+' places cut into blocks of '+p.k+'; '+(p.m==='select'?'each block is built twice, for carry in 0 and 1, and a chooser of two gate delays picks by the true carry, a wait of 2kτ + 2(n/k)τ':'a carry jumps each block whose every place passes, rippling out of the first block and into the last, a wait of 4kτ + 2(n/k)τ')+': find the adder’s wait in picoseconds',
  (p,x)=>qm(x,Q((p.m==='select'?2*p.k:4*p.k)+2*p.n/p.k)),
  (p,x)=>V_r39comp13(qm(x,Q((p.m==='select'?2*p.k:4*p.k)+2*p.n/p.k)),[[qm(x,Q(2*p.n)),'the carry is taken to ripple through every place'],[qm(x,Q(p.m==='select'?4*p.k+2*p.n/p.k:2*p.k+2*p.n/p.k)),p.m==='select'?'the skip’s ripple out and in is counted':'the skip is timed as if each block were built twice'],[qm(x,Q(p.m==='select'?2*p.k:4*p.k)),'the choosers’ or jumps’ wait across the blocks is left out'],[qm(x,Q(2*p.n/p.k)),'the ripple inside the blocks is left out']]));
/* serial-sum: bits of width to nanoseconds, one place a tick */
T('39·comp13.serial','39·comp13','bits','nanoseconds','the serial-sum technique',
  q=>{ if(q.v.q!==1||q.v.p<2||q.v.p>128) return null; const t=pk([2,5,10,20,50].filter(t=>OK_r39comp13(Q(q.v.p*t))&&V_r39comp13(Q(q.v.p*t),[[Q(2*q.v.p*t),''],[Q(t),''],[Q((q.v.p+1)*t),''],[Q(q.v.p),'']]).length===3)); return t?{t}:null; },
  p=>'that is the width of two numbers added one bit a tick by one three-bit adder, lowest bit first, an edge catch keeping the carry for the next tick; each tick lasts '+p.t+' nanoseconds: find how long the sum takes, in nanoseconds',
  (p,x)=>qm(x,Q(p.t)),
  (p,x)=>V_r39comp13(qm(x,Q(p.t)),[[qm(x,Q(2*p.t)),'the bits of both numbers are counted as ticks'],[Q(p.t),'the sum is taken to finish in one tick, as a wide adder’s would'],[qm(qa(x,Q(1)),Q(p.t)),'a tick is added for the carry, which the catch already holds'],[x,'one nanosecond a bit is taken']]));
//@src
S('39·comp13.s_gate','39·comp13','picoseconds','a gate’s delay on a chip',()=>{ const n=pk([10,15,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' reads a chip’s sheet at '+AT()+': each gate has a delay of '+n+' picoseconds.'}; });
S('39·comp13.s_width','39·comp13','bits','numbers in a small logger',()=>{ const n=pk([8,12,16,24,32]), w=pk(WHO); return {v:Q(n),story:w+' finds that a weather logger at '+AT()+' holds its readings as numbers of '+n+' bits.'}; });
