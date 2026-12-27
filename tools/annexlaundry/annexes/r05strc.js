/* 5·strc How Do Builders Count Bricks, Slates and Mix? (structural, rung 5). Techniques: take-off, lap-and-step, coat, bank,
   storeys. Numbers only from the page: 60 bricks a square metre and a twentieth for waste (12 m² gives 720, then 756); brick at 50
   coins a square metre, a tenth on the whole for the unseen (830 to 913); slates 500 by 250 mm with a 100 mm overlap, step 200 mm,
   20 a square metre; coats 10, 8 and 2 mm, mixes 1 to 3 and 1 to 1 by volume; painting 1.5 m² a day; a bank whose layers fall by one
   bag, 6 + 5 + 4 + 3 = 18, two bags a metre; floor share 2, cover share a half, height 15 m in storeys of 3 m (4 storeys).
   Other slates, mixes, banks and plot rules are made-up cases.
   All techniques linked. */
//@nl
const W_r05strc=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* bank: the bags in a cross-section, a falling run from a top of t bags to a base of b */
nl('5·strc.run',{cite:'the bank technique',mk:()=>({t:pick([1,2,3])}),
  say:(p,x,nm)=>'a sandbag bank is '+nm+' bags across at its base, each layer one bag narrower, up to a top layer of '+p.t+' bag'+(p.t===1?'':'s')+'; give the bags in one cross-section',
  f:(x,p)=>{ const b=wh(x); if(b===null||b<=p.t) return null; const r=b*(b+1)/2-(p.t-1)*p.t/2; return r<=999?Q(r):null; },
  w:(x,p)=>{ const b=wh(x), r=b*(b+1)/2-(p.t-1)*p.t/2; return W_r05strc(Q(r),[['the run is taken all the way up to 1 bag',b*(b+1)/2],['the doubled sum is not halved',b*(b+1)-(p.t-1)*p.t],['the layers are counted, not the bags',b-p.t+1],['every layer is taken as wide as the base',b*(b-p.t+1)]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)+1)+' ÷ 2 − '+(p.t-1)+' · '+p.t+' ÷ 2 = '+r});
/* storeys: the smaller of the floor share over the cover share and the height limit in storeys */
nl('5·strc.storeys',{cite:'the storeys technique',mk:()=>({c:pick([Q(1,2),Q(1,3),Q(2,5)]),H:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a plot’s rules allow a floor share of '+nm+', a cover share of '+qs(p.c)+', and a height of '+p.H+' storeys; give the storeys allowed',
  f:(x,p)=>{ if(!qpos(x)||x.q>2) return null; const v=qd(x,p.c), s=Math.floor(v.p/v.q); return s>=1&&s<=30?Q(Math.min(s,p.H)):null; },
  w:(x,p)=>{ const v=qd(x,p.c), s=Math.floor(v.p/v.q), r=Math.min(s,p.H); return W_r05strc(Q(r),[['the height limit alone is used',p.H],['the floor share alone is used, the height forgotten',s],['the floor share is multiplied by the cover share',qm(x,p.c)],['the larger of the two limits is taken',Math.max(s,p.H)],['the floor share is taken as the storeys',x],['the storeys are rounded up',Math.ceil(v.p/v.q)]]); },
  ln:(x,p,r)=>{ const v=qd(x,p.c); return qs(x)+' ÷ '+qs(p.c)+' = '+qs(v)+', height '+p.H+': the smaller, '+r; }});
sd('5·strc.counts','5·strc','bags across a base and floor shares',()=>pick([pick([4,5,6,7,8,10,12]),pick([1,2,3,Q(3,2),Q(5,2)])]));
//@st
const V_r05strc=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['bricks']='brick';
SING['slates']='slate';
/* take-off: square metres of brickwork to bricks to order, 60 a square metre and a twentieth for waste */
T('5·strc.bricks','5·strc','square metres','bricks','the take-off technique',
  q=>nice(qm(q.v,Q(63)))&&qf(q.v)*63<=99999?{}:null,
  ()=>'that is the face of a wall of brickwork measured off a drawing; a square metre of it takes 60 bricks, and a twentieth more is ordered for cutting and breakage: find the bricks to order',
  (p,x)=>qm(x,Q(63)),
  (p,x)=>V_r05strc(qm(x,Q(63)),[[qm(x,Q(60)),'the share for waste is forgotten'],[qm(x,Q(66)),'a tenth is added, not a twentieth'],[qm(x,Q(57)),'the twentieth is taken off, not added']]));
/* take-off: square metres of brickwork to coins at its rate */
T('5·strc.price','5·strc','square metres','coins','the take-off technique',
  q=>{ const r=pk([50,40,60].filter(r=>nice(qm(q.v,Q(r)))&&qf(q.v)*r<=99999)); return r?{r}:null; },
  p=>'that is a wall’s brickwork measured off a drawing in the unit its rate is given in, and the rate is '+p.r+' coins a square metre: find the amount for that line of the bill in coins',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V_r05strc(qm(x,Q(p.r)),[[qd(x,Q(p.r)),'the area is divided by the rate'],[qa(x,Q(p.r)),'the rate is added to the area'],[qm(x,Q(60)),'the bricks a square metre are taken as the price']]));
/* take-off: the items' total to the whole price, a tenth added for the unseen */
T('5·strc.unseen','5·strc','coins','coins','the take-off technique',
  q=>nice(qm(q.v,Q(11,10)))?{}:null,
  ()=>'that is what the items of a building bill add to, and a tenth of the whole is added for what the drawing does not show: find the price in coins',
  (p,x)=>qm(x,Q(11,10)),
  (p,x)=>V_r05strc(qm(x,Q(11,10)),[[qd(x,Q(10)),'only the tenth is given'],[qa(x,Q(10)),'ten coins are added, not a tenth'],[qm(x,Q(21,20)),'a twentieth is added, the share for waste']]));
/* lap-and-step: square metres of roof to slates, a square metre over the step times the slate's width */
T('5·strc.slates','5·strc','square metres','slates','the lap-and-step technique',
  q=>{ const c=pk([[500,250,100],[600,300,100],[400,200,80],[500,250,150]].filter(([L,W,o])=>{ const v=qm(q.v,Q(2000000,(L-o)*W)); return nice(v)&&qf(v)<=99999; })); return c?{L:c[0],W:c[1],o:c[2]}:null; },
  p=>'that is a roof slope to be slated with slates '+p.L+' mm long and '+p.W+' mm wide, each covering the slate two rows below by '+p.o+' mm; a slate is two steps long plus the overlap, and a square metre is a million square millimetres: find the slates',
  (p,x)=>qm(x,Q(2000000,(p.L-p.o)*p.W)),
  (p,x)=>V_r05strc(qm(x,Q(2000000,(p.L-p.o)*p.W)),[[qm(x,Q(1000000,(p.L-p.o)*p.W)),'the step is taken as the length less the overlap, not halved'],[qm(x,Q(1000000,p.L*p.W)),'each slate is taken to show its whole face'],[qm(x,Q(2000000,p.L*p.W)),'the overlap is forgotten']]));
/* coat: square metres of wall to cubic metres of plaster, area times thickness */
T('5·strc.coat','5·strc','square metres','cubic metres','the coat technique',
  q=>{ const t=pk([10,8,2,12].filter(t=>nice(qm(q.v,Q(t,1000))))); return t?{t}:null; },
  p=>'that is a wall to be plastered with a coat '+p.t+' mm thick; the coat’s volume is the area times the thickness: find it in cubic metres',
  (p,x)=>qm(x,Q(p.t,1000)),
  (p,x)=>V_r05strc(qm(x,Q(p.t,1000)),[[qm(x,Q(p.t)),'the thickness is left in millimetres'],[qm(x,Q(p.t,100)),'a millimetre is taken as a hundredth of a metre'],[qm(x,Q(p.t,10000)),'a millimetre is taken as a ten-thousandth of a metre']]));
/* coat: a coat's volume to the lime in it, one part over the sum of the parts */
T('5·strc.lime','5·strc','cubic metres','cubic metres','the coat technique',
  q=>{ const m=pk([[1,3],[1,2],[1,4],[2,5]].filter(([a,b])=>nice(qm(q.v,Q(a,a+b))))); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is the volume of a plaster coat mixed '+p.a+' part'+(p.a===1?'':'s')+' lime to '+p.b+' parts sand by volume: find the lime in cubic metres',
  (p,x)=>qm(x,Q(p.a,p.a+p.b)),
  (p,x)=>V_r05strc(qm(x,Q(p.a,p.a+p.b)),[[qm(x,Q(p.a,p.b)),'the lime is taken over the sand, not over the sum of the parts'],[qm(x,Q(p.b,p.a+p.b)),'the sand is given, not the lime'],[qm(x,Q(p.a,p.a+p.b+1)),'one part too many is counted']]));
/* coat: square metres of wet-lime painting to days, one day's patch at a time */
T('5·strc.days','5·strc','square metres','days','the coat technique',
  (q,c)=>{ const r=pk([Q(3,2),Q(2),Q(1),Q(5,2)].filter(r=>{ const v=qd(q.v,r); return v.q===1&&v.p<=60; })); return r?{r}:null; },
  p=>'that is a picture to be painted in wet lime, a fresh patch of plaster laid each morning over only what can be painted that day, '+qs(p.r)+' m² a day: find the days it takes',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r05strc(qd(x,p.r),[[qm(x,p.r),'the area is multiplied by the day’s patch'],[qa(qd(x,p.r),Q(1)),'a day is added for the last patch'],[qd(x,qm(p.r,Q(2))),'two patches are taken to go on each day']]));
/* bank: metres of bank to bags, the cross-section's bags times 2 bags a metre */
T('5·strc.bags','5·strc','metres','bags','the bank technique',
  q=>{ const n=pk([18,10,6,15,21].filter(n=>{ const v=qm(q.v,Q(2*n)); return v.q===1&&v.p<=99999; })); return n?{n}:null; },
  p=>'that is the length of a sandbag bank whose cross-section holds '+p.n+' bags, each bag lying 0.5 m along the bank: find the bags it takes',
  (p,x)=>qm(x,Q(2*p.n)),
  (p,x)=>V_r05strc(qm(x,Q(2*p.n)),[[qm(x,Q(p.n)),'one bag is taken to fill each metre of a layer'],[qm(x,Q(2)),'the cross-section is forgotten'],[qm(x,Q(p.n,2)),'each bag is taken as two metres long']]));
/* storeys: square metres of plot to the floor area allowed, by the floor share */
T('5·strc.floor','5·strc','square metres','square metres','the storeys technique',
  q=>{ const s=pk([Q(2),Q(3),Q(3,2),Q(5,2)].filter(s=>nice(qm(q.v,s)))); return s?{s}:null; },
  p=>'that is the area of a building plot, and the town allows the floors of a building on it, all storeys added, to come to '+qs(p.s)+' times the plot’s area: find the floor area allowed in square metres',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r05strc(qm(x,p.s),[[qd(x,p.s),'the plot is divided by the floor share'],[qm(x,Q(1,2)),'the cover share is used, not the floor share'],[qa(x,p.s),'the floor share is added']]));
//@src
S('5·strc.s_wall','5·strc','square metres','a wall off a drawing',()=>{ const n=pk([8,10,12,15,20,24,30]), w=pk(WHO); return {v:Q(n),story:w+' measures a wall off a drawing at '+AT()+': its face is '+n+' square metres.'}; });
S('5·strc.s_bank','5·strc','metres','a stretch of riverside',()=>{ const n=pk([10,20,25,40,50]), w=pk(WHO); return {v:Q(n),story:w+' paces out a stretch of riverside to bank at '+AT()+': '+n+' metres.'}; });
