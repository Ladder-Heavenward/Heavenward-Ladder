/* 7·chem3 What Does a Current Make at Each Electrode? (electrochemistry). Techniques: discharge, bend, end-point, charge-share, best-load,
   ceiling, tank-and-stack. Numbers only from the page: two electrons an iodine, one water each; 4 electrons an O₂ at 32 g/mol;
   readings 0.70 V at 1 mA falling 0.10 V each mA; aluminium 3 electrons at 27 g/mol, zinc 2 at 65; 1 mol a litre of one-electron
   particles; cells of 1.5 V, 40 in a row, 100 A; 1158 C of 3860 C offered. Other strengths, stacks and charges are said as cases.
   No link: the discharge and bend techniques rank candidates by their pulls and say which wins; no amount comes out of them. */
//@nl
const W3_r07chem3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&v>0&&Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* best-load: the power at a reading on a line of readings, volts times milliamps */
nl('7·chem3.power',{cite:'the best-load technique',mk:()=>({}),
  say:(p,x,nm)=>'a cell’s voltage is 0.8 V less 0.1 V for each milliamp drawn, and '+nm+' '+(/^1$/.test(String(nm))?'milliamp is':'milliamps are')+' drawn; give the power in milliwatts',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=7?Q(n*(8-n),10):null; },
  w:x=>{ const n=wh(x); return W3_r07chem3(Q(n*(8-n),10),[['the voltage is taken not to fall',Q(4*n,5)],['the voltage alone is given',Q(8-n,10)],['the fall is added, not taken off',Q(n*(8+n),10)]]); },
  ln:(x,p,r)=>qs(x)+' × (0.8 − 0.1 × '+qs(x)+') = '+r});
/* charge-share: the charge collected over the charge the food removed could have given, as a percent */
nl('7·chem3.share',{cite:'the charge-share technique',mk:()=>({k:pick([500,1000,2000,4000,5000])}),
  say:(p,x,nm)=>'a microbe cell collects '+nm+' coulombs while the food it removed could have given '+p.k.toLocaleString('en-US')+' coulombs; give the percent of the food that became current',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.k))?qd(qm(x,Q(100)),Q(p.k)):null,
  w:(x,p)=>{ const r=qd(qm(x,Q(100)),Q(p.k)); return W3_r07chem3(r,[['the share is not turned into a percent',qd(x,Q(p.k))],['the percent lost is given',qsub(Q(100),r)],['the ratio is turned over',qd(qm(Q(p.k),Q(100)),x)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' × 100 = '+r+'%'});
/* tank-and-stack: hours of running, energy over power */
nl('7·chem3.runtime',{cite:'the tank-and-stack technique',mk:()=>({k:pick([2,4,5,6,10])}),
  say:(p,x,nm)=>'a flow cell’s tanks hold '+nm+' kilowatt-hours and its stack gives '+p.k+' kilowatts; give the hours it can run',
  f:(x,p)=>qpos(x)&&x.p<=999?qd(x,Q(p.k)):null,
  w:(x,p)=>{ const r=qd(x,Q(p.k)); return W3_r07chem3(r,[['the energy and power are multiplied',qm(x,Q(p.k))],['the ratio is turned over',qi(r)],['the kilowatt-hours are read as the hours',x]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
sd('7·chem3.counts','7·chem3','milliamps, coulombs and kilowatt-hours',()=>pick([pick([1,2,3,4,5,6,7]),pick([100,250,300,500,1158]),pick([10,20,24,30,60])]));
//@st
const V3_r07chem3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* end-point: moles of electrons counted to the end point, to moles of water, two electrons an iodine and one water an iodine */
T('7·chem3.endpoint','7·chem3','moles of electrons','moles','the end-point technique',
  q=>nice(qd(q.v,Q(2)))?{}:null,
  ()=>'that is the electrons a cell counts up to its end point while making iodine from iodide at a plate, two electrons for each iodine molecule, and each iodine molecule uses up one water molecule at once: find the water measured, in moles',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V3_r07chem3(qd(x,Q(2)),[[x,'each electron is taken to use up one water'],[qm(x,Q(2)),'the two electrons are multiplied in, not divided'],[qd(x,Q(4)),'four electrons are taken for each iodine, as for oxygen']]));
/* charge-share: grams of oxygen need removed to the moles of electrons the food could have given, ÷ 32 × 4 */
T('7·chem3.offered','7·chem3','grams','moles of electrons','the charge-share technique',
  q=>{ const v=qd(q.v,Q(8)); return nice(v)&&qf(q.v)<=4000?{}:null; },
  ()=>'that is how far the oxygen need of a microbe cell’s food has fallen, the mass of oxygen it would take to burn what was eaten; oxygen is 32 grams a mole of O₂, and each O₂ takes 4 electrons: find the electrons the food could have given, in moles',
  (p,x)=>qd(x,Q(8)),
  (p,x)=>V3_r07chem3(qd(x,Q(8)),[[qd(x,Q(32)),'the moles of oxygen are given, the four electrons forgotten'],[qd(x,Q(16)),'two electrons are taken for each O₂'],[qd(x,Q(4)),'16, one oxygen atom, is used for the O₂']]));
/* ceiling: grams of a giving metal to moles of electrons, by its moles and the electrons each atom gives */
T('7·chem3.metal','7·chem3','grams','moles of electrons','the ceiling technique',
  q=>{ const all=[['aluminium',27,3],['zinc',65,2]]; const m=q.sub?all.find(a=>a[0]===q.sub):pk(all.filter(a=>nice(qm(q.v,Q(a[2],a[1]))))); if(!m) return null; const v=qm(q.v,Q(m[2],m[1])); return nice(v)&&qf(q.v)<=9000?{sub:m[0],M:m[1],e:m[2],dealt:!q.sub}:null; },
  p=>(p.dealt?'the grams are of '+p.sub+' in the plate of a battery that breathes air; ':'that is the '+p.sub+' in the plate of a battery that breathes air; ')+p.sub+' is '+p.M+' grams a mole and each atom gives '+p.e+' electrons: find the most electrons it can give, in moles',
  (p,x)=>qm(x,Q(p.e,p.M)),
  (p,x)=>V3_r07chem3(qm(x,Q(p.e,p.M)),[[qd(x,Q(p.M)),'one electron is taken for each atom'],[qd(x,Q(p.M*p.e)),'the moles are divided by the electrons, not multiplied'],[qm(x,Q(p.M,p.e)),'the mass of a mole is put on top']]));
/* tank-and-stack: litres of the giving liquid to moles of electrons, c moles a litre of one-electron particles */
T('7·chem3.tank','7·chem3','litres','moles of electrons','the tank-and-stack technique',
  q=>{ const c=pk([Q(2),Q(3,2),Q(1,2),Q(3)].filter(c=>nice(qm(q.v,c)))); return c&&qf(q.v)<=20000?{c}:null; },
  p=>'that is the giving liquid in a flow cell’s tank, and each litre carries '+qs(p.c)+' moles of particles that give one electron each: find the electrons the tank can hand over, in moles',
  (p,x)=>qm(x,p.c),
  (p,x)=>V3_r07chem3(qm(x,p.c),[[x,'the litres are taken as moles'],[qd(x,p.c),'the litres are divided by the strength'],[qm(x,qm(p.c,Q(2))),'both tanks are counted as giving']]));
/* tank-and-stack: amps through the stack to watts, the cells' voltages added in a row */
T('7·chem3.stack','7·chem3','amps','watts','the tank-and-stack technique',
  (q,c)=>{ const n=pk([10,20,40].filter(n=>{ const v=qm(q.v,Q(3*n,2)); return nice(v)&&qf(v)<=99999; })); return n?{n}:null; },
  p=>'that is the current through a flow cell’s stack of '+p.n+' cells in a row, each giving 1.5 V, so their voltages add: find the power in watts',
  (p,x)=>qm(x,Q(3*p.n,2)),
  (p,x)=>V3_r07chem3(qm(x,Q(3*p.n,2)),[[qm(x,Q(3,2)),'one cell’s voltage is used for the stack'],[qm(x,Q(p.n)),'the cells are counted as volts'],[qd(x,Q(3*p.n,2)),'the current is divided by the voltage']]));
//@src
S('7·chem3.s_plate','7·chem3','grams','an air battery’s plate',()=>{ const n=pk([27,54,81,135,270,540]), w=pk(WHO); return {v:Q(n),sub:'aluminium',story:w+' weighs an aluminium plate for an air battery at '+AT()+': '+n+' grams.'}; });
S('7·chem3.s_need','7·chem3','grams','a dairy’s waste water',()=>{ const n=pk([8,16,24,32,40,64]), w=pk(WHO); return {v:Q(n),story:w+' runs a microbe cell on a dairy’s waste water at '+AT()+', and the oxygen need of the batch falls by '+n+' grams.'}; });
S('7·chem3.s_stack','7·chem3','amps','a farm’s flow cell',()=>{ const n=pk([20,40,50,80,100]), w=pk(WHO); return {v:Q(n),story:w+' reads the current through a farm’s flow cell stack at '+AT()+': '+n+' amps.'}; });
