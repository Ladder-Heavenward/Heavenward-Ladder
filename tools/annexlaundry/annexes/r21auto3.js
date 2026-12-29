/* 21·auto3 Why Does an Engine Shake, and How Is It Balanced? (road vehicles, rung 21). Techniques: spinning-mass, two-pulls,
   cylinder-sum, balance-shaft, shaft-ring, ring-on-rubber. Numbers only from the page: pull m r ω² (1.2 kg, 43 mm, 628 rad/s);
   twice-a-turn pull smaller by r/l (43/145); a four's twice-a-turn pulls add, four times one cylinder's, 2 swings a turn (200 a
   second at 6000 turns a minute); balance weights m r² ÷ 2l each (0.55 × 50² ÷ 310); the shaft's own note 395 a second met by the
   fourth multiple at about 5900 turns a minute. Other reaches, rates, rods and multiples are made-up cases. ω is given in radians a
   second, never worked from turns with π.
   No link: ring-on-rubber (k = J ω² gives a twist stiffness in newton metres a radian, a unit with no way on in the web, and real ω²
   runs past the figures a card may show); shaft-ring's own rate √(k/J) is a root of no exact case on the page, so only its
   dangerous-speed step is linked. */
//@nl
/* balance-shaft: each weight's mass times reach, m r² ÷ 2l, for a four */
nl('21·auto3.bal',{cite:'the balance-shaft technique',mk:()=>pick([{r:40,l:160},{r:50,l:200},{r:45,l:150},{r:40,l:200},{r:30,l:150},{r:42,l:147}]),
  say:(p,x,nm)=>'one cylinder of a four has a sliding mass of '+nm+' kg, a crank reach of '+p.r+' mm and a rod of '+p.l+' mm between centres; give each balance-shaft weight’s mass times reach, m r² over 2l, in kilogram millimetres',
  f:(x,p)=>qpos(x)?qm(x,Q(p.r*p.r,2*p.l)):null,
  w:(x,p)=>[['the 2 is left out, as if one shaft did the work of both',qm(x,Q(p.r*p.r,p.l))],['the reach is not squared',qm(x,Q(p.r,2*p.l))],['the weights are sized for the once-a-turn pull, m r',qm(x,Q(p.r))]],
  ln:(x,p,r)=>qs(x)+' × '+p.r+'² ÷ (2 × '+p.l+') = '+r});
sd('21·auto3.masses','21·auto3','sliding masses in kilograms',()=>pick([Q(1,2),Q(2,5),Q(3,5),Q(4,5),Q(1),Q(6,5),Q(3,2)]));
//@st
const V3_r21auto3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* spinning-mass: kilograms going round to newtons on the bearings, m r ω² */
T('21·auto3.spin','21·auto3','kilograms','newtons','the spinning-mass technique',
  q=>{ const c=pk([[40,500],[50,400],[40,300],[50,200],[45,400],[40,600]].filter(([r,w])=>{ const v=qm(q.v,Q(r*w*w,1000)); return nice(v)&&qf(v)>=100&&qf(v)<=60000; })); return c?{r:c[0],w:c[1]}:null; },
  p=>'that is the spinning mass of one crank throw, the pin, its webs and the big-end part of the rod, going round at a reach of '+p.r+' mm while the crank turns at '+p.w+' radians a second; it is held on its circle by its mass times reach times the rate squared (21phys3): find the pull the bearings feel, in newtons',
  (p,x)=>qm(x,Q(p.r*p.w*p.w,1000)),
  (p,x)=>V3_r21auto3(qm(x,Q(p.r*p.w*p.w,1000)),[[qm(x,Q(p.r*p.w,1000)),'the rate is not squared'],[qm(x,Q(p.r*p.w*p.w,2000)),'the pull is halved, as if shared by two bearings'],[qm(x,Q(p.r*p.r*p.w*p.w,1000000)),'the reach is squared as well']]));
/* two-pulls: newtons of once-a-turn pull to newtons of twice-a-turn pull, × r/l */
T('21·auto3.twice','21·auto3','newtons','newtons','the two-pulls technique',
  q=>{ const c=pk([[40,160],[45,150],[50,150],[42,140],[50,200],[36,144]].filter(([r,l])=>{ const v=qm(q.v,Q(r,l)); return nice(v)&&qf(v)>=10&&qf(v)<=20000; })); return c?{r:c[0],l:c[1]}:null; },
  p=>'that is the once-a-turn pull of one piston’s sliding mass at its largest, m r ω²; the crank’s reach is '+p.r+' mm and the rod is '+p.l+' mm between centres, and the twice-a-turn pull is smaller by r over l: find the twice-a-turn pull at its largest, in newtons',
  (p,x)=>qm(x,Q(p.r,p.l)),
  (p,x)=>V3_r21auto3(qm(x,Q(p.r,p.l)),[[qm(x,Q(p.l,p.r)),'the share is turned over'],[x,'the twice-a-turn pull is taken as large as the once-a-turn pull'],[qm(x,Q(2*p.r,p.l)),'the 2 of twice a turn is put into the size']]));
/* cylinder-sum: newtons of one cylinder's twice-a-turn pull to newtons for a four in a row, where all four agree */
T('21·auto3.four','21·auto3','newtons','newtons','the cylinder-sum technique',
  q=>nice(q.v)&&qf(q.v)>=10&&qf(q.v)<=20000?{}:null,
  ()=>'that is one cylinder’s twice-a-turn pull at its largest, in an engine of four cylinders in a row, the end throws one way and the middle two half a turn round; twice a half turn is a whole turn, which changes nothing (21b3), so all four twice-a-turn pulls point the same way at once: find the engine’s twice-a-turn pull in newtons',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>V3_r21auto3(qm(x,Q(4)),[[qm(x,Q(2)),'only the end pair is taken to add, the middle pair cancelling'],[x,'one cylinder’s pull is taken for the engine’s'],[qm(x,Q(8)),'each cylinder is counted twice, once for each swing a turn']]));
/* cylinder-sum: turns a minute to the hertz of a four's buzz, two swings a turn */
T('21·auto3.buzz','21·auto3','turns a minute','hertz','the cylinder-sum technique',
  q=>{ const v=qd(q.v,Q(30)); return nice(v)&&qf(q.v)>=300&&qf(q.v)<=12000?{}:null; },
  ()=>'that is how fast a four-cylinder engine in a row turns; its twice-a-turn pulls all add, so the engine buzzes with two swings every turn: find the buzz in swings a second, hertz',
  (p,x)=>qd(x,Q(30)),
  (p,x)=>V3_r21auto3(qd(x,Q(30)),[[qd(x,Q(60)),'one swing a turn is taken'],[qm(x,Q(2)),'the turns a minute are not turned into turns a second'],[qd(x,Q(15)),'each of the four cylinders is taken to add a swing every other turn, so four swings a turn']]));
/* shaft-ring: hertz of the crank's own note to the turns a minute at which the n-th multiple of the turning rate meets it */
T('21·auto3.crit','21·auto3','hertz','turns a minute','the shaft-ring technique',
  q=>{ const n=pk([2,4,6,8].filter(n=>{ const v=qd(qm(q.v,Q(60)),Q(n)); return nice(v)&&qf(v)>=600&&qf(v)<=9000; })); return n?{n}:null; },
  p=>'that is a crankshaft’s own note in twist, in swings a second; the firing kicks hold swings at whole multiples of the turning rate, and the swing at '+p.n+' times the turning rate lands on that note at one engine speed: find that speed in turns a minute',
  (p,x)=>qd(qm(x,Q(60)),Q(p.n)),
  (p,x)=>V3_r21auto3(qd(qm(x,Q(60)),Q(p.n)),[[qm(x,Q(60)),'the multiple is left out'],[qm(x,Q(60*p.n)),'the note is multiplied by the multiple, not divided'],[qd(x,Q(p.n)),'the swings a second are not turned into a minute’s worth']]));
//@src
S('21·auto3.s_rev','21·auto3','turns a minute','an engine’s speed',()=>{ const n=pk([1800,2400,3000,4500,6000]), w=pk(WHO); return {v:Q(n),story:w+' runs a four-cylinder engine on a test stand at '+AT()+' at '+n.toLocaleString('en-US')+' turns a minute.'}; });
S('21·auto3.s_throw','21·auto3','kilograms','a crank throw’s spinning mass',()=>{ const n=pk([[Q(6,5),'1.2'],[Q(2),'2'],[Q(3,2),'1.5'],[Q(4,5),'0.8']]), w=pk(WHO); return {v:n[0],story:w+' weighs the pin, webs and big-end part of the rod for one crank throw at '+AT()+': '+n[1]+' kilograms go round.'}; });
