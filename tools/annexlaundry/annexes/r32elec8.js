/* 32·elec8 How Are Notes and Voices Found in a Sound? (electrical, rung 32). Techniques: one-bin, key-tone, note-bin, self-match,
   summary, log-spectrum, prediction, smallest-axis, voice-cloud, bell-tuning.
   Numbers only from the page: the two-term rule wins when fewer than about log₂ N bins are wanted; bin width = rate over block, so a
   block of at least one over the gap between key tones, longer if tapered (a tapered peak is twice as wide); note number b·log₂(f/f_min);
   pitch = rate over the period in samples (8000 a second, 40 samples, 200 Hz), the peak at twice the period reads an octave low; the
   parabola through three self-match values, top at L + (c − a)/(2(2b − a − c)); balance point over bins at 250, 750, 1250 and 1750 Hz;
   a buzz of 125 pulses a second peaks at lag 1/125 s; miss × (1 − k²); a tone at π/3 has power r(1)/cos(π/3); score gap
   ((x + 0.5)² − (x − 1)²)/(2 × 0.5²); bell partials ½, 1, 6/5, 3/2, 2 of the second, a profile scaled by s sounds 1/s as high and weighs
   s³ as much. Rates, lags, powers and bell weights are cases.
   No link: the flatness (a fourth root of a product) and the smallest axis itself (a grid’s least stretch) do not come out exact on
   the counts a walk hands in; the smallest-axis link reads the tone’s power once the turning is known. */
//@nl
const W_r32elec8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r32elec8=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const LG_r32elec8=n=>{ if(!(n>=2)) return null; let k=0; while(n>1){ if(n%2) return null; n/=2; k++; } return k; };
/* one-bin: the two-term rule beats a whole fast transform when fewer than log₂ N bins are wanted */
nl('32·elec8.cost',{cite:'the one-bin technique',mk:()=>({}),
  say:(p,x,nm)=>'a block holds '+nm+' samples, a power of two; one bin by the two-term rule costs about N multiplies and a whole fast transform about N log₂ N: give log₂ N, the number of bins below which the two-term rule wins',
  f:x=>{ const n=wh(x); const k=n?LG_r32elec8(n):null; return k&&k>=2?Q(k):null; },
  w:x=>{ const n=wh(x), k=LG_r32elec8(n); return W_r32elec8(Q(k),[['the block is halved, not its log taken',Q(n/2)],['the log is taken to base ten and rounded up',Q(String(n).length)],['the log is taken one too high, counting the bits of N',Q(k+1)],['the log is taken one too low',Q(k-1)]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+r});
/* note-bin: a note’s number is b log₂(f/f_min) for b bins an octave */
nl('32·elec8.note',{cite:'the note-bin technique',mk:()=>({b:pick([12,12,24,36])}),
  say:(p,x,nm)=>'note bins are spaced '+p.b+' to an octave, by the ratio 2^(1/'+p.b+'), from the lowest frequency; a note lies '+nm+' times the lowest frequency: give its bin number, '+p.b+' log₂ of the ratio',
  f:(x,p)=>{ const n=wh(x); const k=n?LG_r32elec8(n):null; return k?Q(p.b*k):null; },
  w:(x,p)=>{ const n=wh(x), k=LG_r32elec8(n); return W_r32elec8(Q(p.b*k),[['the ratio is multiplied by the bins an octave, not its log',Q(p.b*n)],['the octaves are counted but not turned into bins',Q(k)],['the bins are spaced evenly, so the ratio less one is taken',Q(p.b*(n-1))],['one octave too many is counted',Q(p.b*(k+1))]]); },
  ln:(x,p,r)=>p.b+' × log₂ '+qs(x)+' = '+r});
/* self-match: the top of the parabola through r(L − 1), r(L), r(L + 1) */
const PB_r32elec8=[[Q(1,2),Q(1),Q(3,4)],[Q(3,4),Q(1),Q(1,2)],[Q(1,2),Q(1),Q(1,2)],[Q(1,4),Q(1),Q(3,4)],[Q(4,5),Q(9,10),Q(17,20)]];
const PT_r32elec8=(a,b,c)=>qd(qsub(c,a),qm(Q(2),qsub(qsub(qm(Q(2),b),a),c)));
nl('32·elec8.parab',{cite:'the self-match technique',mk:()=>{ const c=pick(PB_r32elec8); return {a:c[0],b:c[1],c:c[2]}; },
  say:(p,x,nm)=>'a sound slid along itself has its first strong self-match peak at lag '+nm+' samples, with the self-match one lag before, at and after it '+qs(p.a)+', '+qs(p.b)+' and '+qs(p.c)+' of r(0); give the lag at the top of the parabola through those three points, L + (c − a) ÷ (2(2b − a − c))',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2) return null; const r=qa(x,PT_r32elec8(p.a,p.b,p.c)); return OK_r32elec8(r)?r:null; },
  w:(x,p)=>{ const d=PT_r32elec8(p.a,p.b,p.c); return W_r32elec8(qa(x,d),[['the peak’s own lag is kept, not refined',x],['the 2 below is left out',qa(x,qd(qsub(p.c,p.a),qsub(qsub(qm(Q(2),p.b),p.a),p.c)))],['the shift is taken the wrong way',qsub(x,d)],['the lag is doubled, the peak at twice the period read',qm(x,Q(2))]]); },
  ln:(x,p,r)=>qs(x)+' + ('+qs(p.c)+' − '+qs(p.a)+') ÷ (2(2·'+qs(p.b)+' − '+qs(p.a)+' − '+qs(p.c)+')) = '+r});
/* summary: the balance point of two bins, the power-weighted average frequency */
const BP_r32elec8=[[250,750],[250,1250],[750,1250],[250,1750]];
nl('32·elec8.balance',{cite:'the summary technique',mk:()=>{ const c=pick(BP_r32elec8); return {f1:c[0],f2:c[1],k:pick([1,2,3,4])}; },
  say:(p,x,nm)=>'a frame’s spectrum has power '+nm+' in its bin centred at '+p.f1+' Hz and power '+p.k+' in its bin centred at '+p.f2.toLocaleString('en-US')+' Hz, and none elsewhere: give its balance point, the power-weighted average frequency, in hertz',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qa(qm(x,Q(p.f1)),Q(p.k*p.f2)),qa(x,Q(p.k))); return OK_r32elec8(r)?r:null; },
  w:(x,p)=>W_r32elec8(qd(qa(qm(x,Q(p.f1)),Q(p.k*p.f2)),qa(x,Q(p.k))),[['the two centres are averaged, the powers left out',Q((p.f1+p.f2)/2)],['the powers are swapped between the bins',qd(qa(qm(x,Q(p.f2)),Q(p.k*p.f1)),qa(x,Q(p.k)))],['the weighted sum is not divided by the total power',qa(qm(x,Q(p.f1)),Q(p.k*p.f2))],['the louder bin’s centre is taken',Q(qf(x)>=p.k?p.f1:p.f2)]]),
  ln:(x,p,r)=>'('+qs(x)+' · '+p.f1+' + '+p.k+' · '+p.f2+') ÷ ('+qs(x)+' + '+p.k+') = '+r});
/* prediction: each new order’s miss is the last miss times 1 − k² */
nl('32·elec8.miss',{cite:'the prediction technique',mk:()=>({k:pick([Q(1,2),Q(1,3),Q(2,3)])}),
  say:(p,x,nm)=>'a guess of each sample from those before leaves a miss of power '+nm+'; one more past sample is added, with new share k = '+qs(p.k)+': give the new miss, the last times 1 − k²',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,qsub(Q(1),qm(p.k,p.k))); return OK_r32elec8(r)?r:null; },
  w:(x,p)=>W_r32elec8(qm(x,qsub(Q(1),qm(p.k,p.k))),[['the share is not squared',qm(x,qsub(Q(1),p.k))],['the miss is multiplied by k² alone',qm(x,qm(p.k,p.k))],['the share is added, as if the miss grew',qm(x,qa(Q(1),qm(p.k,p.k)))],['the miss is taken to stay as it was',x]]),
  ln:(x,p,r)=>qs(x)+' × (1 − ('+qs(p.k)+')²) = '+r});
/* smallest-axis: a tone at turning π/3 adds P cos(π/3) to r(1), so P = r(1) ÷ ½ */
nl('32·elec8.tone',{cite:'the smallest-axis technique',mk:()=>({}),
  say:(p,x,nm)=>'one tone sits in even noise, and its record’s self-match one lag on is r(1) = '+nm+'; the smallest axis puts the tone’s turning at π/3, and even noise adds nothing to r(1): give the tone’s power, r(1) ÷ cos(π/3)',
  f:x=>{ if(!(x.p>0)) return null; const r=qm(x,Q(2)); return OK_r32elec8(r)?r:null; },
  w:x=>W_r32elec8(qm(x,Q(2)),[['r(1) is multiplied by the cosine, not divided',qd(x,Q(2))],['the cosine is left out',x],['the cosine of π/3 is taken as one third',qm(x,Q(3))]]),
  ln:(x,p,r)=>'P = '+qs(x)+' ÷ ½ = '+r});
/* voice-cloud: score gap between two clouds of averages 1 and −½, spread ½: ((x + ½)² − (x − 1)²) ÷ (2 · ½²) = 6x − 3/2 */
nl('32·elec8.score',{cite:'the voice-cloud technique',mk:()=>({}),
  say:(p,x,nm)=>'a frame’s feature reads '+nm+', after the long-run average is taken off; one voice’s cloud has average 1 and the other’s −½, both of spread ½: give the score gap, ((x + ½)² − (x − 1)²) ÷ (2 · ½²), that favours the first',
  f:x=>{ if(!(x.p>0)) return null; const r=qsub(qm(x,Q(6)),Q(3,2)); return OK_r32elec8(r)?r:null; },
  w:x=>{ const a=qa(x,Q(1,2)), b=qsub(x,Q(1)), g=qsub(qm(a,a),qm(b,b)); return W_r32elec8(qsub(qm(x,Q(6)),Q(3,2)),[['the gap is not divided by 2 · ½²',g],['the spread is not squared, so it is divided by 1',qm(g,Q(1))],['it is divided by ½², the 2 forgotten',qm(g,Q(4))],['the squares are not taken, so the distances are subtracted',qm(qsub(a,b),Q(2))]]); },
  ln:(x,p,r)=>'(('+qs(x)+' + ½)² − ('+qs(x)+' − 1)²) ÷ ½ = '+r});
sd('32·elec8.seed','32·elec8','block sizes, lags, powers and features',()=>pick([pick([4,8,16,32,64,256,1024]),pick([20,40,50,64,80]),pick([1,2,3,4,Q(1,2),Q(3,4),Q(9,10)])]));
//@st
const DV_r32elec8=(v,u)=>{ if(!v||!Number.isFinite(v.p)||!Number.isFinite(v.q)||!(v.p>0)||!(v.q>=1)) return false; const R={hertz:[0,9],metres:[-9,3],seconds:[-9,0],ohms:[-3,9],watts:[-9,9]}[u];
  if(!R) return v.q<=12&&v.p<=60000; for(let E=R[1];E>=R[0];E-=3){ const k=1-E; let n=BigInt(Math.round(v.p)), d=BigInt(v.q); if(k>=0) n*=BigInt(10)**BigInt(k); else d*=BigInt(10)**BigInt(-k); if(n%d===BigInt(0)){ const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } } return false; };
const V_r32elec8=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!DV_r32elec8(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* self-match: a sample rate to the pitch, rate over the period in samples */
const PW_r32elec8=(x,P)=>V_r32elec8(qd(x,Q(P)),'hertz',[[qd(x,Q(2*P)),'the peak at twice the period is taken, so the pitch reads an octave low'],[qm(x,Q(P)),'the rate is multiplied by the period'],[qd(x,Q(P/2)),'half the period is read, so the pitch reads an octave high'],[qd(x,Q(P+1)),'the lag after the peak is read']]);
T('32·elec8.pitch','32·elec8','hertz','hertz','the self-match technique',
  q=>{ const P=pk([20,25,32,40,50,64,80,100,160].filter(P=>DV_r32elec8(qd(q.v,Q(P)),'hertz')&&PW_r32elec8(q.v,P).length===3)); return P?{P}:null; },
  p=>'that is the sample rate of a sung note, and the note slid along itself first matches strongly at a lag of '+p.P+' samples, its period; the pitch is the rate over the period: find the pitch in hertz',
  (p,x)=>qd(x,Q(p.P)),
  (p,x)=>PW_r32elec8(x,p.P));
/* key-tone: hertz between neighbouring key tones to seconds of listening, one over the gap, twice that if tapered */
const KW_r32elec8=(x,t)=>V_r32elec8(qd(Q(t),x),'seconds',[[x,'the gap in hertz is read as the time'],[qd(Q(t===1?2:1),x),t===1?'the taper’s wider peak is counted though the block is plain':'the taper’s wider peak is forgotten'],[qd(Q(1,2*t),x),'the block is taken as half the time, two tones to a bin']]);
T('32·elec8.listen','32·elec8','hertz','seconds','the key-tone technique',
  (q,c)=>{ const t=pk([1,2].filter(t=>DV_r32elec8(qd(Q(t),q.v),'seconds')&&KW_r32elec8(q.v,t).length===3&&qf(q.v)<=1000)); return t?{t}:null; },
  p=>'that is the gap between a receiver’s key tone and the nearest other key tone; a single-bin filter tells them apart only over a block at least one over the gap long'+(p.t===2?', and twice that when the block is tapered, since a tapered peak is twice as wide; this block is tapered':', and this block is plain')+': find the shortest block in seconds',
  (p,x)=>qd(Q(p.t),x),
  (p,x)=>KW_r32elec8(x,p.t));
/* log-spectrum: a buzz of f pulses a second puts its peak at lag 1/f seconds */
const QW_r32elec8=x=>V_r32elec8(qd(Q(1),x),'seconds',[[qd(Q(2),x),'the peak at twice the lag is read'],[qd(Q(1,2),x),'the lag is halved, as for a turn out and back'],[qd(x,Q(1000)),'the rate is read as milliseconds']]);
T('32·elec8.lag','32·elec8','hertz','seconds','the log-spectrum technique',
  (q,c)=>DV_r32elec8(qd(Q(1),q.v),'seconds')&&qf(q.v)>=50&&qf(q.v)<=500&&QW_r32elec8(q.v).length===3?{}:null,
  ()=>'that is the rate of a voice’s buzz of pulses; the buzz makes the log of the spectrum ripple every that many hertz, so the transform of the log spectrum shows a peak at the lag of one over the rate: find that lag in seconds',
  (p,x)=>qd(Q(1),x),
  (p,x)=>QW_r32elec8(x));
/* bell-tuning: the second partial to another of the five tuned partials, shares ½, 6/5, 3/2, 2 */
const BS_r32elec8=[[Q(1,2),'lowest, an octave below'],[Q(6,5),'third, a minor third above'],[Q(3,2),'fourth, a fifth above'],[Q(2),'fifth, an octave above']];
const BL_r32elec8=(x,k)=>V_r32elec8(qm(x,k),'hertz',BS_r32elec8.filter(b=>!qe(b[0],k)).map(b=>[qm(x,b[0]),'the share of the '+b[1].split(',')[0]+' partial is used']).concat([[qd(x,k),'the share is divided by, not multiplied']]));
T('32·elec8.partial','32·elec8','hertz','hertz','the bell-tuning technique',
  (q,c)=>{ const b=pk(BS_r32elec8.filter(b=>DV_r32elec8(qm(q.v,b[0]),'hertz')&&BL_r32elec8(q.v,b[0]).length===3)); return b?{k:b[0],n:b[1]}:null; },
  p=>'that is the second partial of a well-tuned bell, whose five lowest partials stand at ½, 1, 6/5, 3/2 and 2 of the second: find the '+p.n.split(',')[0]+' partial, '+p.n.split(', ')[1]+', in hertz',
  (p,x)=>qm(x,p.k),
  (p,x)=>BL_r32elec8(x,p.k));
/* bell-tuning: tonnes of a bell to tonnes of one of the same profile scaled by s, s³ as heavy */
const SS_r32elec8=[[Q(2,3),'sounds a fifth higher, every length times 2/3'],[Q(3,2),'sounds a fifth lower, every length times 3/2'],[Q(1,2),'sounds an octave higher, every length halved'],[Q(2),'sounds an octave lower, every length doubled']];
const MW_r32elec8=(x,s)=>V_r32elec8(qm(x,qm(s,qm(s,s))),'tonnes',[[qm(x,s),'the weight is scaled as the length'],[qm(x,qm(s,s)),'the weight is scaled as the square, as an area'],[qd(x,s),'the weight is scaled as the pitch']]);
T('32·elec8.metal','32·elec8','tonnes','tonnes','the bell-tuning technique',
  q=>{ const c=pk(SS_r32elec8.filter(c=>DV_r32elec8(qm(q.v,qm(c[0],qm(c[0],c[0]))),'tonnes')&&qf(q.v)<=60&&MW_r32elec8(q.v,c[0]).length===3)); return c?{s:c[0],t:c[1]}:null; },
  p=>'that is the weight of a cast bell; a bell of the same profile that '+p.t+', weighs the scale cubed as much: find its weight in tonnes',
  (p,x)=>qm(x,qm(p.s,qm(p.s,p.s))),
  (p,x)=>MW_r32elec8(x,p.s));
//@src
S('32·elec8.s_rate','32·elec8','hertz','a phone’s sample rate',()=>{ const n=pk([8000,16000,32000,48000]), w=pk(WHO); return {v:Q(n),story:w+' records a singer on a phone at '+AT()+', sampled '+n.toLocaleString('en-US')+' times a second: a rate of '+n.toLocaleString('en-US')+' hertz.'}; });
S('32·elec8.s_bell','32·elec8','tonnes','a cast bell',()=>{ const n=pk([1,2,3,4,6,8,12,16]), w=pk(WHO); return {v:Q(n),story:w+' weighs a newly cast bell for a town clock at '+AT()+': '+n+' tonne'+(n===1?'':'s')+'.'}; });
S('32·elec8.s_tone','32·elec8','hertz','a partial of a bell',()=>{ const n=pk([400,500,600,800,1000]), w=pk(WHO); return {v:Q(n),story:w+' strikes a bell at '+AT()+' and a single-bin test finds its second partial at '+n+' hertz.'}; });
