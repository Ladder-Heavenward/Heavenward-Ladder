/* 14·aero Why Do Long Wings Glide Better? (aircraft, rung 14). Techniques: thrown-air, aspect-ratio, tip-vortex, polar, best-glide,
   least-sink, wake. Numbers only from the page: the drag of making lift falls as the square of the span and of the speed (twice the
   span, a quarter); drag times speed is power (332 N at 40 m/s), drag times distance is the vortices' energy (332 J a metre);
   aspect ratio span² over area (100 over 12.5 is 8, the long wing 12.5); the share of that drag 8 over 12.5; wake spin as weight over
   speed times span (200 × 30/70 × 10/60 ≈ 14); best lift over drag half the square root of π e A over the fixed part, where the two
   parts are equal; glide distance height × lift over drag (1,500 m × 11.2); best-glide speed as the square root of the weight;
   slowest sink where the lift-making part is three times the other; sink = drag × speed ÷ weight (10,000 N).
   Glide ratios, weights, spans, π e A figures and fixed parts are cases.
   No link: the wake technique's downwash needs the span's circle, π times the half span squared, which leaves no exact answer. */
//@nl
const W_r14aero=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const RT_r14aero=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* aspect-ratio: span² over area */
nl('14·aero.ar',{cite:'the aspect-ratio technique',mk:()=>({S:pick([Q(25,2),Q(10),Q(12),Q(16),Q(20)])}),
  say:(p,x,nm)=>'a wing '+nm+' metres from tip to tip has an area of '+qs(p.S)+' square metres; give its aspect ratio, the span squared over the area',
  f:(x,p)=>qpos(x)&&x.p<=40?qd(qm(x,x),p.S):null,
  w:(x,p)=>W_r14aero(qd(qm(x,x),p.S),[['the span is not squared',qd(x,p.S)],['the area is divided by the span squared',qd(p.S,qm(x,x))],['the span is doubled, not squared',qd(qm(x,Q(2)),p.S)],['the area is divided by the span',qd(p.S,x)]]),
  ln:(x,p,r)=>qs(x)+'² ÷ '+qs(p.S)+' = '+r});
/* aspect-ratio: at the same lift figure, a wing's share of a shorter wing's lift-making drag is A_short ÷ A_long */
nl('14·aero.share',{cite:'the aspect-ratio technique',mk:()=>({A:pick([6,7,8])}),
  say:(p,x,nm)=>'two wings fly at the same lift figure with the same span share; one has aspect ratio '+p.A+', the other '+nm+'; give the longer wing’s share of the shorter one’s drag of making lift',
  f:(x,p)=>qpos(x)&&qlt(Q(p.A),x)&&x.p<=400?qd(Q(p.A),x):null,
  w:(x,p)=>W_r14aero(qd(Q(p.A),x),[['the ratio is turned over',qd(x,Q(p.A))],['the share is squared, as if the aspect ratio were a span',qm(qd(Q(p.A),x),qd(Q(p.A),x))],['the saving is given, not the share',qsub(Q(1),qd(Q(p.A),x))]]),
  ln:(x,p,r)=>p.A+' ÷ '+qs(x)+' = '+r});
/* tip-vortex: a heavy aircraft's spin over a light one's, weight ratio × speed ratio × span ratio, both turned light over heavy */
nl('14·aero.spin',{cite:'the tip-vortex technique',mk:()=>pick([{v:30,V:70,b:10,B:60},{v:40,V:80,b:10,B:40},{v:30,V:60,b:12,B:36},{v:35,V:70,b:10,B:50}]),
  say:(p,x,nm)=>'a heavy aircraft weighs '+nm+' times a light one; it flies at '+p.V+' m/s with a span of '+p.B+' m, the light one at '+p.v+' m/s with a span of '+p.b+' m; the spin of tip vortices goes as the weight over the speed times the span: give how many times the light one’s own spin the heavy one leaves',
  f:(x,p)=>qpos(x)&&x.p<=2000?qm(x,Q(p.v*p.b,p.V*p.B)):null,
  w:(x,p)=>W_r14aero(qm(x,Q(p.v*p.b,p.V*p.B)),[['the weight ratio is taken alone',x],['the speed and span ratios are turned over',qm(x,Q(p.V*p.B,p.v*p.b))],['the span is left out',qm(x,Q(p.v,p.V))],['the speed is left out',qm(x,Q(p.b,p.B))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.v+'/'+p.V+' × '+p.b+'/'+p.B+' = '+r});
/* polar: the greatest lift over drag, half the square root of π e A over the fixed part */
nl('14·aero.best',{cite:'the polar technique',mk:()=>({c:pick([Q(1,25),Q(1,16),Q(1,36),Q(1,100),Q(1,49)])}),
  say:(p,x,nm)=>'a plane’s drag figure is a fixed part of '+qs(p.c)+' plus the lift figure squared over '+nm+', which is π times the span share times the aspect ratio; give its greatest lift over drag, found where the two parts are equal',
  f:(x,p)=>{ const s=RT_r14aero(qd(x,p.c)); return s?qd(s,Q(2)):null; },
  w:(x,p)=>{ const s=RT_r14aero(qd(x,p.c)), l=RT_r14aero(qm(x,p.c)); return s?W_r14aero(qd(s,Q(2)),[['the half is forgotten, the drag counted as one part only',s],['the lift figure there is given',l],['the root is forgotten',qd(qd(x,p.c),Q(4))],['the lift figure is divided by one part, not both',l?qd(l,p.c):null]]):[]; },
  ln:(x,p,r)=>'½ · √('+qs(x)+' ÷ '+qs(p.c)+') = '+r});
sd('14·aero.figs','14·aero','spans, aspect ratios and weight ratios',()=>pick([pick([10,Q(25,2),12,15,20]),pick([8,10,12,Q(25,2),16]),pick([200,100,50]),pick([16,25,36,Q(81,4),Q(49,4),9])]));
//@st
const OK_r14aero=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],watts:[-9,9],seconds:[-9,0]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r14aero=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14aero(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r14aero=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
/* thrown-air: the drag of making lift to the same plane with k times the span, or flown k times as fast: ÷ k² */
T('14·aero.span','14·aero','newtons','newtons','the thrown-air technique',
  q=>{ const c=pk([[Q(2),'span','twice'],[Q(5,4),'span','1.25 times'],[Q(3,2),'span','1.5 times'],[Q(2),'speed','twice'],[Q(5,4),'speed','1.25 times']].filter(c=>OK_r14aero(qd(q.v,qm(c[0],c[0])),'newtons'))); return c?{k:c[0],w:c[1],t:c[2]}:null; },
  p=>'that is the drag of making lift on a plane, a wing throwing down a stream of air about as wide as its span; '+(p.w==='span'?'a wing with '+p.t+' the span, same weight, area and speed,':'the same plane flown '+p.t+' as fast, same weight,')+' throws more air more gently, and that drag falls as the square of the '+p.w+': find the new drag of making lift, in newtons',
  (p,x)=>qd(x,qm(p.k,p.k)),
  (p,x)=>V_r14aero(qd(x,qm(p.k,p.k)),'newtons',[[qd(x,p.k),'the drag is taken to fall in step with the '+p.w],[qm(x,qm(p.k,p.k)),'the square is turned over'],[x,'the '+p.w+' is taken not to enter, as the area does not'],[qd(x,qm(p.k,qm(p.k,p.k))),'the '+p.w+' is cubed']]));
/* thrown-air: the drag of making lift to the power spent throwing the air down, drag × speed */
T('14·aero.power','14·aero','newtons','watts','the thrown-air technique',
  q=>{ const v=pk([30,40,50,70].filter(v=>OK_r14aero(qm(q.v,Q(v)),'watts'))); return v?{v}:null; },
  p=>'that is the drag of making lift on a plane flying at '+p.v+' m/s; that drag is the power spent throwing air down over the speed: find the power spent, in watts',
  (p,x)=>qm(x,Q(p.v)),
  (p,x)=>V_r14aero(qm(x,Q(p.v)),'watts',[[qd(x,Q(p.v)),'the drag is divided by the speed'],[qm(x,Q(p.v*p.v)),'the speed is squared'],[qm(x,Q(p.v,2)),'the speed at the wing, half the speed far behind, is used']]));
/* tip-vortex: the drag of making lift to the energy left in the tip vortices over d metres flown */
T('14·aero.vortex','14·aero','newtons','joules','the tip-vortex technique',
  q=>{ const d=pk([10,100,1000].filter(d=>OK_r14aero(qm(q.v,Q(d)),'joules'))); return d?{d}:null; },
  p=>'that is the drag of making lift on a plane, and the two spinning tubes behind its tips are left that many joules for each metre flown: find the energy left in them over '+p.d.toLocaleString('en-US')+' metres, in joules',
  (p,x)=>qm(x,Q(p.d)),
  (p,x)=>V_r14aero(qm(x,Q(p.d)),'joules',[[qd(x,Q(p.d)),'the drag is divided by the distance'],[qm(x,Q(p.d,2)),'the energy is shared between the two tubes and one is given'],[qm(x,Q(2*p.d)),'each tube is taken to carry the whole drag’s energy']]));
/* polar: at greatest lift over drag the two parts are equal, so the whole drag is twice the fixed part */
T('14·aero.equal','14·aero','newtons','newtons','the polar technique',
  q=>OK_r14aero(qm(q.v,Q(2)),'newtons')?{}:null,
  ()=>'that is the fixed part of a plane’s drag, the drag with no lift, when it flies at its greatest lift over drag; there the two parts of the drag polar are equal: find the whole drag, in newtons',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V_r14aero(qm(x,Q(2)),'newtons',[[x,'the lift-making part is forgotten'],[qm(x,Q(4)),'the slowest-sink rule, three times the other part, is used'],[qd(x,Q(2)),'the fixed part is taken as the whole and halved']]));
/* least-sink: at the slowest sink the lift-making part is three times the other, so the whole drag is four times the fixed part */
T('14·aero.sinkdrag','14·aero','newtons','newtons','the least-sink technique',
  q=>OK_r14aero(qm(q.v,Q(4)),'newtons')?{}:null,
  ()=>'that is the fixed part of a plane’s drag when it flies at its slowest sink, where the slope of the sinking speed against speed is zero and the drag of making lift is three times the fixed part: find the whole drag, in newtons',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>V_r14aero(qm(x,Q(4)),'newtons',[[qm(x,Q(3)),'only the lift-making part is given'],[qm(x,Q(2)),'the best-glide rule, two equal parts, is used'],[qm(x,Q(4,3)),'the fixed part is taken as three times the other']]));
/* least-sink: drag to sinking speed, drag × speed ÷ weight */
T('14·aero.sink','14·aero','newtons','metres a second','the least-sink technique',
  (q,c)=>{ const cs=[]; [8000,10000,12000].forEach(W=>[30,40,50].forEach(v=>{ const s=qd(qm(q.v,Q(v)),Q(W)); if(OK_r14aero(s,'metres')&&s.p/s.q<=10) cs.push({W,v}); })); return cs.length?pk(cs):null; },
  p=>'that is the whole drag of a plane weighing '+p.W.toLocaleString('en-US')+' N gliding at '+p.v+' m/s; the weight falling pays for the drag, so the weight times the sinking speed is the drag times the speed along the path: find the sinking speed, in metres a second',
  (p,x)=>qd(qm(x,Q(p.v)),Q(p.W)),
  (p,x)=>V_r14aero(qd(qm(x,Q(p.v)),Q(p.W)),'metres',[[qd(x,Q(p.W)),'the speed along the path is left out'],[qd(x,qm(Q(p.W),Q(p.v))),'the drag is divided by the speed too'],[qd(qm(x,Q(p.v*p.v)),Q(p.W)),'the speed is squared']]));
/* best-glide: height lost to distance forward, × lift over drag */
T('14·aero.glide','14·aero','metres','metres','the best-glide technique',
  q=>{ const r=pk([8,10,12,15,20,30].filter(r=>OK_r14aero(qm(q.v,Q(r)),'metres')&&q.v.p<=5000*q.v.q)); return r?{r}:null; },
  p=>'that is the height a plane has when its engine stops over flat ground, and its greatest lift over drag is '+p.r+'; a steady glide goes forward the lift over the drag times the height it loses: find the farthest distance forward, in metres',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V_r14aero(qm(x,Q(p.r)),'metres',[[qd(x,Q(p.r)),'the height is divided by the ratio'],[qm(x,Q(p.r,2)),'the ratio is halved, as if it were drag over lift twice'],[qa(x,Q(p.r)),'the ratio is added to the height']]));
/* best-glide: the best-glide speed at one weight to the speed at another, × the square root of the weight ratio */
T('14·aero.gspeed','14·aero','metres a second','metres a second','the best-glide technique',
  q=>{ const sp=q.v.p/q.v.q; if(sp<10||sp>150) return null; const c=pk([[Q(64,100),Q(4,5),'0.64 times'],[Q(81,100),Q(9,10),'0.81 times'],[Q(121,100),Q(11,10),'1.21 times'],[Q(144,100),Q(6,5),'1.44 times'],[Q(9,16),Q(3,4),'9/16 of']].filter(c=>OK_r14aero(qm(q.v,c[1]),'metres'))); return c?{w:c[0],s:c[1],t:c[2]}:null; },
  p=>'that is a plane’s best-glide speed, and it is loaded to '+p.t+' its weight; the best lift over drag stays the same, at the same lift figure, so the speed goes as the square root of the weight: find the new best-glide speed, in metres a second',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r14aero(qm(x,p.s),'metres',[[qm(x,p.w),'the speed is taken to go as the weight'],[qd(x,p.s),'the square root is turned over'],[x,'the weight is taken not to change the speed, as it does not change the ratio']]));
//@src
S('14·aero.s_height','14·aero','metres','height when an engine stops',()=>{ const n=pk([500,800,1000,1200,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+'’s engine stops over flat ground near '+AT()+' at a height of '+n.toLocaleString('en-US')+' m.'}; });
S('14·aero.s_drag','14·aero','newtons','the drag of making lift',()=>{ const n=pk([200,250,300,320,400]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' a small plane’s drag of making lift in cruise: '+n+' N.'}; });
