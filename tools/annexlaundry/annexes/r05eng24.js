/* 5·eng24 How Does Reversing Cancel an Error? (engineering, rung 5). Techniques: error-split, reversal, twin, compensation, blend.
   Numbers only from the page: a scale showing 30 g empty reads 530 g, true 500 g; a level reading 3 marks and, turned, −1, the
   middle 1 and the error 2; a balance weighed on each pan, the middle of the two; a master of 20.00 mm read at 12.31 and a plate at
   12.37, 20.06 mm; steel 12 and brass 19 millionths a degree (made-up teaching values), 1.9 m of steel against 1.2 m of brass;
   five readings adding to 20.00 m, average 4.00; slips shrink by the square root of the count, a tenfold shrink taking a hundred.
   Other errors, gauge readings, lengths and counts are stated cases (gauge readings in tenths of a millimetre). Every technique
   linked; the level's marks are left to the balance, since a turned reading can fall below nothing. */
//@nl
const W3_r05eng24=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* blend: n readings that add to a sum give their average, the sum over n */
nl('5·eng24.blend',{cite:'the blend technique',mk:()=>({n:pick([2,4,5,8,10])}),
  say:(p,x,nm)=>'the '+p.n+' readings of the same length add to '+nm+'; give their average, in which the slips of both signs partly cancel',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,Q(p.n)); return r.q<=12?r:null; },
  w:(x,p)=>W3_r05eng24(qd(x,Q(p.n)),[['the sum is given as the average',x],['the sum is divided by one fewer than the readings',qd(x,Q(p.n-1))],['the sum is multiplied by the count',qm(x,Q(p.n))],['the sum is halved, as for a reading and its reversal',qd(x,Q(2))]]),
  ln:(x,p,r)=>'average = sum ÷ count = '+qs(x)+' ÷ '+p.n+' = '+r});
/* blend: slips shrink by the square root of the count, so a k-fold shrink takes k² readings */
nl('5·eng24.shrink',{cite:'the blend technique',mk:()=>({}),
  say:(p,x,nm)=>'averaging shrinks the slips by the square root of the number of readings; give how many readings make the slips '+nm+' times smaller',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=20?Q(k*k):null; },
  w:x=>{ const k=wh(x); return W3_r05eng24(Q(k*k),[['the slips are taken to shrink by the count itself',Q(k)],['the shrink is doubled, not squared',Q(2*k)],['the shrink is cubed',Q(k*k*k)],['one reading too few is taken, the square less one',Q(k*k-1)]]); },
  ln:(x,p,r)=>'readings = shrink² = '+qs(x)+' × '+qs(x)+' = '+r});
sd('5·eng24.counts','5·eng24','sums of readings and shrinks wanted',()=>pick([2,3,4,5,10,12,20,40]));
//@st
const V_r05eng24=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>12||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r05eng24=(a,b)=>qa(a,qn(b)), d1_r05eng24=n=>(n/10).toFixed(1);
/* error-split: a scale's reading to the true weight, a known steady error taken off */
T('5·eng24.zero','5·eng24','grams','grams','the error-split technique',
  q=>{ const e=pk([10,20,30,50].filter(e=>qf(q.v)>2*e&&qf(q.v)<=50000)); return e?{e}:null; },
  p=>'that is what a kitchen scale shows with a load on it, and with nothing on it the same scale shows '+p.e+' grams, a steady error the same every time: find the load’s true weight, in grams',
  (p,x)=>sub_r05eng24(x,Q(p.e)),
  (p,x)=>V_r05eng24(sub_r05eng24(x,Q(p.e)),[[qa(x,Q(p.e)),'the steady error is added instead of taken off'],[x,'the reading is taken as true'],[sub_r05eng24(x,Q(2*p.e)),'the error is taken off twice'],[Q(p.e),'the error is given, not the true weight']]),{par:1});
/* reversal: a balance whose left pan reads high, weighed on the left and then on the right; the middle is the true weight */
T('5·eng24.balance','5·eng24','grams','grams','the reversal technique',
  q=>{ const d=pk([2,4,6,10].filter(d=>qf(q.v)>2*d&&qf(q.v)<=50000)); return d?{d}:null; },
  p=>'that is what a thing weighs on the left pan of a balance whose left pan is a little heavy; set on the right pan it weighs '+p.d+' grams less: find its true weight, the middle of the two readings, in grams',
  (p,x)=>sub_r05eng24(x,Q(p.d,2)),
  (p,x)=>V_r05eng24(sub_r05eng24(x,Q(p.d,2)),[[sub_r05eng24(x,Q(p.d)),'the turned reading is taken as true'],[x,'the first reading is taken as true'],[Q(p.d,2),'half the difference, the balance’s own error, is given'],[qa(x,Q(p.d,2)),'half the difference is added to the first reading']]),{par:1});
/* twin: a master block's true thickness to a plate's, read beside it on the same gauge, only the difference of the readings counting */
T('5·eng24.twin','5·eng24','millimetres','millimetres','the twin technique',
  q=>{ const m=pk([[123,125],[85,82],[100,103],[64,60],[200,206],[47,48]].filter(([a,b])=>qf(q.v)>2&&qf(q.v)<=500&&nice(qa(q.v,Q(b-a,10))))); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is the true thickness of a master block; a gauge whose stand grows as the room warms reads the master at '+d1_r05eng24(p.a)+' mm and then a plate of the same steel at '+d1_r05eng24(p.b)+' mm: find the plate’s true thickness, in millimetres',
  (p,x)=>qa(x,Q(p.b-p.a,10)),
  (p,x)=>V_r05eng24(qa(x,Q(p.b-p.a,10)),[[Q(p.b,10),'the plate’s reading is taken as its thickness, the stand’s growth and all'],[sub_r05eng24(x,Q(p.b-p.a,10)),'the difference is taken the wrong way round'],[Q(Math.abs(p.b-p.a),10),'the difference of the readings is given as the thickness'],[qa(x,Q(p.b,10)),'the plate’s whole reading is added to the master']]),{par:1});
/* compensation: one metal's length to the other's whose growth is equal and opposite, length × share equal */
T('5·eng24.comp','5·eng24','metres','metres','the compensation technique',
  (q,c)=>{ const m=pk([['brass','steel',Q(19,12)],['steel','brass',Q(12,19)]].filter(z=>qf(q.v)<=50&&nice(qm(q.v,z[2])))); return m?{a:m[0],b:m[1],k:m[2]}:null; },
  p=>'that is the length of the '+p.a+' rods of a gridiron pendulum, steel growing 12 and brass 19 millionths of its length a degree, and the bob stays put when the two growths are equal: find the length of the '+p.b+' rods, in metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r05eng24(qm(x,p.k),[[qd(x,p.k),'the shares are put the wrong way up'],[x,'equal lengths of the two metals are taken to cancel'],[qm(x,Q(7,12)),'the difference of the shares is used'],[qm(x,Q(7,19)),'the difference of the shares over the larger is used'],[qm(x,Q(31,12)),'the sum of the shares over steel’s share is used'],[qm(x,Q(31,19)),'the sum of the shares over brass’s share is used']]));
//@src
S('5·eng24.s_scale','5·eng24','grams','a reading on a kitchen scale',()=>{ const n=pk([230,330,530,780,1030]), w=pk(WHO); return {v:Q(n),story:w+' pours flour on a kitchen scale at '+AT()+': it shows '+n.toLocaleString('en-US')+' grams.'}; });
S('5·eng24.s_rods','5·eng24','metres','brass rods for a pendulum',()=>{ const [v,s]=pk([[Q(6,5),'1.2'],[Q(12,5),'2.4'],[Q(3,5),'0.6'],[Q(12,1),'12']]), w=pk(WHO); return {v,story:w+' cuts brass rods for a pendulum at '+AT()+': each is '+s+' metres long.'}; });
