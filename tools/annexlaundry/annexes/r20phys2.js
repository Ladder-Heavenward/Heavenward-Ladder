/* 20·phys2 How Many Mirrors Turn an Image the Right Way Round? (physics, rung 20). Techniques: flip-count, drawing-aid, upright,
   turning-block, ghost, shadow, sun-patch, winding-stick, slant-picture, same-shape, barrier.
   Numbers only from the page: the dark box y·d/D (D = 200, d = 20: 30 cm to 3 cm); a roof counts two; the block turned by half a
   right angle turns the picture a quarter turn; shadow s·L/p (10 × 120/40 = 30 cm) and soft edge b·(L − p)/p (2 × 80/40 = 4 cm);
   1000 watts on each square metre facing the sun (0.3 m mirror: 90 W); winding sticks 600 over 150 magnify 4 times (1 mm to 4 mm);
   ridges h over gaps g (2 and 4: m ≤ 1/2); barrier g = sD/e (e = 64, D = 400, s = 0.4: 2.5 mm). Other distances are made-up cases.
   No link: ghost and same-shape (coordinates and sides like √17, nothing rational to carry); flip-count alone (kept or mirrored,
   a yes or no; the upright link counts flips instead); the sun-patch width (a distance over 108 leaves the twelfths). */
//@nl
const W3_r20phys2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r20phys2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* upright: a light path's flip count, a roofed face counting two */
nl('20·phys2.count',{cite:'the upright technique',mk:()=>({r:pick([1,2,3])}),
  say:(p,x,nm)=>'a light path meets '+nm+' flat mirrors or prism faces, and '+p.r+' of '+(p.r===1?'them is a roof, two faces':'them are roofs, each two faces')+' at a right angle; give the path’s flip count',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.r&&n<=40?Q(n+p.r):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r20phys2(Q(n+p.r),[['a roof is counted as one face',n],['a roof is counted as three, the roof and its two faces',n+2*p.r],['the roofs are taken off, as if each undid a flip',n-p.r]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.r+' for the roof'+(p.r===1?'':'s')+' = '+r});
/* turning-block: the picture turns twice as far as a one-bounce block turned about its length */
nl('20·phys2.block',{cite:'the turning-block technique',mk:()=>({}),
  say:(p,x,nm)=>'a one-bounce glass block is turned about its length by '+nm+' of a right angle'+'; give how many right angles the picture seen through it turns',
  f:x=>x.p>0&&x.q>=1&&x.q<=4&&OK_r20phys2(qm(x,Q(2)))&&x.p<=8*x.q?qm(x,Q(2)):null,
  w:x=>W3_r20phys2(qm(x,Q(2)),[['the picture is taken to turn with the block',x],['the picture is taken to turn half as far',qd(x,Q(2))],['the turn is doubled twice, once for each flip',qm(x,Q(4))]]),
  ln:(x,p,r)=>'twice as far: 2 × '+qs(x)+' = '+r});
/* slant-picture: ridges h high with flat gaps g hide the gaps from every slope up to h/g */
nl('20·phys2.slant',{cite:'the slant-picture technique',mk:()=>({g:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a knitted cloth has raised ridges '+nm+' mm high with flat gaps '+p.g+' mm long between them; give the steepest slope of a sight line over the cloth from which the hidden picture shows',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,Q(p.g)); return OK_r20phys2(r)&&r.p<=12*r.q?r:null; },
  w:(x,p)=>W3_r20phys2(qd(x,Q(p.g)),[['the fraction is turned over, gap over height',qd(Q(p.g),x)],['height and gap are multiplied',qm(x,Q(p.g))],['the ridge is taken to hide only half its stretch',qd(x,Q(2*p.g))]]),
  ln:(x,p,r)=>'m ≤ h ÷ g = '+qs(x)+' ÷ '+p.g+' = '+r});
sd('20·phys2.counts','20·phys2','faces, turns and ridge heights',()=>pick([1,2,3,4,5,6,Q(1,2),Q(1,4),Q(3,2)]));
//@st
const V3_r20phys2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* shadow: a figure's height to its shadow's, stretched by L/p */
T('20·phys2.shadow','20·phys2','centimetres','centimetres','the shadow technique',
  q=>{ const c=pk([[40,120],[30,90],[40,100],[50,150],[20,100],[60,90],[40,160]].filter(([p,L])=>{ const v=qm(q.v,Q(L,p)); return nice(v)&&qf(v)<=500; })); return c?{p:c[0],L:c[1]}:null; },
  p=>'that is the height of a card figure '+p.p+' cm from a small lamp, with the screen '+p.L+' cm from the lamp; straight lines from the lamp past the figure’s edge make similar triangles (18f7): find the height of its shadow in centimetres',
  (p,x)=>qm(x,Q(p.L,p.p)),
  (p,x)=>V3_r20phys2(qm(x,Q(p.L,p.p)),[[qm(x,Q(p.p,p.L)),'the fraction is turned over'],[qm(x,Q(p.L-p.p,p.p)),'the gap from figure to screen is used, as for the soft edge'],[qm(x,Q(p.L,p.L-p.p)),'the gap from figure to screen is put below']]));
/* shadow: a lamp's width to the soft edge of the shadow, b·(L − p)/p */
T('20·phys2.blur','20·phys2','millimetres','millimetres','the shadow technique',
  q=>{ const c=pk([[40,120],[100,120],[30,90],[50,150],[60,90],[20,100]].filter(([p,L])=>{ const v=qm(q.v,Q(L-p,p)); return nice(v)&&qf(v)<=500; })); return c?{p:c[0],L:c[1]}:null; },
  p=>'that is the width of a lamp '+p.p+' cm from a card figure, with the screen '+p.L+' cm from the lamp; lines from the lamp’s two sides past the figure’s edge reach the screen apart by the lamp’s width times the figure-to-screen gap over the lamp-to-figure gap: find the width of the soft edge in millimetres',
  (p,x)=>qm(x,Q(p.L-p.p,p.p)),
  (p,x)=>V3_r20phys2(qm(x,Q(p.L-p.p,p.p)),[[qm(x,Q(p.L,p.p)),'the shadow’s stretch is used, lamp to screen'],[x,'the soft edge is taken as wide as the lamp'],[qm(x,Q(p.p,p.L-p.p)),'the fraction is turned over']]));
/* drawing-aid: the dark box: a thing y high at distance D shows y·d/D high on a screen d behind the hole */
T('20·phys2.box','20·phys2','centimetres','centimetres','the drawing-aid technique',
  q=>{ const c=pk([[200,20],[100,10],[300,20],[150,30],[400,50]].filter(([D,d])=>{ const v=qm(q.v,Q(d,D)); return nice(v)&&qf(v)>=0.5; })); return c?{D:c[0],d:c[1]}:null; },
  p=>'that is the height of a thing '+p.D+' cm from the small hole of a dark box, whose screen is '+p.d+' cm behind the hole; straight lines through the hole give a half turn and a shrink by '+p.d+' over '+p.D+': find the height of its picture on the screen in centimetres',
  (p,x)=>qm(x,Q(p.d,p.D)),
  (p,x)=>V3_r20phys2(qm(x,Q(p.d,p.D)),[[qm(x,Q(p.D,p.d)),'the shrink is turned over into a stretch'],[qm(x,Q(p.d,p.D+p.d)),'the box’s depth is added to the distance below'],[qm(x,Q(p.d,p.D-p.d)),'the box’s depth is taken off the distance below']]));
/* sun-patch: a square flat mirror's side to the watts it sends on, 1000 watts a square metre */
T('20·phys2.sun','20·phys2','metres','watts','the sun-patch technique',
  (q,c)=>qf(q.v)>0&&qf(q.v)<=2&&nice(qm(qm(q.v,q.v),Q(1000)))?{}:null,
  ()=>'that is the side of a square flat mirror facing the sun at a clear midday, which gives about 1000 watts on each square metre facing it, and the mirror sends on all the sunlight that falls on it: find the watts it sends',
  (p,x)=>qm(qm(x,x),Q(1000)),
  (p,x)=>V3_r20phys2(qm(qm(x,x),Q(1000)),[[qm(x,Q(1000)),'the side is not squared'],[qm(x,Q(4000)),'the edge all round is used, not the area'],[qm(qm(x,x),Q(100)),'sunlight is taken as 100 watts a square metre']]));
/* winding-stick: a twist across a board to the gap at the sticks' tips, magnified by stick length over board width */
T('20·phys2.wind','20·phys2','millimetres','millimetres','the winding-stick technique',
  q=>{ const c=pk([[600,150],[450,150],[600,200],[800,200],[500,100],[600,240]].filter(([l,w])=>{ const v=qm(q.v,Q(l,w)); return nice(v)&&qf(v)<=60; })); return c?{l:c[0],w:c[1]}:null; },
  p=>'that is how much one end of a board '+p.w+' mm wide is twisted against the other across its width; straight sticks '+p.l+' mm long laid across each end take the board’s tilt, and their tips carry the same slope '+p.l+' over '+p.w+' as far: find the gap between the tips in millimetres',
  (p,x)=>qm(x,Q(p.l,p.w)),
  (p,x)=>V3_r20phys2(qm(x,Q(p.l,p.w)),[[qm(x,Q(p.w,p.l)),'the magnifier is turned over'],[x,'the sticks are taken to show the twist as it is'],[qm(x,Q(2*p.l,p.w)),'both tips of a stick are counted']]));
/* barrier: strip width to the gap behind the slit mask, g = sD/e with eyes 64 mm apart */
T('20·phys2.gap','20·phys2','millimetres','millimetres','the barrier technique',
  q=>{ const D=pk([320,400,480,640].filter(D=>{ const v=qm(q.v,Q(D,64)); return nice(v)&&qf(v)<=50&&qf(q.v)<=5; })); return D?{D}:null; },
  p=>'that is the width of the strips of a picture for two eyes 64 mm apart, seen from '+p.D+' mm through a mask of slits; lines from the two eyes through one slit land a strip apart when the gap behind the mask is the strip width times '+p.D+' over 64: find the gap in millimetres',
  (p,x)=>qm(x,Q(p.D,64)),
  (p,x)=>V3_r20phys2(qm(x,Q(p.D,64)),[[qm(x,Q(64,p.D)),'the fraction is turned over'],[qm(x,Q(p.D,32)),'the eyes are taken 32 mm apart, half the spacing'],[qm(x,Q(p.D+64,64)),'the eye spacing is added to the viewing distance']]));
//@src
S('20·phys2.s_puppet','20·phys2','centimetres','a shadow puppet',()=>{ const n=pk([6,8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' cuts a card puppet for a shadow show at '+AT()+': it is '+n+' centimetres tall.'}; });
S('20·phys2.s_board','20·phys2','millimetres','a twisted board',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' finds a board twisted at '+AT()+': one end rises '+n+' mm across its width against the other.'}; });
