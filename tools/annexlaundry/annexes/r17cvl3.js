/* 17·cvl3 How Long Must Water or Food Be Treated to Be Safe? (civil engineering, rung 17). Techniques: tenfold-time, heat-count,
   tenfold-energy, chlorine, sludge-age, oxygen-demand, dust-catch. Numbers only from the page: D = 0.21 min, twelve tenfold cuts, 2.52 min;
   kill rate 10^((T − 121.1)/z), z = 10, 0.1 at 111.1 °C and 10 at 131.1 °C; 0.5 kGy for a food germ (five cuts, 2.5) and 3.6 for the
   spore (twelve, 43), one gray a joule a kilogram; tenfold product 15 mg min/L, 3 cuts 45; safe time a share of V/Q, 0.1 open, 0.5 fair
   walls; sludge 9,000 kg held, 600 drawn a day, 15 days; y₁₀/y₅ = 1 + e^(−5k) (264/200), L₀ = y₅ over one less that share; doubling the
   plate area squares the share that escapes. Other times, masses, ratios and shares are made-up cases.
   No link: the heat count’s strip sums need a table of kill rates, not one amount; the least sludge age 1/k needs ln 2; the spinner’s cut
   size is a root of non-squares, and the plate catch for a given area needs e. */
//@nl
const W_r17cvl3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* tenfold-energy: n tenfold cuts take n times the tenfold energy */
nl('17·cvl3.dose',{cite:'the tenfold-energy technique',mk:()=>pick([{a:Q(1,2),g:'a common food germ in chilled meat, tenfold energy 0.5 kGy'},{a:Q(18,5),g:'the hardiest spore, tenfold energy 3.6 kGy'}]),
  say:(p,x,nm)=>'a treatment by rays must make '+nm+' tenfold cuts of '+p.g+'; give the energy per kilogram it needs, in kilograys',
  f:(x,p)=>{ const n=wh(x); return n>=2&&n<=20?qm(x,p.a):null; },
  w:(x,p)=>W_r17cvl3(qm(x,p.a),[['the cuts are added to the tenfold energy',qa(x,p.a)],['the cuts are divided by the tenfold energy',qd(x,p.a)],['one cut is taken as enough',p.a],['the tenfold energy is taken tenfold for each cut',qm(qm(x,p.a),Q(10))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.a)+' = '+r});
/* chlorine: the cuts made are concentration times time over the tenfold product */
nl('17·cvl3.chlorine',{cite:'the chlorine technique',mk:()=>({t:pick([15,10,20,30])}),
  say:(p,x,nm)=>'water gets '+nm+' milligram-minutes a litre of chlorine, concentration times time, and a germ’s tenfold product is '+p.t+'; give the tenfold cuts it makes',
  f:(x,p)=>qpos(x)&&qlt(Q(p.t-1),x)?qd(x,Q(p.t)):null,
  w:(x,p)=>W_r17cvl3(qd(x,Q(p.t)),[['the product is put over the dose',qd(Q(p.t),x)],['the product is taken off the dose',qsub(x,Q(p.t))],['the cuts are taken as a share of ten',qd(x,Q(10*p.t))],['the dose is taken as the cuts',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.t+' = '+r});
/* dust-catch: k times the plate area raises the escaping share to the power k */
nl('17·cvl3.plates',{cite:'the dust-catch technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a charged-plate cleaner lets '+nm+' of the dust escape; give the share that escapes when its plate area is made '+(p.k===2?'twice':'three times')+' as large, the flow the same',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(1))) return null; let r=Q(1); for(let i=0;i<p.k;i++) r=qm(r,x); return r; },
  w:(x,p)=>{ let r=Q(1); for(let i=0;i<p.k;i++) r=qm(r,x); return W_r17cvl3(r,[['the escaping share is divided by the area’s factor',qd(x,Q(p.k))],['the catch is given, not the escaping share',qsub(Q(1),r)],['the catch is taken to grow with the area',qsub(Q(1),qm(qsub(Q(1),x),Q(p.k)))],['the area is taken to change nothing',x]]); },
  ln:(x,p,r)=>qs(x)+'^'+p.k+' = '+r});
sd('17·cvl3.counts','17·cvl3','cuts, doses and shares',()=>pick([pick([3,5,6,12]),pick([45,50,30,60,90]),pick([Q(1,2),Q(1,3),Q(1,4),Q(1,10)])]));
//@st
const SI_r17cvl3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17cvl3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17cvl3(v);
const V_r17cvl3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17cvl3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['kilograys']='kilogray';
const qsub2_r17cvl3=(a,b)=>qa(a,qn(b));
/* tenfold-time: a germ's tenfold time to the treatment for n tenfold cuts */
T('17·cvl3.treat','17·cvl3','minutes','minutes','the tenfold-time technique',
  q=>{ const c=pk([[12,'the hardiest spore in a can of a low-acid food'],[5,'a germ in a food kept chilled'],[3,'a germ in a food acid enough']].filter(c=>qf(q.v)<=20&&OK_r17cvl3(qm(q.v,Q(c[0]))))); return c?{n:c[0],g:c[1]}:null; },
  p=>'that is the tenfold time of '+p.g+' at a fixed temperature, the time that cuts its live count tenfold, and the treatment must make '+p.n+' tenfold cuts: find the treatment time in minutes',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r17cvl3(qm(x,Q(p.n)),[[qa(x,Q(p.n)),'the cuts are added to the tenfold time'],[qd(x,Q(p.n)),'the tenfold time is divided by the cuts'],[qm(x,Q(10*p.n)),'each cut is taken as ten tenfold times'],[qm(x,Q(p.n-1)),'the first cut is taken as free']]));
/* heat-count: minutes at T to the minutes at 121.1 °C they are worth, 10^((T − 121.1)/10) */
T('17·cvl3.heat','17·cvl3','minutes','minutes','the heat-count technique',
  q=>{ const c=pk([[131.1,Q(10)],[111.1,Q(1,10)],[101.1,Q(1,100)]].filter(c=>OK_r17cvl3(qm(q.v,c[1])))); return c?{T:c[0],L:c[1]}:null; },
  p=>'that is how long a can’s centre is held at '+p.T+' °C; the spore’s tenfold time falls tenfold for every 10 °C hotter, so each minute there is worth 10 to the power ('+p.T+' − 121.1)/10 minutes at 121.1 °C: find the minutes at 121.1 °C it is worth',
  (p,x)=>qm(x,p.L),
  (p,x)=>V_r17cvl3(qm(x,p.L),[[x,'each minute is counted as a minute at 121.1 °C'],[qm(x,p.T>121.1?Q(2):Q(1,2)),'the tenfold time is taken to halve for every 10 °C, not fall tenfold'],[qd(x,p.L),'the kill rate is put the wrong way up'],[qm(x,p.T>121.1?Q(100):Q(1,1000)),'the power is counted one ten too many']]));
/* chlorine: a tank's volume over its flow to its safe time, a share set by its walls */
T('17·cvl3.safe','17·cvl3','minutes','minutes','the chlorine technique',
  q=>{ const c=pk([[Q(1,10),'an open tank'],[Q(1,2),'a tank with fair walls inside']].filter(c=>OK_r17cvl3(qm(q.v,c[0])))); return c?{s:c[0],k:c[1]}:null; },
  p=>'that is a chlorine contact tank’s volume over its flow, and tracer tests give '+p.k+' a safe time of '+qs(p.s)+' of that, the time by which a tenth of a tracer has come out: find the safe time in minutes',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r17cvl3(qm(x,p.s),[[x,'the volume over the flow is taken as the contact time'],[qd(x,p.s),'the volume over the flow is divided by the share'],[qm(x,qa(Q(1),qn(p.s))),'one less the share is used']]));
/* sludge-age: sludge held over sludge drawn off each day */
T('17·cvl3.age','17·cvl3','kilograms','days','the sludge-age technique',
  q=>{ const d=pk([300,450,600,900].filter(d=>OK_r17cvl3(qd(q.v,Q(d)))&&qf(q.v)>=d)); return d?{d}:null; },
  p=>'that is the mass of living sludge held in an aeration tank, and '+p.d+' kilograms of it are drawn off and lost each day: find the sludge age in days',
  (p,x)=>qd(x,Q(p.d)),
  (p,x)=>V_r17cvl3(qd(x,Q(p.d)),[[qd(Q(p.d),x),'the mass drawn off is put over the mass held'],[qd(x,Q(24*p.d)),'the mass drawn off is taken as an hour’s'],[qd(x,Q(2*p.d)),'the draw is counted twice, in and out']]));
/* oxygen-demand: the 5-day reading and the 10-to-5-day ratio r to the whole demand, y₅ over (2 − r) */
T('17·cvl3.demand','17·cvl3','milligrams a litre','milligrams a litre','the oxygen-demand technique',
  q=>{ const r=pk([Q(3,2),Q(5,4),Q(4,3),Q(6,5)].filter(r=>OK_r17cvl3(qd(q.v,qsub2_r17cvl3(Q(2),r))))); return r?{r}:null; },
  p=>'that is the oxygen a sealed sample of waste has used after 5 days, and after 10 days it has used '+qs(p.r)+' times as much, so the share still to come at 5 days is '+qs(qsub2_r17cvl3(p.r,Q(1)))+': find the whole demand in milligrams a litre',
  (p,x)=>qd(x,qsub2_r17cvl3(Q(2),p.r)),
  (p,x)=>V_r17cvl3(qd(x,qsub2_r17cvl3(Q(2),p.r)),[[x,'the five-day reading is taken as the whole demand'],[qm(x,p.r),'the ten-day reading is taken as the whole demand'],[qd(x,qsub2_r17cvl3(p.r,Q(1))),'the reading is divided by the share still to come, not the share used'],[qm(x,qsub2_r17cvl3(Q(2),p.r)),'the reading is multiplied by the share used']]));
/* tenfold-energy: kilograys taken in by a pack to kilojoules, a gray being a joule a kilogram */
T('17·cvl3.heatin','17·cvl3','kilograys','kilojoules','the tenfold-energy technique',
  q=>{ const m=pk([2,5,10,20].filter(m=>OK_r17cvl3(qm(q.v,Q(m))))); return m?{m}:null; },
  p=>'that is the energy each kilogram of a '+p.m+' kg pack of food takes in from rays, a gray being one joule a kilogram: find the energy the whole pack takes in, in kilojoules',
  (p,x)=>qm(x,Q(p.m)),
  (p,x)=>V_r17cvl3(qm(x,Q(p.m)),[[x,'the dose is taken as the pack’s energy'],[qd(x,Q(p.m)),'the dose is divided by the mass'],[qm(x,Q(1000*p.m)),'the kilo is counted twice']]));
//@src
S('17·cvl3.s_dose','17·cvl3','kilograys','a dose of rays',()=>{ const n=pk([1,2,3,5,10,25]), w=pk(WHO); return {v:Q(n),story:w+' sets the dose of rays for packs of chilled food at '+AT()+': '+n+' kilogray'+(n===1?'':'s')+'.'}; });
S('17·cvl3.s_sludge','17·cvl3','kilograms','sludge in a tank',()=>{ const n=pk([3000,4500,6000,9000,12000,18000]), w=pk(WHO); return {v:Q(n),story:w+' works out the living sludge in an aeration tank at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
S('17·cvl3.s_bod','17·cvl3','milligrams a litre','a five-day bottle',()=>{ const n=pk([100,150,200,240,300]), w=pk(WHO); return {v:Q(n),story:w+' reads a sealed bottle of waste after 5 days dark at 20 °C at '+AT()+': '+n+' milligrams a litre of oxygen used.'}; });
