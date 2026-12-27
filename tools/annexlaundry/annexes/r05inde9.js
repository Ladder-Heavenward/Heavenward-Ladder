/* 5·inde9 How Does a Paper Machine Make Kilometres of Sheet an Hour? (industrial engineering, rung 5: fractions allowed).
   Techniques: sheet-output, dryness, take-up, web-speed. Numbers only from the page: a sheet 8 m wide at 1200 m a minute, 50 g a
   square metre; dryness 1% in the headbox jet, 20% off the wire, 50% off the press, 95% off the dryers, 45% off a weaker press;
   water with each tonne of fibre 99, 4, 1 t (95 t drained by the wire, 3 t squeezed by the press); take-up 1.45, liners 150 g,
   medium 120 g, 474 g a square metre of board; cut-off 0.6 m, web at 400 m a minute, one copy a cut-off, a cylinder twice round
   carrying two copies. Other widths, paper weights, liners, cut-offs and web speeds are stated cases.
   No new units. No link: the full-spool time duplicates the web-speed reel link; the dryers' 0.95 t is 18/19 of a tonne, whose
   nineteenths never come out exact. */
//@nl
const W_r05inde9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* dryness: the water carried with each tonne of fibre is one over the dryness, less one */
nl('5·inde9.dry',{cite:'the dryness technique',mk:()=>({}),
  say:(p,x,nm)=>'a stream of fibre and water in a paper machine has a dryness of '+nm+', the share of its mass that is fibre; give the tonnes of water it carries with each tonne of fibre',
  f:x=>qpos(x)&&qlt(x,Q(1))?qsub(qi(x),Q(1)):null,
  w:x=>W_r05inde9(qsub(qi(x),Q(1)),[['one over the dryness is used, so the fibre is counted in with the water',qi(x)],['the share of the stream that is water is given, not the water a tonne of fibre',qsub(Q(1),x)],['the water share is turned over in place of the dryness',qi(qsub(Q(1),x))],['the dryness is taken as the water a tonne',x]]),
  ln:(x,p,r)=>'1 ÷ '+qs(x)+' − 1 = '+r});
sd('5·inde9.dryness','5·inde9','dryness shares of a sheet',()=>pick([Q(1,100),Q(1,5),Q(1,2),Q(9,20),Q(1,4),Q(1,3),Q(2,5)]));
//@st
const V_r05inde9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* sheet-output: a sheet's speed to the area made each minute, by the machine's width */
T('5·inde9.area','5·inde9','metres a minute','square metres a minute','the sheet-output technique',
  q=>{ const w=pk([8,8,4,5,6,10].filter(w=>qf(q.v)<=2000&&nice(qm(q.v,Q(w))))); return w?{w}:null; },
  p=>'that is the speed of the sheet running through a paper machine '+p.w+' m wide, and each minute a strip that long and that wide is made: find the sheet made each minute, in square metres a minute',
  (p,x)=>qm(x,Q(p.w)),
  (p,x)=>V_r05inde9(qm(x,Q(p.w)),[[qd(x,Q(p.w)),'the speed is divided by the width'],[qa(x,Q(p.w)),'the width is added to the speed'],[qm(x,Q(60*p.w)),'the minutes are turned into hours on the way'],[qm(x,Q(2*p.w)),'the width is counted twice, once for each edge']]));
/* sheet-output: the sheet made each minute to the sheet made in a stated run of minutes */
T('5·inde9.run','5·inde9','square metres a minute','square metres','the sheet-output technique',
  q=>{ const m=pk([10,20,50,60].filter(m=>qf(q.v)*m<=60000&&nice(qm(q.v,Q(m))))); return m?{m}:null; },
  p=>'that is the sheet a paper machine makes each minute, and it runs without stopping for '+p.m+' minutes while one spool fills: find the sheet wound on the spool, in square metres',
  (p,x)=>qm(x,Q(p.m)),
  (p,x)=>V_r05inde9(qm(x,Q(p.m)),[[qd(x,Q(p.m)),'the sheet a minute is divided by the minutes'],[qa(x,Q(p.m)),'the minutes are added'],[qm(x,Q(60*p.m)),'the minutes are turned into seconds as well']]));
/* sheet-output: square metres of paper to grams, by its weight per square metre */
T('5·inde9.mass','5·inde9','square metres','grams','the sheet-output technique',
  q=>{ const m=pk([['newsprint',50],['newsprint',50],['corrugating medium',120],['box-board liner',150]].filter(m=>qf(q.v)*m[1]<=60000&&nice(qm(q.v,Q(m[1]))))); return m?{s:m[0],g:m[1]}:null; },
  p=>'that is an area of '+p.s+', whose weight per square metre is '+p.g+' grams: find the mass of that area, in grams',
  (p,x)=>qm(x,Q(p.g)),
  (p,x)=>V_r05inde9(qm(x,Q(p.g)),[[qd(x,Q(p.g)),'the area is divided by the weight per square metre'],[qa(x,Q(p.g)),'the weight per square metre is added to the area'],[qd(qm(x,Q(p.g)),Q(1000)),'the grams are turned into kilograms on the way'],[Q(p.g),'the area is left out']]));
/* sheet-output: same output, another paper weight: the speed goes inversely as the weight */
T('5·inde9.slow','5·inde9','metres a minute','metres a minute','the sheet-output technique',
  q=>{ const c=pk([[50,100],[100,50],[50,40],[40,50],[50,80],[80,50]].filter(c=>qf(q.v)<=2000&&nice(qm(q.v,Q(c[0],c[1]))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the speed of a paper machine’s sheet on paper of '+p.a+' grams a square metre; the same machine is to make the same output an hour on paper of '+p.b+' grams a square metre, and for a fixed width speed and weight trade in inverse proportion: find the new speed in metres a minute',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V_r05inde9(qm(x,Q(p.a,p.b)),[[qm(x,Q(p.b,p.a)),'the speed is taken to rise with the paper’s weight'],[x,'the speed is kept, so the output changes'],[qm(x,Q(p.a*p.a,p.b*p.b)),'the weight ratio is squared'],[qd(x,Q(2)),'the speed is halved whatever the weights']]));
/* dryness: tonnes of fibre to the tonnes of water carried with them */
T('5·inde9.water','5·inde9','tonnes','tonnes','the dryness technique',
  q=>{ const m=pk([['the jet from the headbox, about 1% fibre',Q(99),Q(1,100)],['the sheet off the wire, 20% fibre',Q(4),Q(1,5)],['a sheet off a weaker press, 45% fibre',Q(11,9),Q(9,20)]].filter(m=>qf(q.v)*qf(m[1])<=60000&&nice(qm(q.v,m[1])))); return m?{s:m[0],k:m[1],d:m[2]}:null; },
  p=>'that is the fibre in '+p.s+'; the water carried with each tonne of fibre is one over the dryness, less one: find the water carried, in tonnes',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r05inde9(qm(x,p.k),[[qm(x,qa(p.k,Q(1))),'one over the dryness is used, so the fibre is counted in with the water'],[qm(x,qa(Q(1),qn(p.d))),'the share of the stream that is water is used as tonnes a tonne'],[qd(x,p.d),'the fibre is divided by the dryness, which gives the whole stream'],[qm(x,p.d),'the fibre is multiplied by the dryness']]));
/* dryness: tonnes of fibre to the water a stage takes out, incoming figure less outgoing */
T('5·inde9.drain','5·inde9','tonnes','tonnes','the dryness technique',
  q=>{ const m=pk([['the wire, which drains the sheet from 1% fibre to 20%',99,4],['the press, which squeezes the sheet from 20% fibre to 50%',4,1]].filter(m=>qf(q.v)*m[1]<=60000&&nice(qm(q.v,Q(m[1]-m[2]))))); return m?{s:m[0],a:m[1],b:m[2]}:null; },
  p=>'that is the fibre passing '+p.s+'; with each tonne of fibre come '+p.a+' t of water in and '+p.b+' t out, and the water a stage takes out is the difference: find the water it takes out, in tonnes',
  (p,x)=>qm(x,Q(p.a-p.b)),
  (p,x)=>V_r05inde9(qm(x,Q(p.a-p.b)),[[qm(x,Q(p.a)),'the incoming water is given, not the water taken out'],[qm(x,Q(p.b)),'the water left in the sheet is given'],[qm(x,Q(p.a+p.b)),'the two figures are added'],[Q(p.a-p.b),'the fibre is left out, as if there were one tonne']]));
/* take-up: square metres of board to grams of paper, two liners plus 1.45 times the medium */
T('5·inde9.board','5·inde9','square metres','grams','the take-up technique',
  q=>{ const m=pk([[150,120],[150,120],[125,100],[200,140]].filter(m=>qf(q.v)*(2*m[0]+m[1]*1.45)<=60000&&nice(qm(q.v,Q(40*m[0]+29*m[1],20))))); return m?{L:m[0],M:m[1]}:null; },
  p=>'that is an area of corrugated board with two liners of '+p.L+' grams a square metre and a fluted medium of '+p.M+' grams a square metre, the flute taking up 1.45 metres of medium for each metre of board: find the paper in it before glue, in grams',
  (p,x)=>qm(x,Q(40*p.L+29*p.M,20)),
  (p,x)=>V_r05inde9(qm(x,Q(40*p.L+29*p.M,20)),[[qm(x,Q(2*p.L+p.M)),'the medium is counted as flat, three sheets of the board’s area'],[qm(x,Q(20*p.L+29*p.M,20)),'only one liner is counted'],[qm(x,Q(29*(2*p.L+p.M),20)),'the take-up is put on the liners too']]));
/* take-up: metres of board to metres of medium, 1.45 metres of medium for each metre of board */
T('5·inde9.medium','5·inde9','metres','metres','the take-up technique',
  q=>qf(q.v)>0&&qf(q.v)<=5000&&nice(qm(q.v,Q(29,20)))?{}:null,
  ()=>'that is a length of corrugated board, and its flute takes up 1.45 metres of medium for each metre of board, since the medium rides up and down the flutes: find the length of medium in it, in metres',
  (p,x)=>qm(x,Q(29,20)),
  (p,x)=>V_r05inde9(qm(x,Q(29,20)),[[qd(x,Q(29,20)),'the board’s length is divided by the take-up'],[x,'the medium is taken to be as long as the board'],[qm(x,Q(29,10)),'the take-up is counted for both liners']]));
/* web-speed: cylinder turns to metres of web, by the cut-off */
T('5·inde9.web','5·inde9','turns','metres','the web-speed technique',
  q=>{ const c=pk([['0.6',Q(3,5)],['0.6',Q(3,5)],['0.5',Q(1,2)],['0.75',Q(3,4)]].filter(c=>qf(q.v)<=60000&&nice(qm(q.v,c[1])))); return c?{s:c[0],c:c[1]}:null; },
  p=>'that is how many times the cylinders of a web offset press turn, and each turn prints one cut-off, the cylinder’s distance round, of '+p.s+' m: find the web printed, in metres',
  (p,x)=>qm(x,p.c),
  (p,x)=>V_r05inde9(qm(x,p.c),[[qd(x,p.c),'the turns are divided by the cut-off'],[x,'each turn is taken to print a metre'],[qm(x,qm(p.c,Q(2))),'both sides printing at once are counted as two lengths']]));
/* web-speed: turns to copies, by the copies around and across each cylinder */
T('5·inde9.copies','5·inde9','turns','copies','the web-speed technique',
  q=>{ const c=pk([[2,1],[1,2],[2,2]].filter(c=>qf(q.v)*c[0]*c[1]<=60000&&q.v.q===1)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is how many times the cylinders of a web press turn, each cylinder carrying '+p.a+' cop'+(p.a===1?'y':'ies')+' around and '+p.b+' across: find the copies printed',
  (p,x)=>qm(x,Q(p.a*p.b)),
  (p,x)=>V_r05inde9(qm(x,Q(p.a*p.b)),[[x,'each turn is taken as one copy'],[qm(x,Q(p.a+p.b)),'the copies around and across are added'],[qm(x,Q(2*p.a*p.b)),'both sides of the web are counted as copies'],[qd(x,Q(p.a*p.b)),'the turns are divided by the copies a turn']]));
/* web-speed: kilometres of paper on a reel to the minutes it feeds a press */
T('5·inde9.reel','5·inde9','kilometres','minutes','the web-speed technique',
  q=>{ const s=pk([400,400,300,500,600].filter(s=>qf(q.v)<=200&&nice(qd(qm(q.v,Q(1000)),Q(s))))); return s?{s}:null; },
  p=>'that is the length of paper on a reel feeding a web press whose web runs at '+p.s+' metres a minute: find the minutes before the splicer must paste on a fresh reel',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.s)),
  (p,x)=>V_r05inde9(qd(qm(x,Q(1000)),Q(p.s)),[[qd(x,Q(p.s)),'the kilometres are not turned into metres'],[qd(qm(x,Q(1000)),Q(60*p.s)),'the speed is taken as metres a second'],[qd(Q(p.s),x),'the speed is divided by the length'],[qm(qd(qm(x,Q(1000)),Q(p.s)),Q(60)),'the minutes are turned into seconds']]));
//@src
S('5·inde9.s_board','5·inde9','metres','a run of box board',()=>{ const n=pk([100,200,240,300,500]), w=pk(WHO); return {v:Q(n),story:w+' measures a run of corrugated board off a corrugator at '+AT()+': '+n+' metres.'}; });
S('5·inde9.s_speed','5·inde9','metres a minute','a paper machine’s speed',()=>{ const n=pk([600,800,1000,1200,1500]), w=pk(WHO); return {v:Q(n),story:w+' reads the speed of the sheet on a paper machine at '+AT()+': '+n.toLocaleString('en-US')+' metres a minute.'}; });
S('5·inde9.s_fibre','5·inde9','tonnes','fibre into a paper machine',()=>{ const n=pk([2,3,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' logs the wood fibre fed to a paper machine at '+AT()+' in one hour: '+n+' tonnes.'}; });
S('5·inde9.s_turns','5·inde9','turns','a print run',()=>{ const n=pk([5000,10000,20000,40000]), w=pk(WHO); return {v:Q(n),story:w+' reads the turn counter on a web press at '+AT()+' after a run: '+n.toLocaleString('en-US')+' turns.'}; });
