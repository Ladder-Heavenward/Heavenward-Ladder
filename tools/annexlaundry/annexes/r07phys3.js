/* 7·phys3 How Do You Pile Up Charge by Hand? (physics, rung 7). Techniques: rubbing, leaf-reader, nearness, pail, ladle, dome,
   self-feeding, jar, influence, side-then-row. Numbers only from the page: dry air gives way at about 3,000 volts a millimetre;
   a self-feeding voltage doubling every ten seconds (2¹⁰ = 1024); glass gap factor about 5, water about 80; capacitance in
   proportion to area and gap factor, inverse to thickness; each half turn of the discs doubling the charge; four capacitors of
   1/1000 F (1 millifarad) charged side by side from 9 V and joined in a row: 36 V, energy 4 · ½ · (1/1000) · 81 = 0.162 J = 162 mJ.
   Other gaps, batteries and counts are teaching cases.
   No link: rubbing, leaf-reader, nearness and pail give signs and where charge sits, not amounts (the pail's outside charge equals
   the charge held in, which would hand its input back unchanged); the ladle's charge a lift is not given on the page. */
//@nl
const W3_r07phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* self-feeding: a voltage that doubles every ten seconds is 2ⁿ times its start after n rounds of ten seconds */
nl('7·phys3.grow',{cite:'the self-feeding technique',mk:()=>({}),
  say:(p,x,nm)=>'a self-feeding voltage, like that between two cans fed by falling drops, doubles every ten seconds; give how many times its start it is after '+nm+' seconds',
  f:x=>{ const s=wh(x); return s!==null&&s>0&&s%10===0&&s<=90?Q(Math.pow(2,s/10)):null; },
  w:x=>{ const n=wh(x)/10; return W3_r07phys3(Q(Math.pow(2,n)),[['each round is taken to add the start once more, the same amount each time',1+n],['the rounds are doubled, not used as a power of 2',2*n],['the rounds are squared, not used as a power of 2',n*n],['the first round is taken as the start',Math.pow(2,n-1)]]); },
  ln:(x,p,r)=>qs(x)+' s is '+(wh(x)/10)+' rounds of ten seconds: 2^'+(wh(x)/10)+' = '+r});
/* influence: each half turn doubles the charge, so n whole turns multiply it by 2²ⁿ = 4ⁿ */
nl('7·phys3.turns',{cite:'the influence technique',mk:()=>({}),
  say:(p,x,nm)=>'two discs that charge each other by nearness double their charge each half turn, in a rough model; give how many times its start the charge is after '+nm+' whole turns',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=4?Q(Math.pow(4,n)):null; },
  w:x=>{ const n=wh(x); return W3_r07phys3(Q(Math.pow(4,n)),[['the whole turns are taken as half turns',Math.pow(2,n)],['each half turn is taken to add the start once more',1+2*n],['the half turns are counted, not used as a power',2*n],['the doublings are counted one too many',Math.pow(2,2*n+1)]]); },
  ln:(x,p,r)=>qs(x)+' turns = '+(2*wh(x))+' half turns: 2^'+(2*wh(x))+' = '+r});
/* jar: capacitance goes as gap factor times area over thickness */
nl('7·phys3.jar',{cite:'the jar technique',mk:()=>({k:pick([5,5,5,80]),a:pick([1,2,3]),t:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a capacitor with empty space between its plates holds '+nm+' units of charge at some voltage; it is rebuilt with '+(p.k===5?'glass, gap factor 5,':'water, gap factor 80,')+' filling the gap'+(p.a===1?'':', the plates’ facing area '+p.a+' times as large')+(p.t===1?'':' and the gap '+p.t+' times as thick')+'; give the units it holds at the same voltage',
  f:(x,p)=>qpos(x)?qd(qm(x,Q(p.k*p.a)),Q(p.t)):null,
  w:(x,p)=>W3_r07phys3(qd(qm(x,Q(p.k*p.a)),Q(p.t)),[['the thicker gap is taken to hold more, not less',qm(x,Q(p.k*p.a*p.t))],['the gap factor is left out',qd(qm(x,Q(p.a)),Q(p.t))],['the area and the thickness are left out',qm(x,Q(p.k))],['the gap factor is divided, as if the material took charge away',qd(qm(x,Q(p.a)),Q(p.t*p.k))]]),
  ln:(x,p,r)=>qs(x)+' · '+p.k+(p.a===1?'':' · '+p.a)+(p.t===1?'':' ÷ '+p.t)+' = '+r});
sd('7·phys3.counts','7·phys3','seconds of growth, turns and units of charge',()=>pick([pick([10,20,30,40,50,60]),pick([1,2,3,4]),pick([1,2,3,4,5,6,10,12])]));
//@st
const D3_r07phys3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* dome: millimetres of air gap to the volts at which dry air gives way, about 3,000 a millimetre */
T('7·phys3.air','7·phys3','millimetres','volts','the dome technique',
  q=>q.v.p>0&&qf(q.v)<=30&&nice(qm(q.v,Q(3000)))?{}:null,
  ()=>'that is the air gap between a charged dome and the nearest grounded metal; dry air gives way at about 3,000 volts for each millimetre of gap, and the dome stops rising once it leaks as fast as it is fed: find the voltage at which a spark jumps the gap, in volts',
  (p,x)=>qm(x,Q(3000)),
  (p,x)=>D3_r07phys3(qm(x,Q(3000)),[[qd(x,Q(3000)),'the gap is divided by the volts a millimetre instead of multiplied'],[qm(x,Q(300)),'the gap is taken in centimetres, a tenth of the millimetres'],[qm(x,Q(3)),'the 3,000 volts a millimetre is read as 3'],[qa(x,Q(3000)),'the volts a millimetre are added to the gap']]));
/* side-then-row: volts of the supply to the volts across the row, n times */
T('7·phys3.row','7·phys3','volts','volts','the side-then-row technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const n=pk([2,3,4,5,6,8,10].filter(n=>nice(qm(q.v,Q(n)))&&qf(q.v)*n<=50000)); return n?{n}:null; },
  p=>'that is the voltage of a supply that charges '+p.n+' equal capacitors side by side, each to that voltage; with the supply taken away they are joined in a row, the plus side of each to the minus side of the next: find the voltage across the ends of the row, in volts',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>D3_r07phys3(qm(x,Q(p.n)),[[x,'the row is taken to keep the supply’s voltage, as side by side does'],[qd(x,Q(p.n)),'the supply’s voltage is taken to be shared out along the row'],[qm(x,Q(p.n-1)),'the joins between the capacitors are counted, not the capacitors'],[qm(x,Q(p.n*p.n)),'the voltage is taken to grow as the square of the count']]));
/* side-then-row: volts of the supply to the millijoules the row holds, n · ½ · C · V² (C in millifarads gives millijoules) */
T('7·phys3.energy','7·phys3','volts','millijoules','the side-then-row technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>60) return null; const o=[]; [1,2,5].forEach(C=>[2,3,4,5,6].forEach(n=>{ const v=qm(qm(q.v,q.v),Q(n*C,2)); if(nice(v)&&qf(v)*n<=99999&&qf(v)>=1/2) o.push({C,n}); })); return o.length?pk(o):null; },
  p=>'that is the voltage that charges '+p.n+' capacitors of '+p.C+' millifarad'+(p.C===1?'':'s')+' each side by side; joined in a row afterwards, they hold just the energy that was put in, a half times capacitance times voltage squared for each one: find the energy the row holds, in millijoules',
  (p,x)=>qm(qm(x,x),Q(p.n*p.C,2)),
  (p,x)=>D3_r07phys3(qm(qm(x,x),Q(p.n*p.C,2)),[[qm(qm(x,x),Q(p.n*p.n*p.C,2)),'the row’s voltage is used with one capacitor’s capacitance, so the energy comes out '+p.n+' times too large'],[qm(qm(x,x),Q(p.C,2)),'one capacitor is counted, not all of them'],[qm(qm(x,x),Q(p.n*p.C)),'the half is left out'],[qm(x,Q(p.n*p.C,2)),'the voltage is not squared']]));
//@src
S('7·phys3.s_batt','7·phys3','volts','a battery to charge capacitors from',()=>{ const n=pk([6,9,9,12]), w=pk(WHO); return {v:Q(n),story:w+' sets out a battery to charge capacitors from at '+AT()+': it gives '+n+' volts.'}; });
S('7·phys3.s_gap','7·phys3','millimetres','a gap beside a dome',()=>{ const n=pk([2,5,10,15,20,30]), w=pk(WHO); return {v:Q(n),story:w+' measures the gap between a show machine’s dome and a grounded ball at '+AT()+': '+n+' millimetres.'}; });
