/* 8·chme6 How Are Rocks Crushed and Ground to Powder? (chemical engineering, rung 8). Techniques: crushing, tumbling-mill,
   grinding-energy, hammer-and-roll, jet-mill. Numbers only from the page: crush ratios of about 4 to 8 a stage, stage ratios
   multiplying (6.25 × 4 × 4 = 100); mills run at 65% to 80% of the pinning speed, which falls as the square root of the drum's
   width; energy a tonne = 10 × grind index × (1/√P − 1/√F), index 15 kWh a tonne, F = 10,000 µm; 20 times finer makes 8,000 grains
   from one. Other product sizes and lump sizes are made-up cases. No link: the hammer-and-roll technique's one figure, the tip
   speed π × 0.9 × 30, and the pinning speed itself (π and the root of a non-square) give no exact number at this rung. */
//@nl
const W_r08chme6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* crushing: the fewest stages of crush ratio r whose product reaches the whole ratio */
nl('8·chme6.stages',{cite:'the crushing technique',mk:()=>({r:pick([4,5,6])}),
  say:(p,x,nm)=>'rock must be reduced by a whole crush ratio of '+nm+', and each stage gives a ratio of '+p.r+', the stages’ ratios multiplying; give the fewest stages that reach it',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<=p.r||n>999) return null; let k=1; while(Math.pow(p.r,k)<n) k++; return Q(k); },
  w:(x,p)=>{ const n=wh(x); let k=1; while(Math.pow(p.r,k)<n) k++; return W_r08chme6(Q(k),[['the stages’ ratios are added, not multiplied',Q(Math.ceil(n/p.r))],['one stage fewer is taken, falling short of the ratio',Q(k-1)],['a stage too many is added for safety',Q(k+1)]]); },
  ln:(x,p,r)=>{ const k=wh(r); return p.r+'^'+k+' = '+Math.pow(p.r,k)+' ≥ '+qs(x)+(k>1?' > '+Math.pow(p.r,k-1)+' = '+p.r+'^'+(k-1):'')+', so stages = '+r; }});
/* jet-mill: a grain broken to grains k times finer makes k³ of them */
nl('8·chme6.grains',{cite:'the jet-mill technique',mk:()=>({}),
  say:(p,x,nm)=>'a jet mill breaks a grain into grains '+nm+' times finer, the mass the same; give how many grains it makes from one',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(n*n*n):null; },
  w:x=>{ const n=wh(x); return W_r08chme6(Q(n*n*n),[['the size ratio is squared, not cubed',Q(n*n)],['the size ratio is tripled, not cubed',Q(3*n)],['one grain is taken for each step of the ratio',Q(n)]]); },
  ln:(x,p,r)=>'grains from one = '+qs(x)+'³ = '+r});
sd('8·chme6.ratios','8·chme6','crush and size ratios',()=>pick([pick([16,25,36,64,100,125,216]),pick([2,3,4,5,6,8])]));
//@st
const V_r08chme6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* crushing: millimetres of feed to the largest piece let out, over the crush ratio */
T('8·chme6.crush','8·chme6','millimetres','millimetres','the crushing technique',
  q=>{ const r=pk([4,5,6,8].filter(r=>nice(qd(q.v,Q(r)))&&qf(q.v)<=2000&&qf(q.v)>=4*r)); return r?{r}:null; },
  p=>'that is the largest lump fed to a crusher, which squeezes it between closing steel faces with a crush ratio of '+p.r+': find the largest piece it lets out, in millimetres',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V_r08chme6(qd(x,Q(p.r)),[[qm(x,Q(p.r)),'the size is multiplied by the ratio'],[qd(x,Q(p.r*p.r)),'the ratio is used twice, as if two stages'],[qd(x,Q(2*p.r)),'the ratio is doubled']]));
/* tumbling-mill: the pinning speed to the running speed, s% of it */
T('8·chme6.run','8·chme6','turns a minute','turns a minute','the tumbling-mill technique',
  q=>{ const s=pk([65,70,75,80].filter(s=>nice(qm(q.v,Q(s,100)))&&qf(q.v)<=1500)); return s?{s}:null; },
  p=>'that is a tumbling mill’s pinning speed, at which its balls ride round with the shell and stop falling, and the mill is run at '+p.s+'% of it: find its running speed in turns a minute',
  (p,x)=>qm(x,Q(p.s,100)),
  (p,x)=>V_r08chme6(qm(x,Q(p.s,100)),[[qm(x,Q(100-p.s,100)),'the share below the pinning speed is taken'],[qm(x,Q(100,p.s)),'the pinning speed is divided by the share'],[x,'the mill is run at the pinning speed itself']]));
/* tumbling-mill: a drum's pinning speed to that of a drum k² times as wide, falling as the square root of the width */
T('8·chme6.wide','8·chme6','turns a minute','turns a minute','the tumbling-mill technique',
  q=>{ const k=pk([2,3].filter(k=>nice(qd(q.v,Q(k)))&&qf(q.v)<=1500)); return k?{k}:null; },
  p=>'that is the pinning speed of a tumbling mill’s drum, and another drum is '+(p.k*p.k)+' times as wide; the pinning speed falls as the square root of the width: find the wider drum’s pinning speed in turns a minute',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r08chme6(qd(x,Q(p.k)),[[qd(x,Q(p.k*p.k)),'the speed is divided by the width ratio, not its square root'],[qm(x,Q(p.k)),'the wider drum is taken to pin at more turns'],[x,'the turns a minute are kept']]));
/* grinding-energy: tonnes of ore an hour to the mill's power in kilowatts, 10 × 15 × (1/√P − 1/√10,000) a tonne */
T('8·chme6.energy','8·chme6','tonnes','kilowatts','the grinding-energy technique',
  q=>{ const c=pk([[100,10],[25,5],[400,20],[2500,50],[1600,40]].filter(([P,r])=>{ const v=qm(q.v,qm(Q(150),Q(100-r,100*r))); return nice(v)&&qf(q.v)<=500&&qf(v)<=60000&&qf(v)>=1; })); return c?{P:c[0],r:c[1]}:null; },
  p=>'that is the ore fed to a mill each hour, ground from a four-fifths size of 10,000 µm to '+p.P.toLocaleString('en-US')+' µm; its grind index is 15, and the energy a tonne, in kilowatt-hours, is 10 times the index times one over the square root of the product’s size less one over the square root of the feed’s: find the mill’s power in kilowatts',
  (p,x)=>qm(x,qm(Q(150),Q(100-p.r,100*p.r))),
  (p,x)=>V_r08chme6(qm(x,qm(Q(150),Q(100-p.r,100*p.r))),[[qm(x,Q(150,p.r)),'the feed’s term is left out'],[qm(x,qm(Q(15),Q(100-p.r,100*p.r))),'the 10 is left out'],[qm(x,qm(Q(150),Q(10000-p.P,10000*p.P))),'the sizes are used without their square roots']]));
//@src
S('8·chme6.s_pin','8·chme6','turns a minute','a ball mill’s pinning speed',()=>{ const n=pk([20,24,28,30,40]), w=pk(WHO); return {v:Q(n),story:w+' works out a ball mill’s pinning speed at '+AT()+': '+n+' turns a minute.'}; });
S('8·chme6.s_lump','8·chme6','millimetres','the largest lump from a quarry face',()=>{ const n=pk([400,600,800,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' measures the largest lump dug at a quarry face at '+AT()+': '+n.toLocaleString('en-US')+' mm across.'}; });
S('8·chme6.s_ore','8·chme6','tonnes','ore for a grinding mill in an hour',()=>{ const n=pk([20,40,100,200,300]), w=pk(WHO); return {v:Q(n),story:w+' reads the feed to a grinding mill at '+AT()+': '+n+' tonnes of crushed ore in an hour.'}; });
