/* 32·phys6 What Can You Learn From How a Signal Matches Itself? (physics, rung 32). Techniques: pace-picker, echo-delay, self-match,
   click-match, spread-share. Numbers only from the page: A = 2√(X² + Y²); a band about 1/T wide; noise falls as 1/√N over N stretches;
   M = fRv²/G; G(0) = 1/N, G(τ) = (1/N)/(1 + τ/τ_D), τ_D = w²/(4D) (50 μs); extra pairs |γ|², γ = 0 at B = 1.22λ/θ;
   spread share Q = (s² − n̄)/n̄, laser s² = n̄, lamp s² = n̄ + n̄². Made-up teaching numbers are said as cases.
   No link: the echo-delay's R = cτ and the masses run far past what a card can show, so only the mass ratio is linked. */
//@nl
const W_r32phys6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r32phys6=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const RT_r32phys6=n=>{ if(!(n>0)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* pace-picker: N independent stretches averaged, the noise falls against the glow by √N */
nl('32·phys6.root',{cite:'the pace-picker technique',mk:()=>({}),
  say:(p,x,nm)=>'a pace-picker’s output is averaged over '+nm+' independent stretches, so the glow adds in step every time and the noise only by its spread; give how many times the noise falls against the glow',
  f:x=>{ const n=wh(x), r=RT_r32phys6(n); return n&&n>=4&&n<=900&&r?Q(r):null; },
  w:x=>{ const n=wh(x), r=RT_r32phys6(n); return r?W_r32phys6(Q(r),[['the noise is taken to fall as one over the number of stretches',Q(n)],['twice the averaging is taken to halve the noise',Q(n,2)],['the root is doubled, as the size is in 2√(X² + Y²)',Q(2*r)],['the noise is taken to fall as the square of the stretches',n*n<=999?Q(n*n):null],['one more is counted for the first stretch',Q(r+1)]]):[]; },
  ln:(x,p,r)=>'noise falls as 1/√N: √'+qs(x)+' = '+r});
/* pace-picker: the size from the two averages, A = 2√(X² + Y²), with Y a set share of X that makes the root exact */
const TRI_r32phys6=[[Q(3,4),Q(5,4)],[Q(4,3),Q(5,3)],[Q(5,12),Q(13,12)],[Q(12,5),Q(13,5)],[Q(8,15),Q(17,15)]];
nl('32·phys6.size',{cite:'the pace-picker technique',mk:()=>{ const t=pick(TRI_r32phys6); return {r:t[0],c:t[1]}; },
  say:(p,x,nm)=>'a pace-picker’s average with the reference sine is '+nm+', and its average with the sine a quarter turn later is '+qs(p.r)+' times that; give the signal’s size, 2√(X² + Y²)',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(qm(x,p.c),Q(2)); return OK_r32phys6(r)?r:null; },
  w:(x,p)=>W_r32phys6(qm(qm(x,p.c),Q(2)),[['the two averages are added, not squared and rooted',qm(qm(x,qa(Q(1),p.r)),Q(2))],['the 2 is left off',qm(x,p.c)],['one product alone is taken as giving the size',qm(x,Q(2))],['the quarter-turn average is left out',x]]),
  ln:(x,p,r)=>'2√(X² + Y²) = 2 · '+qs(x)+' · √(1 + ('+qs(p.r)+')²) = 2 · '+qs(x)+' · '+qs(p.c)+' = '+r});
/* echo-delay: M = fRv²/G, R = cτ, v from the line's width, so the mass goes as the delay times the width squared */
nl('32·phys6.mass',{cite:'the echo-delay technique',mk:()=>({k:pick([Q(2),Q(3),Q(1,2)])}),
  say:(p,x,nm)=>'a second galaxy’s echo peaks '+nm+' times as late as a first one’s, and its line is '+qs(p.k)+' times as wide in colour, so its gas moves that many times as fast; with the same shape factor, give how many times the first mass it holds',
  f:(x,p)=>{ if(!(x.p>0)) return null; const k=p.k, r=qm(x,qm(k,k)); return OK_r32phys6(r)?r:null; },
  w:(x,p)=>{ const k=p.k; return W_r32phys6(qm(x,qm(k,k)),[['the speed is not squared',qm(x,k)],['the delay is squared and the speed not',qm(qm(x,x),k)],['the two are added',qa(x,qm(k,k))],['the delay is left out',qm(k,k)]]); },
  ln:(x,p,r)=>'M goes as R v²: '+qs(x)+' · ('+qs(p.k)+')² = '+r});
/* self-match: the start is one over the number glowing, so the number is one over the start */
nl('32·phys6.count',{cite:'the self-match technique',mk:()=>({}),
  say:(p,x,nm)=>'the self-match of a flickering glow starts at '+nm+' at no slide; give the number of glowing molecules in the spot',
  f:x=>x&&x.p===1&&x.q>=2&&x.q<=500?Q(x.q):null,
  w:x=>x&&x.p===1?W_r32phys6(Q(x.q),[['a high start is read as many, so the start itself is given',x],['the start is taken as one over the count squared',Q(RT_r32phys6(x.q)||0)],['the start is taken as one over the count plus one',Q(x.q-1)],['the start is taken as two over the count',Q(2*x.q)]]):[],
  ln:(x,p,r)=>'G(0) = 1/N, so N = 1 ÷ '+qs(x)+' = '+r});
nl('32·phys6.start',{cite:'the self-match technique',mk:()=>({}),
  say:(p,x,nm)=>'a lit spot holds '+nm+' glowing molecules on average, a rare count; give the self-match of its flicker at no slide',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(1,n):null; },
  w:x=>{ const n=wh(x); return n?W_r32phys6(Q(1,n),[['the self-match is taken to grow with the count',Q(n)],['the self-match at the fade time, half the start, is given',Q(1,2*n)],['the count is squared below',Q(1,n*n)],['one more is counted for the glow’s own average',Q(1,n+1)],['the spread squared over the average is read, not over the average squared',Q(1)]]):[]; },
  ln:(x,p,r)=>'G(0) = N/N² = 1/'+qs(x)+' = '+r});
/* self-match: at a slide of m fade times the self-match is the start over 1 + m */
nl('32·phys6.fadeto',{cite:'the self-match technique',mk:()=>({m:pick([Q(1),Q(2),Q(3),Q(1,2)])}),
  say:(p,x,nm)=>'the self-match of a glow crossing a flat spot starts at '+nm+'; give its value at a slide of '+qs(p.m)+' fade time'+(p.m.q===1&&p.m.p>1?'s':'')+', the start over 1 + τ/τ_D',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,qa(Q(1),p.m)); return OK_r32phys6(r)?r:null; },
  w:(x,p)=>{ const m=p.m; return W_r32phys6(qd(x,qa(Q(1),m)),[['the 1 is left out, so the start is divided by τ/τ_D alone',qd(x,m)],['the start is multiplied by 1 + τ/τ_D',qm(x,qa(Q(1),m))],['the self-match is taken to stay at its start',x],['the slide is taken off the start',qsub(x,m)]]); },
  ln:(x,p,r)=>'G(τ) = G(0) ÷ (1 + '+qs(p.m)+') = '+qs(x)+' ÷ '+qs(qa(Q(1),p.m))+' = '+r});
/* click-match: the extra share of pairs is |γ|² */
nl('32·phys6.extra',{cite:'the click-match technique',mk:()=>({}),
  say:(p,x,nm)=>'two telescopes this far apart would see a band contrast of '+nm+'; give the extra share of pairs a click-match pair counts over chance',
  f:x=>x&&x.p>0&&x.p<x.q&&x.q<=3?qm(x,x):null,
  w:x=>W_r32phys6(qm(x,x),[['the band contrast is not squared',x],['the pairs over chance, 1 + |γ|², are given',qa(Q(1),qm(x,x))],['the contrast is doubled, not squared',qm(x,Q(2))],['the share left after the extra is given',qsub(Q(1),qm(x,x))]]),
  ln:(x,p,r)=>'extra share = |γ|² = ('+qs(x)+')² = '+r});
/* click-match: the distance at which the extra dies is 1.22λ/θ, so a star k times as wide in angle loses it k times sooner */
nl('32·phys6.apart',{cite:'the click-match technique',mk:()=>({k:pick([2,3,4]),w:pick([0,1])}),
  say:(p,x,nm)=>'a click-match pair’s extra pairs die away when its mirrors are '+nm+' m apart; give the distance for a star '+(p.w?p.k+' times as wide':'1/'+p.k+' as wide')+' in angle, read in the same colour',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=p.w?qd(x,Q(p.k)):qm(x,Q(p.k)); return OK_r32phys6(r)?r:null; },
  w:(x,p)=>{ const r=p.w?qd(x,Q(p.k)):qm(x,Q(p.k)), o=p.w?qm(x,Q(p.k)):qd(x,Q(p.k)); return W_r32phys6(r,[['the distance is taken to grow with the angle',o],['the distance is taken to go as the angle squared',p.w?qd(x,Q(p.k*p.k)):qm(x,Q(p.k*p.k))],['the distance is taken to depend on the colour only',x]]); },
  ln:(x,p,r)=>'B = 1.22λ/θ: '+qs(x)+(p.w?' ÷ ':' × ')+p.k+' = '+r});
/* spread-share: a lamp read faster than its matching time has spread squared n̄ + n̄² */
nl('32·phys6.lamp',{cite:'the spread-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a lamp read in windows shorter than its matching time gives '+nm+' clicks a window on average; give the spread squared of its counts',
  f:x=>{ const n=wh(x); return n&&n<=30?Q(n+n*n):null; },
  w:x=>{ const n=wh(x); return n?W_r32phys6(Q(n+n*n),[['the lamp is counted as a steady laser, a rare count',Q(n)],['only the swelling rate’s spread is kept',Q(n*n)],['the rare count’s spread is doubled',Q(2*n)]]):[]; },
  ln:(x,p,r)=>'s² = n̄ + n̄² = '+qs(x)+' + '+qs(x)+'² = '+r});
/* spread-share: Q = (s² − n̄)/n̄ */
nl('32·phys6.share',{cite:'the spread-share technique',mk:()=>({n:pick([2,3,4,5,6,8,10])}),
  say:(p,x,nm)=>'click counts in short windows average '+p.n+' and their spread squared is '+nm+'; give the spread share, the spread squared less the average, over the average',
  f:(x,p)=>{ if(!qlt(Q(p.n),x)) return null; const r=qd(qsub(x,Q(p.n)),Q(p.n)); return OK_r32phys6(r)?r:null; },
  w:(x,p)=>W_r32phys6(qd(qsub(x,Q(p.n)),Q(p.n)),[['the average is not taken off',qd(x,Q(p.n))],['the difference is not divided',qsub(x,Q(p.n))],['the difference is divided by the average squared',qd(qsub(x,Q(p.n)),Q(p.n*p.n))]]),
  ln:(x,p,r)=>'Q = ('+qs(x)+' − '+p.n+') ÷ '+p.n+' = '+r});
sd('32·phys6.seed','32·phys6','counts, stretches and starts of a self-match',()=>pick([pick([9,16,25,36,49,64,100]),pick([Q(1,2),Q(1,3),Q(1,4),Q(1,5),Q(1,10),Q(2,3)]),pick([2,3,4,5,6]),pick([8,12,18,20,30])]));
//@st
const DV_r32phys6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)||!isFinite(v.p/v.q)) return false; const B={metres:[-9,3],seconds:[-9,0],hertz:[0,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r32phys6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!DV_r32phys6(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* self-match: a fade time to the fade time for a spot k times as wide, τ_D = w²/(4D) */
const FD_r32phys6=(x,k)=>V_r32phys6(qm(x,qm(k,k)),'microseconds',[[qm(x,k),'the fade time is taken to grow as the width, not its square'],[qd(x,qm(k,k)),'a wider spot is taken to fade faster'],[qm(x,qm(k,qm(k,k))),'the width is cubed, as for a spot deep as well as wide']]);
T('32·phys6.fade','32·phys6','microseconds','microseconds','the self-match technique',
  q=>{ const k=pk([Q(2),Q(3),Q(1,2)].filter(k=>DV_r32phys6(qm(q.v,qm(k,k)),'microseconds')&&FD_r32phys6(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is the time the self-match of a glowing spot takes to fade, about the time w²/(4D) the wandering molecules take to cross it; for the same molecules in a spot '+qs(p.k)+' times as wide, find the new fade time in microseconds',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>FD_r32phys6(x,p.k));
/* pace-picker: an averaging time to the width of the band passed, about one over the time */
const BD_r32phys6=x=>V_r32phys6(qd(Q(1),x),'hertz',[[qd(Q(2),x),'the band is counted twice, once each side of the reference'],[qd(Q(1,2),x),'only one side of the band is counted'],[qd(Q(1000),x),'the seconds are taken as milliseconds']]);
T('32·phys6.band','32·phys6','seconds','hertz','the pace-picker technique',
  (q,c)=>{ const v=qd(Q(1),q.v); return DV_r32phys6(v,'hertz')&&BD_r32phys6(q.v).length===3?{}:null; },
  ()=>'that is how long a pace-picker averages each product of the signal with its reference sine; averaging over a time T passes a band about 1/T wide around the reference’s pace and cuts what lies further off: find the width of the band in hertz',
  (p,x)=>qd(Q(1),x),
  (p,x)=>BD_r32phys6(x));
//@src
S('32·phys6.s_fade','32·phys6','microseconds','a self-match fading',()=>{ const n=pk([20,40,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' lights a tiny spot in a weak dye solution at '+AT()+', and its self-match fades in '+n+' microseconds.'}; });
S('32·phys6.s_avg','32·phys6','seconds','a pace-picker’s averaging time',()=>{ const c=pk([[Q(1,10),'0.1'],[Q(1,5),'0.2'],[Q(1,2),'0.5'],[Q(1),'1'],[Q(1,4),'0.25']]), w=pk(WHO); return {v:c[0],story:w+' sets a pace-picker at '+AT()+' to average each product over '+c[1]+' second'+(c[1]==='1'?'':'s')+'.'}; });
