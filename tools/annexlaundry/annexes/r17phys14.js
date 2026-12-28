/* 17·phys14 Where Does the Weight Sit, and What Does It Do? (mechanics, rung 17). Techniques: stretch, rolling, balance-point,
   hanging-spring, level-road. Numbers only from the page: a door 0.8 m wide, 2 m tall, 20 kg, spin sum a third of mass times width², moving energy half the turning rate squared times the spin sum;
   a tread of 0.46 m and a flange of 0.49 m radius; a double cone of widest radius 5 cm narrowing to a point 15 cm from its middle, resting
   at 5(1 − s/15) cm; gap j of a hanging spring opening j times the lowest gap, turn n at n(n + 1)/2 times it. Other door sizes, wheel
   radii, cone sizes and turn counts are made-up cases.
   New unit: kilogram square metres (the spin sum; the page gives it in kg m² and no unit of the web means it); its ways out are the
   spin link to joules and the stretch link walked back to kilograms.
   No link: the level-road technique, whose bump ends sit at ln(1 + √2) and whose corners sit √2 above the centre: never exact. */
//@st
const B_r17phys14=BigInt, PR_r17phys14=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r17phys14={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r17phys14=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17phys14){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17phys14[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r17phys14[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17phys14(Math.round(v.p)), d=B_r17phys14(v.q); if(k>=0) n*=B_r17phys14(10)**B_r17phys14(k); else d*=B_r17phys14(10)**B_r17phys14(-k); if(n%d!==B_r17phys14(0)) continue; const t=n/d; if(t>=B_r17phys14(10)&&t<B_r17phys14(10000)) return true; } return false; };
const V_r17phys14=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17phys14(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DC_r17phys14=v=>String(+(v.p/v.q).toFixed(4));
SING['kilogram square metres']='kilogram square metre';
/* stretch: a door's mass to its spin sum about the hinges, a third of mass times width squared; the height never enters */
T('17·phys14.stretch','17·phys14','kilograms','kilogram square metres','the stretch technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=500)) return null; const w=pk([Q(1),Q(3,2),Q(2),Q(3,5),Q(6,5),Q(9,10),Q(4,5)].filter(w=>OK_r17phys14(qd(qm(q.v,qm(w,w)),Q(3)),'kilogram square metres'))); return w?{w,h:pk([Q(2),Q(5,2),Q(3)])}:null; },
  p=>'that is the mass of a flat door '+DC_r17phys14(p.w)+' m wide and '+DC_r17phys14(p.h)+' m tall that turns on its hinges; slid down along the hinge line onto one level it is a rod turning about its end, whose spin sum is a third of its mass times its width squared: find its spin sum about the hinges, in kilogram square metres',
  (p,x)=>qd(qm(x,qm(p.w,p.w)),Q(3)),
  (p,x)=>V_r17phys14(qd(qm(x,qm(p.w,p.w)),Q(3)),[[qm(x,qm(p.w,p.w)),'the third is left out, as if all the mass sat at the far edge'],[qd(qm(x,qa(qm(p.w,p.w),qm(p.h,p.h))),Q(3)),'the height is counted as a distance from the hinges'],[qd(qm(x,p.w),Q(3)),'the width is not squared'],[qd(qm(x,qm(p.w,p.w)),Q(12)),'the rod is taken to turn about its middle, not its end']],'kilogram square metres'));
/* stretch: a spin sum to the moving energy when turning at ω radians a second, ½ω² times the spin sum */
T('17·phys14.spin','17·phys14','kilogram square metres','joules','the stretch technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=5000)) return null; const w=pk([Q(1,2),Q(1),Q(2),Q(3),Q(4),Q(3,2)].filter(w=>OK_r17phys14(qd(qm(q.v,qm(w,w)),Q(2)),'joules'))); return w?{w}:null; },
  p=>'that is the spin sum of a body turning on its hinges or axle at '+DC_r17phys14(p.w)+' radian'+(qe(p.w,Q(1))?'':'s')+' a second, and its moving energy, added over all its bits, is half that rate squared times the spin sum: find the energy to set it turning, in joules',
  (p,x)=>qd(qm(x,qm(p.w,p.w)),Q(2)),
  (p,x)=>V_r17phys14(qd(qm(x,qm(p.w,p.w)),Q(2)),[[qm(x,qm(p.w,p.w)),'the half is left out'],[qd(qm(x,p.w),Q(2)),'the rate is not squared'],[qm(x,qm(p.w,Q(2))),'the rate is doubled, not squared and halved']],'joules'));
/* rolling: the distance a wheel goes to how far its flange slides, the distance times (R − r)/r */
T('17·phys14.slide','17·phys14','metres','metres','the rolling technique',
  (q,c)=>{ if(!(qf(q.v)>0&&qf(q.v)<=5000)) return null; const m=pk([[46,49],[40,44],[30,33],[50,55],[36,40],[40,50],[20,25],[45,48]].filter(([r,R])=>OK_r17phys14(qd(qm(q.v,Q(R-r)),Q(r)),'metres'))); return m?{r:m[0],R:m[1]}:null; },
  p=>'that is how far a wheel goes along a rail; its tread, the rim that rests on the rail and rolls, is '+p.r+' cm in radius, and its flange, a larger rim on the same wheel, is '+p.R+' cm; each turn the whole wheel goes 2π times the tread’s radius, and the flange slides along the rail by 2π times the difference of the radii: find how far the flange slides, in metres',
  (p,x)=>qd(qm(x,Q(p.R-p.r)),Q(p.r)),
  (p,x)=>V_r17phys14(qd(qm(x,Q(p.R-p.r)),Q(p.r)),[[qd(qm(x,Q(p.R-p.r)),Q(p.R)),'the turns are counted on the flange’s circle, not the tread’s'],[qd(qm(x,Q(p.R)),Q(p.r)),'the flange is taken to roll too, and so to go farther'],[x,'the flange is taken to slide the whole way the wheel goes'],[qm(x,Q(p.R-p.r)),'the difference of the radii is not shared by the tread’s radius']],'metres'));
/* balance-point: the half-spread of the rails to the height of the cone's axis above them, R(1 − s/L) */
T('17·phys14.cone','17·phys14','centimetres','centimetres','the balance-point technique',
  (q,c)=>{ const m=pk([[5,15],[4,12],[6,18],[5,20],[3,9],[6,12],[4,16],[6,24]].filter(([R,L])=>qf(q.v)>0&&qf(q.v)<L&&OK_r17phys14(qm(Q(R),qa(Q(1),qm(Q(-1),qd(q.v,Q(L))))),'centimetres'))); return m?{R:m[0],L:m[1]}:null; },
  p=>'that is the half-spread of a pair of rails, how far each lies from the middle line, under a double cone of widest radius '+p.R+' cm that narrows to a point '+p.L+' cm from its middle; the cone rests on each rail at its radius there, so its axis, where its balance point lies, sits that radius above the rails: find how high, in centimetres',
  (p,x)=>qm(Q(p.R),qa(Q(1),qm(Q(-1),qd(x,Q(p.L))))),
  (p,x)=>V_r17phys14(qm(Q(p.R),qa(Q(1),qm(Q(-1),qd(x,Q(p.L))))),[[qm(Q(p.R),qd(x,Q(p.L))),'the share used up is given, not the share left, 1 − s/L'],[Q(p.R),'the widest radius is used wherever the cone rests'],[qm(Q(p.R),qa(Q(1),qd(x,Q(p.L)))),'the share is added, as if the cone widened toward its points'],[qa(Q(p.R),qm(Q(-1),x)),'the half-spread is taken straight off the radius']],'centimetres'));
/* hanging-spring: the lowest gap's stretch to the height of turn n above the bottom, n(n + 1)/2 times it */
T('17·phys14.spring','17·phys14','millimetres','millimetres','the hanging-spring technique',
  (q,c)=>{ if(!(qf(q.v)>0&&qf(q.v)<=200)) return null; const n=pk([2,3,4,5,6,8,10].filter(n=>OK_r17phys14(qm(q.v,Q(n*(n+1)/2)),'millimetres'))); return n?{n}:null; },
  p=>'that is how far the lowest gap of a soft spring opens as it hangs from its top turn, the gap holding up one turn; each gap holds up all the turns below it and opens by that many times as much: find how high turn '+p.n+', counted from the bottom, hangs above the bottom turn, in millimetres',
  (p,x)=>qm(x,Q(p.n*(p.n+1)/2)),
  (p,x)=>V_r17phys14(qm(x,Q(p.n*(p.n+1)/2)),[[qm(x,Q(p.n)),'the spring is taken to stretch evenly, every gap like the lowest'],[qm(x,Q(p.n*(p.n+1))),'the sum 1 + 2 + … + n is not halved'],[qm(x,Q(p.n*p.n)),'the square of the count is used without the half'],[qm(x,Q(p.n*(p.n-1)/2)),'the gaps are counted one short, leaving out the top one']],'millimetres'));
//@src
S('17·phys14.s_door','17·phys14','kilograms','a door off its hinges',()=>{ const n=pk([15,20,24,30,36,45]), w=pk(WHO); return {v:Q(n),story:w+' lifts a door off its hinges at '+AT()+' and weighs it: '+n+' kilograms.'}; });
S('17·phys14.s_track','17·phys14','metres','a run of test track',()=>{ const n=pk([46,92,230,460,920,400,800]), w=pk(WHO); return {v:Q(n),story:w+' times a wheel set along a straight run of test track at '+AT()+': '+n+' metres.'}; });
