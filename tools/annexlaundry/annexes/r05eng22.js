/* 5·eng22 How Do Parts Nest and Telescope? (engineering, rung 5). Techniques: nest, step-together, overlap, hollow.
   Numbers only from the page: bins 40 cm tall, walls 0.4 cm thick leaning out 4 cm, step 0.4 × 40 ÷ 4 = 4 cm, lean 8 cm step 2 cm;
   three tubes of 2 m, overlaps 0.3 m, open 5.4 m, the top rising twice as fast as the first stage; a gap of 1 mm, 1000 mm beyond the
   joint, overlap 50 mm wander 20 mm, 100 mm wander 10 mm; a coil 30 mm and a plate 20 mm, 50 ÷ 30 = 5/3. Other heights, leans,
   stages, gaps and lengths are stated cases. Every technique linked; a nest's whole height and a telescope's open length are
   5·eng11's links already, so this page's links take the step, the speed, the wander and the hollow. */
//@nl
const W3_r05eng22=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* hollow: a part set after a hollow coil goes inside it, and the unit is as long as the coil, not the sum */
nl('5·eng22.hollow',{cite:'the hollow technique',mk:()=>({C:pick([24,30,36,40,60])}),
  say:(p,x,nm)=>'a part '+nm+' mm long sits after a hollow coil '+p.C+' mm long and fits inside it; set inside the coil, give how many times shorter the unit becomes',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(p.C),x)) return null; const r=qd(qa(Q(p.C),x),Q(p.C)); return r.q<=12?r:null; },
  w:(x,p)=>W3_r05eng22(qd(qa(Q(p.C),x),Q(p.C)),[['the ratio is turned over, the coil over the sum',qd(Q(p.C),qa(Q(p.C),x))],['the sum is divided by the part, not by the coil',qd(qa(Q(p.C),x),x)],['the coil is divided by the part',qd(Q(p.C),x)],['nesting is taken to halve the length whatever the parts',Q(2)]]),
  ln:(x,p,r)=>'(coil + part) ÷ coil = ('+p.C+' + '+qs(x)+') ÷ '+p.C+' = '+r});
sd('5·eng22.parts','5·eng22','lengths of parts that sit after a hollow coil, in mm',()=>pick([6,10,12,15,18,20,24,30]));
//@st
const V_r05eng22=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>12||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* nest: a wall's thickness to the step of a nest, thickness × height ÷ lean */
T('5·eng22.step','5·eng22','millimetres','millimetres','the nest technique',
  q=>{ const m=pk([[400,40],[400,80],[300,30],[300,50],[500,100],[600,60]].filter(([H,L])=>qf(q.v)<=20&&nice(qm(q.v,Q(H,L))))); return m?{H:m[0],L:m[1]}:null; },
  p=>'that is the thickness of the walls of a bin '+p.H+' mm tall whose walls lean out '+p.L+' mm over that height, so a bin set inside another rises until its outside has grown by one wall: find the step, how much higher each added bin stands, in millimetres',
  (p,x)=>qm(x,Q(p.H,p.L)),
  (p,x)=>V_r05eng22(qm(x,Q(p.H,p.L)),[[qm(x,Q(p.L,p.H)),'the proportion is turned over, lean over height'],[x,'the step is taken as one wall’s thickness'],[Q(p.H,p.L),'the wall’s thickness is left out'],[qm(x,Q(p.H,2*p.L)),'the lean is counted on both walls, so the step is halved']]));
/* step-together: the first stage's speed to the last stage's, the stages moving in step, k moving stages */
T('5·eng22.together','5·eng22','metres a second','metres a second','the step-together technique',
  q=>{ const k=pk([2,3,4].filter(k=>qf(q.v)<=50&&nice(qm(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the speed at which the first moving stage of a telescoping mast slides out, and the mast has '+p.k+' moving stages driven in step, each sliding the same distance out of the one below at once: find the speed of the top stage, in metres a second',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r05eng22(qm(x,Q(p.k)),[[x,'all the stages are taken to move as fast as the first'],[qm(x,Q(p.k+1)),'the fixed outer tube is counted as a moving stage'],[qd(x,Q(p.k)),'the speed is shared among the stages'],[qm(x,Q(p.k*p.k)),'the stages are taken to multiply on each other']]));
/* overlap: the gap at a sliding joint to the wander of the far end, gap × length beyond ÷ overlap */
T('5·eng22.overlap','5·eng22','millimetres','millimetres','the overlap technique',
  q=>{ const m=pk([[1000,50],[1000,100],[500,50],[800,100],[600,200],[1200,300]].filter(([B,O])=>qf(q.v)<=5&&nice(qm(q.v,Q(B,O))))); return m?{B:m[0],O:m[1]}:null; },
  p=>'that is the gap between a tube and the one around it, so across an overlap of '+p.O+' mm the inner tube can lean by the gap: find how far its far end, '+p.B+' mm beyond the joint, can wander, in millimetres',
  (p,x)=>qm(x,Q(p.B,p.O)),
  (p,x)=>V_r05eng22(qm(x,Q(p.B,p.O)),[[x,'the gap is taken as the wander'],[qm(x,Q(p.O,p.B)),'the proportion is turned over, overlap over length'],[qm(x,Q(p.B,2*p.O)),'the lean is shared between the two ends of the overlap'],[qm(x,Q(p.B+p.O,p.O)),'the overlap is counted in the length beyond the joint']]));
//@src
S('5·eng22.s_wall','5·eng22','millimetres','the wall of a bin',()=>{ const n=pk([2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' measures the wall of a plastic bin at '+AT()+': it is '+n+' mm thick.'}; });
S('5·eng22.s_mast','5·eng22','metres a second','the drive of a mast',()=>{ const [v,s]=pk([[Q(1,10),'0.1'],[Q(1,5),'0.2'],[Q(1,4),'0.25'],[Q(1,2),'0.5']]), w=pk(WHO); return {v,story:w+' times the first stage of a telescoping mast at '+AT()+': it slides out at '+s+' metres a second.'}; });
