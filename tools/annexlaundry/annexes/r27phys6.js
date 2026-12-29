/* 27·phys6 What Do Things Feel on a Turning Platform? (physics, rung 27). Techniques: spin-up, break-up, triangle-point, spin-limit,
   turning-ratio, stirred-layer, spin-pull, spinning-floor.
   Numbers from the page: rim speed ωr (0.209 a second and 224 m giving 46.8 m/s); a walker's change 2ωv; weight ω²r falling toward
   the hub, a head 2 m nearer lighter by its share of r; break-up at d = R(3ρ_M/ρ_m)^(1/3); a small body's room a(m/3M)^(1/3);
   the turning ratio U/(fL) with f = 10⁻⁴ a second; the wind growing 3.9 m/s each km up for 10 K over 1000 km at 250 K; a ring's pull
   λv² and a bare ring's stress ρv², 2700 kg a cubic metre for aluminium. Other spins, radii, density ratios and mass shares are cases.
   No link: the spin-limit period √(3π/(Gρ)) and the stirred-layer depth √(2ν/f) are not exact; the spinning-floor flight needs the
   meeting of a line and a circle, solved only roughly on the page; the triangle points balance whatever the masses, with no count. */
//@nl
const W_r27phys6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r27phys6=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* spin-up: a walker moving along the rim at v feels the weight changed by 2ωv */
nl('27·phys6.walk',{cite:'the spin-up technique',mk:()=>({w:pick([Q(1,5),Q(1,10),Q(1,4),Q(1,2)])}),
  say:(p,x,nm)=>'a station turns at '+qs(p.w)+' radian a second, and a crew member walks along its rim at '+nm+' m/s with the spin; give how much heavier the walker feels, in m/s²',
  f:(x,p)=>qpos(x)?G_r27phys6(qm(qm(Q(2),p.w),x)):null,
  w:(x,p)=>W_r27phys6(qm(qm(Q(2),p.w),x),[['the 2 is forgotten',qm(p.w,x)],['the spin is squared',qm(qm(p.w,p.w),x)],['the speed is divided by the spin',qd(qm(Q(2),x),p.w)],['the speed is squared',qm(qm(Q(2),p.w),qm(x,x))]]),
  ln:(x,p,r)=>'2ωv = 2 × '+qs(p.w)+' × '+qs(x)+' = '+r});
/* spin-up: the rim weight ω²r of a station of radius r */
nl('27·phys6.rimw',{cite:'the spin-up technique',mk:()=>({w:pick([Q(1,5),Q(1,10),Q(1,4),Q(1,2),Q(1,3)])}),
  say:(p,x,nm)=>'a wheel-shaped station '+nm+' m in radius turns at '+qs(p.w)+' radian a second; give the weight felt at its rim, ω²r, in m/s² for each kilogram',
  f:(x,p)=>qpos(x)?G_r27phys6(qm(qm(p.w,p.w),x)):null,
  w:(x,p)=>W_r27phys6(qm(qm(p.w,p.w),x),[['the spin is not squared, the rim speed',qm(p.w,x)],['the radius is squared instead',qm(p.w,qm(x,x))],['the radius is divided by ω²',qd(x,qm(p.w,p.w))],['the sideways push’s 2 is put in',qm(qm(Q(2),qm(p.w,p.w)),x)]]),
  ln:(x,p,r)=>'ω²r = '+qs(p.w)+'² × '+qs(x)+' = '+r});
/* spin-up: weight goes as r, so a head h m nearer the hub is lighter by 100h/r percent */
nl('27·phys6.head',{cite:'the spin-up technique',mk:()=>({h:pick([1,2])}),
  say:(p,x,nm)=>'a crew member stands on the rim of a station '+nm+' m in radius, the head '+p.h+' m nearer the hub than the feet; the weight goes as the distance from the hub: give how much lighter the head is, in percent',
  f:(x,p)=>qpos(x)&&qlt(Q(10*p.h),x)?G_r27phys6(qd(Q(100*p.h),x)):null,
  w:(x,p)=>W_r27phys6(qd(Q(100*p.h),x),[['the weight is taken to go as the square of the distance',qd(Q(200*p.h),x)],['the share is not turned into percent',qd(Q(p.h),x)],['the head is taken to weigh the same, the 1 in a hundred',null],['the head’s height is halved',qd(Q(50*p.h),x)]]),
  ln:(x,p,r)=>p.h+' ÷ '+qs(x)+' × 100 = '+r});
/* turning-ratio: a motion of speed U across L km at f = 1/10000 a second has turning ratio U/(fL) = 10U/L */
nl('27·phys6.ratio',{cite:'the turning-ratio technique',mk:()=>({L:pick([10,20,50,100,1000])}),
  say:(p,x,nm)=>'a wind of '+nm+' m/s spans '+p.L.toLocaleString('en-US')+' km at mid latitudes, where f = 2Ω sin 45° is about one ten-thousandth a second; give its turning ratio U/(fL)',
  f:(x,p)=>qpos(x)?G_r27phys6(qd(qm(x,Q(10)),Q(p.L))):null,
  w:(x,p)=>W_r27phys6(qd(qm(x,Q(10)),Q(p.L)),[['the kilometres are not turned into metres',qd(qm(x,Q(10000)),Q(p.L))],['the size is put on top',qd(qm(x,Q(p.L)),Q(10))],['f is left out',qd(x,Q(p.L))],['the ratio is turned upside down',qd(Q(p.L),qm(x,Q(10)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (1/10000 × '+(p.L*1000).toLocaleString('en-US')+') = '+r});
/* break-up: a lump with no strength breaks up at d = R(3ρ_M/ρ_m)^(1/3); from d in planet radii, the density ratio is d³ ÷ 3 */
nl('27·phys6.crack',{cite:'the break-up technique',mk:()=>({}),
  say:(p,x,nm)=>'lumps of ice with no strength of their own are found torn apart inside '+nm+' planet radii of a planet’s centre, and the break-up distance is R times the cube root of 3 times the planet’s density over the lump’s; give that density ratio',
  f:x=>qpos(x)?G_r27phys6(qd(qm(x,qm(x,x)),Q(3))):null,
  w:x=>W_r27phys6(qd(qm(x,qm(x,x)),Q(3)),[['the 3 is left out',qm(x,qm(x,x))],['the 3 is multiplied in, not divided out',qm(Q(3),qm(x,qm(x,x)))],['the distance is squared, not cubed',qd(qm(x,x),Q(3))],['the stretch without the turning, 2 in place of 3, is used',qd(qm(x,qm(x,x)),Q(2))]]),
  ln:(x,p,r)=>qs(x)+'³ ÷ 3 = '+r});
sd('27·phys6.counts','27·phys6','speeds, radii and density ratios',()=>pick([pick([1,2,5,10,20]),pick([100,200,225,400,500]),pick([1,2,3,4,Q(3,2)])]));
//@st
const SI_r27phys6=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r27phys6=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r27phys6(v)&&qf(v)<=99999;
const V_r27phys6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r27phys6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* spin-up: metres of station radius to the rim speed ωr */
T('27·phys6.rim','27·phys6','metres','metres a second','the spin-up technique',
  q=>{ const w=pk([Q(1,5),Q(1,10),Q(1,4),Q(1,2)].filter(w=>qf(q.v)<=5000&&OK_r27phys6(qm(q.v,w)))); return w?{w}:null; },
  p=>'that is the radius of a wheel-shaped station spinning at '+qs(p.w)+' radian a second: find the speed of its rim in metres a second',
  (p,x)=>qm(x,p.w),
  (p,x)=>V_r27phys6(qm(x,p.w),[[qm(x,qm(p.w,p.w)),'the rim weight ω²r is found instead'],[qd(x,p.w),'the radius is divided by the spin'],[qm(qm(x,p.w),Q(2)),'the diameter is used'],[qm(qm(x,p.w),Q(2)).p>0?qm(x,qm(Q(2),qm(p.w,p.w))):null,'the sideways push’s 2ω is mixed in']]));
/* break-up: kilometres of planet radius to the break-up distance for a lump with no strength (not walked back: the ratio fits the case) */
T('27·phys6.breakup','27·phys6','kilometres','kilometres','the break-up technique',
  (q,c)=>{ const k=pk([[9,3,'9'],[Q(8,3),2,'8/3'],[Q(9,8),Q(3,2),'9/8'],[Q(125,24),Q(5,2),'125/24']].filter(([r,d])=>OK_r27phys6(qm(q.v,Q(d))))); return k?{r:k[2],d:Q(k[1]),t:qm(Q(3),Q(k[0]))}:null; },
  p=>'that is the radius of a planet whose mean density is '+p.r+' times that of a lump of ice with no strength of its own; the lump is torn apart where the planet’s stretch across it, turning with its orbit, beats its own pull, at R times the cube root of 3 times the density ratio: find that distance from the planet’s centre in kilometres',
  (p,x)=>qm(x,p.d),
  (p,x)=>V_r27phys6(qm(x,p.d),[[qm(x,p.t),'the cube root is not taken'],[x,'the lump is taken to break at the planet’s surface'],[qd(x,p.d),'the planet’s radius is divided by the factor'],[qm(x,qm(p.d,p.d)),'the factor is squared']]));
/* triangle-point: kilometres between a small body and a large one to the radius of the small body's room, a(m/3M)^(1/3) */
T('27·phys6.room','27·phys6','kilometres','kilometres','the triangle-point technique',
  q=>{ const c=pk([['3 thousandths',10,'1/1000'],['3 eight-thousandths',20,'1/8000'],['a 243rd',9,'1/729'],['a 9th',3,'1/27']].filter(([s,n])=>OK_r27phys6(qd(q.v,Q(n))))); return c?{s:c[0],n:c[1],c:c[2]}:null; },
  p=>'that is the gap between a small body and the large one it circles, the small one '+p.s+' of the large one’s mass, so m/3M = '+p.c+'; the small body can hold a moon only within its room, of radius a(m/3M)^(1/3): find that radius in kilometres',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r27phys6(qd(x,Q(p.n)),[[qd(x,Q(p.n*p.n*p.n)),'the cube root is not taken'],[qd(x,Q(2*p.n)),'half the room, where a moon can circle in practice, is given'],[qm(x,Q(p.n)),'the cube root is taken of the mass ratio turned over'],[qd(x,Q(p.n*p.n)),'a square root is taken in place of the cube root, and squared']]));
/* turning-ratio: kilometres up to the balanced wind there, 3.9 m/s more each km for 10 K over 1000 km at 250 K */
T('27·phys6.shear','27·phys6','kilometres','metres a second','the turning-ratio technique',
  q=>qf(q.v)<=20&&OK_r27phys6(qm(q.v,Q(39,10)))?{}:null,
  ()=>'that is a height above the ground at mid latitudes, where the air warms by 10 K across each 1000 km toward the equator at about 250 K; the balanced wind there grows with height by g/(fT) times that warmth gradient, about 3.9 m/s for each km: find the wind at that height, starting from still air at the ground, in metres a second',
  (p,x)=>qm(x,Q(39,10)),
  (p,x)=>V_r27phys6(qm(x,Q(39,10)),[[qm(x,Q(39)),'the 3.9 is read as each 100 m'],[Q(39,10),'only the first km is counted'],[qd(x,Q(39,10)),'the height is divided by the growth'],[qm(x,Q(39,20)),'the warmth gradient is halved']]));
/* spin-pull: metres a second of rim speed to the pull along a ring carrying λ kg a metre, λv² (not walked back: it goes as v²) */
T('27·phys6.hoop','27·phys6','metres a second','kilonewtons','the spin-pull technique',
  (q,c)=>{ if(qf(q.v)>300) return null; const l=pk([100,200,500,1000,2000].filter(l=>OK_r27phys6(qd(qm(Q(l),qm(q.v,q.v)),Q(1000)))&&OK_r27phys6(qd(qm(Q(l),q.v),Q(1000))))); return l?{l}:null; },
  p=>'that is the rim speed of a spinning ring that, with all it carries, weighs '+p.l.toLocaleString('en-US')+' kg a metre; its neighbours pull each piece round the curve with a pull of the mass a metre times the speed squared: find that pull along the ring in kilonewtons',
  (p,x)=>qd(qm(Q(p.l),qm(x,x)),Q(1000)),
  (p,x)=>V_r27phys6(qd(qm(Q(p.l),qm(x,x)),Q(1000)),[[qd(qm(Q(p.l),x),Q(1000)),'the speed is not squared'],[qd(qm(Q(p.l),qm(x,x)),Q(2000)),'the pull is halved, shared between the two ends'],[qd(qm(Q(p.l),qm(x,x)),Q(1)),'the newtons are not turned into kilonewtons'],[qd(qm(Q(2*p.l),qm(x,x)),Q(1000)),'the pulls at the two ends are added']]));
/* spin-pull: metres a second of rim speed to a bare ring's stress, ρv² (not walked back) */
T('27·phys6.stress','27·phys6','metres a second','kilopascals','the spin-pull technique',
  (q,c)=>{ if(qf(q.v)>300) return null; const r=pk([[2700,'aluminium'],[7800,'steel']].filter(([d])=>OK_r27phys6(qd(qm(Q(d),qm(q.v,q.v)),Q(1000))))); return r?{d:r[0],s:r[1]}:null; },
  p=>'that is the rim speed of a bare spinning ring of '+p.s+', '+p.d.toLocaleString('en-US')+' kg a cubic metre; its stress is its density times the speed squared, whatever its size: find that stress in kilopascals',
  (p,x)=>qd(qm(Q(p.d),qm(x,x)),Q(1000)),
  (p,x)=>V_r27phys6(qd(qm(Q(p.d),qm(x,x)),Q(1000)),[[qd(qm(Q(p.d),x),Q(1000)),'the speed is not squared'],[qd(qm(Q(p.d),qm(x,x)),Q(2000)),'half the speed squared is taken, as for moving energy'],[qm(Q(p.d),qm(x,x)),'the pascals are not turned into kilopascals'],[qd(qm(Q(p.d),qm(x,x)),Q(1000000)),'the pascals are turned straight into megapascals and called kilopascals']]));
//@src
S('27·phys6.s_ring','27·phys6','metres','a spinning station',()=>{ const n=pk([100,200,225,250,400,500]), w=pk(WHO); return {v:Q(n),story:w+' draws a wheel-shaped station at '+AT()+': its rim is '+n+' metres from the hub.'}; });
S('27·phys6.s_planet','27·phys6','kilometres','a planet in a model',()=>{ const n=pk([6000,12000,24000,30000,60000]), w=pk(WHO); return {v:Q(n),story:w+' sets up a model planet at '+AT()+': it is '+n.toLocaleString('en-US')+' kilometres in radius.'}; });
