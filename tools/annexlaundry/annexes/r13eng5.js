/* 13·eng5 Why Make a Flow Take the Long Way? (engineering, rung 13). Techniques: contact, fold, fold-mixing, price.
   Numbers only from the page: a stove pipe 2 m straight or 8 m folded, gas at 1 m a second, 2 s and 8 s (t = L ÷ v); a box of
   0.04 cubic metres, air at 0.01 cubic metres a second, 4 s one pass or four (t = V ÷ F); layers = 2 × 2ⁿ, 2 × 2¹⁰ = 2,048 in a 20 mm
   pipe; one wide pass at 20 Pa, four passes 20 × 4 × 4² = 1,280 Pa, power = push × flow, 1,280 × 0.1 = 128 W. Other lengths, speeds,
   boxes, flows and pushes are cases.
   All techniques linked. No new units. */
//@nl
const W3_r13eng5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fold-mixing: two streams side by side, each fold element doubling the layers: 2 × 2ⁿ */
nl('13·eng5.layers',{cite:'the fold-mixing technique',mk:()=>({}),
  say:(p,x,nm)=>'two streams run side by side into a pipe set with '+nm+' fixed fold elements in a row, each element cutting the flow in two and laying the halves one on the other; give the layers that come out',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=8?Q(2*Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W3_r13eng5(Q(2*Math.pow(2,n)),[['the two layers at the start are forgotten',Math.pow(2,n)],['each fold is taken to add one layer',2+n],['each fold is taken to add two layers',2+2*n],['the doubling is counted one time too many',4*Math.pow(2,n)]]); },
  ln:(x,p,r)=>'2 × 2'+String(wh(x)).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('')+' = '+r});
/* price: folding one wide pass into n passes in the same box, n times as far at n times the speed, so the push grows n × n² */
nl('13·eng5.push',{cite:'the price technique',mk:()=>({}),
  say:(p,x,nm)=>'one wide pass through a box is folded into '+nm+' passes side by side in the same box, so the flow goes that many times as far at that many times the speed, and the push grows with the length and with the speed times the speed; give how many times the one-pass push it now needs',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(n*n*n):null; },
  w:x=>{ const n=wh(x); return W3_r13eng5(Q(n*n*n),[['only the longer path is counted',n],['only the faster flow is counted',n*n],['the length and the speed are added, not multiplied',n+n*n],['the push is taken to stay the same, as the contact time does',1]]); },
  ln:(x,p,r)=>qs(x)+' × '+qs(x)+'² = '+r});
sd('13·eng5.counts','13·eng5','fold elements and passes',()=>pick([2,3,4,5,6,8,10]));
//@st
const OK_r13eng5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],watts:[-6,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0];
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r13eng5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13eng5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r13eng5=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
/* contact: a path's length to the contact time of one bit of the flow, length over speed */
T('13·eng5.contact','13·eng5','metres','seconds','the contact technique',
  q=>{ const v=pk([Q(2),Q(3),Q(1,2),Q(4),Q(5),Q(3,2)].filter(v=>qf(q.v)<=500&&OK_r13eng5(qd(q.v,v),'seconds'))); return v?{v}:null; },
  p=>'that is the length of a flue’s path, folded back and forth, and the hot gas moves along it at '+D_r13eng5(p.v)+' m a second; the contact time is how long one bit of the gas spends on the path: find it in seconds',
  (p,x)=>qd(x,p.v),
  (p,x)=>V_r13eng5(qd(x,p.v),'seconds',[[qm(x,p.v),'the length is multiplied by the speed, and the units fail'],[qd(p.v,x),'the speed is divided by the length'],[x,'the metres are read as seconds']]));
/* fold: a box's volume to the contact time, volume over the flow, however the path inside is folded */
T('13·eng5.fold','13·eng5','cubic metres','seconds','the fold technique',
  q=>{ const c=pk([[Q(1,100),'0.01'],[Q(1,50),'0.02'],[Q(1,20),'0.05'],[Q(1,10),'0.1'],[Q(1,2),'0.5']].filter(([F])=>qf(q.v)<=20&&OK_r13eng5(qd(q.v,F),'seconds'))); return c?{F:c[0],t:c[1],n:pk([2,3,4])}:null; },
  p=>'that is the volume of a heater box that air goes through at '+p.t+' cubic metres a second, its path folded into '+p.n+' passes side by side: find the contact time of the air, in seconds',
  (p,x)=>qd(x,p.F),
  (p,x)=>V_r13eng5(qd(x,p.F),'seconds',[[qm(qd(x,p.F),Q(p.n)),'folding into '+p.n+' passes is taken to give '+p.n+' times the time'],[qm(x,p.F),'the volume is multiplied by the flow'],[qd(qd(x,p.F),Q(p.n)),'each pass is taken to get only its share of the time'],[qd(p.F,x),'the flow is divided by the volume']]));
/* price: the push that drives a flow to the power it takes, push times volume flow; a kilopascal is 1000 pascals */
T('13·eng5.power','13·eng5','kilopascals','watts','the price technique',
  q=>{ const c=pk([[Q(1,10),'0.1'],[Q(1,20),'0.05'],[Q(1,100),'0.01'],[Q(1,2),'0.5'],[Q(1),'1']].filter(([F])=>qf(q.v)<=500&&OK_r13eng5(qm(q.v,qm(F,Q(1000))),'watts'))); return c?{F:c[0],t:c[1]}:null; },
  p=>'that is the push that drives air along a folded passage, and the air goes through at '+p.t+' cubic metre'+(p.t==='1'?'':'s')+' a second; a kilopascal is 1000 newtons a square metre, and the power to drive the flow is the push times the volume flow: find it in watts',
  (p,x)=>qm(x,qm(p.F,Q(1000))),
  (p,x)=>V_r13eng5(qm(x,qm(p.F,Q(1000))),'watts',[[qm(x,p.F),'the kilopascals are used as pascals'],[qd(qm(x,Q(1000)),p.F),'the push is divided by the flow'],[qm(x,Q(1000)),'the flow is left out'],[qd(p.F,qm(x,Q(1000))),'the flow is divided by the push']]));
//@src
S('13·eng5.s_pipe','13·eng5','metres','a folded stove pipe',()=>{ const n=pk([2,4,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' folds a stove pipe into runs across a room at '+AT()+': its path is '+n+' metres long.'}; });
S('13·eng5.s_box','13·eng5','cubic metres','a heater box',()=>{ const c=pk([[Q(1,25),'0.04'],[Q(1,10),'0.1'],[Q(1,5),'0.2'],[Q(1,2),'0.5'],[Q(1),'1']]), w=pk(WHO); return {v:c[0],story:w+' measures the box of an air heater at '+AT()+': it holds '+c[1]+' cubic metre'+(c[1]==='1'?'':'s')+'.'}; });
