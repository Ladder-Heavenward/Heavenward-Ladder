/* 13·inde2 How Should a Machine Axis Speed Up and Slow Down? (industrial engineering, rung 13). Techniques: three-part, S-curve,
   follower, suction-cup, finger, cycle. Numbers only from the page: 600 mm at 500 mm/s and 2500 mm/s², 1.4 s; under 100 mm the move
   peaks below top speed, twice the root of D over a; a over j = 2500 ÷ 25 000 = 0.1 s; the knife's acceleration four times for a line
   twice as fast; cups of 0.002 m² at 60 000 N/m² below the open air, 120 N each; 8 kg at 5 m/s² up or sideways, grip share 0.5,
   margin 2, g = 9.8; fingers of grip share 0.2 on 2 kg at 10 m/s², 198 N a finger; an upright of 1000 mm/s and 5000 mm/s², a beam of
   2000 mm/s; a cycle of 4.8 s, 750 an hour, 4.0 s overlapped, 900. Other distances, masses and counts are cases. Units: millimetres,
   seconds, kilograms, kilopascals, newtons, all of the live web; no new unit. All techniques linked. */
//@nl
/* follower: a line k times as fast asks k² times the knife's acceleration */
nl('13·inde2.knife',{cite:'the follower technique',mk:()=>({}),
  say:(p,x,nm)=>'a knife roll follows a cam table against a running line, and the line is made '+nm+' times as fast with the same table; give how many times the knife’s acceleration grows',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=30?Q(n*n):null; },
  w:x=>{ const n=wh(x); return [['the acceleration is taken to grow as the speed',Q(n)],['the speed is doubled, not squared',Q(2*n)],['the speed is cubed',n<=9?Q(n*n*n):null]]; },
  ln:(x,p,r)=>'acceleration goes as the leading speed squared: '+qs(x)+'² = '+r});
/* S-curve: a limited jolt adds a over j to a long move's time */
nl('13·inde2.jolt',{cite:'the S-curve technique',mk:()=>pick([{a:2500,j:25000},{a:5000,j:25000},{a:5000,j:20000}]),
  say:(p,x,nm)=>'a long move takes '+nm+' seconds as a three-part move with acceleration '+p.a.toLocaleString('en-US')+' mm/s²; its jolt is limited to '+p.j.toLocaleString('en-US')+' mm/s³ so the load does not sway; give the move’s new time, in seconds',
  f:(x,p)=>qpos(x)&&qlt(x,Q(61))?qa(x,Q(p.a,p.j)):null,
  w:(x,p)=>[['the jolt is taken to cost nothing',x],['a over j is added at each end as well',qa(x,Q(2*p.a,p.j))],['j over a is added, not a over j',qa(x,Q(p.j,p.a))]],
  ln:(x,p,r)=>qs(x)+' + '+p.a+' ÷ '+p.j+' = '+r});
/* cycle: a robot's cycle in seconds to the parts it moves in an hour */
nl('13·inde2.hour',{cite:'the cycle technique',mk:()=>({}),
  say:(p,x,nm)=>'a robot on straight axes runs a cycle of '+nm+' seconds, grip and release included, and moves one blank each cycle; give the blanks it moves in an hour',
  f:x=>qpos(x)&&!qlt(x,Q(4))?qd(Q(3600),x):null,
  w:x=>[['the hour is taken as 60 seconds',qd(Q(60),x)],['the cycle is counted twice, there and back',qd(Q(1800),x)],['the hour is multiplied by the cycle',qlt(x,Q(1))?null:qm(Q(60),x)]],
  ln:(x,p,r)=>'3600 ÷ '+qs(x)+' = '+r});
sd('13·inde2.counts','13·inde2','cycle times and speed ratios',()=>pick([Q(2),Q(3),Q(4),Q(5),Q(24,5),Q(6),Q(8),Q(9),Q(12),Q(7,5)]));
//@st
const SI_r13inde2=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13inde2=(v,u)=>u?SI_r13inde2(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13inde2=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13inde2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const lt_r13inde2=(a,b)=>a.p*b.q<b.p*a.q, N_r13inde2=[0,-6,9], S_r13inde2=[0,-9,0];
const rt_r13inde2=v=>{ const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return v.p>0&&a*a===v.p&&b*b===v.q?Q(a,b):null; };
const G_r13inde2=Q(49,5);
/* three-part: a long move's distance to its time, D over v plus v over a */
T('13·inde2.move','13·inde2','millimetres','seconds','the three-part technique',
  (q,c)=>{ const k=pk([[500,2500,'a transfer carriage on a ball screw'],[1000,5000,'an upright on a ball screw'],[2000,5000,'a carriage on a toothed belt']].filter(([v,a])=>!lt_r13inde2(q.v,Q(v*v,a))&&qf(q.v)<=4000&&OK_r13inde2(qa(qd(q.v,Q(v)),Q(v,a)),S_r13inde2))); return k?{v:k[0],a:k[1],t:k[2]}:null; },
  p=>'that is the length of a move made by '+p.t+', which speeds up at '+p.a.toLocaleString('en-US')+' mm/s² to a top speed of '+p.v.toLocaleString('en-US')+' mm/s, cruises, and slows at the same rate; the move is long enough to reach top speed: find its time, in seconds',
  (p,x)=>qa(qd(x,Q(p.v)),Q(p.v,p.a)),
  (p,x)=>V3_r13inde2(qa(qd(x,Q(p.v)),Q(p.v,p.a)),[[qd(x,Q(p.v)),'speeding up and slowing down are forgotten: distance over top speed'],[qa(qd(x,Q(p.v)),Q(2*p.v,p.a)),'v over a is added for each end, though the cruise already lost half of each'],[qa(qd(x,Q(p.v)),Q(p.v,2*p.a)),'only half of v over a is added']],S_r13inde2));
/* three-part: a short move that never reaches top speed, twice the root of D over a */
T('13·inde2.short','13·inde2','millimetres','seconds','the three-part technique',
  (q,c)=>{ const k=pk([[500,2500],[1000,5000]].filter(([v,a])=>lt_r13inde2(q.v,Q(v*v,a))&&rt_r13inde2(qd(q.v,Q(a)))&&OK_r13inde2(qm(Q(2),rt_r13inde2(qd(q.v,Q(a)))),S_r13inde2))); return k?{v:k[0],a:k[1]}:null; },
  p=>'that is the length of a move by an axis that speeds up at '+p.a.toLocaleString('en-US')+' mm/s² towards a top speed of '+p.v.toLocaleString('en-US')+' mm/s; the move is shorter than v² over a, so it speeds up for half the way and slows for the other half, taking twice the root of D over a: find its time, in seconds',
  (p,x)=>qm(Q(2),rt_r13inde2(qd(x,Q(p.a)))),
  (p,x)=>{ const h=rt_r13inde2(qd(x,Q(p.a))); return V3_r13inde2(qm(Q(2),h),[[h,'only the half that speeds up is timed'],[qa(qd(x,Q(p.v)),Q(p.v,p.a)),'the long-move rule is used, as if the move reached top speed'],[qd(x,Q(p.v)),'the move is timed at top speed all the way']],S_r13inde2); });
/* suction-cup: a blank's mass to the hold the cups must give, m(g + a) up or m(g + a ÷ 0.5) sideways, times a margin of 2 */
T('13·inde2.cup','13·inde2','kilograms','newtons','the suction-cup technique',
  q=>{ const c=pk([[5,'up'],[10,'up'],[5,'side'],[10,'side'],[2,'side']].filter(([a,d])=>qf(q.v)<=200&&OK_r13inde2(qm(q.v,qm(Q(2),qa(G_r13inde2,d==='up'?Q(a):Q(2*a))))))); return c?{a:c[0],d:c[1]}:null; },
  p=>'that is the mass of a steel blank held by suction cups and '+(p.d==='up'?'lifted straight up':'carried sideways under them')+' at '+p.a+' m/s²; '+(p.d==='up'?'the cups must give its weight plus its mass times the acceleration':'the sideways push comes from grip between rubber and steel, a grip share of 0.5, so the cups must give the mass times g plus the acceleration over 0.5')+', g = 9.8 m/s², times a margin of 2: find the hold the cups must give, in newtons',
  (p,x)=>qm(x,qm(Q(2),qa(G_r13inde2,p.d==='up'?Q(p.a):Q(2*p.a)))),
  (p,x)=>{ const r=qm(x,qm(Q(2),qa(G_r13inde2,p.d==='up'?Q(p.a):Q(2*p.a)))); return V3_r13inde2(r,[[qm(x,qm(Q(2),G_r13inde2)),'the acceleration is forgotten: only the weight is held'],[qd(r,Q(2)),'the margin of two is forgotten'],p.d==='up'?[qm(x,qm(Q(2),qa(G_r13inde2,Q(2*p.a)))),'the grip share is brought in, though the lift is straight up']:[qm(x,qm(Q(2),qa(G_r13inde2,Q(p.a)))),'the acceleration is not divided by the grip share']],N_r13inde2); });
/* suction-cup: suction below the open air to the hold of n cups of 0.002 m² */
T('13·inde2.vac','13·inde2','kilopascals','newtons','the suction-cup technique',
  q=>{ const n=pk([1,2,4,6].filter(n=>qf(q.v)<=90&&OK_r13inde2(qm(q.v,Q(2*n)),N_r13inde2))); return n?{n}:null; },
  p=>'that is how far below the open air '+(p.n===1?'a suction cup holds':p.n+' suction cups hold')+', each 0.002 m² across its mouth; a cup holds the pressure times its area: find the hold of '+(p.n===1?'the cup':'all '+p.n+' together')+', in newtons',
  (p,x)=>qm(x,Q(2*p.n)),
  (p,x)=>V3_r13inde2(qm(x,Q(2*p.n)),[[qm(x,Q(2)),'one cup is counted, not all of them'],[qm(x,Q(2*p.n,1000)),'the kilopascals are read as pascals'],[qm(x,Q(20*p.n)),'the area is read as 0.02 m²'],[qd(Q(p.n*2),x),'the area is divided by the pressure']],N_r13inde2));
/* finger: a part's mass to the squeeze each finger of a grip hold must give, m(g + a) × 2 ÷ (n × 0.2) */
T('13·inde2.finger','13·inde2','kilograms','newtons','the finger technique',
  q=>{ const c=pk([[10,2],[5,2],[10,3],[5,3]].filter(([a,n])=>qf(q.v)<=50&&OK_r13inde2(qm(q.v,qd(qm(Q(2),qa(G_r13inde2,Q(a))),Q(n,5))),N_r13inde2))); return c?{a:c[0],n:c[1]}:null; },
  p=>'that is the mass of a steel shaft held only by the grip of '+p.n+' flat steel fingers, a grip share of 0.2 on each, and lifted at '+p.a+' m/s²; the grip must carry the mass times g plus the acceleration, g = 9.8 m/s², times a margin of 2: find the squeeze each finger must give, in newtons',
  (p,x)=>qm(x,qd(qm(Q(2),qa(G_r13inde2,Q(p.a))),Q(p.n,5))),
  (p,x)=>{ const L=qm(x,qm(Q(2),qa(G_r13inde2,Q(p.a)))); return V3_r13inde2(qd(L,Q(p.n,5)),[[L,'the grip share is forgotten: the squeeze is taken as the load'],[qd(L,Q(1,5)),'one finger is taken to carry it all'],[qd(L,Q(p.n)),'the load is shared among the fingers, but the grip share is forgotten']],N_r13inde2); });
//@src
S('13·inde2.s_axis','13·inde2','millimetres','a move on a transfer axis',()=>{ const n=pk([16,25,36,64,300,600,800,1200]), w=pk(WHO); return {v:Q(n),story:w+' sets up a servo axis at '+AT()+' to carry parts '+n.toLocaleString('en-US')+' mm from one station to the next.'}; });
S('13·inde2.s_blank','13·inde2','kilograms','a blank to be lifted',()=>{ const n=pk([2,4,5,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' weighs a steel blank that a robot must lift at '+AT()+': '+n+' kilograms.'}; });
