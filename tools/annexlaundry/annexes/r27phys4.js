/* 27·phys4 What Happens When Two Swings Are Tied Together? (physics, rung 27). Techniques: double-pendulum, mixing, kind-change,
   seesaw, driven-row, pattern-row, free-swing.
   Numbers from the page: tan 2θ = 2c over the difference of the own ω², c = 2.4 against 38.4 − 36 giving 2 and sin²2θ = 0.8; the
   share sin²2θ sin²(phase); the seesaw's light state m²/M (100 GeV and 10¹⁵ giving 10⁻¹¹); a matched swing's size F/(2bω);
   pendulum k makes N + k swings in Γ seconds (Γ = 60, N = 51); a steady circle at ω² = g/(L cos α), g = 9.8. Other joinings,
   masses, dampings and times are made-up cases; the phases of the kind-change link are angles whose sines are exact.
   No link: the double-pendulum modes (2 ∓ √2)g/L are not exact; the kind-change constant 1.27 and the pattern-row lengths with
   their 2π, and the trade time 2π/(ω₂ − ω₁), do not come out exact. */
//@nl
const W_r27phys4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r27phys4=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* mixing: the mixing angle from the joining c and the gap between the own ω²: tan 2θ = 2c ÷ gap */
nl('27·phys4.tan',{cite:'the mixing technique',mk:()=>({g:pick([Q(1),Q(2),Q(12,5),Q(3),Q(4),Q(6)])}),
  say:(p,x,nm)=>'a bob on a coil spring bounces and twists, joined by c = '+nm+' in its grid K, and its twist’s own ω² is '+qs(p.g)+' more than its bounce’s; give the size of tan 2θ for the mixing angle θ',
  f:(x,p)=>qpos(x)?G_r27phys4(qd(qm(x,Q(2)),p.g)):null,
  w:(x,p)=>W_r27phys4(qd(qm(x,Q(2)),p.g),[['the 2 is forgotten',qd(x,p.g)],['the fraction is turned upside down',qd(p.g,qm(x,Q(2)))],['the joining is multiplied by the gap',qm(qm(x,Q(2)),p.g)],['the joining is taken as tan 2θ itself',x]]),
  ln:(x,p,r)=>'tan 2θ = 2 × '+qs(x)+' ÷ '+qs(p.g)+' = '+r});
/* mixing: the most of the energy that ever passes, sin²2θ = t² ÷ (1 + t²) for tan 2θ = t */
nl('27·phys4.share',{cite:'the mixing technique',mk:()=>({}),
  say:(p,x,nm)=>'two joined swings have a mixing angle θ with tan 2θ = '+nm+' in size; started in one swing, give the largest share of the energy that ever passes to the other, sin²2θ',
  f:x=>qpos(x)?G_r27phys4(qd(qm(x,x),qa(Q(1),qm(x,x)))):null,
  w:x=>W_r27phys4(qd(qm(x,x),qa(Q(1),qm(x,x))),[['the share kept is given, cos²2θ',qd(Q(1),qa(Q(1),qm(x,x)))],['the tangent is not squared',qd(x,qa(Q(1),x))],['all the energy is taken to pass',Q(1)],['tan²2θ is taken as the share',qm(x,x)]]),
  ln:(x,p,r)=>qs(x)+'² ÷ (1 + '+qs(x)+'²) = '+r});
/* kind-change: the chance of the other kind is sin²2θ sin²(phase), for a phase whose sine is exact */
nl('27·phys4.kind',{cite:'the kind-change technique',mk:()=>pick([{a:30,s:Q(1,4),h:Q(1,2)},{a:45,s:Q(1,2),h:null},{a:60,s:Q(3,4),h:null},{a:90,s:Q(1),h:Q(1)}]),
  say:(p,x,nm)=>'particles are made as one kind with sin²2θ = '+nm+' for their mixing angle, and fly till the phase Δm²L/4E is '+p.a+'°; give the share found as the other kind',
  f:(x,p)=>qpos(x)&&!qlt(Q(1),x)?G_r27phys4(qm(x,p.s)):null,
  w:(x,p)=>W_r27phys4(qm(x,p.s),[['the phase is left out, as if every one had turned',x],['the sine of the phase is not squared',p.h?qm(x,p.h):null],['the angle’s share is given without the mixing',p.s],['the share of the first kind left is given',qlt(qm(x,p.s),Q(1))?qsub(Q(1),qm(x,p.s)):null],['the phase is taken as averaged, a half',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>qs(x)+' × sin² '+p.a+'° = '+qs(x)+' × '+qs(p.s)+' = '+r});
/* seesaw: a mass grid 0, m, m, M with M = n·m much larger has a light stretch of size m²/M = m/n */
nl('27·phys4.light',{cite:'the seesaw technique',mk:()=>({n:pick([8,10,12,100])}),
  say:(p,x,nm)=>'a mass grid has 0 for the light kind, '+nm+' joining it to a heavy partner, and the partner’s own mass M is '+p.n+' times that joining mass; give the size of the light stretch, m²/M by the first term of the square root',
  f:(x,p)=>qpos(x)?G_r27phys4(qd(x,Q(p.n))):null,
  w:(x,p)=>W_r27phys4(qd(x,Q(p.n)),[['the light state is taken to weigh the joining mass',x],['the heavy stretch M is given',qm(x,Q(p.n))],['the square is halved, as in the first term’s 2m²/M²',qd(x,Q(2*p.n))],['the mixing angle m/M is given',Q(1,p.n)],['the light stretch is taken as m/M squared times m',qd(x,Q(p.n*p.n))]]),
  ln:(x,p,r)=>qs(x)+'² ÷ ('+p.n+' × '+qs(x)+') = '+r});
/* driven-row: a swing pushed at its own pace ω₀ settles to size F ÷ (2bω₀) */
nl('27·phys4.peak',{cite:'the driven-row technique',mk:()=>pick([{b:Q(1,10),w:5},{b:Q(1,4),w:2},{b:Q(1,2),w:3},{b:Q(1,5),w:5},{b:Q(1,10),w:4}]),
  say:(p,x,nm)=>'a cone on a thread obeys y″ + 2by′ + ω₀²y = F cos ωt with b = '+qs(p.b)+' and own pace ω₀ = '+p.w+' a second, and it is pushed by F = '+nm+' at exactly its own pace; give the size it settles to',
  f:(x,p)=>qpos(x)?G_r27phys4(qd(x,qm(Q(2*p.w),p.b))):null,
  w:(x,p)=>W_r27phys4(qd(x,qm(Q(2*p.w),p.b)),[['the 2 is forgotten',qd(x,qm(Q(p.w),p.b))],['the push is divided by ω₀², as for a slow push',qd(x,Q(p.w*p.w))],['the pace is left out',qd(x,qm(Q(2),p.b))],['the damping is left out',qd(x,Q(2*p.w))]]),
  ln:(x,p,r)=>'|Y| = F ÷ 2bω₀ = '+qs(x)+' ÷ (2 × '+qs(p.b)+' × '+p.w+') = '+r});
/* free-swing: a steady circle at 60° from the upright: ω² = g ÷ (L cos 60°) = 2g ÷ L, g = 9.8 */
nl('27·phys4.circle',{cite:'the free-swing technique',mk:()=>({}),
  say:(p,x,nm)=>'a pendulum '+nm+' m long, free to swing any way, goes round a steady circle with its thread 60° from the upright; with g = 9.8, give ω², in radians squared a second squared',
  f:x=>qpos(x)?G_r27phys4(qd(Q(98,5),x)):null,
  w:x=>W_r27phys4(qd(Q(98,5),x),[['the cosine is left out',qd(Q(49,5),x)],['the cosine is put on top',qd(Q(49,10),x)],['the length is put on top',qm(Q(98,5),x)],['g is taken as 10',qd(Q(20),x)]]),
  ln:(x,p,r)=>'ω² = 9.8 ÷ ('+qs(x)+' × ½) = '+r});
sd('27·phys4.counts','27·phys4','joinings, tangents, shares and lengths',()=>pick([pick([Q(6,5),Q(12,5),1,2,3]),pick([Q(1,2),1,2,3]),pick([Q(4,5),Q(1,2),1,Q(9,10)]),pick([5,10,20,30]),pick([1,2,7,14])]));
//@st
const SI_r27phys4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r27phys4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r27phys4(v)&&qf(v)<=99999;
const V_r27phys4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r27phys4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pattern-row: the seconds a row takes to come back into line to the period of a pendulum that swings n times in them */
T('27·phys4.period','27·phys4','seconds','seconds','the pattern-row technique',
  q=>{ const n=pk([10,12,15,16,20,24,25,30,40,48,50,60].filter(n=>qf(q.v)>=n/4&&OK_r27phys4(qd(q.v,Q(n)))&&OK_r27phys4(qd(q.v,Q(n-1))))); return n?{n}:null; },
  p=>'that is the time after which a row of free pendulums comes back into line, and one of them is given exactly '+p.n+' swings in that time: find its period in seconds',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r27phys4(qd(x,Q(p.n)),[[qm(x,Q(p.n)),'the swings are multiplied by the time'],[qd(x,Q(p.n-1)),'the swings are counted as the gaps between them, one fewer'],[qd(x,Q(2*p.n)),'a swing is taken as only there, not there and back'],[qd(x,Q(p.n+1)),'the start is counted as a swing']]));
//@src
S('27·phys4.s_row','27·phys4','seconds','a row of pendulums',()=>{ const n=pk([30,40,60,90,120]), w=pk(WHO); return {v:Q(n),story:w+' builds a row of free pendulums at '+AT()+' so that every one is back at its start together after '+n+' seconds.'}; });
