/* 16·meas6 How Is a Gas Detected and Measured? (measuring instruments, rung 16). Techniques: burning-bead, heat-carrying,
   current-cell, infrared, oxygen-cell, ceramic-and-magnet. Numbers only from the page: a carbon monoxide cell giving about 70
   nanoamperes, 0.070 microamps, for each part per million (2.45 μA to 35 ppm); a shift's mean as the integral over eight hours,
   0 × 4 + 40 × 2 + 20 × 2 = 120, over 8 = 15; the two-beam ratio, gas beam 0.80 over plain beam 0.95 of its zero (here in percent); an oxygen cell spanned in fresh
   air at 20.9 percent (100 μA). Other cells, spans, logs and beams are made-up cases.
   No link: the burning-bead technique (a reading that folds back and a bump check prove a sensor, no amount is worked); the
   heat-carrying technique (heat-carrying figures are rough, about 7, 1.3 and 0.6, and need a calibration curve); the
   ceramic-and-magnet technique (its voltage needs rung 17's logarithms and a maker's table). */
//@nl
const W_r16meas6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* current-cell: the mean over an eight-hour shift is the area under the logged steps over 8 */
nl('16·meas6.mean',{cite:'the current-cell technique',mk:()=>pick([{k:2,j:2},{k:1,j:2},{k:3,j:2},{k:2,j:4},{k:4,j:2},{k:2,j:1}]),
  say:(p,x,nm)=>'a carbon monoxide monitor logs 0 parts per million for the first '+(8-p.k-p.j)+' hours of an eight-hour shift, then '+nm+' for '+p.k+' hour'+(p.k===1?'':'s')+' and half that for '+p.j+' hour'+(p.j===1?'':'s')+'; give the shift’s mean, the area under the logged steps over 8, in parts per million',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>400) return null; const r=qd(qa(Q(n*p.k),Q(n*p.j,2)),Q(8)); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r16meas6(qd(qa(Q(n*p.k),Q(n*p.j,2)),Q(8)),[['the two levels are averaged, without their hours',Q(3*n,4)],['the area is not divided by the 8 hours',qa(Q(n*p.k),Q(n*p.j,2))],['the peak is taken as the mean',n],['the area is divided by the hours with gas only',qd(qa(Q(n*p.k),Q(n*p.j,2)),Q(p.k+p.j))]]); },
  ln:(x,p,r)=>'('+qs(x)+' × '+p.k+' + '+qs(qd(x,Q(2)))+' × '+p.j+') ÷ 8 = '+r});
/* infrared: the two-beam ratio, the gas beam over the plain beam, each in percent of its gas-free value */
nl('16·meas6.ratio',{cite:'the infrared technique',mk:()=>({b:pick([80,75,60,90,95])}),
  say:(p,x,nm)=>'an infrared analyser’s gas beam reads '+nm+' percent of its gas-free value and its plain beam, which sees only the lamp and the dirt, reads '+p.b+' percent of its own; give the two-beam ratio, the share left by the gas alone, in percent',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>=p.b) return null; const r=Q(100*n,p.b); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r16meas6(Q(100*n,p.b),[['the two shares are multiplied',Q(n*p.b,100)],['the gas beam alone is read, lamp and dirt left in',n],['the plain beam is divided by the gas beam',Q(100*p.b,n)],['the gas beam’s loss is taken off the plain beam',p.b-(100-n)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.b+' × 100 = '+r});
sd('16·meas6.reads','16·meas6','logged levels and beam readings in percent',()=>pick([pick([40,20,16,24,80,32]),pick([80,60,72,45,54,76])]));
//@st
const OK_r16meas6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],watts:[-9,9],'watt-hours':[0,9],hertz:[0,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r16meas6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16meas6(v,u)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r16meas6=a=>a.p/a.q;
const D_r16meas6=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
SING['parts per million']='part per million';
/* current-cell: microamps from a carbon monoxide cell to parts per million, over its current for each part per million */
T('16·meas6.co','16·meas6','microamps','parts per million','the current-cell technique',
  q=>{ if(F_r16meas6(q.v)>35||F_r16meas6(q.v)<0.1) return null; const s=pk([Q(7,100),Q(1,20),Q(1,10),Q(3,50)].filter(s=>OK_r16meas6(qd(q.v,s),'parts per million'))); return s?{s}:null; },
  p=>'that is the current from a carbon monoxide cell, three electrodes in a jelly of acid behind a tiny hole, which gives '+D_r16meas6(qm(p.s,Q(1000)))+' nanoamps, '+D_r16meas6(p.s)+' microamps, for each part per million: find the carbon monoxide in parts per million',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r16meas6(qd(x,p.s),'parts per million',[[qm(x,p.s),'the current is multiplied by the current for each part'],[qd(x,qm(p.s,Q(1000))),'the nanoamps are taken as microamps'],[qd(x,qm(p.s,Q(10))),'the point slips a place in the cell’s figure'],[qd(p.s,x),'the cell’s figure is divided by the current']]));
/* oxygen-cell: microamps to oxygen in percent, spanned in fresh air at 20.9 percent */
T('16·meas6.oxy','16·meas6','microamps','percent','the oxygen-cell technique',
  q=>{ if(F_r16meas6(q.v)<20) return null; const s=pk([110,95,100,120,90].filter(s=>s>=F_r16meas6(q.v)&&OK_r16meas6(qd(qm(q.v,Q(209,10)),Q(s)),'percent'))); return s?{s}:null; },
  p=>'that is the current from an oxygen cell, a small battery whose lead is used up as oxygen arrives through a narrow hole, which gave '+p.s+' microamps in fresh air at 20.9 percent that morning: find the oxygen share, in percent',
  (p,x)=>qd(qm(x,Q(209,10)),Q(p.s)),
  (p,x)=>V_r16meas6(qd(qm(x,Q(209,10)),Q(p.s)),'percent',[[qd(qm(x,Q(100)),Q(p.s)),'fresh air is taken as all oxygen, 100 percent'],[qd(qm(x,Q(p.s)),Q(209,10)),'the span is turned upside down'],[qd(x,Q(209,10)),'the current is divided by 20.9, the morning’s span left out'],[qsub20_r16meas6(x,p.s),'the gap from the morning’s current is taken off 20.9 one for one']]));
function qsub20_r16meas6(x,s){ const d=qa(Q(s),qn(x)); const r=qa(Q(209,10),qn(d)); return r.p>0?r:null; }
//@src
S('16·meas6.s_co','16·meas6','microamps','a carbon monoxide cell',()=>{ const n=pk([[7,5],[7,10],[7,2],[21,10],[14,5]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' reads the current from a carbon monoxide cell in a garage at '+AT()+': '+(n[0]/n[1])+' microamps.'}; });
S('16·meas6.s_oxy','16·meas6','microamps','an oxygen cell before a tank',()=>{ const n=pk([100,90,95,50,85,80]), w=pk(WHO); return {v:Q(n),story:w+' lowers an oxygen monitor into a tank at '+AT()+' and its cell gives '+n+' microamps.'}; });
