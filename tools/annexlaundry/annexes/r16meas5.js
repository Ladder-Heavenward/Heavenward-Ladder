/* 16·meas5 How Do You Measure Bending of Light? (measuring instruments, rung 16). Techniques: edge, dissolved-solids, polarimeter,
   double-reading, reflection. Numbers only from the page: the sugar table's rows every 10 g, the gap shared out in proportion
   (20 + 0.42 × 10); table sugar's turning number about 66.5 in sodium light at 20 °C, a tube two decimetres long, turn = turning
   number × length × concentration (17.29° to 0.130 g per mL); a sample reading 85.0 before splitting and −19.0 after, a swing of
   104.0 over pure table sugar's swing measured the same way; the film's pairs repeat about every 280 nm (100, 380, 660).
   Other rows, readings, tubes, swings and films are made-up cases.
   No link: the edge technique (its readings are bending numbers to four decimals, a check and an offset, no amount a walk can carry
   to whole or simple fractions). */
//@nl
const W_r16meas5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* dissolved-solids: a reading between two rows of the agreed table, the 10 g gap shared out in proportion */
nl('16·meas5.share',{cite:'the dissolved-solids technique',mk:()=>({a:pick([0,10,20,30,40,50])}),
  say:(p,x,nm)=>'a sugar refractometer’s bending number lies '+nm+' of the way across the gap between the table’s rows for '+p.a+' and '+(p.a+10)+' grams of sugar in 100 grams; share out the gap and give the grams of sugar in 100 grams',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qa(Q(p.a),qm(x,Q(10))):null,
  w:(x,p)=>W_r16meas5(qa(Q(p.a),qm(x,Q(10))),[['the share is added without scaling it to the 10 g step',qa(Q(p.a),x)],['the share is counted down from the upper row',qsub(Q(p.a+10),qm(x,Q(10)))],['the lower row is left out',qm(x,Q(10))],['the gap is taken as 100 g, not 10',qa(Q(p.a),qm(x,Q(100)))]]),
  ln:(x,p,r)=>p.a+' + '+qs(x)+' × 10 = '+r});
/* double-reading: the swing is the reading before splitting less the reading after, which is below zero */
nl('16·meas5.swing',{cite:'the double-reading technique',mk:()=>({k:pick([19,20,10,15,25,12])}),
  say:(p,x,nm)=>'a saccharimeter reads a beet juice at '+nm+' sugar degrees, and after its table sugar is split by warming with a little acid, at −'+p.k+'; give the swing between the two readings, in sugar degrees',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<=300?Q(n+p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r16meas5(Q(n+p.k),[['the reading after is taken off as if it were above zero',n-p.k],['the first reading is taken as the swing',n],['the reading after is taken as the swing',p.k],['the two readings are averaged',Q(n+p.k,2)]]); },
  ln:(x,p,r)=>qs(x)+' − (−'+p.k+') = '+r});
/* double-reading: the sample's swing over pure table sugar's swing, measured the same way, gives its true table sugar */
nl('16·meas5.true',{cite:'the double-reading technique',mk:()=>({P:pick([130,125,120,128,132,135])}),
  say:(p,x,nm)=>'a juice’s reading swings by '+nm+' sugar degrees when its table sugar is split, and pure table sugar at the standard weight, split the same way, swings by '+p.P+'; give the juice’s true table sugar on the scale of 100',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(p.P+1))) return null; const r=qd(qm(x,Q(100)),Q(p.P)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r16meas5(qd(qm(x,Q(100)),Q(p.P)),[['the swing is taken as the table sugar',x],['the pure sugar’s swing is divided by the juice’s',qd(qm(Q(p.P),Q(100)),x)],['the swing of pure table sugar is taken as 100',x],['the swing is taken off the pure sugar’s',qsub(Q(p.P),x)],['the juice’s swing is divided by pure sugar’s and not scaled to 100',qd(x,Q(p.P))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.P+' × 100 = '+r});
/* reflection: an ellipsometer's pair repeats about every 280 nm of film, so the next film that matches is 280 nm thicker */
nl('16·meas5.repeat',{cite:'the reflection technique',mk:()=>({}),
  say:(p,x,nm)=>'an ellipsometer’s pair of readings matches a glass film '+nm+' nanometres thick, and its pairs repeat about every 280 nanometres of film; give the next thicker film that matches too, in nanometres',
  f:x=>{ const n=wh(x); return n&&n>0&&n<=700?Q(n+280):null; },
  w:x=>{ const n=wh(x); return W_r16meas5(Q(n+280),[['the repeat is taken as half of 280',n+140],['the thickness is doubled',2*n],['two repeats are added, skipping one',n+560],['the repeat is given alone',280]]); },
  ln:(x,p,r)=>qs(x)+' + 280 = '+r});
sd('16·meas5.reads','16·meas5','shares of a gap, sugar readings, swings and film thicknesses',()=>pick([pick([Q(2,5),Q(1,2),Q(3,4),Q(1,4),Q(3,5),Q(7,10)]),pick([85,90,60,72,100]),pick([104,65,96,78,52]),pick([100,50,120,80])]));
//@st
const OK_r16meas5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],watts:[-9,9],'watt-hours':[0,9],hertz:[0,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r16meas5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16meas5(v,u)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r16meas5=a=>a.p/a.q;
SING['grams a litre']='gram a litre';
/* polarimeter: a turn in degrees to the concentration, turn over (turning number × tube length), in grams a litre */
T('16·meas5.polar','16·meas5','degrees of angle','grams a litre','the polarimeter technique',
  q=>{ if(F_r16meas5(q.v)>90||F_r16meas5(q.v)<1) return null; const L=pk([2,1,4].filter(L=>OK_r16meas5(qd(qm(q.v,Q(2000)),Q(133*L)),'grams a litre'))); return L?{L}:null; },
  p=>'that is the turn a polarimeter reads, zeroed on water, for a clear table-sugar syrup in a tube '+p.L+' decimetre'+(p.L===1?'':'s')+' long, and table sugar turns sodium light 66.5 degrees for each decimetre and each gram in a millilitre: find the sugar in grams a litre',
  (p,x)=>qd(qm(x,Q(2000)),Q(133*p.L)),
  (p,x)=>V_r16meas5(qd(qm(x,Q(2000)),Q(133*p.L)),'grams a litre',[[qd(qm(x,Q(2000)),Q(133)),'the tube’s length is left out'],[qd(qm(x,Q(200)),Q(133*p.L)),'the tube is measured in centimetres, not decimetres'],[qd(qm(x,Q(4000)),Q(133*p.L)),'the turning number is halved'],[qd(qm(x,Q(1000)),Q(133*p.L)),'the tube’s length is counted twice'],[qm(x,Q(2*p.L)),'the turn is multiplied by the tube’s length']]));
/* polarimeter: grams a litre of a syrup to the grams of sugar in a flask of it */
T('16·meas5.flask','16·meas5','grams a litre','grams','the polarimeter technique',
  (q,c)=>{ if(F_r16meas5(q.v)>1000||F_r16meas5(q.v)<1) return null; const V=pk([250,100,500,50,200].filter(V=>OK_r16meas5(qm(q.v,Q(V,1000)),'grams'))); return V?{V}:null; },
  p=>'that is the table sugar in a syrup, as the polarimeter reads it, and a flask holds '+p.V+' millilitres of the syrup: find the sugar it holds, in grams',
  (p,x)=>qm(x,Q(p.V,1000)),
  (p,x)=>V_r16meas5(qm(x,Q(p.V,1000)),'grams',[[qm(x,Q(p.V)),'the millilitres are taken as litres'],[qd(x,Q(p.V,1000)),'the concentration is divided by the volume'],[qm(x,Q(p.V,100)),'a litre is taken as 100 millilitres'],[x,'the grams a litre are taken as the grams in the flask']]));
//@src
S('16·meas5.s_syrup','16·meas5','degrees of angle','a syrup in a polarimeter',()=>{ const n=pk([[133,10],[266,5],[399,10],[133,5]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' sets the half fields of a polarimeter equal on a syrup at '+AT()+': the turn reads '+(n[0]/n[1]).toFixed(1)+' degrees.'}; });
