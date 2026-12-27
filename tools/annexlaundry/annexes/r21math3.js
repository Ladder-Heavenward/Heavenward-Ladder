/* 21·math3 How Can a Triangle Be Solved Without Tables? (geometry). Techniques: half-angle, every-part check, spread, doubling-fold,
   whole-zero, sine-fraction, larger-plus-smaller, belt. Exact numbers only where the page's rules give fractions: spreads from
   slopes, 2 cos 3θ from 2 cos θ, products 1/2ⁿ, the half-angle rule where tan ½(A + B) is tan 45° = 1 (the right angle between the
   sides: the page's own 60° gives √3, which is no fraction), larger plus half the smaller.
   No link: the every-part check and the belt technique give roots and arcs that are never fractions; the sine-fraction's values are
   fractions with large bottoms, so they are asked in the Read Graph instead. */
//@nl
/* spread: a line whose slope squared is k (rise² over run²) makes a spread k/(1 + k) with the ground, by the spread from directions;
   squares in, so every step stays in fractions */
nl('21·math3.spread',{cite:'the spread technique',mk:()=>({}),
  say:(p,x,nm)=>'a line’s rise for each 1 across, squared, is '+nm+'; give the spread between it and the ground, the square of the sine of the angle between them',
  f:x=>qpos(x)&&!qe(x,Q(1))&&x.q<=6?qd(x,qa(Q(1),x)):null,
  w:x=>[['the square of the cosine is given',qi(qa(Q(1),x))],['the bottom is left out',x],['the spread is turned upside down',qd(qa(Q(1),x),x)]],
  ln:(x,p,r)=>'s = m² ÷ (1 + m²) = '+qs(x)+' ÷ '+qs(qa(Q(1),x))+' = '+r});
/* whole-zero: with x = 2 cos θ, T₃ = x³ − 3x is 2 cos 3θ (T_{n+1} = xT_n − T_{n−1}) */
nl('21·math3.triple',{cite:'the whole-zero technique',mk:()=>({}),
  say:(p,x,nm)=>'2 cos θ is '+nm+'; with T₀ = 2, T₁ = x and each Tₙ₊₁ = xTₙ − Tₙ₋₁, give 2 cos 3θ',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(2))||x.q>4) return null; const r=qsub(qpow(x,3),qm(Q(3),x)), ws=[qpow(x,3),qm(Q(3),x),qsub(qm(x,x),Q(2))], all=[r,...ws]; return all.every((a,i)=>all.every((b,j)=>i===j||!qe(a,b)))?r:null; },
  w:x=>[['the −3x is dropped',qpow(x,3)],['tripling the arc is taken to triple 2 cos θ',qm(Q(3),x)],['T₂ is given, the arc only doubled',qsub(qm(x,x),Q(2))]],
  ln:(x,p,r)=>'T₃ = x³ − 3x = '+qs(qpow(x,3))+' − '+qs(qm(Q(3),x))+' = '+r});
/* doubling-fold: n cosines whose arcs double from 180°/(2ⁿ + 1); 2ⁿα and α share a sine, so the product is 1/2ⁿ: asked as the 2ⁿ */
nl('21·math3.fold',{cite:'the doubling-fold technique',mk:()=>({}),
  say:(p,x,nm)=>'a product of '+nm+' cosines has arcs that double each time, starting from 180° over one more than 2 to the power of that count, so the last doubled arc and the first have the same sine; the product is 1 over a whole number: give that number',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=9?Q(2**n):null; },
  w:x=>[['one doubling too few is counted',Q(2**(x.p-1))],['one doubling too many is counted',Q(2**(x.p+1))],['the bottom of the first arc, 2ⁿ + 1, is taken',Q(2**x.p+1)]],
  ln:(x,p,r)=>'cos α · cos 2α ⋯ = sin(2ⁿα) ÷ (2ⁿ sin α) = 1 ÷ 2^'+qs(x)+', so 1 over '+r});
/* half-angle: two sides a and b with a right angle between; ½(A + B) = 45°, so tan ½(A − B) = (a − b)/(a + b) */
nl('21·math3.half',{cite:'the half-angle technique',mk:()=>({b:pick([1,2,3,5])}),
  say:(p,x,nm)=>'a triangle has sides '+nm+' and '+p.b+' with a right angle between them, so ½(A + B) is 45° and its tangent is 1; by the half-angle rule give tan ½(A − B)',
  f:(x,p)=>qpos(x)&&qlt(Q(p.b),x)&&x.q===1&&x.p<=40?qd(qsub(x,Q(p.b)),qa(x,Q(p.b))):null,
  w:(x,p)=>[['the ratio is put upside down',qd(qa(x,Q(p.b)),qsub(x,Q(p.b)))],['the difference is put over the larger side alone',qd(qsub(x,Q(p.b)),x)],['the half is taken off the angle and put on the ratio',qd(qsub(x,Q(p.b)),qm(Q(2),qa(x,Q(p.b))))]],
  ln:(x,p,r)=>'tan ½(A − B) = (a − b) ÷ (a + b) · tan 45° = '+qs(qsub(x,Q(p.b)))+' ÷ '+qs(qa(x,Q(p.b)))+' = '+r});
sd('21·math3.values','21·math3','slopes, sides, counts and values of 2 cos θ',()=>pick([Q(1,2),Q(3,2),Q(1,3),Q(3,4),2,3,1,4,5,7]));
//@st
/* larger-plus-smaller: the larger part to the estimate of the long side, larger plus half the smaller; added, not walked back */
T('21·math3.larger','21·math3','metres','metres','the larger-plus-smaller technique',
  (q,c)=>{ const x=q.v; if(qf(x)>500) return null; const b=pk([1,2,3,4,6,10].filter(b=>b<qf(x)&&nice(qa(x,Q(b,2))))); return b?{b}:null; },
  p=>'that is how far across a robot is from its dock, the larger of its two distances; it is '+p.b+' metres up, and its chip, which has no square root, estimates the straight distance as the larger plus half the smaller: find the estimate in metres',
  (p,x)=>qa(x,Q(p.b,2)),
  (p,x)=>[[qa(x,Q(p.b)),'the smaller is taken whole'],[qa(qm(x,Q(1,2)),Q(p.b)),'the larger is halved instead of the smaller'],[qm(qa(x,Q(p.b)),Q(1,2)),'the two distances are averaged']],{par:1});
//@src
S('21·math3.s_robot','21·math3','metres','a robot away from its dock',()=>{ const n=pk([4,6,8,10,12,20]), w=pk(WHO); return {v:Q(n),story:w+'’s toy robot at '+AT()+' finds it is '+n+' metres across from its dock.'}; });
//@rg
/* sine-fraction: the fraction 4θ(180 − θ)/(40500 − θ(180 − θ)) against the sine, in degrees; read its value at an arc */
K({id:'21·math3.sinefrac',step:'21·math3',title:'a fraction for the sine',make(){
  const g=(a,b)=>b?g(b,a%b):a, F=(p,q)=>{ const d=g(p,q); return q/d===1?String(p/d):(p/d)+'/'+(q/d); };
  const th=pk([30,45,60,90,120,135,150,36,72]), y=th*(180-th), p=4*y, q=40500-y, right=F(p,q);
  const P=x=>{ const u=x*(180-x); return F(4*u,40500-u); };
  const o=four(right,[F(p,40500),F(4*y,40500+y),P(180-th===th?th+30:180-th+15),F(y,q),P(th===90?60:90)]); if(!o) return null;
  return card(this,{ix:String(th),fig:plot({x:[0,180],y:[0,1.2],sx:30,sy:0.2,xl:'θ, degrees',yl:'value',parts:[{t:'fn',f:x=>Math.sin(x*Math.PI/180),from:0,to:180,n:120,k:'b',dash:1},{t:'fn',f:x=>4*x*(180-x)/(40500-x*(180-x)),from:0,to:180,n:120},{t:'dots',pts:[[30,0.5],[90,1],[150,0.5]]}]},'the sine-fraction and the sine, dashed, against the arc in degrees'),
    ask:'The solid curve is the sine-fraction in degrees, 4θ(180 − θ) over 40500 − θ(180 − θ), drawn over the sine, dashed. What fraction does it give at θ = '+th+'°?',right,opts:o,
    why:'Sine-fraction technique: θ(180 − θ) = '+y+', so the fraction is '+p+' over 40500 − '+y+' = '+q+', which is '+right+'. It is exact at 0°, 30°, 90°, 150° and 180°, the dots, and close between them; the 40500 is the bottom of the degree form, and θ(180 − θ) is taken off it, not added.'}); }});
