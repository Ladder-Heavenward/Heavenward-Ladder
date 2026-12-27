/* 8·phys4 How Do You Estimate What You Cannot Count? (physics: matter and materials, rung 8). Techniques: film, spread-chain,
   count-from-power, self-rounding. Numbers only from the page: a teaspoon of 5 cm³ over about 2,000 m² gives 2.5 nm; highs over
   lows 3, 2, 10, 100, 100, 10, 10⁴ multiplied; rock of 3,000 kg a cubic metre, centre pressure about 1.3 × 10⁻³ R² pascals (R in
   metres), twice the radius four times the pressure. Patches of 500, 1,000 and 4,000 m² are made-up cases.
   No link: the count-from-power technique divides 3.8 × 10²⁶ W by 4.28 × 10⁻¹² J and spreads 10³⁸ over 4πr²: amounts far past five
   digits, an event energy that is no small rational, and π, which the ladder defines at rung 21. */
//@nl
const W3_r08phys4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* spread-chain: the answer's high over low is the product of the factors' highs over lows */
nl('8·phys4.width',{cite:'the spread-chain technique',mk:()=>({a:pick([2,3,10]),b:pick([10,100])}),
  say:(p,x,nm)=>'an estimate is a product of three positive factors whose highs over lows are '+nm+', '+p.a+' and '+p.b+'; give the high over low of the answer',
  f:(x,p)=>qpos(x)?qm(x,Q(p.a*p.b)):null,
  w:(x,p)=>W3_r08phys4(qm(x,Q(p.a*p.b)),[['the widths are added, not multiplied',qa(x,Q(p.a+p.b))],['the widest factor alone is taken to set the width',p.b],['one factor is forgotten',qm(x,Q(p.b))],['the first factor is forgotten',Q(p.a*p.b)]]),
  ln:(x,p,r)=>qs(x)+' · '+p.a+' · '+p.b+' = '+r});
/* self-rounding: the centre pressure goes as the square of the radius */
nl('8·phys4.square',{cite:'the self-rounding technique',mk:()=>({k:pick([Q(2),Q(3),Q(1,2)])}),
  say:(p,x,nm)=>'the pressure at the centre of a body of rock is '+nm+' megapascals; give it for a body of the same rock '+(p.k.q===2?'half as wide':p.k.p===2?'twice as wide':qs(p.k)+' times as wide')+', in megapascals',
  f:(x,p)=>qpos(x)?qm(x,qm(p.k,p.k)):null,
  w:(x,p)=>W3_r08phys4(qm(x,qm(p.k,p.k)),[['the pressure is taken to grow as the radius',qm(x,p.k)],['the radius is cubed',qm(x,qm(p.k,qm(p.k,p.k)))],['the square is divided, not multiplied',qd(x,qm(p.k,p.k))],['the radius is taken to make no difference',x]]),
  ln:(x,p,r)=>qs(x)+' · '+qs(p.k)+'² = '+r});
sd('8·phys4.seed','8·phys4','highs over lows and centre pressures',()=>pick([2,3,4,5,10,20,100]));
//@st
const V3_r08phys4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* film: millilitres of oil over the patch's area to the height of one molecule */
T('8·phys4.film','8·phys4','millilitres','nanometres','the film technique',
  q=>{ const A=pk([2000,2000,1000,500,4000].filter(A=>q.v.p>0&&qf(q.v)<=50&&nice(qm(q.v,Q(1000,A))))); return A?{A}:null; },
  p=>'that is oil poured on still water, a millilitre being a cubic centimetre, 10⁻⁶ cubic metre; it spreads to a patch of '+p.A.toLocaleString('en-US')+' square metres one molecule thick and stops, and the height is the volume over the area: find the height of one molecule, in nanometres',
  (p,x)=>qm(x,Q(1000,p.A)),
  (p,x)=>V3_r08phys4(qm(x,Q(1000,p.A)),[[qm(x,Q(10000,p.A)),'the cube of 10⁻² is taken as 10⁻⁵'],[qd(x,Q(p.A)),'the height in micrometres is given as nanometres'],[qd(Q(p.A),x),'the area is divided by the volume'],[qm(x,Q(1000000,p.A)),'a cubic centimetre is taken as 10⁻³ cubic metre']]));
/* self-rounding: a rocky body's radius to the pressure at its centre, 1.3 × 10⁻³ R² pascals with R in metres */
T('8·phys4.centre','8·phys4','kilometres','kilopascals','the self-rounding technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1||q.v.p>400) return null; return nice(Q(13*q.v.p*q.v.p,10))?{}:null; },
  ()=>'that is the radius of a body of rock 3,000 kg a cubic metre; the pressure at its centre is about half its density times its surface pull times its radius, which works out at 1.3 × 10⁻³ times the square of the radius in metres, in pascals: find the pressure at its centre, in kilopascals',
  (p,x)=>Q(13*x.p*x.p,10),
  (p,x)=>V3_r08phys4(Q(13*x.p*x.p,10),[[Q(13*x.p,10),'the radius is not squared'],[Q(13*x.p*x.p,5),'the half of the surface pull is forgotten'],[Q(13*x.p*x.p,20),'the half is taken twice'],[Q(13*x.p*x.p,10000),'the radius is left in kilometres'],[Q(1300*x.p*x.p),'the answer is left in pascals']]));
//@src
S('8·phys4.s_spoon','8·phys4','millilitres','oil on a pond',()=>{ const n=pk([2,4,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' pours oil from a measuring spoon on a still pond at '+AT()+': '+n+' millilitres.'}; });
S('8·phys4.s_moon','8·phys4','kilometres','a small rocky moon',()=>{ const n=pk([10,20,50,100,150,200,300]), w=pk(WHO); return {v:Q(n),story:w+' reads in a table of moons at '+AT()+' that a small rocky one is about '+n+' km in radius.'}; });
