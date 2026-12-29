/* 27·elec How Do Three Wires Share One Load? (electrical engineering, rung 27). Techniques: share, one-line, triangle-star,
   upright-tap, swap, three-set.
   Numbers from the page: base power 100 MVA; base resistance V_b²/S_b; a resistance carried across a transformer by the square of
   its ratio (11 to 132 kV, a ratio of 12); ratings moved by the new base power over the old; one-line fault 1 over the total in
   shares, paths 0.2 + 0.1 and 0.25 + 0.1 side by side then 0.1; a street transformer 11 kV to 400 V between wires, a wire ratio of
   27.5; closeness numbers 3, 2 and 1 averaging 2 after the swaps; one wire to ground 3 over z₁ + z₂ + z₀ (0.2, 0.2, 0.1 give 6),
   against 1 over z₁ (5) for all three wires. Other bases and ratios are made-up cases.
   No link: the upright-tap technique's √3/2 and the tapped triangle's 208 V are roots, as is the base current S_b over √3 V_b. */
//@nl
const W_r27elec=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r27elec=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* one-line: a fault where all three wires meet draws 1 over the total share resistance */
nl('27·elec.fault',{cite:'the one-line technique',mk:()=>({}),
  say:(p,x,nm)=>'on a one-line drawing every generator is a push of 1 behind its resistance, and the share resistances add up to '+nm+' from the pushes to a bar where all three wires are shorted together; give the fault current in shares',
  f:x=>x.p>0?G_r27elec(qd(Q(1),x)):null,
  w:x=>W_r27elec(qd(Q(1),x),[['the total resistance is given as the current',x],['the rule for one wire to ground, 3 over the total, is used',qd(Q(3),x)],['the push is shared among the three wires',qd(Q(1),qm(x,Q(3)))],['the resistance is doubled for the way back',qd(Q(1),qm(x,Q(2)))]]),
  ln:(x,p,r)=>'i = 1 ÷ '+qs(x)+' = '+r});
/* one-line: two paths side by side, then a line in a row: ab/(a + b) + c */
nl('27·elec.paths',{cite:'the one-line technique',mk:()=>pick([{b:Q(7,20),c:Q(1,10)},{b:Q(3,10),c:Q(1,10)},{b:Q(1,2),c:Q(1,5)},{b:Q(1),c:Q(1,2)}]),
  say:(p,x,nm)=>'a fault is fed by two generator paths side by side, of '+nm+' and '+qs(p.b)+' in shares, and then through a line of '+qs(p.c)+' in a row; give the total share resistance to the fault',
  f:(x,p)=>x.p>0?G_r27elec(qa(qd(qm(x,p.b),qa(x,p.b)),p.c)):null,
  w:(x,p)=>{ const par=qd(qm(x,p.b),qa(x,p.b)); return W_r27elec(qa(par,p.c),[['the two paths are added in a row, not side by side',qa(qa(x,p.b),p.c)],['the line is left out',par],['the line is put side by side with the paths too',qd(Q(1),qa(qa(qd(Q(1),x),qd(Q(1),p.b)),qd(Q(1),p.c)))],['the two paths are averaged',qa(qd(qa(x,p.b),Q(2)),p.c)]]); },
  ln:(x,p,r)=>qs(x)+' · '+qs(p.b)+' ÷ ('+qs(x)+' + '+qs(p.b)+') + '+qs(p.c)+' = '+r});
/* three-set: one wire to ground puts the three drawings in a row, and the wire's current is 3 over z₁ + z₂ + z₀ */
nl('27·elec.ground',{cite:'the three-set technique',mk:()=>({z0:pick([Q(1,10),Q(1,5),Q(1,2),Q(1)])}),
  say:(p,x,nm)=>'a network has normal and reverse resistances z₁ = z₂ equal to '+nm+' in shares and same-set resistance z₀ = '+qs(p.z0)+'; one wire touches the ground and the other two carry nothing: give that wire’s current in shares',
  f:(x,p)=>x.p>0?G_r27elec(qd(Q(3),qa(qm(x,Q(2)),p.z0))):null,
  w:(x,p)=>{ const s=qa(qm(x,Q(2)),p.z0); return W_r27elec(qd(Q(3),s),[['the 3 is forgotten, giving only the normal part of the current',qd(Q(1),s)],['the fault is worked as all three wires shorted, 1 over z₁',qd(Q(1),x)],['the same set is left out, as if a triangle blocked it',qd(Q(3),qm(x,Q(2)))],['the reverse set is left out',qd(Q(3),qa(x,p.z0))]]); },
  ln:(x,p,r)=>'3 ÷ ('+qs(x)+' + '+qs(x)+' + '+qs(p.z0)+') = '+r});
/* share: a share on a machine's own rating moves to the grid's base by the new base power over the old */
nl('27·elec.rebase',{cite:'the share technique',mk:()=>pick([{o:50,n:100},{o:200,n:100},{o:25,n:100},{o:400,n:100},{o:100,n:300}]),
  say:(p,x,nm)=>'a maker gives a machine’s resistance as '+nm+' in shares on its own rating of '+p.o+' MVA, at the same base voltage as the grid; give its share on the grid’s base of '+p.n+' MVA',
  f:(x,p)=>x.p>0?G_r27elec(qm(x,Q(p.n,p.o))):null,
  w:(x,p)=>W_r27elec(qm(x,Q(p.n,p.o)),[['the powers are put the wrong way up',qm(x,Q(p.o,p.n))],['the ratio of powers is squared, as the voltages are',qm(x,Q(p.n*p.n,p.o*p.o))],['the share is taken to need no change',x]]),
  ln:(x,p,r)=>qs(x)+' × '+p.n+' ÷ '+p.o+' = '+r});
/* swap: after swaps at a third and two thirds of the route, every wire's closeness is the average of the three */
nl('27·elec.swap',{cite:'the swap technique',mk:()=>pick([{a:2,b:1},{a:3,b:1},{a:1,b:2},{a:4,b:2}]),
  say:(p,x,nm)=>'three power wires hang at places whose closeness numbers to a telephone wire are '+nm+', '+p.a+' and '+p.b+'; they swap places in a ring at a third and two thirds of the route: give each wire’s closeness over the whole route',
  f:(x,p)=>x.p>0?G_r27elec(qd(qa(x,Q(p.a+p.b)),Q(3))):null,
  w:(x,p)=>W_r27elec(qd(qa(x,Q(p.a+p.b)),Q(3)),[['the closeness numbers are added, not averaged',qa(x,Q(p.a+p.b))],['the wire is taken to keep its first place',x],['the sum is shared over two',qd(qa(x,Q(p.a+p.b)),Q(2))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.a+' + '+p.b+') ÷ 3 = '+r});
sd('27·elec.shares','27·elec','share resistances and closeness numbers',()=>pick([Q(1,10),Q(1,5),Q(1,4),Q(3,10),Q(2,5),Q(1,2),Q(1),Q(2),Q(3),Q(3,4)]));
//@st
const SI_r27elec=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r27elec=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r27elec(v);
const V_r27elec=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r27elec(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r27elec=v=>v.p/v.q;
/* share: a resistance on the low side seen from the high side, by the square of the transformer's ratio */
const WA_r27elec=(x,k)=>V_r27elec(qm(x,Q(k*k)),[[qm(x,Q(k)),'the ratio is used once, as for a voltage'],[qd(x,Q(k*k)),'the square of the ratio divides, as if carried from high to low'],[x,'the ohms are carried across unchanged and added as they are']]);
T('27·elec.across','27·elec','ohms','ohms','the share technique',
  q=>{ const v=F_r27elec(q.v); if(v<0.01||v>500) return null; const k=pk([2,3,5,10,12].filter(k=>OK_r27elec(qm(q.v,Q(k*k)))&&WA_r27elec(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is a resistance on the low side of a transformer that steps voltage up '+p.k+' times; voltages go in the ratio of the turns and currents in the reverse: find the resistance as seen from the high side, in ohms',
  (p,x)=>qm(x,Q(p.k*p.k)),
  (p,x)=>WA_r27elec(x,p.k));
/* share: ohms to a share of the side's base resistance, V_b² over S_b */
const ZB_r27elec=[[10,100,1],[20,100,4],[30,100,9],[40,100,16],[50,100,25]];
const WZ_r27elec=(x,c)=>V_r27elec(qd(x,Q(c[2])),[[qm(x,Q(c[2])),'the ohms are multiplied by the base, not divided'],[qd(x,Q(c[0])),'the base voltage is not squared'],[qd(x,Q(c[0]*c[0])),'the base power is left out of the base resistance']]);
T('27·elec.share','27·elec','ohms','plain numbers','the share technique',
  (q,cx)=>{ const v=F_r27elec(q.v); if(v<0.01||v>500) return null; const c=pk(ZB_r27elec.filter(c=>nice(qd(q.v,Q(c[2])))&&F_r27elec(qd(q.v,Q(c[2])))<=99&&WZ_r27elec(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is a resistance on a side of a grid with base voltage '+p.c[0]+' kV and base power '+p.c[1]+' MVA, so the side’s base resistance is '+p.c[0]+'² ÷ '+p.c[1]+' = '+p.c[2]+' ohm'+(p.c[2]===1?'':'s')+': find its share value',
  (p,x)=>qd(x,Q(p.c[2])),
  (p,x)=>WZ_r27elec(x,p.c));
/* triangle-star: currents go in the reverse of the wire voltages, 11,000 to 400, a ratio of 27.5 */
const WI_r27elec=x=>V_r27elec(qm(x,Q(55,2)),[[qm(x,Q(2,55)),'the currents are taken to go with the voltages, not against them'],[x,'the current is taken to pass through unchanged'],[qm(x,Q(55*55,4)),'the ratio is squared, as for a resistance'],[qm(x,Q(55)),'the 400 V is halved, as if the low side were split at its middle'],[qm(x,Q(11,4)),'the 400 V is read as 4 kV']]);
T('27·elec.street','27·elec','amps','amps','the triangle-star technique',
  q=>{ const v=F_r27elec(q.v); if(v<0.1||v>200) return null; return OK_r27elec(qm(q.v,Q(55,2)))&&WI_r27elec(q.v).length===3?{}:null; },
  ()=>'that is the current in each wire on the 11 kV side of a street transformer joined in triangle there and in star on the low side, 400 V between wires; power passes through, so currents go in the reverse ratio of the wire voltages: find the current in each low-side wire in amps',
  (p,x)=>qm(x,Q(55,2)),
  (p,x)=>WI_r27elec(x));
//@src
S('27·elec.s_line','27·elec','ohms','a feeder’s resistance',()=>{ const n=pk([2,4,5,8,10,16,20]), w=pk(WHO); return {v:Q(n),story:w+' reads the resistance of a short feeder off a survey at '+AT()+': '+n+' ohms.'}; });
S('27·elec.s_amps','27·elec','amps','a street transformer’s load',()=>{ const n=pk([4,8,10,12,20,40]), w=pk(WHO); return {v:Q(n),story:w+' clamps a meter on one 11 kV wire feeding a street transformer at '+AT()+': '+n+' amps.'}; });
