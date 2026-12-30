/* 32·elec5 How Do You Predict and Cancel Distortion? (electrical, rung 32). Techniques: flattening, swing-gain, harmonic-match,
   memory-blend, bend-back, split-arrow. Numbers only from the page: a band B spreads its cubed products over 3B; the spill falls 3 dB
   per dB of drive, 2 dB against the signal; three equal lags reach a half turn where |G| = 1/8, so a steady swing needs N(A) = 8;
   the oscillator's third harmonic is a share ε/8 of the first; under coin input avg y xₖxₖ₋₁ = 2h₂(0,1), and with spread σ² the
   output times the input j back averages σ²h₁(j); the bend-back c = −a₃/a₁ (0.2 for y = x − 0.2x³), leaving a fifth-order term 3a²
   (0.12); two fixed arrows give A = 2 cos φ and a resistor burns sin²φ = 1 − A²/4. Four lags (half turn at ω = 1, |G| = 1/4;
   six lags give 64/27, too fine a fraction, so only three and four are linked) and other sizes are cases.
   No link: the 1 dB point and the 9.6 dB gap to the intercept need logs that are not exact; the swing's size 4d/(πA) needs pi. */
//@nl
const W_r32elec5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* swing-gain: n equal lags 1/(1 + s)ⁿ reach a half turn where |G| is 1/8, 1/4 or 27/64; the swing gain needed is one over that */
const LG_r32elec5={3:Q(1,8),4:Q(1,4)};
nl('32·elec5.lags',{cite:'the swing-gain technique',mk:()=>({}),
  say:(p,x,nm)=>'a switched loop runs through '+nm+' equal lags, G(s) = 1/(1 + s) to that power, and holds a steady swing at the pace where G turns a half turn; give the swing gain N(A) the switch must have there, so that N(A)|G| = 1',
  f:x=>{ const n=wh(x); return n&&LG_r32elec5[n]?qi(LG_r32elec5[n]):null; },
  w:x=>{ const n=wh(x); if(!n||!LG_r32elec5[n]) return []; const g=LG_r32elec5[n]; return W_r32elec5(qi(g),[['|G| itself is given, not one over it',g],['the count of lags is taken as the gain',x],['the pace of the half turn is taken as 1 for three lags too, (√2)³ read as 2 × 2',n===3?Q(4):Q(2)],['the lags are taken to add, not multiply',Q(2*n)]]); },
  ln:(x,p,r)=>'|G| at the half turn = '+qs(LG_r32elec5[wh(x)])+', so N = 1 ÷ '+qs(LG_r32elec5[wh(x)])+' = '+r});
/* harmonic-match: v'' − ε(1 − v²)v' + v = 0 settles at size 2 with a third harmonic a share ε/8 of the first */
nl('32·elec5.third',{cite:'the harmonic-match technique',mk:()=>({}),
  say:(p,x,nm)=>'an oscillator obeys v″ − ε(1 − v²)v′ + v = 0 with ε = '+nm+'; its swing settles at size 2 and matching the sin 3t term gives B = −ε/4; give the third harmonic’s size as a share of the first',
  f:x=>x.p>0&&!qlt(Q(1),x)?qd(x,Q(8)):null,
  w:x=>W_r32elec5(qd(x,Q(8)),[['B itself is given, not its share of the size 2',qd(x,Q(4))],['the 8 of −8B is left out',qd(x,Q(2))],['the share is taken as ε/9, as if 3² were used for (3t)″ + 3t',qd(x,Q(9))]]),
  ln:(x,p,r)=>'|B| ÷ 2 = ('+qs(x)+' ÷ 4) ÷ 2 = '+r});
/* memory-blend: under coin input the average of y xₖ xₖ₋₁ is 2h₂(0,1) */
nl('32·elec5.pair',{cite:'the memory-blend technique',mk:()=>({}),
  say:(p,x,nm)=>'a speaker is driven by coin input, each sample +1 or −1, and its output times the input now and one sample back averages '+nm+'; give the memory-blend entry h₂(0,1)',
  f:x=>x.p>0?qd(x,Q(2)):null,
  w:x=>W_r32elec5(qd(x,Q(2)),[['the average is taken as the entry, forgetting h₂(1,0)',x],['the average is doubled, not halved',qm(x,Q(2))],['the pair is split into four',qd(x,Q(4))]]),
  ln:(x,p,r)=>'h₂(0,1) = '+qs(x)+' ÷ 2 = '+r});
/* memory-blend: with input of spread σ², the output times the input j back averages σ²h₁(j) */
nl('32·elec5.spread',{cite:'the memory-blend technique',mk:()=>({s:pick([2,3,4,9])}),
  say:(p,x,nm)=>'a bent system is driven by independent random input of spread σ² = '+p.s+', and its output times the input one sample back averages '+nm+'; give the memory-blend entry h₁(1)',
  f:(x,p)=>x.p>0?qd(x,Q(p.s)):null,
  w:(x,p)=>W_r32elec5(qd(x,Q(p.s)),[['the average is multiplied by the spread',qm(x,Q(p.s))],['the average is taken as the entry, as for coin input',x],['the average is divided by the spread squared, as for a pair',qd(x,Q(p.s*p.s))]]),
  ln:(x,p,r)=>'h₁(1) = '+qs(x)+' ÷ '+p.s+' = '+r});
/* bend-back: an amplifier a₁x − a x³ is undone to first order by u + c u³ with c = a/a₁ */
nl('32·elec5.bend',{cite:'the bend-back technique',mk:()=>({a1:pick([2,3,4,5,10])}),
  say:(p,x,nm)=>'an amplifier gives y = '+p.a1+'x − a x³ with a = '+nm+'; give the c for a part u + c u³ put before it that kills the cubed term',
  f:(x,p)=>x.p>0?qd(x,Q(p.a1)):null,
  w:(x,p)=>W_r32elec5(qd(x,Q(p.a1)),[['the first-order gain is left out, c = a',x],['a is multiplied by the gain',qm(x,Q(p.a1))],['the gain is divided by a',qd(Q(p.a1),x)]]),
  ln:(x,p,r)=>'c = a ÷ a₁ = '+qs(x)+' ÷ '+p.a1+' = '+r});
/* bend-back: with c = a (gain 1) the fifth-order term left is 3a² */
nl('32·elec5.fifth',{cite:'the bend-back technique',mk:()=>({}),
  say:(p,x,nm)=>'an amplifier y = x − a x³ with a = '+nm+' is fed through u + a u³, which kills the cubed term; give the size of the u⁵ term that is left',
  f:x=>x.p>0?qm(Q(3),qm(x,x)):null,
  w:x=>W_r32elec5(qm(Q(3),qm(x,x)),[['the 3 from cubing the sum is left out',qm(x,x)],['a is not squared',qm(Q(3),x)],['only the cube of the first part is kept',qm(x,qm(x,x))]]),
  ln:(x,p,r)=>'3a·c = 3 × ('+qs(x)+')² = '+r});
/* split-arrow: two arrows of size 1 turned ±φ add to A = 2 cos φ; a resistor joint burns sin²φ = 1 − A²/4 */
nl('32·elec5.burn',{cite:'the split-arrow technique',mk:()=>({}),
  say:(p,x,nm)=>'a signal of size '+nm+' is sent as two arrows of size 1 turned ±φ, so that 2 cos φ is the size, and the two are added through a joint with a resistor; give the share sin²φ of the power the resistor burns',
  f:x=>x.p>0&&qlt(x,Q(2))?qsub(Q(1),qd(qm(x,x),Q(4))):null,
  w:x=>W_r32elec5(qsub(Q(1),qd(qm(x,x),Q(4))),[['cos²φ, the share kept, is given',qd(qm(x,x),Q(4))],['the size is not squared',qsub(Q(1),qd(x,Q(2)))],['the 2 is left off the size, A = cos φ',qsub(Q(1),qm(x,x))]]),
  ln:(x,p,r)=>'1 − ('+qs(x)+' ÷ 2)² = '+r});
sd('32·elec5.seed','32·elec5','lags, sizes and averages',()=>pick([pick([3,4,6]),pick([Q(1,2),Q(1,5),Q(2,5),Q(1,10),Q(3,2),1]),pick([2,4,6,8,10])]));
//@st
const OK_r32elec5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const B={volts:[-9,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],seconds:[-9,0]};
  const m=/^([a-z-]+)/.exec(String(u||'')), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    if(nice(v)&&v.q===1&&v.p>99999) return false;
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return nice(v)&&v.p<=60000; };
const V_r32elec5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r32elec5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* flattening: hertz of a busy band's width to the width its cubed products fill, 3B */
const BW_r32elec5=x=>V_r32elec5(qm(x,Q(3)),'hertz',[[qm(x,Q(2)),'the spill is counted on one side only'],[x,'the products are taken to stay inside the band'],[qm(x,Q(5)),'fifth-order products are counted, not cubed ones']]);
T('32·elec5.spill','32·elec5','hertz','hertz','the flattening technique',
  q=>OK_r32elec5(qm(q.v,Q(3)),'hertz')&&BW_r32elec5(q.v).length===3?{}:null,
  ()=>'that is the width of a busy signal’s band fed through an amplifier that flattens as a₁x + a₃x³; every three of its paces make a cubed product at f₁ + f₂ − f₃, spilling a band as wide again onto each side: find the width the products fill, in hertz',
  (p,x)=>qm(x,Q(3)),
  (p,x)=>BW_r32elec5(x));
/* flattening: decibels of drive backed off to decibels the spill falls against the wanted signal, 3 − 1 = 2 a decibel */
const DW_r32elec5=x=>V_r32elec5(qm(x,Q(2)),'decibels',[[x,'the spill is taken to fall as the signal does'],[qm(x,Q(3)),'the spill’s own fall is given, not its fall against the signal'],[qd(x,Q(2)),'the 2 divides instead of multiplies']]);
T('32·elec5.back','32·elec5','decibels','decibels','the flattening technique',
  q=>q.v.p>0&&qf(q.v)<=30&&OK_r32elec5(qm(q.v,Q(2)),'decibels')&&DW_r32elec5(q.v).length===3?{}:null,
  ()=>'that is how far the drive into a flattening amplifier is backed off; its cubed spill falls 3 dB for each dB, while the wanted signal falls 1 dB: find how far the spill falls against the wanted signal, in decibels',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>DW_r32elec5(x));
//@src
S('32·elec5.s_band','32·elec5','hertz','a busy band',()=>{ const n=pk([5,10,20,40,100]), w=pk(WHO); return {v:Q(n*1000000),story:w+' checks a transmitter at '+AT()+' whose signal fills a band '+n+' MHz wide.'}; });
S('32·elec5.s_back','32·elec5','decibels','drive backed off',()=>{ const n=pk([1,2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' backs off the drive into a transmitter’s amplifier at '+AT()+' by '+n+' dB.'}; });
