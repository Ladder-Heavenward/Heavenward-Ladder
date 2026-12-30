/* 32·elec3 How Do You Prove a Feedback Loop Stays Calm? (electrical, rung 32). Techniques: calm, least-lag, crossing, four-corner,
   small-loop, disc, tilted-line. The page works in scaled models, so number links carry most of it.
   Numbers only from the page: 1/(s + 2) has ∫|h| = 1/2, so the output stays under M/2; the cubic s³ + as² + bs + c is calm exactly
   when ab is above c, and a root crosses at c = ab; the corner K₃ takes c high with a and b low (2 × 3 = 6 > 5); each trip round the
   loop multiplies the energy by at most (gk)²; the disc's diameter runs from −1/k₁ to −1/k₂; a curve reaching −1/4 (or −1/8 on the
   tilted line) proves calm for k below 4 (or 8); a right zero at z keeps the crossing pace near z/2 or below. Other poles, numbers,
   sizes and wedges are cases.
   No separate link: the tilted-line technique ends in the same step as the half-plane case of the disc (k below one over how far left
   the curve reaches), so the reach link cites both in turn. */
//@nl
const W_r32elec3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* calm: a click response e^(−at) has total 1/a, so an input bounded by M gives an output bounded by M/a */
nl('32·elec3.bound',{cite:'the calm technique',mk:()=>({a:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a system 1/(s + '+p.a+') has click response e^(−'+p.a+'t), and its input never passes '+nm+' in size; give the bound its output never passes, the input’s bound times the total of |h|',
  f:(x,p)=>x.p>0?qd(x,Q(p.a)):null,
  w:(x,p)=>W_r32elec3(qd(x,Q(p.a)),[['the bound is multiplied by the pole’s distance, not divided',qm(x,Q(p.a))],['the click response’s largest value, 1, is used, not its total',x],['the total is taken as one over the square of the distance',qd(x,Q(p.a*p.a))]]),
  ln:(x,p,r)=>'∫|h| = 1/'+p.a+', so the bound is '+qs(x)+' ÷ '+p.a+' = '+r});
/* crossing: s³ + as² + bs + c, all positive, has a root on the upright exactly when c = ab */
nl('32·elec3.edge',{cite:'the crossing technique',mk:()=>({b:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a cubic s³ + as² + bs + c has a = '+nm+' and b = '+p.b+', all its numbers positive; give the value of c at which a root first crosses the upright, so that the cubic is calm only below it',
  f:(x,p)=>x.p>0?qm(x,Q(p.b)):null,
  w:(x,p)=>W_r32elec3(qm(x,Q(p.b)),[['a and b are added, not multiplied',qa(x,Q(p.b))],['b is divided by a',qd(Q(p.b),x)],['the crossing pace ω² = b is given, not c',Q(p.b)],['a is squared, as if b were a',qm(x,x)]]),
  ln:(x,p,r)=>'p(iω) = 0 needs ω² = b and c = aω² = ab = '+qs(x)+' × '+p.b+' = '+r});
/* four-corner: the corner K₃ (c high, b low, a low) is calm only while a⁻b⁻ is above c⁺ */
nl('32·elec3.corner',{cite:'the four-corner technique',mk:()=>{ const bl=pick([2,3,4]); return {bl,bh:bl+pick([1,2,3])}; },
  say:(p,x,nm)=>'in a box of cubics s³ + as² + bs + c, a runs up from a low end of '+nm+' and b runs from '+p.bl+' to '+p.bh+'; give the value the top of c’s range must stay below for the corner polynomial with c high and a and b low to be calm',
  f:(x,p)=>x.p>0?qm(x,Q(p.bl)):null,
  w:(x,p)=>W_r32elec3(qm(x,Q(p.bl)),[['b’s high end is taken for the corner',qm(x,Q(p.bh))],['a and b’s low end are added',qa(x,Q(p.bl))],['a is left out',Q(p.bl)],['the eight corners of the box are taken, and the safest one, a and b high, is used',null]]),
  ln:(x,p,r)=>'K₃: c⁺ below a⁻b⁻ = '+qs(x)+' × '+p.bl+' = '+r});
/* small-loop: a plant whose size never passes g keeps the loop calm for every bent part of slope k below 1/g */
nl('32·elec3.small',{cite:'the small-loop technique',mk:()=>({}),
  say:(p,x,nm)=>'a calm plant’s size never passes '+nm+' at any pace, and a bent part never passes k times its input in size; give the k below which the small-loop bound proves every signal keeps finite energy',
  f:x=>x.p>0?qi(x):null,
  w:x=>W_r32elec3(qi(x),[['the plant’s size is given, not one over it',x],['the bound is squared, as if the energy itself had to stay below 1',qi(qm(x,x))],['half of one over the size is taken, the middle gain of the disc',qd(qi(x),Q(2))]]),
  ln:(x,p,r)=>'gk below 1: k below 1 ÷ '+qs(x)+' = '+r});
/* small-loop: each trip round the loop multiplies the energy by at most (gk)² */
nl('32·elec3.energy',{cite:'the small-loop technique',mk:()=>({g:pick([Q(1,2),Q(1,3),Q(1,4),Q(1,6)])}),
  say:(p,x,nm)=>'a calm plant’s size never passes '+qs(p.g)+' at any pace, and a bent part never passes '+nm+' times its input in size; give the most each trip round the loop can multiply the energy by',
  f:(x,p)=>{ const gk=qm(x,p.g); return x.p>0&&qlt(gk,Q(1))?qm(gk,gk):null; },
  w:(x,p)=>{ const gk=qm(x,p.g); return W_r32elec3(qm(gk,gk),[['the product gk itself is taken, as for sizes, not energy',gk],['only the bent part’s slope is squared',qm(qm(x,x),p.g)],['the share lost each trip is given',qsub(Q(1),qm(gk,gk))]]); },
  ln:(x,p,r)=>'('+qs(p.g)+' × '+qs(x)+')² = '+r});
/* disc: a wedge from k₁ to k₂ makes a disc on the floor from −1/k₁ to −1/k₂ */
nl('32·elec3.disc',{cite:'the disc technique',mk:()=>({k2:pick([2,3,4,6,12])}),
  say:(p,x,nm)=>'a bent part’s output over its input stays between k₁ = '+nm+' and k₂ = '+p.k2+'; give the length of the diameter of the disc the loop’s curve must stay clear of',
  f:(x,p)=>x.p>0&&qlt(x,Q(p.k2))?qsub(qi(x),Q(1,p.k2)):null,
  w:(x,p)=>W_r32elec3(qsub(qi(x),Q(1,p.k2)),[['the two ends are added, as if they lay on either side of 0',qa(qi(x),Q(1,p.k2))],['the gains are taken away, not their inverses',qsub(Q(p.k2),x)],['the radius is given, not the diameter',qd(qsub(qi(x),Q(1,p.k2)),Q(2))]]),
  ln:(x,p,r)=>'1/'+qs(x)+' − 1/'+p.k2+' = '+r});
/* disc (half-plane) and tilted-line: a curve reaching −m at its furthest left proves calm for a wedge from 0 to k below 1/m */
nl('32·elec3.reach',{cite:'the disc technique',mk:()=>({}),
  say:(p,x,nm)=>'a calm plant’s curve reaches no further left than minus '+nm+' on the floor; give the k below which every bent part in the wedge from 0 to k keeps the loop calm, since the curve must stay right of −1/k',
  f:x=>x.p>0?qi(x):null,
  w:x=>W_r32elec3(qi(x),[['the reach is given, not one over it',x],['the middle gain k/2 is taken as the limit',qd(qi(x),Q(2))],['twice the limit is taken, as for a straight gain',qm(qi(x),Q(2))]]),
  ln:(x,p,r)=>'−1/k left of −'+qs(x)+': k below 1 ÷ '+qs(x)+' = '+r});
sd('32·elec3.seed','32·elec3','bounds, sizes and numbers of cubics',()=>pick([pick([2,3,4,5,6,10]),pick([Q(1,2),Q(1,3),Q(1,4),Q(1,8),Q(2,3),Q(3,4)])]));
//@st
const OK_r32elec3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&(v.p*10)%v.q===0&&qf(v)>=1&&qf(v)<1000;
const V_r32elec3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r32elec3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* least-lag: radians a second of a right zero to the crossing pace it allows, about z/2 */
const PW_r32elec3=x=>V_r32elec3(qd(x,Q(2)),[[x,'the zero itself is taken as the limit, where the turn-only part already lags a right angle'],[qm(x,Q(2)),'the pace is doubled, not halved'],[qd(x,Q(4)),'the pace is quartered']]);
T('32·elec3.pace','32·elec3','radians a second','radians a second','the least-lag technique',
  q=>OK_r32elec3(qd(q.v,Q(2)))&&PW_r32elec3(q.v).length===3?{}:null,
  ()=>'that is where a plant’s zero sits on the right of the upright; its turn-only factor lags 2 arctan(ω/z), already 53° at half the zero, and cannot be cancelled, so the loop’s crossing pace is kept near half the zero or below: find that pace in radians a second',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>PW_r32elec3(x));
//@src
S('32·elec3.s_zero','32·elec3','radians a second','a right zero',()=>{ const n=pk([2,4,6,10,20,50]), w=pk(WHO); return {v:Q(n),story:w+' fits a model to a plant that first moves the wrong way at '+AT()+': it has a zero on the right at '+n+' radians a second.'}; });
