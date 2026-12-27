/* 8·meas How Close Is Close Enough? (measuring instruments, rung 8). Techniques: tolerance (n ± d), tolerances-add (stack-up),
   guard-band, measure-twice, fit. Numbers only from the page: 1 μm = 0.001 mm; 20 H7 hole 20.000 to 20.021 mm, g6 shaft 19.980 to
   19.993 mm, so the shaft is 7 to 20 μm under 20 mm; five spacers of ±0.05 mm stack to ±0.25 mm; a dial caliper reads within about
   0.02 mm (20 μm), a micrometer within about 0.002 mm (2 μm); two readings agree within 2e. Other tolerances are made-up cases.
   Stations in micrometres (an existing unit), with one magnitude step from millimetres.
   No link of its own for n ± d as an interval: its width, 2d, is the same doubling as the measure-twice link. */
//@st
const V3_r08meas=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* tolerances-add: k parts stacked, each within x μm, stack within kx μm */
T('8·meas.pileup','8·meas','micrometres','micrometres','the tolerances-add technique',
  q=>{ const k=pk([2,3,4,5,6].filter(k=>q.v.p>0&&qf(qm(q.v,Q(k)))<=5000&&nice(qm(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the tolerance of one spacer, and '+p.k+' such spacers are packed end to end on one shaft; the tolerance of a sum is the sum of the tolerances: find the stack’s tolerance in micrometres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V3_r08meas(qm(x,Q(p.k)),[[x,'the stack is taken to keep one spacer’s tolerance'],[qa(x,Q(p.k)),'the count of spacers is added, not multiplied'],[qd(x,Q(p.k)),'the tolerance is shared out among the spacers'],[qm(x,Q(2*p.k)),'each spacer’s tolerance is counted at both its ends']]));
/* guard-band: a reading proves the part good only within d − e of the nominal size */
T('8·meas.trustband','8·meas','micrometres','micrometres','the guard-band technique',
  (q,c)=>{ const e=pk([2,20].filter(e=>qf(q.v)>e&&qf(q.v)<=2000)); return e?{e}:null; },
  p=>'that is the tolerance of a part about its nominal size, checked with '+(p.e===2?'a micrometer':'a dial caliper')+' that reads within '+p.e+' micrometres of the true size; a reading proves the part good only inside the tolerance less the tool’s error: find that band each side, in micrometres',
  (p,x)=>qa(x,Q(-p.e)),
  (p,x)=>V3_r08meas(qa(x,Q(-p.e)),[[qa(x,Q(p.e)),'the tool’s error is added to the tolerance'],[x,'the tool’s error is ignored, so any reading in tolerance passes'],[qa(x,Q(-2*p.e)),'the tool’s error is taken off twice'],[Q(p.e),'the tool’s error is given as the band']]),{par:1});
/* measure-twice: two readings of one part, each within e of the truth, lie within 2e of each other */
T('8·meas.tworead','8·meas','micrometres','micrometres','the measure-twice technique',
  q=>q.v.p>0&&qf(q.v)<=20000&&nice(qm(q.v,Q(2)))?{}:null,
  ()=>'that is how close a tool reads to the true size; two readings of one part may each be off that far, on opposite sides: find the most they can differ before one of them must be wrong, in micrometres',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>[[x,'two good readings are taken to agree within one tool error'],[qm(x,Q(4)),'each reading’s error is doubled before they are added'],[qd(x,Q(2)),'the error is shared between the two readings']]);
/* fit: the most gap is the largest hole less the smallest shaft; hole from the nominal size up, g6 shaft 7 to 20 μm under it */
T('8·meas.mostgap','8·meas','micrometres','micrometres','the fit technique',
  (q,c)=>q.v.p>0&&qf(q.v)<=200&&nice(q.v)?{lo:7,hi:20}:null,
  p=>'that is how far over its nominal size the largest good hole may be, the smallest being the nominal size itself; a shaft for it is made '+p.lo+' to '+p.hi+' micrometres under the nominal size: find the most gap, in micrometres',
  (p,x)=>qa(x,Q(p.hi)),
  (p,x)=>V3_r08meas(qa(x,Q(p.hi)),[[qa(x,Q(p.lo)),'the largest shaft is set against the largest hole'],[Q(p.lo),'the least gap, smallest hole less largest shaft, is given'],[qa(x,Q(p.hi-p.lo)),'the shaft’s own tolerance is added, not its smallest size'],[qa(x,Q(-p.hi)),'the shaft is taken as over the nominal size']]),{par:1});
/* tolerance: millimetres to micrometres, a thousand to the millimetre */
T('8·meas.tothou','8·meas','millimetres','micrometres','the tolerance technique',
  q=>q.v.p>0&&qf(q.v)<=50&&nice(qm(q.v,Q(1000)))?{}:null,
  ()=>'that is a size in millimetres, and machinists count in thousandths of a millimetre, micrometres: find it in micrometres',
  (p,x)=>qm(x,Q(1000)),
  (p,x)=>V3_r08meas(qm(x,Q(1000)),[[qm(x,Q(100)),'a micrometre is taken as a hundredth of a millimetre'],[qd(x,Q(1000)),'the millimetres are divided by a thousand'],[qm(x,Q(10)),'a micrometre is taken as a tenth of a millimetre']]));
//@src
S('8·meas.s_draw','8·meas','micrometres','a tolerance off a drawing',()=>{ const n=pk([5,10,13,20,21,25,50]), w=pk(WHO); return {v:Q(n),story:w+' reads the tolerance off a drawing at '+AT()+': plus or minus '+n+' micrometres.'}; });
