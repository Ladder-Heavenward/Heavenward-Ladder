/* 24·nav3 What Makes Ships, Air and Water Bob at Their Own Pace? (navigation, rung 24). Techniques: in-step, pumped-swing, springback,
   shear-number, lee-wave, inner-wave, two-leak. Numbers only from the page: Ri = N²/(dU/dz)², N about 0.010 a second, a quarter the
   line for billows; lee crests one bob's worth of wind apart, U times the bob's period; two layers of depths h₁ and h₂ act as one of
   h₁h₂/(h₁ + h₂); the mixing angle's tangent (R + 1)/(R − 1), fingers while R is above 1. Bob periods given as whole seconds, layer
   depths, push ratios and shears are made-up cases.
   No link: in-step growth is π times the steady lean and pumped growth e^(πε/2) a swing, neither exact; the springback rate needs
   g = 9.81 over a temperature near 300 K and gives no short exact number, and its period 2π/N holds π; the inner wave's speed is a
   root. */
//@nl
const W_r24nav3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* inner-wave: two layers of depths h₁ and h₂ act as one thin layer of h₁h₂/(h₁ + h₂) */
nl('24·nav3.layers',{cite:'the inner-wave technique',mk:()=>({h:pick([2,3,4,6,10,12])}),
  say:(p,x,nm)=>'a layer of river water '+nm+' m deep lies on a layer of sea water '+p.h+' m deep; for a wave on the step between them the depth is replaced by h₁h₂/(h₁ + h₂): give that depth in metres',
  f:(x,p)=>qpos(x)&&x.p<=200?qd(qm(x,Q(p.h)),qa(x,Q(p.h))):null,
  w:(x,p)=>W_r24nav3(qd(qm(x,Q(p.h)),qa(x,Q(p.h))),[['the two depths are added',qa(x,Q(p.h))],['the two depths are averaged',qd(qa(x,Q(p.h)),Q(2))],['only the upper layer is counted, as if the lower were deep',x],['the depths are multiplied and not divided',qm(x,Q(p.h))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.h+' ÷ ('+qs(x)+' + '+p.h+') = '+r});
/* two-leak: the push ratio R to the tangent of the mixing angle, (R + 1)/(R − 1) */
nl('24·nav3.angle',{cite:'the two-leak technique',mk:()=>({}),
  say:(p,x,nm)=>'warm salty water lies on cool fresh water with a push ratio R of '+nm+', the steadying warmth over the unsteadying salt; give the tangent of the mixing angle, (R + 1)/(R − 1)',
  f:x=>qpos(x)&&qlt(Q(1),x)&&x.p<=300?qd(qa(x,Q(1)),qsub(x,Q(1))):null,
  w:x=>W_r24nav3(qd(qa(x,Q(1)),qsub(x,Q(1))),[['the fraction is turned upside down',qd(qsub(x,Q(1)),qa(x,Q(1)))],['the R − 1 below is left out',qa(x,Q(1))],['R itself is divided, not R − 1',qd(qa(x,Q(1)),x)]]),
  ln:(x,p,r)=>'('+qs(x)+' + 1) ÷ ('+qs(x)+' − 1) = '+r});
sd('24·nav3.depths','24·nav3','layer depths and push ratios',()=>pick([pick([1,2,3,4,6]),pick([Q(3,2),2,3,Q(5,3),Q(7,4),5,Q(5,4)])]));
//@st
const SI_r24nav3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24nav3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24nav3(v);
const V_r24nav3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24nav3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* shear-number: the wind's growth across a layer to Ri = N²/S², with S = ΔU/Δz */
T('24·nav3.shear','24·nav3','metres a second','plain numbers','the shear-number technique',
  (q,c)=>{ if(qf(q.v)<2||qf(q.v)>60) return null; const k=pk([[Q(1,100),1000],[Q(1,100),500],[Q(1,50),1000],[Q(1,100),2000],[Q(1,50),500]].filter(([N,h])=>{ const s=qd(qm(N,Q(h)),q.v); return s.q<=3&&nice(qm(s,s)); })); return k?{N:k[0],h:k[1]}:null; },
  p=>'that is how much faster the wind blows at the top of a layer '+p.h+' m thick than at its foot, and the layer’s springback rate N is '+qs(p.N)+' a second; the shear number is N² over the square of the shear, the wind’s growth over the height: find the shear number',
  (p,x)=>{ const s=qd(qm(p.N,Q(p.h)),x); return qm(s,s); },
  (p,x)=>{ const s=qd(qm(p.N,Q(p.h)),x), r=qm(s,s); return [[s,'the springback rate and the shear are not squared'],[qd(Q(1),r),'the shear is put over the springback, upside down'],[qm(r,Q(1,4)),'the quarter that marks billows is taken in'],[qm(r,Q(4)),'the shear is taken over half the layer’s height']].filter(([v])=>nice(v)&&!qe(v,r)).filter((a,i,A)=>A.findIndex(b=>qe(b[0],a[0]))===i).slice(0,3); });
/* lee-wave: the wind to the spacing of the crests behind a ridge, U times the bob's period */
T('24·nav3.lee','24·nav3','metres a second','kilometres','the lee-wave technique',
  q=>{ if(qf(q.v)<2||qf(q.v)>50) return null; const P=pk([500,600,800,1000].filter(P=>OK_r24nav3(qm(q.v,Q(P,1000))))); return P?{P}:null; },
  p=>'that is the wind carrying air over a long ridge into layered air whose parcels, once lifted, bob once every '+p.P+' seconds; the crests stand still, the distance blown in one bob apart: find their spacing in kilometres',
  (p,x)=>qm(x,Q(p.P,1000)),
  (p,x)=>V_r24nav3(qm(x,Q(p.P,1000)),[[qd(x,Q(p.P,1000)),'the wind is divided by the period, not multiplied'],[qm(x,Q(p.P,2000)),'the crests are taken half a bob apart'],[qm(x,Q(p.P,1000000)),'the metres are turned into kilometres twice']]));
//@src
S('24·nav3.s_wind','24·nav3','metres a second','a wind over a ridge',()=>{ const n=pk([10,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' reads the forecast wind over a long ridge at '+AT()+': '+n+' metres a second.'}; });
