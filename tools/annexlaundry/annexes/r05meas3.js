/* 5·meas3 How Does a Balance Weigh? (measuring instruments, rung 5). Techniques: equal-arm, weight-set, steelyard, spring, platform.
   Numbers only from the page: 5 divisions of the pointer to the milligram (2.6 ÷ 5 = 0.52 mg; 4 divisions is a made-up case); a box of
   500, 200, 200, 100, 50, 20, 20, 10, 5, 2, 2, 1 g, pieces 5, 2, 2, 1 in each tenfold step (368 takes seven pieces); a steelyard with
   the sack 4 cm from the pivot and a 0.5 kg poise, 8 cm a kilogram from an empty zero at 1.5 cm, or 4 cm a kilogram from the second
   pivot 2 cm from the hook (its zero at 1 cm is a made-up case); a spring stretching 6 mm a kilogram, reading 9.8 for a true 10 (the
   other misreadings are made-up cases); levers of 1/10, 1/20, 1/20 multiplying to 1/4000; a lorry 26,400 kg in, 9,800 kg out (the other tares are made-up cases).
   All techniques linked. */
//@nl
const W_r05meas3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* equal-arm: the shift of the rest point in divisions, over the divisions one milligram moves it */
nl('5·meas3.rest',{cite:'the equal-arm technique',mk:()=>({d:pick([5,5,4])}),
  say:(p,x,nm)=>'on an equal-arm balance a 1 mg weight moves the rest point '+p.d+' divisions, and the loaded rest point lies '+nm+(x&&x.p===1&&x.q===1?' division':' divisions')+' from the empty one; give the milligrams the load is over the weights on the other pan',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=60?Q(n,p.d):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05meas3(Q(n,p.d),[['the divisions are multiplied by '+p.d+' instead of divided',n*p.d],['each division is taken as a milligram',n],['each division is taken as a tenth of a milligram',Q(n,10)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.d+' = '+r});
/* weight-set: pieces of 5, 2, 2 and 1 in each tenfold step; a digit takes 0,1,1,2,2,1,2,2,3,3 pieces */
const P_r05meas3=[0,1,1,2,2,1,2,2,3,3];
nl('5·meas3.pieces',{cite:'the weight-set technique',mk:()=>({}),
  say:(p,x,nm)=>'a box of weights holds pieces of 5, 2, 2 and 1 in each tenfold step, 500 g down to 1 g, and a load of '+nm+' grams is put together on the pan, largest piece first; give how many pieces go on',
  f:x=>{ const n=wh(x); return n!==null&&n>=11&&n<=999?Q(String(n).split('').reduce((s,d)=>s+P_r05meas3[+d],0)):null; },
  w:x=>{ const n=wh(x), ds=String(n).split('').map(Number), r=ds.reduce((s,d)=>s+P_r05meas3[d],0); return W_r05meas3(Q(r),[['one piece is taken for each digit',ds.filter(d=>d>0).length],['the digits are added, as if every piece were a 1',ds.reduce((s,d)=>s+d,0)],['each 4 and 9 is taken to need one more piece, the second 2 forgotten',r+ds.filter(d=>d===4||d===9).length],['each 3 and 8 is taken to need one more piece, the 1 made of other pieces',r+ds.filter(d=>d===3||d===8).length]]); },
  ln:(x,p,r)=>String(wh(x)).split('').map(d=>d+' takes '+P_r05meas3[+d]).join(', ')+': '+r});
sd('5·meas3.counts','5·meas3','loads in grams and shifts in divisions',()=>pick([pick([368,123,479,250,999,85,64]),pick([2,3,5,10,13,20])]));
//@st
const S_r05meas3=(a,b)=>qa(a,qn(b)), F_r05meas3=a=>a.p/a.q;
/* steelyard: kilograms of load to centimetres of the poise from the pivot, d = zero + (arm ÷ poise) × load */
T('5·meas3.yard','5·meas3','kilograms','centimetres','the steelyard technique',
  (q,c)=>{ const m=pk([[4,Q(3,2)],[4,Q(3,2)],[2,Q(1)]].filter(([a,z])=>F_r05meas3(q.v)>0&&F_r05meas3(q.v)<=(a===4?15:30)&&nice(qa(qm(q.v,Q(2*a)),z)))); return m?{a:m[0],z:m[1]}:null; },
  p=>'that is the weight of a sack hung '+p.a+' cm from a steelyard’s pivot, balanced by a poise of 0.5 kg sliding on the long arm; the empty bar floats level with the poise '+(p.z.q===2?'1.5':qs(p.z))+' cm out: find in centimetres how far out the poise sits',
  (p,x)=>qa(qm(x,Q(2*p.a)),p.z),
  (p,x)=>[[qm(x,Q(2*p.a)),'the empty zero is left out'],[qa(qd(x,Q(2*p.a)),p.z),'the arm and the poise are taken the wrong way up'],[qa(qm(x,Q(p.a)),p.z),'the poise’s weight is left out']]);
/* spring: kilograms hung to millimetres of stretch, in proportion */
T('5·meas3.stretch','5·meas3','kilograms','millimetres','the spring technique',
  q=>{ const k=pk([6,6,5].filter(k=>nice(qm(q.v,Q(k)))&&F_r05meas3(q.v)<=50)); return k?{k}:null; },
  p=>'a hanging spring scale’s spring stretches '+p.k+' mm for each kilogram of load, in proportion while it is not pushed too far, and that load is hung on it: find the stretch in millimetres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>[[qd(x,Q(p.k)),'the load is divided by the stretch a kilogram'],[qa(x,Q(p.k)),'the stretch a kilogram is added'],[x,'each kilogram is taken as one millimetre']]);
/* spring: a reading to the true load, scaling by the known weight over what the scale read for it */
T('5·meas3.span','5·meas3','kilograms','kilograms','the spring technique',
  (q,c)=>{ const m=pk([[Q(49,5),10],[Q(8),10],[Q(9),10],[Q(12),10]].filter(([r,t])=>{ const v=qd(qm(q.v,Q(t)),r); return nice(v)&&F_r05meas3(q.v)<=60; })); return m?{r:m[0],t:m[1]}:null; },
  p=>'that is a spring scale’s reading, and a known '+p.t+' kg weight hung where it is used read '+(p.r.q===5?'9.8':qs(p.r))+' kg on it: find the true load in kilograms',
  (p,x)=>qd(qm(x,Q(p.t)),p.r),
  (p,x)=>[[qd(qm(x,p.r),Q(p.t)),'the correction is turned upside down'],[x,'the reading is taken as true'],[S_r05meas3(qa(x,Q(p.t)),p.r),'the error at the known weight is added as a fixed amount']]);
/* platform: kilograms on the deck to kilograms of pull at the beam, the levers' shares multiplying */
T('5·meas3.levers','5·meas3','kilograms','kilograms','the platform technique',
  q=>{ const m=pk([[10,20,20],[10,10,20],[5,10,10]].filter(([a,b,c])=>nice(qd(q.v,Q(a*b*c)))&&F_r05meas3(q.v)>=a*b*c/4)); return m?{a:m[0],b:m[1],c:m[2]}:null; },
  p=>'that is the load on the deck of a platform scale whose chain of levers passes on shares of 1/'+p.a+', 1/'+p.b+' and 1/'+p.c+' in turn: find the pull reaching the beam in kilograms',
  (p,x)=>qd(x,Q(p.a*p.b*p.c)),
  (p,x)=>[[qm(x,qa(qa(Q(1,p.a),Q(1,p.b)),Q(1,p.c))),'the shares are added, not multiplied'],[qd(x,Q(p.a)),'only the first lever’s share is used'],[qd(x,Q(p.a*p.b)),'the last lever is left out']]);
/* platform: the gross reading less the tare is the net load */
T('5·meas3.net','5·meas3','kilograms','kilograms','the platform technique',
  (q,c)=>{ if(q.v.q!==1) return null; const t=pk([9800,6400,2400,1200,600].filter(t=>q.v.p>=t+100&&q.v.p<=60000)); return t?{t}:null; },
  p=>'that is the gross of a vehicle on a weighbridge, weighed loaded on the way in; weighed empty on the way out it reads '+p.t.toLocaleString('en-US')+' kg: find the net load in kilograms',
  (p,x)=>S_r05meas3(x,Q(p.t)),
  (p,x)=>[[x,'the loaded reading is taken as the load'],[qa(x,Q(p.t)),'the tare is added, not taken away'],[Q(p.t),'the empty reading is given as the load']],{par:1});
//@src
S('5·meas3.s_lorry','5·meas3','kilograms','a lorry weighed in',()=>{ const n=pk([26400,18000,22500,30000,16800]), w=pk(WHO); return {v:Q(n),story:w+' drives a loaded grain lorry onto the weighbridge at '+AT()+': it reads '+n.toLocaleString('en-US')+' kg.'}; });
S('5·meas3.s_sack','5·meas3','kilograms','a sack on a hook',()=>{ const c=pk([[5,2,'2.5'],[5,1,'5'],[10,1,'10'],[3,1,'3'],[15,2,'7.5']]), w=pk(WHO); return {v:Q(c[0],c[1]),story:w+' hangs a sack of potatoes on a hook at '+AT()+': it holds '+c[2]+' kg.'}; });
