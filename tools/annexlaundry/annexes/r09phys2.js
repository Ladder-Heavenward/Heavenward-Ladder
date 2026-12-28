/* 9·phys2 Can a Whole Circuit Be Swapped for One Battery and One Resistor? (physics, rung 9). Techniques: one-battery,
   steady-current, ring, diversity, split-strip, two-kinds.
   Numbers only from the page: a box of 4 V behind 2 kΩ, a volt over a kilohm a milliamp, loads of 6, 2 and 4 kΩ, a meter of M reading
   4 × M/(M + 2); a 2 mA short current; a ring of 60 m with a load 15 m along it drawing 20 A; loads adding to 100 A, 50 A at once,
   diversity 2; a strip 10 mm long with end currents 1 and 3 μA; r = 1 and R = 4, same way 2rR/(r + R), opposed (r + R)/2.
   Other voltages, resistors, rings, diversities, strips and resistances are made-up cases. No new units.
   All techniques linked; no number links, since every count on the page carries a unit. */
//@st
const F_r09phys2=a=>a.p/a.q, S_r09phys2=(a,b)=>qa(a,qn(b));
const V_r09phys2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09phys2(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* one-battery: a network's open voltage to the current a load draws, through its one resistor and the load in a row */
T('9·phys2.load','9·phys2','volts','milliamps','the one-battery technique',
  q=>{ if(!(F_r09phys2(q.v)>0)||F_r09phys2(q.v)>1000) return null; const c=pk([[2,4],[2,2],[1,3],[3,3],[2,6],[1,1],[4,8],[2,8]].filter(([R,L])=>nice(qd(q.v,Q(R+L))))); return c?{R:c[0],L:c[1]}:null; },
  p=>'that is the voltage at the two ends of a network of batteries and resistors with nothing joined, and its voltage falls '+p.R+' V for each milliamp drawn, so it acts as one battery in a row with '+p.R+' kΩ; a load of '+p.L+' kΩ is joined, and a volt over a kilohm is a milliamp: find the current the load draws, in milliamps',
  (p,x)=>qd(x,Q(p.R+p.L)),
  (p,x)=>V_r09phys2(qd(x,Q(p.R+p.L)),[[qd(x,Q(p.L)),'the network’s own resistor is left out'],[qd(x,Q(p.R)),'the current with the ends joined by a plain wire is given'],[qm(x,Q(p.L,p.R+p.L)),'the voltage across the load is given, not the current'],[qd(x,Q(p.R*p.L,p.R+p.L)),'the two resistors are put side by side, not in a row']]));
/* one-battery: an open voltage to what a meter of resistance M reads, V × M/(M + R) */
T('9·phys2.meter','9·phys2','volts','volts','the one-battery technique',
  q=>{ if(!(F_r09phys2(q.v)>0)||F_r09phys2(q.v)>1000) return null; const c=pk([[2,10],[2,6],[1,9],[2,18],[5,20],[3,9],[1,4]].filter(([R,M])=>nice(qm(q.v,Q(M,M+R))))); return c?{R:c[0],M:c[1]}:null; },
  p=>'that is the open voltage of a network that acts as one battery in a row with '+p.R+' kΩ, and a meter of '+p.M+' kΩ is joined across its ends to read it: find the meter’s reading, in volts',
  (p,x)=>qm(x,Q(p.M,p.M+p.R)),
  (p,x)=>V_r09phys2(qm(x,Q(p.M,p.M+p.R)),[[x,'the meter is taken to read the open voltage, with no sag'],[qm(x,Q(p.R,p.M+p.R)),'the drop inside the network is given, not the reading'],[qm(x,Q(p.M,p.R)),'the meter’s resistance is put over the network’s alone'],[qm(x,Q(p.M-p.R,p.M)),'the network’s share is taken off the meter’s side']]));
/* steady-current: the open voltage to the short current, open voltage over the resistor */
T('9·phys2.short','9·phys2','volts','milliamps','the steady-current technique',
  q=>{ if(!(F_r09phys2(q.v)>0)||F_r09phys2(q.v)>1000) return null; const R=pk([1,2,3,4,5,6].filter(R=>nice(qd(q.v,Q(R))))); return R?{R}:null; },
  p=>'that is the open voltage of a network that acts as one battery in a row with '+p.R+' kΩ; its ends are joined by a plain wire through a current meter, and a volt over a kilohm is a milliamp: find the short current, in milliamps, the current of its steady-current picture',
  (p,x)=>qd(x,Q(p.R)),
  (p,x)=>V_r09phys2(qd(x,Q(p.R)),[[qm(x,Q(p.R)),'the open voltage is multiplied by the resistor'],[qd(Q(p.R),x),'the resistor is put over the voltage'],[qd(x,Q(2*p.R)),'half the current is taken to go through the resistor side by side'],[x,'the voltage is read as the current']]));
/* ring: a load's current on a ring to the current in its shorter leg, in inverse proportion to the legs' lengths */
T('9·phys2.ring','9·phys2','amps','amps','the ring technique',
  q=>{ if(!(F_r09phys2(q.v)>0)||F_r09phys2(q.v)>100) return null; const c=pk([[60,15],[60,20],[60,10],[40,10],[50,10],[30,10],[60,24]].filter(([L,a])=>nice(qm(q.v,Q(L-a,L))))); return c?{L:c[0],a:c[1]}:null; },
  p=>'that is the current a heater draws at a socket '+p.a+' m along a ring of '+p.L+' m of cable fed from both ends at the fuse board: find the current in the shorter leg, in amps',
  (p,x)=>qm(x,Q(p.L-p.a,p.L)),
  (p,x)=>V_r09phys2(qm(x,Q(p.L-p.a,p.L)),[[qm(x,Q(p.a,p.L)),'the shorter leg is given the share in proportion to its own length'],[qd(x,Q(2)),'the load is split half and half'],[x,'all the current is taken along the shorter leg'],[qm(x,Q(p.L-p.a,p.a)),'the longer leg is put over the shorter, not over the whole ring']]));
/* diversity: the sum of each load's largest to the supply to size for, over the group's diversity */
T('9·phys2.supply','9·phys2','amps','amps','the diversity technique',
  q=>{ if(!(F_r09phys2(q.v)>0)||F_r09phys2(q.v)>2000) return null; const D=pk([Q(2),Q(3,2),Q(5,4),Q(3),Q(4,3),Q(5,2)].filter(D=>nice(qd(q.v,D)))); return D?{D}:null; },
  p=>'that is the sum of the largest current each load of a workshop can draw, and the records give the group a diversity of '+qs(p.D)+', the sum of the largests over the most drawn at once: find the supply to size for, in amps',
  (p,x)=>qd(x,p.D),
  (p,x)=>V_r09phys2(qd(x,p.D),[[x,'the plain sum is used'],[qm(x,p.D),'the sum is multiplied by the diversity'],[S_r09phys2(x,p.D),'the diversity is taken off the sum'],[qd(x,qa(p.D,Q(1))),'one is added to the diversity']]));
/* split-strip: the larger end current to the spot's place from the strip's middle, L/2 × (I₂ − I₁)/(I₁ + I₂) */
T('9·phys2.strip','9·phys2','microamps','millimetres','the split-strip technique',
  (q,c)=>{ if(!(F_r09phys2(q.v)>0)||F_r09phys2(q.v)>100) return null; const s=pk([[1,10],[2,10],[1,12],[3,20],[2,8],[1,6],[4,20],[1,4],[2,6],[3,12],[5,10],[1,8]].filter(([a,L])=>F_r09phys2(q.v)>a&&nice(qm(Q(L,2),qd(S_r09phys2(q.v,Q(a)),qa(q.v,Q(a))))))); return s?{a:s[0],L:s[1]}:null; },
  p=>'that is the current out of one end of a uniform strip '+p.L+' mm long where a spot of light lets current in, and the other end gives '+p.a+' μA; the current splits in inverse proportion to the distance to each end: find the spot’s distance from the strip’s middle, in millimetres',
  (p,x)=>qm(Q(p.L,2),qd(S_r09phys2(x,Q(p.a)),qa(x,Q(p.a)))),
  (p,x)=>{ const s=qd(S_r09phys2(x,Q(p.a)),qa(x,Q(p.a))); return V_r09phys2(qm(Q(p.L,2),s),[[qm(Q(p.L),s),'the whole length is used, not half'],[qm(Q(p.L),qd(x,qa(x,Q(p.a)))),'the place from the far end is given, not from the middle'],[qm(Q(p.L,2),qd(S_r09phys2(x,Q(p.a)),x)),'the difference is put over the larger current, not the sum'],[qm(Q(p.L),qd(Q(p.a),qa(x,Q(p.a)))),'the place is taken from the end with more current']]); });
/* two-kinds: the hard road's resistance to the sandwich's resistance, same way 2rR/(r + R), opposed (r + R)/2 */
T('9·phys2.kinds','9·phys2','ohms','ohms','the two-kinds technique',
  (q,c)=>{ if(!(F_r09phys2(q.v)>1)||F_r09phys2(q.v)>2000||q.v.q>4) return null; const r=pk([1,2,3,5,10].filter(r=>r<F_r09phys2(q.v))), k=pk(['point the same way','are opposed']); return r?{r,k}:null; },
  p=>'that is the resistance of one magnetised layer for the kind of electron it lets through with difficulty; the easy kind meets '+p.r+' Ω, the two kinds run side by side as two currents, each crossing both layers in a row, and the two layers '+p.k+': find the sandwich’s resistance, in ohms',
  (p,x)=>p.k==='are opposed'?qd(qa(x,Q(p.r)),Q(2)):qd(qm(Q(2*p.r),x),qa(x,Q(p.r))),
  (p,x)=>{ const o=qd(qa(x,Q(p.r)),Q(2)), s=qd(qm(Q(2*p.r),x),qa(x,Q(p.r))); return V_r09phys2(p.k==='are opposed'?o:s,[[p.k==='are opposed'?s:o,p.k==='are opposed'?'the layers are taken to point the same way':'the layers are taken to be opposed'],[qa(x,Q(p.r)),'one kind is taken to carry all the current'],[qd(qm(Q(p.r),x),qa(x,Q(p.r))),'each kind is taken to cross one layer only'],[qm(Q(2),qa(x,Q(p.r))),'the two roads are put in a row, not side by side']]); });
//@src
S('9·phys2.s_box','9·phys2','volts','a sealed sensor box',()=>{ const n=pk([4,6,8,9,12,3]), w=pk(WHO); return {v:Q(n),story:w+' finds a sealed sensor box at '+AT()+' with two ends sticking out: with nothing joined they give '+n+' volts.'}; });
S('9·phys2.s_spot','9·phys2','microamps','a distance sensor’s strip',()=>{ const n=pk([3,2,5,4,7,9]), w=pk(WHO); return {v:Q(n),story:w+' reads the brighter end of a distance sensor’s light strip at '+AT()+': '+n+' microamps.'}; });
