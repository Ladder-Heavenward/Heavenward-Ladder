/* 5·eng11 How Is a Thing Made Small to Carry and Large to Use? (engineering, rung 5). Techniques: fold, telescope, nest, cost.
   Numbers only from the page: ten slats of 20 cm, 200 cm open, a stack one slat long; four tubes of 1 m overlapping 10 cm at each of
   three joints, 370 cm open; cups 10 cm tall standing 1 cm higher nested, 10 + 9 × 1 = 19 cm; six boards of 50 by 50 by 1 cm; four
   hinges with 1 mm of play each, 4 mm in a row, 0.2 kg each. Other counts, overlaps and steps are stated cases.
   No link for the boxes taken apart: the volume ratio comes out near, not exact (125,000 over 15,000), and would need cubes as cases. */
//@st
const V_r05eng11=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r05eng11=(a,b)=>qa(a,qn(b));
/* fold: the open length of a thing hinged into n equal leaves to its folded length, one leaf */
T('5·eng11.fold','5·eng11','centimetres','centimetres','the fold technique',
  q=>{ const n=pk([2,3,4,5,6,8,10].filter(n=>nice(qd(q.v,Q(n)))&&qf(q.v)<=5000)); return n?{n}:null; },
  p=>'that is the open length of a thing hinged into '+p.n+' equal leaves; folded, the leaves lie in a stack one leaf long and '+p.n+' leaves thick: find the folded length in centimetres',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r05eng11(qd(x,Q(p.n)),[[qm(x,Q(p.n)),'the length is multiplied by the leaves instead of divided'],[qd(x,Q(p.n-1)),'the hinges are counted, not the leaves'],[x,'folding is taken to leave the length as it was, only thicker']]));
/* telescope: the length of each of n equal tubes to the pole's open length, less the overlap kept at each of the n − 1 joints */
T('5·eng11.scope','5·eng11','centimetres','centimetres','the telescope technique',
  (q,c)=>{ const m=pk([[3,10],[4,10],[5,10],[3,5],[4,5]].filter(([n,o])=>qf(q.v)>=3*o&&qf(q.v)<=5000&&q.v.q<=4)); return m?{n:m[0],o:m[1]}:null; },
  p=>'that is the length of each of '+p.n+' equal tubes of a telescoping pole, each sliding inside the next, and each of the '+(p.n-1)+' joints keeps '+p.o+' cm of overlap to stay stiff: find the pole’s open length in centimetres',
  (p,x)=>sub_r05eng11(qm(x,Q(p.n)),Q((p.n-1)*p.o)),
  (p,x)=>V_r05eng11(sub_r05eng11(qm(x,Q(p.n)),Q((p.n-1)*p.o)),[[qm(x,Q(p.n)),'the overlaps are forgotten'],[sub_r05eng11(qm(x,Q(p.n)),Q(p.n*p.o)),'an overlap is taken off for every tube, not every joint'],[sub_r05eng11(qm(x,Q(p.n)),Q(p.o)),'only one overlap is taken off']]));
/* nest: the height of one cup to the height of n nested cups, the first whole and each one after a step higher */
T('5·eng11.nest','5·eng11','centimetres','centimetres','the nest technique',
  (q,c)=>{ const m=pk([[5,1],[10,1],[20,1],[10,2],[6,2]].filter(([n,s])=>qf(q.v)>2*s&&qf(q.v)<=200&&q.v.q<=4)); return m?{n:m[0],s:m[1]}:null; },
  p=>'that is the height of one cup, and a cup set inside another stands '+p.s+' cm higher than the one below: find the height of a nested stack of '+p.n+' cups, in centimetres',
  (p,x)=>qa(x,Q((p.n-1)*p.s)),
  (p,x)=>V_r05eng11(qa(x,Q((p.n-1)*p.s)),[[qm(x,Q(p.n)),'the cups are stood one on another, not nested'],[qa(x,Q(p.n*p.s)),'the first cup is counted as a step too'],[Q((p.n-1)*p.s),'the first cup’s whole height is left out']]),{par:1});
/* cost: the play in each hinge along a row of n hinges to the wobble at the end, the plays added */
T('5·eng11.play','5·eng11','millimetres','millimetres','the cost technique',
  q=>{ const n=pk([2,3,4,5,6].filter(n=>nice(qm(q.v,Q(n)))&&qf(q.v)<=50)); return n?{n}:null; },
  p=>'that is the play in each of '+p.n+' hinges in a row along a folding table’s leg, and plays in a row add: find how far the top can wobble, in millimetres',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r05eng11(qm(x,Q(p.n)),[[x,'only one hinge’s play is counted'],[qd(x,Q(p.n)),'the play is shared among the hinges'],[qa(x,Q(p.n)),'the number of hinges is added to the play']]));
//@src
S('5·eng11.s_rule','5·eng11','centimetres','a folding thing, open',()=>{ const n=pk([120,180,200,240,300]), w=pk(WHO); return {v:Q(n),story:w+' opens out a folding rule at '+AT()+': it is '+n+' cm long.'}; });
S('5·eng11.s_cup','5·eng11','centimetres','a cup or a tube',()=>{ const [n,s,d]=pk([[8,'paper cup','tall'],[10,'paper cup','tall'],[12,'paper cup','tall'],[100,'tube of a gutter pole','long'],[50,'tube of a tent pole','long']]), w=pk(WHO); return {v:Q(n),story:w+' measures a '+s+' at '+AT()+': it is '+n+' cm '+d+'.'}; });
S('5·eng11.s_hinge','5·eng11','millimetres','play in a hinge',()=>{ const n=pk([1,2,3]), w=pk(WHO); return {v:Q(n),story:w+' rocks a hinge on a folding table at '+AT()+': it has '+n+' mm of play.'}; });
