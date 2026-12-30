/* 29·mech4 How Is a Wing Shaped for Speed? (mechanical, rung 29). Techniques: loop, four-digit, lifting-line, squeeze-and-sweep,
   hinge, reversal, leaving, seam.
   Numbers from the page: push centre = −c_m/c_l (0.108/0.44 ≈ 0.25); 2412 is camber 2%, at 40%, thickness 12%; elliptic spread
   w = Γ₀/(2b); lift share scaled by 1/√(1 − M²) (Mach 0.6 gives 1/0.8); C_h = b₁α + b₂δ + b₃δ_t with −0.003, −0.005, −0.008 a degree,
   H = q S c C_h (2205 Pa, 3 m², 0.5 m, 0.019 giving 63 N m); a roll strip keeps 1 − q/q_R, q_R = 20,000 Pa; drag figure 0.5 smooth and
   about 0.25 dimpled times the speed pressure times the area; a cricket ball of 0.16 kg drifts ½at². Other speeds, spans, hinge figures
   and section digits are made-up cases.
   No link: the least drag of making lift, 2L²/(ρV²πb²), and the sweep rule with cos 30° bring in π and roots. */
//@nl
const F_r29mech4=a=>a.p/a.q;
const W_r29mech4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r29mech4=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* squeeze-and-sweep: near sound every pressure figure grows by 1/√(1 − M²); M = 0.6 gives 5/4, M = 0.8 gives 5/3 */
nl('29·mech4.mach',{cite:'the squeeze-and-sweep technique',mk:()=>pick([{m:'0.6',k:Q(5,4),r:'0.8'},{m:'0.8',k:Q(5,3),r:'0.6'}]),
  say:(p,x,nm)=>'an unswept wing section has a lift share of '+nm+' at low speed; give its lift share at Mach '+p.m+' at the same angle, every pressure figure growing by 1/√(1 − M²)',
  f:(x,p)=>x.p>0?G_r29mech4(qm(x,p.k)):null,
  w:(x,p)=>W_r29mech4(qm(x,p.k),[['the share is multiplied by √(1 − M²), not divided',qd(x,p.k)],['the root is left off, 1/(1 − M²)',qm(x,qm(p.k,p.k))],['the share is taken to stay as it was',x],['the share is divided by M',p.m==='0.6'?qm(x,Q(5,3)):qm(x,Q(5,4))]]),
  ln:(x,p,r)=>qs(x)+' ÷ √(1 − '+p.m+'²) = '+qs(x)+' ÷ '+p.r+' = '+r});
/* loop: the push centre, as a share of the chord, is minus the turning figure about the front edge over the lift share */
nl('29·mech4.centre',{cite:'the loop technique',mk:()=>pick([{c:Q(1,10),cs:'−0.1'},{c:Q(1,8),cs:'−0.125'},{c:Q(1,5),cs:'−0.2'},{c:Q(1,4),cs:'−0.25'}]),
  say:(p,x,nm)=>'a section’s pressure loop has area '+nm+', its lift share, and its turning figure about the front edge is '+p.cs+'; give where the push centre sits, as a share of the chord from the front edge',
  f:(x,p)=>x.p>0&&F_r29mech4(p.c)<F_r29mech4(x)?G_r29mech4(qd(p.c,x)):null,
  w:(x,p)=>W_r29mech4(qd(p.c,x),[['the ratio is turned over',qd(x,p.c)],['the two are multiplied',qm(x,p.c)],['the push centre is taken at the quarter chord whatever the loop',Q(1,4)],['the push centre is measured from the back edge',qa(Q(1),qn(qd(p.c,x)))]]),
  ln:(x,p,r)=>'push centre = −c_m/c_l = '+qs(p.c)+' ÷ '+qs(x)+' = '+r});
/* reversal: a roll strip keeps 1 − q/q_R of its effect */
nl('29·mech4.reverse',{cite:'the reversal technique',mk:()=>({r:pick([20,24,30,36])}),
  say:(p,x,nm)=>'a flexible wing’s roll strip works backwards at a speed pressure of '+p.r+' kilopascals; give the share of its effect it keeps at a speed pressure of '+nm+' kilopascals',
  f:(x,p)=>x.p>0&&F_r29mech4(x)<p.r?G_r29mech4(qa(Q(1),qn(qd(x,Q(p.r))))):null,
  w:(x,p)=>W_r29mech4(qa(Q(1),qn(qd(x,Q(p.r)))),[['the share lost is given, q/q_R',qd(x,Q(p.r))],['the strip is taken to keep all its effect',Q(1)],['the ratio is turned over',qd(Q(p.r),x)]]),
  ln:(x,p,r)=>'1 − q/q_R = 1 − '+qs(x)+'/'+p.r+' = '+r});
/* hinge: the tab angle that brings the hinge figure to 0, δ_t = (5δ − 3α)/8 for a strip δ degrees up */
nl('29·mech4.tab',{cite:'the hinge technique',mk:()=>({a:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a tailplane meets the air at '+p.a+'° with its strip '+nm+'° up; the hinge figure grows by −0.003 a degree of the tailplane’s angle, −0.005 a degree of the strip’s, counted down, and −0.008 a degree of the tab’s; give the tab angle down, in degrees, that brings the hinge figure to 0',
  f:(x,p)=>{ const v=qd(qa(qm(x,Q(5)),Q(-3*p.a)),Q(8)); return x.p>0&&v.p>0?G_r29mech4(v):null; },
  w:(x,p)=>W_r29mech4(qd(qa(qm(x,Q(5)),Q(-3*p.a)),Q(8)),[['the tab’s slope is taken as the strip’s, −0.005',qd(qa(qm(x,Q(5)),Q(-3*p.a)),Q(5))],['the tailplane’s angle is left out',qd(qm(x,Q(5)),Q(8))],['the tab is set equal and opposite to the strip',x],['the tailplane’s part is added, not taken off',qd(qa(qm(x,Q(5)),Q(3*p.a)),Q(8))]]),
  ln:(x,p,r)=>'δ_t = (5 · '+qs(x)+' − 3 · '+p.a+') ÷ 8 = '+r});
sd('29·mech4.figures','29·mech4','lift shares, speed pressures and strip angles',()=>pick([Q(1,2),Q(2,5),Q(3,5),Q(4,5),1,5,6,10,12]));
//@st
const S4_r29mech4=v=>{ const f=qf(v); return f>0&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const V_r29mech4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* four-digit: millimetres of chord to the thickness the last two digits give */
T('29·mech4.thick','29·mech4','millimetres','millimetres','the four-digit technique',
  q=>{ const d=pk([['2412',12],['0012',12],['4415',15],['2418',18],['0009',9],['4424',24]].filter(([n,t])=>{ const v=qm(q.v,Q(t,100)); return nice(v)&&S4_r29mech4(v)&&qf(q.v)>=100&&qf(q.v)<=5000; })); return d?{n:d[0],t:d[1]}:null; },
  p=>'that is the chord of a wing section ordered by the four digits '+p.n+': the first is the most camber, the second where it sits, and the last two the thickness, each a share of the chord in hundredths: find the section’s greatest thickness in millimetres',
  (p,x)=>qm(x,Q(p.t,100)),
  (p,x)=>V_r29mech4(qm(x,Q(p.t,100)),[[qm(x,Q(+p.n[0],100)),'the first digit, the camber, is read as the thickness'],[qm(x,Q(p.t,200)),'the half-thickness on one side of the middle line is given'],[qm(x,Q(p.t,10)),'the two digits are read as tenths of the chord']]));
/* lifting-line: circulation at the middle of an elliptic spread to the downwash, w = Γ₀/(2b) */
T('29·mech4.down','29·mech4','square metres a second round the loop','metres a second','the lifting-line technique',
  q=>{ const b=pk([8,10,12,15,20,30].filter(b=>{ const v=qd(q.v,Q(2*b)); return nice(v)&&S4_r29mech4(v)&&qf(v)<=20; })); return b?{b}:null; },
  p=>'that is the circulation at the middle of a wing of span '+p.b+' m whose circulation falls off along the span as a half ellipse; the trailing swirls then push the air down by the same w = Γ₀/(2b) everywhere: find that downwash in metres a second',
  (p,x)=>qd(x,Q(2*p.b)),
  (p,x)=>V_r29mech4(qd(x,Q(2*p.b)),[[qd(x,Q(p.b)),'the 2 is left out'],[qm(x,Q(2*p.b)),'the circulation is multiplied by twice the span'],[qd(x,Q(4*p.b)),'the half span is doubled again']]));
/* hinge: kilopascals of speed pressure to the turning push a pilot must hold, H = q S c C_h */
T('29·mech4.hinge','29·mech4','kilopascals','newton metres of turning push','the hinge technique',
  q=>{ const cs=[[3,Q(1,2),Q(1,50),'0.02','0.5'],[2,Q(1,2),Q(1,50),'0.02','0.5'],[4,Q(1,2),Q(1,100),'0.01','0.5'],[3,Q(2,5),Q(1,40),'0.025','0.4']].filter(([S,c,h])=>{ const v=qm(q.v,qm(qm(Q(1000*S),c),h)); return qf(q.v)<=20&&nice(v)&&S4_r29mech4(v); }); const c=pk(cs); return c?{S:c[0],c:c[1],h:c[2],hs:c[3],cs:c[4]}:null; },
  p=>'that is the speed pressure on a tailplane whose hinged strip has area '+p.S+' square metres and chord '+p.cs+' m, with a hinge figure of '+p.hs+'; the air turns the strip about its hinge with q times area times chord times the hinge figure: find the turning push the pilot must hold, in newton metres',
  (p,x)=>qm(x,qm(qm(Q(1000*p.S),p.c),p.h)),
  (p,x)=>{ const r=qm(x,qm(qm(Q(1000*p.S),p.c),p.h)); return V_r29mech4(r,[[qd(r,Q(1000)),'the kilopascals are not turned into pascals'],[qd(r,p.c),'the chord is left out'],[qm(r,p.c),'the chord is counted twice']]); });
/* leaving: newtons of speed pressure times a ball's area to its drag, times the drag figure */
T('29·mech4.drag','29·mech4','newtons','newtons','the leaving technique',
  (q,c)=>{ const k=pk([['smooth, below the fall in drag, where its rubbing layer leaves early behind a wide wake',Q(1,2),'0.5'],['dimpled, so its layer churns early and holds on further round',Q(1,4),'about 0.25']].filter(([s,k])=>{ const v=qm(q.v,k); return qf(q.v)<=200&&nice(v)&&S4_r29mech4(v); })); return k?{s:k[0],k:k[1],ks:k[2]}:null; },
  p=>'that is the speed pressure times the area a ball shows the air; the ball is '+p.s+', with a drag figure of '+p.ks+': find the drag in newtons',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r29mech4(qm(x,p.k),[[x,'the drag figure is left out'],[qm(x,Q(1,10)),'the low figure of 0.1, for a layer churned before it leaves, is used'],[qm(x,qm(p.k,Q(2))),'the drag figure is doubled, as if the speed pressure lacked its ½']]));
/* seam: newtons of side push on a 0.16 kg cricket ball to its sideways speeding up */
T('29·mech4.swing','29·mech4','newtons','metres a second gained each second','the seam technique',
  q=>{ const v=qm(q.v,Q(25,4)); return qf(q.v)<=5&&nice(v)&&S4_r29mech4(v)?{}:null; },
  ()=>'that is the side push on a cricket ball of 0.16 kg whose seam trips the rubbing layer on one side: find how fast it gains sideways speed, in metres a second gained each second',
  (p,x)=>qm(x,Q(25,4)),
  (p,x)=>V_r29mech4(qm(x,Q(25,4)),[[qm(x,Q(4,25)),'the push is multiplied by the mass'],[qm(x,Q(5,8)),'the ball is taken as 1.6 kg'],[x,'the mass is left out']]));
/* seam, read on: sideways speeding up to the drift over a flight of t seconds, ½at² */
T('29·mech4.drift','29·mech4','metres a second gained each second','metres','the seam technique',
  (q,c)=>{ const t=pk([[Q(1,2),'½'],[Q(1),'1'],[Q(3,4),'¾'],[Q(3,2),'1½'],[Q(2),'2']].filter(([t])=>{ const v=qm(q.v,qm(qm(t,t),Q(1,2))); return qf(q.v)<=50&&nice(v)&&S4_r29mech4(v); })); return t?{t:t[0],ts:t[1]}:null; },
  p=>'that is how fast a swinging ball gains sideways speed; it flies for '+p.ts+' s, and starting with no sideways speed the drift is ½at²: find the drift in metres',
  (p,x)=>qm(x,qm(qm(p.t,p.t),Q(1,2))),
  (p,x)=>V_r29mech4(qm(x,qm(qm(p.t,p.t),Q(1,2))),[[qm(x,qm(p.t,p.t)),'the ½ is left out'],[qm(x,qm(p.t,Q(1,2))),'the time is not squared'],[qm(x,p.t),'the speeding up times the time is given, a speed, not a drift']]));
//@src
S('29·mech4.s_circ','29·mech4','square metres a second round the loop','a wing’s circulation',()=>{ const n=pk([40,60,80,120,150]), w=pk(WHO); return {v:Q(n),story:w+' works out the circulation at the middle of a glider’s wing at '+AT()+': '+n+' square metres a second.'}; });
S('29·mech4.s_chord','29·mech4','millimetres','a wing section on a drawing',()=>{ const n=pk([500,800,1000,1200,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' draws a wing section at '+AT()+': its chord is '+n.toLocaleString('en-US')+' millimetres.'}; });
S('29·mech4.s_ball','29·mech4','newtons','a cricket ball swinging',()=>{ const n=pk([[Q(1,2),'0.5 newtons'],[Q(2,5),'0.4 newtons'],[Q(4,5),'0.8 newtons'],[Q(1),'1 newton']]), w=pk(WHO); return {v:n[0],story:w+' measures the side push on a cricket ball with its seam turned in a wind tunnel at '+AT()+': '+n[1]+'.'}; });
