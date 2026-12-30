/* 32·comp2 How Is a Fast Transform Built for Any Length? (computing, rung 32). Techniques: bit-flip, factor, prime-clock, sweep,
   turnings-through, lattice-sampling, strip.
   Numbers from the page: on 2ᵏ samples, index j goes to the place whose k bits are j's reversed (0, 4, 2, 6, 1, 5, 3, 7); a length of
   many small factors costs about N times the sum of its factors; for N₁N₂ with no shared divisor, input (j₁, j₂) at N₂j₁ + N₁j₂ less a
   multiple of N (5j₁ + 3j₂ for fifteen); the powers of 2 by 5 run 1, 2, 4, 3; pad the sweep's blend to a power of two at least 2N − 1
   (7 to 16); c₀ the average of the readings (12.5 from 8, 12, 16, 14); a square grid needs (2B)² samples a square millimetre;
   the strips do about nm(n + m) terms instead of n²m². Lengths, readings and limits other than the page's are cases.
   No stations: the amounts are counts of samples, places and terms; the greenhouse readings are only the page's worked example.
   Number links throughout. No link: the slanted grid's √3/2 is not rational. */
//@nl
const W_r32comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r32comp2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const REV_r32comp2=(j,k)=>{ let r=0; for(let i=0;i<k;i++) if((j>>i)&1) r|=1<<(k-1-i); return r; };
const PF_r32comp2=n=>{ const o=[]; let m=n; for(let d=2;d*d<=m;d++) while(m%d===0){ o.push(d); m/=d; } if(m>1) o.push(m); return o; };
/* bit-flip: on 2ᵏ samples the sample of index j goes to the place whose k bits are those of j reversed */
nl('32·comp2.flip',{cite:'the bit-flip technique',mk:()=>({k:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a halving transform runs in one list of '+Math.pow(2,p.k)+' samples, places numbered from 0; give the place where the sample of index '+nm+' must stand before the joins',
  f:(x,p)=>{ const j=wh(x); return j&&j>=1&&j<Math.pow(2,p.k)?Q(REV_r32comp2(j,p.k)):null; },
  w:(x,p)=>{ const j=wh(x); if(!j) return []; const b=j.toString(2).length; return W_r32comp2(Q(REV_r32comp2(j,p.k)),[['the decimal digits are reversed',parseInt(String(j).split('').reverse().join(''),10)],['only the bits up to the leading 1 are reversed',REV_r32comp2(j,b)],['every bit is flipped instead of the order reversed',Math.pow(2,p.k)-1-j],['the sample is left in its own place',j]]); },
  ln:(x,p,r)=>{ const j=wh(x); return qs(x)+' = '+j.toString(2).padStart(p.k,'0')+' in '+p.k+' bits, reversed '+REV_r32comp2(j,p.k).toString(2).padStart(p.k,'0')+' = '+r; }});
/* factor: a length of many small factors costs about N times the sum of its prime factors */
nl('32·comp2.cost',{cite:'the factor technique',mk:()=>({}),
  say:(p,x,nm)=>'a transform of length '+nm+' is split again and again by its prime factors; give its cost, about the length times the sum of its prime factors, each counted as often as it divides',
  f:x=>{ const n=wh(x); if(!n||n<4||n>200) return null; const f=PF_r32comp2(n); return f.length<2?null:Q(n*f.reduce((a,b)=>a+b,0)); },
  w:x=>{ const n=wh(x); if(!n) return []; const f=PF_r32comp2(n), s=f.reduce((a,b)=>a+b,0), d=[...new Set(f)].reduce((a,b)=>a+b,0); return W_r32comp2(Q(n*s),[['the plain sum is costed, length times length',n*n],['each repeated factor is counted once',n*d],['the factors are counted, not added',n*f.length],['the factors are multiplied, giving the length again',n]]); },
  ln:(x,p,r)=>{ const f=PF_r32comp2(wh(x)); return qs(x)+' = '+f.join(' · ')+': '+qs(x)+' · ('+f.join(' + ')+') = '+r; }});
/* factor: with N₁, N₂ sharing no divisor, input (j₁, j₂) is sample N₂j₁ + N₁j₂ less a multiple of N₁N₂ */
nl('32·comp2.place',{cite:'the factor technique',mk:()=>{ const c=pick([[3,5],[2,3],[3,4],[4,5],[2,5],[3,7],[4,7]]); return {a:c[0],b:c[1],j2:rint(0,c[1]-1)}; },
  say:(p,x,nm)=>'a transform of length '+(p.a*p.b)+' is laid out as a true grid of '+p.a+' rows by '+p.b+' columns; give the index of the sample read into row '+nm+', column '+p.j2+', counting rows and columns from 0',
  f:(x,p)=>{ const j1=wh(x); if(!j1||j1>=p.a) return null; const v=(p.b*j1+p.a*p.j2)%(p.a*p.b); return v>0?Q(v):null; },
  w:(x,p)=>{ const j1=wh(x); return j1?W_r32comp2(Q((p.b*j1+p.a*p.j2)%(p.a*p.b)),[['the multiple of '+(p.a*p.b)+' is not taken off',p.b*j1+p.a*p.j2],['the samples are read in row by row',p.b*j1+p.j2],['the row and column factors are swapped',(p.a*j1+p.b*p.j2)%(p.a*p.b)]]):[]; },
  ln:(x,p,r)=>p.b+' · '+qs(x)+' + '+p.a+' · '+p.j2+' less a multiple of '+(p.a*p.b)+' = '+r});
/* prime-clock: places renumbered by the powers of g, reduced by the prime p */
nl('32·comp2.clock',{cite:'the prime-clock technique',mk:()=>pick([{p:5,g:2},{p:7,g:3},{p:11,g:2},{p:13,g:2},{p:17,g:3}]),
  say:(p,x,nm)=>'a transform of prime length '+p.p+' renumbers its places by the powers of '+p.g+', each reduced by its remainder on division by '+p.p+'; give the place numbered '+p.g+' to the power '+nm,
  f:(x,p)=>{ const a=wh(x); if(!a||a>60) return null; let v=1; for(let i=0;i<a;i++) v=v*p.g%p.p; return Q(v); },
  w:(x,p)=>{ const a=wh(x); if(!a) return []; let v=1; for(let i=0;i<a;i++) v=v*p.g%p.p; return W_r32comp2(Q(v),[['the power is taken as a multiple, '+p.g+' times '+a,(p.g*a)%p.p],['the power is not reduced',a<=9&&Math.pow(p.g,a)<=999?Math.pow(p.g,a):null],['the exponent itself is reduced',a%p.p],['one power too many is taken',v*p.g%p.p]]); },
  ln:(x,p,r)=>p.g+' to the power '+qs(x)+', less multiples of '+p.p+' = '+r});
/* sweep: pad the straight blend to a power of two at least 2N − 1 */
nl('32·comp2.pad',{cite:'the sweep technique',mk:()=>({}),
  say:(p,x,nm)=>'a transform of length '+nm+' is turned into a straight blend against a sweep, done as a clock blend by a machine that only does powers of two; give the length it is padded to',
  f:x=>{ const n=wh(x); if(!n||n<3||n>400) return null; let m=1; while(m<2*n-1) m*=2; return Q(m); },
  w:x=>{ const n=wh(x); if(!n) return []; let m=1; while(m<2*n-1) m*=2; let m1=1; while(m1<n) m1*=2; return W_r32comp2(Q(m),[['it is padded only to a power of two at least the length',m1],['the blend’s length is used without rounding up to a power of two',2*n-1],['the next power of two above is taken',2*m],['the length is just doubled',2*n]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' − 1 = '+(2*wh(x)-1)+', the next power of two = '+r});
/* turnings-through: the speed-0 coefficient is the transform's first entry over N, the average of the readings */
nl('32·comp2.mean',{cite:'the turnings-through technique',mk:()=>({r:[rint(1,20),rint(1,20),rint(1,20)]}),
  say:(p,x,nm)=>'four readings equally spaced through one repeat are '+nm+', '+p.r[0]+', '+p.r[1]+' and '+p.r[2]+'; give the speed-0 coefficient of the sum of turnings through them',
  f:(x,p)=>x.p>0?G_r32comp2(qd(qa(x,Q(p.r[0]+p.r[1]+p.r[2])),Q(4))):null,
  w:(x,p)=>{ const s=qa(x,Q(p.r[0]+p.r[1]+p.r[2])); return W_r32comp2(qd(s,Q(4)),[['the transform is not divided by N',s],['the first reading is taken as the coefficient',x],['the sum is divided by three',qd(s,Q(3))],['the readings are taken with alternating signs, as for the top speed',qd(qa(qa(x,Q(p.r[1])),qn(Q(p.r[0]+p.r[2]))),Q(4))]]); },
  ln:(x,p,r)=>'('+qs(x)+' + '+p.r.join(' + ')+') ÷ 4 = '+r});
/* lattice-sampling: detail up to B cycles a millimetre on a square grid needs (2B)² samples a square millimetre */
nl('32·comp2.dots',{cite:'the lattice-sampling technique',mk:()=>({}),
  say:(p,x,nm)=>'a lens passes no detail finer than '+nm+' cycles a millimetre in any direction, and the sensor’s dots stand on a square grid; give the fewest dots a square millimetre that catch it without disguise',
  f:x=>x.p>0?G_r32comp2(qm(Q(4),qm(x,x))):null,
  w:x=>W_r32comp2(qm(Q(4),qm(x,x)),[['the grid is counted along one axis only',qm(Q(2),x)],['the 2 is dropped before squaring',qm(x,x)],['the 2 is not squared',qm(Q(2),qm(x,x))]]),
  ln:(x,p,r)=>'(2 · '+qs(x)+')² = '+r});
/* strip: n by n places with m by m terms take about nm(n + m) terms instead of n²m², nm/(n + m) times fewer */
nl('32·comp2.strips',{cite:'the strip technique',mk:()=>({n:pick([60,12,20,24,30,6])}),
  say:(p,x,nm)=>'a two-way sum of '+nm+' by '+nm+' terms is wanted at '+p.n+' by '+p.n+' places; give how many times fewer terms it takes when separated into one-way sums, about nm(n + m) against n²m²',
  f:(x,p)=>{ const m=wh(x); return m&&m>=2&&m<=60?G_r32comp2(Q(p.n*m,p.n+m)):null; },
  w:(x,p)=>{ const m=wh(x); return m?W_r32comp2(Q(p.n*m,p.n+m),[['the work is taken to fall by the terms each way',m],['the places each way are divided by the terms each way',Q(p.n,m)],['the plain count is taken over the sum of the sides',Q(p.n*p.n*m*m,p.n+m)],['the two stages are taken to cost nothing',p.n*m]]):[]; },
  ln:(x,p,r)=>p.n+' · '+qs(x)+' ÷ ('+p.n+' + '+qs(x)+') = '+r});
sd('32·comp2.counts','32·comp2','lengths, indices and readings',()=>pick([pick([6,12,15,18,20,30,60]),pick([1,2,3,4,5,6,7,11]),pick([7,9,10,13,17,25]),pick([8,12,14,16,Q(1,2),Q(3,2)])]));
