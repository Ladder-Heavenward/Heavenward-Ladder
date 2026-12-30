/* 33·strc2 How Do Solids Yield, Toughen and Slip at Small Scales? (structural, rung 33). Techniques: flow, shear-line, swelling-band,
   knock-count, washboard, switch-crowd, scratch. Numbers only from the page: a strip pulled by σ less its mean squeeze σ/3 leaves
   (2σ/3, −σ/3, −σ/3); a direction held from stretching carries the mean of the other two (σ_x/2 in the wide plate; Y = 250 MPa);
   the toughening grows as √h; the shift of the snap-to-bend warmth grows as √(φt) (40 °C at 10¹⁹, 80 at four times that); a switch
   crowd rising from −1 gives (u + 1)²/2 − 1 and falling from 1 gives 1 − (1 − u)²/2; the shape ratio R = (σ₂ − σ₃)/(σ₁ − σ₃) and,
   on the plane at equal angles to the axes, n·σn = (1 + R)/3. Other stresses, doses and widths are cases.
   No link: the shear-line technique ((2 + π)k and k = Y/√3 are never exact); the washboard technique (its divide 4π²U₀/a² carries π);
   the knock count itself (its three factors are powers of ten the walk cannot carry). */
//@nl
const W_r33strc2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* flow: a strip pulled by σ, less the mean squeeze σ/3, has 2σ/3 left along the pull */
nl('33·strc2.left',{cite:'the flow technique',mk:()=>({}),
  say:(p,x,nm)=>'a narrow strip of metal is pulled along its length by '+nm+' megapascals, with no stress across it; give what is left along the pull once the mean squeeze is taken off, the part that sets each step of stretch',
  f:x=>{ if(!x||!(x.p>0)) return null; const r=qm(x,Q(2,3)); return r.p<=999&&r.q<=12?r:null; },
  w:x=>W_r33strc2(qm(x,Q(2,3)),[['the mean squeeze itself is given',qm(x,Q(1,3))],['the mean squeeze is left in',x],['the mean is taken over two directions, not three',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(x)+'/3 = '+r});
/* scratch: the shape ratio R = (σ₂ − σ₃)/(σ₁ − σ₃), from σ₂'s height above σ₃ and the whole spread σ₁ − σ₃ */
const RW_r33strc2=(x,p)=>{ const r=qd(x,Q(p.g)); return [r,W_r33strc2(r,[['the ratio is measured down from the greatest stress',qd(qsub(Q(p.g),x),Q(p.g))],['the height is put over the gap above σ₂, not the whole spread',qd(x,qsub(Q(p.g),x))],['the ratio is turned over',qd(Q(p.g),x)],['the height is added to the spread below',qd(x,qa(Q(p.g),x))],['the flow technique’s shape reading is given',qsub(qd(qm(Q(2),x),Q(p.g)),Q(1))]])]; };
nl('33·strc2.ratio',{cite:'the scratch technique',mk:()=>({g:pick([12,24,36,60,72,120])}),
  say:(p,x,nm)=>'faults in a quarry slid under one stress whose greatest and least main stresses are '+p.g+' megapascals apart, and whose middle one stands '+nm+' megapascals above the least; give the shape ratio the scratches give back, (σ₂ − σ₃)/(σ₁ − σ₃)',
  f:(x,p)=>{ if(!x||!(x.p>0)||!qlt(x,Q(p.g))) return null; const [r,w]=RW_r33strc2(x,p); return r.q<=12&&w.length===3?r:null; },
  w:(x,p)=>RW_r33strc2(x,p)[1],
  ln:(x,p,r)=>'R = '+qs(x)+'/'+p.g+' = '+r});
/* scratch: on the plane at equal angles to the three axes, the straight push is n·σn = (1 + R)/3 */
nl('33·strc2.plane',{cite:'the scratch technique',mk:()=>({}),
  say:(p,x,nm)=>'a stress shifted and scaled to diag(1, R, 0) has shape ratio R = '+nm+'; give the straight push n·σn on the plane whose normal makes equal angles with the three axes, n = (1, 1, 1)/√3',
  f:x=>{ if(!x||!(x.p>0)||qlt(Q(1),x)) return null; const r=qd(qa(Q(1),x),Q(3)); return r.q<=12?r:null; },
  w:x=>W_r33strc2(qd(qa(Q(1),x),Q(3)),[['the 1 on the first axis is left out',qd(x,Q(3))],['√3 is not squared, so only √3 divides',qa(Q(1),x)],['the push is shared over two axes, not three',qd(qa(Q(1),x),Q(2))]]),
  ln:(x,p,r)=>'n·σn = (1 + '+qs(x)+')/3 = '+r});
/* switch-crowd: rising from −1 to u, output (u + 1)²/2 − 1 */
nl('33·strc2.rise',{cite:'the switch-crowd technique',mk:()=>({}),
  say:(p,x,nm)=>'a crowd of switches is spread evenly over the triangle of up and down levels from −1 to 1, all off; the input rises to '+nm+'; give the output, the area on less the area off, over the whole',
  f:x=>{ if(!x||!qlt(Q(1,3),x)||qlt(Q(1),x)) return null; const u=qa(x,Q(1)), r=qsub(qd(qm(u,u),Q(2)),Q(1)); return r.p>0&&r.q<=12?r:null; },
  w:x=>{ const u=qa(x,Q(1)), r=qsub(qd(qm(u,u),Q(2)),Q(1)); return W_r33strc2(r,[['the area on is given, the area off not taken away',qd(qm(u,u),Q(2))],['the output is taken to follow the input',x],['the triangle’s half is left out',qsub(qm(u,u),Q(1))]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1)²/2 − 1 = '+r});
/* switch-crowd: falling from 1 to u, output 1 − (1 − u)²/2 */
nl('33·strc2.fall',{cite:'the switch-crowd technique',mk:()=>({}),
  say:(p,x,nm)=>'a crowd of switches is spread evenly over the triangle of up and down levels from −1 to 1, all on; the input falls to '+nm+'; give the output, the area on less the area off, over the whole',
  f:x=>{ if(!x||!(x.p>0)||!qlt(x,Q(1))) return null; const v=qsub(Q(1),x), r=qsub(Q(1),qd(qm(v,v),Q(2))); return r.q<=12?r:null; },
  w:x=>{ const v=qsub(Q(1),x); return W_r33strc2(qsub(Q(1),qd(qm(v,v),Q(2))),[['the output is taken to follow the input',x],['the triangle’s half is left out',qsub(Q(1),qm(v,v))],['the area turned off is given',qd(qm(v,v),Q(2))]]); },
  ln:(x,p,r)=>'1 − (1 − '+qs(x)+')²/2 = '+r});
/* swelling-band: the toughening grows as √h, so a band k² times as wide gives k times the rise */
nl('33·strc2.band',{cite:'the swelling-band technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'swelling grains in a band along a crack’s wake raise a ceramic’s toughness by '+nm+' MPa√m; give the rise for a band '+(p.k*p.k)+' times as wide, all else the same',
  f:(x,p)=>x&&x.p>0?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r33strc2(qm(x,Q(p.k)),[['the rise is taken to grow as the width',qm(x,Q(p.k*p.k))],['the band’s width is taken to change nothing',x],['the root is turned over, as if a wider band clamped less',qd(x,Q(p.k))]]),
  ln:(x,p,r)=>'ΔK ∝ √h: '+qs(x)+' × √'+(p.k*p.k)+' = '+r});
sd('33·strc2.levels','33·strc2','inputs, stresses and toughness rises',()=>pick([pick([Q(1,2),Q(2,3),Q(1,3),Q(3,4),Q(1,4),Q(1)]),pick([24,30,48,50,60,70,72]),pick([1,2,3])]));
//@st
const B_r33strc2={volts:[-9,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],seconds:[-9,0],pascals:[-3,9],newtons:[-6,9]};
const OK_r33strc2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const m=/^([a-z]+)/.exec(String(u||'')); if(!m) return false;
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B_r33strc2[b]) continue; const [lo,hi]=B_r33strc2[b];
    for(let E=-9;E<=9;E+=3){ if(E<lo||E>hi) continue; const k=e-E+1, T=BigInt(10); let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r33strc2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r33strc2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* flow: a wide plate pulled by σ_x, its width held, carries σ_x/2 across (the mean of the other two) */
const HW_r33strc2=x=>V_r33strc2(qd(x,Q(2)),'megapascals',[[qd(x,Q(3)),'the mean of all three directions is taken'],[x,'the held direction is taken to carry the whole pull'],[qm(x,Q(2,3)),'the stress less the mean squeeze along the pull is given'],[qd(x,Q(4)),'the mean is halved twice']]);
T('33·strc2.held','33·strc2','megapascals','megapascals','the flow technique',
  q=>{ const r=qd(q.v,Q(2)); return qf(q.v)<=1000&&OK_r33strc2(r,'megapascals')&&HW_r33strc2(q.v).length===3?{}:null; },
  ()=>'that is the pull along a very wide plate of yielding metal, held from stretching across its width and free through its thickness; a direction held from stretching carries the mean of the other two stresses: find the stress across the width in megapascals',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>HW_r33strc2(x));
/* knock-count: the shift of the snap-to-bend warmth goes as the square root of the neutrons received */
const KW_r33strc2=(x,k)=>V_r33strc2(qm(x,k),'kelvin',[[qm(x,qm(k,k)),'the shift is taken to grow as the neutrons'],[x,'the shift is taken as fixed once the steel is first knocked'],[qd(x,k),'the root’s ratio is turned over, as if more neutrons healed the steel']]);
T('33·strc2.shift','33·strc2','kelvin','kelvin','the knock-count technique',
  q=>{ const k=pk([Q(2),Q(3),Q(1,2)].filter(k=>{ const r=qm(q.v,k); return qf(q.v)<=150&&OK_r33strc2(r,'kelvin')&&KW_r33strc2(q.v,k).length===3; })); return k?{k}:null; },
  p=>'that is how far the warmth at which a reactor wall’s steel turns from snapping to bending has moved up after a dose of neutrons; clusters left by the knocks block slip as the square root of the neutrons received, a kelvin of change being a degree: find the shift, in kelvin, after '+(p.k.q===2?'a quarter of that dose':(p.k.p*p.k.p)+' times that dose')+', from new',
  (p,x)=>qm(x,p.k),
  (p,x)=>KW_r33strc2(x,p.k));
//@src
S('33·strc2.s_plate','33·strc2','megapascals','a pull on a plate',()=>{ const n=pk([200,240,250,300,360,400]), w=pk(WHO); return {v:Q(n),story:w+' pulls a wide steel plate in a test frame at '+AT()+': it starts to yield at '+n+' megapascals.'}; });
S('33·strc2.s_bars','33·strc2','kelvin','test bars from a reactor wall',()=>{ const n=pk([20,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' breaks notched test bars cut from a reactor vessel’s steel at '+AT()+': the warmth of the turn from snapping to bending has moved up by '+n+' kelvin.'}; });
