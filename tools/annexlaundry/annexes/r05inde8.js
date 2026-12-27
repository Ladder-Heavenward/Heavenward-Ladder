/* 5·inde8 How Are Codes, Prints and Labels Put on Moving Packs? (industrial engineering, rung 5: fractions allowed). Techniques:
   screen, pad, flying-drop, coder-choice, peel-plate, wrap. Numbers only from the page: a mesh 55 thousandths of a mm thick, 2 parts in 5
   open, a wet film of 22 thousandths; a logo of 2000 mm², 44 mm³ a print (22 ml a square metre), 0.44 litres for ten thousand; a pad cycle of 1.5 s; 64 thousand
   drops a second, 10 drops' time to a column, 6400 columns a second, 2000 mm/s; web at 500 mm/s, tubs 300 mm apart, a 100 mm label runs
   0.2 s and stands 0.4 s; 220 mm around a jar plus 10 mm overlap, 300 jars a minute, 69 m a minute. Other drop rates, speeds, labels
   and lines are stated cases.
   No link: the coder-choice technique matches a coder to a surface, a distance and a speed by kind, with nothing to compute. */
//@nl
const W_r05inde8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* pad: a pad printer's cycle to the parts it marks a minute */
nl('5·inde8.pad',{cite:'the pad technique',mk:()=>({}),
  say:(p,x,nm)=>'a pad printer’s cycle, one lift and set down, takes '+nm+' seconds; give the parts it marks in a minute',
  f:x=>qpos(x)&&x.p<=60*x.q?qd(Q(60),x):null,
  w:x=>W_r05inde8(qd(Q(60),x),[['the cycle is multiplied by 60, not divided into it',qm(x,Q(60))],['the cycle is divided by 60',qd(x,Q(60))],['the parts an hour are given',qd(Q(3600),x)],['the cycle is taken as the parts a second',x]]),
  ln:(x,p,r)=>'60 ÷ '+qs(x)+' = '+r});
/* peel-plate: the web stands for the rest of each pack's time, (pitch − label) over the line speed */
nl('5·inde8.stand',{cite:'the peel-plate technique',mk:()=>({L:pick([100,50,30,20]),v:pick([500,250,200,100])}),
  say:(p,x,nm)=>'labels '+p.L+' mm long are peeled onto tubs spaced '+nm+' mm apart on a line moving at '+p.v+' mm a second; give how long the web stands still for each tub, in seconds',
  f:(x,p)=>qpos(x)&&qlt(Q(p.L),x)&&x.p<=2000*x.q?qd(qsub(x,Q(p.L)),Q(p.v)):null,
  w:(x,p)=>W_r05inde8(qd(qsub(x,Q(p.L)),Q(p.v)),[['each tub’s whole time is given',qd(x,Q(p.v))],['the time the web runs is given',Q(p.L,p.v)],['the label length is added to the spacing',qd(qa(x,Q(p.L)),Q(p.v))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.L+') ÷ '+p.v+' = '+r});
sd('5·inde8.counts','5·inde8','pad cycles and tub spacings in mm',()=>pick([pick([Q(3,2),Q(2),Q(1),Q(3),Q(5,2),Q(4)]),pick([200,250,300,400,500])]));
//@st
const V_r05inde8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* screen: a printed area to the ink for N prints, the film being the mesh's thickness times its open share (22 ml a square metre) */
T('5·inde8.ink','5·inde8','square metres','millilitres','the screen technique',
  q=>{ const N=pk([1,10,100,1000].filter(N=>qf(q.v)*22*N<=99999&&qf(q.v)*22*N>=1&&nice(qm(q.v,Q(22*N))))); return N?{N}:null; },
  p=>'that is the area screen printed in one pass through a mesh 55 thousandths of a millimetre thick, 2 parts in 5 of it open, so the wet film is the thickness times the open share; a square metre is a million square millimetres, and a thousand cubic millimetres make a millilitre: find the ink for '+p.N.toLocaleString('en-US')+' print'+(p.N===1?'':'s')+', in millilitres',
  (p,x)=>qm(x,Q(22*p.N)),
  (p,x)=>V_r05inde8(qm(x,Q(22*p.N)),[[qm(x,Q(55*p.N)),'the open share is left out, as if the whole mesh were ink'],[qm(x,Q(33*p.N)),'the closed share, 3 in 5, is used'],[qm(x,Q(22)),'the ink for one print is given'],[qm(x,Q(220*p.N)),'the thousandths of a millimetre are taken as hundredths'],[qm(x,Q(22*p.N,1000)),'the cubic millimetres are turned into millilitres twice']]));
/* flying-drop: the line speed to the column spacing, speed over columns a second */
T('5·inde8.spacing','5·inde8','metres a second','millimetres','the flying-drop technique',
  q=>{ const D=pk([20,40,50,80,64].filter(D=>qf(q.v)<=10&&nice(qm(q.v,Q(10,D))))); return D?{D}:null; },
  p=>'that is the speed of a line past a drop coder whose jet breaks into '+p.D+' thousand drops a second, each column of a code taking 10 drops’ worth of time: find how far apart the columns land, in millimetres',
  (p,x)=>qm(x,Q(10,p.D)),
  (p,x)=>V_r05inde8(qm(x,Q(10,p.D)),[[qd(Q(p.D,10),x),'the columns a second are divided by the speed'],[qd(x,Q(100*p.D)),'the speed is left in metres'],[qd(x,Q(p.D)),'each drop is taken as a column']]));
/* peel-plate: a label's length to the time the web runs, at the packs' speed */
T('5·inde8.run','5·inde8','millimetres','seconds','the peel-plate technique',
  q=>{ const v=pk([500,500,250,1000].filter(v=>qf(q.v)>=20&&qf(q.v)<=500&&nice(qd(q.v,Q(v))))); return v?{v}:null; },
  p=>'that is the length of a label peeled off a moving web onto passing packs, the web running at the packs’ speed of '+p.v+' mm a second while it goes on: find how long the web runs for each label, in seconds',
  (p,x)=>qd(x,Q(p.v)),
  (p,x)=>V_r05inde8(qd(x,Q(p.v)),[[qd(Q(p.v),x),'the speed is divided by the length'],[qd(qm(x,Q(1000)),Q(p.v)),'the millimetres are divided by the speed as if it were in metres'],[qd(x,Q(p.v*60)),'the speed is taken as a minute’s run']]));
/* wrap: the distance around a jar to the film used, (around + 10 mm overlap) × jars a minute */
T('5·inde8.wrap','5·inde8','millimetres','metres a minute','the wrap technique',
  (q,c)=>{ const J=pk([300,200,120,100].filter(J=>qf(q.v)>=50&&qf(q.v)<=1000&&nice(qm(qa(q.v,Q(10)),Q(J,1000))))); return J?{J}:null; },
  p=>'that is the distance around a round jar, and each wrap-around label is cut 10 mm longer so its ends overlap; the line labels '+p.J+' jars a minute: find the film taken off the reel, in metres a minute',
  (p,x)=>qm(qa(x,Q(10)),Q(p.J,1000)),
  (p,x)=>V_r05inde8(qm(qa(x,Q(10)),Q(p.J,1000)),[[qm(x,Q(p.J,1000)),'the overlap is left out'],[qm(qa(x,Q(20)),Q(p.J,1000)),'the overlap is counted at both ends'],[Q(p.J),'the jars a minute are taken as the film'],[qm(qa(x,Q(10)),Q(p.J,100)),'the millimetres are turned into metres by a hundred']]));
//@src
S('5·inde8.s_sheet','5·inde8','square metres','a sheet to screen print',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' lays out a plastic sheet to be screen printed all over at '+AT()+': '+n+' square metre'+(n===1?'':'s')+'.'}; });
S('5·inde8.s_jar','5·inde8','millimetres','a jar to label',()=>{ const n=pk([150,190,220,240,290]), w=pk(WHO); return {v:Q(n),story:w+' runs a tape around a round jar on a labelling line at '+AT()+': '+n+' millimetres.'}; });
