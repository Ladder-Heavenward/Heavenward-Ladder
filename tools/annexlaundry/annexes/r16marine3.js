/* 16·marine3 How Does a Hull Hold Back the Deep? (boats and ships, rung 16). Techniques: ring-frame, crush-depth, float-ratio,
   cut-cone window, replaced-area, sea-seated, dive-life, kept-push. Numbers only from the page: a bar for every ten metres, so 0.1 MPa a
   ten metres; σ = p r s/(t s + A) (1.5 m, 0.5 m, 12 mm, 2400 mm²); yield push 2σt/r, folding push 0.3 × 1.2 E (t/r)², E 200,000 MPa,
   steel 700 MPa; shell over lift 3 (t/r)(ρs/ρw) for a sphere, 2 for a cylinder, whose wall is twice, so a third more; steel 7.7 and
   titanium 4.4 times as dense as sea water; the window's wide face the small face plus twice the thickness, thickness about 0.6 of
   the small face; a hole d × t put back by (T − t) × reach × 2 (600 mm, 12 mm, 30 mm, 200 mm); push on a hatch = pressure × area
   inside its seal; 200 dives of 1000; oil's stiffness 1500 MPa, cold shrink 0.0007 a degree. Other depths, hulls, windows, holes,
   seals, ratings and tanks are made-up cases.
   All techniques linked. */
//@nl
const W_r16marine3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* crush-depth: the radius over the wall at which yield (2σt/r) and folding (0.36 E (t/r)², E 200,000 MPa) come together, 36,000/σ */
nl('16·marine3.meet',{cite:'the crush-depth technique',mk:()=>({}),
  say:(p,x,nm)=>'a steel sphere’s steel yields at '+nm+' megapascals and its stiffness is 200 thousand megapascals; it yields at a push of 2σ times the wall over the radius and folds, out of round, at 0.3 × 1.2 times the stiffness times the square of the wall over the radius: give the radius over the wall at which the two pushes are equal',
  f:x=>{ const s=wh(x); return s&&s>=200&&s<=1500?qd(Q(36000),x):null; },
  w:x=>W_r16marine3(qd(Q(36000),x),[['the yield push is taken as a cylinder’s, σ times the wall over the radius',qd(Q(72000),x)],['the out-of-round cut, 0.3, is left out',qd(Q(120000),x)],['the 2 is put below the line in the yield push',qd(Q(144000),x)]]),
  ln:(x,p,r)=>'2σ t/r = 0.36 E (t/r)² ⇒ r/t = 0.36 × 200 000 ÷ (2 × '+qs(x)+') = '+r});
/* crush-depth: the push a sphere gives way at, the lesser of yield 2σ/(r/t) and folding 72,000/(r/t)² megapascals */
nl('16·marine3.crush',{cite:'the crush-depth technique',mk:()=>({s:pick([700,600,900,450])}),
  say:(p,x,nm)=>'a steel sphere’s radius is '+nm+' times its wall; its steel yields at '+p.s+' megapascals and its stiffness is 200 thousand megapascals, so it yields at 2 × '+p.s+' over that ratio and folds, out of round, at 0.36 × 200 thousand over its square: give the push in megapascals at which it gives way',
  f:(x,p)=>{ const n=wh(x); if(!n||n<10||n>200) return null; const y=qd(Q(2*p.s),x), f=qd(Q(72000),qm(x,x)); return qlt(y,f)?y:f; },
  w:(x,p)=>{ const y=qd(Q(2*p.s),x), f=qd(Q(72000),qm(x,x)), r=qlt(y,f)?y:f, g=qlt(y,f)?f:y; return W_r16marine3(r,[['the larger of the two pushes is taken',g],['the folding push of a perfect sphere, 1.2 E, is used',qlt(y,qd(Q(240000),qm(x,x)))?qd(Q(240000),qm(x,x)):y],['the ratio is not squared in the folding push',qd(Q(72000),x)],['the yield push of a cylinder, σ over the ratio, is used',qd(Q(p.s),x)]]); },
  ln:(x,p,r)=>'yield 2 × '+p.s+' ÷ '+qs(x)+', fold 72 000 ÷ '+qs(x)+'²: the lesser = '+r});
/* float-ratio: a long cylinder's shell over lift, with its wall twice the sphere's, is a third more than the sphere's */
nl('16·marine3.cyl',{cite:'the float-ratio technique',mk:()=>({}),
  say:(p,x,nm)=>'a sphere hull built for some depth has a shell that weighs '+nm+' times the water its outside pushes aside; give the same share for a long cylinder of the same metal built for the same depth',
  f:x=>qpos(x)&&qlt(x,Q(10))?qm(x,Q(4,3)):null,
  w:x=>W_r16marine3(qm(x,Q(4,3)),[['the cylinder is taken as the sphere’s wall, two thirds of the share',qm(x,Q(2,3))],['the cylinder’s wall is doubled and its 2 taken as the sphere’s 3',qm(x,Q(2))],['the cylinder is taken as lighter, three quarters of the share',qm(x,Q(3,4))]]),
  ln:(x,p,r)=>'(2 × 2p/σ) ÷ (3 × p/2σ) = 4/3: '+qs(x)+' × 4/3 = '+r});
/* cut-cone window: the wide face, the small face plus twice the thickness, sides at half a right angle */
nl('16·marine3.cone',{cite:'the cut-cone window technique',mk:()=>({t:pick([40,50,60,80,100])}),
  say:(p,x,nm)=>'a cut-cone window has a small face '+nm+' mm across and is '+p.t+' mm thick, its sides leaning at half a right angle so each moves out by the thickness: give its wide face’s width in mm',
  f:(x,p)=>{ const d=wh(x); return d&&d>=20&&d<=600?Q(d+2*p.t):null; },
  w:(x,p)=>W_r16marine3(Q(wh(x)+2*p.t),[['only one side is moved out',wh(x)+p.t],['the thickness is taken as the wide face',2*p.t],['each side is moved out by twice the thickness',wh(x)+4*p.t]]),
  ln:(x,p,r)=>qs(x)+' + 2 × '+p.t+' = '+r});
/* replaced-area: the reach each side of a thicker insert plate that puts back d × t, d t / (2 (T − t)) */
nl('16·marine3.reach',{cite:'the replaced-area technique',mk:()=>pick([{t:12,T:30},{t:10,T:25},{t:12,T:24},{t:8,T:20},{t:15,T:30},{t:10,T:30}]),
  say:(p,x,nm)=>'a hole '+nm+' mm across is cut through a pressure hull of '+p.t+' mm steel, and a plate '+p.T+' mm thick is welded in round it; give how far the plate must reach beyond each edge, in mm, to put back the steel the hole took',
  f:(x,p)=>{ const d=wh(x); if(!d||d<20||d>2000) return null; const r=Q(d*p.t,2*(p.T-p.t)); return r; },
  w:(x,p)=>{ const d=wh(x); return W_r16marine3(Q(d*p.t,2*(p.T-p.t)),[['the extra steel is put on one side of the hole only',Q(d*p.t,p.T-p.t)],['the plate’s whole thickness is counted, not its extra over the shell',Q(d*p.t,2*p.T)],['the hole’s half width is taken as the reach',Q(d,2)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.t+' ÷ (2 × ('+p.T+' − '+p.t+')) = '+r});
/* dive-life: the percentage of a window's rated dives used */
nl('16·marine3.life',{cite:'the dive-life technique',mk:()=>({R:pick([1000,500,600,1200,1000])}),
  say:(p,x,nm)=>'a cut-cone window is rated for '+p.R.toLocaleString('en-US')+' dives, and it has made '+nm+' dives so far; give the percentage of its rated dives used',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<p.R?Q(100*n,p.R):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16marine3(Q(100*n,p.R),[['the percentage still left is given',Q(100*(p.R-n),p.R)],['the share is not made a percentage',Q(n,p.R)],['the dives are taken as the percentage',n],['the rating is put over the dives',Q(100*p.R,n)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.R+' × 100 = '+r});
sd('16·marine3.counts','16·marine3','wall ratios, dives and hole widths',()=>pick([pick([20,30,40,50,60,100]),pick([100,200,250,300,400]),pick([100,150,200,600])]));
//@st
const F_r16marine3=a=>a.p/a.q;
const SI_r16marine3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16marine3=v=>nice(v)&&SI_r16marine3(v);
const ON_r16marine3=v=>nice(v); /* units the walk never writes with a front part (tonnes, square or cubic metres, degrees, hours, bending): plain nice() is enough */
const V_r16marine3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16marine3(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const VN_r16marine3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!ON_r16marine3(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16marine3=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* ring-frame: metres of depth to megapascals of the sea's extra push, a bar (0.1 MPa) for every ten metres */
T('16·marine3.push','16·marine3','metres','megapascals','the ring-frame technique',
  q=>{ if(F_r16marine3(q.v)>11000||F_r16marine3(q.v)<5) return null; const v=qd(q.v,Q(100)); return OK_r16marine3(v)?{}:null; },
  ()=>'that is the depth of a hull kept inside at the surface air’s pressure, and the sea pushes one bar, a tenth of a megapascal, harder for every ten metres down: find the extra push outside, in megapascals',
  (p,x)=>qd(x,Q(100)),
  (p,x)=>V_r16marine3(qd(x,Q(100)),[[qd(x,Q(10)),'the bars are taken as megapascals'],[qd(x,Q(1000)),'a bar is taken as a hundredth of a megapascal'],[qm(x,Q(10)),'the depth is multiplied by ten, not divided']]));
/* ring-frame: megapascals of sea push to the average squeeze in shell and ring, p r s/(t s + A) */
T('16·marine3.ring','16·marine3','megapascals','megapascals','the ring-frame technique',
  (q,c)=>{ if(F_r16marine3(q.v)>12) return null; const k=pk([[Q(3,2),Q(1,2),10,2500],[Q(3,2),Q(1,2),12,1500],[Q(2),Q(1,2),12,4000],[Q(1),Q(1,2),10,5000],[Q(1),Q(1,2),10,2500],[Q(2),Q(1,2),16,2000]].filter(([r,s,t,A])=>OK_r16marine3(qm(q.v,qd(qm(r,s),qa(qm(Q(t,1000),s),Q(A,1000000))))))); if(!k) return null; const [r,s,t,A]=k; return {r,s,t,A,f:qd(qm(r,s),qa(qm(Q(t,1000),s),Q(A,1000000)))}; },
  p=>'that is the sea’s extra push on a cylinder hull of radius '+D_r16marine3(p.r)+' m and a '+p.t+' mm shell, with rings of '+p.A.toLocaleString('en-US')+' mm² of section every '+D_r16marine3(p.s)+' m; the push across one side of a lengthwise cut, pressure times radius times bay, is shared by the shell strip and the ring by their areas: find the average squeeze in megapascals',
  (p,x)=>qm(x,p.f),
  (p,x)=>{ const tr=qd(p.r,Q(p.t,1000)), ring=qd(qm(p.r,p.s),Q(p.A,1000000)); return V_r16marine3(qm(x,p.f),[[qm(x,tr),'the rings are left out, the shell alone p r/t'],[qm(x,ring),'the ring is taken to carry the whole push'],[qm(x,qm(p.f,Q(2))),'the push on both sides of the cut is put on one side'],[qm(x,qd(p.f,Q(2))),'the push is shared by two cuts and halved again']]); });
/* crush-depth: megapascals of yield strength to the megapascals of sea push at which a sphere yields, 2σ t/r */
T('16·marine3.yield','16·marine3','megapascals','megapascals','the crush-depth technique',
  (q,c)=>{ if(F_r16marine3(q.v)<100||F_r16marine3(q.v)>2000) return null; const n=pk([50,40,20,25,100,30].filter(n=>OK_r16marine3(qm(q.v,Q(2,n))))); return n?{n}:null; },
  p=>'that is the yield strength of the steel of a sphere hull whose wall is a '+(p.n===20?'twentieth':p.n===25?'twenty-fifth':p.n===30?'thirtieth':p.n===40?'fortieth':p.n===50?'fiftieth':'hundredth')+' of its radius; a sphere squeezed by the sea yields at twice the strength times the wall over the radius: find that push in megapascals',
  (p,x)=>qm(x,Q(2,p.n)),
  (p,x)=>V_r16marine3(qm(x,Q(2,p.n)),[[qm(x,Q(1,p.n)),'a cylinder’s σ t/r is used for the sphere'],[qm(x,Q(1,2*p.n)),'the 2 is put below the line'],[qm(x,Q(2*p.n)),'the radius over the wall is used, not the wall over the radius']]));
/* float-ratio: tonnes of water a sphere's outside pushes aside to tonnes of shell, 3 (t/r)(ρs/ρw) */
T('16·marine3.shell','16·marine3','tonnes','tonnes','the float-ratio technique',
  (q,c)=>{ if(F_r16marine3(q.v)>5000) return null; const k=pk([['steel',Q(77,10),50],['steel',Q(77,10),25],['steel',Q(77,10),10],['titanium',Q(22,5),20],['titanium',Q(22,5),40],['titanium',Q(22,5),10],['titanium',Q(22,5),30]].filter(([m,d,n])=>ON_r16marine3(qm(q.v,qd(qm(Q(3),d),Q(n)))))); return k?{m:k[0],d:k[1],n:k[2]}:null; },
  p=>'that is the weight of sea water pushed aside by the outside of a '+p.m+' sphere hull whose wall is 1/'+p.n+' of its radius, and '+p.m+' is '+D_r16marine3(p.d)+' times as dense as sea water; the thin shell is about 3 times the wall over the radius of the ball’s volume: find the shell’s weight in tonnes',
  (p,x)=>qm(x,qd(qm(Q(3),p.d),Q(p.n))),
  (p,x)=>VN_r16marine3(qm(x,qd(qm(Q(3),p.d),Q(p.n))),[[qm(x,qd(p.d,Q(p.n))),'the 3 from the ball’s slope is left out'],[qm(x,qd(qm(Q(2),p.d),Q(p.n))),'a long cylinder’s 2 is used for the sphere'],[qm(x,Q(3,p.n)),'the metal’s density over the sea’s is left out']]));
/* replaced-area: millimetres of hole width to square millimetres of steel taken from the line of squeeze, d × t */
T('16·marine3.taken','16·marine3','millimetres','square millimetres','the replaced-area technique',
  (q,c)=>{ if(F_r16marine3(q.v)>2000||F_r16marine3(q.v)<10) return null; const t=pk([12,10,8,15,20,16].filter(t=>ON_r16marine3(qm(q.v,Q(t))))); return t?{t}:null; },
  p=>'that is the width of a round hole cut through a pressure hull of '+p.t+' mm steel, measured across the line along which the shell carries its squeeze: find the area of steel the hole takes from that line, in square millimetres',
  (p,x)=>qm(x,Q(p.t)),
  (p,x)=>VN_r16marine3(qm(x,Q(p.t)),[[qm(x,Q(2*p.t)),'the steel is counted on both faces of the shell'],[qm(x,Q(p.t,2)),'only half the hole is taken to cross the line'],[qm(x,Q(p.t,10)),'the shell’s millimetres are taken as centimetres the wrong way']]));
/* sea-seated: square metres inside a hatch's seal to the kilonewtons pressing it shut, p MPa × area × 1,000 */
T('16·marine3.seat','16·marine3','square metres','kilonewtons','the sea-seated technique',
  (q,c)=>{ if(F_r16marine3(q.v)>4) return null; const p=pk([Q(3,2),Q(1),Q(2),Q(1,2),Q(5),Q(10)].filter(p=>OK_r16marine3(qm(q.v,qm(p,Q(1000)))))); return p?{p}:null; },
  p=>'that is the area inside the seal of a hatch cover sitting on its collar outside a hull, at a depth where the sea pushes '+(qe(p.p,Q(1))?'1 megapascal':D_r16marine3(p.p)+' megapascals')+' harder than the air inside, and a megapascal on a square metre is 1,000 kilonewtons: find the force pressing the hatch shut, in kilonewtons',
  (p,x)=>qm(x,qm(p.p,Q(1000))),
  (p,x)=>V_r16marine3(qm(x,qm(p.p,Q(1000))),[[qm(x,p.p),'the meganewtons are read as kilonewtons'],[qm(x,qm(p.p,Q(100))),'a megapascal on a square metre is taken as 100 kilonewtons'],[qd(qm(p.p,Q(1000)),x),'the push is divided by the area'],[qm(x,qm(p.p,Q(10000))),'the bars are taken as megapascals']]));
/* dive-life: dives made to hours held at pressure, dives times the hours each */
T('16·marine3.hours','16·marine3','dives','hours','the dive-life technique',
  q=>{ if(q.v.q!==1||q.v.p>5000) return null; const h=pk([3,4,2,Q(3,2),Q(5,2)].map(Q).filter(h=>ON_r16marine3(qm(q.v,h)))); return h?{h}:null; },
  p=>'those are the dives a cut-cone window has made this season, each holding it at full depth for '+D_r16marine3(p.h)+' hours; its creep is counted in hours under pressure: find the time it has spent at depth, in hours',
  (p,x)=>qm(x,p.h),
  (p,x)=>VN_r16marine3(qm(x,p.h),[[x,'each dive is counted as one hour'],[qd(x,p.h),'the dives are divided by the hours'],[qm(x,qm(p.h,Q(2))),'the way down and the way up are each counted as a full stay']]));
SING['dives']='dive';
/* kept-push: litres of oil to the litres the bag must give, the push over oil's stiffness plus the cold shrink */
T('16·marine3.bag','16·marine3','litres','litres','the kept-push technique',
  (q,c)=>{ if(F_r16marine3(q.v)>2000) return null; const k=pk([[1500,20],[3000,20],[1500,10],[750,10],[3000,10],[750,20]].filter(([D,T])=>OK_r16marine3(qm(q.v,qa(Q(D,150000),Q(7*T,10000)))))); return k?{D:k[0],T:k[1],a:Q(k[0],150000),b:Q(7*k[1],10000)}:null; },
  p=>'that is the oil filling a machine taken to '+p.D.toLocaleString('en-US')+' m, where the sea pushes '+(p.D/100)+' megapascals; oil shrinks by the push over its stiffness of 1,500 megapascals, and cooling by '+p.T+' degrees shrinks it by 0.0007 a degree more: find the volume its bag must give, in litres',
  (p,x)=>qm(x,qa(p.a,p.b)),
  (p,x)=>V_r16marine3(qm(x,qa(p.a,p.b)),[[qm(x,p.a),'the cold shrink is left out'],[qm(x,p.b),'the shrink from the push is left out'],[qm(x,qa(qm(p.a,Q(10)),p.b)),'the push is taken in bars, not megapascals'],[qm(x,qa(p.a,Q(7,10000))),'the cold shrink is taken for one degree']]));
//@src
S('16·marine3.s_depth','16·marine3','metres','a submersible’s working depth',()=>{ const n=pk([150,300,500,1000,1500,2000,4000]), w=pk(WHO); return {v:Q(n),story:w+' plans a submersible dive at '+AT()+': down to '+n.toLocaleString('en-US')+' m.'}; });
S('16·marine3.s_steel','16·marine3','megapascals','a hull steel’s strength',()=>{ const n=pk([700,450,550,355,315,600]), w=pk(WHO); return {v:Q(n),story:w+' reads a test sheet for a pressure hull’s steel at '+AT()+': it yields at '+n+' megapascals.'}; });
S('16·marine3.s_lift','16·marine3','tonnes','water a sphere pushes aside',()=>{ const n=pk([5,10,20,25,50]), w=pk(WHO); return {v:Q(n),story:w+' works out the sea water a deep submersible’s sphere hull pushes aside at '+AT()+': '+n+' tonnes.'}; });
S('16·marine3.s_dives','16·marine3','dives','a window’s season',()=>{ const n=pk([50,100,150,200,250,300]), w=pk(WHO); return {v:Q(n),story:w+' counts a passenger submersible’s dives for the season at '+AT()+': '+n+' dives.'}; });
