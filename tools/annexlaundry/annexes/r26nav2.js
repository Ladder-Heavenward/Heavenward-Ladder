/* 26·nav2 Can Circles on Circles Track a Planet? (navigation, rung 26). Techniques: passing, widest-angle, two-places,
   carrier-and-rider, steady-point, named-terms.
   Numbers from the page: 1/S = 1/365.25 − 1/687, S ≈ 780 days; θ = 360° × 106 × (1/365.25 − 1/687) = 360° × 106/780; r = sin ε for an
   inner planet, 1/cos θ for an outer one; base angles (180° − 42.9°)/2; the backing-up lasts 2φ₀/360 of 780 days (16.8°, 73 days);
   the first term 2e sin M against e sin M from the centre; the stretch-swing term's rate 2/29.531 − 1/27.555.
   Periods in days other than 780 and the stretch e are cases; the angles fed to sin and cos are the exact ones (30°, 60°, 90°, 150°).
   No link: the sight line's turn back (−0.36° a day) carries π through 2πr; the two-places sine and cosine rules and the Moon's named
   terms' sizes (6.29, 1.27, 0.66) are not exact. */
//@nl
const W_r26nav2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* widest-angle: an inner planet at widest angle ε is sin ε earth distances out; an outer one, a right angle from the sun after the earth gains θ, is 1/cos θ */
nl('26·nav2.dist',{cite:'the widest-angle technique',mk:()=>({}),
  say:(p,x,nm)=>'a planet is sighted at '+nm+' degrees: for an inner planet that is its widest angle from the sun, for an outer one the angle the earth has gained on it, seen from the sun, when it stands a right angle from the sun; give its distance from the sun in earth distances, taking it as inner if the angle is below 45 and outer if above',
  f:x=>{ const n=wh(x); return n===30?Q(1,2):n===60?Q(2):null; },
  w:x=>{ const n=wh(x); return n===30?W_r26nav2(Q(1,2),[['1 over sin ε is taken, the sides of the right angle swapped',Q(2)],['the angle is read as a share of a right angle',Q(1,3)],['the angle is read as a share of a half turn',Q(1,6)]]):n===60?W_r26nav2(Q(2),[['cos θ itself is taken, as for a planet inside',Q(1,2)],['the angle is read as a share of a right angle',Q(2,3)],['the angle is read as a share of a half turn, turned over',Q(3)]]):[]; },
  ln:(x,p,r)=>(wh(x)===30?'inner: r = sin 30° = ':'outer: r = 1/cos 60° = ')+r});
/* steady-point: the first term of the angle from the sun is 2e sin M; seen steady about the centre only e sin M */
nl('26·nav2.first',{cite:'the steady-point technique',mk:()=>({M:pick([30,90,150])}),
  say:(p,x,nm)=>'a planet goes round a circle steadily about a steady point e beyond its centre, with the sun e on the near side, and e = '+nm+'; give the first term 2e sin M of its angle from the sun, in radians, at M = '+p.M+' degrees',
  f:(x,p)=>x.p>0&&x.p<x.q?(p.M===90?qm(Q(2),x):x):null,
  w:(x,p)=>{ const s=p.M===90?Q(1):Q(1,2), r=qm(Q(2),qm(x,s)); return W_r26nav2(r,[['the motion is taken steady about the centre, giving only e sin M',qm(x,s)],['sin M is left out',qm(Q(2),x)],['the steady point and the sun are taken 4e apart',qm(Q(4),qm(x,s))],['the 2 is put under e',qd(qm(x,s),Q(2))]]); },
  ln:(x,p,r)=>'2e sin M = 2 · '+qs(x)+' · sin '+p.M+'° = '+r});
sd('26·nav2.angles','26·nav2','angles and stretches',()=>pick([30,60,30,60,Q(1,2),Q(1,3),Q(1,4),Q(1,5),Q(1,6)]));
//@st
const NC_r26nav2=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000;
const V_r26nav2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!NC_r26nav2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r26nav2=v=>v.p/v.q;
const S_r26nav2=(a,b)=>qa(a,qn(b));
/* passing: oppositions come round every S days, 1/S = 1/inner − 1/outer */
const WP_r26nav2=(x,T)=>{ const S=qd(qm(x,T),S_r26nav2(T,x)); return V_r26nav2(S,[[S_r26nav2(T,x),'the periods are taken away, not their turns a day'],[qd(qm(x,T),qa(T,x)),'the turns a day are added, not taken away'],[qd(qa(x,T),Q(2)),'the two periods are averaged']]); };
T('26·nav2.syn','26·nav2','days','days','the passing technique',
  (q,c)=>{ const v=F_r26nav2(q.v); if(v<20||v>2000) return null; const T=pk([Q(2),Q(3),Q(4),Q(3,2),Q(5,4),Q(5,3)].map(k=>qm(q.v,k)).filter(T=>NC_r26nav2(T)&&NC_r26nav2(qd(qm(q.v,T),S_r26nav2(T,q.v)))&&WP_r26nav2(q.v,T).length===3)); return T?{T}:null; },
  p=>'that is how long an inner planet takes to go once round the sun; an outer one goes round in '+qs(p.T)+' days, and the inner one gains a whole turn on it every S days, where 1/S is the difference of their turns a day: find S in days',
  (p,x)=>qd(qm(x,p.T),S_r26nav2(p.T,x)),
  (p,x)=>WP_r26nav2(x,p.T));
/* widest-angle: the angle the earth gains on an outer planet, seen from the sun, in t days is 360° × t/S */
const WG_r26nav2=(x,S)=>V_r26nav2(qd(qm(x,Q(360)),Q(S)),[[qd(x,Q(S)),'the share of a turn is not turned into degrees'],[qd(qm(x,Q(720)),Q(S)),'both planets’ turns are added, counting the gain twice'],[qd(qm(x,Q(180)),Q(S)),'a half turn is taken as the whole']]);
T('26·nav2.gain','26·nav2','days','degrees of angle','the widest-angle technique',
  q=>{ const v=F_r26nav2(q.v); if(v<1||v>400) return null; const S=pk([360,400,480,600,720,780].filter(S=>v<S/2&&NC_r26nav2(qd(qm(q.v,Q(360)),Q(S)))&&WG_r26nav2(q.v,S).length===3)); return S?{S}:null; },
  p=>'that is the time from an outer planet’s opposition to the night it stands a right angle from the sun, and the earth gains a whole turn on it every '+p.S+' days: find the angle the earth has gained on it in that time, seen from the sun, in degrees',
  (p,x)=>qd(qm(x,Q(360)),Q(p.S)),
  (p,x)=>WG_r26nav2(x,p.S));
/* carrier-and-rider: the backing-up lasts while φ stays within φ₀ of zero, the share 2φ₀/360 of S days */
const WL_r26nav2=(x,S)=>V_r26nav2(qd(qm(x,Q(2*S)),Q(360)),[[qd(qm(x,Q(S)),Q(360)),'only one side of the lining-up is counted'],[qd(qm(x,Q(2*S)),Q(180)),'the angle is shared out of a half turn, not a whole one'],[qd(qm(x,Q(2*365)),Q(360)),'a year is used for the time φ takes to go round, not the time between oppositions']]);
T('26·nav2.loop','26·nav2','degrees of angle','days','the carrier-and-rider technique',
  q=>{ const v=F_r26nav2(q.v); if(v<1||v>60) return null; const S=pk([360,400,480,584,600,720,780].filter(S=>NC_r26nav2(qd(qm(q.v,Q(2*S)),Q(360)))&&WL_r26nav2(q.v,S).length===3)); return S?{S}:null; },
  p=>'that is the angle φ₀ either side of the lining-up within which a planet’s sight line, as a carrier plus a rider, turns backwards; the angle φ between the arrows goes once round every '+p.S+' days: find how long the backing-up lasts, in days',
  (p,x)=>qd(qm(x,Q(2*p.S)),Q(360)),
  (p,x)=>WL_r26nav2(x,p.S));
/* two-places: the earth's two places are each one earth distance from the sun, so the base angles are (180° − γ)/2 */
const WB_r26nav2=x=>{ const r=qd(S_r26nav2(Q(180),x),Q(2)); return V_r26nav2(r,[[S_r26nav2(Q(180),x),'the base angles are not halved'],[qd(x,Q(2)),'the angle at the sun is halved'],[S_r26nav2(Q(90),x),'the whole angle at the sun is taken off a right angle']]); };
T('26·nav2.base','26·nav2','degrees of angle','degrees of angle','the two-places technique',
  (q,c)=>{ const v=F_r26nav2(q.v); return v>0&&v<170&&NC_r26nav2(qd(S_r26nav2(Q(180),q.v),Q(2)))&&WB_r26nav2(q.v).length===3?{}:null; },
  ()=>'that is the angle, seen from the sun, between the earth’s two places at sightings of an outer planet one of its years apart; each place is one earth distance from the sun, so the triangle of the sun and the two places has two equal base angles: find one, in degrees',
  (p,x)=>qd(S_r26nav2(Q(180),x),Q(2)),
  (p,x)=>WB_r26nav2(x),{par:1});
/* named-terms: the stretch-swing term sin(2D − M′) turns at twice D's rate less M′'s */
const WN_r26nav2=(x,Tm)=>{ const r=qd(Q(1),S_r26nav2(qd(Q(2),x),qd(Q(1),Tm))); return V_r26nav2(r,[[qm(Q(2),x),'the period is taken as twice D’s, not the rates added'],[qd(x,Q(2)),'the M′ term is left out, giving the half-month term'],[qd(Q(1),qa(qd(Q(2),x),qd(Q(1),Tm))),'M′’s rate is added, not taken away']]); };
T('26·nav2.swing','26·nav2','days','days','the named-terms technique',
  (q,c)=>{ const v=F_r26nav2(q.v); if(v<5||v>400) return null; const Tm=pk([Q(3,4),Q(2,3),Q(5,6),Q(9,10),Q(4,5)].map(k=>qm(q.v,k)).filter(Tm=>NC_r26nav2(Tm)&&NC_r26nav2(qd(Q(1),S_r26nav2(qd(Q(2),q.v),qd(Q(1),Tm))))&&WN_r26nav2(q.v,Tm).length===3)); return Tm?{Tm}:null; },
  p=>'that is how long one steady angle D of a body’s named terms takes to come round, and another, M′, comes round in '+qs(p.Tm)+' days; a term in sin(2D − M′) turns at twice D’s rate less M′’s: find that term’s period, in days',
  (p,x)=>qd(Q(1),S_r26nav2(qd(Q(2),x),qd(Q(1),p.Tm))),
  (p,x)=>WN_r26nav2(x,p.Tm));
//@src
S('26·nav2.s_right','26·nav2','days','an outer planet timed from opposition',()=>{ const n=pk([60,78,90,104,120,130,156]), w=pk(WHO); return {v:Q(n),story:w+' times a bright outer planet from opposition to the night it stands a right angle from the sun, watching from '+AT()+': '+n+' days.'}; });
S('26·nav2.s_apart','26·nav2','degrees of angle','two places of the earth',()=>{ const n=pk([30,40,44,50,60,90]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' how far apart, seen from the sun, the earth stands at two sightings of a planet one of its years apart: '+n+' degrees.'}; });
