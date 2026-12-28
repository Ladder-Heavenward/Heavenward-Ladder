/* 17·chme4 Why Does a Many-Pass Exchanger Need a Correction? (chemical engineering, rung 17). Techniques: pipe-in-pipe, log-mean,
   shell-and-tube, type-letter, correction, fin.
   Numbers only from the page: oil 2.0 and water 4.18 kJ a kg a degree; 300 W a square metre a degree oil to water, log mean 52.5 against
   a plain average of 55; each doubling of the tube passes doubles the tube speed and raises the pressure lost about eightfold; steel
   grows 12 millionths of its length a degree, tubes 6 m long; R = hot fall over cold rise, P = cold rise over the inlet gap, F about
   0.94 in the worked case, kept above about 0.8; fins: m² = 2h/(kt), aluminium k about 200, steel 45, 0.4 mm thick, h 50, working
   shares about 0.92 and 0.72. Other flows, coefficients, gaps, speeds, lengths and shares are made-up cases.
   No link: the log-mean gap, the difference over ln of the ratio, is not exact for whole end gaps, so the duty link is handed it;
   F itself needs logs and a root of R² + 1 that are not exact; tanh mL for the fin is not exact; the type letters are names, not amounts. */
//@nl
const W_r17chme4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* correction: R, the hot stream's fall over the cold stream's rise */
nl('17·chme4.R',{cite:'the correction technique',mk:()=>({c:pick([30,20,40,60,10])}),
  say:(p,x,nm)=>'in a shell whose tubes turn back, the hot stream falls '+nm+' degrees while the cold stream rises '+p.c+'; give R, the ratio read with P to find the correction share',
  f:(x,p)=>qpos(x)&&qlt(x,Q(400))?qd(x,Q(p.c)):null,
  w:(x,p)=>W_r17chme4(qd(x,Q(p.c)),[['the ratio is turned over, cold rise over hot fall',qd(Q(p.c),x)],['the rise is taken off the fall, not divided into it',qsub(x,Q(p.c))],['the two changes are added before dividing',qd(qa(x,Q(p.c)),Q(p.c))]]),
  ln:(x,p,r)=>'R = '+qs(x)+' ÷ '+p.c+' = '+r});
/* correction: P, the cold stream's rise over the gap between the two inlets */
nl('17·chme4.P',{cite:'the correction technique',mk:()=>({c:pick([30,20,10,15,5,6,3,4])}),
  say:(p,x,nm)=>'in a shell whose tubes turn back, the hot stream comes in '+nm+' degrees hotter than the cold stream comes in, and the cold stream rises '+p.c+' degrees; give P, the ratio read with R to find the correction share',
  f:(x,p)=>qpos(x)&&qlt(Q(p.c),x)?qd(Q(p.c),x):null,
  w:(x,p)=>W_r17chme4(qd(Q(p.c),x),[['the ratio is turned over',qd(x,Q(p.c))],['the rise is set over the inlet gap plus the rise',qd(Q(p.c),qa(x,Q(p.c)))],['the rise is taken off the gap',qsub(x,Q(p.c))]]),
  ln:(x,p,r)=>'P = '+p.c+' ÷ '+qs(x)+' = '+r});
/* fin: m squared, twice the coefficient over the metal's conductivity times the fin's thickness */
nl('17·chme4.msq',{cite:'the fin technique',mk:()=>pick([{k:200,m:'aluminium',f:Q(25)},{k:45,m:'steel',f:Q(1000,9)}]),
  say:(p,x,nm)=>'a straight '+p.m+' fin 0.4 mm thick, conductivity about '+p.k+', stands in air whose coefficient is '+nm+' W a square metre a degree; give m squared, twice the coefficient over the conductivity times the thickness in metres',
  f:(x,p)=>qpos(x)?qm(x,p.f):null,
  w:(x,p)=>W_r17chme4(qm(x,p.f),[['the 2 is left off',qm(x,qd(p.f,Q(2)))],['the thickness is left in millimetres',qd(qm(x,Q(2)),Q(p.k*2,5))],['the coefficient is divided, not doubled',qd(qm(x,p.f),Q(4))],[p.k===200?'steel’s conductivity is used':'aluminium’s conductivity is used',qm(x,p.k===200?Q(1000,9):Q(25))]]),
  ln:(x,p,r)=>'m² = 2 × '+qs(x)+' ÷ ('+p.k+' × 0.0004) = '+r});
sd('17·chme4.gaps','17·chme4','temperature changes, gaps and coefficients',()=>pick([60,30,120,90,40,50,20,8]));
//@st
const DS_r17chme4=v=>String(Math.round(v.p/v.q*1000)/1000);
const SI_r17chme4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chme4=v=>!!v&&v.p>0&&nice(v)&&SI_r17chme4(v);
const V_r17chme4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chme4(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r17chme4=q=>q&&q.v&&q.v.p>0&&q.v.q>=1;
/* pipe-in-pipe: degrees a stream falls or rises to the duty, flow times heat a kg a degree */
T('17·chme4.duty','17·chme4','degrees','kilowatts','the pipe-in-pipe technique',
  q=>{ if(!P_r17chme4(q)||qf(q.v)>200) return null; const c=pk([[Q(1),'a light oil',Q(2)],[Q(2),'a light oil',Q(2)],[Q(3,2),'a light oil',Q(2)],[Q(1,2),'cooling water',Q(209,50)],[Q(1),'cooling water',Q(209,50)]].filter(c=>OK_r17chme4(qm(q.v,qm(c[0],c[2]))))); return c?{m:c[0],s:c[1],c:c[2]}:null; },
  p=>'that is how many degrees '+p.s+' changes in a pipe-in-pipe exchanger, '+DS_r17chme4(p.m)+' kg a second of it, taking '+DS_r17chme4(p.c)+' kJ a kilogram for each degree: find the duty, in kilowatts',
  (p,x)=>qm(x,qm(p.m,p.c)),
  (p,x)=>V_r17chme4(qm(x,qm(p.m,p.c)),[[qm(x,p.m),'the heat a kilogram a degree is left out'],[qm(x,p.c),'the flow is left out'],[qm(x,qm(p.m,qe(p.c,Q(2))?Q(209,50):Q(2))),'the other stream’s heat a kilogram is used'],[qd(qm(x,p.c),p.m),'the heat a kilogram is divided by the flow']]));
/* log-mean: area to the duty, coefficient times area times the log-mean gap */
T('17·chme4.lmtd','17·chme4','square metres','kilowatts','the log-mean technique',
  q=>{ if(!P_r17chme4(q)||qf(q.v)>2000) return null; const c=pk([[300,Q(105,2),55],[250,Q(40),42],[500,Q(30),32],[300,Q(20),22],[400,Q(25),27]].filter(c=>OK_r17chme4(qm(q.v,qm(Q(c[0],1000),c[1]))))); return c?{u:c[0],g:c[1],a:c[2]}:null; },
  p=>'that is the area of an exchanger whose streams run against each other, at '+p.u+' W a square metre a degree; the end gaps give a log-mean gap of '+DS_r17chme4(p.g)+' degrees, though their plain average is '+p.a+': find the duty, in kilowatts',
  (p,x)=>qm(x,qm(Q(p.u,1000),p.g)),
  (p,x)=>V_r17chme4(qm(x,qm(Q(p.u,1000),p.g)),[[qm(x,Q(p.u*p.a,1000)),'the plain average gap is used'],[qm(x,qm(Q(p.u),p.g)),'the watts are not turned into kilowatts'],[qm(x,Q(p.u,1000)),'the gap is left out'],[qd(qm(x,Q(p.u,1000)),p.g),'the coefficient times area is divided by the gap']]));
/* shell-and-tube: the tube speed in one pass to the speed with more passes, half the tubes each way at two */
T('17·chme4.passes','17·chme4','metres a second','metres a second','the shell-and-tube technique',
  q=>{ if(!P_r17chme4(q)||qf(q.v)>3) return null; const n=pk([2,4].filter(n=>OK_r17chme4(qm(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is the speed of water through a shell-and-tube bundle in one tube pass; a plate across the heads sends it through '+p.n+' passes, the same flow through 1/'+p.n+' of the tubes at a time: find the new speed in the tubes, in metres a second',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r17chme4(qm(x,Q(p.n)),[[qd(x,Q(p.n)),'the speed is divided by the passes'],[qm(x,Q(p.n*p.n)),'the passes are squared'],[x,'the speed is taken to stay the same'],[qm(x,Q(p.n*p.n*p.n)),'the eightfold rise of the pressure lost is put on the speed']]));
/* shell-and-tube: pressure lost in the tubes, eight times for each doubling of the passes */
T('17·chme4.loss','17·chme4','kilopascals','kilopascals','the shell-and-tube technique',
  q=>{ if(!P_r17chme4(q)||qf(q.v)>200) return null; const d=pk([[1,'one pass to two'],[1,'two passes to four'],[2,'one pass to four'],[2,'two passes to eight']].filter(d=>OK_r17chme4(qm(q.v,Q(Math.pow(8,d[0])))))); return d?{d:d[0],s:d[1]}:null; },
  p=>'that is the pressure lost in a bundle’s tubes, and the passes go from '+p.s+'; each doubling doubles the speed and the path, so the loss rises about eightfold: find the new loss, in kilopascals',
  (p,x)=>qm(x,Q(Math.pow(8,p.d))),
  (p,x)=>V_r17chme4(qm(x,Q(Math.pow(8,p.d))),[[qm(x,Q(Math.pow(2,p.d))),'the loss is taken to double with the passes'],[qm(x,Q(Math.pow(4,p.d))),'only the speed squared is counted, not the longer path'],[qm(x,Q(Math.pow(16,p.d))),'the speed is taken to the fourth power'],[qm(x,Q(8*p.d+1)),'the eightfold rise is added once, not multiplied']]));
/* type-letter: tubes running hotter than their shell to how much more they grow, 12 millionths a degree */
T('17·chme4.grow','17·chme4','degrees','millimetres','the type-letter technique',
  q=>{ if(!P_r17chme4(q)||qf(q.v)>300) return null; const L=pk([6,5,4,3].filter(L=>OK_r17chme4(qm(q.v,Q(12*L,1000))))); return L?{L}:null; },
  p=>'that is how much hotter a bundle’s tubes, '+p.L+' m long, run than the shell round them, and steel grows about 12 millionths of its length for each degree: find how much more the tubes try to grow, in millimetres',
  (p,x)=>qm(x,Q(12*p.L,1000)),
  (p,x)=>V_r17chme4(qm(x,Q(12*p.L,1000)),[[qm(x,Q(12*p.L)),'the millionths are taken as thousandths'],[qm(x,Q(12*p.L,1000000)),'the growth is found in metres but called millimetres'],[qm(x,Q(12,1000)),'the length is left out'],[qm(x,Q(12,p.L*1000)),'the growth is divided by the length']]));
/* correction: the counterflow log-mean gap to the true mean gap, times the correction share F */
T('17·chme4.correct','17·chme4','degrees','degrees','the correction technique',
  q=>{ if(!P_r17chme4(q)||qf(q.v)>300) return null; const F=pk([Q(47,50),Q(4,5),Q(9,10),Q(17,20)].filter(F=>OK_r17chme4(qm(q.v,F)))); return F?{F}:null; },
  p=>'that is the counterflow log-mean gap of a shell with one shell pass and two tube passes, and R and P give a correction share of '+DS_r17chme4(p.F)+': find the true mean gap, in degrees',
  (p,x)=>qm(x,p.F),
  (p,x)=>V_r17chme4(qm(x,p.F),[[qd(x,p.F),'the gap is divided by the share'],[x,'the correction is left out'],[qm(x,qm(p.F,p.F)),'the share is put on twice, once a tube pass']]));
/* fin: the fin area to the area it counts as, times its working share */
T('17·chme4.fin','17·chme4','square metres','square metres','the fin technique',
  q=>{ if(!P_r17chme4(q)||qf(q.v)>5000) return null; const m=pk([['aluminium',Q(23,25),Q(18,25)],['steel',Q(18,25),Q(23,25)]].filter(m=>OK_r17chme4(qm(q.v,m[1])))); return m?{m:m[0],s:m[1],o:m[2]}:null; },
  p=>'that is the area of thin '+p.m+' fins on a fan cooler’s tubes, whose working share, tanh mL over mL, comes to about '+DS_r17chme4(p.s)+': find the area the fins count as, at their roots’ temperature, in square metres',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r17chme4(qm(x,p.s),[[x,'every square metre of fin is taken to work fully'],[qd(x,p.s),'the area is divided by the share'],[qm(x,p.o),(p.m==='steel'?'aluminium’s':'steel’s')+' share is used'],[qm(x,qa(Q(1),qn(p.s))),'the share is taken off, not multiplied']]));
//@src
S('17·chme4.s_oil','17·chme4','degrees','an oil to be cooled',()=>{ const n=pk([60,30,40,50,80]), w=pk(WHO); return {v:Q(n),story:w+' must cool a light oil at '+AT()+' by '+n+' degrees.'}; });
S('17·chme4.s_area','17·chme4','square metres','an exchanger’s area',()=>{ const n=pk([4,10,20,40,100,400]), w=pk(WHO); return {v:Q(n),story:w+' reads an exchanger’s plate at '+AT()+': '+n+' square metres.'}; });
S('17·chme4.s_loss','17·chme4','kilopascals','a bundle’s pressure loss',()=>{ const n=pk([5,10,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' reads the gauges across an exchanger’s tubes at '+AT()+': '+n+' kilopascals lost.'}; });
