/* 17·chme How Are a Pump and a Valve Chosen for a Duty? (chemical engineering, rung 17). Techniques: shape-number,
   pump-selection, trim-law, valve-sizing, actuator, settling-speed, slurry-wear.
   Numbers only from the page: shape number n√Q over H to the three quarters (n in turns a minute, Q in m³/s, H in metres); stages s
   multiply the number by s to the three quarters; equal-step trim K_vs R to the x − 1; K_v = Q/√Δp (m³ an hour, bar); spring 0.4 bar
   on 0.06 m², gas 10 bar on 0.002 m², packing 600 N, signal range 1.6 bar, so a dead band of an eighth (other diaphragms and ranges made up); settling speed as the square
   root of the pipe's width; wear as the cube of speed. Heads, flows, speeds, turndowns, drops and stage counts are made-up cases,
   kept to fourth powers, squares and powers of two so the roots and logs come out exact.
   All techniques linked. */
//@nl
const W_r17chme=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const H_r17chme={1:[1,1],16:[8,4],81:[27,9],256:[64,16],625:[125,25]};
/* shape-number: n√Q over H to the three quarters, for a head that is a fourth power */
nl('17·chme.shape',{cite:'the shape-number technique',mk:()=>pick([{n:1440,q:'1/4',r:2,a:720},{n:960,q:'1',r:1,a:960},{n:2880,q:'1/9',r:3,a:960},{n:1450,q:'1/25',r:5,a:290}]),
  say:(p,x,nm)=>'a pump must lift '+p.q+' m³/s against a head of '+nm+' m, turning at '+p.n+' turns a minute; give its shape number, n√Q over H to the three quarters, in those units',
  f:(x,p)=>{ const h=H_r17chme[wh(x)]; return h?qd(Q(p.a),Q(h[0])):null; },
  w:(x,p)=>{ const h=H_r17chme[wh(x)]; return W_r17chme(qd(Q(p.a),Q(h[0])),[['the head is not raised to the three quarters',qd(Q(p.a),x)],['the root of the head is used',qd(Q(p.a),Q(h[1]))],['the root of the flow is forgotten',qd(qm(Q(p.n),Q(1,p.r*p.r)),Q(h[0]))],['the head is multiplied, not divided',qm(Q(p.a),Q(h[0]))]]); },
  ln:(x,p,r)=>{ const h=H_r17chme[wh(x)]; return p.n+' × √('+p.q+') ÷ '+qs(x)+'^(3/4) = '+p.a+' ÷ '+h[0]+' = '+r; }});
/* pump-selection: the head split over s wheels multiplies each wheel's number by s to the three quarters */
nl('17·chme.stages',{cite:'the pump-selection technique',mk:()=>({s:16,f:8}),
  say:(p,x,nm)=>'one wheel for a duty would have shape number '+nm+', far too low; the head is split over '+p.s+' wheels on one shaft, each passing the whole flow: give each wheel’s shape number, the number times the stages to the three quarters',
  f:(x,p)=>qpos(x)&&qlt(x,Q(10))&&x.q<=4?qm(x,Q(p.f)):null,
  w:(x,p)=>W_r17chme(qm(x,Q(p.f)),[['the stages are taken as the factor',qm(x,Q(p.s))],['the root of the stages is used',qm(x,Q(4))],['the number is divided, as the head per wheel is',qd(x,Q(p.f))],['the number is left as one wheel’s',null]]),
  ln:(x,p,r)=>qs(x)+' × '+p.s+'^(3/4) = '+qs(x)+' × '+p.f+' = '+r});
/* trim-law: an equal-step trim of turndown 64 sits at travel 1 − log₆₄(K_vs/K_v) */
nl('17·chme.travel',{cite:'the trim-law technique',mk:()=>({}),
  say:(p,x,nm)=>'an equal-step control valve has turndown 64, so its rating is K_vs times 64 to the travel less one, and the duty needs a rating '+nm+' times smaller than full; give the travel, from shut 0 to open 1',
  f:x=>{ const n=wh(x); if(!n||n<2) return null; const k=Math.round(Math.log2(n)); return Math.pow(2,k)===n&&k<=6?Q(6-k,6):null; },
  w:x=>{ const n=wh(x), k=Math.round(Math.log2(n)); return W_r17chme(Q(6-k,6),[['a straight trim’s law is used',Q(64-64/n,64)],['the travel is counted from open, not from shut',Q(k,6)],['the rating ratio is taken as the travel',Q(1,n)],['ten is taken as the base of the log',null]]); },
  ln:(x,p,r)=>'x = 1 − log₆₄ '+qs(x)+' = 1 − '+Math.round(Math.log2(wh(x)))+'/6 = '+r});
/* valve-sizing: the rating a duty needs, Q over the root of the drop */
nl('17·chme.size',{cite:'the valve-sizing technique',mk:()=>pick([{d:'4',r:2},{d:'1/4',r:Q(1,2)},{d:'9/4',r:Q(3,2)},{d:'9',r:3}]),
  say:(p,x,nm)=>'water must pass a control valve at '+nm+' m³ an hour with '+p.d+' bar left for the valve; give the rating it needs there, the flow over the root of the drop',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1000))?qd(x,typeof p.r==='number'?Q(p.r):p.r):null,
  w:(x,p)=>{ const r=typeof p.r==='number'?Q(p.r):p.r; return W_r17chme(qd(x,r),[['the drop is not rooted',qd(x,qm(r,r))],['the flow is multiplied by the root',qm(x,r)],['the drop is left out',x],['the root is taken of the flow too',null]]); },
  ln:(x,p,r)=>'K_v = '+qs(x)+' ÷ √'+p.d+' = '+r});
/* actuator: the dead band a packing grip leaves, twice the grip over the diaphragm, as a share of the signal range */
nl('17·chme.deadband',{cite:'the actuator technique',mk:()=>pick([{a:'0.06',r:'1.6',k:4800},{a:'0.03',r:'1.6',k:2400},{a:'0.02',r:'1',k:1000},{a:'0.015',r:'1.6',k:1200},{a:'0.05',r:'1.2',k:3000}]),
  say:(p,x,nm)=>'a valve stem slides through packing that grips it with '+nm+' N, under a diaphragm of '+p.a+' m² worked over a signal range of '+p.r+' bar, with no positioner; the stem ignores a change that cannot beat the grip either way: give that dead band as a percent of the range',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<p.k?Q(100*n,p.k):null; },
  w:(x,p)=>W_r17chme(Q(100*wh(x),p.k),[['the grip is counted one way only',Q(50*wh(x),p.k)],['the grip is counted twice each way',Q(200*wh(x),p.k)],['the range is taken as one bar',Q(200*wh(x),Math.round(+p.a*100000))],['the share is not turned into a percent',Q(wh(x),p.k)],['the share kept, not lost, is given',Q(100*(p.k-wh(x)),p.k)]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' N ÷ '+p.a+' m² ÷ '+p.r+' bar × 100 = '+r+' percent'});
sd('17·chme.values','17·chme','heads, ratios, flows and grips',()=>pick([pick([16,81,256,625,1]),pick([2,4,8,16,32]),pick([10,20,30,60,90,Q(5,2)]),pick([600,1200,1800,2400,800,1600])]));
//@st
const SI_r17chme=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chme=v=>nice(v)&&SI_r17chme(v);
const V_r17chme=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chme(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* actuator: kilopascals of air or gas on an area to newtons, pressure times area */
T('17·chme.force','17·chme','kilopascals','newtons','the actuator technique',
  q=>{ const a=pk([[Q(3,50),'the diaphragm of a valve’s actuator, 0.06 m²'],[Q(1,500),'the seat of a valve’s plug, 0.002 m²'],[Q(1,20),'a diaphragm of 0.05 m²']].filter(a=>OK_r17chme(qm(q.v,qm(Q(1000),a[0]))))); return a?{a:a[0],s:a[1]}:null; },
  p=>'that is the pressure that acts on '+p.s+'; each force is a pressure times an area, with a kilopascal 1000 newtons on each square metre: find the force in newtons',
  (p,x)=>qm(x,qm(Q(1000),p.a)),
  (p,x)=>V_r17chme(qm(x,qm(Q(1000),p.a)),[[qm(x,p.a),'the kilopascals are taken as pascals'],[qm(x,qm(Q(100000),p.a)),'the kilopascals are taken as bar'],[qd(qm(x,Q(1000)),p.a),'the pressure is divided by the area']]));
/* settling-speed: metres a second of a slurry's settling speed in one pipe to that in a pipe k² times as wide, √ of the width */
T('17·chme.settle','17·chme','metres a second','metres a second','the settling-speed technique',
  q=>{ const k=pk([[4,2],[9,3],[Q(1,4),Q(1,2)]].filter(k=>OK_r17chme(qm(q.v,typeof k[1]==='number'?Q(k[1]):k[1]))&&qf(q.v)<=20)); return k?{w:typeof k[0]==='number'?Q(k[0]):k[0],k:typeof k[1]==='number'?Q(k[1]):k[1]}:null; },
  p=>'that is the settling speed of a slurry of crushed rock in water in one pipe, the slowest at which no bed forms; it grows as the square root of the pipe’s width, and the same slurry goes into a pipe '+qs(p.w)+' times as wide: find the settling speed there, in metres a second',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17chme(qm(x,p.k),[[qm(x,p.w),'the speed is taken in proportion to the width'],[qd(x,p.k),'a wider pipe is taken to settle slower'],[x,'the width is taken not to matter'],[qm(x,qm(p.k,p.w)),'the width is raised to three halves']]));
/* slurry-wear: millimetres worn at one speed to the millimetres worn at k times the speed, k cubed */
T('17·chme.wear','17·chme','millimetres','millimetres','the slurry-wear technique',
  q=>{ const k=pk([Q(2),Q(3,2),Q(1,2),Q(3)].filter(k=>OK_r17chme(qm(q.v,qm(k,qm(k,k))))&&qf(q.v)<=60)); return k?{k}:null; },
  p=>'that is how far a slurry pipe’s wall wears away in a year at its running speed; wear grows about as the cube of speed, and the slurry is run at '+qs(p.k)+' times that speed: find the wear in a year then, in millimetres',
  (p,x)=>qm(x,qm(p.k,qm(p.k,p.k))),
  (p,x)=>V_r17chme(qm(x,qm(p.k,qm(p.k,p.k))),[[qm(x,p.k),'the wear is taken in proportion to speed'],[qm(x,qm(p.k,p.k)),'the speed is squared, not cubed'],[qm(x,qm(p.k,Q(3))),'the speed is multiplied by 3, not cubed']]));
//@src
S('17·chme.s_air','17·chme','kilopascals','air on a valve',()=>{ const n=pk([40,50,60,100,120,200]), w=pk(WHO); return {v:Q(n),story:w+' reads the air on a control valve’s actuator at '+AT()+': '+n+' kilopascals.'}; });
S('17·chme.s_wall','17·chme','millimetres','a worn slurry pipe',()=>{ const n=pk([1,2,3,4,6,8]), w=pk(WHO); return {v:Q(n),story:w+' gauges a slurry pipe at '+AT()+' and finds its wall has worn '+n+' millimetre'+(n===1?'':'s')+' in a year.'}; });
