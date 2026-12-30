/* 39·comp2 Why Did Chips Stop Getting Faster? (computing, rung 39). Techniques: switch-heat, even-shrink, leak-floor,
   cores-for-clock, heat-budget. The live web already holds stations and links for the switch-heat, even-shrink and heat-budget
   techniques (39·comp2.heat, .chip, .shrinkh, .shrunk, .area, .budget and others); this file adds the two left: leak-floor and
   cores-for-clock. Numbers from the page: tenfold less leak for each 60 mV below the opening (59.6 mV, rounded on the page to
   sixty); a leak of 10⁻⁶ needs 6 steps; with the clock in step with the voltage, N cores at clock f/N^(1/3) give off the heat of
   one at f and do N^(2/3) times the work (8 cores: half the clock, 4 times the work); a split share p gives S(N)/N^(1/3),
   S(N) = 1/((1 − p) + p/N). Core counts other than 8 are cubes (27, 64, 125) so the roots are exact; shares p are cases.
   Station: cores-for-clock, megahertz of one fast core to megahertz of each of N cores at the same heat. */
//@nl
const W_r39comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const R3_r39comp2=n=>{ const r=Math.round(Math.cbrt(n)); return r*r*r===n?r:null; };
/* leak-floor: each 60 mV below the opening cuts the leak tenfold */
nl('39·comp2.leak',{cite:'the leak-floor technique',mk:()=>({}),
  say:(p,x,nm)=>'a switch at room warmth is held '+nm+' millivolts below its opening, and its leak falls tenfold for each 60 mV; give how many tenfold steps its leak falls below its on current',
  f:x=>{ const v=wh(x); return v&&v>=6&&v<=999?Q(v,60):null; },
  w:x=>{ const v=wh(x); return v?W_r39comp2(Q(v,60),[['each 10 mV is taken as a tenfold step',Q(v,10)],['a tenfold step is taken for each 30 mV',Q(v,30)],['the opening itself is counted as a step',qa(Q(v,60),Q(1))]]):[]; },
  ln:(x,p,r)=>qs(x)+' mV ÷ 60 mV = '+r+' tenfold steps'});
/* leak-floor: a leak of one part in 10ᵏ of the on current needs a shut of 60k mV */
nl('39·comp2.floor',{cite:'the leak-floor technique',mk:()=>({}),
  say:(p,x,nm)=>'a chip can bear a leak in each off switch of one part in ten to the power '+nm+' of its on current; at room warmth, 60 mV for each tenfold step, give the least millivolts the switch must be shut below its opening',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=16?Q(60*k):null; },
  w:x=>{ const k=wh(x); return k?W_r39comp2(Q(60*k),[['each step is taken as 6 mV',Q(6*k)],['one step too many is counted',Q(60*(k+1))],['the power is taken as the millivolts',Q(k)]]):[]; },
  ln:(x,p,r)=>qs(x)+' × 60 mV = '+r+' mV'});
/* cores-for-clock: N = r³ cores, each at clock f/r and voltage V/r, give off the heat of one at f and V and do r² times the work */
nl('39·comp2.cores',{cite:'the cores-for-clock technique',mk:()=>({}),
  say:(p,x,nm)=>'one fast core is replaced by slower cores, each with its clock and its voltage cut by a factor of '+nm+', the clock in step with the voltage, as many as give off the same heat; if every part of the job splits, give how many times the work they do',
  f:x=>{ const r=wh(x); return r&&r>=2&&r<=31?Q(r*r):null; },
  w:x=>{ const r=wh(x); return r?W_r39comp2(Q(r*r),[['the cores are counted, not the work they do at their slower clock',Q(r*r*r)],['the work is taken as one core’s share of the clock',Q(r)],['the voltage is taken to stay, so the heat falls only with the clock and just '+r+' cores fit',Q(1)]]):[]; },
  ln:(x,p,r)=>{ const k=wh(x); return 'heat of a core falls by '+k+'³, so '+(k*k*k)+' cores, each at 1/'+k+' of the clock: '+(k*k*k)+' ÷ '+k+' = '+r; }});
/* cores-for-clock with a split share p: S(N)/N^(1/3), S(N) = 1/((1 − p) + p/N), N = r³ */
nl('39·comp2.split',{cite:'the cores-for-clock technique',mk:()=>({p:pick([Q(1,2),Q(3,4),Q(2,3),Q(4,5)])}),
  say:(p,x,nm)=>'one fast core is replaced by as many slower cores as the cube of '+nm+', the same heat in all, each with its clock cut by a factor of '+nm+', and a share '+qs(p.p)+' of the job splits among them; give the speed-up over the one fast core',
  f:(x,p)=>{ const r=wh(x); if(!r||r<2||r>5) return null; const s=qi(qa(qa(Q(1),qn(p.p)),qd(p.p,Q(r*r*r)))); return qd(s,Q(r)); },
  w:(x,p)=>{ const r=wh(x); if(!r) return []; const s=qi(qa(qa(Q(1),qn(p.p)),qd(p.p,Q(r*r*r)))); return W_r39comp2(qd(s,Q(r)),[['the slower clock is forgotten',s],['the whole job is taken to split',Q(r*r)],['the cores are taken to split the job at full clock',Q(r*r*r)]]); },
  ln:(x,p,r)=>{ const k=wh(x); return '1 ÷ ((1 − '+qs(p.p)+') + '+qs(p.p)+'/'+(k*k*k)+') ÷ '+k+' = '+r; }});
sd('39·comp2.counts','39·comp2','core counts, millivolts and tenfold steps',()=>pick([pick([2,2,3,4]),pick([120,180,240,300,360]),pick([3,4,5,6])]));
//@st
const D_r39comp2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
/* cores-for-clock: the clock of each of N cores at the same heat is f/N^(1/3) */
T('39·comp2.coreclk','39·comp2','megahertz','megahertz','the cores-for-clock technique',
  q=>{ const c=pk([[8,2],[27,3],[64,4]].filter(([n,r])=>[qd(q.v,Q(r)),qd(q.v,Q(n)),qd(q.v,Q(r*r)),q.v].every(D_r39comp2)&&nice(qd(q.v,Q(r))))); return c?{n:c[0],r:c[1]}:null; },
  p=>'one fast core is replaced by '+p.n+' cores that together give off the same heat, each with its clock and voltage lowered together, the heat of a core going as voltage squared times clock: find the clock of each slower core in megahertz',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>[[qd(x,Q(p.n)),'the clock is shared out among the cores'],[qd(x,Q(p.r*p.r)),'the clock is cut by the work factor, N to the power 2/3'],[x,'every core is taken to keep the full clock']]);
//@src
S('39·comp2.s_clock','39·comp2','megahertz','one fast core’s clock',()=>{ const n=pk([1200,1600,2400,2700,3200]), w=pk(WHO); return {v:Q(n),story:w+' reads the clock of one fast core in a test chip at '+AT()+': '+n.toLocaleString('en-US')+' megahertz.'}; });
