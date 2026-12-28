/* 18·math4 Which Lengths Can Be Built From a Square? (mathematics, rung 18). Techniques: root-rectangle, root-spiral,
   self-repeating, self-repeating-triangle, root-path, corner-fold, two-point-fold. Numbers only from the page: a root-n rectangle
   (sides 1 and √n) swings to the root-(n + 1); the root spiral's triangle k has long side √(k + 1) (√4 = 2, √9 = 3, √16 = 4);
   the right-angle path for x² − 3x + 2 leaves gaps x − 3 and 2 + x(x − 3); the circle on (0, 1) to (s, p) meets the x-axis at the
   roots of x² − sx + p (a pen with sides adding to 3 m and area 2 m²); a corner folded onto the top edge at m from the corner above
   it puts the folded edge's cut 2m/(1 + m) down the far side (2/3 for m = 1/2). Other sizes and roots are made-up cases.
   One station (the pen: an area in square metres to its longer side in metres) and its source; the rest are number links.
   No link: the self-repeating rectangle and triangle (their ratio (1 + √5)/2 is never a fraction), the two-point fold (its slope
   solves m³ = 2: a cube root no fraction reaches), and the swing line (it leaves √n − 1). */
//@nl
const W3_r18math4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKN_r18math4=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* root-rectangle: k swings of the diagonal take the root-n rectangle to the root-(n + k) */
nl('18·math4.root',{cite:'the root-rectangle technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a root-n rectangle has sides 1 and √n, with n = '+nm+'; its diagonal is swung down onto the base line '+(p.k===1?'once':p.k+' times')+', each swing making the next root rectangle: give the n of the last one',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n+p.k<=999?Q(n+p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18math4(Q(n+p.k),[['each swing is taken to double n, as if the root-n diagonal were √(2n)',n*Math.pow(2,p.k)],['one swing too many is counted',n+p.k+1],['the starting rectangle is counted as the first swing',n+p.k-1],['each swing is taken to add 2, one for each side',n+2*p.k]]); },
  ln:(x,p,r)=>'1² + (√n)² = n + 1 at each swing: '+qs(x)+' + '+p.k+' = '+r});
/* root-spiral: triangle k of the spiral has long side √(k + 1), so a whole long side m belongs to triangle m² − 1 */
nl('18·math4.spiral',{cite:'the root-spiral technique',mk:()=>({}),
  say:(p,x,nm)=>'a root spiral starts from a right triangle with both legs 1 cm, and each next triangle stands a 1 cm leg on the long side of the one before; give which triangle, counted from the first, has a long side of '+nm+' cm',
  f:x=>{ const m=wh(x); return m&&m>=2&&m<=31?Q(m*m-1):null; },
  w:x=>{ const m=wh(x); return W3_r18math4(Q(m*m-1),[['the first triangle is taken to have long side 1, so the count is m²',m*m],['the long side is taken as the count of triangles',m],['the triangle after it is given',m*m+1],['the count is taken as twice the side',2*m]]); },
  ln:(x,p,r)=>'triangle k has long side √(k + 1): k + 1 = '+qs(x)+'², so k = '+r});
/* root-path: the gap on the last leg of the right-angle path for x² − sx + p is the polynomial's value, (x − s)x + p */
nl('18·math4.path',{cite:'the root-path technique',mk:()=>{ const [a,b]=pick([[1,2],[1,3],[2,3],[1,4],[2,4],[2,5],[3,4],[1,5]]); return {s:a+b,p:a*b,a,b}; },
  say:(p,x,nm)=>'the right-angle path for x² − '+p.s+'x + '+p.p+' walks 1, then '+p.s+' backwards, then '+p.p+'; a shot with slope −x, for x = '+nm+', leaves a gap at each leg, each gap the one before times x plus the next coefficient: give the gap on the last leg',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1||!qlt(Q(p.b),x)) return null; const r=qa(qm(qa(x,Q(-p.s)),x),Q(p.p)); return OKN_r18math4(r)?r:null; },
  w:(x,p)=>W3_r18math4(qa(qm(qa(x,Q(-p.s)),x),Q(p.p)),[['the negative coefficient is walked forward',qa(qm(qa(x,Q(p.s)),x),Q(p.p))],['the last leg is left off',qm(qa(x,Q(-p.s)),x)],['each gap is not multiplied by x before the next coefficient',qa(qa(x,Q(-p.s)),Q(p.p))]]),
  ln:(x,p,r)=>'gaps: 1 · '+qs(x)+' − '+p.s+' = '+qs(qa(x,Q(-p.s)))+', then '+qs(qa(x,Q(-p.s)))+' · '+qs(x)+' + '+p.p+' = '+r});
/* root-path: the circle on (0, 1) to (s, p) as diameter meets the x-axis at the roots of x² − sx + p */
nl('18·math4.circle',{cite:'the root-path technique',mk:()=>({a:pick([1,2,3])}),
  say:(p,x,nm)=>{ const s=wh(x), b=s-p.a; return 'the circle drawn on the segment from (0, 1) to ('+nm+', '+(p.a*b)+') as diameter meets the x-axis at the roots of x² − '+nm+'x + '+(p.a*b)+': give the crossing farther from the origin'; },
  f:(x,p)=>{ const s=wh(x); return s&&s>2*p.a&&s<=60?Q(s-p.a):null; },
  w:(x,p)=>{ const s=wh(x), b=s-p.a; return W3_r18math4(Q(b),[['the nearer crossing is given',p.a],['the circle’s centre is read as the crossing',Q(s,2)],['the sum itself is read as the crossing',s],['the product is shared by the sum',Q(p.a*b,s)]]); },
  ln:(x,p,r)=>{ const s=wh(x), b=s-p.a; return 'x² − '+s+'x + '+(p.a*b)+' = (x − '+p.a+')(x − '+b+'): the farther crossing is '+r; }});
/* corner-fold: a corner folded onto the top edge at a share m of the side from the corner above it: the cut is 2m/(1 + m) down */
nl('18·math4.fold',{cite:'the corner-fold technique',mk:()=>({m:pick([Q(1,2),Q(1,3),Q(1,4),Q(2,3),Q(3,4),Q(1,5),Q(2,5)])}),
  say:(p,x,nm)=>'a square sheet has side '+nm+'; its bottom right corner is folded up onto the top edge, at '+qs(p.m)+' of the side from the top right corner: give how far down from the top the folded bottom edge crosses the left edge',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1) return null; const r=qm(x,qd(qm(Q(2),p.m),qa(Q(1),p.m))); return OKN_r18math4(r)?r:null; },
  w:(x,p)=>W3_r18math4(qm(x,qd(qm(Q(2),p.m),qa(Q(1),p.m))),[['the cut is taken at the middle of the side',qd(x,Q(2))],['the cut is taken level with the share folded to',qm(x,p.m)],['the 1 + m below is left out',qm(x,qm(Q(2),p.m))],['the cut is measured up from the bottom instead',qm(x,qd(qa(Q(1),qn(p.m)),qa(Q(1),p.m)))]]),
  ln:(x,p,r)=>'2m/(1 + m) of the side: '+qs(x)+' × 2 × '+qs(p.m)+' ÷ (1 + '+qs(p.m)+') = '+r});
sd('18·math4.sides','18·math4','sides, sums and roots',()=>pick([2,3,4,5,6,7,8,9,10,12]));
//@st
const B_r18math4=BigInt, PR_r18math4=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18math4={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r18math4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18math4){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18math4[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r18math4[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18math4(Math.round(v.p)), d=B_r18math4(v.q); if(k>=0) n*=B_r18math4(10)**B_r18math4(k); else d*=B_r18math4(10)**B_r18math4(-k); if(n%d!==B_r18math4(0)) continue; const t=n/d; if(t>=B_r18math4(10)&&t<B_r18math4(10000)) return true; } return false; };
const V_r18math4=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18math4(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* root-path: a pen's area to its longer side, the sides adding to s: the root circle meets the x-axis at the roots of x² − sx + p */
T('18·math4.pen','18·math4','square metres','metres','the root-path technique',
  (q,c)=>{ if(q.v.q!==1||!(q.v.p>=2)||q.v.p>2000) return null; const n=q.v.p, fs=[]; for(let a=1;a*a<n;a++) if(n%a===0&&OK_r18math4(Q(n/a),'metres')) fs.push(a); const a=pk(fs); return a?{a,b:n/a,s:a+n/a}:null; },
  p=>'that is the area of a rectangular pen whose two sides add to '+p.s+' m; the circle drawn on the segment from (0, 1) to ('+p.s+', area) as diameter meets the x-axis at the roots of x² − '+p.s+'x + area, the two sides: find the longer side in metres',
  (p,x)=>Q(p.b),
  (p,x)=>V_r18math4(Q(p.b),[[Q(p.a),'the nearer crossing, the shorter side, is given'],[Q(p.s,2),'the circle’s centre is read as a crossing'],[Q(p.s),'the sum of the sides is taken as one side'],[qd(x,Q(p.s)),'the area is shared by the sum']],'metres'));
//@src
S('18·math4.s_pen','18·math4','square metres','a pen to fence',()=>{ const n=pk([2,6,8,12,15,18,20,24,30,40,48,60]), w=pk(WHO); return {v:Q(n),story:w+' marks out a rectangular pen at '+AT()+' to hold '+n+' square metres.'}; });
