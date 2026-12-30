/* 32·elec How Can Headphones Cancel Noise? (electrical, rung 32). Techniques: anti-turning, delay-residue, repeat-ahead, noise-left.
   Already in the live web: the number link 32·elec.residue (the share that survives a late negative) and the law 32·elec.cancel
   (a hum's repeat and its half-repeat slide in milliseconds, cited to the anti-turning and repeat-ahead techniques).
   Numbers only from the page: the anti-noise about 50 μs late; a turning survives at 2|sin(πfτ)|, which reaches 2, doubling the noise,
   at fτ = 1/2 (10,000 Hz for 50 μs); a roar that repeats every P is cancelled by the negative of what was heard one repeat earlier,
   whenever P is longer than τ. Other delays and engine speeds are cases.
   No new link: anti-turning (the half-repeat slide is already linked by 32·elec.cancel); noise-left (20 log₁₀ 2|sin(πfτ)| is not a
   whole or exact number of decibels at any case the page uses, and pi would enter the answer). */
//@st
const OK_r32elec=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const B={volts:[-9,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],seconds:[-9,0]};
  const m=/^([a-z-]+)/.exec(String(u||'')), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    if(nice(v)&&v.q===1&&v.p>99999) return false;
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return nice(v)&&v.p<=60000; };
const V_r32elec=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r32elec(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* delay-residue: microseconds of delay to the lowest frequency the late negative doubles, f = 1/(2τ) */
const DW_r32elec=x=>V_r32elec(qd(Q(1000000),qm(x,Q(2))),'hertz',[[qd(Q(1000000),x),'a whole repeat is taken, where the late copy cancels again'],[qd(Q(1000000),qm(x,Q(4))),'a quarter repeat is taken'],[qd(Q(2000000),x),'the 2 is put on top instead of below'],[qd(Q(1000000),qm(x,Q(6))),'the frequency where the share passes 1 is given, where the anti-noise only stops helping']]);
T('32·elec.double','32·elec','microseconds','hertz','the delay-residue technique',
  (q,c)=>q.v.p>0&&OK_r32elec(qd(Q(1000000),qm(q.v,Q(2))),'hertz')&&DW_r32elec(q.v).length===3?{}:null,
  ()=>'that is how late a pair of headphones plays its anti-noise; a turning of frequency f then survives at 2|sin(πfτ)| of its size, and that share first reaches 2, the noise doubled, where fτ is one half: find that frequency in hertz',
  (p,x)=>qd(Q(1000000),qm(x,Q(2))),
  (p,x)=>DW_r32elec(x));
/* repeat-ahead: turns a minute of an engine shaft to the milliseconds of one repeat of its roar */
const RW_r32elec=x=>V_r32elec(qd(Q(60000),x),'milliseconds',[[qd(Q(1000),x),'the turns a minute are taken as turns a second'],[qd(Q(30000),x),'half a repeat is given, the slide that cancels a single turning'],[qd(Q(60),x),'the seconds are not changed to milliseconds'],[qd(Q(120000),x),'two turns are taken for one repeat']]);
T('32·elec.roar','32·elec','turns a minute','milliseconds','the repeat-ahead technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const r=qd(Q(60000),q.v); return OK_r32elec(r,'milliseconds')&&qf(r)<1000&&RW_r32elec(q.v).length===3?{}:null; },
  ()=>'that is the speed of an engine shaft whose roar repeats once every turn; headphones that play the negative of what they heard one repeat earlier cancel it whatever their delay, so long as the repeat is longer than the delay: find the repeat in milliseconds',
  (p,x)=>qd(Q(60000),x),
  (p,x)=>RW_r32elec(x));
//@src
S('32·elec.s_delay','32·elec','microseconds','the anti-noise’s delay',()=>{ const n=pk([20,25,40,50,100]), w=pk(WHO); return {v:Q(n),story:w+' times a pair of noise-cancelling headphones at '+AT()+': the anti-noise reaches the ear '+n+' microseconds after the noise reaches the microphone.'}; });
S('32·elec.s_shaft','32·elec','turns a minute','an engine shaft',()=>{ const n=pk([1200,1500,2000,2400,3000,4000,6000]), w=pk(WHO); return {v:Q(n),story:w+' reads the speed of a droning engine shaft at '+AT()+': '+n.toLocaleString('en-US')+' turns a minute.'}; });
