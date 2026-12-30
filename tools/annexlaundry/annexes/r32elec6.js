/* 32·elec6 How Do Samples and Pulses Fit Through a Narrow Band? (electrical, rung 32). Techniques: hold, rate-change, fast-rounding,
   adders-only, band-sampling, clean-instant, undoing. Numbers only from the page: 48,000 to 16,000 samples a second, cut above
   8 kHz, drop by 3; fill in by L puts L − 1 zeros after each sample; 44,100 to 48,000 is 160/147; rounding to a step q leaves a mean
   square of q²/12; sampling K times fast leaves 1/K of it in the band, 3 dB a doubling, 9 dB a doubling fed back; a register needs the
   input's bits plus N log₂ R, and totals wrap past 2ᵇ (21 to 5 in four bits); a band of 20 to 25 MHz sampled in zone 4 needs
   2f_top/n ≤ fₛ ≤ 2f_bottom/(n − 1), 12.5 to 13.3 MHz; the clean pulse needs a band (1 + β)/(2T); an echo e is undone with a gain
   of 1/(1 − e) at half the rate (2 for 0.5, 10 for 0.9) and three taps leave e³ (0.125). Other rates, steps, bits and echoes are cases.
   No link: the hold's droop sinc(fT) needs pi (2/π at half the rate). */
//@nl
const W_r32elec6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r32elec6=(a,b)=>b?G_r32elec6(b,a%b):a;
/* rate-change: from x thousand samples a second to n thousand, fill in by n/gcd */
nl('32·elec6.fill',{cite:'the rate-change technique',mk:()=>({n:pick([8,16,24,32,48])}),
  say:(p,x,nm)=>'a recording at '+nm+' thousand samples a second must be changed to '+p.n+' thousand; the ratio is put in lowest terms, L over M: give L, the number to fill in by',
  f:(x,p)=>{ const a=wh(x); if(!a||a<1||a>200||a===p.n) return null; return Q(p.n/G_r32elec6(a,p.n)); },
  w:(x,p)=>{ const a=wh(x); if(!a) return []; const g=G_r32elec6(a,p.n); return W_r32elec6(Q(p.n/g),[['M, the number to drop by, is given',Q(a/g)],['the ratio is not put in lowest terms',Q(p.n)],['L − 1, the zeros after each sample, is given',Q(p.n/g-1)]]); },
  ln:(x,p,r)=>{ const a=wh(x), g=G_r32elec6(a,p.n); return p.n+'/'+a+' = '+(p.n/g)+'/'+(a/g)+': L = '+r; }});
/* fast-rounding: a rounding step q leaves an error of mean square q²/12 */
nl('32·elec6.round',{cite:'the fast-rounding technique',mk:()=>({}),
  say:(p,x,nm)=>'each sample is rounded to a step of '+nm+', the error spread evenly between minus half a step and half a step; give the mean square of the error',
  f:x=>x.p>0?qd(qm(x,x),Q(12)):null,
  w:x=>W_r32elec6(qd(qm(x,x),Q(12)),[['the step is not squared',qd(x,Q(12))],['the largest error, half a step, is squared',qd(qm(x,x),Q(4))],['the mean square is taken as a third of the step squared, as from 0 to a whole step',qd(qm(x,x),Q(3))]]),
  ln:(x,p,r)=>'('+qs(x)+')² ÷ 12 = '+r});
/* fast-rounding: k doublings of the rate cut the rounding noise in the band by 3 dB each, 9 dB each when the error is fed back */
nl('32·elec6.fold',{cite:'the fast-rounding technique',mk:()=>pick([{d:3,how:'plain'},{d:9,how:'fed back'}]),
  say:(p,x,nm)=>'a recorder samples faster than its band needs by '+nm+' doublings of the rate, its rounding error '+(p.how==='plain'?'left as it falls':'fed back and taken off the next sample')+'; give how many decibels less rounding noise lands in the band',
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&k<=20?Q(p.d*k):null; },
  w:(x,p)=>{ const k=wh(x); return k?W_r32elec6(Q(p.d*k),[[p.d===3?'the feedback rule, 9 dB a doubling, is used':'the plain rule, 3 dB a doubling, is used',Q((12-p.d)*k)],['6 dB a doubling is taken, as for a bit',Q(6*k)],['the doublings are taken as the decibels',x]]):[]; },
  ln:(x,p,r)=>qs(x)+' × '+p.d+' dB = '+r});
/* adders-only: a register needs the input's bits plus N log₂ R */
nl('32·elec6.bits',{cite:'the adders-only technique',mk:()=>{ const r=pick([1,2,3,4,5,6]); return {r,N:pick([1,2,3,4])}; },
  say:(p,x,nm)=>'a chip drops its rate by R = '+Math.pow(2,p.r)+' through '+p.N+' stage'+(p.N===1?'':'s')+' of running totals, on inputs of '+nm+' bits; give the bits each register needs, the input’s bits plus N log₂ R',
  f:(x,p)=>{ const b=wh(x); return b&&b>=1&&b<=64?Q(b+p.N*p.r):null; },
  w:(x,p)=>{ const b=wh(x); return b?W_r32elec6(Q(b+p.N*p.r),[['log₂ R is left out, only N added',Q(b+p.N)],['the stages are left out',Q(b+p.r)],['R itself is added for each stage, not its log',Q(b+p.N*Math.pow(2,p.r))],['the input’s bits are left out',Q(p.N*p.r)]]):[]; },
  ln:(x,p,r)=>qs(x)+' + '+p.N+' × '+p.r+' = '+r});
/* adders-only: a register of b bits keeps the remainder of the running total by 2ᵇ */
nl('32·elec6.wrap',{cite:'the adders-only technique',mk:()=>({b:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a running total reaches '+nm+' in a register of '+p.b+' bits, which keeps only the remainder by 2 to the power '+p.b+'; give what the register holds',
  f:(x,p)=>{ const t=wh(x), m=Math.pow(2,p.b); return t&&t>=m&&t<=999?Q(t%m):null; },
  w:(x,p)=>{ const t=wh(x), m=Math.pow(2,p.b); return t?W_r32elec6(Q(t%m),[['the bits are taken as the size, not 2 to their power',t%p.b===0?null:Q(t%p.b)],['the register is taken to stick at its largest value',Q(m-1)],['one 2ᵇ is taken off, however many times it goes',Q(t-m)],['the remainder by 2ᵇ⁻¹ is given',Q(t%(m/2))]]):[]; },
  ln:(x,p,r)=>qs(x)+' − '+Math.pow(2,p.b)+' × '+Math.floor(wh(x)/Math.pow(2,p.b))+' = '+r});
/* undoing: an echo e is undone with a gain of 1/(1 − e) at half the rate */
nl('32·elec6.lift',{cite:'the undoing technique',mk:()=>({}),
  say:(p,x,nm)=>'a cable adds each pulse again one symbol late, scaled by an echo share of '+nm+', so it multiplies by 1 + e·z⁻¹; give how many times the undoing filter lifts the noise at half the rate, where z⁻¹ = −1',
  f:x=>x.p>0&&qlt(x,Q(1))?qi(qsub(Q(1),x)):null,
  w:x=>W_r32elec6(qi(qsub(Q(1),x)),[['the line’s gain at 0, 1 + e, is divided by',qi(qa(Q(1),x))],['the line’s gain there is given, not one over it',qsub(Q(1),x)],['the echo is taken as the lift',qi(x)]]),
  ln:(x,p,r)=>'1 ÷ (1 − '+qs(x)+') = '+r});
/* undoing: three taps 1 − e z⁻¹ + e² z⁻² leave e³ at three symbols late */
nl('32·elec6.left',{cite:'the undoing technique',mk:()=>pick([{t:2,taps:'1 − e z⁻¹',late:'two'},{t:3,taps:'1 − e z⁻¹ + e² z⁻²',late:'three'}]),
  say:(p,x,nm)=>'a cable adds each pulse again one symbol late, scaled by an echo share e of '+nm+', and an undoing filter keeps the '+p.t+' taps '+p.taps+'; give the size of the leftover echo '+p.late+' symbols late',
  f:(x,p)=>x.p>0&&qlt(x,Q(1))?(p.t===2?qm(x,x):qm(x,qm(x,x))):null,
  w:(x,p)=>{ const r=p.t===2?qm(x,x):qm(x,qm(x,x)); return W_r32elec6(r,[[p.t===2?'the echo itself is taken as the leftover':'the last tap kept, e², is given',p.t===2?x:qm(x,x)],['the leftover is taken as '+p.t+'e',qm(x,Q(p.t))],[p.t===2?'one tap too many is counted, e³':'one tap too few is counted, e²',p.t===2?qm(x,qm(x,x)):qm(x,x)],['the leftover is taken as 1 − e',qsub(Q(1),x)]]); },
  ln:(x,p,r)=>'('+qs(x)+')'+(p.t===2?'²':'³')+' = '+r});
sd('32·elec6.seed','32·elec6','rates, steps and echoes',()=>pick([pick([Q(1,2),Q(1,3),Q(1,4),Q(2,3),Q(3,4),Q(9,10)]),pick([8,12,16,20,22,24,32,44,48]),pick([2,3,4,5,6]),pick([17,21,40,50,75,100])]));
//@st
const OK_r32elec6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const B={volts:[-9,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],seconds:[-9,0]};
  const m=/^([a-z-]+)/.exec(String(u||'')), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    if(nice(v)&&v.q===1&&v.p>99999) return false;
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return nice(v)&&v.p<=60000; };
const V_r32elec6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r32elec6(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r32elec6=(a,b)=>qa(a,qm(b,Q(-1)));
/* rate-change: hertz of the old sample rate to the top a low-pass must keep before dropping by M, the new half rate */
const DW_r32elec6=(x,M)=>V_r32elec6(qd(x,Q(2*M)),'hertz',[[qd(x,Q(M)),'the new rate is given, not its half'],[qd(x,Q(2)),'the old half rate is kept, so the top folds down'],[qd(x,Q(M*M)),'the rate is divided twice by M']]);
T('32·elec6.drop','32·elec6','hertz','hertz','the rate-change technique',
  q=>{ const M=pk([2,3,4,6].filter(M=>OK_r32elec6(qd(q.v,Q(2*M)),'hertz')&&DW_r32elec6(q.v,M).length===3)); return M?{M}:null; },
  p=>'that is the sample rate of a recording, and every '+(p.M===2?'second':p.M===3?'third':p.M+'th')+' sample is to be kept; first a low-pass must cut everything above the new half rate, or the top folds down: find that top, in hertz',
  (p,x)=>qd(x,Q(2*p.M)),
  (p,x)=>DW_r32elec6(x,p.M));
/* band-sampling: hertz of a band's top to the lowest rate in zone n, 2f_top/n, the band W wide still fitting the zone */
const ZW_r32elec6=(x,n)=>V_r32elec6(qd(qm(x,Q(2)),Q(n)),'hertz',[[qm(x,Q(2)),'twice the top is taken, as for a band starting at 0'],[qd(x,Q(n)),'the 2 is left off'],[qd(qm(x,Q(2)),Q(n-1)),'the zone is counted from 0']]);
T('32·elec6.zone','32·elec6','hertz','hertz','the band-sampling technique',
  (q,c)=>{ const o=[]; for(const n of [2,3,4,5]) for(const k of [Q(1,5),Q(1,4),Q(1,10)]){ const W=qm(q.v,k), bot=SUB_r32elec6(q.v,W), lo=qd(qm(q.v,Q(2)),Q(n)), hi=qd(qm(bot,Q(2)),Q(n-1)); if(qf(lo)<=qf(hi)&&OK_r32elec6(W,'hertz')&&OK_r32elec6(bot,'hertz')&&OK_r32elec6(lo,'hertz')&&ZW_r32elec6(q.v,n).length===3) o.push({n,W,bot}); } return o.length?pk(o):null; },
  p=>'that is the top of a narrow band that runs down to '+qs(p.bot)+' Hz, '+qs(p.W)+' Hz wide with nothing below it; it is sampled slowly so that it sits wholly in half-rate zone '+p.n+', where 2f_top/n ≤ fₛ ≤ 2f_bottom/(n − 1): find the lowest such rate, in hertz',
  (p,x)=>qd(qm(x,Q(2)),Q(p.n)),
  (p,x)=>ZW_r32elec6(x,p.n));
/* clean-instant: microseconds between symbols to the band a clean pulse needs, (1 + β)/(2T) */
const BB_r32elec6=[[Q(1,4),'a quarter'],[Q(1,2),'a half'],[Q(1),'the whole']];
const CW_r32elec6=(x,b)=>V_r32elec6(qd(qm(Q(1000000),qa(Q(1),b)),qm(x,Q(2))),'hertz',[[qd(Q(500000),x),'the share β is left out, the bare box'],[qd(qm(Q(1000000),qa(Q(1),b)),x),'the band is taken as both sides of 0'],[qd(qm(Q(1000000),b),qm(x,Q(2))),'only the extra share is counted']]);
T('32·elec6.pulse','32·elec6','microseconds','hertz','the clean-instant technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const o=BB_r32elec6.filter(([b])=>OK_r32elec6(qd(qm(Q(1000000),qa(Q(1),b)),qm(q.v,Q(2))),'hertz')&&CW_r32elec6(q.v,b).length===3); const k=o.length?pk(o):null; return k?{b:k[0],n:k[1]}:null; },
  p=>'that is the time T between symbols sent down a line; a pulse that vanishes at every other symbol instant needs a band of 1/(2T), and its edge is widened by '+p.n+' of that, a share β = '+qs(p.b)+', so its tails fall fast: find the band the pulse fills, (1 + β)/(2T), in hertz',
  (p,x)=>qd(qm(Q(1000000),qa(Q(1),p.b)),qm(x,Q(2))),
  (p,x)=>CW_r32elec6(x,p.b));
//@src
S('32·elec6.s_rate','32·elec6','hertz','a recorder’s sample rate',()=>{ const n=pk([16000,24000,32000,48000,96000]), w=pk(WHO); return {v:Q(n),story:w+' sets a recorder at '+AT()+' to take '+n.toLocaleString('en-US')+' samples a second.'}; });
S('32·elec6.s_band','32·elec6','hertz','the top of a narrow band',()=>{ const n=pk([20,25,40,50,100]), w=pk(WHO); return {v:Q(n*1000000),story:w+' squeezes a radio signal at '+AT()+' into a narrow band whose top is '+n+' MHz.'}; });
S('32·elec6.s_sym','32·elec6','microseconds','symbols on a cable',()=>{ const n=pk([1,2,4,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' sends bits down a long cable at '+AT()+', one symbol every '+n+' microsecond'+(n===1?'':'s')+'.'}; });
