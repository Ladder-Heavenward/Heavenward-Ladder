/* 9·chme10 How Is Sulphur Dioxide, Dust and Smell Taken Out of Smoke? (chemical engineering, rung 9). Techniques: limestone-wash,
   catch-curve, collector-choice, solvent-burning, living-bed, smell-count, smell-control. Numbers only from the page: S 32 → SO₂ 64
   (one sulphur, one SO₂), 95% caught, limestone 100 and gypsum 172 for each 64 of SO₂; bag house 1.2 m a minute of gas over the cloth
   (a metre or two: 1, 1.5 and 2 are cases), bags of 2.8 m²; air 1 kJ a kg a degree, 20 °C to 800 °C, beds keep 95%, solvent 30 kJ a gram,
   10 m³/s of air so 300 kW for each gram a cubic metre; living bed 45 s (30 and 60, half a minute to a minute), 1.2 m deep (1 and 1.5
   are cases); smell units times flow; 6 changes an hour (others are cases). The two-class dusts in the catch-curve link are made-up cases.
   All techniques linked. */
//@nl
const qf_r09chme10=a=>a.p/a.q;
const W_r09chme10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* solvent-burning: the heat the beds leave to find, less what the solvent gives back by burning, is the burner's */
nl('9·chme10.burner',{cite:'the solvent-burning technique',mk:()=>({g:pick([Q(1,10),Q(1,5),Q(1,2)])}),
  say:(p,x,nm)=>'heat-holding beds leave '+nm+' kilowatts to find in heating 10 cubic metres of air a second, and the air carries '+qs(p.g)+' gram of solvent in each cubic metre, each gram giving back 30 kilojoules by burning; give the burner’s kilowatts',
  f:(x,p)=>{ if(!qpos(x)||qa(x,qm(p.g,Q(300))).p>999) return null; const r=qsub(x,qm(p.g,Q(300))); return qpos(r)?r:null; },
  w:(x,p)=>{ const s=qm(p.g,Q(300)); return W_r09chme10(qsub(x,s),[['the solvent’s heat is added, not taken off',qa(x,s)],['only one cubic metre of air is counted for the solvent',qsub(x,qm(p.g,Q(30)))],['the solvent’s heat is given, not the burner’s',s],['the beds’ heat is taken as the burner’s, the solvent forgotten',x]]); },
  ln:(x,p,r)=>'burner = '+qs(x)+' − 10 × '+qs(p.g)+' × 30 = '+r});
/* smell-count: the units left after a treatment, from the units coming in and its catch (catch = 1 − out ÷ in, turned round) */
nl('9·chme10.out',{cite:'the smell-count technique',mk:()=>({c:pick([Q(1,2),Q(2,3),Q(3,4),Q(9,10)])}),
  say:(p,x,nm)=>'air coming to a smell treatment scores '+nm+' smell units in each cubic metre, and the treatment’s catch, one less the units out over the units in, is '+qs(p.c)+'; give the smell units in each cubic metre leaving it',
  f:(x,p)=>qpos(x)&&qf_r09chme10(x)<=100?qm(x,qsub(Q(1),p.c)):null,
  w:(x,p)=>W_r09chme10(qm(x,qsub(Q(1),p.c)),[['the catch is taken as what leaves',qm(x,p.c)],['the units are divided by the catch',qd(x,p.c)],['the catch is taken off the units as a number',qsub(x,p.c)],['the units are divided by the let-through',qd(x,qsub(Q(1),p.c))],['the catch is left out',x]]),
  ln:(x,p,r)=>'out = in × (1 − catch) = '+qs(x)+' × (1 − '+qs(p.c)+') = '+r});
/* smell-count: what leaves each second is the units in each cubic metre times the air flow */
nl('9·chme10.rate',{cite:'the smell-count technique',mk:()=>({f:pick([2,3,5,10])}),
  say:(p,x,nm)=>'treated air leaves at '+nm+' smell units in each cubic metre, '+p.f+' cubic metres of it a second; give the smell units leaving each second',
  f:(x,p)=>qpos(x)?qm(x,Q(p.f)):null,
  w:(x,p)=>W_r09chme10(qm(x,Q(p.f)),[['the flow is divided into the units',qd(x,Q(p.f))],['the flow is added to the units',qa(x,Q(p.f))],['the flow is left out, as if the strength were the rate',x],['the flow is counted for a minute',qm(x,Q(60*p.f))],['the flow is squared',qm(x,Q(p.f*p.f))]]),
  ln:(x,p,r)=>'units a second = '+qs(x)+' × '+p.f+' = '+r});
sd('9·chme10.smell','9·chme10','smell strengths, in units a cubic metre, and beds’ leftover heat',()=>pick([pick([30,60,90,120,300,600,900]),pick([200,300,470,500,600])]));
//@st
const V_r09chme10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const N_r09chme10=v=>v.q<=12&&v.p<=99999;
const qsub_r09chme10=(a,b)=>qa(a,qn(b));
/* limestone-wash: tonnes of sulphur in the fuel to tonnes of sulphur dioxide caught: one SO₂ (64) for each S (32), 95% caught */
T('9·chme10.caught','9·chme10','tonnes','tonnes','the limestone-wash technique',
  q=>q.v.p>0&&N_r09chme10(qm(q.v,Q(19,10)))&&q.v.p/q.v.q<=5000?{}:null,
  ()=>'that is the sulphur in the coal a power station burns, all of it leaving as sulphur dioxide, 64 tonnes for each 32 of sulphur, and the limestone tower catches 95% of it: find the sulphur dioxide caught, in tonnes',
  (p,x)=>qm(x,Q(19,10)),
  (p,x)=>V_r09chme10(qm(x,Q(19,10)),[[qm(x,Q(2)),'the 95% caught is left out'],[qm(x,Q(19,20)),'the sulphur is taken to weigh as much as its sulphur dioxide'],[qm(x,Q(1,10)),'the share that escapes is given'],[qd(x,Q(2)),'the 64 over 32 is turned upside down']]));
/* limestone-wash: tonnes of sulphur dioxide caught to tonnes of limestone at the bare mole ratio, 100 for each 64 */
T('9·chme10.lime','9·chme10','tonnes','tonnes','the limestone-wash technique',
  q=>q.v.p>0&&N_r09chme10(qm(q.v,Q(25,16)))&&q.v.p/q.v.q<=5000?{}:null,
  ()=>'that is the sulphur dioxide a limestone tower catches; each mole of it, 64 grams, needs one mole of limestone, 100 grams: find the limestone at the bare mole ratio, before the few percent extra, in tonnes',
  (p,x)=>qm(x,Q(25,16)),
  (p,x)=>V_r09chme10(qm(x,Q(25,16)),[[qm(x,Q(16,25)),'the 100 over 64 is turned upside down'],[x,'a tonne of limestone is taken for each tonne of sulphur dioxide'],[qm(x,Q(43,16)),'the gypsum’s 172 is used, not the limestone’s 100'],[qm(x,Q(25,8)),'the sulphur’s 32 is used in place of the 64']]));
/* limestone-wash: tonnes of sulphur dioxide caught to tonnes of gypsum made, 172 for each 64 with its locked water */
T('9·chme10.gypsum','9·chme10','tonnes','tonnes','the limestone-wash technique',
  q=>q.v.p>0&&N_r09chme10(qm(q.v,Q(43,16)))&&q.v.p/q.v.q<=3000?{}:null,
  ()=>'that is the sulphur dioxide a limestone tower catches, and each mole of it, 64 grams, ends as one mole of gypsum, 172 grams with its locked water: find the gypsum made, in tonnes',
  (p,x)=>qm(x,Q(43,16)),
  (p,x)=>V_r09chme10(qm(x,Q(43,16)),[[qm(x,Q(16,43)),'the 172 over 64 is turned upside down'],[qm(x,Q(25,16)),'the limestone’s 100 is used, not the gypsum’s 172'],[qm(x,Q(43,8)),'the sulphur’s 32 is used in place of the 64'],[x,'a tonne of gypsum is taken for each tonne caught']]));
/* catch-curve: kilograms of dust in to kilograms caught, the whole catch the mean of the class catches weighted by their shares */
T('9·chme10.catch','9·chme10','kilograms','kilograms','the catch-curve technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[Q(1,2),Q(3,10),Q(9,10)],[Q(1,4),Q(1,2),Q(1)],[Q(1,3),Q(1,2),Q(1)],[Q(2,5),Q(1,4),Q(1)],[Q(1,2),Q(1,2),Q(9,10)]].filter(([a,f,g])=>N_r09chme10(qm(q.v,qa(qm(a,f),qm(qsub_r09chme10(Q(1),a),g))))&&q.v.p/q.v.q<=50000)); return c?{a:c[0],f:c[1],g:c[2]}:null; },
  p=>'that is the dust coming into a collector; '+qs(p.a)+' of it by mass is fine and the collector’s catch curve catches '+qs(p.f)+' of that, the rest is coarse and it catches '+(qe(p.g,Q(1))?'all':qs(p.g))+' of that: find the dust caught, in kilograms',
  (p,x)=>qm(x,qa(qm(p.a,p.f),qm(qsub_r09chme10(Q(1),p.a),p.g))),
  (p,x)=>V_r09chme10(qm(x,qa(qm(p.a,p.f),qm(qsub_r09chme10(Q(1),p.a),p.g))),[[qm(x,qm(qa(p.f,p.g),Q(1,2))),'the two catches are averaged without weighting them by their shares'],[qm(x,p.g),'the coarse catch is taken for all the dust'],[qm(x,qsub_r09chme10(Q(1),qa(qm(p.a,p.f),qm(qsub_r09chme10(Q(1),p.a),p.g)))),'the dust let through is given, not the dust caught'],[qm(x,p.f),'the fine catch is taken for all the dust']]));
/* collector-choice: cubic metres of gas a minute to square metres of cloth, gas flow over cloth at a metre or two a minute */
T('9·chme10.cloth','9·chme10','cubic metres','square metres','the collector-choice technique',
  q=>{ if(!(q.v.p>0)) return null; const r=pk([Q(1),Q(6,5),Q(3,2),Q(2)].filter(r=>N_r09chme10(qd(q.v,r))&&q.v.p/q.v.q<=60000)); return r?{r}:null; },
  p=>'that is the gas a bag house takes each minute, and the gas may pass the cloth at only '+qs(p.r)+' metre'+(qe(p.r,Q(1))?'':'s')+' a minute: find the cloth area, the flow over that speed, in square metres',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r09chme10(qd(x,p.r),[[qm(x,p.r),'the flow is multiplied by the speed'],[qd(x,Q(60)),'the minute is turned into seconds as well'],[x,'one square metre is taken for each cubic metre a minute'],[qd(x,qa(p.r,Q(1))),'a metre a minute is added to the speed'],[qm(x,Q(60)),'the flow a minute is taken as a flow a second and turned into a minute'],[qd(x,qm(p.r,Q(2))),'the speed is counted twice, once for each face of the cloth']]));
/* collector-choice: square metres of cloth to bags of 2.8 m² each, rounded up */
T('9·chme10.bags','9·chme10','square metres','bags','the collector-choice technique',
  (q,c)=>q.v.p>0&&q.v.p/q.v.q>=10&&q.v.p/q.v.q<=50000?{}:null,
  ()=>'that is the cloth a bag house needs, and each long bag gives 2.8 square metres of cloth: find the bags, rounded up to a whole bag',
  (p,x)=>Q(Math.ceil(x.p*5/(x.q*14)-1e-9)),
  (p,x)=>{ const r=Q(Math.ceil(x.p*5/(x.q*14)-1e-9)); return V_r09chme10(r,[[Q(Math.ceil(x.p/(x.q*28)-1e-9)),'the 2.8 is read as 28'],[Q(Math.ceil(x.p*14/(x.q*5)-1e-9)),'the cloth is multiplied by 2.8, not divided'],[Q(Math.ceil(x.p/(x.q*2)-1e-9)),'the 0.8 is dropped and each bag taken as 2 square metres'],[Q(Math.ceil(x.p/(x.q*3)-1e-9)),'each bag is rounded to 3 square metres']]); });
SING['bags']='bag';
/* solvent-burning: kilograms of air a second to the kilowatts to warm it from 20 °C to 800 °C, 1 kJ a kg a degree, beds keeping 95% or none */
T('9·chme10.warm','9·chme10','kilograms a second','kilowatts','the solvent-burning technique',
  q=>{ if(!(q.v.p>0)) return null; const b=pk([0,1].filter(b=>N_r09chme10(qm(q.v,Q(b?39:780)))&&q.v.p/q.v.q*(b?741:820)<=99999)); return b===undefined?null:{b}; },
  p=>'that is the oven air a burning chamber takes, and each kilogram takes about 1 kilojoule for each degree to warm from 20 °C to 800 °C'+(p.b?'; heat-holding beds give back 95% of that heat':', with no heat-holding beds')+': find the heat the burner must '+(p.b?'still ':'')+'find, in kilowatts',
  (p,x)=>qm(x,Q(p.b?39:780)),
  (p,x)=>p.b?V_r09chme10(qm(x,Q(39)),[[qm(x,Q(741)),'the 95% the beds keep is taken as what is left to find'],[qm(x,Q(40)),'the air is taken to start at 0 °C'],[qm(x,Q(780)),'the beds are forgotten'],[qm(x,Q(41)),'the 20 °C is added, not taken off']])
    :V_r09chme10(qm(x,Q(780)),[[qm(x,Q(800)),'the air is taken to start at 0 °C'],[qm(x,Q(820)),'the 20 °C is added, not taken off'],[qd(Q(780),x),'the degrees are divided by the air'],[qm(x,Q(39)),'beds are taken to keep 95% though there are none']]));
/* solvent-burning: grams of solvent burned a second to kilowatts given back, 30 kJ a gram */
T('9·chme10.solvent','9·chme10','grams','kilowatts','the solvent-burning technique',
  q=>q.v.p>0&&N_r09chme10(qm(q.v,Q(30)))&&q.v.p/q.v.q<=3000?{}:null,
  ()=>'that is the solvent a burning chamber burns out of oven air each second, and each gram gives back about 30 kilojoules as it burns: find the heat it gives, in kilowatts',
  (p,x)=>qm(x,Q(30)),
  (p,x)=>V_r09chme10(qm(x,Q(30)),[[qd(x,Q(30)),'the grams are divided by 30'],[qm(x,Q(30000)),'the grams are turned to kilograms the wrong way'],[qa(x,Q(30)),'the 30 is added'],[qm(x,Q(3)),'the 30 is read as 3'],[qm(x,Q(300)),'the 300 kilowatts for each gram in a cubic metre of 10 cubic metres a second is used for each gram']]));
/* living-bed: cubic metres of air a second to the bed's space, flow times the time the air must spend in it */
T('9·chme10.bed','9·chme10','cubic metres a second','cubic metres','the living-bed technique',
  q=>{ if(!(q.v.p>0)) return null; const t=pk([30,45,60].filter(t=>N_r09chme10(qm(q.v,Q(t)))&&q.v.p/q.v.q*t<=60000)); return t?{t}:null; },
  p=>'that is the smelly air blown through a living bed of bark and compost, and the air must spend '+p.t+' seconds in the bed’s space, counted as if it were empty: find the bed’s space in cubic metres',
  (p,x)=>qm(x,Q(p.t)),
  (p,x)=>V_r09chme10(qm(x,Q(p.t)),[[qd(x,Q(p.t)),'the flow is divided by the time'],[qd(Q(p.t),x),'the time is divided by the flow'],[qa(x,Q(p.t)),'the time is added to the flow'],[qm(x,Q(p.t*60)),'the seconds are taken as minutes'],[qm(x,Q(2*p.t)),'the time is counted twice, in and out']]));
/* living-bed: cubic metres of bed to its floor, at a depth of about a metre */
T('9·chme10.floor','9·chme10','cubic metres','square metres','the living-bed technique',
  q=>{ if(!(q.v.p>0)) return null; const d=pk([Q(1),Q(6,5),Q(3,2)].filter(d=>N_r09chme10(qd(q.v,d))&&q.v.p/q.v.q<=60000)); return d?{d}:null; },
  p=>'that is the space of a living bed of bark and compost, and the bed is '+qs(p.d)+' metre'+(qe(p.d,Q(1))?'':'s')+' deep: find its floor in square metres',
  (p,x)=>qd(x,p.d),
  (p,x)=>V_r09chme10(qd(x,p.d),[[qm(x,p.d),'the space is multiplied by the depth'],[qd(x,qm(p.d,p.d)),'the depth is squared'],[qm(x,Q(2,3)),'two thirds of the space is taken as the floor'],[qd(x,Q(2)),'the depth is taken as 2 metres'],[qm(x,Q(2)),'the space is doubled'],[qd(x,Q(10)),'the depth is read in tenths of a metre as 10']]));
/* smell-control: cubic metres of space under the covers to the air drawn off a second, at n changes an hour */
T('9·chme10.draw','9·chme10','cubic metres','cubic metres a second','the smell-control technique',
  q=>{ if(!(q.v.p>0)) return null; const n=pk([2,3,4,6,12].filter(n=>N_r09chme10(qm(q.v,Q(n,3600)))&&q.v.p/q.v.q<=50000)); return n?{n}:null; },
  p=>'that is the space under the covers over a works’ worst tanks, and the air under them is drawn off so the space is changed '+p.n+' times an hour: find the air drawn off, in cubic metres a second',
  (p,x)=>qm(x,Q(p.n,3600)),
  (p,x)=>V_r09chme10(qm(x,Q(p.n,3600)),[[qm(x,Q(p.n)),'the cubic metres an hour are not turned into a second'],[qm(x,Q(p.n,60)),'an hour is taken as 60 seconds'],[qd(x,Q(3600)),'the changes an hour are left out'],[qm(x,Q(1,p.n*3600)),'the space is divided by the changes, not multiplied']]));
//@src
S('9·chme10.s_sulphur','9·chme10','tonnes','sulphur in the coal',()=>{ const n=pk([2,4,6,8,10,20]), w=pk(WHO); return {v:Q(n),story:w+' works out the sulphur in the coal a power station burns in an hour at '+AT()+': '+n+' tonnes.'}; });
S('9·chme10.s_air','9·chme10','cubic metres a second','smelly air from a works',()=>{ const n=pk([2,3,4,5,6,10]), w=pk(WHO); return {v:Q(n),story:w+' measures the smelly air drawn from a works at '+AT()+': '+n+' cubic metres a second.'}; });
S('9·chme10.s_dust','9·chme10','kilograms','dust into a collector',()=>{ const n=pk([100,200,300,400,600,1000]), w=pk(WHO); return {v:Q(n),story:w+' weighs the dust coming into a collector in an hour at '+AT()+': '+n+' kilograms.'}; });
