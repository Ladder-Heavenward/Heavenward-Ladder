/* 13·elec How Is a Circuit Board Made and Soldered? (electrical engineering, rung 13). Techniques: strip, etch, paste, placing, curve,
   melting, through-hole. Numbers only from the page: wire wrap needs one wire fewer than its posts; copper 0.035 mm thick at 8.96 grams a
   cubic centimetre, a board 100 mm by 80 mm with four fifths etched; hole area over wall area at least about two thirds (1.0 by 0.6 by
   0.12, 0.25 square in 0.12 and 0.08 sheets); 400 parts at 20,000 an hour plus 8 s, 3600 ÷ 80 = 45 boards an hour; oven pieces 25 to 150
   in 100 s and so on, rise at most 3 and fall at most 6 degrees a second; melting at 217, peak 245, up at 1 a second, hold 20 s, down at
   2, 62 s melted; 4.4 m oven over a 5.9-minute curve; a wave 50 mm long at 20 mm a second, 2.5 s. Other boards, rates, slopes and
   lengths are cases.
   No link: the strip technique's cuts and links depend on a layout, not on an amount (its wire-wrap count is linked). */
//@nl
const DZn_r13elec=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
const W3_r13elec=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* strip: a net of n posts wired post to post in a chain needs n − 1 wires */
nl('13·elec.wrap',{cite:'the strip technique',mk:()=>({}),
  say:(p,x,nm)=>'a net of '+nm+' posts is wired by wire wrap, a thin wire wound round one post and run to the next, post to post in a chain; give the wires it needs',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=500?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r13elec(Q(n-1),[['one wire is counted for each post',n],['every pair of posts is joined',n*(n-1)/2],['the chain is closed back to the first post',n],['each wire is counted at both its ends',2*(n-1)],['a wire is added at each end of the chain',n+1]]); },
  ln:(x,p,r)=>qs(x)+' − 1 = '+r});
/* paste: a square hole of side a in a sheet t thick has area a² and wall area 4at, so the ratio is a ÷ 4t */
nl('13·elec.ratio',{cite:'the paste technique',mk:()=>({t:pick([Q(1,10),Q(1,8),Q(3,25),Q(1,5),Q(3,20)])}),
  say:(p,x,nm)=>'a paste sheet '+DZn_r13elec(p.t)+' mm thick has a square hole '+nm+' mm on a side; give the hole’s area over its wall area, the walls being its four sides each as deep as the sheet',
  f:(x,p)=>qpos(x)&&qlt(x,Q(5))?qd(x,qm(Q(4),p.t)):null,
  w:(x,p)=>W3_r13elec(qd(x,qm(Q(4),p.t)),[['only one wall is counted',qd(x,p.t)],['two walls are counted, not four',qd(x,qm(Q(2),p.t))],['the ratio is turned over',qd(qm(Q(4),p.t),x)],['the side is used for the area, not its square',qd(Q(1),qm(Q(4),p.t))]]),
  ln:(x,p,r)=>qs(x)+'² ÷ (4 × '+qs(x)+' × '+DZn_r13elec(p.t)+') = '+r});
/* curve: the slope of one linear piece of an oven curve, its rise over its time */
nl('13·elec.slope',{cite:'the curve technique',mk:()=>({d:pick([10,20,25,40,50,60,100])}),
  say:(p,x,nm)=>'one straight piece of an oven curve, planned as linear pieces end to end, changes the board’s temperature by '+nm+' degrees in '+p.d+' seconds; give its slope, the rate in degrees a second, to check against the parts’ limits',
  f:(x,p)=>{ const T=wh(x); return T&&T>=2&&T<=300?Q(T,p.d):null; },
  w:(x,p)=>{ const T=wh(x); return W3_r13elec(Q(T,p.d),[['the slope is turned over',Q(p.d,T)],['the change is multiplied by the time',T*p.d],['the change is given, not the rate',T],['the time is taken in minutes',Q(60*T,p.d)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.d+' = '+r});
/* placing: a line runs at the pace of its slowest step, 3600 seconds an hour over the slowest step's seconds a board */
nl('13·elec.pace',{cite:'the placing technique',mk:()=>({}),
  say:(p,x,nm)=>'the slowest step of a board line takes '+nm+' seconds a board, and the printer, placer and oven work side by side; give the boards the line makes in an hour',
  f:x=>{ const s=wh(x); return s&&s>=10&&s<=720&&3600%s===0?Q(3600/s):null; },
  w:x=>{ const s=wh(x); return W3_r13elec(Q(3600/s),[['a minute’s 60 seconds are used for the hour',Q(60,s)],['the steps’ times are added, as if they ran one after another',Q(1800,s)],['an hour is taken as 1,000 seconds',Q(1000,s)],['the hour is taken as 100 minutes',Q(6000,s)]]); },
  ln:(x,p,r)=>'3600 ÷ '+qs(x)+' = '+r});
sd('13·elec.counts','13·elec','posts, temperatures and seconds a board',()=>pick([pick([3,4,5,6,8,10,12]),pick([150,190,200,217,245,250]),pick([40,45,60,72,80,90,120])]));
//@st
const DZ_r13elec=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
const SI_r13elec=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13elec=(v,u)=>u?SI_r13elec(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13elec=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13elec(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r13elec=[0,-6,3], S_r13elec=[0,-9,0], M_r13elec=[0,-9,3], sub_r13elec=(a,b)=>qa(a,qn(b));
/* etch: a board's area to the copper dissolved, area × share etched × 0.0035 cm × 8.96 g a cubic centimetre */
const K_r13elec=Q(196,6250); /* 0.0035 × 8.96 grams a square centimetre of copper */
T('13·elec.etch','13·elec','square centimetres','grams','the etch technique',
  q=>{ const s=pk([[Q(4,5),'a fifth'],[Q(7,10),'three tenths'],[Q(1,2),'half'],[Q(1,4),'three quarters, a pour keeping most of the rest'],[Q(3,5),'two fifths'],[Q(2,5),'three fifths, with a pour'],[Q(3,10),'seven tenths, with a pour'],[Q(1,5),'four fifths, with a pour'],[Q(3,4),'a quarter']].filter(s=>qf(q.v)<=2000&&OK_r13elec(qm(q.v,qm(s[0],K_r13elec)),G_r13elec))); return s?{s:s[0],t:s[1]}:null; },
  p=>'that is the area of a board covered on one side with copper 0.035 mm thick, and its tracks keep '+p.t+' of it, so the rest is etched away; copper weighs 8.96 grams a cubic centimetre: find the copper dissolved, in grams',
  (p,x)=>qm(x,qm(p.s,K_r13elec)),
  (p,x)=>V3_r13elec(qm(x,qm(p.s,K_r13elec)),[[qm(x,K_r13elec),'the copper kept as tracks is counted as dissolved too'],[qm(x,qm(sub_r13elec(Q(1),p.s),K_r13elec)),'the copper kept is given, not the copper etched'],[qm(x,qm(p.s,qm(K_r13elec,Q(10)))),'0.035 mm is taken as 0.035 cm'],[qm(x,qm(p.s,Q(7,2000))),'the 8.96 grams a cubic centimetre are left out']],G_r13elec));
/* placing: a board's parts to the placer's time on it, the count over the rate plus the load time */
const F_r13elec_place=(p,x)=>qa(qm(x,Q(3600,p.R)),Q(p.L));
T('13·elec.place','13·elec','parts','seconds','the placing technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<10) return null; const cs=[]; [20000,18000,24000,12000,36000,30000].forEach(R=>[8,10,12,6].forEach(L=>{ const p={R,L}; if(OK_r13elec(F_r13elec_place(p,q.v),S_r13elec)) cs.push(p); })); return cs.length?pk(cs):null; },
  p=>'that is the count of surface parts on one board, set down by a placing machine that places '+p.R.toLocaleString('en-US')+' parts an hour, and loading the board in and out takes another '+p.L+' seconds: find the machine’s time on a board, in seconds',
  F_r13elec_place,
  (p,x)=>V3_r13elec(F_r13elec_place(p,x),[[qm(x,Q(3600,p.R)),'the loading time is left out'],[qa(qm(x,Q(60,p.R)),Q(p.L)),'the rate is read as parts a minute'],[qa(qm(x,Q(3600,p.R)),Q(p.L*2)),'the load is counted once in and once out'],[qm(x,Q(p.R,3600)),'the rate is multiplied, not divided']],S_r13elec));
/* curve: a reflow oven's length to its belt speed, the length over the curve's minutes */
T('13·elec.belt','13·elec','metres','metres a minute','the curve technique',
  q=>{ const m=pk([Q(4),Q(5),Q(6),Q(11,2),Q(9,2)].filter(m=>qf(q.v)<=12&&OK_r13elec(qd(q.v,m),M_r13elec))); return m?{m}:null; },
  p=>'that is the length of a reflow oven’s tunnel, and the planned curve takes '+DZ_r13elec(p.m)+' minutes from entry to exit, a board crossing the tunnel in its length over the belt’s speed: find the belt speed, in metres a minute',
  (p,x)=>qd(x,p.m),
  (p,x)=>V3_r13elec(qd(x,p.m),[[qm(x,p.m),'the length is multiplied by the minutes'],[qd(p.m,x),'the minutes are divided by the length'],[qd(x,qm(p.m,Q(60))),'the minutes are turned into seconds']],M_r13elec));
/* through-hole: a wave's contact length to each joint's contact time, the length over the belt speed */
T('13·elec.wave','13·elec','millimetres','seconds','the through-hole technique',
  q=>{ const v=pk([20,15,25,10,40].filter(v=>qf(q.v)<=200&&OK_r13elec(qd(q.v,Q(v)),S_r13elec))); return v?{v}:null; },
  p=>'that is how far a board is in touch with a standing wave of molten solder as it rides over it, the belt carrying it at '+p.v+' mm a second: find each joint’s time on the wave, in seconds',
  (p,x)=>qd(x,Q(p.v)),
  (p,x)=>V3_r13elec(qd(x,Q(p.v)),[[qm(x,Q(p.v)),'the length is multiplied by the speed'],[qd(Q(p.v),x),'the speed is divided by the length'],[qd(x,Q(2*p.v)),'the joint is taken to touch for half the length']],S_r13elec));
/* melting: an oven curve's peak to the time above melting, up through 217, a hold, and down through 217 */
const F_r13elec_melt=(p,x)=>qa(qa(qd(x,p.a),Q(p.h)),qd(x,p.b));
T('13·elec.melt','13·elec','degrees','seconds','the melting technique',
  (q,c)=>{ if(!(qf(q.v)>=2&&qf(q.v)<=33)) return null; const cs=[]; [Q(1),Q(1,2),Q(2),Q(3,2)].forEach(a=>[Q(2),Q(3),Q(4),Q(1)].forEach(b=>[20,10,15,30].forEach(h=>{ const p={a,b,h}; if(OK_r13elec(F_r13elec_melt(p,q.v),S_r13elec)) cs.push(p); }))); return cs.length?pk(cs):null; },
  p=>'that is how far the peak of an oven curve rises above its paste’s melting temperature, 217 degrees; the curve climbs through 217 to the peak at '+DZ_r13elec(p.a)+' degree'+(qe(p.a,Q(1))?'':'s')+' a second, holds it '+p.h+' seconds, then cools at '+DZ_r13elec(p.b)+' degree'+(qe(p.b,Q(1))?'':'s')+' a second, each piece a straight line: find the time the joints spend melted, in seconds',
  F_r13elec_melt,
  (p,x)=>{ const g=x; return V3_r13elec(F_r13elec_melt(p,x),[[qa(qd(g,p.a),qd(g,p.b)),'the hold at the peak is left out'],[qa(qd(g,p.a),Q(p.h)),'the time cooling down to 217 is left out'],[qa(qa(qm(g,p.a),Q(p.h)),qm(g,p.b)),'the rise above melting is multiplied by the slopes, not divided'],[qa(qa(qd(Q(217),p.a),Q(p.h)),qd(Q(217),p.b)),'the whole 217 degrees is used, not the rise above it'],[Q(p.h),'only the hold at the peak is counted']],S_r13elec); });
//@src
S('13·elec.s_board','13·elec','parts','parts on a board',()=>{ const n=pk([100,200,300,400,500,600,800]), w=pk(WHO); return {v:Q(n),story:w+' counts the surface parts on a charger’s board at '+AT()+': '+n+'.'}; });
S('13·elec.s_peak','13·elec','degrees','an oven curve’s peak over the melt',()=>{ const n=pk([18,20,24,28,30,32]), w=pk(WHO); return {v:Q(n),story:w+' plans a reflow oven’s curve at '+AT()+' for a paste that melts at 217 °C: its peak is '+(217+n)+' °C, '+n+' degrees above the melt.'}; });
S('13·elec.s_lamp','13·elec','square centimetres','a small lamp board',()=>{ const n=pk([16,20,24,30,40]), w=pk(WHO); return {v:Q(n),story:w+' lays out a small lamp on a copper-clad board at '+AT()+': the board is '+n+' square centimetres.'}; });
S('13·elec.s_copper','13·elec','square centimetres','a copper board to etch',()=>{ const n=pk([10,20,25,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' cuts a piece of copper board to etch at '+AT()+': '+n+' square centimetres.'}; });
