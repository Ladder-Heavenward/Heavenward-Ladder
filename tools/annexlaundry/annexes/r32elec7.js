/* 32·elec7 How Do You Design a Filter From the Response You Want? (electrical, rung 32). Techniques: distance, taper,
   taps-from-gain, pole-carrying, all-turn, middle-and-fit, turn-by-halves.
   Numbers only from the page: gain = product of distances to the zeros over those to the poles; the hump ½ − ½cos(2πn/N) has the
   three-bin transform (−¼, ½, −¼); 64 samples to a block; 2M + 1 taps slid M samples late (21 taps, 10 late); a one-pole filter
   (1 − a)/(1 − a z⁻¹) has gain 1 at 0; the all-turn bunch delay (1 − a²)/(1 − 2a cos ω + a²), 3 and 1/3 at a = 0.5; a running middle of
   five ignores spikes of one or two readings; the plain average’s gain (1 + 2cos ω + 2cos 2ω)/5; the turn step
   (x, y) → (x − 2⁻ⁱy, y + 2⁻ⁱx); folding near half the rate. Sample rates 1,000, 8,000 and others are cases.
   No link beyond these: the turn-by-halves angles (atan 2⁻ⁱ) and stretch √(1 + 2⁻²ⁱ) are never exact, so only the shift-and-add step is linked. */
//@nl
const W_r32elec7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r32elec7=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const IN_r32elec7=x=>!!x&&x.p>0&&x.p<x.q;
/* distance: one zero at z = 1, one pole at z = a, read at half the rate, z = −1: 2 over (1 + a) */
nl('32·elec7.dist',{cite:'the distance technique',mk:()=>({}),
  say:(p,x,nm)=>'a filter has one zero at z = 1 and one pole at z = '+nm+' on the line between 0 and 1, with its constant 1; at half the sample rate the point on the circle is z = −1: give its gain there, the distance to the zero over the distance to the pole',
  f:x=>{ if(!IN_r32elec7(x)) return null; const r=qd(Q(2),qa(Q(1),x)); return OK_r32elec7(r)?r:null; },
  w:x=>W_r32elec7(qd(Q(2),qa(Q(1),x)),[['the distance to the pole is measured from z = 1, not from z = −1',qd(Q(2),qsub(Q(1),x))],['the distances are put the wrong way up',qd(qa(Q(1),x),Q(2))],['the pole is left out, so only the zero’s distance counts',Q(2)],['the distances are added, not divided',qa(Q(3),x)]]),
  ln:(x,p,r)=>'|−1 − 1| ÷ |−1 − '+qs(x)+'| = 2 ÷ (1 + '+qs(x)+') = '+r});
/* taper: a tone that fits the block is one line; the hump’s (−¼, ½, −¼) leaves half of it at its bin */
nl('32·elec7.hann',{cite:'the taper technique',mk:()=>({}),
  say:(p,x,nm)=>'a tone that fits the block a whole number of times shows in the stepped transform as one line of height '+nm+'; the block is tapered by the hump ½ − ½cos(2πn/N), whose transform is the three bins −¼, ½, −¼: give the height left at the tone’s own bin',
  f:x=>{ if(!(x.p>0)) return null; const r=qm(x,Q(1,2)); return OK_r32elec7(r)?r:null; },
  w:x=>W_r32elec7(qm(x,Q(1,2)),[['the neighbouring bin’s weight is read',qm(x,Q(1,4))],['the taper is taken to leave a fitting tone alone',x],['the sizes of the three weights are added',x],['the sizes of the middle and one side weight are added',qm(x,Q(3,4))],['the line is doubled, as if the taper made up for the ends',qm(x,Q(2))]]),
  ln:(x,p,r)=>'½ × '+qs(x)+' = '+r});
/* taps-from-gain: 2M + 1 taps, cut symmetric, slid M samples late */
nl('32·elec7.slide',{cite:'the taps-from-gain technique',mk:()=>({}),
  say:(p,x,nm)=>'the endless taps of an ideal cut are kept to '+nm+' taps, as many each side of the middle one, and slid late so the filter needs no future sample: give how many samples late they are slid',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=201&&n%2===1?Q((n-1)/2):null; },
  w:x=>{ const n=wh(x); return n?W_r32elec7(Q((n-1)/2),[['the taps are halved without setting the middle one aside',Q(n,2)],['both sides are counted',Q(n-1)],['the middle tap is counted with the half',Q((n+1)/2)]]):[]; },
  ln:(x,p,r)=>'2M + 1 = '+qs(x)+', so M = ('+qs(x)+' − 1) ÷ 2 = '+r});
/* pole-carrying: the constant that gives a one-pole filter gain 1 at 0 is 1 − a */
nl('32·elec7.const',{cite:'the pole-carrying technique',mk:()=>({}),
  say:(p,x,nm)=>'an analogue pole carried to samples lands at z = '+nm+', and the filter is K ÷ (1 − '+nm+' z⁻¹); give the constant K that makes its gain 1 at frequency 0, where z = 1',
  f:x=>IN_r32elec7(x)?qsub(Q(1),x):null,
  w:x=>W_r32elec7(qsub(Q(1),x),[['the pole itself is taken as the constant',x],['the pole is added to 1',qa(Q(1),x)],['the gain at 0 without a constant is given',qd(Q(1),qsub(Q(1),x))]]),
  ln:(x,p,r)=>'K = 1 − '+qs(x)+' = '+r});
/* pole-carrying: that filter at half the rate, z = −1, passes (1 − a)/(1 + a) */
nl('32·elec7.half',{cite:'the pole-carrying technique',mk:()=>({}),
  say:(p,x,nm)=>'a one-pole filter carried to samples is (1 − a) ÷ (1 − a z⁻¹) with a = '+nm+', so its gain at 0 is 1; give its gain at half the sample rate, where z = −1',
  f:x=>{ if(!IN_r32elec7(x)) return null; const r=qd(qsub(Q(1),x),qa(Q(1),x)); return OK_r32elec7(r)?r:null; },
  w:x=>W_r32elec7(qd(qsub(Q(1),x),qa(Q(1),x)),[['the gain is taken as 1 at every frequency, as matched at 0',Q(1)],['the constant alone is read, the pole’s distance forgotten',qsub(Q(1),x)],['the fraction is put the wrong way up',qd(qa(Q(1),x),qsub(Q(1),x))]]),
  ln:(x,p,r)=>'(1 − '+qs(x)+') ÷ (1 + '+qs(x)+') = '+r});
/* all-turn: the bunch delay of a real pole a, (1 − a²)/(1 − 2a cos ω + a²), at 0, a quarter or half the rate */
const AT_r32elec7=(a,w)=>{ const a2=qm(a,a), t=qsub(Q(1),a2); return w===0?qd(qa(Q(1),a),qsub(Q(1),a)):w===1?qd(t,qa(Q(1),a2)):qd(qsub(Q(1),a),qa(Q(1),a)); };
nl('32·elec7.delay',{cite:'the all-turn technique',mk:()=>({w:pick([0,1,2])}),
  say:(p,x,nm)=>'an all-turn section has its pole at '+nm+' on the real line and its zero at the mirror across the circle; give its bunch delay in samples at '+['frequency 0, where cos ω = 1','a quarter of the sample rate, where cos ω = 0','half the sample rate, where cos ω = −1'][p.w]+', (1 − a²) ÷ (1 − 2a cos ω + a²)',
  f:(x,p)=>{ if(!IN_r32elec7(x)) return null; const r=AT_r32elec7(x,p.w); return OK_r32elec7(r)?r:null; },
  w:(x,p)=>W_r32elec7(AT_r32elec7(x,p.w),[['gain 1 is taken to mean a delay of 1 sample',Q(1)],['the delay at the other end of the band is given',AT_r32elec7(x,p.w===2?0:2)],['the delay at a quarter of the rate is given',AT_r32elec7(x,1)],['the top is left as 1, not 1 − a²',qd(Q(1),qa(Q(1),qm(x,x)))]]),
  ln:(x,p,r)=>'(1 − '+qs(x)+'²) ÷ (1 '+['− 2·'+qs(x)+' + ','+ ','+ 2·'+qs(x)+' + '][p.w]+qs(x)+'²) = '+r});
/* middle-and-fit: a running middle of n readings ignores spikes of up to (n − 1)/2 readings */
nl('32·elec7.spike',{cite:'the middle-and-fit technique',mk:()=>({}),
  say:(p,x,nm)=>'a running middle takes the middle value after sorting a window of '+nm+' readings; give the longest run of wild readings it ignores, since they sort to the ends',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=41&&n%2===1?Q((n-1)/2):null; },
  w:x=>{ const n=wh(x); return n?W_r32elec7(Q((n-1)/2),[['all but one reading is taken to be ignorable',Q(n-1)],['the middle reading itself is counted among the spikes',Q((n+1)/2)],['only a single wild reading is taken to be ignored',Q(1)]]):[]; },
  ln:(x,p,r)=>'('+qs(x)+' − 1) ÷ 2 = '+r});
/* middle-and-fit: a plain average of 3 or 5 passes a turning at a sixth or quarter of the rate by its gain’s size */
const AV_r32elec7=[[3,Q(2,3),Q(1,2),'the 2 is left off the cosine',Q(1,5),'the gain of an average of five is used'],[5,Q(1,5),Q(3,5),'cos 2ω is taken as cos ω',Q(2,3),'the gain of an average of three is used']];
nl('32·elec7.avg',{cite:'the middle-and-fit technique',mk:()=>{ const c=pick(AV_r32elec7); return {n:c[0],g:c[1],s1:c[2],y1:c[3],s2:c[4],y2:c[5]}; },
  say:(p,x,nm)=>'a steady turning of size '+nm+' at a sixth of the sample rate, where cos ω = ½'+(p.n===5?' and cos 2ω = −½':'')+', passes a plain average of '+p.n+' readings, whose gain is (1 + 2cos ω'+(p.n===5?' + 2cos 2ω':'')+') ÷ '+p.n+': give the size that comes out',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,p.g); return OK_r32elec7(r)?r:null; },
  w:(x,p)=>W_r32elec7(qm(x,p.g),[['the average is taken to pass every turning whole',x],[p.y1,qm(x,p.s1)],[p.y2,qm(x,p.s2)],['the size is divided by the window, as if one reading were kept',qd(x,Q(p.n))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.g)+' = '+r});
/* turn-by-halves: one forward step (x, y) → (x − 2⁻ⁱy, y + 2⁻ⁱx), the new x */
nl('32·elec7.cordic',{cite:'the turn-by-halves technique',mk:()=>({y:pick([1,2,3,4]),i:pick([1,2,3])}),
  say:(p,x,nm)=>'a chip with only shifts and adds turns the point ('+nm+', '+p.y+') forward by the step whose tangent is 1/'+Math.pow(2,p.i)+', (x, y) → (x − y/'+Math.pow(2,p.i)+', y + x/'+Math.pow(2,p.i)+'), its stretch set aside: give the new x',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qsub(x,Q(p.y,Math.pow(2,p.i))); return OK_r32elec7(r)?r:null; },
  w:(x,p)=>W_r32elec7(qsub(x,Q(p.y,Math.pow(2,p.i))),[['the point is turned back, not forward',qa(x,Q(p.y,Math.pow(2,p.i)))],['the new y is given instead',qa(Q(p.y),qd(x,Q(Math.pow(2,p.i))))],['the shift is taken as a doubling, not a halving',qsub(x,Q(p.y*Math.pow(2,p.i)))],['the shift of y is forgotten, so the whole y comes off',qsub(x,Q(p.y))]]),
  ln:(x,p,r)=>qs(x)+' − '+p.y+'/'+Math.pow(2,p.i)+' = '+r});
sd('32·elec7.seed','32·elec7','pole sizes, tap counts and sizes',()=>pick([pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4),Q(1,5),Q(2,5),Q(3,5),Q(4,5)]),pick([3,5,7,9,11,21,31]),pick([2,3,4,6,8,10,12])]));
//@st
const DV_r32elec7=(v,u)=>{ if(!v||!Number.isFinite(v.p)||!Number.isFinite(v.q)||!(v.p>0)||!(v.q>=1)) return false; const R={hertz:[0,9],metres:[-9,3],seconds:[-9,0],ohms:[-3,9],watts:[-9,9]}[u];
  if(!R) return v.q<=12&&v.p<=60000; for(let E=R[1];E>=R[0];E-=3){ const k=1-E; let n=BigInt(Math.round(v.p)), d=BigInt(v.q); if(k>=0) n*=BigInt(10)**BigInt(k); else d*=BigInt(10)**BigInt(-k); if(n%d===BigInt(0)){ const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } } return false; };
const V_r32elec7=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!DV_r32elec7(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r32elec7=(a,b)=>qa(a,qm(b,Q(-1)));
/* taper: a sample rate to the spacing of the bins of a block of N samples, fs/N */
const BW_r32elec7=(x,N)=>V_r32elec7(qd(x,Q(N)),'hertz',[[qd(x,Q(2*N)),'the rate is halved first, as if only half of it were spread over the bins'],[qd(x,Q(N/2)),'the plain block’s peak, two bins wide, is given'],[qd(x,Q(N/4)),'the tapered peak, four bins wide, is given']]);
T('32·elec7.bin','32·elec7','hertz','hertz','the taper technique',
  q=>{ const N=pk([64,128,256,512,1024].filter(N=>DV_r32elec7(qd(q.v,Q(N)),'hertz')&&BW_r32elec7(q.v,N).length===3)); return N?{N}:null; },
  p=>'that is the sample rate of a block of '+p.N+' samples taken for the stepped transform; its bins lie the rate over the block’s length apart, and a tone that falls between two of them smears across every bin unless the block is tapered: find the spacing of the bins in hertz',
  (p,x)=>qd(x,Q(p.N)),
  (p,x)=>BW_r32elec7(x,p.N));
/* pole-carrying: a frequency above half the sample rate folds back to the rate less the frequency */
const FW_r32elec7=(x,fs)=>V_r32elec7(SUB_r32elec7(Q(fs),x),'hertz',[[SUB_r32elec7(x,Q(fs/2)),'half the rate is taken off, not the frequency taken from the rate'],[x,'the frequency is taken to pass unfolded'],[qd(x,Q(2)),'the frequency is halved'],[qa(Q(fs),x),'the frequency is added to the rate']]);
T('32·elec7.fold','32·elec7','hertz','hertz','the pole-carrying technique',
  (q,c)=>{ const fs=pk([1000,2000,8000,16000,32000,48000].filter(fs=>qf(q.v)>fs/2&&qf(q.v)<fs&&DV_r32elec7(SUB_r32elec7(Q(fs),q.v),'hertz')&&FW_r32elec7(q.v,fs).length===3)); return fs?{fs}:null; },
  p=>'that is a frequency that an analogue filter still passes, above half of a sample rate of '+p.fs.toLocaleString('en-US')+' a second; carried to samples at that rate it folds back below half the rate, landing at the rate less the frequency, which is why a carried filter passes too much there: find where it lands in hertz',
  (p,x)=>SUB_r32elec7(Q(p.fs),x),
  (p,x)=>FW_r32elec7(x,p.fs));
/* taps-from-gain: 2M + 1 taps slid M samples late, M over the sample rate in seconds */
const LW_r32elec7=(x,M)=>V_r32elec7(qd(Q(M),x),'seconds',[[qd(Q(2*M+1),x),'every tap is counted as a sample of delay'],[qd(Q(2*M),x),'both sides of the middle tap are counted'],[qd(Q(M+1),x),'the middle tap is counted with one side']]);
T('32·elec7.late','32·elec7','hertz','seconds','the taps-from-gain technique',
  (q,c)=>{ const M=pk([5,10,20,25,50,100].filter(M=>DV_r32elec7(qd(Q(M),q.v),'seconds')&&LW_r32elec7(q.v,M).length===3)); return M?{M}:null; },
  p=>'that is the sample rate of a filter whose endless taps are kept to '+(2*p.M+1)+', '+p.M+' each side of the middle one, and slid '+p.M+' samples late so it needs no future sample; every frequency then comes out that many samples late: find the delay in seconds',
  (p,x)=>qd(Q(p.M),x),
  (p,x)=>LW_r32elec7(x,p.M));
//@src
S('32·elec7.s_rate','32·elec7','hertz','a recorder’s sample rate',()=>{ const n=pk([1000,8000,16000,32000,48000]), w=pk(WHO); return {v:Q(n),story:w+' sets a recorder at '+AT()+' to take '+n.toLocaleString('en-US')+' samples a second: a rate of '+n.toLocaleString('en-US')+' hertz.'}; });
S('32·elec7.s_hiss','32·elec7','hertz','a whine above half the rate',()=>{ const n=pk([600,700,750,800,900]), w=pk(WHO); return {v:Q(n),story:w+' hears a whine from a motor at '+AT()+', and a meter reads it at '+n+' hertz.'}; });
