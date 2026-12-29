/* 26·elec3 How Does a Spinning Field Turn a Motor? (electrical engineering, rung 26). Techniques: turning-field, slip, two-test,
   circle, in-step, stepping, gentle-start, turning-frame, six-setting, self-limiting. Numbers only from the page: three coils make a
   turning field 3/2 of one coil's peak; p pairs of poles turn it at the supply's pace over p (4 poles on 50 Hz: 1500 a minute);
   slip (1500 − 1440)/1500 = 4%, the bars seeing s f = 2 Hz; the share s of the gap power heats the bars; held test |Z| = 5,
   R₁ + R₂ = 3, X = 4; 50 teeth, 360°/(4 × 50) = 1.8° a step; star over triangle a third; 400 V at 50 Hz to 200 V at 25 Hz;
   six arrows of ⅔ × 600 = 400 V. Other speeds, gains, currents and stores are made-up cases.
   No link: circle and in-step sizes are roots of sums of squares and the turning effect divides by 2π; the turning frame's floor part
   is the first current again; the self-limiting current is a root that is exact only at its limit k/L. */
//@nl
const W_r26elec3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* turning-field: three coils a third of a turn apart, each of peak B₀, add to a turning field of 3/2 B₀ */
nl('26·elec3.sum',{cite:'the turning-field technique',mk:()=>({}),
  say:(p,x,nm)=>'three coils set a third of a turn apart round a ring are fed equal swings lagging a third of a turn in turn, each making a field of peak '+nm+' milliteslas along its own direction; give the size of the field that turns, in milliteslas',
  f:x=>qpos(x)?qm(x,Q(3,2)):null,
  w:x=>W_r26elec3(qm(x,Q(3,2)),[['the three peaks are added as plain numbers',qm(x,Q(3))],['one coil’s peak is given',x],['each coil’s arrow of half its peak is taken alone',qd(x,Q(2))]]),
  ln:(x,p,r)=>'3/2 × '+qs(x)+' = '+r});
/* slip: the bars feel the field at s f */
nl('26·elec3.bars',{cite:'the slip technique',mk:()=>({f:pick([50,60])}),
  say:(p,x,nm)=>'an induction motor on a '+p.f+' Hz supply runs with a slip of '+nm+'%; give the pace in hertz at which its rotor bars feel the field pass',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qm(x,Q(p.f,100)):null,
  w:(x,p)=>W_r26elec3(qm(x,Q(p.f,100)),[['the per cent is used as a share',qm(x,Q(p.f))],['the pace the shaft turns at is given',qsub(Q(p.f),qm(x,Q(p.f,100)))],['the slip is taken as the pace',x]]),
  ln:(x,p,r)=>qs(x)+'% × '+p.f+' Hz = '+r});
/* slip: of the power crossing the gap, the share s heats the bars */
nl('26·elec3.heat',{cite:'the slip technique',mk:()=>({s:pick([2,4,5,10])}),
  say:(p,x,nm)=>'a power of '+nm+' kW crosses the gap of an induction motor running with a slip of '+p.s+'%; give the power in kW that heats the rotor bars',
  f:(x,p)=>qpos(x)?qm(x,Q(p.s,100)):null,
  w:(x,p)=>W_r26elec3(qm(x,Q(p.s,100)),[['the share that turns the shaft is given',qm(x,Q(100-p.s,100))],['the per cent is used as a share',qm(x,Q(p.s))],['the gap power is divided by the slip',qd(x,Q(p.s))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.s+'% = '+r});
/* stepping: a rotor of n teeth moves 360°/(4n) a step */
nl('26·elec3.step',{cite:'the stepping technique',mk:()=>({}),
  say:(p,x,nm)=>'a stepping motor has two coils at right angles fed in the order A, B, −A, −B, and its toothed rotor has '+nm+' teeth; give the size of one step in degrees',
  f:x=>{ const n=wh(x); return n&&n>=5&&n<=200?Q(90,n):null; },
  w:x=>{ const n=wh(x); return W_r26elec3(Q(90,n),[['the rotor is taken to move a whole tooth a step',Q(360,n)],['half steps are taken without feeding both coils',Q(45,n)],['four teeth are taken for each step, not four steps a tooth',Q(1440,n)]]); },
  ln:(x,p,r)=>'360° ÷ (4 × '+qs(x)+') = '+r});
sd('26·elec3.counts','26·elec3','peaks, slips, gap powers and teeth',()=>pick([pick([2,4,6,10,20]),pick([2,4,5,6,10]),pick([10,20,25,50,100]),pick([25,45,50,90,100])]));
//@st
const SI_r26elec3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r26elec3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26elec3(v);
const V_r26elec3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r26elec3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r26elec3=(a,b)=>qa(a,qn(b));
/* turning-field: the supply's pace to the field's speed, 60 f / p turns a minute for p pairs of poles */
T('26·elec3.field','26·elec3','hertz','turns a minute','the turning-field technique',
  q=>{ const p=pk([1,2,3,4].filter(p=>qf(q.v)>=1&&qf(q.v)<=400&&OK_r26elec3(qm(q.v,Q(60,p))))); return p?{p}:null; },
  p=>'that is the pace of a three-phase supply feeding a motor winding with '+p.p+' pair'+(p.p===1?'':'s')+' of poles, whose field turns on by one pair each cycle: find the field’s speed in turns a minute',
  (p,x)=>qm(x,Q(60,p.p)),
  (p,x)=>V_r26elec3(qm(x,Q(60,p.p)),[[qm(x,Q(30,p.p)),'the poles are counted, not the pairs'],[qd(x,Q(p.p)),'the seconds are not turned into minutes'],[qm(x,Q(60*p.p)),'the pace is multiplied by the pairs'],[qm(x,Q(60)),'the pairs are left out']]));
/* slip: the shaft's speed to the slip in per cent, field speed n_s */
T('26·elec3.slip','26·elec3','turns a minute','percent','the slip technique',
  (q,c)=>{ const n=pk([3000,1500,1000,750].filter(n=>{ const s=qm(SUB_r26elec3(Q(n),q.v),Q(100,n)); return qf(q.v)<n&&qf(s)>=1&&qf(s)<=10&&OK_r26elec3(s); })); return n?{n}:null; },
  p=>'that is the speed of an induction motor’s shaft under load, while its field turns '+p.n.toLocaleString('en-US')+' times a minute; the slip is the gap as a share of the field’s speed: find the slip in per cent',
  (p,x)=>qm(SUB_r26elec3(Q(p.n),x),Q(100,p.n)),
  (p,x)=>{ const g=SUB_r26elec3(Q(p.n),x); return V_r26elec3(qm(g,Q(100,p.n)),[[qd(qm(g,Q(100)),x),'the gap is put over the shaft’s speed'],[qm(x,Q(100,p.n)),'the shaft’s speed is given as a share of the field’s'],[g,'the gap itself is given']]); });
/* two-test: the held rotor's |Z| = V/I to the coil's X, with R₁ + R₂ = P/I² a quarter turn from it */
T('26·elec3.held','26·elec3','ohms','ohms','the two-test technique',
  (q,c)=>{ const t=pk([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17],[15,8,17],[7,24,25]].filter(([a,b,z])=>qf(q.v)<=500&&OK_r26elec3(qm(q.v,Q(b,z)))&&OK_r26elec3(qm(q.v,Q(a,z))))); return t?{a:t[0],b:t[1],z:t[2],R:qm(q.v,Q(t[0],t[2]))}:null; },
  p=>'that is V/I, the size of a motor’s opposition with its rotor held still; P/I² from the same meters gives the resistances R₁ + R₂ = '+qs(p.R)+' ohms, and resistance and coil point a quarter turn apart: find the coil’s opposition X in ohms',
  (p,x)=>qm(x,Q(p.b,p.z)),
  (p,x)=>V_r26elec3(qm(x,Q(p.b,p.z)),[[SUB_r26elec3(x,p.R),'the resistance is taken off as a plain number'],[p.R,'the resistance is given'],[qa(x,p.R),'the resistance is added to the size'],[qm(x,Q(p.b*p.b,p.z*p.z)),'the root is not taken']]));
/* gentle-start: the line current in triangle to the line current in star, a third */
T('26·elec3.star','26·elec3','amps','amps','the gentle-start technique',
  q=>qf(q.v)<=3000&&OK_r26elec3(qd(q.v,Q(3)))?{}:null,
  ()=>'that is the line current a motor would draw starting with its three coils joined in a triangle, each across two phases; a switch joins them in a star for the start, each across one phase: find the line current in star, in amps',
  (p,x)=>qd(x,Q(3)),
  (p,x)=>V_r26elec3(qd(x,Q(3)),[[qm(x,Q(3)),'star and triangle are swapped'],[x,'the joining is taken to change nothing'],[qd(x,Q(9)),'the square law of the turning effect is put on the current']]));
/* gentle-start: the lower pace to the voltage, held in proportion so the field stays (400 V at 50 Hz) */
T('26·elec3.vf','26·elec3','hertz','volts','the gentle-start technique',
  q=>qf(q.v)>=5&&qf(q.v)<50&&OK_r26elec3(qm(q.v,Q(8)))?{}:null,
  ()=>'that is a pace below 50 Hz fed to a motor made for 400 V at 50 Hz, to run it slower; the voltage is lowered in proportion to the pace so the field-making current stays the same: find the voltage in volts',
  (p,x)=>qm(x,Q(8)),
  (p,x)=>V_r26elec3(qm(x,Q(8)),[[Q(400),'the voltage is kept, so the field-making current swells'],[qd(Q(20000),x),'the voltage is raised as the pace falls'],[qm(x,Q(20,3)),'the voltage is held over a 60 Hz pace']]));
/* six-setting: the store's voltage to the size of each of the six arrows, ⅔ V_dc */
T('26·elec3.six','26·elec3','volts','volts','the six-setting technique',
  q=>qf(q.v)>=3&&qf(q.v)<=3000&&OK_r26elec3(qm(q.v,Q(2,3)))?{}:null,
  ()=>'that is the voltage of the store feeding three switch legs, each joining one motor wire to its top or its bottom; folded into one arrow as the current arrow is, each of the six settings that give something makes an arrow of ⅔ of the store: find the size of that arrow in volts',
  (p,x)=>qm(x,Q(2,3)),
  (p,x)=>V_r26elec3(qm(x,Q(2,3)),[[x,'the whole store is taken as the arrow'],[qd(x,Q(2)),'half the store is taken, as for one leg'],[qd(x,Q(3)),'the ⅔ is read as a third']]));
//@src
S('26·elec3.s_shaft','26·elec3','turns a minute','a motor under load',()=>{ const n=pk([1440,1450,1470,960,2880,2940,720]), w=pk(WHO); return {v:Q(n),story:w+' times the shaft of a loaded motor at '+AT()+': it turns '+n.toLocaleString('en-US')+' times a minute.'}; });
S('26·elec3.s_store','26·elec3','volts','a controller’s store',()=>{ const n=pk([48,60,300,600,750]), w=pk(WHO); return {v:Q(n),story:w+' reads the store of a motor controller at '+AT()+': '+n+' volts.'}; });
