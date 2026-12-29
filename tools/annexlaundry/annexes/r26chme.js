/* 26·chme How Do an Inner Loop, a Selector and a Predictor Help a Slow Loop? (chemical engineering, rung 26). Techniques: cascade,
   split-range, override, reading-selector, delay, predictor, model-undoing. Numbers only from the page: an inner loop cuts a
   disturbance by 1 + ck₂ and its time scale by the same (τ₂ = 2 min, ck₂ = 4, 5 °C to 1 °C); cooling = 100 − 2m below 50 and
   steam = 2m − 100 above; the middle of three is the sum less the largest and the smallest; 30 m at 0.5 m/s is a minute;
   gain τ/(K(λ + θ)) with K = 2, τ = 10, θ = 2, λ = 2. Other loop gains, readings, speeds and models are made-up cases.
   No link: override and predictor work on which signal is chosen and on cancelling models, not on amounts. */
//@nl
const W_r26chme=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r26chme=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* split-range: one output m works the cooling valve below 50 and the steam valve above */
nl('26·chme.split',{cite:'the split-range technique',mk:()=>({}),
  say:(p,x,nm)=>'one controller’s output is '+nm+' percent; its lower half works a cooling valve, full open at 0, and its upper half a steam valve, full open at 100, both shut at 50; give how far open, in percent, the valve that works is',
  f:x=>{ if(!(x.p>0)||x.q!==1||x.p>=100||x.p===50) return null; return x.p<50?Q(100-2*x.p):Q(2*x.p-100); },
  w:x=>{ const m=x.p; return W_r26chme(m<50?Q(100-2*m):Q(2*m-100),[['the output is read straight off as the opening',x],['the half range is not stretched to a whole one',m<50?Q(50-m):Q(m-50)],['the other half’s line is used',m<50?Q(2*m):Q(200-2*m)],['the output is taken off 100, without the 2',Q(100-m)]]); },
  ln:(x,p,r)=>(x.p<50?'cooling = 100 − 2 × '+qs(x):'steam = 2 × '+qs(x)+' − 100')+' = '+r});
/* reading-selector: the middle of three, the sum less the largest and the smallest */
nl('26·chme.mid',{cite:'the reading-selector technique',mk:()=>{ const a=pick([180,200,210,240,250]); return {a,b:a+pick([4,6,10,12])}; },
  say:(p,x,nm)=>'three thermometers on one point read '+p.a+', '+p.b+' and '+nm+' degrees; give the reading the middle-of-three selector passes on',
  f:(x,p)=>{ const n=wh(x); if(!(n>0)||n===p.a||n===p.b||n>999) return null; return Q([p.a,p.b,n].sort((u,v)=>u-v)[1]); },
  w:(x,p)=>{ const s=[p.a,p.b,wh(x)].sort((u,v)=>u-v); return W_r26chme(Q(s[1]),[['the highest is passed, as a high selector would',Q(s[2])],['the lowest is passed',Q(s[0])],['the three are averaged',Q(s[0]+s[1]+s[2],3)]]); },
  ln:(x,p,r)=>'mid = '+p.a+' + '+p.b+' + '+qs(x)+' − largest − smallest = '+r});
/* model-undoing: the gain τ/(K(λ + θ)) of the controller built from the model's undoing, λ the number in hand */
nl('26·chme.gain',{cite:'the model-undoing technique',mk:()=>pick([{t:10,K:2,th:2},{t:12,K:3,th:1},{t:20,K:4,th:3},{t:6,K:1,th:2},{t:15,K:5,th:1}]),
  say:(p,x,nm)=>'a step test gives a model of gain '+p.K+' degrees a percent, one lag of '+p.t+' minutes and a delay of '+p.th+(p.th===1?' minute,':' minutes,')+' and the closed loop is asked for a time scale λ of '+nm+' minutes; give the controller’s gain, in percent a degree',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(Q(p.t),qm(Q(p.K),qa(x,Q(p.th)))); return OK_r26chme(r)?r:null; },
  w:(x,p)=>W_r26chme(qd(Q(p.t),qm(Q(p.K),qa(x,Q(p.th)))),[['the delay is left out',qd(Q(p.t),qm(Q(p.K),x))],['the model’s gain is multiplied, not divided',qd(Q(p.t*p.K),qa(x,Q(p.th)))],['the model’s gain is left out',qd(Q(p.t),qa(x,Q(p.th)))]]),
  ln:(x,p,r)=>'G = τ/(K(λ + θ)) = '+p.t+' ÷ ('+p.K+' × ('+qs(x)+' + '+p.th+')) = '+r});
sd('26·chme.amounts','26·chme','outputs, readings and times',()=>pick([pick([10,20,30,35,40,60,70,75,80,90]),pick([190,205,215,230,260]),pick([1,2,3,4,6])]));
//@st
const SI_r26chme=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r26chme=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26chme(v);
const V_r26chme=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r26chme(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r26chme=v=>v.p/v.q;
/* cascade: degrees of warming in the cooling water to degrees the jacket moves, cut by 1 + ck₂ */
const CK_r26chme=[1,2,3,4,9];
const CW_r26chme=(x,g)=>V_r26chme(qd(x,Q(1+g)),[[qd(x,Q(g)),'the 1 is left out of 1 + ck₂'],[qm(x,Q(g,1+g)),'the share the loop removes is given, not the share left'],[x,'the inner loop is taken to do nothing until the batch feels it']]);
T('26·chme.inner','26·chme','degrees','degrees','the cascade technique',
  q=>{ if(F_r26chme(q.v)>40) return null; const g=pk(CK_r26chme.filter(g=>OKS_r26chme(qd(q.v,Q(1+g)))&&CW_r26chme(q.v,g).length===3)); return g?{g}:null; },
  p=>'that is how far the cooling water into a reactor’s jacket warms; an inner loop on the jacket pushes the valve by its gap with a loop gain ck₂ of '+p.g+', so at rest the jacket keeps 1/(1 + ck₂) of the warming: find how far the jacket moves, in degrees',
  (p,x)=>qd(x,Q(1+p.g)),
  (p,x)=>CW_r26chme(x,p.g));
/* cascade: minutes of the jacket's own lag to minutes of the inner loop's time scale, τ₂/(1 + ck₂) */
T('26·chme.quick','26·chme','minutes','minutes','the cascade technique',
  q=>{ if(F_r26chme(q.v)>60) return null; const g=pk(CK_r26chme.filter(g=>OKS_r26chme(qd(q.v,Q(1+g)))&&CW_r26chme(q.v,g).length===3)); return g?{g}:null; },
  p=>'that is the time scale of a jacket’s own lag from its valve; an inner loop that pushes the valve by its gap with a loop gain ck₂ of '+p.g+' settles on a time scale τ₂/(1 + ck₂): find that time scale in minutes',
  (p,x)=>qd(x,Q(1+p.g)),
  (p,x)=>V_r26chme(qd(x,Q(1+p.g)),[[qd(x,Q(p.g)),'the 1 is left out of 1 + ck₂'],[qm(x,Q(1+p.g)),'the loop is taken to slow the jacket'],[x,'the loop is taken to leave the time scale alone']]));
/* delay: metres of pipe to the analyser to seconds of delay, length over speed */
const VS_r26chme=[Q(1,2),Q(1),Q(2),Q(5,2),Q(4)];
const DW_r26chme=(x,v)=>V_r26chme(qd(x,v),[[qm(x,v),'the length is multiplied by the speed'],[qd(v,x),'the speed is put over the length'],[qd(x,qm(v,Q(2))),'the delay is taken to the middle of the pipe']]);
T('26·chme.delay','26·chme','metres','seconds','the delay technique',
  q=>{ if(F_r26chme(q.v)>500) return null; const v=pk(VS_r26chme.filter(v=>OKS_r26chme(qd(q.v,v))&&F_r26chme(qd(q.v,v))<=600&&DW_r26chme(q.v,v).length===3)); return v?{v}:null; },
  p=>'that is how far down a pipe an analyser stands from the tee where two streams blend, and the blend runs at '+qs(p.v)+' m/s; whatever the valve does, the reading shows it that much later: find the delay in seconds',
  (p,x)=>qd(x,p.v),
  (p,x)=>DW_r26chme(x,p.v));
//@src
S('26·chme.s_pipe','26·chme','metres','an analyser down a pipe',()=>{ const n=pk([10,15,20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' paces out the pipe from a blending tee to its analyser at '+AT()+': '+n+' metres.'}; });
S('26·chme.s_warm','26·chme','degrees','cooling water warming',()=>{ const n=pk([2,3,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' logs the site’s cooling water at '+AT()+': through the afternoon it warms by '+n+' degrees.'}; });
