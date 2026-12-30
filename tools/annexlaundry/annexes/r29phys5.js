/* 29·phys5 What Stays Fixed When a Motion Changes Slowly? (physics, rung 29). Techniques: loop-area, slow-keeper, slow-or-sudden,
   loop-turn, solid-angle.
   Numbers from the page: a swing's kept knob P = E ÷ ω, its loop area 2πE ÷ ω; turned slowly, E ÷ ω is kept, so E follows ω and a
   pendulum's angle goes as ℓ to the −¾; a sudden change at the bottom keeps E, so the angle goes as ℓ to the −½; a pendulum's swing turns
   against the floor by 2π sin φ a day, sin φ of a full turn; light in an even coil turns by 2π(1 − cos θ) each turn of the coil.
   Strings cut to a quarter, a ninth or a sixteenth, latitudes and coil angles with exact sines and cosines, and paces are made-up
   cases.
   No link: the loop area itself carries π (the kept knob E ÷ ω is linked instead); the string halved gives 2 to the ¾, not exact. */
//@nl
const W_r29phys5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* loop-area: joules of a swing to its kept knob, P = E ÷ ω, the loop area over 2π */
nl('29·phys5.knob',{cite:'the loop-area technique',mk:()=>({w:pick([2,3,4,5,6,10])}),
  say:(p,x,nm)=>'a weight on a spring swings with energy '+nm+' joules at a pace of '+p.w+' radians a second, tracing an ellipse of area 2πE ÷ ω in the plane of places and pushes: give its kept knob P = E ÷ ω, the loop area over 2π, in joule seconds',
  f:(x,p)=>qpos(x)&&x.q<=4?qd(x,Q(p.w)):null,
  w:(x,p)=>W_r29phys5(qd(x,Q(p.w)),[['the energy is multiplied by the pace',qm(x,Q(p.w))],['the pace is squared, as in ½mω²x²',qd(x,Q(p.w*p.w))],['a half is put in, as in the energy',qd(x,Q(2*p.w))],['the loop area is given with its 2π taken as 2',qd(qm(x,Q(2)),Q(p.w))]]),
  ln:(x,p,r)=>'P = E ÷ ω = '+qs(x)+' ÷ '+p.w+' = '+r});
/* solid-angle: the cos of a coil's angle to the share of a full turn light's line turns each coil turn, 1 − cos θ */
nl('29·phys5.cap',{cite:'the solid-angle technique',mk:()=>({}),
  say:(p,x,nm)=>'a glass fibre is wound in an even coil whose direction makes an angle θ with the tube’s axis, with cos θ = '+nm+'; light’s line of shaking turns by the solid angle 2π(1 − cos θ) for each turn of the coil: give that turn as a share of a full turn',
  f:x=>x&&x.p>0&&qlt(x,Q(1))?qsub(Q(1),x):null,
  w:x=>W_r29phys5(qsub(Q(1),x),[['the cos itself is given',x],['the solid angle is read as twice the share, 2π taken as two full turns',qm(Q(2),qsub(Q(1),x))],['the whole sphere is taken, a full turn',Q(1)],['the cap is turned the wrong way, 1 + cos θ',qa(Q(1),x)]]),
  ln:(x,p,r)=>'1 − cos θ = 1 − '+qs(x)+' = '+r});
sd('29·phys5.vals','29·phys5','energies and cosines',()=>pick([Q(1,2),Q(3,5),Q(4,5),Q(3,4),Q(5,6),pick([6,12,20,30,40,60])]));
//@st
const D1_r29phys5=v=>{ let f=qf(v); if(!(f>0)) return false; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const OK_r29phys5=v=>!!v&&v.p>0&&nice(v)&&D1_r29phys5(v);
const V_r29phys5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r29phys5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* slow-keeper: joules of a swing to joules after its pace is turned slowly by a factor k, E ÷ ω kept */
const EC_r29phys5=[[Q(2),'its string is drawn up slowly to a quarter of its length, so its pace ω = √(g ÷ ℓ) doubles'],[Q(3),'its string is drawn up slowly to a ninth of its length, so its pace triples'],[Q(2),'its spring is slowly stiffened to four times its strength, so its pace doubles'],[Q(1,2),'its string is let out slowly to four times its length, so its pace halves']];
const EW_r29phys5=(x,k)=>[[x,'the energy is taken to be kept'],[qm(x,qm(k,k)),'the energy is taken to follow the pace squared'],[qd(x,k),'the energy is taken to fall as the pace rises'],[qm(x,qa(k,Q(1))),'the change of pace is added to the energy as a share']];
T('29·phys5.slow','29·phys5','joules','joules','the slow-keeper technique',
  q=>{ const c=pk(EC_r29phys5.filter(([k])=>{ const r=qm(q.v,k); return OK_r29phys5(r)&&qf(r)<=99999&&V_r29phys5(r,EW_r29phys5(q.v,k)).length===3; })); return c?{k:c[0],t:c[1]}:null; },
  p=>'that is the energy of a small swing, and '+p.t+', a small share in each swing; the loop area, E ÷ ω, is kept: find the new energy in joules',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r29phys5(qm(x,p.k),EW_r29phys5(x,p.k)));
/* slow-keeper: degrees of a pendulum's swing to degrees after its string is changed slowly, the angle as ℓ to the −¾ */
const AC_r29phys5=[[Q(8),'drawn up through a hole until it is a sixteenth of',16],[Q(1,8),'let out until it is sixteen times',Q(1,16)],[Q(27),'drawn up through a hole until it is an eighty-first of',81]];
const AW_r29phys5=(x,k,l)=>{ const L=typeof l==='number'?Q(l):l, s=k.p>k.q?Q(Math.round(Math.sqrt(L.p))):qi(Q(Math.round(Math.sqrt(L.q)))); return [[x,'the swing angle is taken to be kept'],[qm(x,s),'the energy is taken as kept, as in a sudden change at the bottom'],[qm(x,L),'the angle is taken to go as 1 ÷ ℓ'],[qm(x,qd(k,s)),'the angle is taken to go as ℓ to the −¼']]; };
T('29·phys5.angle','29·phys5','degrees of angle','degrees of angle','the slow-keeper technique',
  q=>{ const c=pk(AC_r29phys5.filter(([k,t,l])=>{ const r=qm(q.v,k); return OK_r29phys5(r)&&qf(r)<=30&&V_r29phys5(r,AW_r29phys5(q.v,k,l)).length===3; })); return c?{k:c[0],t:c[1],l:c[2]}:null; },
  p=>'that is the swing of a small pendulum whose string is slowly '+p.t+' its length, a small share each swing; E ÷ ω is kept with E = ½mgℓθ₀² and ω as ℓ to the −½, so the angle goes as ℓ to the −¾: find the new swing in degrees',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r29phys5(qm(x,p.k),AW_r29phys5(x,p.k,p.l)));
/* slow-or-sudden: degrees of swing to degrees after the string is pinched shorter all at once at the bottom, E kept */
const SC_r29phys5=[[Q(2),'a quarter of',null],[Q(3),'a ninth of',null],[Q(4),'a sixteenth of',Q(8)]];
const SW_r29phys5=(x,k,s)=>[[x,'the angle is taken as kept, as when the string is pinched at the end of a swing'],[qm(x,qm(k,k)),'the angle is taken to go as 1 ÷ ℓ'],[qd(x,k),'the shorter string is taken to swing less'],...(s?[[qm(x,s),'the slow change’s result, ℓ to the −¾, is used']]:[])];
T('29·phys5.sudden','29·phys5','degrees of angle','degrees of angle','the slow-or-sudden technique',
  q=>{ const c=pk(SC_r29phys5.filter(([k,t,s])=>{ const r=qm(q.v,k); return OK_r29phys5(r)&&qf(r)<=30&&V_r29phys5(r,SW_r29phys5(q.v,k,s)).length===3; })); return c?{k:c[0],t:c[1],s:c[2]}:null; },
  p=>'that is the swing of a small pendulum whose string is pinched all at once, just as the weight passes the bottom, at '+p.t+' its length; at that moment the speed and so the energy ½mgℓθ₀² are kept: find the new swing in degrees',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r29phys5(qm(x,p.k),SW_r29phys5(x,p.k,p.s)));
/* loop-turn: days to the turns a pendulum's swing makes against the floor, sin φ of a full turn a day */
const LC_r29phys5=[[Q(1,2),'latitude 30 degrees, where sin φ is ½'],[Q(1),'a pole'],[Q(3,5),'a latitude near 36.9 degrees, where sin φ is 3/5'],[Q(4,5),'a latitude near 53.1 degrees, where sin φ is 4/5']];
const LW_r29phys5=(x,s)=>[[x,'the swing is taken to turn once a day everywhere'],[qm(x,qa(Q(1),qn(s))),'the cap 2π(1 − sin φ) is taken for the turn'],[qd(x,s),'the day is divided by sin φ'],[qm(x,qm(s,s)),'sin φ is squared']];
T('29·phys5.floor','29·phys5','days','turns','the loop-turn technique',
  q=>{ const c=pk(LC_r29phys5.filter(([s])=>{ const r=qm(q.v,s); return OK_r29phys5(r)&&qf(q.v)<=400&&V_r29phys5(r,LW_r29phys5(q.v,s)).length===3; })); return c?{s:c[0],t:c[1]}:null; },
  p=>'that is how long a long pendulum swings at '+p.t+'; its swing is carried round by the earth and never turned along the ground, so each day it comes back turned against the floor by 2π sin φ, sin φ of a full turn: find the turns it makes against the floor',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r29phys5(qm(x,p.s),LW_r29phys5(x,p.s)));
/* solid-angle: turns of a fibre coil to the degrees light's line of shaking turns, 360(1 − cos θ) a coil turn */
const CC_r29phys5=[[Q(1,2),'60 degrees to the tube’s axis, where cos θ is ½'],[Q(4,5),'an angle near 36.9 degrees to the tube’s axis, where cos θ is 4/5'],[Q(3,5),'an angle near 53.1 degrees to the tube’s axis, where cos θ is 3/5']];
const CW_r29phys5=(x,c)=>[[qm(x,qm(Q(360),c)),'cos θ is taken for the cap, not 1 − cos θ'],[qm(x,Q(360)),'the line is taken to turn a full turn with each turn of the coil'],[qm(x,qm(Q(720),qa(Q(1),qn(c)))),'2π is read as 720 degrees'],[qm(x,qm(Q(180),qa(Q(1),qn(c)))),'the half of a sphere is used for its whole']];
T('29·phys5.coil','29·phys5','turns','degrees of angle','the solid-angle technique',
  q=>{ const c=pk(CC_r29phys5.filter(([c])=>{ const r=qm(q.v,qm(Q(360),qa(Q(1),qn(c)))); return OK_r29phys5(r)&&qf(q.v)<=200&&V_r29phys5(r,CW_r29phys5(q.v,c)).length===3; })); return c?{c:c[0],t:c[1]}:null; },
  p=>'that is the number of turns of a glass fibre wound in an even coil round a tube, its direction at '+p.t+'; light’s line of shaking is carried, never turned about its path, and turns by the solid angle 2π(1 − cos θ) for each turn of the coil, whatever its colour: find how far the line turns, in degrees',
  (p,x)=>qm(x,qm(Q(360),qa(Q(1),qn(p.c)))),
  (p,x)=>V_r29phys5(qm(x,qm(Q(360),qa(Q(1),qn(p.c)))),CW_r29phys5(x,p.c)));
//@src
S('29·phys5.s_swing','29·phys5','degrees of angle','a pendulum’s swing',()=>{ const n=pk([1,2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' sets a long pendulum swinging at '+AT()+': it swings '+n+' degree'+(n===1?'':'s')+' either side of the bottom.'}; });
S('29·phys5.s_coil','29·phys5','turns','a coil of glass fibre',()=>{ const n=pk([2,3,4,5,10,12]), w=pk(WHO); return {v:Q(n),story:w+' winds a glass fibre evenly round a tube at '+AT()+': '+n+' turns.'}; });
