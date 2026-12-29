/* 26·phys4 How Sharp Is a Resonance? (physics, rung 26). Techniques: push-over-speed, crystal, pace-shift, share-loss, flex-heat,
   width-life.
   Numbers from the page: Z = c + i(ωm − k/ω); a crystal's second pace about f_s C₁/(2C₀) above, C₁ = 3 fF, C₀ = 1.5 pF, a share of
   1/1000; a strip of k = 40 N/m at 300 kHz shifted 30 Hz reads F′ = 2k|Δf|/f₀ = 0.008 N/m, and its Q near 30 000 gives a width
   f₀/Q = 10 Hz; flex heat nE/Q, going as e²/Q; the width of a bump is 1/τ in pace.
   No link: the share-loss technique keeps e^(−πft/Q) of a wave's size and reads Q as π times a time over a slope, so every answer
   carries π or e to a power that is not whole. */
//@nl
const W_r26phys4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* push-over-speed: a mass and a spring sharing one motion, scaled so the mass is 1: ωm − k/ω */
nl('26·phys4.react',{cite:'the push-over-speed technique',mk:()=>({k:pick([1,2,3,4,9])}),
  say:(p,x,nm)=>'a cone of mass 1 on springs of stiffness '+p.k+', in scaled units, is pushed at the pace ω = '+nm+'; the push over the speed is iωm for the mass and k/(iω) for the spring, and parts sharing one motion add them: give the size of the part that is not damping, ωm − k/ω',
  f:(x,p)=>qpos(x)&&qlt(Q(p.k),qm(x,x))?qsub(x,qd(Q(p.k),x)):null,
  w:(x,p)=>W_r26phys4(qsub(x,qd(Q(p.k),x)),[['the spring’s push over speed is added, as if k/(iω) were +ik/ω',qa(x,qd(Q(p.k),x))],['the spring is left out',x],['the mass is left out, so only the spring’s k/ω is given',qd(Q(p.k),x)]]),
  ln:(x,p,r)=>qs(x)+' · 1 − '+p.k+'/'+qs(x)+' = '+r});
/* pace-shift: a strip of k N/m ringing at f₀ kHz shifted down by Δf Hz reads the force's slope 2kΔf/f₀, here in millinewtons a metre */
nl('26·phys4.slope',{cite:'the pace-shift technique',mk:()=>pick([{k:40,f:300,c:Q(4,15)},{k:30,f:300,c:Q(1,5)},{k:45,f:300,c:Q(3,10)},{k:40,f:200,c:Q(2,5)}]),
  say:(p,x,nm)=>'a strip of spring '+p.k+' N/m ringing on its own at '+p.f+' kHz rings '+nm+' hertz lower near a surface, and the shift is about −f₀F′/(2k): give the slope F′ of the surface’s force, in millinewtons a metre',
  f:(x,p)=>qpos(x)?qm(x,p.c):null,
  w:(x,p)=>W_r26phys4(qm(x,p.c),[['the 2 is left off',qm(x,qd(p.c,Q(2)))],['the 2 is put below instead of on top',qm(x,qm(p.c,Q(4)))],['the spring and the pace in kilohertz are swapped',qm(x,Q(2*p.f,p.k))]]),
  ln:(x,p,r)=>'F′ = 2 · '+p.k+' · '+qs(x)+' ÷ '+p.f+' 000 N/m = '+r+' mN/m'});
/* flex-heat: heating goes as e²/Q */
nl('26·phys4.flex',{cite:'the flex-heat technique',mk:()=>({g:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a moon’s orbit is stretched '+nm+' times as much'+(p.g===1?'':' and its rock’s Q is '+p.g+' times as large')+'; its flex energy goes as the square of the stretch and it loses a share 2π/Q of it each flex: give how many times as fast it is heated',
  f:(x,p)=>qpos(x)&&!(qe(x,Q(1))&&p.g===1)&&!qe(qd(qm(x,x),Q(p.g)),x)?qd(qm(x,x),Q(p.g)):null,
  w:(x,p)=>W_r26phys4(qd(qm(x,x),Q(p.g)),[['the square is forgotten',qd(x,Q(p.g))],['Q is multiplied in, not divided',qm(qm(x,x),Q(p.g))],['the stretch is taken to change the heat not at all, only Q',qd(Q(1),Q(p.g))],['the square is put on Q as well',qd(qm(x,x),Q(p.g*p.g))]]),
  ln:(x,p,r)=>'heat ∝ e²/Q: '+qs(x)+'² ÷ '+p.g+' = '+r});
/* width-life: a bump's full width in millions of radians a second to the life in nanoseconds, τ = 1/Δω */
nl('26·phys4.life',{cite:'the width-life technique',mk:()=>({}),
  say:(p,x,nm)=>'a ringing state answers a sweep of pace with a bump whose full width at half its top is '+nm+' million radians a second, and width times life is 1: give its life in nanoseconds',
  f:x=>qpos(x)?qd(Q(1000),x):null,
  w:x=>W_r26phys4(qd(Q(1000),x),[['the half width is used, so the life is halved',qd(Q(500),x)],['the energy’s fading 2b is taken as b, doubling the life',qd(Q(2000),x)],['a wider bump is taken to mean a longer life',qd(x,Q(1000))]]),
  ln:(x,p,r)=>'τ = 1/Δω = 1 ÷ '+qs(x)+' million a second = '+r+' ns'});
sd('26·phys4.paces','26·phys4','paces, shifts and stretches',()=>pick([5,6,8,10,12,15,20,25,30,40,50,2,3,Q(3,2)]));
//@st
const SI_r26phys4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r26phys4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26phys4(v);
const V_r26phys4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r26phys4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* crystal: the row pace f_s in kilohertz to the gap in hertz up to the second pace, f_s C₁/(2C₀); C₁ in femtofarads, C₀ in picofarads */
const CC_r26phys4=[['3 femtofarads','1.5 picofarads',Q(1,1000)],['2 femtofarads','1 picofarad',Q(1,1000)],['4 femtofarads','1 picofarad',Q(1,500)],['5 femtofarads','1 picofarad',Q(1,400)],['2 femtofarads','2.5 picofarads',Q(1,2500)],['3 femtofarads','2 picofarads',Q(3,4000)]];
const WK_r26phys4=(x,c)=>{ const h=qm(x,Q(1000)); return V_r26phys4(qm(h,c[2]),[[qm(h,qm(c[2],Q(2))),'the 2 is left out, so the share is C₁/C₀'],[qm(x,c[2]),'the kilohertz are not turned into hertz'],[qm(h,qd(c[2],Q(2))),'the 2 is used twice']]); };
T('26·phys4.gap','26·phys4','kilohertz','hertz','the crystal technique',
  q=>{ const v=qf(q.v); if(v<1||v>50000) return null; const c=pk(CC_r26phys4.filter(c=>OK_r26phys4(qm(qm(q.v,Q(1000)),c[2]))&&WK_r26phys4(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is the row pace of a quartz crystal, where its motion acts as a coil, a store C₁ of '+p.c[0]+' and a resistor in a row, beside its plates’ own store C₀ of '+p.c[1]+', a femtofarad being a thousandth of a picofarad; its second pace sits about f_s C₁/(2C₀) above: find that gap in hertz',
  (p,x)=>qm(qm(x,Q(1000)),p.c[2]),
  (p,x)=>WK_r26phys4(x,p.c));
/* pace-shift: a strip's own pace in kilohertz to the width f₀/Q in hertz, the smallest shift it can read */
const WW_r26phys4=(x,Qv)=>V_r26phys4(qd(qm(x,Q(1000)),Q(Qv)),[[qd(x,Q(Qv)),'the kilohertz are taken as hertz'],[qd(qm(x,Q(2000)),Q(Qv)),'the width is taken on each side of the pace and doubled'],[qd(qm(x,Q(500)),Q(Qv)),'the half width is given']]);
T('26·phys4.width','26·phys4','kilohertz','hertz','the pace-shift technique',
  q=>{ const v=qf(q.v); if(v<1||v>5000) return null; const Qv=pk([1000,2000,3000,5000,10000,30000].filter(Qv=>OK_r26phys4(qd(qm(q.v,Q(1000)),Q(Qv)))&&WW_r26phys4(q.v,Qv).length===3)); return Qv?{Qv}:null; },
  p=>'that is the own pace of a stiff strip ringing just above a surface; its sharpness is Q = '+p.Qv.toLocaleString('en-US')+', and the width f₀/Q sets the smallest shift of pace it can read: find that width in hertz',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.Qv)),
  (p,x)=>WW_r26phys4(x,p.Qv));
/* flex-heat: the flex energy stored each cycle to the heating nE/Q */
const WE_r26phys4=(x,n,Qv)=>V_r26phys4(qd(qm(x,Q(n)),Q(Qv)),[[qd(x,Q(Qv)),'the pace is left out, as if the body flexed once a second'],[qm(x,Q(n)),'Q is left out, as if all the flex energy were lost'],[qd(x,qm(Q(n),Q(Qv))),'the energy is divided by the pace, not multiplied']]);
T('26·phys4.heat','26·phys4','joules','watts','the flex-heat technique',
  (q,c)=>{ const v=qf(q.v); if(v<1||v>99999) return null; const o=pk([[2,10],[5,10],[10,20],[20,50],[10,100],[4,20]].filter(([n,Qv])=>OK_r26phys4(qd(qm(q.v,Q(n)),Q(Qv)))&&WE_r26phys4(q.v,n,Qv).length===3)); return o?{n:o[0],Qv:o[1]}:null; },
  p=>'that is the energy a flexing part stores each cycle; it flexes at '+p.n+' radians a second, n/2π flexes a second, and like any swing loses a share 2π/Q of the energy each flex, with Q = '+p.Qv+', so it is heated at nE/Q: find the heating in watts',
  (p,x)=>qd(qm(x,Q(p.n)),Q(p.Qv)),
  (p,x)=>WE_r26phys4(x,p.n,p.Qv));
//@src
S('26·phys4.s_fork','26·phys4','kilohertz','a quartz crystal',()=>{ const n=pk([10,20,32,40,100,200]), w=pk(WHO); return {v:Q(n),story:w+' tests a quartz crystal at '+AT()+': its row pace is '+n+' kilohertz.'}; });
S('26·phys4.s_strip','26·phys4','kilohertz','a ringing strip',()=>{ const n=pk([100,150,200,300,400]), w=pk(WHO); return {v:Q(n),story:w+' sets a stiff silicon strip ringing above a surface at '+AT()+': it rings on its own at '+n+' kilohertz.'}; });
S('26·phys4.s_flex','26·phys4','joules','a flexing part',()=>{ const n=pk([100,200,500,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' finds at '+AT()+' that a flexing rubber mount stores '+n.toLocaleString('en-US')+' joules each cycle.'}; });
