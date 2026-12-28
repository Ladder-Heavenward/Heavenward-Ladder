/* 14·aero2 How Does a Propeller Pull? (aircraft, rung 14). Techniques: disc-limit, twist, blade-slice, tip, fixed-pitch, governor.
   Numbers only from the page: the useful share 2 over one plus jet speed over flying speed (0.92), and 2 over one plus the square root
   of one plus the thrust load; advance per turn V ÷ n (50 m/s at 40 turns a second, 1.25 m); set pitch 1.5 m, face over path 1.2;
   felt speed the square root of the flying speed squared plus the turning speed squared (Pythagoras); sound at about 340 m/s;
   a piston engine's 40 to 45 turns a second; full-throttle power in proportion to the turn rate (2150 and 2350 turns a minute).
   Flying speeds, turn rates, rated powers and pitches other than the page's are cases.
   No link: the governor technique works by feedback on the turn rate and its fall states are choices, with no amount to carry;
   the disc's standing thrust needs a cube root, and the tip's largest disc needs π, so neither leaves an exact answer. */
//@nl
const W_r14aero2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const RT_r14aero2=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* disc-limit: the useful share from the jet speed over the flying speed, 2 ÷ (1 + ratio) */
nl('14·aero2.eta',{cite:'the disc-limit technique',mk:()=>({}),
  say:(p,x,nm)=>'a propeller treated as a disc throws its jet back at '+nm+' times the flying speed; give the most its useful share can be, 2 over one plus that ratio',
  f:x=>qpos(x)&&qlt(Q(1),x)&&x.p<=200?qd(Q(2),qa(Q(1),x)):null,
  w:x=>W_r14aero2(qd(Q(2),qa(Q(1),x)),[['the share is taken as the flying speed over the jet speed',qd(Q(1),x)],['the share is turned over',qd(qa(Q(1),x),Q(2))],['the 1 is left out',qd(Q(2),x)],['the 2 is left out',qd(Q(1),qa(Q(1),x))]]),
  ln:(x,p,r)=>'2 ÷ (1 + '+qs(x)+') = '+r});
/* disc-limit: the useful share from the thrust load, 2 ÷ (1 + √(1 + load)) */
nl('14·aero2.load',{cite:'the disc-limit technique',mk:()=>({}),
  say:(p,x,nm)=>'a propeller’s thrust load, its thrust over the push of the oncoming air on its disc, is '+nm+'; give the ceiling on its useful share, 2 over one plus the square root of one plus the thrust load',
  f:x=>{ if(!qpos(x)) return null; const s=RT_r14aero2(qa(Q(1),x)); return s?qd(Q(2),qa(Q(1),s)):null; },
  w:x=>{ const s=RT_r14aero2(qa(Q(1),x)); return s?W_r14aero2(qd(Q(2),qa(Q(1),s)),[['the square root is forgotten',qd(Q(2),qa(Q(2),x))],['the 1 under the root is left out',RT_r14aero2(x)?qd(Q(2),qa(Q(1),RT_r14aero2(x))):null],['the share is taken as 1 over the root',qd(Q(1),s)],['the jet’s speed ratio is given, not the share',s]]):[]; },
  ln:(x,p,r)=>'2 ÷ (1 + √(1 + '+qs(x)+')) = '+r});
/* twist: a slice's face over its path, the set pitch over the advance per turn */
nl('14·aero2.bite',{cite:'the twist technique',mk:()=>({a:pick([Q(5,4),Q(2),Q(3,2),Q(5,6)])}),
  say:(p,x,nm)=>'a blade has one set pitch of '+nm+' metres, and the plane goes forward '+qs(p.a)+' metres a turn; every slice’s face and path both fall as one over the radius, so give the face’s rise over the path’s at any slice',
  f:(x,p)=>qpos(x)&&x.p<=60?qd(x,p.a):null,
  w:(x,p)=>W_r14aero2(qd(x,p.a),[['the ratio is turned over',qd(p.a,x)],['the advance is taken off the pitch',qpos(qsub(x,p.a))?qsub(x,p.a):null],['the pitch and the advance are multiplied',qm(x,p.a)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.a)+' = '+r});
/* tip: the tips' share of the speed of sound to the fastest they may meet the air, share × 340 m/s */
nl('14·aero2.tip',{cite:'the tip technique',mk:()=>({}),
  say:(p,x,nm)=>'a propeller’s tips are to meet the air at no more than '+nm+' of the speed of sound, which runs at about 340 metres a second; give the fastest they may meet the air, in metres a second',
  f:x=>qpos(x)&&!qlt(Q(1),x)&&qlt(Q(1,4),x)?qm(x,Q(340)):null,
  w:x=>W_r14aero2(qm(x,Q(340)),[['the share is divided into the speed of sound',qd(Q(340),x)],['sound is taken as 300',qm(x,Q(300))],['the share is taken off sound’s speed',qm(qsub(Q(1),x),Q(340))],['the speed of sound is taken whole',Q(340)]]),
  ln:(x,p,r)=>qs(x)+' × 340 = '+r});
sd('14·aero2.figs','14·aero2','speed ratios, thrust loads, pitches and tip speeds',()=>pick([pick([Q(6,5),Q(7,5),Q(3,2),2,3]),pick([3,8,15,24,Q(5,4),Q(9,16),Q(11,25)]),pick([Q(3,2),2,Q(5,2),Q(6,5)]),pick([Q(17,20),Q(1,2),Q(3,4),Q(7,10),Q(4,5)])]));
//@st
const OK_r14aero2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],watts:[-9,9],seconds:[-9,0]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r14aero2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14aero2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const RS_r14aero2=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* twist: the flying speed to the advance per turn, V ÷ n turns a second */
T('14·aero2.adv','14·aero2','metres a second','metres','the twist technique',
  q=>{ const f=q.v.p/q.v.q; if(f<10||f>120) return null; const n=pk([30,40,45,50].filter(n=>OK_r14aero2(qd(q.v,Q(n)),'metres'))); return n?{n}:null; },
  p=>'that is a plane’s flying speed, and its propeller turns '+p.n+' times a second; in one turn a slice of blade goes once round and the plane moves on its advance per turn, the speed over the turns a second: find the advance per turn, in metres',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r14aero2(qd(x,Q(p.n)),'metres',[[qm(x,Q(p.n)),'the speed is multiplied by the turns'],[qd(x,Q(60*p.n)),'the turns a second are taken as a minute’s'],[qd(x,Q(2*p.n)),'the two blades are each counted as a turn']]));
/* blade-slice: a slice's turning speed to the speed of the air it feels, √(V² + u²), flying speed V */
T('14·aero2.felt','14·aero2','metres a second','metres a second','the blade-slice technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<10||q.v.p>400) return null; const V=pk(Array.from({length:101},(_,i)=>i+20).filter(V=>{ const s=RS_r14aero2(Q(q.v.p*q.v.p+V*V)); return s&&s.q===1&&OK_r14aero2(s,'metres'); })); return V?{V}:null; },
  p=>'that is how fast a slice of propeller blade moves round, and the plane flies at '+p.V+' m/s; the two speeds meet square to each other, so the air the slice feels comes at the long side of that right triangle: find it, in metres a second',
  (p,x)=>RS_r14aero2(Q(x.p*x.p+p.V*p.V)),
  (p,x)=>{ const r=RS_r14aero2(Q(x.p*x.p+p.V*p.V)); return V_r14aero2(r,'metres',[[qa(x,Q(p.V)),'the two speeds are added, not squared and rooted'],[x,'the flying speed is forgotten'],[x.p>p.V?Q(x.p-p.V):null,'the flying speed is taken off the turning speed'],[Q(x.p*x.p+p.V*p.V),'the root is forgotten']]); });
/* fixed-pitch: the turn rate a fixed blade lets the engine reach to the power it gives, P × turns ÷ rated turns */
T('14·aero2.fixed','14·aero2','turns a minute','kilowatts','the fixed-pitch technique',
  q=>{ const f=q.v.p/q.v.q; if(f<500||f>3600) return null; const c=pk([[120,2400],[100,2500],[90,2700],[150,3000],[80,2000],[60,1200],[180,3600]].filter(([P,R])=>f<=R&&OK_r14aero2(qm(q.v,Q(P,R)),'kilowatts'))); return c?{P:c[0],R:c[1]}:null; },
  p=>'that is the turn rate a fixed-pitch propeller lets an engine reach at full throttle; the engine gives '+p.P+' kW at its full '+p.R.toLocaleString('en-US')+' turns a minute, and its power is in proportion to its turn rate: find the power it gives, in kilowatts',
  (p,x)=>qm(x,Q(p.P,p.R)),
  (p,x)=>V_r14aero2(qm(x,Q(p.P,p.R)),'kilowatts',[[Q(p.P),'full power is taken at any turn rate'],[qd(Q(p.P*p.R),x),'the turn rates’ ratio is turned over'],[qm(x,Q(p.P,p.R*60)),'the turns a minute are taken as a second’s']]));
//@src
S('14·aero2.s_speed','14·aero2','metres a second','a plane’s cruise',()=>{ const n=pk([40,45,50,60,80]), w=pk(WHO); return {v:Q(n),story:w+' flies a light plane in cruise near '+AT()+' at '+n+' metres a second.'}; });
S('14·aero2.s_turns','14·aero2','turns a minute','an engine held at the runway start',()=>{ const n=pk([2150,2350,2200,2400]), w=pk(WHO); return {v:Q(n),story:w+' holds a plane at the start of the runway at '+AT()+' with full throttle: the engine turns '+n.toLocaleString('en-US')+' times a minute.'}; });
