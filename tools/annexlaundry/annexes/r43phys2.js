/* 43·phys2 What Else Can Electrons in a Crystal Do? (matter and materials). Techniques: cold-ratio, weak-ripple, two-hopping, swing,
   trap, orbit-level, channel, blocking, full-or-nothing. Numbers only from the page: copper 0.0420 Ω at 293 K and 0.000140 Ω at 4.2 K,
   a cold ratio of 300; v = 2.1 eV and w = 2.9 eV, gap 2|v − w|, the end state falling by v/w a cell; layers 10 nm a period in a field of
   10⁶ V/m, rungs eEa apart (10 meV); a channel per whole number of half wavelengths across; gate peaks e/C_g apart, 0.08 V for 2 × 10⁻¹⁸ F;
   a slab loses 2B_m³/(3μ₀B*) a cycle, so the loss goes as the swing cubed.
   No link: the trap technique's switch at λ = 2t and the weak ripple's 2|V_G| are a doubling with nothing else to choose (the two-hopping
   gap carries the same move); the orbit-level steps and the swing period need h/e and μ₀, which do not come out exact. */
//@nl
const W_r43phys2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0&&v<=999?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* cold-ratio: the cold ratio is 1 + ρ_shake/ρ_stray, so the shaking part over the stray part is the ratio less 1 */
nl('43·phys2.stray',{cite:'the cold-ratio technique',mk:()=>({}),
  say:(p,x,nm)=>'a metal’s cold ratio, its resistance warm over its resistance near absolute zero, is '+nm+'; give how many times its stray resistivity the warm shaking part is',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r43phys2(Q(n-1),[['the cold ratio is taken as the shaking part over the stray part, the 1 forgotten',n],['the stray part is added instead of taken away',n+1],['the ratio is halved, as if warm and cold shared it',n%2?null:n/2]]); },
  ln:(x,p,r)=>'ρ_shake/ρ_stray = '+qs(x)+' − 1 = '+r});
/* channel: the open channels of a path W wide are the whole numbers n with n half wavelengths fitting below W, n < 2W/λ_F */
nl('43·phys2.chan',{cite:'the channel technique',mk:()=>({}),
  say:(p,x,nm)=>'a narrow path is '+nm+' half Fermi wavelengths wide, and a channel is open only when a whole number of half wavelengths fits across with room to run along; give how many channels are open',
  f:x=>{ if(!(x.p>0)||x.q>4) return null; const c=Math.ceil(x.p/x.q)-1; return c>=1&&c<=60?Q(c):null; },
  w:x=>{ const c=Math.ceil(x.p/x.q)-1; return W_r43phys2(Q(c),[['the wave that only just fits is counted open, or one past it',c+1],['each spin is counted as its own channel, though 2e²/h already holds both',2*c],['a whole wavelength is taken for each channel',Math.floor(x.p/(2*x.q))],['the conductance in kilohms is given, 12.9 shared by the channels',null]]); },
  ln:(x,p,r)=>'open channels: n < '+qs(x)+', so '+r});
/* two-hopping: the gap of a chain hopping v and w in turn is 2|v − w| */
nl('43·phys2.gap',{cite:'the two-hopping technique',mk:()=>({v:pick([Q(21,10),Q(2),Q(1),Q(3,2)])}),
  say:(p,x,nm)=>'a chain hops '+(p.v.p/p.v.q)+' electronvolts inside each cell and '+nm+' electronvolts from one cell to the next, in turn; give the gap between its bands, in electronvolts',
  f:(x,p)=>{ if(!(x.p>0)||x.q>10||qe(x,p.v)) return null; const d=qa(x,qn(p.v)); const r=qm(Q(2),d.p<0?qn(d):d); return r.p<=999?r:null; },
  w:(x,p)=>{ const d=qa(x,qn(p.v)), a=d.p<0?qn(d):d; return W_r43phys2(qm(Q(2),a),[['the gap is taken as |v − w| without the 2',a],['the two hoppings are added',qm(Q(2),qa(x,p.v))],['the band width is given, 2(v + w)',qa(x,p.v)]]); },
  ln:(x,p,r)=>'gap = 2|'+(p.v.p/p.v.q)+' − '+qs(x)+'| = '+r});
/* two-hopping: the end state falls by v/w a cell, so n cells in its size is (v/w)ⁿ */
nl('43·phys2.endamp',{cite:'the two-hopping technique',mk:()=>({r:pick([Q(1,2),Q(1,3),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'a chain ends on its weak bond, the hopping inside a cell '+qs(p.r)+' of the hopping between cells; its end state has size 1 on the end site; give its size '+nm+' cells into the chain',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>6) return null; let r=Q(1); for(let i=0;i<n;i++) r=qm(r,p.r); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); let r=Q(1),r1=Q(1); for(let i=0;i<n;i++) r=qm(r,p.r); for(let i=0;i<=n;i++) r1=qm(r1,p.r); return W_r43phys2(r,[['the fall is taken as a share taken off each cell, not a factor',qm(p.r,Q(n))],['the fall is counted one cell too many',r1],['the factor is turned over, as for a chain ending on the strong bond',qi(r)]]); },
  ln:(x,p,r)=>'('+qs(p.r)+')^'+qs(x)+' = '+r});
/* full-or-nothing: below full entry a slab loses 2B_m³/(3μ₀B*) a cycle, so a swing k times as large loses k³ times as much */
nl('43·phys2.loss',{cite:'the full-or-nothing technique',mk:()=>({}),
  say:(p,x,nm)=>'a pinned superconducting slab is swung to a field '+nm+' times as large, still below full entry; give how many times as much it loses each cycle',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=9?Q(k*k*k):null; },
  w:x=>{ const k=wh(x); return W_r43phys2(Q(k*k*k),[['the loss is taken to go as the swing squared',k*k],['the loss is taken to go as the swing',k],['the 2/3 is taken as part of the growth',2*k*k*k%3?null:2*k*k*k/3]]); },
  ln:(x,p,r)=>qs(x)+'³ = '+r});
sd('43·phys2.counts','43·phys2','cold ratios, widths and counts',()=>pick([pick([50,100,300,1000]),pick([Q(5,2),Q(7,2),Q(3),Q(4),Q(9,2),Q(6)]),pick([2,3,4]),pick([Q(29,10),Q(3),Q(5,2)])]));
//@st
const D1_r43phys2=v=>{ if(!v||!(v.p>0)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r43phys2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!D1_r43phys2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const WC_r43phys2=(x,k)=>V_r43phys2(qd(x,Q(k)),[[qm(x,Q(k)),'the ratio is used the wrong way up, cold over warm'],[x,'the reading is taken not to change with the cold'],[qd(qm(x,Q(1000)),Q(k)),'the cold reading in milliohms is written as ohms']]);
/* cold-ratio: ohms of a sample warm to ohms of the same sample near absolute zero, divided by its cold ratio */
T('43·phys2.cold','43·phys2','ohms','ohms','the cold-ratio technique',
  q=>{ const k=pk([50,100,200,300,500,1000].filter(k=>{ const v=qd(q.v,Q(k)); return qf(q.v)<=100000&&D1_r43phys2(v)&&WC_r43phys2(q.v,k).length===3; })); return k?{k}:null; },
  p=>'that is the resistance of a metal sample at room temperature, read with separate contacts for the voltage; its cold ratio, warm over near absolute zero, is '+p.k+', and the shape cancels in the ratio: find its resistance dipped in liquid helium, in ohms',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>WC_r43phys2(x,p.k));
/* swing: nanometres of a layer stack's period to the millivolts dropped across one period, the spacing of the ladder's rungs */
T('43·phys2.rungs','43·phys2','nanometres','millivolts','the swing technique',
  q=>{ const E=pk([1,2,5].filter(E=>{ const v=qm(q.v,Q(E)); return qf(q.v)<=500&&D1_r43phys2(v)&&V_r43phys2(v,[[qd(q.v,Q(E)),''],[qm(q.v,Q(1000*E)),''],[qm(q.v,Q(E,2)),'']]).length===3; })); return E?{E}:null; },
  p=>'that is the period of a stack of thin layers of two semiconductors in turn, with a steady field of '+(p.E===1?'one million':p.E+' million')+' volts a metre across it, which drops '+p.E+' '+(p.E===1?'millivolt':'millivolts')+' a nanometre; an unknocked electron’s levels form a ladder spaced eEa, e times the voltage dropped across one period: find that voltage in millivolts',
  (p,x)=>qm(x,Q(p.E)),
  (p,x)=>V_r43phys2(qm(x,Q(p.E)),[[qd(x,Q(p.E)),'the period is divided by the field, not multiplied'],[qm(x,Q(1000*p.E)),'the drop is taken as volts a nanometre, not millivolts'],[qm(x,Q(p.E,2)),'one layer is taken as the period, half of it']]));
/* blocking: millivolts of a gate sweep to the electrons added, one per peak, peaks e/C_g apart */
T('43·phys2.peaks','43·phys2','millivolts','electrons','the blocking technique',
  q=>{ const c=pk([[1,160],[2,80],[4,40],[5,32],[8,20]].filter(([g,s])=>{ const n=qd(q.v,Q(s)); return n.q===1&&n.p>=2&&n.p<=999; })); return c?{g:c[0],s:c[1]}:null; },
  p=>'that is how far a gate voltage sweeps, starting on a current peak, beside a cold metal island that blocks; the gate’s capacitance to the island is '+p.g+' × 10⁻¹⁸ farads, so the peaks are e/C_g = '+p.s+' millivolts apart, one electron added per peak: find the electrons added',
  (p,x)=>qd(x,Q(p.s)),
  (p,x)=>{ const n=qd(x,Q(p.s)); return V_r43phys2(n,[[qa(n,Q(1)),'the peak the sweep starts on is counted too'],[qm(n,Q(2)),'the charging cost e²/2C is used for the spacing, so half as far apart'],[qa(n,qn(Q(1))),'only the peaks strictly between the ends are counted']]); });
//@src
S('43·phys2.s_wire','43·phys2','ohms','a copper wire sample warm',()=>{ const n=pk([21,42,63,84,126]), w=pk(WHO); return {v:Q(n,1000),story:w+' reads a sample of copper wire for a cold magnet at '+AT()+', at room temperature: '+(n/1000)+' ohms.'}; });
S('43·phys2.s_stack','43·phys2','nanometres','a stack of thin layers',()=>{ const n=pk([5,10,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' grows a stack of thin semiconductor layers at '+AT()+': '+n+' nanometres a period.'}; });
