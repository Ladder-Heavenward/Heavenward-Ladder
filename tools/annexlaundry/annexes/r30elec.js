/* 30·elec How Faint a Signal Can Still Be Found? (electrical engineering, rung 30). Techniques: noise-sum, noise-figure,
   amplify-or-regenerate, following-threshold, weighted-echo, add-then-decide.
   Numbers only from the page: hiss and shot noise add as mean squares; shot noise passes the hiss once the current drops 2kT/q,
   about 50 mV, across the resistor; a chain's factor F₁ + (F₂ − 1)/G₁; a loss ahead of a stage adds straight to the figure; the
   floor −174 dBm plus ten times the log of the band in hertz; after n amplified spans the widths fall by √n; 40 spans, four
   amplified to a section, ten regenerators; a following threshold's false alarms (1 + α/N)^(−N); the miss used is the weighted
   average miss, none counting as 0; n looks add n of signal and √n of noise width (16 looks, 4 widths).
   Made-up cases: the noise pairs, factors and gains, weights and counts in the links.
   No link: the fixed threshold's e^(−t/μ) is never an exact fraction, so that step of the following-threshold technique is left out. */
//@nl
const W_r30elec=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r30elec=r=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999?r:null;
/* noise-sum: two independent noises add as mean squares, √(a² + b²) */
nl('30·elec.quad',{cite:'the noise-sum technique',mk:()=>pick([{r:Q(3,4),t:Q(5,4)},{r:Q(4,3),t:Q(5,3)},{r:Q(5,12),t:Q(13,12)},{r:Q(12,5),t:Q(13,5)}]),
  say:(p,x,nm)=>'a resistor’s hiss is '+nm+' microvolts across it, and the shot noise of the current through it, independent of the hiss, is '+qs(p.r)+' of that; give the total noise in microvolts',
  f:(x,p)=>qpos(x)?R_r30elec(qm(x,p.t)):null,
  w:(x,p)=>W_r30elec(qm(x,p.t),[['the sizes are added, not the mean squares',qm(x,qa(Q(1),p.r))],['the mean squares are added but the root is not taken',qm(x,qa(Q(1),qm(p.r,p.r)))],['only the shot noise is kept',qm(x,p.r)],['only the hiss is kept, the smaller noise dropped',x]]),
  ln:(x,p,r)=>'mean squares add: '+qs(x)+' · √(1 + ('+qs(p.r)+')²) = '+qs(x)+' · '+qs(p.t)+' = '+r});
/* noise-figure: the chain's factor is the first stage's plus the second's less 1 over the gain ahead of it */
nl('30·elec.friis',{cite:'the noise-figure technique',mk:()=>pick([{a:Q(3,2),b:4},{a:Q(5,4),b:7},{a:Q(2),b:5},{a:Q(3,2),b:7},{a:Q(5,4),b:4}]),
  say:(p,x,nm)=>'a first stage of noise factor '+qs(p.a)+' and power gain '+nm+' feeds a second stage of noise factor '+p.b+'; give the noise factor of the two together',
  f:(x,p)=>qpos(x)?R_r30elec(qa(p.a,qd(Q(p.b-1),x))):null,
  w:(x,p)=>W_r30elec(qa(p.a,qd(Q(p.b-1),x)),[['the 1 is not taken from the second factor',qa(p.a,qd(Q(p.b),x))],['the gain ahead is forgotten',qa(p.a,Q(p.b-1))],['the stages are taken the other way round',qa(Q(p.b),qd(qsub(p.a,Q(1)),x))],['the second stage’s extra is multiplied by the gain',qa(p.a,qm(Q(p.b-1),x))]]),
  ln:(x,p,r)=>'F = F₁ + (F₂ − 1)/G₁ = '+qs(p.a)+' + '+(p.b-1)+'/'+qs(x)+' = '+r});
/* amplify-or-regenerate: sections of k amplified spans, each ending in a regenerator */
nl('30·elec.sections',{cite:'the amplify-or-regenerate technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a cable of '+nm+' spans is cut into sections of '+p.k+' amplified spans, each section ending in a regenerator; give how many regenerators it needs',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n%p.k===0&&n<=999?Q(n/p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30elec(Q(n/p.k),[['a regenerator is put at the end of every span',n],['the amplified spans in one section are counted instead',p.k],['the last section is left without one',n/p.k-1],['one more is added at the start',n/p.k+1]]); },
  ln:(x,p,r)=>qs(x)+' spans ÷ '+p.k+' a section = '+r});
/* amplify-or-regenerate: after n amplified spans the noise power is n times one span's, so the widths fall by √n */
nl('30·elec.widths',{cite:'the amplify-or-regenerate technique',mk:()=>({n:pick([4,9,16])}),
  say:(p,x,nm)=>'after one span a level stands '+nm+' noise widths from the halfway mark; give the widths after '+p.n+' amplified spans, each adding the same noise power',
  f:(x,p)=>qpos(x)?R_r30elec(qd(x,Q(Math.sqrt(p.n)))):null,
  w:(x,p)=>W_r30elec(qd(x,Q(Math.sqrt(p.n))),[['the widths are divided by the number of spans, not its root',qd(x,Q(p.n))],['the amplifiers are taken to restore the level and its noise alike',x],['the widths are taken to grow by the root',qm(x,Q(Math.sqrt(p.n)))],['the widths are halved for every span after the first',qd(x,Q(2*(p.n-1)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ √'+p.n+' = '+qs(x)+' ÷ '+Math.sqrt(p.n)+' = '+r});
/* following-threshold: the false-alarm chance (1 + α/N)^(−N) */
nl('30·elec.cfar',{cite:'the following-threshold technique',mk:()=>({N:pick([1,2,2,3])}),
  say:(p,x,nm)=>'a following threshold is set at '+nm+' times the average power of '+(p.N===1?'1 neighbouring cell':p.N+' neighbouring cells')+', the noise in each exponential; give the false-alarm chance, (1 + α/N) to the power −N',
  f:(x,p)=>qpos(x)?R_r30elec(qpow(qd(Q(p.N),qa(Q(p.N),x)),p.N)):null,
  w:(x,p)=>W_r30elec(qpow(qd(Q(p.N),qa(Q(p.N),x)),p.N),[['one neighbour is used whatever their number',qd(Q(1),qa(Q(1),x))],['the power is left off',qd(Q(p.N),qa(Q(p.N),x))],['the multiple is not divided by the number of neighbours',qpow(qd(Q(1),qa(Q(1),x)),p.N)],['the power is taken as −1 for every neighbour after the first, not −N',qpow(qd(Q(p.N),qa(Q(p.N),x)),p.N+1)],['the 1 is left out of the bracket',qpow(qd(Q(p.N),x),p.N)]]),
  ln:(x,p,r)=>'(1 + '+qs(x)+'/'+p.N+')^(−'+p.N+') = '+r});
/* weighted-echo: the miss used is the weighted average miss, none counting as a miss of 0 */
nl('30·elec.echo',{cite:'the weighted-echo technique',mk:()=>pick([{a:Q(3,4),b:Q(1,8),d:2},{a:Q(2,3),b:Q(1,6),d:1},{a:Q(1,2),b:Q(1,4),d:1},{a:Q(3,5),b:Q(1,5),d:1}]),
  say:(p,x,nm)=>'inside the gate one echo lies '+nm+' widths ahead of the prediction with weight '+qs(p.a)+', another lies '+p.d+' '+(p.d===1?'width':'widths')+' behind with weight '+qs(p.b)+', and “none of these” takes the rest of the weight as a miss of 0; give the miss used, in widths ahead',
  f:(x,p)=>qpos(x)?R_r30elec(qsub(qm(p.a,x),qm(p.b,Q(p.d)))):null,
  w:(x,p)=>{ const r=qsub(qm(p.a,x),qm(p.b,Q(p.d))); return W_r30elec(r,[['the echo behind is added, not taken off',qa(qm(p.a,x),qm(p.b,Q(p.d)))],['only the echo ahead is weighed',qm(p.a,x)],['the echo ahead is taken whole, as if nearest-echo were used',x],['“none” is left out and the two weights scaled up to total 1',qd(r,qa(p.a,p.b))]]); },
  ln:(x,p,r)=>qs(p.a)+' · '+qs(x)+' − '+qs(p.b)+' · '+p.d+' + the rest · 0 = '+r});
/* add-then-decide: n looks add n of the signal and √n of the noise width, so the widths above rise by √n */
nl('30·elec.looks',{cite:'the add-then-decide technique',mk:()=>({n:pick([4,9,16])}),
  say:(p,x,nm)=>'a faint return stands '+nm+' noise widths above the noise’s average in one look; give the widths above after '+p.n+' looks summed along its path',
  f:(x,p)=>qpos(x)?R_r30elec(qm(x,Q(Math.sqrt(p.n)))):null,
  w:(x,p)=>W_r30elec(qm(x,Q(Math.sqrt(p.n))),[['the noise width is taken to stay as one look’s',qm(x,Q(p.n))],['the noise width is taken to grow as fast as the return',x],['the root is divided by, not multiplied',qd(x,Q(Math.sqrt(p.n)))]]),
  ln:(x,p,r)=>'signal × '+p.n+', width × √'+p.n+': '+qs(x)+' · '+Math.sqrt(p.n)+' = '+r});
sd('30·elec.counts','30·elec','noise sizes, gains, spans and widths',()=>pick([pick([3,4,5,6,8,9,12,15,16]),pick([2,3,4,6,8,10,12]),pick([12,16,20,24,30,40,60]),pick([1,2,3,4,6,Q(1,2),Q(3,2)])]));
//@st
const D1_r30elec=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-7; };
const V_r30elec=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||!D1_r30elec(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* noise-figure: hertz of band to decibels the floor stands above −174 dBm, ten times the log of the band (not walked back) */
const FL_r30elec=k=>[[Q(k),'the log is not multiplied by ten'],[Q(20*k),'twenty times the log is taken, as for a voltage'],[Q(174-10*k),'the rise is taken off 174, giving the floor’s depth below a milliwatt instead'],[Q(10*k+10),'ten more decibels, the ratio a decoder needs, are added as if part of the floor']];
T('30·elec.floor','30·elec','hertz','decibels','the noise-figure technique',
  (q,c)=>{ const k=[1,2,3,4,5].find(k=>qe(q.v,Q(Math.pow(10,k)))); return k&&V_r30elec(Q(10*k),FL_r30elec(k)).length===3?{k}:null; },
  p=>'that is the band a receiver listens over; its noise floor, in a band of 1 hertz −174 dBm, rises by ten times the log, base ten, of the band in hertz: find that rise in decibels',
  (p,x)=>Q(10*p.k),
  (p,x)=>V_r30elec(Q(10*p.k),FL_r30elec(p.k)));
/* noise-figure: decibels of cable loss ahead of an amplifier to the chain's figure, the loss adding straight on (par) */
const CB_r30elec=(p,x)=>[[x,'the amplifier’s own figure is left out'],[Q(p.nf),'the amplifier is taken to come first, so the cable’s loss is ignored'],[qa(Q(p.nf),qd(x,Q(100))),'the loss is divided by the amplifier’s gain of 100, as if the cable came after it'],[qm(x,Q(p.nf)),'the loss and the figure are multiplied']];
T('30·elec.cable','30·elec','decibels','decibels','the noise-figure technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.p/q.v.q>40) return null; const nf=pk([1,2,3,4].filter(n=>{ const r=qa(q.v,Q(n)); return D1_r30elec(r)&&V_r30elec(r,CB_r30elec({nf:n},q.v)).length===3; })); return nf?{nf}:null; },
  p=>'that is the loss of a cable at 290 K from an aerial down to an amplifier of noise figure '+p.nf+' dB and high gain; a loss ahead of a stage adds straight to the chain’s figure: find the chain’s noise figure in decibels',
  (p,x)=>qa(x,Q(p.nf)),
  (p,x)=>V_r30elec(qa(x,Q(p.nf)),CB_r30elec(p,x)),{par:1});
/* noise-sum: kilohms of a resistor to the milliamps at which its current's shot noise equals its hiss, 50 mV over R (not walked back) */
const SH_r30elec=x=>[[qd(Q(25),x),'kT/q, about 25 mV, is used without its 2'],[qd(Q(100),x),'the 2 is put on 50 mV again'],[qm(Q(50),x),'the 50 mV is multiplied by the resistance, not divided'],[qd(x,Q(50)),'the resistance is divided by the 50 mV']];
T('30·elec.shot','30·elec','kilohms','milliamps','the noise-sum technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const r=qd(Q(50),q.v); return qf(r)>=1&&D1_r30elec(r)&&V_r30elec(r,SH_r30elec(q.v)).length===3?{}:null; },
  ()=>'that is a resistor at room warmth; a current of separate charges through it makes shot noise equal to the resistor’s hiss when it drops 2kT/q, about 50 millivolts, across it: find that current in milliamps',
  (p,x)=>qd(Q(50),x),
  (p,x)=>V_r30elec(qd(Q(50),x),SH_r30elec(x)));
//@src
S('30·elec.s_band','30·elec','hertz','a receiver’s band',()=>{ const n=pk([100,1000,10000]), w=pk(WHO); return {v:Q(n),story:w+' sets a receiver at '+AT()+' to listen over a band of '+n.toLocaleString('en-US')+' hertz.'}; });
S('30·elec.s_res','30·elec','kilohms','a resistor in a light meter',()=>{ const n=pk([2,5,10,20,25]), w=pk(WHO); return {v:Q(n),story:w+' reads the current of a light meter at '+AT()+' through a resistor of '+n+' kilohms.'}; });
S('30·elec.s_cable','30·elec','decibels','a cable from an aerial',()=>{ const n=pk([2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' measures the cable from a roof aerial at '+AT()+': it loses '+n+' decibels.'}; });
