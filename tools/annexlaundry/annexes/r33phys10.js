/* 33·phys10 How Do You Hear the Inside of a Solid or a Star? (physics, rung 33). Techniques: horn, ringing-stiffness, clinging-wave,
   slant-echo, star-ringing.
   Numbers from the page: a bar free at both ends is cut half a wave long, L = c/(2f), at 20,000 a second; the step gain is the area
   ratio, the width ratio squared; a rod's first tone is c/(2L), E = ρc², ν = E/(2G) − 1 (linked turned round, E/G = 2(1 + ν)); titanium alloy 4430 and aluminium 2700 kg a
   cubic metre; the tail's shift −st grows with the time (200 ms against 5 ms, forty times); a film is c times half the echo time,
   aluminium 6420 m/s; a bending wave's speed squared goes as fh; R = (Z₂ − Z₁)/(Z₂ + Z₁); the tone spacing goes as the root of the
   mean density. Other speeds, lengths, times and ratios are cases.
   No link: the surface wave's root 2 − √(4/3) is not exact; the ripple wavelength needs a cube root and π; the slant curve
   A + B sin²θ has no B the page gives; the round trip 1/Δν in microhertz runs past what a card shows. */
//@nl
const P_r33phys10=v=>v.q===1?qs(v):'('+qs(v)+')';
const W_r33phys10=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?Q(v0):v0; if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* horn: a step at the still middle multiplies the swing by the area ratio, the width ratio squared */
nl('33·phys10.gain',{cite:'the horn technique',mk:()=>({}),
  say:(p,x,nm)=>'a round stepped horn is '+nm+' times as wide on the shaker side as on the tip side, the step at its still middle; give how many times the shaker’s swing the tip swings',
  f:x=>x.p>x.q&&x.p<=8*x.q?qm(x,x):null,
  w:x=>W_r33phys10(qm(x,x),[['the swing is taken to grow by the width ratio',x],['the width ratio is doubled, not squared',qm(x,Q(2))],['the swing is taken to grow as the volume, the width cubed',qm(x,qm(x,x))]]),
  ln:(x,p,r)=>'gain = area ratio = '+P_r33phys10(x)+'² = '+r});
/* ringing-stiffness: ν = E/(2G) − 1 turned round, E/G = 2(1 + ν), the ratio of the stretch tone's stiffness to the twist tone's */
nl('33·phys10.thins',{cite:'the ringing-stiffness technique',mk:()=>({}),
  say:(p,x,nm)=>'a solid thins by the share ν = '+nm+' of its stretch when pulled, and ν = E/(2G) − 1; give E/G, its stretch stiffness over its twist stiffness, as the tones of a rod of it would show',
  f:x=>x.p>0&&!qlt(Q(1,2),x)?qm(Q(2),qa(Q(1),x)):null,
  w:x=>W_r33phys10(qm(Q(2),qa(Q(1),x)),[['the 2 is forgotten',qa(Q(1),x)],['the 1 is left out',qm(Q(2),x)],['the sum is halved, not doubled',qd(qa(Q(1),x),Q(2))]]),
  ln:(x,p,r)=>'E/G = 2(1 + ν) = 2 × (1 + '+qs(x)+') = '+r});
/* ringing-stiffness: a share s quicker shifts each arrival by −st, so a late arrival shifts in proportion to its time */
nl('33·phys10.tail',{cite:'the ringing-stiffness technique',mk:()=>pick([{a:5,b:200},{a:10,b:100},{a:4,b:60},{a:20,b:300}]),
  say:(p,x,nm)=>'a small change of sound speed in a concrete pier moves an early arrival, '+p.a+' ms into the record, by '+nm+' microseconds; give how many microseconds it moves an arrival '+p.b+' ms into the same record',
  f:(x,p)=>x.p>0?qm(x,Q(p.b,p.a)):null,
  w:(x,p)=>W_r33phys10(qm(x,Q(p.b,p.a)),[['every arrival is taken to move by the same time',x],['the times are turned over',qm(x,Q(p.a,p.b))],['the gap between the arrivals is used, not the later time',qm(x,Q(p.b-p.a,p.a))]]),
  ln:(x,p,r)=>'δt = −st grows with t: '+qs(x)+' × '+p.b+'/'+p.a+' = '+r});
/* slant-echo: straight down a boundary echoes (Z₂ − Z₁)/(Z₂ + Z₁) of the pressure */
nl('33·phys10.echo',{cite:'the slant-echo technique',mk:()=>({d:pick([1,2,3])}),
  say:(p,x,nm)=>'a rock with Z = ρv of '+nm+' million lies over one whose Z is '+p.d+' million more; give the share of the arriving pressure echoed straight back',
  f:(x,p)=>x.p>0?qd(Q(p.d),qa(qm(x,Q(2)),Q(p.d))):null,
  w:(x,p)=>W_r33phys10(qd(Q(p.d),qa(qm(x,Q(2)),Q(p.d))),[['the difference is taken over the upper rock’s Z only',qd(Q(p.d),x)],['the difference is taken over the lower rock’s Z only',qd(Q(p.d),qa(x,Q(p.d)))],['the whole wave is taken to echo',1]]),
  ln:(x,p,r)=>'R = '+p.d+' ÷ ('+qs(x)+' + '+qs(qa(x,Q(p.d)))+') = '+r});
/* star-ringing: the spacing goes as the root of the mean density, so the density ratio is the spacing ratio squared */
nl('33·phys10.dense',{cite:'the star-ringing technique',mk:()=>({}),
  say:(p,x,nm)=>'a star of the sun’s kind has its tones spaced '+nm+' times as widely as the sun’s; give its mean density over the sun’s',
  f:x=>x.p>0&&!qe(x,Q(1))&&x.p<=30*x.q?qm(x,x):null,
  w:x=>W_r33phys10(qm(x,x),[['the spacing ratio is taken as the density ratio',x],['the ratio is turned over',qi(qm(x,x))],['the root is taken instead of the square, as if the spacing went as the density',qm(x,qm(x,x))]]),
  ln:(x,p,r)=>'ρ/ρ☉ = (Δν/Δν☉)² = '+P_r33phys10(x)+'² = '+r});
sd('33·phys10.counts','33·phys10','ratios, shifts and impedances',()=>pick([pick([2,3,4,Q(1,2),Q(1,3),Q(3,2)]),pick([Q(1,3),Q(1,4),Q(3,10),Q(1,5)]),pick([2,3,4,5,6,10,20])]));
//@st
const D_r33phys10=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f<1e-9) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V_r33phys10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!nice(v)||!D_r33phys10(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const OK_r33phys10=(r,c)=>!!r&&nice(r)&&D_r33phys10(r)&&V_r33phys10(r,c).length===3;
/* horn: metres a second along a thin bar to millimetres of a half-wave horn, L = c/(2f) */
const F_r33phys10_horn=(p,x)=>qm(x,Q(500,p.f)), W_r33phys10_horn=(p,x)=>[[qm(x,Q(1000,p.f)),'a whole wave is taken, not half'],[qm(x,Q(250,p.f)),'a quarter wave is taken, as for a bar held at one end'],[qm(x,Q(1,2*p.f)),'the metres are not turned into millimetres']];
T('33·phys10.horn','33·phys10','metres a second','millimetres','the horn technique',
  q=>{ if(qf(q.v)<500||qf(q.v)>8000) return null; const f=pk([20000,25000,30000,35000,40000].filter(f=>OK_r33phys10(F_r33phys10_horn({f},q.v),W_r33phys10_horn({f},q.v)))); return f?{f}:null; },
  p=>'that is the speed of sound along a thin bar, √(E/ρ), and the bar is to be a horn driven '+(p.f/1000)+' thousand times a second, free at both ends, so it is cut half a wave long: find its length in millimetres',
  F_r33phys10_horn, (p,x)=>V_r33phys10(F_r33phys10_horn(p,x),W_r33phys10_horn(p,x)));
/* ringing-stiffness: hertz of a rod's first lengthwise tone to metres a second, c = 2Lf */
const F_r33phys10_rod=(p,x)=>qm(x,qm(p.L,Q(2))), W_r33phys10_rod=(p,x)=>[[qm(x,p.L),'the tone is taken as one length a cycle, not there and back'],[qm(x,qm(p.L,Q(4))),'a quarter wave is taken, as for a rod held at one end'],[qm(x,qd(p.L,Q(2))),'the length is halved, not doubled']];
T('33·phys10.rod','33·phys10','hertz','metres a second','the ringing-stiffness technique',
  q=>{ if(qf(q.v)<1000||qf(q.v)>60000) return null; const c=pk([[Q(1,10),'100 mm'],[Q(1,20),'50 mm'],[Q(3,20),'150 mm'],[Q(1,5),'200 mm']].filter(([L])=>OK_r33phys10(F_r33phys10_rod({L},q.v),W_r33phys10_rod({L},q.v)))); return c?{L:c[0],t:c[1]}:null; },
  p=>'that is the first lengthwise tone of a rod '+p.t+' long lying on soft foam, free at both ends, and a first tone is c/(2L): find the speed of its squeeze waves, in metres a second',
  F_r33phys10_rod, (p,x)=>V_r33phys10(F_r33phys10_rod(p,x),W_r33phys10_rod(p,x)));
/* ringing-stiffness: hertz of a rod's first lengthwise tone to gigapascals of stretch stiffness, E = ρ(2Lf)² */
const F_r33phys10_stiff=(p,x)=>{ const c=qm(x,qm(p.L,Q(2))); return qm(qm(c,c),Q(p.r,1000000000)); }, W_r33phys10_stiff=(p,x)=>{ const E=F_r33phys10_stiff(p,x); return [[qd(E,Q(4)),'the tone is taken as c/L, not c/(2L)'],[qm(E,Q(4)),'the rod is taken as held at one end, a quarter wave long'],[qm(E,Q(2)),'ρc² is doubled, as if the wave went there and back'],[qm(E,Q(10)),'the pascals are divided by 10⁸, not 10⁹, in turning them into gigapascals'],[qd(E,Q(10)),'the pascals are divided by 10¹⁰, not 10⁹, in turning them into gigapascals']]; };
T('33·phys10.stiff','33·phys10','hertz','gigapascals','the ringing-stiffness technique',
  (q,c)=>{ if(qf(q.v)<5000||qf(q.v)>60000) return null; const m=pk([[2700,'aluminium'],[4430,'titanium alloy'],[7850,'steel']].flatMap(([r,n])=>[[Q(1,10),'100 mm'],[Q(1,20),'50 mm'],[Q(1,5),'200 mm']].map(([L,t])=>({r,n,L,t}))).filter(p=>OK_r33phys10(F_r33phys10_stiff(p,q.v),W_r33phys10_stiff(p,q.v)))); return m||null; },
  p=>'that is the first lengthwise tone of a rod of '+p.n+' '+p.t+' long, '+p.r.toLocaleString('en-US')+' kilograms a cubic metre, lying free on soft foam; a first tone is c/(2L), and the stretch stiffness is E = ρc² = ρ(2Lf)²: find E in gigapascals',
  F_r33phys10_stiff, (p,x)=>V_r33phys10(F_r33phys10_stiff(p,x),W_r33phys10_stiff(p,x)));
/* ringing-stiffness: picoseconds of echo to nanometres of film, speed times half the echo time */
const F_r33phys10_film=(p,x)=>qm(x,Q(p.c,2000)), W_r33phys10_film=(p,x)=>[[qm(x,Q(p.c,1000)),'the echo time is not halved, though it goes down and back'],[qm(x,Q(p.c,4000)),'the time is halved twice'],[qm(x,Q(p.c,200)),'a power of ten is slipped in turning picoseconds to nanometres']];
T('33·phys10.film','33·phys10','picoseconds','nanometres','the ringing-stiffness technique',
  q=>{ if(qf(q.v)<1||qf(q.v)>999) return null; const c=pk([6420,4000,5000,6000].filter(c=>OK_r33phys10(F_r33phys10_film({c},q.v),W_r33phys10_film({c},q.v)))); return c?{c}:null; },
  p=>'that is the time from a laser flash heating the top of a thin metal film to the flicker when its squeeze echo comes back up; squeeze waves run at '+p.c.toLocaleString('en-US')+' metres a second in the film'+(p.c===6420?', as in aluminium':'')+', and the echo goes down and back: find the film’s thickness in nanometres',
  F_r33phys10_film, (p,x)=>V_r33phys10(F_r33phys10_film(p,x),W_r33phys10_film(p,x)));
/* clinging-wave: a bending wave's speed squared goes as frequency times thickness */
const F_r33phys10_wall=(p,x)=>p.t?qd(x,Q(p.k)):qm(x,Q(p.k)), W_r33phys10_wall=(p,x)=>p.t?[[qd(x,Q(p.k*p.k)),'the speed is taken to fall as the thickness itself'],[qm(x,Q(p.k)),'a thinner wall is taken to carry the wave faster'],[x,'the thickness is taken not to matter']]
  :[[qm(x,Q(p.k*p.k)),'the speed is taken to grow as the frequency itself'],[qd(x,Q(p.k)),'a higher frequency is taken to slow the wave'],[x,'the frequency is taken not to matter, as for a surface wave on even ground']];
T('33·phys10.wall','33·phys10','metres a second','metres a second','the clinging-wave technique',
  q=>{ if(qf(q.v)<10||qf(q.v)>5000) return null; const c=pk([{k:2,t:1},{k:3,t:1},{k:2,t:0}].filter(p=>OK_r33phys10(F_r33phys10_wall(p,q.v),W_r33phys10_wall(p,q.v)))); return c||null; },
  p=>'that is the speed of a bending wave sent along a thin steel pipe wall, and its speed squared goes as the frequency times the wall’s thickness; '+(p.t?'it reaches a stretch thinned to 1/'+(p.k*p.k)+' of the wall: find its speed there':'the frequency is made '+(p.k*p.k)+' times as high: find its speed now')+', in metres a second',
  F_r33phys10_wall, (p,x)=>V_r33phys10(F_r33phys10_wall(p,x),W_r33phys10_wall(p,x)));
//@src
S('33·phys10.s_tone','33·phys10','hertz','a rod’s first tone',()=>{ const n=pk([15000,20000,25000,30000]), w=pk(WHO); return {v:Q(n),story:w+' taps a metal rod lying on foam at '+AT()+' and reads its first lengthwise tone: '+n.toLocaleString('en-US')+' hertz.'}; });
S('33·phys10.s_bar','33·phys10','metres a second','sound along a metal bar',()=>{ const n=pk([4000,5000,6000]), w=pk(WHO); return {v:Q(n),story:w+' reads from a maker’s sheet at '+AT()+' that sound runs along a thin bar of its metal at '+n.toLocaleString('en-US')+' metres a second.'}; });
S('33·phys10.s_echo','33·phys10','picoseconds','an echo in a thin film',()=>{ const n=pk([20,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' flashes a laser on a metal film on a chip at '+AT()+', and its echo comes back up after '+n+' picoseconds.'}; });
