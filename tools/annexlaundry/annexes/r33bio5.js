/* 33·bio5 How Fast Does a Wave Cross Living Tissue? (biology, rung 33). Techniques: tube-pulse, shear-speed, flash-click, two-focus,
   overlap, echo-picture, pitch.
   Numbers from the page: sensors 0.5 m apart and a foot-to-foot delay of 0.05 s give 10 m/s; Eh/d = ρc², a tube 20 mm wide with a
   1 mm wall in water giving E = 2 × 10⁶ Pa; a tube four times as stiff carries the pulse twice as fast; a shake crossing 30 mm in
   20 ms runs at 1.5 m/s, G = ρc² = 2,250 Pa, E = 3ρc²; sound in water and flesh 1.5 mm a microsecond, one way for a click (2 μs,
   3 mm), down and back for an echo (80 μs, 60 mm); energy share sent back ((Z₂ − Z₁)/(Z₂ + Z₁))²; 0.5 dB a cm for each MHz, paid
   down and back; wavelength c/f (0.2 mm at 7.5 MHz) and depth detail half a click of two wavelengths; a strip of N points lit
   w points wide in steps of s gives N w/s readings against 2N unknowns. Path lengths, widths and pitches other than the page's are
   cases.
   No link: the two-focus technique solves a still-state statement by the transform, and its fine-nesses carry 4π². */
//@nl
const G_r33bio5=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const W_r33bio5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!G_r33bio5(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* echo-picture: the share of energy sent back where the push-back jumps by a ratio Z₂/Z₁ */
nl('33·bio5.share',{cite:'the echo-picture technique',mk:()=>({}),
  say:(p,x,nm)=>'sound meets a boundary where the push-back Z = ρc of the far side is '+nm+' times that of the near side; give the share of the sound’s energy sent back, ((Z₂ − Z₁)/(Z₂ + Z₁))², in percent',
  f:x=>{ if(!(x.p>0)||qe(x,Q(1))) return null; const a=qlt(x,Q(1))?qsub(Q(1),x):qsub(x,Q(1)), r=qd(a,qa(x,Q(1))); return G_r33bio5(qm(Q(100),qm(r,r))); },
  w:x=>{ const a=qlt(x,Q(1))?qsub(Q(1),x):qsub(x,Q(1)), r=qd(a,qa(x,Q(1))), R=qm(r,r); return W_r33bio5(qm(Q(100),R),[['the ratio of push-backs is not squared, as if it were the share of energy',qm(Q(100),r)],['the jump is shared over the far side alone',qm(Q(100),qm(qd(a,x),qd(a,x)))],['the share that passes on is given',qm(Q(100),qsub(Q(1),R))]]); },
  ln:(x,p,r)=>{ const a=qlt(x,Q(1))?qsub(Q(1),x):qsub(x,Q(1)); return 'R = 100 × ('+qs(a)+' ÷ '+qs(qa(x,Q(1)))+')² = '+r; }});
/* tube-pulse: a wall k² times as stiff carries the pulse k times as fast */
nl('33·bio5.stiff',{cite:'the tube-pulse technique',mk:()=>({k:pick([2,2,3])}),
  say:(p,x,nm)=>'a pulse runs at '+nm+' m/s along an elastic tube full of liquid; give its speed in a tube alike but with a wall '+(p.k*p.k)+' times as stiff, in m/s',
  f:(x,p)=>x.p>0?G_r33bio5(qm(x,Q(p.k))):null,
  w:(x,p)=>W_r33bio5(qm(x,Q(p.k)),[['the speed is taken to grow in step with the stiffness',qm(x,Q(p.k*p.k))],['a stiffer wall is taken to slow the pulse',qd(x,Q(p.k))],['the stiffness is taken to leave the speed alone',x]]),
  ln:(x,p,r)=>'c goes as √E: '+qs(x)+' × √'+(p.k*p.k)+' = '+r});
/* overlap: readings over unknowns, (N/s)·w over 2N, for a spot w points wide stepped s points */
nl('33·bio5.overlap',{cite:'the overlap technique',mk:()=>({s:pick([1,2,2,3,4])}),
  say:(p,x,nm)=>'a spot '+nm+' points wide lights a strip and is moved '+p.s+' point'+(p.s===1?'':'s')+' each time, and each point carries a size and a phase to find; give the readings over the unknowns',
  f:(x,p)=>{ const w=wh(x); return w&&w>p.s&&w<=96?G_r33bio5(Q(w,2*p.s)):null; },
  w:(x,p)=>W_r33bio5(Q(wh(x),2*p.s),[['the phase is forgotten, so one unknown a point',Q(wh(x),p.s)],['each pattern is counted as one reading',Q(1,2*p.s)],['the count is turned upside down',Q(2*p.s,wh(x))],['the step is left out, as if the spot moved a whole width',Q(1)]]),
  ln:(x,p,r)=>'(N/s)·w ÷ 2N = w ÷ 2s = '+qs(x)+' ÷ (2 × '+p.s+') = '+r});
sd('33·bio5.ratios','33·bio5','push-back ratios, pulse speeds and spot widths',()=>pick([pick([Q(2),Q(3),Q(5),Q(1,2),Q(1,3),Q(7,5)]),pick([Q(5),Q(10),Q(6),Q(8)]),pick([Q(8),Q(16),Q(24),Q(32)])]));
//@st
const SI_r33bio5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r33bio5=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r33bio5(v);
const V_r33bio5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r33bio5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* tube-pulse: seconds of foot-to-foot delay over a path of L m to the pulse speed */
const PW_r33bio5=(x,L)=>V_r33bio5(qd(L,x),[[qd(x,L),'the delay is divided by the path'],[qm(x,L),'the path and the delay are multiplied'],[qd(L,qm(x,Q(2))),'the delay is halved, as if the pulse went there and back'],[qd(qm(L,Q(2)),x),'the path is counted twice, as if the pulse came back to the first sensor']]);
T('33·bio5.pulse','33·bio5','seconds','metres a second','the tube-pulse technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>1) return null; const L=pk([Q(1,2),Q(1),Q(2),Q(1,4)].filter(L=>{ const v=qd(L,q.v); return OK_r33bio5(v)&&qf(v)>=1&&qf(v)<=40&&PW_r33bio5(q.v,L).length===3; })); return L?{L}:null; },
  p=>'that is the delay between the foot of a pressure pulse at one sensor on an elastic tube and its foot at a second sensor '+qs(p.L)+' m farther along: find the pulse’s speed in metres a second',
  (p,x)=>qd(p.L,x),
  (p,x)=>PW_r33bio5(x,p.L));
/* tube-pulse: pulse speed to the wall's stiffness, E = ρ c² d/h, in kilopascals */
const EW_r33bio5=(x,k)=>V_r33bio5(qm(qm(x,x),Q(k)),[[qm(x,x),'the width over the wall thickness is left out, so ρc² is taken as E'],[qm(x,Q(k)),'the speed is not squared'],[qd(qm(x,x),Q(k)),'the width over the thickness is turned upside down']]);
T('33·bio5.wall','33·bio5','metres a second','kilopascals','the tube-pulse technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>40) return null; const k=pk([20,20,10,16,25].filter(k=>OK_r33bio5(qm(qm(q.v,q.v),Q(k)))&&EW_r33bio5(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is the speed of a pulse along a thin-walled tube full of water, 1,000 kg a cubic metre, whose width is '+p.k+' times its wall’s thickness; the wall’s stiffness is E = ρc²d/h: find it in kilopascals',
  (p,x)=>qm(qm(x,x),Q(p.k)),
  (p,x)=>EW_r33bio5(x,p.k));
/* shear-speed: a sideways wave's speed in a soft solid that keeps its volume to its stretch stiffness, E = 3ρc² */
const HW_r33bio5=x=>V_r33bio5(qm(qm(x,x),Q(3)),[[qm(x,x),'ρc² is taken as E, but it is the sideways stiffness G'],[qm(x,Q(3)),'the speed is not squared'],[qm(qm(x,x),Q(2)),'E is taken as 2G, as if the narrowing share were 0'],[qm(qm(x,x),Q(1000)),'the density’s 1,000 is kept, so the pascals are read as kilopascals']]);
T('33·bio5.shear','33·bio5','metres a second','kilopascals','the shear-speed technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>10) return null; const v=qm(qm(q.v,q.v),Q(3)); return OK_r33bio5(v)&&HW_r33bio5(q.v).length===3?{}:null; },
  ()=>'that is the speed of a sideways shake across a soft jelly, 1,000 kg a cubic metre, that keeps its volume, so its narrowing share is a half and E = 3G = 3ρc²: find its stretch stiffness in kilopascals',
  (p,x)=>qm(qm(x,x),Q(3)),
  (p,x)=>HW_r33bio5(x));
const CW_r33bio5=x=>V_r33bio5(qm(x,Q(3,2)),[[qm(x,Q(3,4)),'the time is halved, as for an echo that goes down and back'],[qd(x,Q(3,2)),'the time is divided by the speed'],[qm(x,Q(15)),'the speed is read as 15 mm a microsecond, the point slipped'],[qm(x,Q(3,20)),'the speed is read as 0.15 mm a microsecond, the point slipped']]);
const OW_r33bio5=x=>V_r33bio5(qm(x,Q(3,4)),[[qm(x,Q(3,2)),'the round trip is not halved'],[qd(qm(x,Q(1,2)),Q(3,2)),'the half time is divided by the speed'],[qm(x,Q(3,8)),'the time is halved twice, once for each way'],[qm(x,Q(15,2)),'the speed is read as 15 mm a microsecond, the point slipped']]);
/* flash-click: microseconds after the flash to the absorber's distance, one way at 1.5 mm a microsecond */
T('33·bio5.click','33·bio5','microseconds','millimetres','the flash-click technique',
  q=>{ const v=qm(q.v,Q(3,2)); return q.v.p>0&&OK_r33bio5(v)&&qf(v)<=300&&CW_r33bio5(q.v).length===3?{}:null; },
  ()=>'that is how long after a short flash a sensor in the water hears an absorber’s click; light reaches every depth at once, so all the delay is the sound’s one-way trip at 1.5 mm a microsecond: find the absorber’s distance from the sensor in millimetres',
  (p,x)=>qm(x,Q(3,2)),
  (p,x)=>CW_r33bio5(x));
/* echo-picture: microseconds of echo to depth, half the round trip at 1.5 mm a microsecond */
T('33·bio5.echo','33·bio5','microseconds','millimetres','the echo-picture technique',
  q=>{ const v=qm(q.v,Q(3,4)); return q.v.p>0&&OK_r33bio5(v)&&qf(v)<=300&&OW_r33bio5(q.v).length===3?{}:null; },
  ()=>'that is how long after a click of sound an echo comes back to the probe from a boundary below; sound runs through flesh at 1.5 mm a microsecond and makes the trip down and back: find the boundary’s depth in millimetres',
  (p,x)=>qm(x,Q(3,4)),
  (p,x)=>OW_r33bio5(x));
/* pitch: centimetres of depth to decibels lost, 0.5 dB a cm for each MHz, paid down and back */
const LW_r33bio5=(x,f)=>V_r33bio5(qm(x,f),[[qm(x,qm(f,Q(1,2))),'the loss is paid one way only'],[x,'the pitch is left out'],[qm(x,qm(f,Q(2))),'the half decibel is taken as one']]);
T('33·bio5.loss','33·bio5','centimetres','decibels','the pitch technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>30) return null; const f=pk([Q(3),Q(5),Q(15,2),Q(10),Q(2)].filter(f=>OK_r33bio5(qm(q.v,f))&&qf(qm(q.v,f))<=150&&LW_r33bio5(q.v,f).length===3)); return f?{f}:null; },
  p=>'that is the depth of a boundary below a sound probe working at '+qs(p.f)+' MHz; flesh turns half a decibel a centimetre to heat for each MHz of pitch, paid on the way down and again on the way back: find the decibels the echo has lost',
  (p,x)=>qm(x,p.f),
  (p,x)=>LW_r33bio5(x,p.f));
//@src
S('33·bio5.s_echo','33·bio5','microseconds','an echo off a bone',()=>{ const n=pk([20,40,60,80,100,120]), w=pk(WHO); return {v:Q(n),story:w+' holds a sound probe to a forearm at '+AT()+': an echo comes back '+n+' microseconds after the click.'}; });
S('33·bio5.s_delay','33·bio5','seconds','a pulse timed along a tube',()=>{ const n=pk([20,25,40,50,100]), w=pk(WHO); return {v:Q(n,1000),story:w+' times a pulse along a soft tube at '+AT()+': its foot reaches the second sensor '+n+' milliseconds after the first.'}; });
