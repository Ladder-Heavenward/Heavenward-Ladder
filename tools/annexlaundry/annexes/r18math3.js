/* 18·math3 What Else Can a Conic Do? (mathematics, rung 18). Techniques: pole-line, right-angle-circle, paired-diameters,
   axes-from-pairs, same-foci, five-point, hexagon. No amount with a unit that a walk could carry (the pond, tray and pegs are
   pictures of the geometry), so number links only, on the numbers the page computes with: the line of (p, 0) meets the axis at
   α²/p (5 for the pond), the corner circle has radius √(α² + b²) (5 for the tray, 4 and 3), the parabola x² = 4py has its corners
   on y = −p, paired half-diameters make a parallelogram of area αb (15 for 5 and 3), the axes-from-pairs circle has radius
   (α + b)/2 (4), and the same-foci family x²/A + y²/(A − c²) = 1, x²/B − y²/(c² − B) = 1 (c² = 16, B = 4: 12).
   Other half-axes are made-up cases; the corner circle is kept to half-axes whose squares add to a square, so the radius is whole.
   No link: the five-point technique (always five points, nothing to carry), the hexagon technique (three crossings in line, a
   yes or no) and the twin of a statement under the pole-line exchange (no number). */
//@nl
const W3_r18math3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKN_r18math3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const TRI_r18math3=a=>{ const o=[]; for(let b=1;b<=60;b++){ const s=a*a+b*b, r=Math.round(Math.sqrt(s)); if(b!==a&&r*r===s&&r<=99) o.push(b); } return o; };
/* pole-line: the line of the point (p, 0) for x²/α² + y²/b² = 1 is px/α² = 1, so it crosses the axis at α²/p */
nl('18·math3.pole',{cite:'the pole-line technique',mk:()=>({a:pick([2,3,4,5,6]),b:pick([2,3,4])}),
  say:(p,x,nm)=>'for the ellipse x²/'+p.a*p.a+' + y²/'+p.b*p.b+' = 1, a point on the x-axis is '+nm+' from the centre; the line of a point (p, q) is px/'+p.a*p.a+' + qy/'+p.b*p.b+' = 1: give how far from the centre the point’s line crosses the x-axis',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1||qe(x,Q(p.a))) return null; const r=qd(Q(p.a*p.a),x); return OKN_r18math3(r)?r:null; },
  w:(x,p)=>W3_r18math3(qd(Q(p.a*p.a),x),[['the fraction is turned over, the point’s distance over α²',qd(x,Q(p.a*p.a))],['α is used where α² belongs',qd(Q(p.a),x)],['the line is taken to pass through the point itself',x],['the point’s distance is multiplied by α², not divided into it',qm(x,Q(p.a*p.a))]]),
  ln:(x,p,r)=>'line of ('+qs(x)+', 0): '+qs(x)+'x/'+p.a*p.a+' = 1, so x = '+p.a*p.a+' ÷ '+qs(x)+' = '+r});
/* right-angle-circle: the corners from which an ellipse's two touching lines meet square lie on the circle of radius √(α² + b²) */
nl('18·math3.corner',{cite:'the right-angle-circle technique',mk:()=>({k:rint(0,3)}),
  say:(p,x,nm)=>{ const t=TRI_r18math3(wh(x)), b=t[p.k%t.length]; return 'an ellipse has half-axes '+nm+' and '+b+'; the corners from which its two touching lines meet at a right angle run round a circle about its centre: give that circle’s radius'; },
  f:(x,p)=>{ const a=wh(x); if(!(a>0)||a>40) return null; const t=TRI_r18math3(a); if(!t.length) return null; const b=t[p.k%t.length]; return Q(Math.round(Math.sqrt(a*a+b*b))); },
  w:(x,p)=>{ const a=wh(x), t=TRI_r18math3(a), b=t[p.k%t.length], r=Q(Math.round(Math.sqrt(a*a+b*b))); return W3_r18math3(r,[['the radius is taken as the longer half-axis',Math.max(a,b)],['the half-axes are added, not their squares',a+b],['the square root is not taken',a*a+b*b],['the radius is taken as the shorter half-axis',Math.min(a,b)]]); },
  ln:(x,p,r)=>{ const a=wh(x), t=TRI_r18math3(a), b=t[p.k%t.length]; return '√('+a+'² + '+b+'²) = √'+(a*a+b*b)+' = '+r; }});
/* right-angle-circle, the parabola: x² = 4py has its right-angle corners on the line y = −p */
nl('18·math3.parab',{cite:'the right-angle-circle technique',mk:()=>({}),
  say:(p,x,nm)=>'a parabola is x² = '+nm+'y; the corners from which its two touching lines meet at a right angle lie on one line across it: give how far below the parabola’s lowest point that line runs',
  f:x=>x.p>0&&x.q>=1&&OKN_r18math3(qd(x,Q(4)))?qd(x,Q(4)):null,
  w:x=>W3_r18math3(qd(x,Q(4)),[['the number before y is taken as p itself, not 4p',x],['4p is halved, not quartered',qd(x,Q(2))],['the focus’s height is doubled, as if the line lay twice as far out',qd(x,Q(8))],['the number is multiplied by 4, not divided',qm(x,Q(4))]]),
  ln:(x,p,r)=>'4p = '+qs(x)+', so p = '+qs(x)+' ÷ 4 = '+r+': the line y = −'+r});
/* paired-diameters: two paired half-diameters make a parallelogram of area αb */
nl('18·math3.area',{cite:'the paired-diameters technique',mk:()=>({b:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'an ellipse has half-axes '+nm+' and '+p.b+'; two paired half-diameters of it, each parallel to the touching line at the other’s end, make a parallelogram: give its area',
  f:(x,p)=>x.p>0&&x.q>=1&&!qe(x,Q(p.b))&&OKN_r18math3(qm(x,Q(p.b)))?qm(x,Q(p.b)):null,
  w:(x,p)=>W3_r18math3(qm(x,Q(p.b)),[['the rule for the squares is used instead, α² + b²',qa(qm(x,x),Q(p.b*p.b))],['the whole diameters are taken, making the box round the ellipse',qm(x,Q(4*p.b))],['the two half-diameters are taken as two sides of a triangle',qm(x,Q(p.b,2))]]),
  ln:(x,p,r)=>'area = αb = '+qs(x)+' × '+p.b+' = '+r});
/* axes-from-pairs: the circle about D through the centre M has radius (α + b)/2 */
nl('18·math3.axes',{cite:'the axes-from-pairs technique',mk:()=>({b:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'an ellipse drawn from a centre and two paired half-diameters has half-axes that will come out as '+nm+' and '+p.b+'; the construction turns one half-diameter a quarter turn, takes the midpoint D, and draws the circle about D through the centre: give that circle’s radius',
  f:(x,p)=>x.p>0&&x.q>=1&&!qe(x,Q(p.b))&&OKN_r18math3(qd(qa(x,Q(p.b)),Q(2)))?qd(qa(x,Q(p.b)),Q(2)):null,
  w:(x,p)=>W3_r18math3(qd(qa(x,Q(p.b)),Q(2)),[['the circle’s diameter is given, not its radius',qa(x,Q(p.b))],['half the difference of the half-axes is taken',qlt(x,Q(p.b))?qd(qa(Q(p.b),qn(x)),Q(2)):qd(qa(x,Q(-p.b)),Q(2))],['the half-axes are multiplied, as for the area',qm(x,Q(p.b,2))]]),
  ln:(x,p,r)=>'|MD| = (α + b)/2 = ('+qs(x)+' + '+p.b+')/2 = '+r});
/* same-foci: in x²/B − y²/(c² − B) = 1 the second bottom is c² − B */
nl('18·math3.focus',{cite:'the same-foci technique',mk:()=>({B:pick([1,2,3,4,5,6,8,9])}),
  say:(p,x,nm)=>'an ellipse and a hyperbola cross square because they share their foci at (±c, 0), with c² = '+nm+'; the hyperbola of the family is x²/'+p.B+' − y²/k = 1: give k, its second bottom',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1||!qlt(Q(p.B),x)) return null; const r=qa(x,Q(-p.B)); return OKN_r18math3(r)&&!qe(r,Q(p.B))?r:null; },
  w:(x,p)=>W3_r18math3(qa(x,Q(-p.B)),[['the ellipse’s rule is used, adding c² to the first bottom',qa(x,Q(p.B))],['c² is taken as the second bottom',x],['both bottoms are taken to be equal',Q(p.B)]]),
  ln:(x,p,r)=>'k = c² − B = '+qs(x)+' − '+p.B+' = '+r});
sd('18·math3.sizes','18·math3','half-axes and squares of half-axes',()=>pick([3,4,5,6,8,9,12,15,16,20,25]));
