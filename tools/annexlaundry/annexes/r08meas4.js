/* 8·meas4 Who Says How Long a Metre Is? (measuring instruments, rung 8). Techniques: base-unit, atomic-clock, fringe-count,
   traceability, certificate. Numbers only from the page: a year about 3.2 × 10⁷ seconds; a good beam clock good to 5 parts in
   10¹³ (16 μs a year), a fountain to 1 part in 10¹⁶ (3.2 ns a year); a fringe is half a wavelength of movement; air shortens the
   wavelength by about 27 parts in 100,000 (25 mm: 0.00675 mm, 6,750 nm); a chain of doubts added worst case, the micrometer adding its own
   2 μm. A comparator adding 1 μm is a made-up case, said as such.
   No link: the base-unit technique rewrites a unit as kilograms, metres and seconds, not an amount (kilopascals to pascals would
   need a unit the web lacks, with no way out); the certificate technique adds the nearest correction to a reading, the same
   adding move as the traceability link, and its corrections (0.001 mm) are not small rationals in either unit. */
//@st
const V3_r08meas4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* atomic-clock: years of running to the most a clock may slip, in nanoseconds */
T('8·meas4.slip','8·meas4','years','nanoseconds','the atomic-clock technique',
  (q,c)=>{ const m=pk([['beam',Q(16000)],['fountain',Q(16,5)]].filter(m=>q.v.p>0&&nice(qm(q.v,m[1]))&&qf(qm(q.v,m[1]))*10<=99999)); return m?{c:m[0],k:m[1]}:null; },
  p=>'that is how long '+(p.c==='beam'?'a good caesium beam clock runs, steady to 5 parts in 10¹³':'a caesium fountain clock runs, steady to 1 part in 10¹⁶')+', a year being about 3.2 × 10⁷ seconds: find the most it may slip, in nanoseconds',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r08meas4(qm(x,p.k),[[qd(qm(x,p.k),Q(10)),'a power of ten is lost in the product'],[qm(qm(x,p.k),Q(10)),'a power of ten is gained in the product'],[p.c==='beam'?qd(qm(x,p.k),Q(1000)):qm(qm(x,p.k),Q(1000)),p.c==='beam'?'the slip is left in microseconds':'the slip is given in picoseconds'],[qd(qm(x,p.k),Q(2)),'the slip is halved, as if it were shared between running fast and running slow']]));
/* fringe-count: one fringe is half a wavelength of mirror movement */
T('8·meas4.fringe','8·meas4','nanometres','nanometres','the fringe-count technique',
  q=>q.v.p>0&&qf(q.v)<=20000&&nice(qd(q.v,Q(2)))?{}:null,
  ()=>'that is the wavelength of the light in an interferometer, split to a fixed mirror and a moving one and joined again; the light goes there and back, so one fringe is half a wavelength of movement: find the mirror’s movement for one fringe, in nanometres',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>[[x,'one fringe is taken as one wavelength'],[qd(x,Q(4)),'the there-and-back is halved twice'],[qm(x,Q(2)),'the there-and-back is doubled, not halved']]);
/* fringe-count: counting with the empty-space wavelength makes a length long by 27 parts in 100,000: 270 nm for each millimetre */
T('8·meas4.airerr','8·meas4','millimetres','nanometres','the fringe-count technique',
  q=>q.v.p>0&&qf(q.v)<=370&&nice(qm(q.v,Q(270)))?{}:null,
  ()=>'that is a gauge block’s length measured by counting fringes; air shortens the wavelength by about 27 parts in 100,000, so a count made with the empty-space wavelength gives a length long by that share: find the error, in nanometres',
  (p,x)=>qm(x,Q(270)),
  (p,x)=>V3_r08meas4(qm(x,Q(270)),[[qm(x,Q(2700)),'a power of ten too few in the share'],[qm(x,Q(27)),'a power of ten too many in the share'],[qm(x,Q(540)),'the share is doubled for the light going there and back'],[qm(x,Q(135)),'the share is halved for the light going there and back']]));
/* traceability: each comparison adds its own doubt to the doubt above it, worst case */
T('8·meas4.chain','8·meas4','micrometres','micrometres','the traceability technique',
  (q,c)=>q.v.p>0&&qf(q.v)<=500&&nice(q.v)?{c:pk([2,2,1])}:null,
  p=>'that is the doubt of the standard a tool is compared with; '+(p.c===2?'the tool is a micrometer, whose own error adds 2 micrometres':'the comparator, a made-up case, adds 1 micrometre of its own')+', and doubts are added worst case down the chain: find the tool’s doubt, in micrometres',
  (p,x)=>qa(x,Q(p.c)),
  (p,x)=>V3_r08meas4(qa(x,Q(p.c)),[[x,'the comparison is taken as free of doubt'],[Q(p.c),'the doubt above is forgotten'],[qa(x,Q(2*p.c)),'the link’s own doubt is counted twice'],[qm(x,Q(p.c)),'the doubts are multiplied, not added']]),{par:1});
//@src
S('8·meas4.s_clock','8·meas4','years','a clock left running',()=>{ const n=pk([1,2,3,5,10]), w=pk(WHO); return {v:Q(n),story:w+' leaves a caesium clock at '+AT()+' running untouched for '+n+(n===1?' year.':' years.')}; });
S('8·meas4.s_block','8·meas4','millimetres','a gauge block',()=>{ const n=pk([10,20,25,50,75,100]), w=pk(WHO); return {v:Q(n),story:w+' sends a gauge block from '+AT()+' to be measured with light: it is marked '+n+' mm.'}; });
