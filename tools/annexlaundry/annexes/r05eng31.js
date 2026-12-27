/* 5·eng31 How Does a Field Steer a Body? (engineering, rung 5). Techniques: field-push, charged-spray, charge-catch, magnet-pull.
   Numbers only from the page: field between plates = voltage ÷ gap (60 kV over 0.3 m, 200 kV/m); push = charge × field, nanocoulombs
   times kilovolts a metre giving micronewtons (1 nC, 200 μN); weight about 10 μN a milligram (20 times its weight); paint bought =
   paint needed ÷ share that lands (2 L at 40 in 100, 5 L; at 80 in 100, 2.5 L); a grain crosses half a gap of 0.15 m drifting at
   0.05 m/s in 3 s, and the plate needed is gas speed × that time (1.5 m/s, 4.5 m). Other voltages, gaps, charges and shares are stated
   cases. No link: the magnet-pull technique's numbers (pull over weight 30, 4 and 1/2 at the belt, 5 and 10 cm up) are made-up
   readings with no rule to work them from, only that pull over weight is the same for big and small pieces. */
//@st
const V_r05eng31=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['kilovolts a metre']='kilovolt a metre';
SING['micronewtons']='micronewton';
/* field-push: volts across two plates to the field strength between them, voltage over gap, in kilovolts a metre */
T('5·eng31.field','5·eng31','volts','kilovolts a metre','the field-push technique',
  q=>{ const c=pk([[Q(1,100),'0.01'],[Q(1,50),'0.02'],[Q(1,20),'0.05'],[Q(1,10),'0.1'],[Q(1,5),'0.2'],[Q(3,10),'0.3'],[Q(1,2),'0.5'],[Q(1),'1']].filter(([g])=>{ const v=qd(q.v,qm(g,Q(1000))); return nice(v); })); return c?{g:c[0],s:c[1]}:null; },
  p=>'that is the voltage across two flat metal plates '+p.s+' m apart, and the field between them is the voltage over the gap: find the field strength in kilovolts a metre',
  (p,x)=>qd(x,qm(p.g,Q(1000))),
  (p,x)=>V_r05eng31(qd(x,qm(p.g,Q(1000))),[[qd(x,p.g),'the volts are not turned into kilovolts'],[qm(qd(x,Q(1000)),p.g),'the voltage is multiplied by the gap'],[qd(x,Q(1000)),'the gap is left out']]));
/* field-push: a field in kilovolts a metre to the push on a body carrying q nanocoulombs, in micronewtons */
T('5·eng31.push','5·eng31','kilovolts a metre','micronewtons','the field-push technique',
  q=>{ const n=pk([1,2,3,5,10].filter(n=>nice(qm(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is the field where a drop carrying '+p.n+' nanocoulomb'+(p.n===1?'':'s')+' of charge sits, and the push is the charge times the field, nanocoulombs times kilovolts a metre giving micronewtons: find the push in micronewtons',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r05eng31(qm(x,Q(p.n)),[[qd(x,Q(p.n)),'the field is divided by the charge'],[qa(x,Q(p.n)),'the charge is added to the field'],[qm(x,Q(1000*p.n)),'the kilovolts are turned into volts as well'],[x,'the charge is taken as one nanocoulomb']]));
/* field-push: a body's mass in milligrams to its weight in micronewtons, about 10 newtons a kilogram, so 10 micronewtons a milligram */
T('5·eng31.weight','5·eng31','milligrams','micronewtons','the field-push technique',
  q=>q.v.p>0&&qf(q.v)<=5000&&nice(qm(q.v,Q(10)))?{}:null,
  ()=>'that is the mass of a drop of paint or a grain of dust, and its weight is about 10 newtons a kilogram, which is about 10 micronewtons a milligram: find its weight in micronewtons, to set beside a field’s push',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>V_r05eng31(qm(x,Q(10)),[[x,'the milligrams are taken as micronewtons, the 10 left out'],[qd(x,Q(10)),'the mass is divided by 10'],[qm(x,Q(10000)),'the milligrams are taken as grams']]));
/* field-push: a push in micronewtons to its ratio over the weight of a body of m milligrams, about 10 micronewtons a milligram */
T('5·eng31.ratio','5·eng31','micronewtons','times','the field-push technique',
  q=>{ const m=pk([1,2,4,5,10].filter(m=>{ const v=qd(q.v,Q(10*m)); return nice(v); })); return m?{m}:null; },
  p=>'that is the push of a field on a drop of '+p.m+' milligram'+(p.m===1?'':'s')+', and a milligram weighs about 10 micronewtons: find how many times its weight the push is',
  (p,x)=>qd(x,Q(10*p.m)),
  (p,x)=>V_r05eng31(qd(x,Q(10*p.m)),[[qd(x,Q(p.m)),'the 10 micronewtons a milligram is left out'],[qd(x,Q(10)),'the weight of one milligram is used for the whole drop'],[qm(x,Q(10*p.m)),'the push is multiplied by the weight']]));
/* charged-spray: litres of paint the coat needs to litres bought, over the share that lands */
T('5·eng31.paint','5·eng31','litres','litres','the charged-spray technique',
  q=>{ const c=pk([[2,5],[4,5],[1,2],[3,5],[9,10],[3,4]].filter(([a,b])=>nice(qm(q.v,Q(b,a))))); return c?{s:Q(c[0],c[1])}:null; },
  p=>'that is the paint one coat leaves on the bars of a railing, and '+qs(p.s)+' of what the gun sprays lands; the paint bought is the paint needed over the share that lands: find it in litres',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r05eng31(qd(x,p.s),[[qm(x,p.s),'the paint needed is multiplied by the share'],[x,'all the spray is taken to land'],[qa(x,qm(x,qa(Q(1),qn(p.s)))),'the share that misses is added to the paint needed, not divided out']]));
/* charge-catch: the gas speed to the plate length a grain needs, speed × half gap ÷ drift */
T('5·eng31.plate','5·eng31','metres a second','metres','the charge-catch technique',
  q=>{ if(qf(q.v)>10) return null; const c=pk([[Q(3,20),'0.15',Q(1,20),'0.05'],[Q(1,10),'0.1',Q(1,20),'0.05'],[Q(1,5),'0.2',Q(1,10),'0.1'],[Q(3,20),'0.15',Q(1,10),'0.1'],[Q(1,10),'0.1',Q(1,40),'0.025']].filter(c=>nice(qm(q.v,qd(c[0],c[2]))))); return c?{h:c[0],hs:c[1],d:c[2],ds:c[3]}:null; },
  p=>'that is the speed of smoke passing between earthed plates '+p.hs+' m from a charging wire on each side, and the slowest grain that matters drifts sideways at '+p.ds+' m/s: find the length of plate it needs to be caught, in metres',
  (p,x)=>qm(x,qd(p.h,p.d)),
  (p,x)=>V_r05eng31(qm(x,qd(p.h,p.d)),[[qm(x,qd(qm(p.h,Q(2)),p.d)),'the whole gap is taken, not half'],[qd(p.h,p.d),'the drift time is given, not the length'],[qm(x,qd(p.d,p.h)),'the time is taken as drift over gap'],[qm(x,qm(p.h,p.d)),'the gap is multiplied by the drift']]));
//@src
S('5·eng31.s_plates','5·eng31','volts','the voltage across two plates',()=>{ const n=pk([20000,30000,40000,60000]), w=pk(WHO); return {v:Q(n),story:w+' sets up two flat metal plates at '+AT()+' with '+n.toLocaleString('en-US')+' volts across them.'}; });
S('5·eng31.s_coat','5·eng31','litres','paint for one coat',()=>{ const n=pk([1,2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' works out the paint one coat of a railing takes at '+AT()+': '+n+' litres.'}; });
