/* 8·bio5 How Fit Is a Body, in Numbers? (animals). Techniques: two-level, spare-beat, single-lift, turn, burn-time, heat-limit.
   Numbers only from the page: shuttle beeps start at 8.5 km/h and quicken 0.5 km/h a level; oxygen about 26.6 at 8.5 km/h and 53.6 at
   13 km/h (step 6 a km/h); fastest pulse 220 less the age; single lift = weight × (1 + lifts/30), fitted on ten lifts or fewer;
   a sun index point is 0.025 units a square metre each second; skins redden at 200, 250, 350, 450 units. Teaching cases said as cases:
   resting pulses, shares of effort, sun indexes, cream factors, the lactate tables of the Read Graph.
   No link: the heat-limit technique (report the warming rate with the limit) turns no amount into another. */
//@nl
/* two-level line: the last pace in km/h to oxygen used, 26.6 + 6 × (pace − 8.5), held to the paces it was measured on (8.5 to 18) */
nl('8·bio5.oxy',{cite:'the two-level technique',mk:()=>({}),
  say:(p,x,nm)=>'a runner’s last pace in a shuttle run is '+nm+' kilometres an hour; testers found the oxygen used rises evenly with the pace, about 26.6 millilitres for each kilogram each minute at 8.5 kilometres an hour and 53.6 at 13; give the oxygen used, in millilitres a kilogram a minute',
  f:x=>{ const v=x.p/x.q; return v>=8.5&&v<=18&&x.q<=2?qa(Q(133,5),qm(Q(6),qsub(x,Q(17,2)))):null; },
  w:x=>[['the pace is not measured from the low level’s 8.5',qa(Q(133,5),qm(Q(6),x))],['the low level’s 26.6 is left out',qm(Q(6),qsub(x,Q(17,2)))],['the step is taken upside down, pace over oxygen',qa(Q(133,5),qm(Q(1,6),qsub(x,Q(17,2))))]],
  ln:(x,p,r)=>'step = (53.6 − 26.6) ÷ (13 − 8.5) = 6; 26.6 + 6 × ('+qs(x)+' − 8.5) = '+r});
sd('8·bio5.paces','8·bio5','last paces in a shuttle run, km/h',()=>pick([9,10,Q(21,2),11,Q(23,2),12,Q(25,2),13,14,15]));
//@st
/* two-level, first half: the last level reached to the last pace, 8.5 + 0.5 × (level − 1); added, not walked back */
T('8·bio5.pace','8·bio5','levels','kilometres an hour','the two-level technique',
  (q,c)=>{ const L=q.v; return L.q===1&&L.p>=1&&L.p<=20?{}:null; },
  p=>'that is the level a runner drops out during, in a shuttle run whose beeps start at 8.5 kilometres an hour and quicken by 0.5 kilometres an hour at each new level: find the last pace reached in kilometres an hour',
  (p,x)=>qa(Q(8),qm(x,Q(1,2))),
  (p,x)=>[[qa(Q(17,2),qm(x,Q(1,2))),'the levels are counted from 0, one step too many'],[qa(Q(17,2),x),'each level is taken to add a whole kilometre an hour'],[qm(x,Q(1,2)),'the start pace of 8.5 is left out']]);
/* spare-beat: a share of effort to a training pulse, rest + share × (220 − age − rest) */
T('8·bio5.target','8·bio5','percent','beats a minute','the spare-beat technique',
  (q,c)=>{ const s=q.v; if(!(qf(s)>0&&qf(s)<=100)) return null; const k=pk([[20,60],[30,70],[40,60],[50,70],[60,60],[25,65],[35,55],[40,50]].filter(([a,r])=>{ const v=qa(Q(r),qm(qd(s,Q(100)),Q(220-a-r))); return nice(v)&&v.q===1; })); return k?{a:k[0],r:k[1]}:null; },
  p=>'that is the share of effort a coach sets for someone aged '+p.a+' whose heart beats '+p.r+' times a minute at rest; the fastest a heart beats is roughly 220 less the age in years, and effort is measured along the spare beats above the resting rate: find the training pulse in beats a minute',
  (p,x)=>qa(Q(p.r),qm(qd(x,Q(100)),Q(220-p.a-p.r))),
  (p,x)=>[[qm(qd(x,Q(100)),Q(220-p.a)),'the share is taken of the fastest rate, so the resting beats count as effort'],[qa(Q(p.r),qm(qd(x,Q(100)),Q(220-p.r))),'the age is left out of the fastest rate'],[qm(qd(x,Q(100)),Q(220-p.a-p.r)),'the resting rate is not added back']]);
SING['beats a minute']='beat a minute';
/* a pulse held through a session of T minutes gives the heartbeats in it (walked back: the average pulse over the session) */
T('8·bio5.session','8·bio5','beats a minute','beats','the spare-beat technique',
  q=>{ if(qf(q.v)<40||qf(q.v)>220) return null; const T0=pk([10,20,30,40,45,60].filter(m=>nice(qm(q.v,Q(m))))); return T0?{T:T0}:null; },
  p=>'that is the pulse a heart holds through a training session of '+p.T+' minutes: find the heartbeats in the session',
  (p,x)=>qm(x,Q(p.T)),
  (p,x)=>[[qd(x,Q(p.T)),'the pulse is divided by the minutes'],[qm(x,Q(p.T*60)),'the minutes are turned into seconds, though the pulse is a minute’s beats'],[qa(x,Q(p.T)),'the minutes are added to the pulse']]);
/* spare-beat, read the other way: a pulse given as a share of the fastest rate to its share of the spare beats above rest,
   (pulse − rest) / (220 − age − rest), the effort the page measures */
T('8·bio5.share','8·bio5','percent','percent','the spare-beat technique',
  (q,c)=>{ const x=q.v; if(!(qf(x)>0&&qf(x)<100)) return null; const cs=[[20,60],[30,70],[40,60],[50,70],[60,60],[25,65],[35,55],[40,50]].filter(([a,r])=>{ const pulse=qm(qd(x,Q(100)),Q(220-a)); if(!(qf(pulse)>r)) return false; return nice(qm(Q(100),qd(qa(pulse,Q(-r)),Q(220-a-r)))); }); const k=pk(cs); return k?{a:k[0],r:k[1]}:null; },
  p=>'that is a pulse given as a share of the fastest rate, for someone aged '+p.a+' whose heart beats '+p.r+' times a minute at rest; the fastest rate is roughly 220 less the age, and effort is the share of the spare beats above rest: find the effort in percent',
  (p,x)=>qm(Q(100),qd(qa(qm(qd(x,Q(100)),Q(220-p.a)),Q(-p.r)),Q(220-p.a-p.r))),
  (p,x)=>[[x,'the share of the fastest rate is taken as the effort'],[qm(Q(100),qd(qa(qm(qd(x,Q(100)),Q(220-p.a)),Q(-p.r)),Q(220-p.a))),'the resting rate is taken off the pulse but not off the fastest'],[qm(Q(100),qd(qm(qd(x,Q(100)),Q(220-p.a)),Q(220-p.a-p.r))),'the resting rate is not taken off the pulse']]);
/* single-lift: a weight lifted n times to the heaviest single lift, × (1 + n/30); walked back it is the target weight for a set */
T('8·bio5.lift','8·bio5','kilograms','kilograms','the single-lift technique',
  q=>{ if(qf(q.v)>300) return null; const n=pk([2,3,4,5,6,8,10].filter(n=>nice(qm(q.v,Q(30+n,30))))); return n?{n}:null; },
  p=>'that is a weight someone lifts '+p.n+' times in a row before stopping; the heaviest weight they could lift once is estimated as that weight times one plus the lifts over thirty: find it in kilograms',
  (p,x)=>qm(x,Q(30+p.n,30)),
  (p,x)=>[[qm(x,Q(p.n,30)),'only the added share is kept, not the weight itself'],[qd(x,Q(30+p.n,30)),'the weight is divided by the factor, as for a target set'],[qm(x,Q(31,30)),'one lift is counted, not '+p.n]]);
/* burn-time: minutes in the sun to the share of a skin's burning dose taken, at 0.025 × index units a square metre each second;
   walked back it is the time to a share, and at 100% the time to burn */
T('8·bio5.burn','8·bio5','minutes','percent','the burn-time technique',
  q=>{ if(qf(q.v)>180) return null; const k=pk([[200,'always burns and never tans'],[250,'burns easily and tans a little'],[350,'burns sometimes and tans'],[450,'rarely burns']].flatMap(([d,s])=>[2,3,4,5,6,8,10].map(I=>[d,s,I])).filter(([d,s,I])=>{ const v=qm(q.v,Q(150*I,d)); return nice(v)&&qf(v)<=200; })); return k?{d:k[0],s:k[1],I:k[2]}:null; },
  p=>'that is how long skin that '+p.s+', and reddens after about '+p.d+' units of sunburning light on each square metre, spends bare under a sun index of '+p.I+'; each point of the index brings 0.025 units a square metre each second: find the share of its burning dose it takes, in percent',
  (p,x)=>qm(x,Q(150*p.I,p.d)),
  (p,x)=>[[qm(x,Q(5*p.I,2*p.d)),'the minutes are not turned into seconds'],[qm(x,Q(150,p.d)),'the sun index is left out'],[qm(x,Q(3*p.I,2*p.d)),'the share is not turned into percent']]);
/* burn-time with a cream: one part in F let through stretches the time F-fold, a ceiling at the tested thickness */
T('8·bio5.cream','8·bio5','minutes','minutes','the burn-time technique',
  q=>{ if(qf(q.v)>120) return null; const F=pk([15,20,30,50].filter(F=>nice(qm(q.v,Q(F))))); return F?{F}:null; },
  p=>'that is how long bare skin takes to burn in the day’s sun; a cream that lets through one part in '+p.F+' of the light, spread as thick as it was tested, stretches that time '+p.F+'-fold, and no further: find the longest time it can give, in minutes',
  (p,x)=>qm(x,Q(p.F)),
  (p,x)=>[[qa(x,Q(p.F)),'the cream’s factor is added to the time'],[qd(x,Q(p.F)),'the cream is taken to shorten the time'],[qm(x,Q(p.F-1)),'one part in '+p.F+' let through is taken as '+(p.F-1)+' times the time']]);
//@src
S('8·bio5.s_shuttle','8·bio5','levels','the last level of a shuttle run',()=>{ const n=pk([5,6,7,8,9,10,11,12,13]), w=pk(WHO); return {v:Q(n),story:w+' runs a shuttle run between two lines 20 metres apart at '+AT()+' and drops out during level '+n+'.'}; });
//@rg
/* the turn: lactate read at each stage of a speeding belt, as dots; the turn is where the rise per stage jumps */
K({id:'8·bio5.turn',step:'8·bio5',title:'where the climb turns steep',make(){
  /* rises in tenths: small (1 to 3) up to the jump, then large (8 to 12); the jump falls after stage j */
  const sp=[8,10,12,14,16,18], j=pk([1,2,3]), rises=[0,1,2,3,4].map(i=>i<j?pk([1,2,3]):pk([8,9,10,12])), lac=[pk([10,12,14])];
  rises.forEach(r=>lac.push(lac[lac.length-1]+r)); const top=lac[5]/10; if(top>6.5) return null;
  const P=i=>sp[i]+' and '+sp[i+1]+' km/h', right=P(j), o=four(right,[P(j-1>=0?j-1:j+2),P(4),P(0)===right?P(3):P(0),P(j+1<=4?j+1:j-2)]); if(!o) return null;
  return card(this,{ix:rises.join(''),fig:plot({x:[6,20],y:[0,7],sx:2,sy:1,xl:'speed, km/h',yl:'lactate',parts:[{t:'dots',pts:sp.map((s,i)=>[s,lac[i]/10])}]},'lactate read at the end of each stage against the belt’s speed'),
    ask:'Each dot is the lactate in a drop of blood at the end of a stage on a speeding belt. Between which two speeds does the climb turn steep?',right,opts:o,
    why:'Turn technique: list the rise from each stage to the next and find where it jumps from small to large. Here the rises are '+rises.map(r=>(r/10).toFixed(1)).join(', ')+', so the jump comes between '+right+'. The turn is not the highest reading; that is only where the test stopped.'}); }});
