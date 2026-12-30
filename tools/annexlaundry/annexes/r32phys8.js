/* 32·phys8 What Does a Noise Spectrum Say? (physics, rung 32). Techniques: slope, running-sum, weighted-band, shaped-noise,
   once-a-turn, speed-curve, two-band, edge-fill, peak-pair. Numbers only from the page: octave bands 3 dB up each for flat noise,
   level for 1/f, down 3 dB for 1/f²; power per hertz halving or quartering each octave; a running sum's power about 1/ω²; the ear
   filter's band weights from 17meas123 (63 Hz −26.2 to 4000 Hz +1.0 dB); the balance point of shares along the octaves; corner k = V/L;
   high point on low point leaves the difference (40 and 30 N give 10 N, 70 N on top of each other); sensors 10 m apart, delays to
   speeds, wavelength = speed ÷ frequency, depth about a third of the wavelength; cycles a degree grow with distance (2 mm, 0.5 m and 4 m);
   each peak paired with a few after it.
   No link: the edge-fill technique has nothing to count; the shaped-noise sum ends in a square root that is not exact. */
//@nl
const W_r32phys8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r32phys8=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* slope: power per hertz k octaves up, halving or quartering each octave */
nl('32·phys8.perhz',{cite:'the slope technique',mk:()=>({k:pick([1,2,3]),m:pick([2,4])}),
  say:(p,x,nm)=>'a noise’s power per hertz is '+nm+' at one frequency and it falls '+(p.m===2?'3 dB, a halving,':'6 dB, a quartering,')+' for each octave up; give its power per hertz '+p.k+' octave'+(p.k===1?'':'s')+' higher',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,Q(Math.pow(p.m,p.k))); return OK_r32phys8(r)?r:null; },
  w:(x,p)=>W_r32phys8(qd(x,Q(Math.pow(p.m,p.k))),[['the octave-band reading, which holds '+(p.m===2?'the same power in each band':'half as much each band up')+', is given',p.m===2?x:qd(x,Q(Math.pow(2,p.k)))],['the fall is taken once, not once for each octave',qd(x,Q(p.m))],['the power is taken to rise',qm(x,Q(Math.pow(p.m,p.k)))],['the fall is counted per octave as the other kind',qd(x,Q(Math.pow(6-p.m,p.k)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.m+(p.k>1?'^'+p.k:'')+' = '+r});
/* running-sum: a running sum of flat noise has power about 1/ω², a quarter for each doubling */
nl('32·phys8.run',{cite:'the running-sum technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a running sum of flat noise has power '+nm+' at one slow turning; give its power at a turning '+p.k+' times as fast, the gain going as one over the pace',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,Q(p.k*p.k)); return OK_r32phys8(r)?r:null; },
  w:(x,p)=>W_r32phys8(qd(x,Q(p.k*p.k)),[['the gain is taken as the power, so one over the pace',qd(x,Q(p.k))],['the power is taken to grow with the pace',qm(x,Q(p.k*p.k))],['the sum is taken to pass every pace alike',x]]),
  ln:(x,p,r)=>'power as 1/ω²: '+qs(x)+' ÷ '+p.k+'² = '+r});
/* weighted-band: the balance point of the shares, with a share x in octave 0 and the rest in octave k */
nl('32·phys8.balance',{cite:'the weighted-band technique',mk:()=>({k:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a noise’s weighted power is shared between two octave bands: '+nm+' of it in the lowest, octave 0, and the rest in octave '+p.k+'; give the balance point of the shares, in octaves above the lowest band',
  f:(x,p)=>{ if(!(x.p>0)||!qlt(x,Q(1))) return null; const r=qm(qsub(Q(1),x),Q(p.k)); return OK_r32phys8(r)?r:null; },
  w:(x,p)=>W_r32phys8(qm(qsub(Q(1),x),Q(p.k)),[['the lowest band’s share is put at octave '+p.k,qm(x,Q(p.k))],['the shares are taken as equal',Q(p.k,2)],['the share left is not multiplied by its octave',qsub(Q(1),x)]]),
  ln:(x,p,r)=>qs(x)+' × 0 + (1 − '+qs(x)+') × '+p.k+' = '+r});
/* shaped-noise: the corner k = V/L */
nl('32·phys8.corner',{cite:'the shaped-noise technique',mk:()=>({L:pick([30,50,60,100,200,300])}),
  say:(p,x,nm)=>'an aircraft flies at '+nm+' metres a second through air whose gust length is '+p.L+' m; give the corner of the gust filter, k = V/L, in turnings a second',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,Q(p.L)); return OK_r32phys8(r)?r:null; },
  w:(x,p)=>W_r32phys8(qd(x,Q(p.L)),[['the length is divided by the speed',qd(Q(p.L),x)],['the speed and length are multiplied',qm(x,Q(p.L))],['the corner is taken to fall with speed, as if slower flight made quicker gusts',qd(Q(p.L,100),x)]]),
  ln:(x,p,r)=>'k = V/L = '+qs(x)+' ÷ '+p.L+' = '+r});
/* two-band: cycles a degree grow with the distance */
nl('32·phys8.cyc',{cite:'the two-band technique',mk:()=>({k:pick([2,3,4,8])}),
  say:(p,x,nm)=>'a pattern on a poster packs '+nm+' cycles into one degree of view; give the cycles a degree from '+p.k+' times as far away',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,Q(p.k)); return OK_r32phys8(r)?r:null; },
  w:(x,p)=>W_r32phys8(qm(x,Q(p.k)),[['stepping back is taken to spread the pattern out',qd(x,Q(p.k))],['the distance is squared, as for brightness',qm(x,Q(p.k*p.k))],['the distance is added',qa(x,Q(p.k))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r});
/* peak-pair: each peak is paired with a few just after it, one label a pair */
nl('32·phys8.labels',{cite:'the peak-pair technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a peak map keeps '+nm+' peaks of a clip, and each is paired with the '+p.k+' peaks just after it; give how many labels the clip makes, leaving aside the last few peaks, which have fewer after them',
  f:(x,p)=>{ const n=wh(x); return n&&n>=5&&n*p.k<=999?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r32phys8(Q(n*p.k),[['each peak is labelled alone',Q(n)],['every pair of peaks is labelled',n*(n-1)/2<=999?Q(n*(n-1)/2):null],['the pairs are halved, as if each were counted twice',n*p.k%2?null:Q(n*p.k/2)],['the peak itself is counted among its partners',Q(n*(p.k+1))]]):[]; },
  ln:(x,p,r)=>qs(x)+' × '+p.k+' = '+r});
sd('32·phys8.seed','32·phys8','powers, shares and peak counts',()=>pick([pick([Q(1,2),Q(1,3),Q(1,4),Q(2,3),Q(3,4)]),pick([4,8,16,32,64]),pick([10,20,30,40,60]),pick([50,60,100,120,150])]));
//@st
const DV_r32phys8=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)||!isFinite(v.p/v.q)) return false; const B={metres:[-9,3],seconds:[-9,0],newtons:[-6,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r32phys8=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!DV_r32phys8(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DB_r32phys8=v=>!!v&&v.p>0&&v.q>=1&&v.q<=10&&v.p/v.q<=140&&(10%v.q===0||v.q===1);
const sub_r32phys8=(a,b)=>qa(a,qm(b,Q(-1)));
/* slope: an octave band's reading to the reading k bands up, for flat or quartering noise */
T('32·phys8.band','32·phys8','decibels','decibels','the slope technique',
  (q,c)=>{ const m=pk([[3,'flat, the same power in every hertz,'],[-3,'falling 6 dB per octave in power per hertz, like 1/f²,']].flatMap(([s,w])=>[1,2,3,4].map(k=>[s,w,k])).filter(([s,w,k])=>DB_r32phys8(qa(q.v,Q(s*k)))&&qf(q.v)>=10)); return m?{s:m[0],w:m[1],k:m[2]}:null; },
  p=>'that is what an octave-band meter reads in one band for a noise that is '+p.w+' and each band is twice as wide in hertz as the one below: find its reading '+p.k+' band'+(p.k===1?'':'s')+' higher, in decibels',
  (p,x)=>qa(x,Q(p.s*p.k)),
  (p,x)=>[[x,'every band is taken to read the same'],[qa(x,Q(2*p.s*p.k)),'the slope of the power per hertz is used as the band’s step'],[sub_r32phys8(x,Q(p.s*p.k)),'the band is taken to step the other way']].filter(z=>DB_r32phys8(z[0])),{par:1});
/* weighted-band: a flat band reading to the ear-weighted reading, by the ear filter's weight for that band */
const EAR_r32phys8=[[63,Q(-131,5),'26.2 dB off'],[125,Q(-161,10),'16.1 dB off'],[250,Q(-43,5),'8.6 dB off'],[500,Q(-16,5),'3.2 dB off'],[2000,Q(6,5),'1.2 dB on'],[4000,Q(1),'1.0 dB on']];
T('32·phys8.ear','32·phys8','decibels','decibels','the weighted-band technique',
  (q,c)=>{ const m=pk(EAR_r32phys8.filter(e=>DB_r32phys8(qa(q.v,e[1]))&&qf(q.v)>=30)); return m?{f:m[0],a:m[1],s:m[2]}:null; },
  p=>'that is a flat reading of the octave band at '+p.f.toLocaleString('en-US')+' Hz; the ear filter weights that band '+p.s+' before the bands are added: find the weighted reading in decibels',
  (p,x)=>qa(x,p.a),
  (p,x)=>[[sub_r32phys8(x,p.a),'the weight is put on the wrong way'],[x,'the flat reading is taken as what the ear notices'],[qa(x,qm(p.a,Q(2))),'the weight is counted twice']].filter(z=>DB_r32phys8(z[0])),{par:1});
/* once-a-turn: a tyre's once-a-turn push mounted with its high point on the wheel's low point leaves the difference */
T('32·phys8.mount','32·phys8','newtons','newtons','the once-a-turn technique',
  (q,c)=>{ const b=pk([10,15,20,25,30].filter(b=>qf(q.v)>b+4&&qf(q.v)<=400&&q.v.q===1)); return b?{b}:null; },
  p=>'that is the size of a tyre’s once-a-turn push; the wheel under it has a once-a-turn part of '+p.b+' N, and the tyre is mounted with its high point on the wheel’s low point, so the two arrows point opposite ways: find the once-a-turn push left, in newtons',
  (p,x)=>sub_r32phys8(x,Q(p.b)),
  (p,x)=>[[qa(x,Q(p.b)),'the high point is mounted on the high point, so the sizes add'],[x,'the wheel’s part is left out'],[qd(qa(x,Q(p.b)),Q(2)),'the two sizes are averaged']],{par:1});
/* speed-curve: the delay between two sensors to the crest speed, distance over delay */
const SPD_r32phys8=(x,d)=>V_r32phys8(qd(Q(d),x),'metres a second',[[qm(x,Q(d)),'the distance is multiplied by the delay'],[qd(Q(2*d),x),'the waves are taken to cross the gap twice'],[qd(Q(d,2),x),'half the gap is used']]);
T('32·phys8.speed','32·phys8','seconds','metres a second','the speed-curve technique',
  (q,c)=>{ const d=pk([5,10,20].filter(d=>DV_r32phys8(qd(Q(d),q.v),'metres a second')&&qf(qd(Q(d),q.v))>=50&&qf(qd(Q(d),q.v))<=1000&&SPD_r32phys8(q.v,d).length===3)); return d?{d}:null; },
  p=>'that is the delay of the crests of a surface wave from one ground sensor to a second '+p.d+' m further along the line: find the crest speed in metres a second',
  (p,x)=>qd(Q(p.d),x),
  (p,x)=>SPD_r32phys8(x,p.d));
/* speed-curve: a crest speed to the wavelength at a frequency, speed over frequency */
const LAM_r32phys8=(x,f)=>V_r32phys8(qd(x,Q(f)),'metres',[[qm(x,Q(f)),'the speed is multiplied by the frequency'],[qd(x,Q(2*f)),'the frequency is doubled first'],[qd(qd(x,Q(f)),Q(3)),'the depth it stirs is given instead']]);
T('32·phys8.lambda','32·phys8','metres a second','metres','the speed-curve technique',
  q=>{ const f=pk([8,10,20,40].filter(f=>DV_r32phys8(qd(q.v,Q(f)),'metres')&&LAM_r32phys8(q.v,f).length===3)); return f?{f}:null; },
  p=>'that is the crest speed of a surface wave at '+p.f+' Hz: find its wavelength in metres',
  (p,x)=>qd(x,Q(p.f)),
  (p,x)=>LAM_r32phys8(x,p.f));
/* speed-curve: a wavelength to the depth a surface wave stirs, about a third of it */
const DEP_r32phys8=x=>V_r32phys8(qd(x,Q(3)),'metres',[[x,'the wave is taken to stir the ground to a whole wavelength'],[qm(x,Q(3)),'the wavelength is multiplied by three'],[qd(x,Q(6)),'a third of half the wavelength is taken']]);
T('32·phys8.depth','32·phys8','metres','metres','the speed-curve technique',
  q=>qf(q.v)<=200&&DV_r32phys8(qd(q.v,Q(3)),'metres')&&DEP_r32phys8(q.v).length===3?{}:null,
  ()=>'that is the wavelength of a surface wave on layered ground, and a rough first reading puts the depth it speaks for at about a third of its wavelength: find that depth in metres',
  (p,x)=>qd(x,Q(3)),
  (p,x)=>DEP_r32phys8(x));
//@src
S('32·phys8.s_band','32·phys8','decibels','an octave band of a fan',()=>{ const n=pk([55,50,45,40,38,35,30]), w=pk(WHO); return {v:Q(n),story:w+' reads one octave band of a fan’s noise at '+AT()+': '+n+' decibels.'}; });
S('32·phys8.s_tyre','32·phys8','newtons','a tyre on a drum',()=>{ const n=pk([40,30,36,48,60]), w=pk(WHO); return {v:Q(n),story:w+' has a tyre turned against a drum at '+AT()+', and its once-a-turn push is '+n+' newtons.'}; });
S('32·phys8.s_delay','32·phys8','seconds','a hammer on the ground',()=>{ const c=pk([[Q(1,20),'0.05'],[Q(1,25),'0.04'],[Q(1,10),'0.1'],[Q(1,40),'0.025']]), w=pk(WHO); return {v:c[0],story:w+' thumps the ground at '+AT()+', and the crests take '+c[1]+' seconds to pass from one sensor to the next.'}; });
