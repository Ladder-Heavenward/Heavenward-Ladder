/* 17·mech3 How Much Push Does a Pipe or a Network Need? (mechanical, rung 17). Techniques: head, pipe-friction (with fittings),
   feed-back, matching-width, mains, opening, sprinkler, spray, two-phase, loop, air-road. Numbers only from the page: a pressure's height
   p/(ρg), water about 9.8 kN a cubic metre; the speed's height v²/(2g), 19.6; h = f(L/D)v²/(2g), f ≈ 0.0225, L/D = 2,000; fittings 0.5
   entry, 0.9 sharp bend, 1 exit, 10 open globe valve (four bends and two ends 5.1); matching width 4A over the wall (400 by 200 mm gives
   about 0.27 m); Q = K√Δp, a head rated 80 passes 80√0.5 at half a bar; gas share 0.55, true speed = bore speed over the share; two mains
   share as √(r_B/r_A), 2 to 1, so 66.7 and 33.3; an airway loses R·Q², R end to end add, side by side 1/√R add (1 and 0.25 give 1/9);
   air power is pressure times flow. Other resistances, drops, shares and flows are cases; drops are perfect squares to keep roots exact.
   No link: the feed-back rule hides f in a log of a sum and is never exact; the mains rule's powers 1.852 and 4.87 and the hydrant
   test's 0.54 power are not exact; the sprinkler walk takes roots of 0.57 and 0.84; the spray widths need a whole sample of drops, not
   one amount; the loop correction is a walk of guesses whose numbers the page rounds. */
//@nl
const W3_r17mech3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const RT_r17mech3=x=>{ const a=Math.round(Math.sqrt(x.p)), b=Math.round(Math.sqrt(x.q)); return a*a===x.p&&b*b===x.q?Q(a,b):null; };
/* air-road: two airways side by side share one drop, so the ones over their roots add: 1/√R = 1/√R₁ + 1/√R₂ */
const PR_r17mech3=x=>{ const a=qpos(x)?RT_r17mech3(x):null; if(!a) return null; for(const r of [Q(1),Q(4),Q(1,4),Q(9),Q(1,9),Q(16),Q(1,16)]){ const s=qa(qi(a),qi(RT_r17mech3(r))), v=qi(qm(s,s)); if(v.p<=999&&v.q<=12) return r; } return null; };
nl('17·mech3.side',{cite:'the air-road technique',mk:()=>({}),
  say:(p,x,nm)=>'two mine airways run side by side between the same two junctions, one of resistance '+nm+' and one of '+qs(PR_r17mech3(x)||Q(1))+', each losing its resistance times the flow squared: give the resistance of the pair',
  f:x=>{ const r=PR_r17mech3(x); if(!r) return null; const s=qa(qi(RT_r17mech3(x)),qi(RT_r17mech3(r))); return qi(qm(s,s)); },
  w:x=>{ const r=PR_r17mech3(x), a=RT_r17mech3(x), b=RT_r17mech3(r), s=qa(qi(a),qi(b)); return W3_r17mech3(qi(qm(s,s)),[['the two are added, as airways end to end',qa(x,r)],['the ones over each resistance are added, as for wires side by side',qi(qa(qi(x),qi(r)))],['the root is not undone at the end',qi(s)]]); },
  ln:(x,p,r)=>{ const R=PR_r17mech3(x); return '1/√R = 1/√'+qs(x)+' + 1/√'+qs(R)+' = '+qs(qa(qi(RT_r17mech3(x)),qi(RT_r17mech3(R))))+', R = '+r; }});
sd('17·mech3.rs','17·mech3','airway resistances',()=>pick([Q(1),Q(4),Q(9),Q(1,4),Q(1,9),Q(16),Q(1,16)]));
//@st
const OK_r17mech3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17mech3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17mech3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r17mech3=a=>a.p/a.q;
const G3_r17mech3=(f,w,u)=>q=>{ const r=f(q.v); return OK_r17mech3(r,u)&&V_r17mech3(r,u,w(q.v)).length>=3; };
/* head: kilopascals of pressure to the metres of still water it would hold up, p/(ρg), water about 9.8 kN a cubic metre (or 10, g rounded) */
T('17·mech3.head','17·mech3','kilopascals','metres','the head technique',
  q=>{ const g=pk([Q(49,5),Q(10)].filter(g=>F_r17mech3(q.v)<=2000&&G3_r17mech3(x=>qd(x,g),x=>[[qm(x,g),''],[x,''],[qd(x,qd(g,Q(10))),''],[qd(x,Q(1000)),'']],'metres')(q))); return g?{g}:null; },
  p=>'that is the pressure in a water main, and water weighs about '+qs(p.g)+' kilonewtons a cubic metre'+(qe(p.g,Q(10))?' (g rounded to 10)':'')+'; the height of still water that pressure would hold up is the pressure over ρg: find that height, in metres',
  (p,x)=>qd(x,p.g),
  (p,x)=>V_r17mech3(qd(x,p.g),'metres',[[qm(x,p.g),'the pressure is multiplied by ρg, not divided'],[x,'the kilopascals are read straight as metres'],[qd(x,qd(p.g,Q(10))),'ρg is read ten times too small'],[qd(x,Q(1000)),'the density of water is used without g, and the kilo forgotten']]));
/* head: metres a second of flow to the speed's height, v²/(2g) */
T('17·mech3.vhead','17·mech3','metres a second','metres','the head technique',
  (q,c)=>{ const g=pk([Q(49,5),Q(10)].filter(g=>F_r17mech3(q.v)<=30&&G3_r17mech3(x=>qd(qm(x,x),qm(g,Q(2))),x=>[[qd(x,qm(g,Q(2))),''],[qd(qm(x,x),g),''],[qm(qm(x,x),Q(1,2)),''],[qd(qm(x,Q(2)),g),''],[qd(qm(x,x),Q(2)),'']],'metres')(q))); return g?{g}:null; },
  p=>'that is the speed of water in a pipe, and the height that speed would throw it to is the speed squared over 2g, with g = '+qs(p.g)+' m/s²: find that speed’s height, in metres',
  (p,x)=>qd(qm(x,x),qm(p.g,Q(2))),
  (p,x)=>V_r17mech3(qd(qm(x,x),qm(p.g,Q(2))),'metres',[[qd(x,qm(p.g,Q(2))),'the speed is not squared'],[qd(qm(x,x),p.g),'the 2 is left out, g alone used'],[qm(qm(x,x),Q(1,2)),'g is left out'],[qd(qm(x,Q(2)),p.g),'the speed is doubled, not squared']]));
/* pipe-friction: metres of speed height to metres of head lost, h = f(L/D)·v²/(2g) */
T('17·mech3.fric','17·mech3','metres','metres','the pipe-friction technique',
  q=>{ const C=pk([[Q(9,400),2000,'0.0225'],[Q(1,50),1000,'0.02'],[Q(1,50),500,'0.02'],[Q(1,40),2000,'0.025'],[Q(3,100),400,'0.03']].filter(([f,r])=>F_r17mech3(q.v)<=5&&G3_r17mech3(x=>qm(x,qm(f,Q(r))),x=>[[qm(x,Q(r)),''],[qm(x,f),''],[qm(x,qm(f,Q(2*r))),''],[qd(qm(x,Q(r)),qm(f,Q(1000))),'']],'metres')(q))); return C?{f:C[0],r:C[1],s:C[2]}:null; },
  p=>'that is the speed’s height of water in a full pipe '+p.r.toLocaleString('en-US')+' times as long as it is wide, whose friction figure, read from Re and the roughness, is '+p.s+'; the head lost is the friction figure times the length over the width times the speed’s height: find the head lost, in metres',
  (p,x)=>qm(x,qm(p.f,Q(p.r))),
  (p,x)=>V_r17mech3(qm(x,qm(p.f,Q(p.r))),'metres',[[qm(x,Q(p.r)),'the friction figure is left out'],[qm(x,p.f),'the length over the width is left out'],[qm(x,qm(p.f,Q(2*p.r))),'the speed’s height is taken as v²/g, twice too much']]));
/* pipe-friction: metres of speed height to the metres lost in fittings, each its count of speed heights */
T('17·mech3.fit','17·mech3','metres','metres','the pipe-friction technique',
  q=>{ const C=pk([['an entry and an exit',Q(3,2),2,Q(1,2)],['an exit and one sharp bend',Q(19,10),2,Q(9,10)],['an entry, an exit and four sharp bends',Q(51,10),6,Q(18,5)],['an entry, an exit and two sharp bends',Q(33,10),4,Q(9,5)],['an entry, an exit, one sharp bend and an open globe valve',Q(62,5),4,Q(109,10)]].filter(([s,k,n,o])=>F_r17mech3(q.v)<=20&&G3_r17mech3(x=>qm(x,k),x=>[[qm(x,Q(n)),''],[qm(x,o),''],[x,'']],'metres')(q))); return C?{s:C[0],k:C[1],n:C[2],o:C[3]}:null; },
  p=>'that is the speed’s height of water in a pipe with '+p.s+'; an entry costs 0.5 speed heights, a sharp bend 0.9, the exit 1 and an open globe valve 10: find the head lost in the fittings, in metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17mech3(qm(x,p.k),'metres',[[qm(x,Q(p.n)),'each fitting is counted as one speed height'],[qm(x,p.o),p.n===2?'one of the two fittings is left out':'the two ends are left out'],[x,'the fittings together are taken as one speed height']]));
/* matching-width: millimetres of one side of a duct to its matching width, 4A over the wall, 2ab/(a + b) */
T('17·mech3.width','17·mech3','millimetres','millimetres','the matching-width technique',
  (q,c)=>{ const b=pk([50,100,150,200,300,400,600].filter(b=>!qe(q.v,Q(b))&&F_r17mech3(q.v)>=10&&F_r17mech3(q.v)<=2000&&G3_r17mech3(x=>qd(qm(x,Q(2*b)),qa(x,Q(b))),x=>[[qd(qa(x,Q(b)),Q(2)),''],[qd(qm(x,Q(b)),qa(x,Q(b))),''],[qd(qm(x,Q(4*b)),qa(x,Q(b))),''],[qa(x,Q(b)),''],[qd(qm(x,Q(b)),Q(2)),'']],'millimetres')(q))); return b?{b}:null; },
  p=>'that is one side of a duct that is a rectangle, and the other side is '+p.b+' mm; to use the round-pipe friction law, its matching width is four times its area over the length of wall round it: find that width, in millimetres',
  (p,x)=>qd(qm(x,Q(2*p.b)),qa(x,Q(p.b))),
  (p,x)=>V_r17mech3(qd(qm(x,Q(2*p.b)),qa(x,Q(p.b))),'millimetres',[[qd(qa(x,Q(p.b)),Q(2)),'the two sides are averaged'],[qd(qm(x,Q(p.b)),qa(x,Q(p.b))),'the wall is counted as only two sides'],[qd(qm(x,Q(4*p.b)),qa(x,Q(p.b))),'the 4 is kept but the wall is taken as one of each side'],[qa(x,Q(p.b)),'the wall’s half-length is used'],[qd(qm(x,Q(p.b)),Q(2)),'the area is halved, as for a half-full pipe']]),{par:1});
/* opening: litres a minute an opening passes at 1 bar to the flow at another drop, Q = K√Δp */
T('17·mech3.open','17·mech3','litres a minute','litres a minute','the opening technique',
  q=>{ const C=pk([[Q(1,4),Q(1,2),'0.25'],[Q(4),Q(2),'4'],[Q(9,4),Q(3,2),'2.25'],[Q(49,100),Q(7,10),'0.49'],[Q(16,25),Q(4,5),'0.64'],[Q(36,25),Q(6,5),'1.44']].filter(([d,r])=>F_r17mech3(q.v)<=2000&&G3_r17mech3(x=>qm(x,r),x=>[[qm(x,d),''],[qd(x,r),''],[x,'']],'litres a minute')(q))); return C?{d:C[0],r:C[1],s:C[2]}:null; },
  p=>'that is the flow a sprinkler head or valve passes with 1 bar lost across it, its rating; through any opening the flow grows as the root of the pressure drop, and here the drop is '+p.s+' bar: find the flow, in litres a minute',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r17mech3(qm(x,p.r),'litres a minute',[[qm(x,p.d),'the flow is taken to grow as the drop itself, not its root'],[qd(x,p.r),'the rating is divided by the root of the drop'],[x,'the rating is taken as the flow at any drop']]));
/* two-phase: metres a second of bore speed to the true speed, bore speed over the share of area the phase fills */
T('17·mech3.slip','17·mech3','metres a second','metres a second','the two-phase technique',
  q=>{ const a=pk([Q(1,2),Q(3,5),Q(2,5),Q(3,4),Q(1,4),Q(11,20)].filter(a=>F_r17mech3(q.v)<=40&&G3_r17mech3(x=>qd(x,a),x=>[[qm(x,a),''],[qd(x,qa(Q(1),qn(a))),''],[x,'']],'metres a second')(q))); return a?{a}:null; },
  p=>'that is the bore speed of the gas in a pipe carrying gas and liquid together, the speed it would have alone in the pipe, and the gas fills '+qs(p.a)+' of the pipe’s area: find the gas’s true speed, in metres a second',
  (p,x)=>qd(x,p.a),
  (p,x)=>V_r17mech3(qd(x,p.a),'metres a second',[[qm(x,p.a),'the bore speed is multiplied by the gas share'],[qd(x,qa(Q(1),qn(p.a))),'the liquid’s share is used'],[x,'the bore speed is taken as the true speed']]));
/* loop: litres a second into two mains between the same junctions to the flow in the short one, √(r_B/r_A) to 1 */
T('17·mech3.share','17·mech3','litres a minute','litres a minute','the loop technique',
  q=>{ const k=pk([2,3].filter(k=>F_r17mech3(q.v)<=2000&&G3_r17mech3(x=>qm(x,Q(k,k+1)),x=>[[qm(x,Q(k*k,k*k+1)),''],[qd(x,Q(2)),''],[qd(x,Q(k+1)),''],[x,'']],'litres a minute')(q))); return k?{k}:null; },
  p=>'that is the flow entering two mains laid between the same two junctions; each loses its resistance times its flow squared, the long one has '+(p.k*p.k)+' times the short one’s resistance, and both must lose the same head: find the flow in the short main, in litres a minute',
  (p,x)=>qm(x,Q(p.k,p.k+1)),
  (p,x)=>V_r17mech3(qm(x,Q(p.k,p.k+1)),'litres a minute',[[qm(x,Q(p.k*p.k,p.k*p.k+1)),'the flows are shared as the resistances, not their roots'],[qd(x,Q(2)),'the flow is split evenly'],[qd(x,Q(p.k+1)),'the long main’s share is given'],[x,'all the flow is taken by the short main']]));
/* air-road: cubic metres a second through a mine to the fan's pressure, p = RQ² in pascals */
T('17·mech3.mine','17·mech3','cubic metres a second','kilopascals','the air-road technique',
  (q,c)=>{ const R=pk([Q(2,5),Q(1,2),Q(1,5),Q(41,100),Q(1,4),Q(1),Q(2),Q(5),Q(10),Q(20),Q(50),Q(100)].filter(R=>F_r17mech3(q.v)<=1000&&G3_r17mech3(x=>qm(qm(x,x),qd(R,Q(1000))),x=>[[qm(x,qd(R,Q(1000))),''],[qm(qm(x,x),R),''],[qd(qm(x,x),qm(R,Q(1000))),''],[qm(qm(x,x),qd(R,Q(500))),'']],'kilopascals')(q))); return R?{R}:null; },
  p=>'that is the air drawn through a mine or a network of ducts whose airways, end to end and side by side, come to a resistance of '+qs(p.R)+', each airway losing its resistance times the flow squared in pascals: find the pressure the fan must give, in kilopascals',
  (p,x)=>qm(qm(x,x),qd(p.R,Q(1000))),
  (p,x)=>V_r17mech3(qm(qm(x,x),qd(p.R,Q(1000))),'kilopascals',[[qm(x,qd(p.R,Q(1000))),'the flow is not squared'],[qm(qm(x,x),p.R),'the pascals are taken as kilopascals'],[qd(qm(x,x),qm(p.R,Q(1000))),'the flow squared is divided by the resistance'],[qm(qm(x,x),qd(p.R,Q(500))),'the drop is counted at both ends of the mine']]));
/* air-road: kilopascals across a fan to the air power at a flow of Q cubic metres a second, pressure times flow */
T('17·mech3.air','17·mech3','kilopascals','kilowatts','the air-road technique',
  q=>{ const f=pk([2,5,10,20,30,40,45,50].filter(f=>F_r17mech3(q.v)<=500&&G3_r17mech3(x=>qm(x,Q(f)),x=>[[qm(x,Q(f*f)),''],[qd(x,Q(f)),''],[qa(x,Q(f)),'']],'kilowatts')(q))); return f?{f}:null; },
  p=>'that is the pressure a mine fan gives while it moves '+p.f+' cubic metres of air a second, and the air power is the pressure times the flow, a kilopascal times a cubic metre a second being a kilowatt: find the air power, in kilowatts',
  (p,x)=>qm(x,Q(p.f)),
  (p,x)=>V_r17mech3(qm(x,Q(p.f)),'kilowatts',[[qm(x,Q(p.f*p.f)),'the flow is squared, as in the loss'],[qd(x,Q(p.f)),'the pressure is divided by the flow'],[qa(x,Q(p.f)),'the flow is added to the pressure']]));
//@src
S('17·mech3.s_gauge','17·mech3','kilopascals','a gauge on a hydrant',()=>{ const n=pk([98,196,245,294,392,490]), w=pk(WHO); return {v:Q(n),story:w+' reads the gauge on a street hydrant at '+AT()+': '+n+' kilopascals.'}; });
S('17·mech3.s_pipe','17·mech3','metres a second','water in a pipe',()=>{ const n=pk([Q(7,5),Q(14,5),Q(7),Q(7,2),Q(21,5)]), w=pk(WHO); return {v:n,story:w+' times the water in a feed pipe at '+AT()+': it moves at '+qs(n)+' metres a second.'}; });
S('17·mech3.s_flow','17·mech3','litres a minute','two mains to an estate',()=>{ const n=pk([600,900,1200,1500,1800]), w=pk(WHO); return {v:Q(n),story:w+' meters the water fed to a new estate through two mains at '+AT()+': '+n.toLocaleString('en-US')+' litres a minute.'}; });
S('17·mech3.s_mine','17·mech3','cubic metres a second','fresh air for a mine',()=>{ const n=pk([10,20,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' measures the fresh air drawn down a mine shaft at '+AT()+': '+n+' cubic metres a second.'}; });
