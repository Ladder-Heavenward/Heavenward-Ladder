/* 32·phys7 How Short Can a Flash of Light Be? (physics, rung 32). Techniques: colour-floor, side-colour lock, lined-up colours,
   self-timing, colour-path, train-comb. Numbers only from the page: floor π hν (Δν_c)²/P; lines every c/(2L), line width = spacing
   over sharpness (1.5 GHz over about 10 500, about 150 kHz); Im F = x/(1 + x²), x = 2δ/width; cavity colours c/(2L) apart (1.875 m,
   80 MHz), a flash every 2L/c (12.5 ns), width ≥ 0.44 over the band; a bell's trace √2 times the flash, squares of widths adding;
   1 J in 200 ps and in 25 fs; teeth k f_r + f_0, f_0 = (Δφ/2π) f_r, f_r = 1/T (4 ns, 250 MHz). c is taken as 3 × 10⁸ m/s, as the page does.
   No link: the stretch through glass needs ln 2 and a root that never come out exact; peak powers (5 × 10⁹ W and up) are too large
   for a card, so the colour-path technique is a number link on the squeeze alone. */
//@nl
const W_r32phys7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r32phys7=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* colour-floor: the floor goes as the cavity width squared over the power */
const FL_r32phys7=[[Q(2),Q(1),'doubled','unchanged'],[Q(1),Q(2),'unchanged','doubled'],[Q(1),Q(4),'unchanged','made four times as large'],[Q(1,2),Q(1),'halved','unchanged'],[Q(2),Q(2),'doubled','doubled'],[Q(1,2),Q(2),'halved','doubled']];
nl('32·phys7.floor',{cite:'the colour-floor technique',mk:()=>{ const c=pick(FL_r32phys7); return {a:c[0],b:c[1],sa:c[2],sb:c[3]}; },
  say:(p,x,nm)=>'a laser’s colour floor, π hν (Δν_c)² ÷ P, is '+nm+' millihertz; if its cavity width is '+p.sa+' and its power '+p.sb+', give the new floor in millihertz',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qm(x,qm(p.a,p.a)),p.b); return OK_r32phys7(r)?r:null; },
  w:(x,p)=>W_r32phys7(qd(qm(x,qm(p.a,p.a)),p.b),[['the cavity width is not squared',qd(qm(x,p.a),p.b)],['the power is taken to widen the floor',qm(qm(x,qm(p.a,p.a)),p.b)],['the floor is taken to fall as the cavity width squared',qd(qd(x,qm(p.a,p.a)),p.b)],['the power is squared as well',qd(qm(x,qm(p.a,p.a)),qm(p.b,p.b))]]),
  ln:(x,p,r)=>qs(x)+' × ('+qs(p.a)+')² ÷ '+qs(p.b)+' = '+r});
/* side-colour lock: the signed error follows Im F = x/(1 + x²), x the offset in half line widths */
nl('32·phys7.err',{cite:'the side-colour lock technique',mk:()=>({}),
  say:(p,x,nm)=>'a laser sits '+nm+' half line widths off a cavity’s line, so x = 2δ/width = '+nm+'; give the imaginary part of the cavity’s turning, x ÷ (1 + x²), which the side-colour error follows',
  f:x=>{ if(!(x.p>0)) return null; const r=qd(x,qa(Q(1),qm(x,x))); return OK_r32phys7(r)?r:null; },
  w:x=>W_r32phys7(qd(x,qa(Q(1),qm(x,x))),[['the size squared x² ÷ (1 + x²), the dip in the light sent back, is read',qd(qm(x,x),qa(Q(1),qm(x,x)))],['the error is taken to grow straight with the offset',x],['the top x is left out',qd(Q(1),qa(Q(1),qm(x,x)))],['x is not squared below',qd(x,qa(Q(1),x))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1 + ('+qs(x)+')²) = '+r});
/* side-colour lock: the line width is the spacing over the sharpness */
nl('32·phys7.width',{cite:'the side-colour lock technique',mk:()=>({F:pick([500,1000,2000,5000,10000])}),
  say:(p,x,nm)=>'a cavity’s lines are '+nm+' megahertz apart and its sharpness, spacing over width, is '+p.F.toLocaleString('en-US')+'; give the line width in kilohertz',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qm(x,Q(1000)),Q(p.F)); return OK_r32phys7(r)?r:null; },
  w:(x,p)=>W_r32phys7(qd(qm(x,Q(1000)),Q(p.F)),[['the megahertz are not turned into kilohertz',qd(x,Q(p.F))],['the spacing is multiplied by the sharpness',qm(x,Q(p.F))],['the width is doubled, as if both halves were counted again',qd(qm(x,Q(2000)),Q(p.F))],['the result is read as megahertz and turned again',qd(qm(x,Q(1000000)),Q(p.F))]]),
  ln:(x,p,r)=>'width = spacing ÷ sharpness = '+qs(x)+' MHz ÷ '+p.F+' = '+r+' kHz'});
/* lined-up colours: the number of cavity colours is the band over the spacing */
nl('32·phys7.count',{cite:'the lined-up-colours technique',mk:()=>({s:pick([50,80,100,125,200,250,500])}),
  say:(p,x,nm)=>'a laser’s band is '+nm+' gigahertz wide and its cavity colours lie '+p.s+' megahertz apart; give how many cavity colours fit in the band',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qm(x,Q(1000)),Q(p.s)); return r.q===1&&r.p>=2&&r.p<=999?r:null; },
  w:(x,p)=>W_r32phys7(qd(qm(x,Q(1000)),Q(p.s)),[['the gigahertz are not turned into megahertz',qd(x,Q(p.s))],['the band is multiplied by the spacing',qm(x,Q(p.s))],['the colours at both ends are counted as one more',qa(qd(qm(x,Q(1000)),Q(p.s)),Q(1))],['half the band is used',qd(qm(x,Q(500)),Q(p.s))]]),
  ln:(x,p,r)=>'N = band ÷ spacing = '+qs(x)+' × 1000 MHz ÷ '+p.s+' MHz = '+r});
/* lined-up colours: the shortest bell flash is 0.44 over the band */
nl('32·phys7.short',{cite:'the lined-up-colours technique',mk:()=>({}),
  say:(p,x,nm)=>'a bell-shaped band of cavity colours is '+nm+' terahertz wide at half height, the colours lined up; give the shortest flash it can make, 0.44 over the band, in femtoseconds',
  f:x=>{ if(!(x.p>0)) return null; const r=qd(Q(440),x); return OK_r32phys7(r)?r:null; },
  w:x=>W_r32phys7(qd(Q(440),x),[['the 0.44 is left out, one over the band alone',qd(Q(1000),x)],['the band is multiplied by 0.44',qm(x,Q(11,25))],['the 1/(4π) of the widths spread is used in place of the half-height 0.44',qd(Q(80),x)],['the band is halved first',qd(Q(880),x)]]),
  ln:(x,p,r)=>'width ≥ 0.44 ÷ '+qs(x)+' THz = 440 ÷ '+qs(x)+' fs = '+r+' fs'});
/* self-timing: squares of widths add, so a bell's trace has width squared twice the flash's */
nl('32·phys7.trace',{cite:'the self-timing technique',mk:()=>({}),
  say:(p,x,nm)=>'a bell-shaped flash is '+nm+' femtoseconds wide at half height; its self-timed trace is √2 times as wide, since squares of widths add: give the trace’s width squared, in square femtoseconds',
  f:x=>{ const n=wh(x); return n&&n<=22?Q(2*n*n):null; },
  w:x=>{ const n=wh(x); return n?W_r32phys7(Q(2*n*n),[['the flash’s width is doubled, not its square',Q(2*n)],['the flash’s width squared is given, as if trace and flash matched',Q(n*n)],['the trace is taken as twice as wide',Q(4*n*n)]]):[]; },
  ln:(x,p,r)=>'trace² = 2 × '+qs(x)+'² = '+r});
/* colour-path: a flash squeezed from a long swept one to a short one gains its peak power by the ratio of lengths */
nl('32·phys7.squeeze',{cite:'the colour-path technique',mk:()=>({t:pick([25,50,100,125,200,250,500])}),
  say:(p,x,nm)=>'a swept flash '+nm+' picoseconds long is amplified and squeezed back to '+p.t+' femtoseconds with its energy kept; give how many times its peak power rises',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qm(x,Q(1000)),Q(p.t)); return r.q===1&&r.p>=2&&r.p<=999?r:null; },
  w:(x,p)=>W_r32phys7(qd(qm(x,Q(1000)),Q(p.t)),[['the picoseconds are not turned into femtoseconds',qd(x,Q(p.t))],['the peak power is taken to fall',qd(Q(p.t),qm(x,Q(1000)))],['the ratio is squared, as for the energy',null],['the ratio is taken with a thousand too many',qd(qm(x,Q(1000000)),Q(p.t))]]),
  ln:(x,p,r)=>qs(x)+' ps ÷ '+p.t+' fs = '+qs(x)+' × 1000 ÷ '+p.t+' = '+r});
/* train-comb: the offset f_0 = (Δφ/2π) f_r, the slip given as a share of a whole turn */
nl('32·phys7.offset',{cite:'the train-comb technique',mk:()=>({r:pick([80,100,120,240,250,500])}),
  say:(p,x,nm)=>'a train of flashes has teeth '+p.r+' megahertz apart, and the waves slip under the outline by '+nm+' of a whole turn each flash; give the offset f_0 that slides every tooth, in megahertz',
  f:(x,p)=>{ if(!(x.p>0)||!qlt(x,Q(1))) return null; const r=qm(x,Q(p.r)); return OK_r32phys7(r)?r:null; },
  w:(x,p)=>W_r32phys7(qm(x,Q(p.r)),[['the slip is taken the other way round the turn',qm(qsub(Q(1),x),Q(p.r))],['the spacing is divided by the slip',qd(Q(p.r),x)],['the offset is taken as the slip alone, with no spacing',x],['the slip is doubled, as for the doubled light',qm(x,Q(2*p.r))]]),
  ln:(x,p,r)=>'f_0 = (Δφ/2π) f_r = '+qs(x)+' × '+p.r+' = '+r});
sd('32·phys7.seed','32·phys7','bands, widths, slips and offsets',()=>pick([pick([Q(1,2),Q(1,3),Q(1,4),Q(2),Q(3),Q(1,5)]),pick([4,8,10,11,20,22,40]),pick([2,5,10,12,20,15]),pick([200,100,50,25])]));
//@st
const DV_r32phys7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)||!isFinite(v.p/v.q)) return false; const B={metres:[-9,3],seconds:[-9,0],hertz:[0,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r32phys7=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!DV_r32phys7(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* lined-up colours: a cavity's length to the time between flashes, a round trip 2L/c, 20/3 ns a metre */
const TR_r32phys7=x=>V_r32phys7(qm(x,Q(20,3)),'nanoseconds',[[qm(x,Q(10,3)),'one way along the cavity is taken, not the round trip'],[qm(x,Q(40,3)),'the round trip is counted twice'],[qd(Q(150),x),'the colours’ spacing in megahertz is given instead']]);
T('32·phys7.trip','32·phys7','metres','nanoseconds','the lined-up-colours technique',
  q=>DV_r32phys7(qm(q.v,Q(20,3)),'nanoseconds')&&TR_r32phys7(q.v).length===3?{}:null,
  ()=>'that is the length of a laser’s cavity whose colours are lined up, so it gives one flash for each round trip of the light, 2L/c, with light at 3 × 10⁸ metres a second: find the time between flashes in nanoseconds',
  (p,x)=>qm(x,Q(20,3)),
  (p,x)=>TR_r32phys7(x));
/* lined-up colours and the lock: a cavity's length to the spacing of its colours, c/(2L) */
const SP_r32phys7=x=>V_r32phys7(qd(Q(150000000),x),'hertz',[[qd(Q(300000000),x),'the length is not doubled for the round trip'],[qd(Q(75000000),x),'the round trip is counted twice'],[qm(x,Q(20,3)),'the round-trip time in nanoseconds is given instead']]);
T('32·phys7.spacing','32·phys7','metres','hertz','the lined-up-colours technique',
  (q,c)=>DV_r32phys7(qd(Q(150000000),q.v),'hertz')&&SP_r32phys7(q.v).length===3?{}:null,
  ()=>'that is the distance between a cavity’s two mirrors; the colours it holds are those that fit whole waves in a round trip, spaced c/(2L) apart with light at 3 × 10⁸ metres a second: find the spacing of its colours in hertz',
  (p,x)=>qd(Q(150000000),x),
  (p,x)=>SP_r32phys7(x));
/* train-comb: the time between flashes to the spacing of the teeth, f_r = 1/T */
const RT_r32phys7=x=>V_r32phys7(qd(Q(1000000000),x),'hertz',[[qd(Q(500000000),x),'the spacing is halved, as if each tooth needed two flashes'],[qd(Q(1000000),x),'the nanoseconds are taken as microseconds'],[qd(Q(2000000000),x),'the spacing is doubled, as for doubled light']]);
T('32·phys7.rate','32·phys7','nanoseconds','hertz','the train-comb technique',
  (q,c)=>DV_r32phys7(qd(Q(1000000000),q.v),'hertz')&&RT_r32phys7(q.v).length===3?{}:null,
  ()=>'that is the time between the flashes of a steady train, which repeats, so it is a sum of turnings at whole multiples of its pace: find the spacing of its teeth, one over the time, in hertz',
  (p,x)=>qd(Q(1000000000),x),
  (p,x)=>RT_r32phys7(x));
//@src
S('32·phys7.s_cav','32·phys7','metres','a laser cavity',()=>{ const c=pk([[Q(3,10),'0.3'],[Q(15,8),'1.875'],[Q(1,10),'0.1'],[Q(3,2),'1.5'],[Q(3,4),'0.75']]), w=pk(WHO); return {v:c[0],story:w+' measures the mirrors of a laser cavity at '+AT()+': they are '+c[1]+' m apart.'}; });
S('32·phys7.s_train','32·phys7','nanoseconds','a train of flashes',()=>{ const n=pk([2,4,5,10,8]), w=pk(WHO); return {v:Q(n),story:w+' watches a laser at '+AT()+' that sends a flash every '+n+' nanoseconds.'}; });
