/* 13·phys2 What Can Units Alone Tell You? (physics, rung 13). Techniques: unit-matching, stretched-copy, soak-time, shape-keeping,
   swirl, reversed-stroke, mirror-pull, black-hole-glow, found-unit. Numbers only from the page: a 1 m swing beats in 2 s, 4 m in 4 s
   (T as the square root of L over g); τ = λ to the three halves for a pull as one over the distance squared; cooking time as the size
   squared, the weight to the two thirds; R as (E t² ÷ ρ) to the one fifth; the smallest swirl as (ν³ ÷ ε) to the one fourth, sixteen
   times harder stirring halving it; coasting number speed × size ÷ stickiness, water 1/1,000,000 m²/s, 5 mm a second and 5 cm giving 250;
   the mirror pull as one over the gap to the fourth, half the gap sixteen times the push; a black hole's temperature as one over its
   mass; the plate's 21 cm unit, 8 of them 168 cm. Other lengths, years, times and stretches are cases.
   No link: none left out; the pulsar clocks (change in beat over its slope) need amounts below the web's smallest front part. */
//@nl
/* reversed-stroke: the coasting number of a body L cm long moving x mm a second in water, (x/1000)(L/100) ÷ 1/1,000,000 = 10 x L */
nl('13·phys2.coast',{cite:'the reversed-stroke technique',mk:()=>({L:pick([1,2,5])}),
  say:(p,x,nm)=>'a small swimmer '+p.L+' cm long moves at '+nm+' millimetres a second through water, whose stickiness figure is one millionth of a square metre a second; its coasting number is its speed times its size over the stickiness figure, all in metres and seconds: give the coasting number',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qm(x,Q(10*p.L)):null,
  w:(x,p)=>[['the stickiness figure is taken as one hundred-thousandth',qm(x,Q(p.L))],['the size is left in centimetres while the speed is put in metres',qm(x,Q(1000*p.L))],['the speed is divided by the size, not multiplied',qd(qm(x,Q(1000)),Q(p.L))]],
  ln:(x,p,r)=>'('+qs(x)+' ÷ 1000) × ('+p.L+' ÷ 100) ÷ (1 ÷ 1 000 000) = '+qs(x)+' × '+(10*p.L)+' = '+r});
/* found-unit: a figure drawn n plate lengths tall, each the 21 cm wave of hydrogen's flip */
nl('13·phys2.plate',{cite:'the found-unit technique',mk:()=>({}),
  say:(p,x,nm)=>'a plate sent to a far reader draws a figure '+nm+' plate lengths tall, its length unit being the 21 cm wave hydrogen gives off when its electron flips; give the figure’s height in centimetres',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=47?Q(21*n):null; },
  w:x=>{ const n=wh(x); return [['the unit is added, not multiplied',Q(n+21)],['the gaps between the marks are counted, one fewer than the units',Q(21*(n-1))],['the unit is taken as half the wave',Q(21*n,2)]]; },
  ln:(x,p,r)=>qs(x)+' × 21 cm = '+r});
sd('13·phys2.counts','13·phys2','speeds in mm a second and plate lengths',()=>pick([pick([1,2,3,4,5,8,10]),pick([4,5,6,8,10,12])]));
//@st
const SI_r13phys2=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13phys2=(v,u)=>u?SI_r13phys2(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13phys2=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13phys2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const S_r13phys2=[0,-9,0], MM_r13phys2=[-3,-9,3], M_r13phys2=[0,-9,3], KP_r13phys2=[3,-3,9];
const TW_r13phys2=k=>qe(k,Q(1,2))?'half':qe(k,Q(1,4))?'a quarter':qe(k,Q(1,16))?'a sixteenth':qe(k,Q(1,32))?'a thirty-second':qe(k,Q(1,3))?'a third':qe(k,Q(1,10))?'a tenth':qs(k)+' times';
/* unit-matching: a swing's beat to the beat on a string n² times as long, T = C √(L/g) */
T('13·phys2.swing','13·phys2','seconds','seconds','the unit-matching technique',
  q=>{ const k=pk([Q(2),Q(3),Q(4),Q(1,2)].filter(k=>OK_r13phys2(qm(q.v,k),S_r13phys2))); return k?{k}:null; },
  p=>'that is the beat of a stone swinging in small arcs on a string; matching units fixes the beat as a pure number times the square root of the length over g, and the stone’s mass drops out: find the beat of the same stone on a string '+TW_r13phys2(qm(p.k,p.k))+' as long, in seconds',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r13phys2(qm(x,p.k),[[qm(x,qm(p.k,p.k)),'the beat is taken to grow as the length'],[qd(x,p.k),'the square root is turned over, so a longer string beats faster'],[qm(x,qm(p.k,qm(p.k,p.k))),'the length is cubed, not square-rooted']],S_r13phys2));
/* stretched-copy: a year round a star to the year λ times as far out, τ = λ to the three halves */
T('13·phys2.orbit','13·phys2','years','years','the stretched-copy technique',
  q=>{ const c=pk([[Q(4),Q(2)],[Q(9),Q(3)],[Q(16),Q(4)],[Q(1,4),Q(1,2)]].filter(([l,s])=>OK_r13phys2(qm(q.v,qm(l,s))))); return c?{l:c[0],s:c[1]}:null; },
  p=>'that is the year of a body going round a star whose pull weakens as the square of the distance; stretched copies of its path are possible paths, with the square of the year growing as the cube of the distance: find the year of a body going round '+TW_r13phys2(p.l)+' as far out, in years',
  (p,x)=>qm(x,qm(p.l,p.s)),
  (p,x)=>V3_r13phys2(qm(x,qm(p.l,p.s)),[[qm(x,p.l),'the year is taken to grow as the distance'],[qm(x,qm(p.l,p.l)),'the year is taken to grow as the square of the distance'],[qm(x,p.s),'the times are stretched as for a steady pull, as the square root of the distance'],[qm(x,qm(p.l,qm(p.l,p.l))),'the cube is used without its square root']]));
/* soak-time: a cooking time to the time for a body of the same shape k times as wide, or w times as heavy */
T('13·phys2.cook','13·phys2','minutes','minutes','the soak-time technique',
  q=>{ const c=pk([['w',Q(2)],['w',Q(3)],['w',Q(1,2)],['m',Q(2)],['m',Q(3)],['m',Q(1,2)]].filter(([t,k])=>OK_r13phys2(qm(q.v,qm(k,k))))); return c?{t:c[0],k:c[1]}:null; },
  p=>'that is the time to boil an egg hard; heat creeps in from its shell, so the time to warm its middle grows as the square of its size'+(p.t==='m'?', its weight to the power two thirds':'')+': find the time for an egg of the same shape '+(p.t==='m'?TW_r13phys2(qm(p.k,qm(p.k,p.k)))+' as heavy':TW_r13phys2(p.k)+' as wide')+', in minutes',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>p.t==='m'?V3_r13phys2(qm(x,qm(p.k,p.k)),[[qm(x,qm(p.k,qm(p.k,p.k))),'the time is taken to grow as the weight'],[qm(x,p.k),'the size ratio, the cube root of the weight’s, is taken for the time'],[qd(x,qm(p.k,p.k)),'the heavier egg is taken to cook faster']])
    :V3_r13phys2(qm(x,qm(p.k,p.k)),[[qm(x,p.k),'the time is taken to grow as the size'],[qm(x,qm(p.k,qm(p.k,p.k))),'the size is cubed, as for the weight'],[qd(x,qm(p.k,p.k)),'the bigger egg is taken to cook faster']]));
/* shape-keeping: a blast front's radius, R = C (E t² ÷ ρ) to the one fifth, when one of the three is changed 32 times */
T('13·phys2.blast','13·phys2','metres','metres','the shape-keeping technique',
  q=>{ const c=pk([['t',Q(32),Q(4)],['t',Q(1,32),Q(1,4)],['E',Q(32),Q(2)],['r',Q(32),Q(1,2)]].filter(c=>OK_r13phys2(qm(q.v,c[2]),M_r13phys2))); return c?{t:c[0],k:c[1],m:c[2]}:null; },
  p=>'that is the radius of a blast front spreading through still gas, a pure number times the energy times the time squared over the gas’s density, to the power one fifth: find the radius, in metres, '+(p.t==='t'?'when the time since the blast is '+TW_r13phys2(p.k)+' as long':p.t==='E'?'for a blast of '+TW_r13phys2(p.k)+' the energy at the same time':'at the same time in gas '+TW_r13phys2(p.k)+' as dense'),
  (p,x)=>qm(x,p.m),
  (p,x)=>V3_r13phys2(qm(x,p.m),p.t==='t'?[[qm(x,p.k),'the radius is taken to grow in step with the time'],[qe(p.k,Q(32))?qm(x,Q(2)):qm(x,Q(1,2)),'the time is taken to the power one fifth, as the energy is, forgetting its square'],[qe(p.k,Q(32))?qm(x,Q(1024)):qm(x,Q(1,1024)),'the time is squared and the fifth root forgotten']]
    :p.t==='E'?[[qm(x,Q(32)),'the radius is taken to grow in step with the energy'],[qm(x,Q(4)),'the energy is taken to the two fifths, as the time is'],[qm(x,Q(1,2)),'the energy is put below the line']]
    :[[qm(x,Q(1,32)),'the radius is taken to fall in step with the density'],[qm(x,Q(2)),'the density is put above the line'],[qm(x,Q(1,4)),'the density is taken to the two fifths, as the time is']],M_r13phys2));
/* swirl: the smallest swirl, (ν³ ÷ ε) to the one fourth, when the stirring or the stickiness is changed */
T('13·phys2.swirl','13·phys2','millimetres','millimetres','the swirl technique',
  q=>{ const c=pk([['e',Q(16),Q(1,2)],['e',Q(81),Q(1,3)],['e',Q(1,16),Q(2)],['n',Q(16),Q(8)]].filter(c=>OK_r13phys2(qm(q.v,c[2]),MM_r13phys2))); return c?{t:c[0],k:c[1],m:c[2]}:null; },
  p=>'that is the size of the smallest swirls in a steadily stirred liquid, the fourth root of the stickiness figure cubed over the stirring rate: find it, in millimetres, '+(p.t==='e'?'when the stirring rate is made '+TW_r13phys2(p.k)+' as great':'in a liquid with '+TW_r13phys2(p.k)+' the stickiness figure, stirred the same'),
  (p,x)=>qm(x,p.m),
  (p,x)=>V3_r13phys2(qm(x,p.m),p.t==='e'?[[qd(x,p.k),'the size is taken to fall in step with the stirring'],[qd(x,p.m),'the fourth root is not turned over: harder stirring is taken to make bigger swirls'],[qm(x,qm(p.m,p.m)),'the square root is taken, not the fourth']]
    :[[qm(x,p.k),'the size is taken to grow in step with the stickiness'],[qm(x,Q(2)),'the cube on the stickiness is left off'],[qm(x,Q(1,8)),'the stickiness is put below the line']],MM_r13phys2));
/* mirror-pull: the push between two perfect mirrors, h c ÷ d⁴, at another gap */
T('13·phys2.mirror','13·phys2','kilopascals','kilopascals','the mirror-pull technique',
  q=>{ const c=pk([[Q(1,2),Q(16)],[Q(2),Q(1,16)],[Q(1,3),Q(81)],[Q(1,10),Q(10000)]].filter(c=>OK_r13phys2(qm(q.v,c[1]),KP_r13phys2))); return c?{g:c[0],m:c[1]}:null; },
  p=>'that is the push on each square metre between two perfect, uncharged mirrors a gap apart in empty space, a pure number times h c over the gap to the fourth: find the push, in kilopascals, when the gap is made '+TW_r13phys2(p.g)+' as wide',
  (p,x)=>qm(x,p.m),
  (p,x)=>{ const g=qi(p.g); return V3_r13phys2(qm(x,p.m),[[qm(x,g),'the push is taken to grow in step as the gap closes'],[qd(x,p.m),'the fourth power is not turned over: a narrower gap is taken to push less'],[qm(x,qm(g,g)),'the gap is squared, not taken to the fourth'],[qm(x,qm(g,qm(g,g))),'the gap is cubed']],KP_r13phys2); });
/* black-hole-glow: a black hole's temperature, h c³ ÷ (G M k), for a hole k times as heavy */
T('13·phys2.glow','13·phys2','kelvin','kelvin','the black-hole-glow technique',
  q=>{ const k=pk([2,3,4,10].filter(k=>OK_r13phys2(qd(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the temperature of a black hole’s faint glow, about h c cubed over G M k, so it falls as one over the hole’s mass M: find the temperature of a hole '+p.k+' times as heavy, in kelvin',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V3_r13phys2(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'a heavier black hole is taken to be hotter'],[qd(x,Q(p.k*p.k)),'the temperature is taken to fall as the square of the mass, as its glow’s power does'],[qd(x,Q(p.k*p.k*p.k)),'the cube is used, as for the time it takes to glow away']]));
//@src
S('13·phys2.s_egg','13·phys2','minutes','an egg to boil hard',()=>{ const n=pk([4,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' boils a hen’s egg hard at '+AT()+' in '+n+' minutes.'}; });
S('13·phys2.s_swing','13·phys2','seconds','a stone on a string',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' times a stone swinging in small arcs on a string at '+AT()+': it beats once every '+n+' second'+(n===1?'':'s')+'.'}; });
