/* 8·eng10 How Much Margin Should a Design Keep? (design methods, rung 8). Techniques: factor, worst-stretch, reserve, margin-size.
   Numbers only from the page: s ≥ 2 × 200 = 400 N; a rope failing at 6000 N rated 6000 ÷ 5 = 1200 N; 600 litres over 600 minutes,
   50 litres in the worst 10 minutes, a gutter carrying 4 litres a minute; B − 2 ≥ 2 × 3 kWh; s ≥ 2 × (100 + 10) and 2 × (100 + 50).
   Other factors, windows, gaps and spreads are stated cases.
   All techniques linked. */
//@st
const V_r08eng10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999*v.q||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* factor: the largest expected load to the strength a part must have, or a failing strength to its working rating */
T('8·eng10.factor','8·eng10','newtons','newtons','the factor technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; const d=pk(['need','rate']); const f=pk([Q(2),Q(3),Q(5),Q(3,2),Q(4)].filter(f=>nice(d==='need'?qm(q.v,f):qd(q.v,f)))); return f?{f,d}:null; },
  p=>p.d==='need'?'that is the largest load a bracket is expected to carry, and it is to bear '+qs(p.f)+' times its largest load before it fails: find the strength it must have, in newtons'
    :'that is the pull at which a rope fails, and its factor of margin is '+qs(p.f)+'; a part that fails at s is rated for use up to s divided by the factor: find its working rating, in newtons',
  (p,x)=>p.d==='need'?qm(x,p.f):qd(x,p.f),
  (p,x)=>V_r08eng10(p.d==='need'?qm(x,p.f):qd(x,p.f),[[p.d==='need'?qd(x,p.f):qm(x,p.f),p.d==='need'?'the load is divided by the factor, as for a rating':'the failing pull is multiplied by the factor, as for a strength needed'],[x,p.d==='need'?'the strength is made just equal to the load':'the rope is used up to its failing pull'],[qa(x,p.f),'the factor is added, not multiplied'],[p.d==='need'?qm(x,qa(p.f,Q(1))):qd(x,qa(p.f,Q(1))),'one is added to the factor']]));
/* worst-stretch: the most litres in the worst window to the rate that judges harm, litres over the window's minutes */
T('8·eng10.window','8·eng10','litres','litres a minute','the worst-stretch technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>5000) return null; const m=pk([5,10,15,20,30].filter(m=>nice(qd(q.v,Q(m))))); return m?{m}:null; },
  p=>'that is the most rain that ran off a roof in any '+p.m+' minutes of a wet day, the window a gutter can soak up; harm is judged by the most load in any window of that length over its minutes: find the rate the gutter must carry, in litres a minute',
  (p,x)=>qd(x,Q(p.m)),
  (p,x)=>V_r08eng10(qd(x,Q(p.m)),[[x,'the litres in the window are read as a rate'],[qm(x,Q(p.m)),'the litres are multiplied by the minutes'],[qd(x,Q(60)),'the window is taken as an hour'],[qd(x,Q(2*p.m)),'the window is counted twice']]));
/* reserve: a day's use to the battery that outlasts the longest gap, the use times the gap plus the least level kept */
T('8·eng10.reserve','8·eng10','kilowatt-hours','kilowatt-hours','the reserve technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; return {G:pk([2,3,4,5]),m:pk([1,2,3])}; },
  p=>'that is what a cabin uses in a day; the longest run of dull days with no sun is '+p.G+', and the battery must never be drained below '+p.m+' kilowatt-hours to stay healthy: find the least battery that sees the cabin through, in kilowatt-hours',
  (p,x)=>qa(qm(x,Q(p.G)),Q(p.m)),
  (p,x)=>V_r08eng10(qa(qm(x,Q(p.G)),Q(p.m)),[[qm(x,Q(p.G)),'the level kept in it is forgotten'],[qa(qm(x,Q(p.G)),qn(Q(p.m))),'the level kept is taken off, not added'],[qm(qa(x,Q(p.m)),Q(p.G)),'the level kept is added for each day'],[qa(x,Q(p.m)),'one day’s use is covered, not the longest gap']]),{par:1});
/* margin-size: the middle of a load's band to the strength needed, the factor times the middle plus the spread */
T('8·eng10.spread','8·eng10','newtons','newtons','the margin-size technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; const o=pk([].concat(...[10,20,50,30].map(h=>[Q(2),Q(3),Q(3,2)].map(f=>[h,f]))).filter(([h,f])=>qf(q.v)>h&&nice(qm(qa(q.v,Q(h)),f)))); return o?{h:o[0],f:o[1]}:null; },
  p=>'that is the middle of the band a hook’s load may fall in, and the load may be up to '+p.h+' newtons either side of it; the hook is to bear '+qs(p.f)+' times the worst load: find the strength it needs, in newtons',
  (p,x)=>qm(qa(x,Q(p.h)),p.f),
  (p,x)=>V_r08eng10(qm(qa(x,Q(p.h)),p.f),[[qm(x,p.f),'the factor is put on the middle load, the spread left out'],[qa(qm(x,p.f),Q(p.h)),'the spread is added after the factor'],[qa(x,Q(p.h)),'the factor is forgotten'],[qm(qa(x,Q(-p.h)),p.f),'the spread is taken off, as if the least load decided']]),{par:1});
//@src
S('8·eng10.s_books','8·eng10','newtons','books on a shelf',()=>{ const n=pk([100,150,200,250,300]), w=pk(WHO); return {v:Q(n),story:w+' weighs the books for a new shelf at '+AT()+': they press down with '+n+' newtons.'}; });
S('8·eng10.s_use','8·eng10','kilowatt-hours','a cabin’s daily use',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' reads the meter of a cabin off the grid at '+AT()+': it uses '+n+' kilowatt-hours a day.'}; });
