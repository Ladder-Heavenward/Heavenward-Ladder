/* 5·inde3 How Much Light Does a Task Need? (industrial engineering, rung 5: fractions allowed). Techniques: task-light, glare,
   lumen-method. Numbers only from the page: the scale of steps 100, 150, 200, 300, 500, 750, 1000, 1500, 2000 lux, raised a step for
   dark, low-contrast or long work and lowered a step for coarse or brief work, a rate between steps taking the step above; a lux is
   a lumen landing on each square metre (5000 lumens over 10 square metres is 500 lux); whiteness: parts 0.4, black top 0.05, grey top 0.2, white paper 0.8, green board 0.2; task to near
   surround within 3 to 1; lamps of 20 000 lumens, reaching share 0.7, keeping share 0.8; a shop 30 m by 15 m, 450 square metres, at 500
   lux; 20.1 rounded up to 21 = 7 × 3; spacing at most one and a half times the hanging height. Other lamps, shares and halls are cases.
   New unit: thousand lumens, the light lamps send out or that lands on a plane (no unit of the web means light flux; counted in
   thousands so a hall's light stays within five digits). It comes from square metres and leads out to lux and lamps.
   All techniques linked. The lumen method run the other way (lamps hung to the light rate kept) was tried and dropped: it was almost
   never reached in the deals, and the need, lamps and rate links already carry the technique. */
//@nl
const W_r05inde3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* glare: under one light rate two matt surfaces glow in the ratio of their whiteness */
nl('5·inde3.glow',{cite:'the glare technique',mk:()=>({t:pick([Q(2,5),Q(4,5)])}),
  say:(p,x,nm)=>'a matt task of whiteness '+qs(p.t)+' lies on a matt near surround of whiteness '+nm+', both under one light rate; give how many times the surround’s glow the task glows',
  f:(x,p)=>qpos(x)&&qlt(x,p.t)?qd(p.t,x):null,
  w:(x,p)=>W_r05inde3(qd(p.t,x),[['the ratio is turned upside down',qd(x,p.t)],['the glows are compared by their difference, not their ratio',qsub(p.t,x)],['the two whitenesses are multiplied',qm(p.t,x)]]),
  ln:(x,p,r)=>'glow ratio = whiteness ratio = '+qs(p.t)+' ÷ '+qs(x)+' = '+r});
/* lumen-method: a lamp count, already rounded up, then rounded up again to fill a neat grid of r equal rows */
nl('5·inde3.grid',{cite:'the lumen-method technique',mk:()=>({r:pick([2,3,4])}),
  say:(p,x,nm)=>'a lamp count by the lumen method comes to '+nm+' lamps, already rounded up; they are to hang in a neat grid of '+p.r+' equal rows; give the lamps hung',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.r&&n<=200&&n%p.r!==0?Q(p.r*Math.ceil(n/p.r)):null; },
  w:(x,p)=>{ const n=wh(x), k=Math.ceil(n/p.r); return W_r05inde3(Q(p.r*k),[['the grid is rounded down, leaving the room short',p.r*Math.floor(n/p.r)],['the lamps in one row are given, not the whole grid',k],['a whole extra row is added',p.r*(k+1)],['the count is hung as it is, with rows of different lengths',n]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.r+' rows, rounded up to '+Math.ceil(wh(x)/p.r)+' a row: '+p.r+' × '+Math.ceil(wh(x)/p.r)+' = '+r});
sd('5·inde3.counts','5·inde3','whiteness shares and lamp counts',()=>pick([pick([Q(1,20),Q(1,10),Q(1,5),Q(3,10),Q(1,4),Q(2,5)]),pick([10,11,13,17,20,21,22,25,26,31])]));
//@st
const V_r05inde3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const ST_r05inde3=[100,150,200,300,500,750,1000,1500,2000];
SING['thousand lumens']='thousand lumens';
/* task-light: a light rate moved one step up or down the scale of steps, or set to the lowest step that gives at least that much */
T('5·inde3.step','5·inde3','lux','lux','the task-light technique',
  (q,c)=>{ const v=qf(q.v); if(!(v>=100&&v<2000)) return null; const S=ST_r05inde3, i=S.indexOf(v), on=q.v.q===1&&i>=0;
    if(!on){ const k=S.findIndex(s=>s>v); return {on:false,i:k,d:0,r:S[k]}; } const d=pk([1,-1].filter(d=>i+d>=0&&i+d<S.length)); return {on:true,i,d,r:S[i+d]}; },
  p=>'that is the light rate worked out for a task, set against the scale of steps 100, 150, 200, 300, 500, 750, 1000, 1500, 2000 lux; '+(!p.on?'it falls between steps, so the task gets the lowest step that gives at least that much':'the task is '+(p.d>0?'dark, low in contrast or worked at all day, so it is raised one step':'large and brief, so it is lowered one step'))+': find the light rate it gets, in lux',
  (p,x)=>Q(p.r),
  (p,x)=>{ const S=ST_r05inde3, i=p.i, d=p.d||1; return V_r05inde3(Q(p.r),p.on?[[S[i-d]!=null?Q(S[i-d]):null,'the step is taken the wrong way'],[S[i+2*d]!=null?Q(S[i+2*d]):null,'it is moved two steps, not one'],[d>0?qm(x,Q(3,2)):qm(x,Q(2,3)),'every step is taken as exactly a half more'],[qa(x,Q(50*d)),'the step is taken as a fixed 50 lux'],[d>0?qm(x,Q(2)):qm(x,Q(1,2)),'a step is taken to double the light']]
      :[[S[i-1]!=null?Q(S[i-1]):null,'the step below is taken, leaving the task short'],[S[i+1]!=null?Q(S[i+1]):null,'a whole further step is added'],[x,'the worked-out rate is kept off the scale'],[qm(x,Q(3,2)),'a half more is added to the worked-out rate']]); });
/* lumen-method: the floor area to the light that must land on the work plane, at a light rate from the scale */
T('5·inde3.need','5·inde3','square metres','thousand lumens','the lumen-method technique',
  q=>{ const E=pk([300,500,750,1000].filter(E=>qf(q.v)<=5000&&nice(qm(q.v,Q(E,1000))))); return E?{E}:null; },
  p=>'that is the floor area of a hall to be lit to '+p.E+' lux on its work plane, a lux being one lumen landing on each square metre: find the light that must land on the plane, in thousand lumens',
  (p,x)=>qm(x,Q(p.E,1000)),
  (p,x)=>{ const i=ST_r05inde3.indexOf(p.E); return V_r05inde3(qm(x,Q(p.E,1000)),[[qm(x,Q(p.E)),'the lumens are not put in thousands'],[qd(Q(p.E,1000),x),'the light rate is divided by the area, not multiplied'],[qm(x,Q(ST_r05inde3[i-1],1000)),'the near surround’s rate, one step lower, is used for the whole plane'],[qa(x,Q(p.E,1000)),'the light rate is added to the area']]); });
/* lumen-method: light that must land to lamps, each lamp's lumens times the reaching and keeping shares, rounded up */
T('5·inde3.lamps','5·inde3','thousand lumens','lamps','the lumen-method technique',
  (q,c)=>{ const m=pk([[20,Q(7,10),Q(4,5)],[20,Q(7,10),Q(4,5)],[10,Q(3,5),Q(4,5)],[20,Q(1,2),Q(4,5)],[15,Q(2,3),Q(9,10)]].filter(m=>{ const n=qf(q.v)/(m[0]*qf(m[1])*qf(m[2])); return n>=2&&n<=150; })); return m?{F:m[0],u:m[1],k:m[2]}:null; },
  p=>'that is the light that must land on a work plane; each lamp gives '+p.F+' thousand lumens, a reaching share of '+qs(p.u)+' of it lands on the plane in a clean room, and a keeping share of '+qs(p.k)+' is left just before cleaning: find the count of lamps needed, rounded up',
  (p,x)=>Q(Math.ceil(qf(qd(x,qm(Q(p.F),qm(p.u,p.k))))-1e-9)),
  (p,x)=>{ const c=v=>Q(Math.ceil(qf(v)-1e-9)); return V_r05inde3(c(qd(x,qm(Q(p.F),qm(p.u,p.k)))),[[Q(Math.floor(qf(qd(x,qm(Q(p.F),qm(p.u,p.k)))))),'the count is rounded down'],[c(qd(x,Q(p.F))),'the reaching and keeping shares are left out'],[c(qd(x,qm(Q(p.F),p.u))),'the keeping share for dirt and ageing is left out'],[c(qm(qd(x,Q(p.F)),qm(p.u,p.k))),'the shares are multiplied on top instead of below']]); });
/* lumen-method: the maker's spacing limit, one and a half times the hanging height */
T('5·inde3.spacing','5·inde3','metres','metres','the lumen-method technique',
  (q,c)=>qf(q.v)>=2&&qf(q.v)<=20&&nice(qm(q.v,Q(3,2)))?{}:null,
  ()=>'that is how high a row of high-bay lamps hangs above the work plane, and the maker lets them stand no farther apart than one and a half times that height, or the floor between them falls dark: find the widest spacing, in metres',
  (p,x)=>qm(x,Q(3,2)),
  (p,x)=>V_r05inde3(qm(x,Q(3,2)),[[qm(x,Q(2,3)),'the height is divided by one and a half, not multiplied'],[qm(x,Q(3)),'one and a half is counted on each side of a lamp'],[qa(x,Q(3,2)),'one and a half metres are added to the height']]));
/* lumen-method: light landing evenly on a floor to the light rate */
T('5·inde3.rate','5·inde3','thousand lumens','lux','the lumen-method technique',
  q=>{ const A=pk([10,20,50,100,200,450].filter(A=>{ const v=qd(qm(q.v,Q(1000)),Q(A)); return nice(v)&&qf(v)>=50&&qf(v)<=5000; })); return A?{A}:null; },
  p=>'that is the light landing evenly on a floor of '+p.A+' square metres: find the light rate on it, in lux',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.A)),
  (p,x)=>V_r05inde3(qd(qm(x,Q(1000)),Q(p.A)),[[qd(x,Q(p.A)),'the lumens are left in thousands'],[qm(qm(x,Q(1000)),Q(p.A)),'the light is multiplied by the area, not divided'],[qd(Q(p.A),x),'the area is divided by the light']]));
//@src
S('5·inde3.s_shop','5·inde3','square metres','a machine shop floor',()=>{ const [a,b]=pk([[30,15],[20,10],[40,20],[24,15],[30,20]]), w=pk(WHO); return {v:Q(a*b),story:w+' measures a new machine shop at '+AT()+': '+a+' m long and '+b+' m wide, a floor of '+a*b+' square metres.'}; });
S('5·inde3.s_hang','5·inde3','metres','lamps hung over a work plane',()=>{ const n=pk([4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' hangs high-bay lamps over the benches at '+AT()+': '+n+' metres above the work plane.'}; });
S('5·inde3.s_lamps','5·inde3','lamps','lamps already hung',()=>{ const n=pk([14,20,21,24,28,30]), w=pk(WHO); return {v:Q(n),story:w+' counts the high-bay lamps already hung over a shop floor at '+AT()+': '+n+' lamps.'}; });
