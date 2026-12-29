/* 21·mech8 How Is Flat Sheet Bent Into Shape? (mechanical engineering, rung 21). Techniques: bend-length, springback, blanking, cup,
   dome, spinning, unrolling, fold, flat-panel, strip. Numbers only from the page: the keeping line sits K = 0.4 of the thickness in,
   at radius r + Kt (3 + 0.4 × 2); flat legs are outside legs less r + t (40 − 5 = 35); bent to 90°, kept 87°: bend to the wanted
   angle over the share; the keeping line's length (r + Kt)θ stays as the bend opens; blank force = outline × thickness × shear
   strength (300 N/mm², 1.5 mm); a cup's blank by equal areas, D = √(d² + 4dh), draw ratio D/d, about 2 at most; a spun wall is
   t₀ sin α (2 × sin 30° = 1); slant to the tip = slant × top radius ÷ (top radius − bottom radius), 100.6 × 60/45; a hem of 2 layers
   needs w, 3 layers 2w, a locked seam of 4 layers 3w; hull edges as chords between stations; strips = girth ÷ width (760/19 = 40), and where girths shrink the same strips taper to girth ÷ count (570/40 = 14.25).
   Cups as deep as 5/16, 3/4 or 2 times their width, and wall slopes with sines 3/5 or 4/5, are chosen so the roots come out exact.
   No link: the dome technique's rings carry 2π and the sine of an arc in radians; the bend's length in the bend and the pattern's
   angle carry π. */
//@nl
const W3_r21mech8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21mech8=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* bend-length: an outside leg less the inside radius and the thickness is the flat part of the leg */
nl('21·mech8.flatleg',{cite:'the bend-length technique',mk:()=>pick([{r:3,t:2},{r:2,t:1},{r:4,t:2},{r:5,t:3},{r:3,t:Q(3,2)}]),
  say:(p,x,nm)=>'an L bracket of sheet '+qs(Q(p.t))+' mm thick is bent through a right angle round an inside radius of '+p.r+' mm, and one leg measures '+nm+' mm on the outside; give the flat part of that leg in mm',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qa(x,qn(qa(Q(p.r),Q(p.t)))); return r.p>0&&ok_r21mech8(r)?r:null; },
  w:(x,p)=>W3_r21mech8(qa(x,qn(qa(Q(p.r),Q(p.t)))),[['the thickness is left out',qa(x,qn(Q(p.r)))],['only the thickness is taken off',qa(x,qn(Q(p.t)))],['the outside leg is used whole, so the bend is counted twice',x],['the radius and thickness are taken off at both ends',qa(x,qn(qm(Q(2),qa(Q(p.r),Q(p.t)))))]]),
  ln:(x,p,r)=>'flat leg = '+qs(x)+' − ('+p.r+' + '+qs(Q(p.t))+') = '+r});
/* springback: the keeping line's length (r + Kt)θ stays, so its radius grows as the angle shrinks */
nl('21·mech8.radius',{cite:'the springback technique',mk:()=>pick([{a:90,b:80},{a:100,b:90},{a:60,b:50},{a:120,b:100},{a:90,b:75},{a:45,b:40}]),
  say:(p,x,nm)=>'a bend of '+p.a+' degrees has its keeping line at a radius of '+nm+' mm; released, it opens to '+p.b+' degrees and the keeping line keeps its length; give the keeping line’s new radius in mm',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qm(x,Q(p.a,p.b)); return ok_r21mech8(r)?r:null; },
  w:(x,p)=>W3_r21mech8(qm(x,Q(p.a,p.b)),[['the angles are put the wrong way up',qm(x,Q(p.b,p.a))],['the radius is taken to stay as it was',x],['the angle ratio is squared',qm(x,qm(Q(p.a,p.b),Q(p.a,p.b)))]]),
  ln:(x,p,r)=>'(r + Kt) new = '+qs(x)+' × '+p.a+'/'+p.b+' = '+r});
/* cup: the draw ratio is the blank's diameter over the cup's */
nl('21·mech8.ratio',{cite:'the cup technique',mk:()=>({d:pick([20,30,40,50,60])}),
  say:(p,x,nm)=>'a round blank '+nm+' mm across is drawn into a cup '+p.d+' mm across; give the draw ratio',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)||x.p<=p.d*x.q) return null; const r=qd(x,Q(p.d)); return ok_r21mech8(r)?r:null; },
  w:(x,p)=>W3_r21mech8(qd(x,Q(p.d)),[['the cup is set over the blank',qd(Q(p.d),x)],['the widths are taken apart, not divided',qa(x,Q(-p.d))],['the areas are compared, so the ratio is squared',qm(qd(x,Q(p.d)),qd(x,Q(p.d)))]]),
  ln:(x,p,r)=>'draw ratio = '+qs(x)+' ÷ '+p.d+' = '+r});
/* flat-panel: a hull edge between two stations is a chord, the root of along² + out² (out a set share of along, so it is exact) */
nl('21·mech8.chord',{cite:'the flat-panel technique',mk:()=>pick([{k:Q(3,4),c:Q(5,4)},{k:Q(4,3),c:Q(5,3)},{k:Q(5,12),c:Q(13,12)},{k:Q(12,5),c:Q(13,5)}]),
  say:(p,x,nm)=>'between two stations '+nm+' m apart along a hull, the edge moves out by '+qs(p.k)+' of that; give the chord between them, in metres, the length the panel’s edge must be cut there',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qm(x,p.c); return ok_r21mech8(r)?r:null; },
  w:(x,p)=>W3_r21mech8(qm(x,p.c),[['the along and out parts are added',qm(x,qa(Q(1),p.k))],['the edge is taken as long as the distance along',x],['the root is not taken',qm(x,qa(Q(1),qm(p.k,p.k)))]]),
  ln:(x,p,r)=>'chord = '+qs(x)+' × √(1 + ('+qs(p.k)+')²) = '+qs(x)+' × '+qs(p.c)+' = '+r});
/* strip: where a frame's girth shrinks, the same strips taper to share it: each is the girth over the count */
nl('21·mech8.strips',{cite:'the strip technique',mk:()=>({n:pick([20,30,40,50])}),
  say:(p,x,nm)=>'half round a hull’s frame near the ends measures '+nm+' mm, and the same '+p.n+' strips that cover the widest frame must cover it too, each tapered alike; give the width each strip tapers to there, in mm',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(x,Q(p.n)); return ok_r21mech8(r)?r:null; },
  w:(x,p)=>W3_r21mech8(qd(x,Q(p.n)),[['the girth is multiplied by the count',qm(x,Q(p.n))],['the whole girth is taken, not the half',qd(qm(x,Q(2)),Q(p.n))],['the strips are counted as the gaps between them, one more',qd(x,Q(p.n+1))],['the half girth is halved again',qd(x,Q(2*p.n))]]),
  ln:(x,p,r)=>'width = '+qs(x)+' ÷ '+p.n+' = '+r});
sd('21·mech8.counts','21·mech8','legs, radii, blanks, stations and girths',()=>pick([pick([30,35,40,50]),pick([Q(19,5),4,5]),pick([80,100,120,150]),pick([1,2,3,4]),pick([380,570,760,800,600,240])]));
//@st
const OK_r21mech8=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21mech8=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21mech8(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21mech8=a=>a.p/a.q;
/* bend-length: a sheet's thickness to the radius of its keeping line, r + Kt with K = 0.4 */
T('21·mech8.keep','21·mech8','millimetres','millimetres','the bend-length technique',
  (q,c)=>{ const r=pk([2,3,4,5,6].filter(r=>F_r21mech8(q.v)>=1/2&&F_r21mech8(q.v)<=6&&OK_r21mech8(qa(Q(r),qm(q.v,Q(2,5))),'millimetres'))); return r?{r}:null; },
  p=>'that is the thickness of a steel sheet bent round an inside radius of '+p.r+' mm; the line that keeps its length sits 0.4 of the thickness in from the inside face: find the radius of that keeping line in millimetres',
  (p,x)=>qa(Q(p.r),qm(x,Q(2,5))),
  (p,x)=>V_r21mech8(qa(Q(p.r),qm(x,Q(2,5))),'millimetres',[[Q(p.r),'the inside radius is used, where the sheet is squeezed'],[qa(Q(p.r),x),'the outside face is used, where the sheet is stretched'],[qm(x,Q(2,5)),'the inside radius is left out'],[qa(Q(p.r),qm(x,Q(3,5))),'the 0.4 is measured from the outside face']]),{par:1});
/* springback: the angle wanted to the angle to bend to, the wanted angle over the share the part keeps */
T('21·mech8.spring','21·mech8','degrees of angle','degrees of angle','the springback technique',
  q=>{ const s=pk([[Q(9,10),'9/10'],[Q(14,15),'14/15'],[Q(19,20),'19/20'],[Q(29,30),'29/30'],[Q(24,25),'24/25']].filter(([s])=>F_r21mech8(q.v)>=10&&F_r21mech8(q.v)<=150&&OK_r21mech8(qd(q.v,s),'degrees of angle'))); return s?{s:s[0],ss:s[1]}:null; },
  p=>'that is the angle a bent part must keep; tests on this metal, thickness and radius show a part keeps '+p.ss+' of the angle it was bent to, so it is bent to the wanted angle over that share: find the angle to bend it to, in degrees',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r21mech8(qd(x,p.s),'degrees of angle',[[qm(x,p.s),'the angle is multiplied by the share, so it is bent short'],[x,'the part is bent to exactly the angle wanted'],[qa(x,qm(x,qa(Q(1),qm(p.s,Q(-1))))),'the angle lost is added on once, worked from the wanted angle'],[qd(x,qm(p.s,p.s)),'the share is taken twice']]));
/* blanking: a blank's outline to the force to punch it, outline × thickness × shear strength */
T('21·mech8.blank','21·mech8','millimetres','kilonewtons','the blanking technique',
  q=>{ const c=pk([[Q(1),250],[Q(3,2),300],[Q(2),300],[Q(1),400],[Q(3),250],[Q(2),400]].filter(([t,s])=>F_r21mech8(q.v)>=20&&F_r21mech8(q.v)<=2000&&OK_r21mech8(qm(q.v,qm(t,Q(s,1000))),'kilonewtons'))); return c?{t:c[0],s:c[1]}:null; },
  p=>'that is the length of the outline of a blank punched from sheet '+qs(p.t)+' mm thick, with a shear strength of '+p.s+' newtons on each square millimetre; the punch shears the outline times the thickness all at once: find the force in kilonewtons',
  (p,x)=>qm(x,qm(p.t,Q(p.s,1000))),
  (p,x)=>V_r21mech8(qm(x,qm(p.t,Q(p.s,1000))),'kilonewtons',[[qm(x,Q(p.s,1000)),'the thickness is left out'],[qm(x,qm(p.t,Q(p.s,500))),'both faces of the sheet are counted'],[qm(x,qm(p.t,Q(p.s,2000))),'the punch is taken to shear half the outline at once, as a slanted face does'],[qm(x,Q(p.s)),'newtons are written as kilonewtons and the thickness is left out']]));
/* cup: a cup's width to its blank's width by equal areas, D = √(d² + 4dh), for depths chosen as shares of the width */
T('21·mech8.cup','21·mech8','millimetres','millimetres','the cup technique',
  q=>{ const c=pk([[Q(5,16),Q(3,2),'5/16 of'],[Q(3,4),Q(2),'3/4 of'],[Q(2),Q(3),'twice']].filter(([k,m])=>F_r21mech8(q.v)>=10&&F_r21mech8(q.v)<=300&&OK_r21mech8(qm(q.v,m),'millimetres'))); return c?{k:c[0],m:c[1],ks:c[2]}:null; },
  p=>'that is the width of a round cup whose depth is '+p.ks+' its width; its wall keeps its thickness, so the blank’s area is the base’s plus the wall’s, and the blank is √(d² + 4dh) across: find the blank’s width in millimetres',
  (p,x)=>qm(x,p.m),
  (p,x)=>V_r21mech8(qm(x,p.m),'millimetres',[[qm(x,qa(Q(1),qm(Q(2),p.k))),'the wall is laid straight out on each side, as if its lengths were kept'],[qm(x,qa(Q(1),p.k)),'the depth is added once'],[qm(x,qa(Q(1),qm(Q(4),p.k))),'the root is not taken']]));
/* spinning: a disc's thickness to the spun wall's, t₀ sin α */
T('21·mech8.spin','21·mech8','millimetres','millimetres','the spinning technique',
  q=>{ const c=pk([[Q(1,2),null,'30°'],[Q(3,5),Q(4,5),'an angle whose sine is 3/5'],[Q(4,5),Q(3,5),'an angle whose sine is 4/5']].filter(([s])=>F_r21mech8(q.v)>=1/2&&F_r21mech8(q.v)<=10&&OK_r21mech8(qm(q.v,s),'millimetres'))); return c?{s:c[0],c:c[1],as:c[2]}:null; },
  p=>'that is the thickness of a disc spun onto a cone-shaped form whose wall leans at '+p.as+' to the axis, every ring keeping its distance from the axis; the volume is kept, so the wall is the disc’s thickness times the sine of that angle: find the wall’s thickness in millimetres',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r21mech8(qm(x,p.s),'millimetres',[[qd(x,p.s),'the thickness is divided by the sine'],[x,'the thickness is taken as kept, as when the rim is drawn inward'],[p.c?qm(x,p.c):null,'the cosine is used in place of the sine'],[qm(x,qm(p.s,p.s)),'the sine is taken twice']]));
/* unrolling: a cut-off cone's slant to the slant to its tip, slant × top radius ÷ (top radius − bottom radius) */
T('21·mech8.unroll','21·mech8','millimetres','millimetres','the unrolling technique',
  q=>{ const c=pk([[60,15],[60,30],[50,25],[45,15],[60,20],[40,10]].filter(([R,r])=>F_r21mech8(q.v)>=20&&F_r21mech8(q.v)<=500&&OK_r21mech8(qm(q.v,Q(R,R-r)),'millimetres'))); return c?{R:c[0],r:c[1]}:null; },
  p=>'that is the slant length of a funnel, a cone cut short, '+(2*p.R)+' mm across the top and '+(2*p.r)+' mm across the bottom; by like triangles the slant from the top rim to the cone’s tip is the slant times the top radius over the difference of the radii: find it in millimetres, the outer radius of the flat pattern',
  (p,x)=>qm(x,Q(p.R,p.R-p.r)),
  (p,x)=>V_r21mech8(qm(x,Q(p.R,p.R-p.r)),'millimetres',[[qm(x,Q(p.R,p.r)),'the slant is scaled by top radius over bottom radius'],[qm(x,Q(p.r,p.R-p.r)),'the pattern’s inner radius is found in place of the outer'],[qm(x,Q(2*p.R,p.R-p.r)),'the top’s width is used in place of its radius']]));
/* fold: a seam's finished width to the extra sheet it eats, one width for every layer beyond the one that spans it */
T('21·mech8.fold','21·mech8','millimetres','millimetres','the fold technique',
  q=>{ const c=pk([[2,'a hem folded once'],[3,'a hem folded twice'],[4,'a locked seam']].filter(([n])=>F_r21mech8(q.v)>=2&&F_r21mech8(q.v)<=30&&OK_r21mech8(qm(q.v,Q(n-1)),'millimetres'))); return c?{n:c[0],k:c[1]}:null; },
  p=>'that is the finished width of '+p.k+', '+p.n+' layers of sheet across; every layer beyond the one that spans the width needs one more width of sheet in the pattern: find the extra sheet in millimetres',
  (p,x)=>qm(x,Q(p.n-1)),
  (p,x)=>V_r21mech8(qm(x,Q(p.n-1)),'millimetres',[[qm(x,Q(p.n)),'the layer that spans the width is counted too'],[qm(x,Q(p.n-2)),'two layers are taken as spanning the width'],[qm(x,Q(2*(p.n-1))),'each extra layer is counted on both edges'],[x,'one width is added whatever the layers']]));
//@src
S('21·mech8.s_sheet','21·mech8','millimetres','a sheet’s thickness',()=>{ const n=pk([[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(3),'3']]), w=pk(WHO); return {v:n[0],story:w+' measures a steel sheet for a bracket at '+AT()+': '+n[1]+' mm thick.'}; });
S('21·mech8.s_angle','21·mech8','degrees of angle','a bend on a drawing',()=>{ const n=pk([45,60,90,120,135]), w=pk(WHO); return {v:Q(n),story:w+' reads a bend off a drawing at '+AT()+': '+n+' degrees.'}; });
