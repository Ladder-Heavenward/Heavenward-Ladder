/* 5·meas How Do You Measure Small Things in a Workshop? (measuring instruments, rung 5). Techniques: rule, tape, near-match, dial,
   screw, feeler. Numbers only from the page: a rule read to half a millimetre from its 10 mm line (47.5 − 10 = 37.5); a near-match scale
   of 10 divisions over 9 mm reads tenths (50 over 49 reads fiftieths); a micrometer screw advancing 0.5 mm a turn; the other start lines
   (5 and 20 mm) are made-up cases.
   No link: the tape technique is about where zero falls (the hook moves by its own thickness, so the reading does not change); the dial
   and the fiftieths scale and the thimble read hundredths and fiftieths, past the twelfths a number link may give; the feeler technique
   adds blade thicknesses in hundredths and fences a gap between two sizes. */
//@nl
const W_r05meas=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q>12||v.p>999||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* near-match: on a sliding scale of 10 divisions over 9 mm, the matching line n reads n tenths of a millimetre past the main line */
nl('5·meas.near',{cite:'the near-match technique',mk:()=>({}),
  say:(p,x,nm)=>'a near-match scale has 10 divisions spanning 9 mm, each short of a millimetre by a tenth, and its line '+nm+' lines up exactly with a main-scale line; give the part of a millimetre its zero has passed the main line, in mm',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=9?Q(n,10):null; },
  w:x=>{ const n=wh(x); return W_r05meas(Q(n,10),[['each line is taken as worth a ninth, the length of a division',Q(n,9)],['the matching line is read as whole millimetres',Q(n)],['the lines are counted from the far end of the sliding scale',Q(10-n,10)],['each line is taken as nine tenths, a whole division',Q(9*n,10)]]); },
  ln:(x,p,r)=>qs(x)+' × 1/10 mm = '+r});
sd('5·meas.lines','5·meas','matching lines on a near-match scale',()=>pick([1,2,3,4,5,6,7,8,9]));
//@st
const S_r05meas=(a,b)=>qa(a,qn(b)), F_r05meas=a=>a.p/a.q;
/* rule: a far-edge reading less the whole line set on the near edge, clear of the worn end */
T('5·meas.rule','5·meas','millimetres','millimetres','the rule technique',
  (q,c)=>{ if(!(q.v.q===1||q.v.q===2)) return null; const s=pk([10,10,20,5].filter(s=>F_r05meas(q.v)>2*s+1&&F_r05meas(q.v)<=1000)); return s?{s}:null; },
  p=>'that is a steel rule’s reading at the far edge of a piece, read square on to half a millimetre, with the rule’s '+p.s+' mm line, not its worn end, set on the near edge: find the piece’s length in millimetres',
  (p,x)=>S_r05meas(x,Q(p.s)),
  (p,x)=>[[x,'the reading is taken as if the rule started at its end'],[qa(x,Q(p.s)),'the start line is added instead of taken away'],[S_r05meas(x,Q(2*p.s)),'the start line is taken away twice']],{par:1});
/* screw: turns of a micrometer's thimble to millimetres, the screw advancing half a millimetre a turn */
T('5·meas.screw','5·meas','turns','millimetres','the screw technique',
  q=>{ const v=qm(q.v,Q(1,2)); return nice(v)&&F_r05meas(q.v)<=400?{}:null; },
  ()=>'a micrometer’s spindle is a screw that advances 0.5 mm for each turn of its thimble, and the thimble is turned that far: find how far the spindle moves in millimetres',
  (p,x)=>qm(x,Q(1,2)),
  (p,x)=>[[x,'each turn is taken as a whole millimetre'],[qm(x,Q(2)),'the half is turned over, so a turn is taken as 2 mm'],[qm(x,Q(1,100)),'the step for one thimble mark, 0.5 over 50, is used for each turn']]);
//@src
S('5·meas.s_edge','5·meas','millimetres','a rule reading at a far edge',()=>{ const c=pk([[95,2,'47.5'],[125,2,'62.5'],[84,1,'84'],[151,2,'75.5'],[150,1,'150']]), w=pk(WHO); return {v:Q(c[0],c[1]),story:w+' lays a steel rule along a brass strip at '+AT()+' and reads its far edge: '+c[2]+' mm.'}; });
S('5·meas.s_turns','5·meas','turns','turns of a micrometer thimble',()=>{ const n=pk([2,4,6,8,10,15,20]), w=pk(WHO); return {v:Q(n),story:w+' winds a micrometer’s thimble open at '+AT()+' by '+n+' turns.'}; });
