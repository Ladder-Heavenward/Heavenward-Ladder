/* 26·elec7 How Is a Filter Built From Coils and Capacitors? (electrical engineering, rung 26). Techniques: boost-and-cut, crossover,
   matching-section, notch-section, box-building, turner, leapfrog.
   Numbers from the page: τ = RC, 75 µs; the matching end Z² = R₀²(1 − ω²/ω_c²), read back to the pace; a notch section with m = 0.6 shorts the line at
   ω_c/√(1 − m²), 1.25 ω_c, 37.5 MHz for a 30 MHz cut-off; a piece (s/2)/(s² + 2) is a store 2 beside a coil 1/4; the turner shows
   r²/Z, so a store C looks like a coil r²C (10 kΩ, 100 nF, 10 H); a store across a gain of −A looks (1 + A) times larger.
   No link: the crossover's sizes and decibels come out as roots and logs (0.45, 7 dB, 25 dB); the leapfrog copy has no amount to
   carry, only which integrator feeds which; the boost-and-cut hiss share at a pace is a root. */
//@nl
const W_r26elec7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r26elec7=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* matching-section: below the cut-off Z² = R₀²(1 − ω²/ω_c²), so a matching end whose square is a share x of R₀² sits at (ω/ω_c)² = 1 − x */
nl('26·elec7.match',{cite:'the matching-section technique',mk:()=>({}),
  say:(p,x,nm)=>'a ladder of plain coil-and-store sections shows a matching end whose square is '+nm+' of R₀², and below the cut-off Z² = R₀²(1 − ω²/ω_c²): give (ω/ω_c)², the square of the pace’s share of the cut-off',
  f:x=>x.p>0&&x.p<x.q?G_r26elec7(qsub(Q(1),x)):null,
  w:x=>W_r26elec7(qsub(Q(1),x),[['the share of R₀² is read as the pace’s share',x],['the share is added to 1, not taken from it',qa(Q(1),x)],['the answer is squared again, as if it were the pace’s share itself',qm(qsub(Q(1),x),qsub(Q(1),x))]]),
  ln:(x,p,r)=>'1 − ω²/ω_c² = '+qs(x)+': (ω/ω_c)² = 1 − '+qs(x)+' = '+r});
/* box-building: a partial-fraction piece (b·s)/(s² + c) is a store 1/b beside a coil b/c */
nl('26·elec7.pair',{cite:'the box-building technique',mk:()=>({c:pick([1,2,3,4,6])}),
  say:(p,x,nm)=>'a wanted impedance in scaled units has the partial-fraction piece (b·s)/(s² + '+p.c+') with b = '+nm+'; its flip is s/b + '+p.c+'/(b·s), a store beside a coil: give the coil',
  f:(x,p)=>x.p>0?G_r26elec7(qd(x,Q(p.c))):null,
  w:(x,p)=>W_r26elec7(qd(x,Q(p.c)),[['the coil is taken as c over b, upside down',qd(Q(p.c),x)],['the store, 1 over b, is given instead of the coil',qd(Q(1),x)],['b is multiplied by c, not divided',qm(x,Q(p.c))]]),
  ln:(x,p,r)=>'flip: s/'+qs(x)+' + '+p.c+'/('+qs(x)+'s), so the coil is '+qs(x)+'/'+p.c+' = '+r});
sd('26·elec7.shares','26·elec7','shares of a cut-off pace and scaled numbers',()=>pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4),Q(3,5),Q(4,5),Q(1,6),Q(5,6),Q(1,2),Q(2),Q(3),Q(4),Q(6)]));
//@st
SING['henries']='henry';
const SI_r26elec7=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r26elec7=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26elec7(v);
const V_r26elec7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r26elec7(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r26elec7=v=>v.p/v.q;
/* notch-section: the cut-off pace to the notch pace ω_c/√(1 − m²), for m = 3/5 or 4/5 */
const NC_r26elec7=[[3,5,Q(5,4),Q(25,16),Q(4,5),Q(5,3),Q(5,2)],[4,5,Q(5,3),Q(25,9),Q(3,5),Q(5,4),Q(5)]];
const WN_r26elec7=(x,c)=>V_r26elec7(qm(x,c[2]),[[qm(x,c[3]),'the root is forgotten, so the cut-off is divided by 1 − m²'],[qm(x,c[4]),'the cut-off is multiplied by √(1 − m²), not divided'],[qm(x,c[5]),'the cut-off is divided by m, as if the line part alone set the notch'],[qm(x,c[6]),'the squares are left off, so the cut-off is divided by 1 − m']]);
T('26·elec7.notch','26·elec7','megahertz','megahertz','the notch-section technique',
  q=>{ const v=F_r26elec7(q.v); if(v<1||v>500) return null; const c=pk(NC_r26elec7.filter(c=>OK_r26elec7(qm(q.v,c[2]))&&WN_r26elec7(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is the cut-off pace of a ladder of plain coil-and-store sections; a notch section with its line part scaled by m = '+p.c[0]+'/'+p.c[1]+' keeps the same matching end, and its cross part shorts the line at the cut-off over √(1 − m²): find that notch pace in megahertz',
  (p,x)=>qm(x,p.c[2]),
  (p,x)=>WN_r26elec7(x,p.c));
/* turner: a store C on the far end of a turner of resistance r looks like a coil r²C; kilohms² × nanofarads give millihenries */
const WT_r26elec7=(x,r)=>V_r26elec7(qd(qm(x,Q(r*r)),Q(1000)),[[qd(x,Q(1000*r*r)),'the coil is taken as C over r², the turn read the wrong way up'],[qd(qm(x,Q(r)),Q(1000)),'r is used once, not squared'],[qm(x,Q(r*r)),'a nanofarad times a kilohm squared is taken as a henry, not a millihenry']]);
T('26·elec7.turn','26·elec7','nanofarads','henries','the turner technique',
  q=>{ const v=F_r26elec7(q.v); if(v<1||v>5000) return null; const r=pk([1,2,5,10,20,50].filter(r=>OK_r26elec7(qd(qm(q.v,Q(r*r)),Q(1000)))&&WT_r26elec7(q.v,r).length===3)); return r?{r}:null; },
  p=>'that is a store put on the far end of a turner, a box of two amplifiers whose near end shows r²/Z, with r = '+p.r+' kilohms; turned over, the store looks like a coil of r²C: find that coil in henries',
  (p,x)=>qd(qm(x,Q(p.r*p.r)),Q(1000)),
  (p,x)=>WT_r26elec7(x,p.r));
/* turner: a store across an amplifier of gain −A looks (1 + A) times larger */
const WM_r26elec7=(x,A)=>V_r26elec7(qm(x,Q(1+A)),[[qm(x,Q(A)),'the input end’s own swing is forgotten, so the store is multiplied by A, not 1 + A'],[qm(x,Q(A-1)),'the far end’s swing is taken off, as if the gain were +A'],[qd(x,Q(1+A)),'the store is taken to look smaller, divided by 1 + A']]);
T('26·elec7.mult','26·elec7','nanofarads','nanofarads','the turner technique',
  q=>{ const v=F_r26elec7(q.v); if(v<0.1||v>500) return null; const A=pk([4,9,19,49,99].filter(A=>OK_r26elec7(qm(q.v,Q(1+A)))&&WM_r26elec7(q.v,A).length===3)); return A?{A}:null; },
  p=>'that is a store put across an amplifier that multiplies by −'+p.A+', so one end swings by V and the other by −'+p.A+'V and it passes 1 + '+p.A+' times the current: find how large the store looks from the input, in nanofarads',
  (p,x)=>qm(x,Q(1+p.A)),
  (p,x)=>WM_r26elec7(x,p.A));
/* every part as its impedance at the pace in hand: a coil of L henries shows ωL ohms */
const WZ_r26elec7=(x,w)=>V_r26elec7(qm(x,Q(w)),[[qd(x,Q(w)),'the coil is divided by the pace, as if it were a store’s rule turned round'],[qm(x,Q(w*w)),'the pace is squared'],[qd(Q(1),qm(x,Q(w))),'the store’s rule 1/(ωC) is used for the coil']]);
T('26·elec7.coil','26·elec7','henries','ohms','the turner technique',
  (q,c)=>{ const v=F_r26elec7(q.v); if(v<0.001||v>200) return null; const w=pk([10,20,50,100,200,400,500,1000].filter(w=>OK_r26elec7(qm(q.v,Q(w)))&&WZ_r26elec7(q.v,w).length===3)); return w?{w}:null; },
  p=>'that is a coil, real or made by a turner, written as its impedance at the pace in hand, '+p.w+' radians a second; a coil shows iωL, of size ωL: find that size in ohms',
  (p,x)=>qm(x,Q(p.w)),
  (p,x)=>WZ_r26elec7(x,p.w));
/* boost-and-cut: the cut's resistor and store give τ = RC; a kilohm times a nanofarad is a microsecond */
const WR_r26elec7=(x,c)=>V_r26elec7(qm(x,Q(c)),[[qd(x,Q(c)),'the resistor is divided by the store, not multiplied'],[qm(x,Q(1000*c)),'a kilohm times a nanofarad is taken as a millisecond'],[qd(qm(x,Q(c)),Q(1000)),'a kilohm times a nanofarad is taken as a nanosecond']]);
T('26·elec7.tau','26·elec7','kilohms','microseconds','the boost-and-cut technique',
  q=>{ const v=F_r26elec7(q.v); if(v<0.1||v>200) return null; const c=pk([1,2,5,10,15,25,50,100].filter(c=>OK_r26elec7(qm(q.v,Q(c)))&&WR_r26elec7(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is the resistor of a cut, a resistor and a store of '+p.c+' nanofarads in a row with the output taken across the store; the cut is 1/(1 + iωτ) with τ = RC, and a kilohm times a nanofarad is a microsecond: find τ in microseconds',
  (p,x)=>qm(x,Q(p.c)),
  (p,x)=>WR_r26elec7(x,p.c));
//@src
S('26·elec7.s_store','26·elec7','nanofarads','a store for a filter',()=>{ const n=pk([10,20,47,50,100,220,470]), w=pk(WHO); return {v:Q(n),story:w+' takes a store from a parts drawer at '+AT()+' to build a filter: '+n+' nanofarads.'}; });
S('26·elec7.s_cut','26·elec7','megahertz','a transmitter’s filter',()=>{ const n=pk([10,20,30,40,60,80]), w=pk(WHO); return {v:Q(n),story:w+' sets the cut-off of a low-pass ladder after a transmitter at '+AT()+': '+n+' megahertz.'}; });
S('26·elec7.s_res','26·elec7','kilohms','a resistor for a cut',()=>{ const n=pk([1,2,3,5,10,15,20,75]), w=pk(WHO); return {v:Q(n),story:w+' fits the resistor of a cut after a noisy link at '+AT()+': '+n+' kilohms.'}; });
