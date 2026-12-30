/* 32·elec2 How Does a Filter Know Which Sounds to Let Through? (electrical, rung 32). Techniques: click-response, turning-through,
   low-pass, step-letter (chains multiply, so decibels add), gain-plot. Already in the live web: 32·elec2.low (a coil's swing at k times the corner).
   Numbers only from the page: τ = RC (8 kΩ with 10 nF); a chain multiplies its H, so decibels add (−30 dB, two stages −60 dB);
   far above its corner one stage loses 20 dB for each tenfold of frequency; the number filter yₙ = a·yₙ₋₁ + (1 − a)·xₙ keeps
   (1 − a)/(1 + a) of the fastest turnings (a = 0.9 gives 0.1/1.9). Other resistors, capacitors, corners and taps are cases.
   No link: turning-through (a turning keeps its frequency and is multiplied by H(f): with this page's H that needs pi or a root);
   the corner's 1/√2 and the 1 dB spec of the gain-plot technique are not exact. */
//@nl
const W_r32elec2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* step-letter: the number filter at half the sample rate, z = −1, keeps (1 − a)/(1 + a) */
nl('32·elec2.fast',{cite:'the step-letter technique',mk:()=>({}),
  say:(p,x,nm)=>'a number filter nudges toward each new sample by the rule yₙ = a·yₙ₋₁ + (1 − a)·xₙ with a = '+nm+'; give the share of its size a turning at half the sample rate keeps, where one step back is z⁻¹ = −1',
  f:x=>x.p>0&&qlt(x,Q(1))?qd(qsub(Q(1),x),qa(Q(1),x)):null,
  w:x=>W_r32elec2(qd(qsub(Q(1),x),qa(Q(1),x)),[['the bottom line is left out',qsub(Q(1),x)],['z⁻¹ is taken as +1 at the fastest turning, as at the slowest',Q(1)],['the fraction is turned over',qd(qa(Q(1),x),qsub(Q(1),x))],['the share kept from the last output is given',x]]),
  ln:(x,p,r)=>'(1 − '+qs(x)+') ÷ (1 + '+qs(x)+') = '+r});
/* click-response: a steady input through a system with click response h comes out times the sum of h */
nl('32·elec2.steady',{cite:'the click-response technique',mk:()=>pick([{h:[1,Q(1,2),Q(1,4)]},{h:[Q(1,2),Q(1,4),Q(1,4)]},{h:[Q(1,3),Q(1,3),Q(1,6)]},{h:[1,1,Q(1,2)]}]),
  say:(p,x,nm)=>'a straight, steady system of samples has click response h = ('+p.h.map(v=>qs(typeof v==='number'?Q(v):v)).join(', ')+'), and an input held steady at '+nm+' is fed in; give each output once the input has run longer than h, the input convolved with h',
  f:(x,p)=>x.p>0?qm(x,p.h.map(v=>typeof v==='number'?Q(v):v).reduce((a,b)=>qa(a,b),Q(0))):null,
  w:(x,p)=>{ const h=p.h.map(v=>typeof v==='number'?Q(v):v), s=h.reduce((a,b)=>qa(a,b),Q(0)); return W_r32elec2(qm(x,s),[['only the first entry of h is used, as if the system had no memory',qm(x,h[0])],['the entries of h are averaged, not added',qd(qm(x,s),Q(3))],['the input is taken to pass unchanged',x],['the last entry is left out',qm(x,qa(h[0],h[1]))]]); },
  ln:(x,p,r)=>qs(x)+' × ('+p.h.map(v=>qs(typeof v==='number'?Q(v):v)).join(' + ')+') = '+r});
sd('32·elec2.seed','32·elec2','filter weights and input sizes',()=>pick([pick([Q(1,2),Q(1,3),Q(2,3),Q(3,4),Q(4,5),Q(1,5)]),pick([2,3,4,6,8,12])]));
//@st
const OK_r32elec2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const B={volts:[-9,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],seconds:[-9,0]};
  const m=/^([a-z-]+)/.exec(String(u||'')), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    if(nice(v)&&v.q===1&&v.p>99999) return false;
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return nice(v)&&v.p<=60000; };
const V_r32elec2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r32elec2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* low-pass: ohms of the resistor to seconds of the filter's time τ = RC */
const CAP_r32elec2=[[Q(1,100000000),'10 nanofarads'],[Q(1,10000000),'100 nanofarads'],[Q(1,1000000),'1 microfarad'],[Q(1,100000),'10 microfarads']];
const TW_r32elec2=(x,C)=>V_r32elec2(qm(x,C),'seconds',[[qm(x,qm(C,Q(1000))),'the capacitance is read one prefix too big'],[qm(x,qd(C,Q(1000))),'the capacitance is read one prefix too small'],[qd(qm(x,C),Q(2)),'the time is halved, as if τ were half of RC'],[qm(x,qm(C,Q(2))),'the time is doubled, as if the current crossed both parts in turn']]);
T('32·elec2.tau','32·elec2','ohms','seconds','the low-pass technique',
  q=>{ const c=pk(CAP_r32elec2.filter(([C])=>OK_r32elec2(qm(q.v,C),'seconds')&&TW_r32elec2(q.v,C).length===3)); return c?{C:c[0],n:c[1]}:null; },
  p=>'that is the resistor a signal drives its current through onto a capacitor of '+p.n+', the output being the capacitor’s voltage; the rate statement is τy′ + y = x with τ = RC: find τ in seconds',
  (p,x)=>qm(x,p.C),
  (p,x)=>TW_r32elec2(x,p.C));
/* chains: decibels cut by one stage to the decibels cut by n equal stages in a chain */
const CW_r32elec2=(x,n)=>V_r32elec2(qm(x,Q(n)),'decibels',[[x,'only one stage is counted'],[qm(x,Q(n-1)),'the first stage is left out of the count'],[qm(x,Q(n*n)),'the chain is taken to square the cut'],[qa(x,Q(n)),'the number of stages is added to the decibels']]);
T('32·elec2.chain','32·elec2','decibels','decibels','the step-letter technique',
  q=>{ if(!(q.v.p>0)) return null; const n=pk([2,3,4].filter(n=>nice(qm(q.v,Q(n)))&&qf(q.v)<=40&&qf(q.v)*n<=120&&CW_r32elec2(q.v,n).length===3)); return n?{n}:null; },
  p=>'that is how far one resistor-capacitor stage cuts a tone; '+p.n+' equal stages are chained, each multiplying the turning by its H, so their decibels add: find the cut of the chain in decibels',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>CW_r32elec2(x,p.n));
/* gain-plot: hertz of a tone far above the corner to the decibels it is cut, 20 dB for each tenfold */
const FC_r32elec2=[10,20,30,50,100,200,300,500,1000,2000,3000,5000];
const FW_r32elec2=(k)=>V_r32elec2(Q(20*k),'decibels',[[Q(10*k),'10 dB a tenfold are taken, as for power'],[Q(20*(k-1)),'the tenfolds are counted from the first, not from the corner'],[Q(3),'only the corner’s 3 dB is taken'],[Q(40*k),'two stages are counted']]);
T('32·elec2.fall','32·elec2','hertz','decibels','the gain-plot technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.q!==1) return null; const o=FC_r32elec2.map(fc=>{ const r=q.v.p/fc, k=r===10?1:r===100?2:r===1000?3:0; return k?{fc,k}:null; }).filter(z=>z&&FW_r32elec2(z.k).length===3); return o.length?pk(o):null; },
  p=>'that is a tone’s frequency, fed through one resistor-capacitor stage whose corner is at '+p.fc.toLocaleString('en-US')+' Hz; on log paper the gain is flat to the corner and then falls in a straight line, 20 dB for each tenfold of frequency: find how far the tone is cut, in decibels',
  (p,x)=>Q(20*p.k),
  (p,x)=>FW_r32elec2(p.k));
//@src
S('32·elec2.s_res','32·elec2','ohms','a filter’s resistor',()=>{ const n=pk([1000,2000,4700,5000,8000,10000]), w=pk(WHO); return {v:Q(n),story:w+' fits a resistor into a hiss filter at '+AT()+': '+n.toLocaleString('en-US')+' ohms.'}; });
S('32·elec2.s_tone','32·elec2','hertz','a test tone',()=>{ const n=pk([1000,2000,3000,5000,10000,20000,50000]), w=pk(WHO); return {v:Q(n),story:w+' sweeps a test tone through a filter at '+AT()+' and stops at '+n.toLocaleString('en-US')+' hertz.'}; });
