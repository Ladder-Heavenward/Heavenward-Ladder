/* 32·elec9 How Can You See a Sound Change Over Time? (electrical, rung 32). Techniques: outline-and-pitch, hit-slicing,
   noise-sample, stretch-without-pitch, sifting, echo-product.
   Numbers only from the page: z = f + i·f̃, outline |z|, pitch = turns of angle a sample × the rate; a hit where short-time energy
   jumps past 4 times; 120 a minute 0.5 s apart, 100 a minute 0.6 s apart; |X|² − N kept, never below 0; stretches of 2048 samples
   every 512, bin k expects k × 512/2048 whole turns, three-quarter speed four thirds as long; the halfway curve ½(upper + lower);
   the ghost at (f₁ + f₂)/2 and a chirp’s pitch c·t. Readings, rates and times are cases (partner readings from whole right triangles).
   All techniques linked. */
//@nl
const W_r32elec9=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r32elec9=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* outline-and-pitch: the outline is the size of f + i·f̃, with the partner a fixed share of the record */
const OP_r32elec9=[[Q(3,4),Q(5,4)],[Q(4,3),Q(5,3)],[Q(5,12),Q(13,12)],[Q(12,5),Q(13,5)]];
nl('32·elec9.outline',{cite:'the outline-and-pitch technique',mk:()=>{ const c=pick(OP_r32elec9); return {r:c[0],s:c[1]}; },
  say:(p,x,nm)=>'at one instant a record reads '+nm+' and its quarter-turn partner reads '+qs(p.r)+' of that; give the outline there, the size of the complex number record + i·partner',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,p.s); return OK_r32elec9(r)?r:null; },
  w:(x,p)=>W_r32elec9(qm(x,p.s),[['the record alone is taken as the outline',x],['the record and partner are added as plain numbers',qm(x,qa(Q(1),p.r))],['the sum of squares is not rooted',qm(qm(x,x),qa(Q(1),qm(p.r,p.r)))],['the partner alone is taken',qm(x,p.r)]]),
  ln:(x,p,r)=>'√('+qs(x)+'² + ('+qs(qm(x,p.r))+')²) = '+r});
/* hit-slicing: a hit needs the next window’s energy past 4 times this one’s */
nl('32·elec9.hit',{cite:'the hit-slicing technique',mk:()=>({}),
  say:(p,x,nm)=>'one window’s short-time energy is '+nm+', the sum of the squares of its samples; a hit is marked where the next window’s energy over this one passes 4: give the energy the next window must pass',
  f:x=>{ if(!(x.p>0)) return null; const r=qm(x,Q(4)); return OK_r32elec9(r)?r:null; },
  w:x=>W_r32elec9(qm(x,Q(4)),[['the ratio is taken as a rise of 4, added',qa(x,Q(4))],['the ratio is read on the sizes, so the energy rises by 16',qm(x,Q(16))],['the ratio is taken as a drop',qd(x,Q(4))]]),
  ln:(x,p,r)=>'4 × '+qs(x)+' = '+r});
/* hit-slicing: a loop at n hits a minute lays its slices 60/n seconds apart */
nl('32·elec9.space',{cite:'the hit-slicing technique',mk:()=>({}),
  say:(p,x,nm)=>'a drum loop is laid down at '+nm+' beats a minute, one slice a beat: give how many seconds apart the slices start',
  f:x=>{ const n=wh(x); if(!n||n<6||n>600) return null; const r=Q(60,n); return OK_r32elec9(r)?r:null; },
  w:x=>{ const n=wh(x); return W_r32elec9(Q(60,n),[['the beats are divided by 60, not 60 by the beats',Q(n,60)],['the beats a minute are read as beats a second',Q(1,n)],['two slices are taken a beat',Q(30,n)]]); },
  ln:(x,p,r)=>'60 ÷ '+qs(x)+' = '+r});
/* noise-sample: a bin keeps its energy less the fan’s average there, never below 0 */
nl('32·elec9.wipe',{cite:'the noise-sample technique',mk:()=>({n:pick([1,2,3,Q(1,2),Q(3,2)])}),
  say:(p,x,nm)=>'one bin of a stretch holds energy '+nm+', and over the fan alone that bin averaged '+qs(Q(p.n))+': give the energy kept, the bin’s less the fan’s average, never below 0',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qsub(x,Q(p.n)); return r.p>0&&OK_r32elec9(r)?r:null; },
  w:(x,p)=>W_r32elec9(qsub(x,Q(p.n)),[['the fan’s energy is added, not taken away',qa(x,Q(p.n))],['the bin is left as it was',x],['the sizes are taken away, not the energies, and the rest squared',(()=>{ const d=qsub(x,Q(p.n)); return qm(d,d); })()]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(Q(p.n))+' = '+r});
/* stretch-without-pitch: bin k of a 2048-sample stretch expects k × 512/2048 whole turns between stretches 512 apart */
nl('32·elec9.turns',{cite:'the stretch-without-pitch technique',mk:()=>({}),
  say:(p,x,nm)=>'short-stretch spectra of 2048 samples start every 512 samples; give how many turns the angle of bin '+nm+' is expected to advance from one stretch to the next, the bin number × 512 ÷ 2048',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=400?Q(n,4):null; },
  w:x=>{ const n=wh(x); return W_r32elec9(Q(n,4),[['the bin number is taken as the turns',Q(n)],['the spacing over the stretch is turned over',Q(4*n)],['the stretch’s half, 1024, is used',Q(n,2)]]); },
  ln:(x,p,r)=>qs(x)+' × 512 ÷ 2048 = '+r});
/* sifting: the halfway curve between the peak curve and the dip curve, ½(upper + lower) */
nl('32·elec9.sift',{cite:'the sifting technique',mk:()=>({d:pick([1,2,3,4,Q(1,2)])}),
  say:(p,x,nm)=>'at one instant the smooth curve through a record’s peaks reads '+nm+' and the curve through its dips reads −'+qs(Q(p.d))+': give the halfway curve there, the value the next round of sifting takes away',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qsub(x,Q(p.d)),Q(2)); return r.p>0&&OK_r32elec9(r)?r:null; },
  w:(x,p)=>W_r32elec9(qd(qsub(x,Q(p.d)),Q(2)),[['the dip curve’s sign is lost, so the two are added',qd(qa(x,Q(p.d)),Q(2))],['the sum is not halved',qsub(x,Q(p.d))],['the peak curve alone is taken',x]]),
  ln:(x,p,r)=>'½('+qs(x)+' + (−'+qs(Q(p.d))+')) = '+r});
sd('32·elec9.seed','32·elec9','readings, bins and beats',()=>pick([pick([60,80,90,100,120,150]),pick([4,8,12,20,40,100]),pick([2,3,4,5,Q(5,2),Q(7,2)])]));
//@st
const DV_r32elec9=(v,u)=>{ if(!v||!Number.isFinite(v.p)||!Number.isFinite(v.q)||!(v.p>0)||!(v.q>=1)) return false; const R={hertz:[0,9],metres:[-9,3],seconds:[-9,0],ohms:[-3,9],watts:[-9,9]}[u];
  if(!R) return v.q<=12&&v.p<=60000; for(let E=R[1];E>=R[0];E-=3){ const k=1-E; let n=BigInt(Math.round(v.p)), d=BigInt(v.q); if(k>=0) n*=BigInt(10)**BigInt(k); else d*=BigInt(10)**BigInt(-k); if(n%d===BigInt(0)){ const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } } return false; };
const V_r32elec9=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!DV_r32elec9(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* outline-and-pitch: a sample rate to the pitch, the angle’s advance a sample in turns times the rate */
const PW_r32elec9=(x,n)=>V_r32elec9(qd(x,Q(n)),'hertz',[[qm(x,Q(n)),'the rate is multiplied by the samples a turn'],[qd(x,Q(2*n)),'the turn is taken as half a turn, π for 2π'],[qd(qm(x,Q(2)),Q(n)),'the angle is not divided by 2π but by π']]);
T('32·elec9.pitch','32·elec9','hertz','hertz','the outline-and-pitch technique',
  q=>{ const n=pk([40,50,80,100,125,200,250,400].filter(n=>DV_r32elec9(qd(q.v,Q(n)),'hertz')&&PW_r32elec9(q.v,n).length===3)); return n?{n}:null; },
  p=>'that is the sample rate of a plucked string’s record; the angle of its quarter-turn partner z advances 1/'+p.n+' of a turn from each sample to the next, and the pitch is the angle’s advance over 2π times the rate: find the pitch in hertz',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>PW_r32elec9(x,p.n));
/* hit-slicing: seconds between hits at one tempo to seconds between slices at another, spacing × old ÷ new */
const TP_r32elec9=[[120,100],[100,120],[120,90],[90,120],[120,80],[100,80],[80,100],[60,90]];
const SW_r32elec9=(x,a,b)=>V_r32elec9(qm(x,Q(a,b)),'seconds',[[qm(x,Q(b,a)),'the tempo ratio is put the wrong way up'],[x,'the slices are taken to keep their spacing'],[qa(x,Q(Math.abs(a-b),60)),'the beats a minute’s difference is added as seconds']]);
T('32·elec9.slow','32·elec9','seconds','seconds','the hit-slicing technique',
  q=>{ const c=pk(TP_r32elec9.filter(([a,b])=>DV_r32elec9(qm(q.v,Q(a,b)),'seconds')&&qf(q.v)<=4&&SW_r32elec9(q.v,a,b).length===3)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the spacing of the hits in a loop played at '+p.a+' beats a minute; the loop is cut into one slice a hit and the slices laid down for '+p.b+' beats a minute, so no hit changes its sound: find the new spacing in seconds',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>SW_r32elec9(x,p.a,p.b));
/* stretch-without-pitch: seconds of a record to seconds when played at a fraction of its speed in the same key */
const SP_r32elec9=[[Q(3,4),'three quarters'],[Q(1,2),'half'],[Q(3,2),'one and a half times'],[Q(5,4),'five quarters of']];
const XW_r32elec9=(x,s)=>V_r32elec9(qd(x,s),'seconds',[[qm(x,s),'the length is multiplied by the speed, not divided'],[x,'the length is taken to stay, only the pitch held'],[qa(x,qm(x,qsub0_r32elec9(s))),'the speed’s shortfall is added to the length']]);
const qsub0_r32elec9=s=>qa(Q(1),qm(s,Q(-1)));
T('32·elec9.stretch','32·elec9','seconds','seconds','the stretch-without-pitch technique',
  q=>{ const c=pk(SP_r32elec9.filter(c=>DV_r32elec9(qd(q.v,c[0]),'seconds')&&XW_r32elec9(q.v,c[0]).length===3)); return c?{s:c[0],t:c[1]}:null; },
  p=>'that is the length of a recorded tune; short-stretch spectra are laid down at a new spacing, each bin’s phase advanced by its true frequency, so it plays at '+p.t+' its speed in the same key: find its new length in seconds',
  (p,x)=>qd(x,p.s),
  (p,x)=>XW_r32elec9(x,p.s));
/* echo-product: hertz of one tone to the ghost midway between it and a second tone */
const GW_r32elec9=(x,f)=>V_r32elec9(qd(qa(x,Q(f)),Q(2)),'hertz',[[qa(x,Q(f)),'the two tones are added, not averaged'],[qd(qa(x,qm(Q(f),Q(-1))),Q(2)),'half the difference is given'],[qa(x,qm(Q(f),Q(-1))),'the swing’s rate, the difference, is given']].map(c=>[c[0].p<0?qm(c[0],Q(-1)):c[0],c[1]]));
T('32·elec9.ghost','32·elec9','hertz','hertz','the echo-product technique',
  (q,c)=>{ const f=pk([100,200,300,440,500,800,1000].filter(f=>!qe(q.v,Q(f))&&DV_r32elec9(qd(qa(q.v,Q(f)),Q(2)),'hertz')&&GW_r32elec9(q.v,f).length===3)); return f?{f}:null; },
  p=>'that is one of two steady tones sounding together, the other at '+p.f.toLocaleString('en-US')+' Hz; the echo-product map draws each and a swinging ghost midway between them, where nothing sounds: find where the ghost sits in hertz',
  (p,x)=>qd(qa(x,Q(p.f)),Q(2)),
  (p,x)=>GW_r32elec9(x,p.f),{par:1});
/* echo-product: seconds into a chirp to its pitch c·t, where the map puts all its weight */
const CW_r32elec9=(x,c)=>V_r32elec9(qm(x,Q(c)),'hertz',[[qm(x,Q(c,2)),'the pitch is halved, the rate of the angle’s square taken'],[qm(x,Q(2*c)),'the slope of c·t² is taken without the half'],[qd(Q(c),x),'the rise is divided by the time']]);
T('32·elec9.chirp','32·elec9','seconds','hertz','the echo-product technique',
  q=>{ const c=pk([100,200,250,400,500,1000].filter(c=>DV_r32elec9(qm(q.v,Q(c)),'hertz')&&CW_r32elec9(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is the time since a chirp e^(iπct²) began, its pitch rising by c = '+p.c+' hertz each second; the echo-product map puts all its weight on the line where the pitch is c·t: find the pitch at that time in hertz',
  (p,x)=>qm(x,Q(p.c)),
  (p,x)=>CW_r32elec9(x,p.c));
//@src
S('32·elec9.s_loop','32·elec9','seconds','a drum loop',()=>{ const n=pk([[1,2],[3,4],[2,5],[3,2],[3,5]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' times a drum loop at '+AT()+': its hits come '+qs(Q(n[0],n[1]))+' seconds apart.'}; });
S('32·elec9.s_tune','32·elec9','seconds','a fiddle tune',()=>{ const n=pk([12,15,24,30,36,45,60]), w=pk(WHO); return {v:Q(n),story:w+' records a fiddle tune at '+AT()+': it lasts '+n+' seconds.'}; });
S('32·elec9.s_rate','32·elec9','hertz','a guitar record’s sample rate',()=>{ const n=pk([8000,16000,32000,48000,40000]), w=pk(WHO); return {v:Q(n),story:w+' records a plucked guitar string at '+AT()+', sampled '+n.toLocaleString('en-US')+' times a second: a rate of '+n.toLocaleString('en-US')+' hertz.'}; });
