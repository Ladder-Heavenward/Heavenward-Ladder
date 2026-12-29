/* 23·nav4 How Fast Does a Wave Travel Toward Shore? (navigation, rung 23). Techniques: long-wave, shoaling, circle-wave, steep-wave,
   wave-creep, breaker, wave-push, wake, slide-wave, pile. Numbers from the page: c = √(gd) for a wave far longer than the depth
   (c ≈ 14.0 and 7.0 m/s over 20 m and 5 m, so g = 9.8); travel time as trapezoids of the slowness read every step along the path, ends
   halved; H as b^(−½) d^(−¼); ω² = gk; the long-wave number Hλ²/d³ (series serves below about 40); the creep ωka² at the surface; the
   breaker number, slope over √(H₀/L₀); the rise of mean level K/(1 + K) of the bed's fall; energy of a boat's waves on a circle of
   diameter Vt/2; slide waves falling as 1/√r; drag ½ρC_dDU² with ρ = 1025, C_d = 1; the swing number UT/D.
   Slowness profiles, beach slopes, K values, wave sizes and pile widths are made-up cases.
   No link: the circle-wave technique (radius a e^(kz₀), λ = gT²/2π) and the wedge's 19.47° need π and e to powers that are not exact;
   the speeding-up push on a pile needs π. */
//@nl
const W_r23nav4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r23nav4=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* breaker: the beach slope 1 in n over the root of the deep-water steepness 1/k² gives k/n */
nl('23·nav4.breaker',{cite:'the breaker technique',mk:()=>({k:pick([8,10,12])}),
  say:(p,x,nm)=>'a beach slopes 1 in '+nm+', and swell reaches it with a deep-water steepness, height over length, of 1/'+(p.k*p.k)+'; give the breaker number, the slope over the square root of the steepness (below about 0.5 the waves spill, above 3.3 they surge)',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>100) return null; const r=Q(p.k,n); return G_r23nav4(r)?r:null; },
  w:(x,p)=>W_r23nav4(Q(p.k,x.p),[['the root of the steepness is not taken',Q(p.k*p.k,x.p)],['the slope is put under the root of the steepness, upside down',Q(x.p,p.k)],['the root of the steepness is multiplied in, not divided',Q(1,x.p*p.k)],['the slope is taken as n, not 1 in n',Q(x.p*p.k)]]),
  ln:(x,p,r)=>'ξ = (1/'+qs(x)+') ÷ √(1/'+(p.k*p.k)+') = '+p.k+'/'+qs(x)+' = '+r});
/* steep-wave: the long-wave number Hλ²/d³ on shallow water */
nl('23·nav4.ursell',{cite:'the steep-wave technique',mk:()=>pick([{H:1,L:40},{H:2,L:20},{H:1,L:20},{H:2,L:30},{H:1,L:30}]),
  say:(p,x,nm)=>'a wave '+p.H+' m high and '+p.L+' m long runs on water '+nm+' m deep; give its long-wave number, the height times the length squared over the depth cubed (the series serves below about 40)',
  f:(x,p)=>{ const d=wh(x); if(!d||d<2||d>20) return null; const r=Q(p.H*p.L*p.L,d*d*d); return G_r23nav4(r)?r:null; },
  w:(x,p)=>{ const d=x.p; return W_r23nav4(Q(p.H*p.L*p.L,d*d*d),[['the depth is squared, not cubed',Q(p.H*p.L*p.L,d*d)],['the length is not squared',Q(p.H*p.L,d*d*d)],['the number is put upside down',Q(d*d*d,p.H*p.L*p.L)],['the height is squared as well',Q(p.H*p.H*p.L*p.L,d*d*d)],['the height is left out',Q(p.L*p.L,d*d*d)],['the length over the depth is squared, the height left out',Q(p.L*p.L,d*d)],['the depth is not cubed',Q(p.H*p.L*p.L,d)]]); },
  ln:(x,p,r)=>'U = '+p.H+' × '+p.L+'² ÷ '+qs(x)+'³ = '+r});
/* wave-creep: the creep at the surface, ωka², in millimetres a second, with ω² = gk */
nl('23·nav4.creep',{cite:'the wave-creep technique',mk:()=>pick([{w:'0.7',k:'1/20',c:Q(35),kq:Q(1,20)},{w:'0.35',k:'1/80',c:Q(35,8),kq:Q(1,80)}]),
  say:(p,x,nm)=>'deep-water swell turns its water round circles of radius '+nm+' m at the surface, at ω = '+p.w+' a second with k = '+p.k+' a metre; give the creep of a float at the surface, ωka², in millimetres a second',
  f:(x,p)=>qpos(x)&&qlt(x,Q(3))?(r=>G_r23nav4(r)?r:null)(qm(p.c,qm(x,x))):null,
  w:(x,p)=>W_r23nav4(qm(p.c,qm(x,x)),[['the radius is not squared',qm(p.c,x)],['the water’s own speed round its circle, ωa, is given',qm(qm(p.c,Q(20)),p.k==='1/20'?x:qm(x,Q(4)))],['only one of the two halves of the creep is counted',qd(qm(p.c,qm(x,x)),Q(2))],['k is left out',qm(qm(p.c,p.k==='1/20'?Q(20):Q(80)),qm(x,x))],['ω is left out',qm(qm(p.kq,Q(1000)),qm(x,x))],['the radius is doubled, a diameter used',qm(p.c,qm(Q(4),qm(x,x)))]]),
  ln:(x,p,r)=>'u = ωka² = '+p.w+' × '+p.k+' × '+qs(x)+'² m/s = '+r+' mm/s'});
/* pile: the swing number UT/D */
nl('23·nav4.swing',{cite:'the pile technique',mk:()=>pick([{T:8,D:1},{T:10,D:1},{T:10,D:2},{T:12,D:2},{T:10,D:5},{T:12,D:3}]),
  say:(p,x,nm)=>'waves swing the water past a pile '+p.D+' m across at up to '+nm+' metres a second and back, every '+p.T+' seconds; give the swing number, how far the water swings against the pile’s width (near 20 drag and speeding up count alike)',
  f:(x,p)=>qpos(x)&&qlt(x,Q(6))?(r=>G_r23nav4(r)?r:null)(qd(qm(x,Q(p.T)),Q(p.D))):null,
  w:(x,p)=>W_r23nav4(qd(qm(x,Q(p.T)),Q(p.D)),[['the width is multiplied in, not divided',qm(x,Q(p.T*p.D))],['the time is put under the speed',qd(qm(x,Q(p.D)),Q(p.T))],['the width is left out',qm(x,Q(p.T))],['the speed is divided by the beat and the width',qd(x,Q(p.T*p.D))],['only the swing one way, half the beat, is used',qd(qm(x,Q(p.T)),Q(2*p.D))]]),
  ln:(x,p,r)=>'K = UT/D = '+qs(x)+' × '+p.T+' ÷ '+p.D+' = '+r});
/* wave-push: across the surf the mean level rises by K/(1 + K) of the bed's fall */
nl('23·nav4.setup',{cite:'the wave-push technique',mk:()=>pick([{K:Q(1,4)},{K:Q(1,5)},{K:Q(1,3)}]),
  say:(p,x,nm)=>'across a surf the bed falls by '+nm+' cm, and the breaking waves have K = 3γ²/8 = '+qs(p.K)+'; give the rise of the mean water level across the surf, K/(1 + K) of the bed’s fall, in cm',
  f:(x,p)=>qpos(x)&&qlt(x,Q(150))?(r=>G_r23nav4(r)?r:null)(qm(x,qd(p.K,qa(Q(1),p.K)))):null,
  w:(x,p)=>W_r23nav4(qm(x,qd(p.K,qa(Q(1),p.K))),[['K itself is taken as the share',qm(x,p.K)],['the other part, 1/(1 + K), is taken',qd(x,qa(Q(1),p.K))],['the share is put upside down and the 1 dropped',qd(x,p.K)],['the 1 is dropped from the bottom',qm(x,qd(p.K,qa(Q(1),qn(p.K))))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.K)+' ÷ (1 + '+qs(p.K)+') = '+r});
sd('23·nav4.counts','23·nav4','slopes, depths, speeds and sizes',()=>pick([pick([10,20,30,40,50,60]),pick([2,4,5,8,10]),pick([1,2,Q(3,2),Q(1,2),3]),pick([30,40,60,120])]));
//@st
const SI_r23nav4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r23nav4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r23nav4(v);
const V_r23nav4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r23nav4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r23nav4=v=>v.p/v.q;
const IS_r23nav4=n=>{ if(!(n>=0)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const RT_r23nav4=v=>{ const a=IS_r23nav4(v.p), b=IS_r23nav4(v.q); return a!==null&&b!==null&&a>0?Q(a,b):null; };
const G98_r23nav4=Q(49,5);
/* long-wave: depth to the speed of a wave far longer than the depth, √(gd) */
const WS_r23nav4=(x,c)=>V_r23nav4(c,[[qm(x,G98_r23nav4),'the square root is not taken'],[qm(c,Q(2,5)),'the deep-water rule 0.40√(gλ) is used, with the depth for the length'],[qd(c,Q(2)),'the speed is halved, as for the energy of a patch of waves on deep water'],[qm(c,Q(2)),'the depth is doubled under the root and then the root taken of 4']]);
T('23·nav4.speed','23·nav4','metres','metres a second','the long-wave technique',
  (q,c)=>{ if(F_r23nav4(q.v)>5000) return null; const s=RT_r23nav4(qm(q.v,G98_r23nav4)); return s&&OK_r23nav4(s)&&WS_r23nav4(q.v,s).length===3?{}:null; },
  ()=>'that is the depth of the water under a wave whose crests are many times farther apart than the water is deep, so it runs at the square root of g times the depth, with g = 9.8 metres a second squared: find its speed in metres a second',
  (p,x)=>RT_r23nav4(qm(x,G98_r23nav4)),
  (p,x)=>WS_r23nav4(x,RT_r23nav4(qm(x,G98_r23nav4))));
/* long-wave: a speed back to the depth that sets it, c²/g */
const WD_r23nav4=(x,d)=>V_r23nav4(d,[[qm(x,x),'g is left out'],[qm(qm(x,x),G98_r23nav4),'the square is multiplied by g, not divided'],[qm(d,Q(25,4)),'the speed is read as a deep-water wave’s, 0.40√(gλ), giving a length'],[qd(d,Q(2)),'the square is halved as well']]);
T('23·nav4.depth','23·nav4','metres a second','metres','the long-wave technique',
  (q,c)=>{ if(F_r23nav4(q.v)>100) return null; const d=qd(qm(q.v,q.v),G98_r23nav4); return OK_r23nav4(d)&&WD_r23nav4(q.v,d).length===3?{}:null; },
  ()=>'that is the speed of a wave many times longer than the water is deep, which runs at the square root of g times the depth, with g = 9.8 metres a second squared: find the depth in metres',
  (p,x)=>qd(qm(x,x),G98_r23nav4),
  (p,x)=>WD_r23nav4(x,qd(qm(x,x),G98_r23nav4)));
/* long-wave: a path's length to the travel time, trapezoids of the slowness read at five points, ends halved */
const PR_r23nav4=[[5,5,6,10,32],[5,6,8,12,24],[4,5,5,8,20]];
const TZ_r23nav4=s=>Q(s[0]+2*(s[1]+s[2]+s[3])+s[4],8);
T('23·nav4.time','23·nav4','kilometres','seconds','the long-wave technique',
  q=>{ if(F_r23nav4(q.v)>5000) return null; const s=pk(PR_r23nav4.filter(s=>OK_r23nav4(qm(q.v,TZ_r23nav4(s)))&&V_r23nav4(qm(q.v,TZ_r23nav4(s)),[[qm(q.v,Q(s.reduce((a,b)=>a+b),4)),''],[qm(q.v,Q(s[0]+2*(s[1]+s[2]+s[3])+s[4],10)),''],[qm(q.v,Q(s[0]+s[4],2)),'']]).length===3)); return s?{s}:null; },
  p=>'that is the length of a long wave’s path toward a coast, and the slowness, one over √(gd), read off the chart at the start, at each quarter of the way and at the coast is '+p.s.slice(0,4).join(', ')+' and '+p.s[4]+' seconds a kilometre; the time is the area under the slowness, added by trapezoids with the ends halved: find the travel time in seconds',
  (p,x)=>qm(x,TZ_r23nav4(p.s)),
  (p,x)=>V_r23nav4(qm(x,TZ_r23nav4(p.s)),[[qm(x,Q(p.s.reduce((a,b)=>a+b),4)),'the two ends are not halved'],[qm(x,Q(p.s[0]+2*(p.s[1]+p.s[2]+p.s[3])+p.s[4],10)),'the path is cut into five steps, one for each reading, not four'],[qm(x,Q(p.s[0]+p.s[4],2)),'only the two ends are averaged, the shallow stretch near the coast missed']]));
/* shoaling: a wave's height as the depth falls and its rays crowd or spread, H as b^(−½) d^(−¼) */
const SH_r23nav4=[
  {d1:80,d2:5,ray:'stay the same distance apart',k:Q(2),s:[[Q(4),'the height is taken to go as the depth to the power −½'],[Q(16),'the height is taken to grow as the depth falls'],[Q(1,2),'the wave is taken to shrink as the water shallows']]},
  {d1:80,d2:5,ray:'crowd to a quarter of their spacing round a shoal',k:Q(4),s:[[Q(2),'the crowding of the rays is forgotten'],[Q(8),'the depth is taken to the power −½'],[Q(1),'crowding rays are taken to shrink the wave']]},
  {d1:324,d2:4,ray:'stay the same distance apart',k:Q(3),s:[[Q(9),'the height is taken to go as the depth to the power −½'],[Q(81),'the height is taken to grow as the depth falls'],[Q(1,3),'the wave is taken to shrink as the water shallows']]},
  {d1:324,d2:4,ray:'spread to four times their spacing in a bay',k:Q(3,2),s:[[Q(3),'the spreading of the rays is forgotten'],[Q(9,2),'the depth is taken to the power −½'],[Q(6),'spreading rays are taken to grow the wave']]}];
T('23·nav4.shoal','23·nav4','metres','metres','the shoaling technique',
  q=>{ if(F_r23nav4(q.v)>3) return null; const c=pk(SH_r23nav4.filter(c=>{ const v=qm(q.v,c.k); return OK_r23nav4(v)&&F_r23nav4(v)<=0.78*c.d2&&V_r23nav4(v,c.s.map(([k,w])=>[qm(q.v,k),w])).length===3; })); return c?{c}:null; },
  p=>'that is the height of swell over water '+p.c.d1+' m deep; it runs in over water '+p.c.d2+' m deep while its rays '+p.c.ray+', and the energy carried between two rays is kept, so the height goes as the ray spacing to the power −½ times the depth to the power −¼: find the new height in metres',
  (p,x)=>qm(x,p.c.k),
  (p,x)=>V_r23nav4(qm(x,p.c.k),p.c.s.map(([k,w])=>[qm(x,k),w])));
/* slide-wave: a slide wave's height far off falls as one over the root of the distance */
const SL_r23nav4=[[5,20,Q(1,2)],[2,18,Q(1,3)],[5,80,Q(1,4)],[4,9,Q(2,3)],[3,12,Q(1,2)]];
T('23·nav4.slide','23·nav4','metres','metres','the slide-wave technique',
  q=>{ if(F_r23nav4(q.v)>40) return null; const c=pk(SL_r23nav4.filter(([a,b,k])=>OK_r23nav4(qm(q.v,k))&&V_r23nav4(qm(q.v,k),[[qm(q.v,Q(a,b)),''],[qd(q.v,k),''],[q.v,'']]).length===3)); return c?{a:c[0],b:c[1],k:c[2]}:null; },
  p=>'that is the height of a wave thrown up by a landslide, found '+p.a+' km from the slide; spread over a half circle, its energy a square metre goes as the height squared, so the height falls as one over the square root of the distance: find the height '+p.b+' km out, in metres, before the train lengthens',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r23nav4(qm(x,p.k),[[qm(x,Q(p.a,p.b)),'the height is taken to fall as one over the distance'],[qd(x,p.k),'the ratio is put the wrong way up, so the wave grows'],[x,'the height is taken to stay as it was, since the energy is kept']]));
/* wake: how far a boat has gone since a point to the diameter of the circle that point's wave energy lies on, Vt/2 */
T('23·nav4.wake','23·nav4','metres','metres','the wake technique',
  q=>F_r23nav4(q.v)<=20000&&OK_r23nav4(qd(q.v,Q(2)))&&V_r23nav4(qd(q.v,Q(2)),[[q.v,''],[qd(q.v,Q(4)),''],[qm(q.v,Q(3,4)),'']]).length===3?{}:null,
  ()=>'that is how far a boat steaming steadily on deep water has gone since it passed a point; the waves made there carry their energy at half the speed of their crests, so it now lies on a circle running from that point to the place halfway along the boat’s run: find the circle’s diameter in metres',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r23nav4(qd(x,Q(2)),[[x,'the energy is taken to run at the crest speed'],[qd(x,Q(4)),'the radius is given, not the diameter'],[qm(x,Q(3,4)),'the distance from the boat to the circle’s centre is given']]));
/* pile: the drag peak on each metre of a pile, ½ρC_dDU² with ρ = 1025 and C_d = 1 */
const DR_r23nav4=(x,D)=>qm(Q(1025,2),qm(D,qm(x,x)));
const WP_r23nav4=(x,D)=>{ const F=DR_r23nav4(x,D); return V_r23nav4(F,[[qm(F,Q(2)),'the half is left off'],[qd(F,x),'the speed is not squared'],[qd(F,Q(4)),'half the peak speed is used, as an average'],[qm(F,D),'the width is squared, as for the speeding-up push']]); };
T('23·nav4.drag','23·nav4','metres a second','newtons','the pile technique',
  (q,c)=>{ if(F_r23nav4(q.v)>5) return null; const D=pk([Q(1,2),Q(1),Q(2),Q(3,2)].filter(D=>OK_r23nav4(DR_r23nav4(q.v,D))&&WP_r23nav4(q.v,D).length===3)); return D?{D}:null; },
  p=>'that is the largest speed at which waves swing the water past a steel pile '+String(p.D.p/p.D.q)+' m across; the drag on each metre of the pile is half the water’s density, 1025 kilograms a cubic metre, times a drag number of 1, the width and the speed squared: find the drag peak on each metre in newtons',
  (p,x)=>DR_r23nav4(x,p.D),
  (p,x)=>WP_r23nav4(x,p.D));
//@src
S('23·nav4.s_path','23·nav4','kilometres','a long wave’s path',()=>{ const n=pk([400,800,1200,1600,2000]), w=pk(WHO); return {v:Q(n),story:w+' measures on a chart at '+AT()+' the path a long wave from a lift of the sea floor must cross to reach the harbour: '+n.toLocaleString('en-US')+' kilometres.'}; });
S('23·nav4.s_depth','23·nav4','metres','a depth on a chart',()=>{ const n=pk([5,20,45,80,10,40]), w=pk(WHO); return {v:Q(n),story:w+' reads the depth of the water off a chart at '+AT()+': '+n+' metres.'}; });
