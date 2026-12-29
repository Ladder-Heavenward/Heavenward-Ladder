/* 24·phys3 How Does Light Fade and Spread Over Many Bounces? (physics, rung 24). Techniques: kept-share, mirror-tunnel, even-ball,
   two-stream, absorb-and-turn, haze-colour, underwater-light.
   Numbers from the page: a stone at 12 m/s keeping 0.9 of its speed a touch, first hop 3 m, hops shrinking by r² and summing below
   the first over 1 − r²; a front glass 4 cm before a mirror, images 8, 16, 24 cm deep, all of them the first over 1 − R₁R₂; a ball
   painted 95% white, the multiplier ρ/(1 − ρ(1 − f)); a cloud lets through 1/(1 + SD) (SD = 9 gives 10%); K/S = (1 − R∞)²/(2R∞);
   α = ln(τ₁/τ₂)/ln(λ₂/λ₁). The cases (shares such as 4/5, wavelengths 400 and 800 nm) are made up so the answers come out exact.
   No link: the underwater-light shares (0.98⁶, 0.70²⁰) and the skip count ln(v₀/v_min)/ln(1/r) come out exact only in cases too
   thin to deal; the haze's brighten-or-darken test is a judgement on several shares at once. */
//@nl
const W_r24phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r24phys3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* mirror-tunnel: all the images hold the first one's light over 1 − R₁R₂ */
nl('24·phys3.all',{cite:'the mirror-tunnel technique',mk:()=>{ const c=pick([[1,2],[2,3],[3,4],[3,5],[4,5]]); return {a:c[0],b:c[1]}; },
  say:(p,x,nm)=>'in a mirror tunnel the first image of a lamp sends '+nm+' units of light into the eye, and each later image keeps '+p.a+'/'+p.b+' of the one before, the front glass’s reflection times the mirror’s; give the light all the images send together',
  f:(x,p)=>x.p>0?G_r24phys3(qm(x,Q(p.b,p.b-p.a))):null,
  w:(x,p)=>W_r24phys3(qm(x,Q(p.b,p.b-p.a)),[['the first image is multiplied by one less the ratio',qm(x,Q(p.b-p.a,p.b))],['the first image is left out of the sum',qm(x,Q(p.a,p.b-p.a))],['the first image is divided by the ratio',qm(x,Q(p.b,p.a))],['the images are taken to keep all their light, so the first is doubled',qm(x,Q(2))]]),
  ln:(x,p,r)=>'all = first ÷ (1 − R₁R₂) = '+qs(x)+' ÷ (1 − '+p.a+'/'+p.b+') = '+r});
/* even-ball: the wall's brightness is the lamp's light spread once times ρ/(1 − ρ(1 − f)) */
nl('24·phys3.ball',{cite:'the even-ball technique',mk:()=>{ const c=pick([[4,5,1,4],[9,10,1,3],[4,5,1,2],[2,3,1,4],[9,10,1,6]]); return {a:c[0],b:c[1],c:c[2],d:c[3]}; },
  say:(p,x,nm)=>'a lamp inside a matte white ball would light the wall with '+nm+' units a square metre if its light were spread once over the whole wall; the white reflects '+p.a+'/'+p.b+' and the windows and screen take '+p.c+'/'+p.d+' of the area: give the wall’s brightness, every bounce after the first added',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=Q(p.a,p.b), m=qd(r,qa(Q(1),qn(qm(r,Q(p.d-p.c,p.d))))); return G_r24phys3(qm(x,m)); },
  w:(x,p)=>{ const r=Q(p.a,p.b), dn=qa(Q(1),qn(qm(r,Q(p.d-p.c,p.d)))); return W_r24phys3(qm(x,qd(r,dn)),[['only the first bounce is counted',qm(x,r)],['the windows are forgotten',qd(qm(x,r),qa(Q(1),qn(r)))],['the light straight from the lamp is counted as a bounce',qd(x,dn)]]); },
  ln:(x,p,r)=>qs(x)+' × ρ/(1 − ρ(1 − f)) = '+qs(x)+' × ('+p.a+'/'+p.b+')/(1 − '+p.a+'/'+p.b+' × '+(p.d-p.c)+'/'+p.d+') = '+r});
/* two-stream: a cloud that only turns light lets through 1/(1 + SD) */
nl('24·phys3.cloud',{cite:'the two-stream technique',mk:()=>({s:pick([1,2,3,5])}),
  say:(p,x,nm)=>'a cloud that turns light but absorbs none turns it at a rate of '+p.s+' a kilometre of depth and is '+nm+' km deep, over a dark ground; give the share of the sunlight it lets through',
  f:(x,p)=>x.p>0?G_r24phys3(Q(x.q,x.q+p.s*x.p)):null,
  w:(x,p)=>W_r24phys3(Q(x.q,x.q+p.s*x.p),[['the share it reflects is given',Q(p.s*x.p,x.q+p.s*x.p)],['the 1 is left off the bottom',Q(x.q,p.s*x.p)],['both streams are taken to lose the light, so the depth counts twice',Q(x.q,x.q+2*p.s*x.p)]]),
  ln:(x,p,r)=>'T = 1/(1 + SD) = 1/(1 + '+p.s+' × '+qs(x)+') = '+r});
/* absorb-and-turn: from the reflection of a coat too thick to see through, K/S = (1 − R∞)²/(2R∞) */
nl('24·phys3.paint',{cite:'the absorb-and-turn technique',mk:()=>({}),
  say:(p,x,nm)=>'a coat of paint too thick to see through reflects a share '+nm+' of the light on it; give its ratio of absorbing to turning, K/S = (1 − R∞)²/(2R∞)',
  f:x=>{ if(!(x.p>0)||x.p>=x.q) return null; const u=Q(x.q-x.p,x.q); return G_r24phys3(qd(qm(u,u),qm(x,Q(2)))); },
  w:x=>{ const u=Q(x.q-x.p,x.q); return W_r24phys3(qd(qm(u,u),qm(x,Q(2))),[['the one less the reflection is not squared',qd(u,qm(x,Q(2)))],['the 2 on the bottom is left out',qd(qm(u,u),x)],['the bottom is left out',qm(u,u)],['the reflection is used for the absorbing share',qd(qm(x,x),qm(u,Q(2)))]]); },
  ln:(x,p,r)=>{ const u=Q(x.q-x.p,x.q); return 'K/S = (1 − '+qs(x)+')²/(2 × '+qs(x)+') = '+qs(qm(u,u))+'/'+qs(qm(x,Q(2)))+' = '+r; }});
/* haze-colour: dimming at 400 nm over dimming at 800 nm, α = ln(ratio)/ln 2 */
nl('24·phys3.alpha',{cite:'the haze-colour technique',mk:()=>({}),
  say:(p,x,nm)=>'a haze dims light of 400 nm '+nm+' times as much as light of 800 nm; its thickness goes as the wavelength to the power −α, so α = ln(τ₁/τ₂)/ln(λ₂/λ₁): give its colour slope',
  f:x=>{ const n=wh(x); const k=[2,4,8,16].indexOf(n); return k<0?null:Q(k+1); },
  w:x=>{ const n=wh(x), k=[2,4,8,16].indexOf(n)+1; return W_r24phys3(Q(k),[['the ratio of dimmings is divided by the ratio of wavelengths, not their logs',Q(n,2)],['the ratio of dimmings is taken as the slope',Q(n)],['the logs are put the wrong way up',Q(1,k)],['the log of the wavelengths’ ratio is counted twice',Q(k,2)],['the ratio of dimmings is multiplied by the ratio of wavelengths',Q(2*n)]]); },
  ln:(x,p,r)=>'α = ln '+qs(x)+' ÷ ln 2 = '+r});
sd('24·phys3.shares','24·phys3','shares, ratios and depths',()=>pick([pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(1,5)]),pick([2,4,8,16]),pick([1,2,3,4,5,9])]));
//@st
const SI_r24phys3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24phys3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24phys3(v);
const V_r24phys3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24phys3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r24phys3=v=>v.p/v.q;
/* kept-share: a first hop to the most the whole path can be, hops shrinking by r² a touch */
const SK_r24phys3=[[1,2],[2,3],[3,4],[1,3],[3,5],[4,5]];
const SF_r24phys3=(x,a,b)=>qm(x,Q(b*b,b*b-a*a));
const WK_r24phys3=(x,a,b)=>V_r24phys3(SF_r24phys3(x,a,b),[[qm(x,Q(b,b-a)),'the hops are taken to shrink by the share of speed itself, not its square'],[qm(x,Q(b*b,a*a)),'the first hop is divided by the shrink, not by one less it'],[qm(x,Q(b*b-a*a,b*b)),'the first hop is multiplied by one less the shrink']]);
T('24·phys3.skip','24·phys3','metres','metres','the kept-share technique',
  q=>{ if(F_r24phys3(q.v)>30) return null; const c=pk(SK_r24phys3.filter(([a,b])=>OK_r24phys3(SF_r24phys3(q.v,a,b))&&WK_r24phys3(q.v,a,b).length===3)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the length of a skipping stone’s first hop; each touch keeps '+p.a+'/'+p.b+' of its speed, and a hop’s length goes as the speed squared, so the hops shrink by the square of that share each time: find the most the whole path can be, the first hop over one less that shrink, in metres',
  (p,x)=>SF_r24phys3(x,p.a,p.b),
  (p,x)=>WK_r24phys3(x,p.a,p.b));
/* mirror-tunnel: the gap to the depth of the kth image, 2kd */
const ORD_r24phys3=['','first','second','third','fourth','fifth','sixth'];
const WD_r24phys3=(x,k)=>V_r24phys3(qm(x,Q(2*k)),[[qm(x,Q(k)),'the gap is not doubled for the trip there and back'],[qm(x,Q(2*k-1)),'the first image is put at the gap, not twice it'],[qm(x,Q(2*k+2)),'the images are counted from the front glass as the first']]);
T('24·phys3.depth','24·phys3','centimetres','centimetres','the mirror-tunnel technique',
  q=>{ if(F_r24phys3(q.v)>50) return null; const k=pk([2,3,4,5,6].filter(k=>OK_r24phys3(qm(q.v,Q(2*k)))&&WD_r24phys3(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is the gap between the part-silvered front glass of a mirror tunnel and the full mirror behind it; the first image of the lamp lies twice the gap deep, and each later one a further twice the gap: find how deep the '+ORD_r24phys3[p.k]+' image lies, in centimetres',
  (p,x)=>qm(x,Q(2*p.k)),
  (p,x)=>WD_r24phys3(x,p.k));
//@src
S('24·phys3.s_hop','24·phys3','metres','a stone’s first hop',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' skips a flat stone across a pond at '+AT()+': its first hop is '+n+' metres long.'}; });
S('24·phys3.s_gap','24·phys3','centimetres','a mirror box',()=>{ const n=pk([2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' builds a mirror box at '+AT()+', the full mirror '+n+' cm behind the front glass.'}; });
