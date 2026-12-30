/* 33·phys3 How Do Fronts and Waves Travel? (waves, rung 33). Techniques: carried-region, riding-pair, turning-fan, line-pulse,
   melting-line, outline, lasting-hump, returning-energy. Numbers only from the page: the riding rate T_t + u·∇T (10 m/s toward air
   1 °C cooler each 100 km takes 0.36 °C an hour off); the dam break: front at 2c₀, depth at the board 4/9 of the lake’s;
   a cable with L = 250 nH and C = 100 pF a metre: v = 2 × 10⁸ m/s, Z₀ = 50 Ω, 20 m gives the echo back in 200 ns, the echo
   (R − Z₀)/(R + Z₀); the melt grows as √t (four times the time, twice the melt); v_crest · v_outline = c²; a lasting hump of the
   scaled statement runs at twice its height. Drift speeds, 75 Ω cables and the steps of time are made-up cases.
   No link: turning-fan (ν(M) needs arctangents and roots that are not exact), returning-energy (shape frequencies need sines). */
//@nl
const W_r33phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* carried-region: the rate a drifting thermometer reads, T_t + u·∇T */
nl('33·phys3.ride',{cite:'the carried-region technique',mk:()=>pick([{s:20,c:Q(1,5)},{s:25,c:Q(1,4)},{s:50,c:Q(1,2)},{s:100,c:Q(1)}]),
  say:(p,x,nm)=>'the sun warms the air at each fixed place by '+nm+' °C an hour, and a balloon drifts at '+p.s+' km an hour toward air that is 1 °C cooler for every 100 km; give the rate in °C an hour that the balloon’s thermometer reads',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(x,qn(p.c)); return r.p>0?r:null; },
  w:(x,p)=>W_r33phys3(qa(x,qn(p.c)),[['only the warming at a fixed place is read',x],['the drift toward cooler air is taken to warm it',qa(x,p.c)],['only the drift’s part is given',p.c],['the drift’s part is counted twice',qa(x,qn(qm(p.c,Q(2))))]]),
  ln:(x,p,r)=>'DT/Dt = T_t + u·∇T = '+qs(x)+' − '+p.s+' ÷ 100 = '+r});
/* line-pulse: the share of a wave sent back from an end loaded by R, (R − Z₀)/(R + Z₀) */
nl('33·phys3.echo',{cite:'the line-pulse technique',mk:()=>({z:pick([50,75])}),
  say:(p,x,nm)=>'a step runs down a cable whose own resistance is Z₀ = '+p.z+' Ω and meets a resistor of '+nm+' Ω at its far end; give the share of the step that comes back as an echo',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.z&&n<=1000?Q(n-p.z,n+p.z):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r33phys3(Q(n-p.z,n+p.z),[['the fraction is turned over',Q(n+p.z,n-p.z)],['the share sent on, 2R/(R + Z₀), is given',Q(2*n,n+p.z)],['the end is taken as open, sending all of it back',Q(1)],['the resistor is set over Z₀',Q(n,p.z)]]):[]; },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.z+') ÷ ('+qs(x)+' + '+p.z+') = '+r});
/* outline: crest speed times outline speed is c², both given in c */
nl('33·phys3.outline',{cite:'the outline technique',mk:()=>({}),
  say:(p,x,nm)=>'a burst of a radio tone runs through charged air, where ω² = c²k² + ω_p², and its crests run at '+nm+' times the speed of light; give the speed of its outline, in units of c',
  f:x=>x.p>x.q?qi(x):null,
  w:x=>W_r33phys3(qi(x),[['the outline is taken to run with the crests',x],['the outline is taken to run at c',Q(1)],['the speeds are taken to add to 2c',qa(Q(2),qn(x))],['c² is divided by the crest speed twice',qi(qm(x,x))]]),
  ln:(x,p,r)=>'v_outline = c² ÷ v_crest = 1 ÷ '+qs(x)+' = '+r});
/* lasting-hump: in u_t + 6uu_x + u_xxx = 0 the hump (c/2)sech² runs at twice its height */
nl('33·phys3.hump',{cite:'the lasting-hump technique',mk:()=>({}),
  say:(p,x,nm)=>'a lasting hump of the scaled statement u_t + 6uu_x + u_xxx = 0 is (c/2)sech²(√c(x − ct)/2) and has height '+nm+'; give the speed c at which it runs',
  f:x=>x.p>0?qm(x,Q(2)):null,
  w:x=>W_r33phys3(qm(x,Q(2)),[['the speed is taken as half the height',qm(x,Q(1,2))],['the speed is taken equal to the height',x],['the 6 of the statement is put in',qm(x,Q(6))],['the speed is taken as four times the height',qm(x,Q(4))]]),
  ln:(x,p,r)=>'height = c/2, so c = 2 · '+qs(x)+' = '+r});
sd('33·phys3.seed','33·phys3','rates, heights and resistances',()=>pick([pick([1,2,3,Q(1,2),Q(3,2),Q(3,4)]),pick([Q(5,4),Q(5,3),2,Q(3,2),Q(4,3)]),pick([100,150,200,250,300])]));
//@st
const OK_r33phys3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const T=BigInt(10);
  for(const E of [-12,-9,-6,-3,0,3,6,9,12]){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r33phys3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r33phys3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* riding-pair: metres a second of small waves on the lake to the speed of the dam-break front, 2c₀ */
const FW_r33phys3=x=>V_r33phys3(qm(x,Q(2)),[[x,'the front is taken to run at the speed of small waves'],[qm(x,Q(2,3)),'the water’s speed at the board is given'],[qm(x,Q(3)),'the fan’s back edge and the front are added'],[qm(x,Q(4)),'u + 2c is doubled again']]);
T('33·phys3.front','33·phys3','metres a second','metres a second','the riding-pair technique',
  q=>q.v.p>0&&q.v.p<=40*q.v.q&&OK_r33phys3(qm(q.v,Q(2)))&&FW_r33phys3(q.v).length===3?{}:null,
  ()=>'that is the speed √(gh) of small waves on a still lake held behind a board, which is lifted out at once onto a dry bed; u + 2c = 2c₀ rides from the lake, and at the front c = 0: find the front’s speed in metres a second, friction left out',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>FW_r33phys3(x));
/* riding-pair: centimetres of the lake’s depth to the depth at the board, 4/9 of it */
const DW_r33phys3=x=>V_r33phys3(qm(x,Q(4,9)),[[qm(x,Q(2,3)),'the wave speed’s share 2/3 is taken as the depth’s'],[qm(x,Q(1,2)),'the water is taken to stand at half its depth'],[qm(x,Q(5,9)),'the share 4/9 is taken off the depth, not kept'],[qm(x,Q(8,27)),'the share 2/3 is cubed']]);
T('33·phys3.board','33·phys3','centimetres','centimetres','the riding-pair technique',
  q=>q.v.p>0&&OK_r33phys3(qm(q.v,Q(4,9)))&&DW_r33phys3(q.v).length===3?{}:null,
  ()=>'that is the depth of water held behind a board in a long flume, the board lifted out at once; in the fan u − c = x/t, so at the board c = (2/3)c₀, and the depth goes as c²: find the depth at the board in centimetres',
  (p,x)=>qm(x,Q(4,9)),
  (p,x)=>DW_r33phys3(x));
/* line-pulse: metres of cable to the seconds before the echo of an open end comes back, at v = 2 × 10⁸ m/s */
const PW_r33phys3=x=>V_r33phys3(qm(x,Q(1,100000000)),[[qm(x,Q(1,200000000)),'only the way out is timed'],[qm(x,Q(1,150000000)),'the speed of light in air is used, not 1/√(LC)'],[qm(x,Q(1,50000000)),'the cable is counted twice each way'],[qm(x,Q(1,10000000)),'the speed is read as 2 × 10⁷ m/s']]);
T('33·phys3.pulse','33·phys3','metres','seconds','the line-pulse technique',
  q=>q.v.p>0&&q.v.p<=2000*q.v.q&&OK_r33phys3(qm(q.v,Q(1,100000000)))&&PW_r33phys3(q.v).length===3?{}:null,
  ()=>'that is the length of a coaxial cable with L = 250 nH and C = 100 pF for each metre, open at its far end; a step runs along it at v = 1/√(LC) = 2 × 10⁸ m/s and comes back the same way up: find the time until the echo reaches the near end, in seconds',
  (p,x)=>qm(x,Q(1,100000000)),
  (p,x)=>PW_r33phys3(x));
/* melting-line: centimetres melted to centimetres after k² times as long, s = 2λ√(αt) */
const MW_r33phys3=(x,k)=>V_r33phys3(qm(x,Q(k)),[[qm(x,Q(k*k)),'the layer is taken to grow steadily in time'],[qd(x,Q(k)),'the layer is taken to slow to a smaller width'],[qm(x,Q(k*k*k*k)),'the root is taken the wrong way round'],[qa(x,Q(k)),'the factor is added to the melt']]);
T('33·phys3.melt','33·phys3','centimetres','centimetres','the melting-line technique',
  q=>{ const k=pk([2,3,4].filter(k=>OK_r33phys3(qm(q.v,Q(k)))&&q.v.p<=30*q.v.q&&MW_r33phys3(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is how much ice a warm plate pressed against it has melted so far; the melting line moves as s = 2λ√(αt): find the melt when '+(p.k*p.k)+' times as long has passed since the plate was pressed on, in centimetres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>MW_r33phys3(x,p.k));
//@src
S('33·phys3.s_flume','33·phys3','centimetres','water behind a board',()=>{ const n=pk([9,18,27,36,45]), w=pk(WHO); return {v:Q(n),story:w+' fills a flume behind a board at '+AT()+' to a depth of '+n+' cm.'}; });
S('33·phys3.s_cable','33·phys3','metres','a length of cable',()=>{ const n=pk([5,10,15,20,25,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' cuts a length of coaxial cable at '+AT()+': '+n+' metres.'}; });
