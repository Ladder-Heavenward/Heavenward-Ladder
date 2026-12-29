/* 23·phys3 How Do Two Lenses Work Together? (physics, rung 23). Techniques: stop-number, sharp-zone, door-viewer, close-up, long-lens,
   binocular, autofocus, tilted-lens. Numbers from the page: N = f/A; light as 1/N², exposure as N²; near and far limits Hs/(H + s) and
   Hs/(H − s); a viewer of −6 mm and 24 mm sending θ to θ/4; ring magnification x/f, light by (1 + m)²; mount depths 46.5 and 18 mm;
   1/f = 1/f₁ + 1/f₂ − d/f₁f₂ with 150 and −75 mm, 100 mm apart giving 450 mm; a converter multiplying N by k; the beam D/p and the dusk
   figure √(pD) (8 × 50 → 20); the focus error offset × v/b; the hinge f/sin θ (90 mm, sin θ = 0.06 → 1.5 m).
   Other focal lengths, stops, bases and gaps are made-up cases.
   No link: the far-sharp distance H = f + f²/(Nc) never comes out to a value the walk can show (the f added gives five or more
   figures), so the sharp-zone links start from H; the pinhole's best width √(2.44λf) is not exact; the field 1000 tan θ needs trig
   that is not exact; contrast focusing is a search, not an amount. */
//@nl
const W_r23phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r23phys3=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* stop-number: the stop number of an opening, distance to the film over its width */
nl('23·phys3.stop',{cite:'the stop-number technique',mk:()=>({A:pick([Q(5),Q(10),Q(25),Q(1,2),Q(4)])}),
  say:(p,x,nm)=>'an opening '+String(p.A.p/p.A.q)+' mm wide sits '+nm+' mm in front of the film; give its stop number',
  f:(x,p)=>qpos(x)&&qlt(x,Q(250))?(r=>G_r23phys3(r)?r:null)(qd(x,p.A)):null,
  w:(x,p)=>W_r23phys3(qd(x,p.A),[['the width is put over the distance',qd(p.A,x)],['the distance is multiplied by the width',qm(x,p.A)],['the width is taken as a radius, so it is doubled',qd(x,qm(p.A,Q(2)))],['the distance is taken there and back',qd(qm(x,Q(2)),p.A)]]),
  ln:(x,p,r)=>'N = f/A = '+qs(x)+' ÷ '+qs(p.A)+' = '+r});
/* sharp-zone: focused at s, the zone runs from Hs/(H + s) */
nl('23·phys3.near',{cite:'the sharp-zone technique',mk:()=>({s:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a lens at a given stop has a far-sharp distance of '+nm+' m and is focused at '+p.s+' m; give in metres where the sharp zone begins, Hs/(H + s)',
  f:(x,p)=>qpos(x)&&qlt(Q(p.s),x)&&qlt(x,Q(200))?(r=>G_r23phys3(r)?r:null)(qd(qm(x,Q(p.s)),qa(x,Q(p.s)))):null,
  w:(x,p)=>W_r23phys3(qd(qm(x,Q(p.s)),qa(x,Q(p.s))),[['the far limit, Hs/(H − s), is given',qd(qm(x,Q(p.s)),qa(x,Q(-p.s)))],['half the far-sharp distance is given, as if focused at H',qd(x,Q(2))],['half the focus distance is given',Q(p.s,2)]]),
  ln:(x,p,r)=>qs(x)+' × '+p.s+' ÷ ('+qs(x)+' + '+p.s+') = '+r});
/* sharp-zone: focused at s, the zone runs to Hs/(H − s) */
nl('23·phys3.far',{cite:'the sharp-zone technique',mk:()=>({s:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a lens at a given stop has a far-sharp distance of '+nm+' m and is focused at '+p.s+' m; give in metres where the sharp zone ends, Hs/(H − s)',
  f:(x,p)=>qpos(x)&&qlt(Q(p.s),x)&&qlt(x,Q(200))?(r=>G_r23phys3(r)?r:null)(qd(qm(x,Q(p.s)),qa(x,Q(-p.s)))):null,
  w:(x,p)=>W_r23phys3(qd(qm(x,Q(p.s)),qa(x,Q(-p.s))),[['the near limit, Hs/(H + s), is given',qd(qm(x,Q(p.s)),qa(x,Q(p.s)))],['the far-sharp distance itself is given',x],['twice the focus distance is given',Q(2*p.s)],['the focus distance is taken off the far-sharp distance',qa(x,Q(-p.s))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.s+' ÷ ('+qs(x)+' − '+p.s+') = '+r});
/* close-up: a ring of length x behind a lens of focal length f set for far off gives magnification x/f */
nl('23·phys3.ring',{cite:'the close-up technique',mk:()=>({f:pick([50,25,100,60])}),
  say:(p,x,nm)=>'a ring '+nm+' mm long goes between a camera and a lens of focal length '+p.f+' mm set for far off; give the magnification',
  f:(x,p)=>qpos(x)&&qlt(x,Q(61))?(r=>G_r23phys3(r)?r:null)(qd(x,Q(p.f))):null,
  w:(x,p)=>W_r23phys3(qd(x,Q(p.f)),[['the focal length is put over the ring',qd(Q(p.f),x)],['the film distance f + x is put over f',qd(qa(x,Q(p.f)),Q(p.f))],['the ring is put over the film distance',qd(x,qa(x,Q(p.f)))]]),
  ln:(x,p,r)=>'m = x/f = '+qs(x)+' ÷ '+p.f+' = '+r});
/* close-up: at magnification m the light per area falls by (1 + m)², so the exposure grows by it */
nl('23·phys3.ringlight',{cite:'the close-up technique',mk:()=>({}),
  say:(p,x,nm)=>'a lens set close with a ring gives a magnification of '+nm+'; give how many times longer the exposure must be, the cone now ending at f(1 + m)',
  f:x=>qpos(x)&&qlt(x,Q(6))?(r=>G_r23phys3(r)?r:null)(qm(qa(Q(1),x),qa(Q(1),x))):null,
  w:x=>W_r23phys3(qm(qa(Q(1),x),qa(Q(1),x)),[['the factor is not squared',qa(Q(1),x)],['the 1 is left out',qm(x,x)],['the ring is taken to cost nothing',Q(1)]]),
  ln:(x,p,r)=>'(1 + '+qs(x)+')² = '+r});
/* close-up: an adapter's spacer is the lens's mount depth less the body's */
nl('23·phys3.adapter',{cite:'the close-up technique',mk:()=>({b:pick([Q(18),Q(20),Q(39,2),Q(45,2)])}),
  say:(p,x,nm)=>'a lens made for a mount '+nm+' mm deep is to go on a body whose mount is '+String(p.b.p/p.b.q)+' mm deep; give the spacer’s length in mm that keeps far focus',
  f:(x,p)=>qpos(x)&&qlt(p.b,x)&&qlt(x,Q(100))?(r=>G_r23phys3(r)?r:null)(qa(x,qn(p.b))):null,
  w:(x,p)=>W_r23phys3(qa(x,qn(p.b)),[['the two depths are added',qa(x,p.b)],['the lens’s whole mount depth is taken as the spacer',x],['the body’s depth is taken as the spacer',p.b]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(p.b)+' = '+r});
/* long-lens: a converter multiplying the focal length by k multiplies the stop number by k */
nl('23·phys3.conv',{cite:'the long-lens technique',mk:()=>({k:pick([Q(2),Q(3,2)])}),
  say:(p,x,nm)=>'a lens works at stop '+nm+', and a converter set before the film multiplies its focal length by '+String(p.k.p/p.k.q)+' and leaves the opening alone; give the new stop number',
  f:(x,p)=>!qlt(x,Q(1))&&qlt(x,Q(100))?(r=>G_r23phys3(r)?r:null)(qm(x,p.k)):null,
  w:(x,p)=>W_r23phys3(qm(x,p.k),[['the stop number is taken to stay the same',x],['the stop number is multiplied by k², as the light is divided',qm(x,qm(p.k,p.k))],['the stop number is divided by k',qd(x,p.k)]]),
  ln:(x,p,r)=>qs(x)+' × '+String(p.k.p/p.k.q)+' = '+r});
/* binocular: the beam at the eye is the front lens's width over the power */
nl('23·phys3.beam',{cite:'the binocular technique',mk:()=>({p:pick([7,8,10,12])}),
  say:(p,x,nm)=>'a pair of binoculars has a power of '+p.p+' and front lenses '+nm+' mm wide; give the width of the beam at the eye in mm',
  f:(x,p)=>qpos(x)&&qlt(x,Q(81))?(r=>G_r23phys3(r)?r:null)(qd(x,Q(p.p))):null,
  w:(x,p)=>W_r23phys3(qd(x,Q(p.p)),[['the power is put over the width',qd(Q(p.p),x)],['the width is multiplied by the power',qm(x,Q(p.p))],['the width is taken as the beam',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.p+' = '+r});
/* binocular: the dusk figure √(pD), exact where pD is a square */
nl('23·phys3.dusk',{cite:'the binocular technique',mk:()=>({p:pick([7,8,10,12])}),
  say:(p,x,nm)=>'a pair of binoculars has a power of '+p.p+' and front lenses '+nm+' mm wide; give its dusk figure, the square root of power times width',
  f:(x,p)=>{ const D=wh(x); if(!D||D<10||D>120) return null; const r=Math.round(Math.sqrt(p.p*D)); return r*r===p.p*D?Q(r):null; },
  w:(x,p)=>W_r23phys3(Q(Math.round(Math.sqrt(p.p*x.p))),[['the root is not taken',Q(p.p*x.p)],['the width is divided by the power, giving the beam',Q(x.p,p.p)],['the power and the width are averaged',Q(p.p+x.p,2)]]),
  ln:(x,p,r)=>'√('+p.p+' × '+qs(x)+') = '+r});
sd('23·phys3.counts','23·phys3','stops, widths and distances',()=>pick([pick([4,8,16,Q(11,2)]),pick([28,32,40,42,48,50,56,63,70]),pick([10,12,15,20]),pick([25,50,100,Q(93,2)])]));
//@st
const SI_r23phys3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r23phys3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r23phys3(v);
const V_r23phys3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r23phys3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r23phys3=v=>v.p/v.q;
/* stop-number: an exposure time to the time at another stop, as N² */
const EX_r23phys3=[[4,8],[8,16],[8,4],[2,8],[16,8],[4,16],[16,4],[2,4]];
const WE_r23phys3=(x,a,b)=>V_r23phys3(qm(x,Q(b*b,a*a)),[[qm(x,Q(b,a)),'the stop numbers are not squared'],[qm(x,Q(a*a,b*b)),'the change is put the wrong way up'],[qm(x,Q(a,b)),'not squared, and the wrong way up']]);
T('23·phys3.expose','23·phys3','seconds','seconds','the stop-number technique',
  q=>{ if(F_r23phys3(q.v)>120) return null; const c=pk(EX_r23phys3.filter(([a,b])=>OK_r23phys3(qm(q.v,Q(b*b,a*a)))&&WE_r23phys3(q.v,a,b).length===3)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the right exposure time for a scene at stop '+p.a+'; the light on each part of the film goes as one over the stop number squared, so the time goes as its square: find the time for the same scene at stop '+p.b+', in seconds',
  (p,x)=>qm(x,Q(p.b*p.b,p.a*p.a)),
  (p,x)=>WE_r23phys3(x,p.a,p.b));
/* door-viewer: a slant outside to the slant at the eye, θ × |f₁|/f₂ */
const DV_r23phys3=[[6,24],[5,20],[4,24],[8,24],[6,18],[5,15]];
const WV_r23phys3=(x,a,b)=>V_r23phys3(qm(x,Q(a,b)),[[qm(x,Q(b,a)),'the pair is read the other way, as from the landing'],[qm(x,Q(a,b-a)),'the gap between the lenses is used for the gathering focal length'],[x,'the pair is taken to pass slants unchanged, like plain glass'],[qm(x,Q(a*a,b*b)),'the squeeze is squared, as if it were an area']]);
T('23·phys3.viewer','23·phys3','degrees of angle','degrees of angle','the door-viewer technique',
  q=>{ if(F_r23phys3(q.v)>60) return null; const c=pk(DV_r23phys3.filter(([a,b])=>OK_r23phys3(qm(q.v,Q(a,b)))&&WV_r23phys3(q.v,a,b).length===3)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the slant of a far point outside a door, seen through a viewer with a spreading lens of focal length −'+p.a+' mm outside and a gathering lens of '+p.b+' mm inside, '+(p.b-p.a)+' mm apart; for small slants the slant at the eye is the slant outside times '+p.a+'/'+p.b+': find the slant at the eye in degrees',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>WV_r23phys3(x,p.a,p.b));
/* long-lens: the separation of a gathering and a spreading group to the focal length of the pair */
const TL_r23phys3=[[150,75],[120,60],[200,100],[100,50],[160,80]];
const TF_r23phys3=(d,a,b)=>qd(Q(a*b),qa(d,Q(b-a)));
const WT_r23phys3=(d,a,b)=>{ const f=TF_r23phys3(d,a,b), v=qd(qm(f,qa(Q(a),qn(d))),Q(a)); return V_r23phys3(f,[[v,'the distance from the rear group to the film is given'],[qa(d,v),'the barrel’s length, front glass to film, is given'],[Q(a*b,a-b),'the gap is left out, as if the lenses touched'],[qd(Q(a*b),qa(d,Q(a-b))),'the gap is added with the wrong sign']]); };
T('23·phys3.tele','23·phys3','millimetres','millimetres','the long-lens technique',
  (q,c)=>{ const d=F_r23phys3(q.v), c2=pk(TL_r23phys3.filter(([a,b])=>d>a-b&&d<a&&OK_r23phys3(TF_r23phys3(q.v,a,b))&&WT_r23phys3(q.v,a,b).length===3)); return c2?{a:c2[0],b:c2[1]}:null; },
  p=>'that is the gap between the front group of a long lens, gathering with focal length '+p.a+' mm, and its rear group, spreading with focal length −'+p.b+' mm; the pair acts as one lens with 1/f = 1/f₁ + 1/f₂ − d/(f₁f₂): find its focal length in millimetres',
  (p,x)=>TF_r23phys3(x,p.a,p.b),
  (p,x)=>WT_r23phys3(x,p.a,p.b));
/* autofocus: the offset of two images to the focus error, offset × v/b */
const AF_r23phys3=[[50,10],[45,9],[48,8],[60,12],[36,9],[40,8]];
const WA_r23phys3=(x,v,b)=>V_r23phys3(qm(x,Q(v,b)),[[qm(x,Q(b,v)),'the ratio is put the wrong way up'],[x,'the offset is taken as the focus error'],[qd(x,Q(b)),'the image distance is left out'],[qm(x,Q(v,2*b)),'the base is taken from the middle to one patch']]);
T('23·phys3.phase','23·phys3','millimetres','millimetres','the autofocus technique',
  q=>{ if(F_r23phys3(q.v)>2) return null; const c=pk(AF_r23phys3.filter(([v,b])=>OK_r23phys3(qm(q.v,Q(v,b)))&&WA_r23phys3(q.v,v,b).length===3)); return c?{v:c[0],b:c[1]}:null; },
  p=>'that is how far apart a camera’s focus sensor sees the two images it takes through patches on opposite sides of the lens, their middles '+p.b+' mm apart, with the image '+p.v+' mm behind the lens; similar triangles make the offset the base times the focus error over the image distance: find the focus error in millimetres',
  (p,x)=>qm(x,Q(p.v,p.b)),
  (p,x)=>WA_r23phys3(x,p.v,p.b));
/* tilted-lens: a focal length to the hinge's distance, f/sin θ, in metres */
const HG_r23phys3=[Q(1,10),Q(1,20),Q(1,25),Q(1,50),Q(3,50),Q(1,30)];
const WH_r23phys3=(x,s)=>V_r23phys3(qd(qd(x,s),Q(1000)),[[qd(qm(x,s),Q(1000)),'the focal length is multiplied by the sine'],[qd(x,Q(1000)),'the hinge is taken at the focal length'],[qd(qa(qd(x,s),x),Q(1000)),'a focal length is added, as in the far-sharp distance'],[qd(qd(x,s),Q(100)),'millimetres are turned into metres by a hundred']]);
T('23·phys3.hinge','23·phys3','millimetres','metres','the tilted-lens technique',
  q=>{ if(F_r23phys3(q.v)>400||F_r23phys3(q.v)<10) return null; const s=pk(HG_r23phys3.filter(s=>OK_r23phys3(qd(qd(q.v,s),Q(1000)))&&WH_r23phys3(q.v,s).length===3)); return s?{s}:null; },
  p=>'that is the focal length of a lens tilted so that the sine of its tilt is '+qs(p.s)+'; the plane in focus turns about the hinge, which lies the focal length over the sine of the tilt from the lens: find the hinge’s distance in metres',
  (p,x)=>qd(qd(x,p.s),Q(1000)),
  (p,x)=>WH_r23phys3(x,p.s));
//@src
S('23·phys3.s_gap','23·phys3','millimetres','the gap inside a long lens',()=>{ const n=pk([55,60,70,75,90,110,125]), w=pk(WHO); return {v:Q(n),story:w+' measures the gap between the front and rear groups of a long lens taken apart at '+AT()+': '+n+' millimetres.'}; });
S('23·phys3.s_slant','23·phys3','degrees of angle','a slant outside a door',()=>{ const n=pk([8,12,16,20,24,30]), w=pk(WHO); return {v:Q(n),story:w+' stands on the landing outside a door at '+AT()+', '+n+' degrees off the line through its viewer.'}; });
