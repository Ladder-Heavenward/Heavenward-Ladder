/* 24·chme How Do a Tank's Level, Contents and Temperature Change Over Time? (chemical engineering, rung 24). Techniques: drain,
   closing-time, contents, level, delay-model, jacket, cooling-jacket. Numbers only from the page: √h falls in a straight line with time
   (2 m tank empty in 640 s); closing time twice the holdup over the flow (2 × 4.5 ÷ 0.01 = 900 s); filling blend c = c_f(1 − (V₀/V)²)
   (V doubles: 37.5 of 50); averaging level control, closing time the area times the band over the jump (4 × 0.8 ÷ 0.02 = 160 s);
   step test: closing time 1.5 times the gap between the 28.3% and 63.2% times, dead time the later time less it (100 s, 160 s: 90 s,
   70 s); jacket closing time mass × 4.18 kJ/kg K over UA; cooling water: flow × heat per degree × (1 − exit share). Flows, depths, UA
   values and exit shares other than the page's are made-up cases.
   No link: times to empty or to a temperature need √(2g), e to a power or logs that are not exact (640 s, ln 130/60); the 63% and 95%
   marks come from e; the transport delay needs π. */
//@nl
const W_r24chme=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* drain: √h falls in a straight line, so the time from h₀ to h₁ is the time to empty times (√h₀ − √h₁)/√h₀ */
nl('24·chme.drain',{cite:'the drain technique',mk:()=>{ const c=pick([[4,2,'1',Q(1)],[9,3,'4',Q(2)],[9,3,'1',Q(1)],[16,4,'9',Q(3)],[16,4,'4',Q(2)],[4,2,'1/4',Q(1,2)]]); return {a:c[0],ra:c[1],bs:c[2],rb:c[3]}; },
  say:(p,x,nm)=>'a tank draining through a hole in its floor empties from '+p.a+' m deep in '+nm+' minutes, the square root of its level falling in a straight line with time; give the minutes it takes to fall from '+p.a+' m to '+p.bs+' m',
  f:(x,p)=>qpos(x)&&qlt(x,Q(600))?qm(x,qd(qsub(Q(p.ra),p.rb),Q(p.ra))):null,
  w:(x,p)=>{ const r=qm(x,qd(qsub(Q(p.ra),p.rb),Q(p.ra))); return W_r24chme(r,[['the level is taken to fall in a straight line',qm(x,qd(qsub(Q(p.a),qm(p.rb,p.rb)),Q(p.a)))],['the time left below '+p.bs+' m is given instead',qsub(x,r)],['the gap of the roots is set over the start depth, not its root',qm(x,qd(qsub(Q(p.ra),p.rb),Q(p.a)))]]); },
  ln:(x,p,r)=>qs(x)+' × (√'+p.a+' − √'+p.bs+') ÷ √'+p.a+' = '+qs(x)+' × ('+p.ra+' − '+qs(p.rb)+') ÷ '+p.ra+' = '+r});
/* contents: a tank of clean water filling with brine while it blends, c = c_f(1 − (V₀/V)²) */
nl('24·chme.blend',{cite:'the contents technique',mk:()=>pick([{k:Q(2),t:'to twice',s:Q(3,4)},{k:Q(3),t:'to three times',s:Q(8,9)},{k:Q(3,2),t:'by half',s:Q(5,9)}]),
  say:(p,x,nm)=>'a stirred tank of clean water is fed brine of '+nm+' kg of salt a cubic metre at twice the rate the mixture is drawn off, so the integrating factor V² gives c = c_f(1 − (V₀/V)²); give the strength, in kg a cubic metre, when its volume has grown '+p.t+' its start',
  f:(x,p)=>qpos(x)&&qlt(x,Q(400))?qm(x,p.s):null,
  w:(x,p)=>W_r24chme(qm(x,p.s),[['the volume ratio is not squared',qm(x,qsub(Q(1),qi(p.k)))],['the tank is taken to reach the feed’s strength at once',x],['the clean share (V₀/V)² is given times the feed',qm(x,qsub(Q(1),p.s))]]),
  ln:(x,p,r)=>'(V₀/V)² = '+qs(qm(qi(p.k),qi(p.k)))+': '+qs(x)+' × (1 − '+qs(qm(qi(p.k),qi(p.k)))+') = '+r});
/* delay-model: dead time from the 28.3% time and the gap to the 63.2% time, θ = t₆₃ − 1.5 × gap */
nl('24·chme.dead',{cite:'the delay-model technique',mk:()=>({g:pick([20,30,40,60,80])}),
  say:(p,x,nm)=>'a step test’s rise passes 28.3% of its final value '+nm+' seconds after the step and 63.2% '+p.g+' seconds later; the closing time is one and a half times that gap: give the dead time, the later time less the closing time, in seconds',
  f:(x,p)=>{ const t=wh(x); return t&&t*2>p.g&&t<=900?Q(t-p.g/2):null; },
  w:(x,p)=>{ const t=x.p; return W_r24chme(Q(t-p.g/2),[['the closing time is taken as the gap itself',t],['the earlier time is taken as the dead time',t-p.g],['the closing time is taken off the earlier time',t-p.g*3/2]]); },
  ln:(x,p,r)=>'τ = 1.5 × '+p.g+' = '+(p.g*3/2)+', θ = '+qs(x)+' + '+p.g+' − '+(p.g*3/2)+' = '+r});
/* cooling-jacket: water that warms as it passes counts as its flow times heat per degree times one less its exit share */
nl('24·chme.cool',{cite:'the cooling-jacket technique',mk:()=>({s:pick([Q(1,2),Q(3,5),Q(2,5),Q(1,4),Q(3,4)])}),
  say:(p,x,nm)=>'cooling water runs through a batch’s jacket carrying '+nm+' kW for each kelvin it warms, its flow times its heat per degree, and leaves with '+qs(p.s)+' of its gap to the batch left; give the heat it takes out for each kelvin of gap at its inlet, in kW a kelvin',
  f:(x,p)=>qpos(x)&&qlt(x,Q(500))?qm(x,qsub(Q(1),p.s)):null,
  w:(x,p)=>W_r24chme(qm(x,qsub(Q(1),p.s)),[['the exit share is used, not one less it',qm(x,p.s)],['the water is taken to cool as fully as its flow allows',x],['the share is divided into the flow',qd(x,qsub(Q(1),p.s))]]),
  ln:(x,p,r)=>qs(x)+' × (1 − '+qs(p.s)+') = '+r});
sd('24·chme.counts','24·chme','minutes, strengths, times and flows',()=>pick([pick([12,16,30,40,60,90]),pick([20,40,50,60,100]),pick([90,100,120,150,200])]));
//@st
const SI_r24chme=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24chme=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24chme(v);
const V_r24chme=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24chme(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* closing-time: holdup to closing time, twice the holdup over the flow for a square-root outlet */
T('24·chme.closing','24·chme','cubic metres','seconds','the closing-time technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<0.5) return null; const c=pk([['0.01',Q(1,100)],['0.02',Q(1,50)],['0.05',Q(1,20)],['0.1',Q(1,10)]].filter(([s,f])=>{ const v=qd(qm(q.v,Q(2)),f); return OK_r24chme(v)&&qf(v)<=20000; })); return c?{s:c[0],f:c[1]}:null; },
  p=>'that is the holdup of a tank run steady at '+p.s+' cubic metres a second in and out, the outflow through a valve that passes flow as the square root of the level; near that steady state its level closes on a new resting value with a closing time of twice the holdup over the flow: find the closing time in seconds',
  (p,x)=>qd(qm(x,Q(2)),p.f),
  (p,x)=>V_r24chme(qd(qm(x,Q(2)),p.f),[[qd(x,p.f),'the 2 of the square-root law is left out'],[qd(x,qm(p.f,Q(2))),'the holdup is halved, not doubled'],[qm(qm(x,Q(2)),p.f),'the holdup is multiplied by the flow']]));
/* level: averaging control, a drum's area to the closing time, area × band ÷ largest jump */
T('24·chme.level','24·chme','square metres','seconds','the level technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<1||qf(q.v)>50) return null; const c=pk([['0.8',Q(4,5),'0.02',Q(1,50)],['0.5',Q(1,2),'0.01',Q(1,100)],['1',Q(1),'0.05',Q(1,20)],['0.6',Q(3,5),'0.03',Q(3,100)]].filter(([a,b,c,d])=>OK_r24chme(qd(qm(q.v,b),d)))); return c?{bs:c[0],b:c[1],js:c[2],j:c[3]}:null; },
  p=>'that is the cross-section of a surge drum whose level may swing '+p.bs+' m either side of its middle, and the flow arriving jumps by up to '+p.js+' cubic metres a second; for averaging control the outflow is set as the smallest multiple of the level’s rise that keeps that jump inside the band, the jump over the band, and the outflow then follows with closing time the area over that multiple: find the closing time in seconds',
  (p,x)=>qd(qm(x,p.b),p.j),
  (p,x)=>V_r24chme(qd(qm(x,p.b),p.j),[[qd(x,p.j),'the jump is taken as the multiple'],[qd(x,p.b),'the band is taken as the multiple'],[qd(qm(x,p.j),p.b),'the multiple is put the wrong way up, band over jump']]));
/* delay-model: the gap between the 28.3% and 63.2% times to the closing time, one and a half times it */
T('24·chme.steptest','24·chme','seconds','seconds','the delay-model technique',
  (q,c)=>q.v.p>0&&qf(q.v)>=2&&qf(q.v)<=2000&&OK_r24chme(qm(q.v,Q(3,2)))?{}:null,
  ()=>'that is the time between the moments a step test’s rise passes 28.3% and 63.2% of its final value, which come a third of a closing time and one closing time after the dead time: find the closing time in seconds',
  (p,x)=>qm(x,Q(3,2)),
  (p,x)=>V_r24chme(qm(x,Q(3,2)),[[x,'the gap is taken as the closing time'],[qm(x,Q(3)),'the gap is taken as a third of a closing time'],[qm(x,Q(2,3)),'the gap is multiplied by two thirds, not one and a half']]));
/* jacket: a batch's mass to its closing time, mass × 4.18 kJ/kg K over the jacket's coefficient times area */
T('24·chme.jacket','24·chme','kilograms','seconds','the jacket technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<50) return null; const c=pk([['4.18',Q(209,50)],['8.36',Q(209,25)],['2.09',Q(209,100)],['20.9',Q(209,10)]].filter(([s,u])=>{ const v=qd(qm(q.v,Q(209,50)),u); return OK_r24chme(v)&&qf(v)<=20000; })); return c?{s:c[0],u:c[1]}:null; },
  p=>'that is the mass of a watery batch, 4.18 kilojoules a kilogram for each kelvin, in a stirred vessel heated by steam in its jacket, where the coefficient times the area is '+p.s+' kilowatts a kelvin; the gap to the steam closes as e to the minus time over the closing time, the batch’s heat per degree over UA: find the closing time in seconds',
  (p,x)=>qd(qm(x,Q(209,50)),p.u),
  (p,x)=>V_r24chme(qd(qm(x,Q(209,50)),p.u),[[qd(x,p.u),'the heat per degree of a kilogram is left out'],[qm(x,Q(209,50)),'UA is left out'],[qd(qm(x,p.u),Q(209,50)),'the ratio is put the wrong way up']]));
//@src
S('24·chme.s_tank','24·chme','cubic metres','a tank’s holdup',()=>{ const c=pk([['4.5',Q(9,2)],['3',Q(3)],['6',Q(6)],['10',Q(10)],['2.5',Q(5,2)]]), w=pk(WHO); return {v:c[1],story:w+' reads the holdup of a process tank at '+AT()+': '+c[0]+' cubic metres.'}; });
S('24·chme.s_batch','24·chme','kilograms','a batch to heat',()=>{ const n=pk([1000,2000,2500,5000,4000]), w=pk(WHO); return {v:Q(n),story:w+' charges a jacketed vessel at '+AT()+' with a watery batch of '+n.toLocaleString('en-US')+' kilograms.'}; });
