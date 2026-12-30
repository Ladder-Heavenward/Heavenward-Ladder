/* 32·eng5 How Does a Wave Carry a Message? (engineering, rung 32). Techniques: riding, trade-off, sharing, band.
   Numbers only from the page: side rates f_c ± f_m, a band twice the top rate (1000 ± 5 kHz); each side holds m²/4 of the carrier’s
   power, message share 1/3 at m = 1; FM band 2(Δf + f_m) = 2(75 + 15) = 180 kHz; twelve calls in 4 kHz slots, 48 kHz; a band B carries
   2B values a second, log₂ of the levels in bits each (3100 Hz, 16 levels: 24,800 bits a second); at most B log₂(1 + S/N).
   Rates, depths and level counts are cases (S/N one less than a power of two, so the log is exact). All techniques linked. */
//@nl
const W_r32eng5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r32eng5=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* trade-off: the message share of a strength-changed wave, (m²/2) ÷ (1 + m²/2) */
nl('32·eng5.share',{cite:'the trade-off technique',mk:()=>({}),
  say:(p,x,nm)=>'a carrier’s strength swings with a whistle to depth m = '+nm+', so each side rate holds m²/4 of the carrier’s power; give the message share, the side rates’ power over all the power sent',
  f:x=>{ if(!(x.p>0)||x.p>x.q) return null; const m2=qm(x,x), r=qd(qd(m2,Q(2)),qa(Q(1),qd(m2,Q(2)))); return OK_r32eng5(r)?r:null; },
  w:x=>{ const m2=qm(x,x); return W_r32eng5(qd(qd(m2,Q(2)),qa(Q(1),qd(m2,Q(2)))),[['one side rate alone is counted',qd(qd(m2,Q(4)),qa(Q(1),qd(m2,Q(2))))],['the side power is not divided by the whole',qd(m2,Q(2))],['the depth is not squared',qd(qd(x,Q(2)),qa(Q(1),qd(x,Q(2))))],['the carrier’s share is given',qd(Q(1),qa(Q(1),qd(m2,Q(2))))]]); },
  ln:(x,p,r)=>'('+qs(x)+'²/2) ÷ (1 + '+qs(x)+'²/2) = '+r});
/* band: a value that picks one of L levels carries log₂ L bits */
nl('32·eng5.levels',{cite:'the band technique',mk:()=>({}),
  say:(p,x,nm)=>'the noise on a line lets the far end tell '+nm+' levels apart; give how many bits each value carries',
  f:x=>{ let n=wh(x); if(!n||n<2) return null; let k=0; while(n>1){ if(n%2) return null; n/=2; k++; } return Q(k); },
  w:x=>{ const n=wh(x); let k=Math.round(Math.log2(n)); return W_r32eng5(Q(k),[['each level is taken as a bit',Q(n)],['the levels are halved, not their log taken',Q(n/2)],['one bit too many is counted',Q(k+1)]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+r});
sd('32·eng5.seed','32·eng5','depths and level counts',()=>pick([pick([1,Q(1,2),Q(1,4)]),pick([2,4,8,16,32,64,256])]));
//@st
const DV_r32eng5=(v,u)=>{ if(!v||!Number.isFinite(v.p)||!Number.isFinite(v.q)||!(v.p>0)||!(v.q>=1)) return false; const R={hertz:[0,9],metres:[-9,3],seconds:[-9,0],ohms:[-3,9],watts:[-9,9]}[u];
  if(!R) return v.q<=12&&v.p<=60000; for(let E=R[1];E>=R[0];E-=3){ const k=1-E; let n=BigInt(Math.round(v.p)), d=BigInt(v.q); if(k>=0) n*=BigInt(10)**BigInt(k); else d*=BigInt(10)**BigInt(-k); if(n%d===BigInt(0)){ const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } } return false; };
const V_r32eng5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!DV_r32eng5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* riding: a message’s top rate to the band its strength change fills, twice the top rate */
const BW_r32eng5=x=>V_r32eng5(qm(x,Q(2)),'hertz',[[x,'the band is taken as the top rate, one side only'],[qm(x,Q(4)),'each side is taken as twice the top rate'],[qd(x,Q(2)),'the top rate is halved']]);
T('32·eng5.band','32·eng5','hertz','hertz','the riding technique',
  q=>qf(q.v)<=100000&&DV_r32eng5(qm(q.v,Q(2)),'hertz')&&BW_r32eng5(q.v).length===3?{}:null,
  ()=>'that is the highest rate in a message whose strength rides on a carrier; every rate in it makes a side rate above and below the carrier: find the width of the band the station fills, in hertz',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>BW_r32eng5(x));
/* riding: a carrier’s rate to one of its side rates, f_c ± f_m */
const SR_r32eng5=(x,m,s)=>V_r32eng5(qa(x,Q(s*m)),'hertz',[[x,'the carrier itself is given'],[qa(x,Q(-s*m)),'the side rate on the other side is given'],[qa(x,Q(2*s*m)),'the side rate is taken twice the message’s rate away']]);
T('32·eng5.side','32·eng5','hertz','hertz','the riding technique',
  (q,c)=>{ const o=[]; for(const m of [1000,3000,5000,15000]) for(const s of [1,-1]) if(qf(q.v)>=20*m&&DV_r32eng5(qa(q.v,Q(s*m)),'hertz')&&SR_r32eng5(q.v,m,s).length===3) o.push([m,s]); const c0=pk(o); return c0?{m:c0[0],s:c0[1]}:null; },
  p=>'that is the rate of a carrier whose strength swells and shrinks with a whistle of '+p.m.toLocaleString('en-US')+' Hz; products into sums turn it into the carrier and one steady wave on each side: find the '+(p.s>0?'upper':'lower')+' side rate in hertz',
  (p,x)=>qa(x,Q(p.s*p.m)),
  (p,x)=>SR_r32eng5(x,p.m,p.s),{par:1});
/* trade-off: an FM swing to the band it fills, about 2(Δf + f_m) */
const FW_r32eng5=(x,m)=>V_r32eng5(qm(Q(2),qa(x,Q(m))),'hertz',[[qm(x,Q(2)),'the top rate of the music is left out'],[qa(x,Q(m)),'the sum is not doubled'],[qa(qm(x,Q(2)),Q(m)),'only the swing is doubled']]);
T('32·eng5.fm','32·eng5','hertz','hertz','the trade-off technique',
  (q,c)=>{ const m=pk([3000,5000,15000].filter(m=>qf(q.v)>=m&&qf(q.v)<=500000&&DV_r32eng5(qm(Q(2),qa(q.v,Q(m))),'hertz')&&FW_r32eng5(q.v,m).length===3)); return m?{m}:null; },
  p=>'that is how far a station swings its carrier’s rate with music whose rates reach '+p.m.toLocaleString('en-US')+' Hz; such a rate change fills a band about twice the swing plus the top rate: find the band in hertz',
  (p,x)=>qm(Q(2),qa(x,Q(p.m))),
  (p,x)=>FW_r32eng5(x,p.m),{par:1});
/* sharing: hertz of one call’s slot to hertz of a group of N calls side by side */
const GW_r32eng5=(x,N)=>V_r32eng5(qm(x,Q(N)),'hertz',[[qm(x,Q(2*N)),'each call is given both side bands'],[qm(x,Q(N-1)),'the gaps between slots are counted, not the slots'],[x,'the calls are taken to share one slot']]);
T('32·eng5.group','32·eng5','hertz','hertz','the sharing technique',
  q=>{ const N=pk([5,10,12,60].filter(N=>qf(q.v)<=100000&&DV_r32eng5(qm(q.v,Q(N)),'hertz')&&GW_r32eng5(q.v,N).length===3)); return N?{N}:null; },
  p=>'that is the width of the slot given to each call, room for the filters included; '+p.N+' calls are laid side by side in rate, each on one side band of its own carrier: find the width of the whole group in hertz',
  (p,x)=>qm(x,Q(p.N)),
  (p,x)=>GW_r32eng5(x,p.N));
/* band: hertz of band to kilobits a second, 2B values a second of log₂ L bits each */
const RW_r32eng5=(x,L,k)=>V_r32eng5(qd(qm(x,Q(2*k)),Q(1000)),'kilobits a second',[[qd(qm(x,Q(k)),Q(1000)),'the band is taken as the values a second, not twice it'],[qd(qm(x,Q(2*L)),Q(1000)),'the levels are counted as bits'],[qd(qm(x,Q(2)),Q(1000)),'each value is taken to carry one bit']]);
T('32·eng5.rate','32·eng5','hertz','kilobits a second','the band technique',
  q=>{ const c=pk([[2,1],[4,2],[16,4],[256,8]].filter(([L,k])=>qf(q.v)<=1000000&&DV_r32eng5(qd(qm(q.v,Q(2*k)),Q(1000)),'kilobits a second')&&RW_r32eng5(q.v,L,k).length===3)); return c?{L:c[0],k:c[1]}:null; },
  p=>'that is the width of the band a line passes, so it carries twice that many separate values a second, and the noise lets the far end tell '+p.L+' levels apart, log₂ '+p.L+' = '+p.k+' bit'+(p.k===1?'':'s')+' a value: find the rate in kilobits a second',
  (p,x)=>qd(qm(x,Q(2*p.k)),Q(1000)),
  (p,x)=>RW_r32eng5(x,p.L,p.k));
/* band: the most a line can carry, B log₂(1 + S/N), in kilobits a second */
const CW_r32eng5=(x,s,k)=>V_r32eng5(qd(qm(x,Q(k)),Q(1000)),'kilobits a second',[[qd(qm(x,Q(s)),Q(1000)),'the power ratio is taken to enter in step, not as a log'],[qd(qm(x,Q(2*k)),Q(1000)),'the band is doubled, as for the values a second'],[qd(qm(x,Q(k+1)),Q(1000)),'one bit too many is taken from the log']]);
T('32·eng5.cap','32·eng5','hertz','kilobits a second','the band technique',
  q=>{ const c=pk([[1,1],[3,2],[7,3],[15,4],[63,6],[255,8]].filter(([s,k])=>qf(q.v)<=1000000&&DV_r32eng5(qd(qm(q.v,Q(k)),Q(1000)),'kilobits a second')&&CW_r32eng5(q.v,s,k).length===3)); return c?{s:c[0],k:c[1]}:null; },
  p=>'that is the width of the band a noisy line passes, and the signal’s power is '+p.s+' time'+(p.s===1?'':'s')+' the noise’s; the most it can carry is B log₂(1 + S/N): find that in kilobits a second',
  (p,x)=>qd(qm(x,Q(p.k)),Q(1000)),
  (p,x)=>CW_r32eng5(x,p.s,p.k));
//@src
S('32·eng5.s_msg','32·eng5','hertz','a message’s top rate',()=>{ const n=pk([3000,4000,5000,10000,15000]), w=pk(WHO); return {v:Q(n),story:w+' filters a voice for a station at '+AT()+' so its rates reach '+n.toLocaleString('en-US')+' hertz.'}; });
S('32·eng5.s_line','32·eng5','hertz','a line’s band',()=>{ const n=pk([3000,3100,4000,6000,12000]), w=pk(WHO); return {v:Q(n),story:w+' tests a telephone line at '+AT()+': it passes a band '+n.toLocaleString('en-US')+' hertz wide.'}; });
S('32·eng5.s_carrier','32·eng5','hertz','a carrier',()=>{ const n=pk([500,600,700,800,900]), w=pk(WHO); return {v:Q(n*1000),story:w+' tunes to a station at '+AT()+' whose carrier is '+n+' kilohertz.'}; });
