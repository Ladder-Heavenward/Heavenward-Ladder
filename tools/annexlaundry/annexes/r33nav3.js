/* 33·nav3 How Do Winds Drive the Sea and Grow Storms? (navigation, rung 33). Techniques: stiff-column, wind-lift, island-loop,
   lift-arrow, storm-growth.
   Numbers from the page: the turning ratio U/(fL), f = 2Ω; the stirred layer's drift τ/(ρf), about 1 square metre a second for each
   metre of coast, times the length of coast; T = ∮τ·dl / (ρ(f_N − f_S)); the favoured wavelength about 3.9 NH/f (N = 0.01,
   H = 10⁴ m, f = 10⁻⁴ give NH/f = 1000 km, about 3900 km); growth rate about 0.31 fΛ/N. Other speeds, sizes, drifts and reaches are cases.
   No link: the lift arrow's |Q| = (R/p)ab and the rise from a chart of one θ come out in powers of ten past what a card shows, and the
   rise uses ρg ≈ 8.8; the open-sea lift (Δτ over ρf and a distance) likewise. */
//@nl
const W_r33nav3=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?Q(v0):v0; if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* stiff-column: the turning ratio U/(fL), small when the balance holds */
nl('33·nav3.ratio',{cite:'the stiff-column technique',mk:()=>pick([{f:2,L:5},{f:1,L:4},{f:2,L:3},{f:1,L:10},{f:2,L:2}]),
  say:(p,x,nm)=>'water in a tank turning with f = '+p.f+' a second flows slowly past a bump '+p.L+' cm across at '+nm+' cm a second; give the turning ratio U/(fL)',
  f:(x,p)=>x.p>0?qd(x,Q(p.f*p.L)):null,
  w:(x,p)=>W_r33nav3(qd(x,Q(p.f*p.L)),[['the speed is multiplied by f and L',qm(x,Q(p.f*p.L))],['f is left out',qd(x,Q(p.L))],['Ω, half of f, is used',qd(x,Q(p.f*p.L,2))]]),
  ln:(x,p,r)=>'U/(fL) = '+qs(x)+' ÷ ('+p.f+' × '+p.L+') = '+r});
/* island-loop: the flow is the wind total over ρ(f_N − f_S) */
nl('33·nav3.island',{cite:'the island-loop technique',mk:()=>pick([{m:2,d:1},{m:3,d:1},{m:2,d:0},{m:3,d:0}]),
  say:(p,x,nm)=>'the island-loop technique gives '+nm+' million cubic metres a second through the strait beside one island; '+(p.d?'a second island’s loop has the same wind total, but the sideways-push rates at its two tips differ '+p.m+' times as much':'the winds along a second island’s loop are '+p.m+' times as strong, the tips at the same latitudes')+': give the flow beside it, in millions of cubic metres a second',
  f:(x,p)=>x.p>0?(p.d?qd(x,Q(p.m)):qm(x,Q(p.m))):null,
  w:(x,p)=>p.d?W_r33nav3(qd(x,Q(p.m)),[['the difference of the rates is taken to multiply',qm(x,Q(p.m))],['only the wind total is taken to matter',x],['the difference is squared',qd(x,Q(p.m*p.m))]])
    :W_r33nav3(qm(x,Q(p.m)),[['the wind total is taken to divide',qd(x,Q(p.m))],['only the tips are taken to matter',x],['the wind is squared, as for its push on land',qm(x,Q(p.m*p.m))]]),
  ln:(x,p,r)=>'T = ∮τ·dl / (ρ(f_N − f_S)): '+qs(x)+(p.d?' ÷ ':' × ')+p.m+' = '+r});
/* storm-growth: the time to grow by e goes as N/Λ */
nl('33·nav3.grow',{cite:'the storm-growth technique',mk:()=>pick([{a:2,b:1},{a:3,b:1},{a:1,b:2},{a:2,b:3},{a:3,b:2}]),
  say:(p,x,nm)=>'waves in a layer of air grow by e in '+nm+' hours, at the rate about 0.31 fΛ/N; '+(p.a===1?'the wind’s growth with height stays the same':'the wind’s growth with height Λ is made '+p.a+' times as large')+' and '+(p.b===1?'the springback rate N stays the same':'the springback rate N is made '+p.b+' times as large')+': give the new time to grow by e, in hours',
  f:(x,p)=>x.p>0&&!(p.a===1&&p.b===1)?qm(x,Q(p.b,p.a)):null,
  w:(x,p)=>W_r33nav3(qm(x,Q(p.b,p.a)),[['the rate is taken for the time',qm(x,Q(p.a,p.b))],['more springback is taken to speed growth',qd(x,Q(p.a*p.b))],['the time is taken not to change',x]]),
  ln:(x,p,r)=>'time ∝ N/Λ: '+qs(x)+' × '+p.b+' ÷ '+p.a+' = '+r});
sd('33·nav3.counts','33·nav3','speeds, flows and times',()=>pick([pick([Q(1,2),1,2,3,4,5,6]),pick([12,17,24,30,36,48])]));
//@st
const D_r33nav3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f<1e-9) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V_r33nav3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!nice(v)||!D_r33nav3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const OK_r33nav3=(r,c)=>!!r&&nice(r)&&D_r33nav3(r)&&V_r33nav3(r,c).length===3;
/* wind-lift: kilometres of coast to cubic metres a second rising, the drift M square metres a second for each metre of coast */
const F_r33nav3_drift=(p,x)=>qm(x,qm(p.M,Q(1000))), W_r33nav3_drift=(p,x)=>[[qm(x,p.M),'the kilometres are not turned into metres'],[qd(qm(x,Q(1000)),p.M),'the length is divided by the drift'],[qm(x,qm(p.M,Q(2000))),'the drift is counted on both sides of the coast']];
T('33·nav3.drift','33·nav3','kilometres','cubic metres a second','the wind-lift technique',
  q=>{ if(qf(q.v)<1||qf(q.v)>99) return null; const M=pk([Q(1,2),Q(1),Q(3,2),Q(2)].filter(M=>OK_r33nav3(F_r33nav3_drift({M},q.v),W_r33nav3_drift({M},q.v))&&qf(F_r33nav3_drift({M},q.v))<=99999)); return M?{M}:null; },
  p=>'that is a stretch of straight coast with the sea to its west, north of the equator, under a steady wind from the north; the stirred layer drifts at a right angle to the right of the wind, out to sea, carrying '+qs(p.M)+' square metre'+(qe(p.M,Q(1))||qe(p.M,Q(1,2))?'':'s')+' a second for each metre of coast, and cold water rises from below to replace it: find how much rises, in cubic metres a second',
  F_r33nav3_drift, (p,x)=>V_r33nav3(F_r33nav3_drift(p,x),W_r33nav3_drift(p,x)));
/* storm-growth: kilometres of turning reach NH/f to kilometres of the favoured wavelength, about 3.9 NH/f */
const W_r33nav3_storm=(p,x)=>[[x,'the reach NH/f is taken as the wavelength'],[qm(x,Q(39,20)),'half the wavelength is given'],[qm(x,Q(13,5)),'the cutoff, NkH/f about 2.4, is used for the fastest, about 2.6 NH/f']];
T('33·nav3.storm','33·nav3','kilometres','kilometres','the storm-growth technique',
  q=>qf(q.v)>=100&&qf(q.v)<=2000&&OK_r33nav3(qm(q.v,Q(39,10)),W_r33nav3_storm({},q.v))?{}:null,
  ()=>'that is the turning reach NH/f of a layer of air between the ground and a lid H up, turning with f, its springback rate N; waves on it grow fastest when they are about 3.9 NH/f long: find that wavelength in kilometres',
  (p,x)=>qm(x,Q(39,10)), (p,x)=>V_r33nav3(qm(x,Q(39,10)),W_r33nav3_storm(p,x)));
//@src
S('33·nav3.s_coast','33·nav3','kilometres','a coast under a steady wind',()=>{ const n=pk([20,30,40,50,60,80]), w=pk(WHO); return {v:Q(n),story:w+' keeps a buoy at '+AT()+' off a straight stretch of coast '+n+' km long.'}; });
S('33·nav3.s_reach','33·nav3','kilometres','the turning reach of the air',()=>{ const n=pk([200,250,1000]), w=pk(WHO); return {v:Q(n),story:w+' works out from a balloon sounding at '+AT()+' that the air’s turning reach NH/f is '+n.toLocaleString('en-US')+' km.'}; });
