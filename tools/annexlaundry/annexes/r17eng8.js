/* 17·eng8 How Do We Measure Without Touching? (design methods, rung 17). Techniques: contact-free, field, echo, price.
   Numbers only from the page: length = marks × spacing (a mark every metre); a reading that falls by equal factors in equal steps
   of gap, fixed from two known gaps and read back through logs; sound in steel 5,900 m/s, wall = v t ÷ 2; doubling the drive adds
   the fall length times log 2 to the reach. Logs only where exact: falls counted in halvings, so the page's fall length s (an e-fold)
   is replaced by the gap over which the reading halves; ratios that are powers of two. Spacings, gaps and delays are cases. */
//@nl
const W3_r17eng8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r17eng8=x=>{ let n=wh(x); if(!(n>1)) return null; let k=0; while(n%2===0){ n/=2; k++; } return n===1?k:null; };
/* contact-free: marks written at a fixed spacing and read a set distance on: length = marks × spacing */
nl('17·eng8.marks',{cite:'the contact-free technique',mk:()=>({s:pick([Q(1),Q(1,2),Q(2),Q(1,4),Q(5)])}),
  say:(p,x,nm)=>'a wire running off a machine carries a mark every '+(qe(p.s,Q(1))?'metre':qs(p.s)+' m')+', and a reader a set distance on counts '+nm+' marks; give the length that has passed, in metres',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?qm(x,p.s):null; },
  w:(x,p)=>W3_r17eng8(qm(x,p.s),[['the count is divided by the spacing',qd(x,p.s)],['one mark too many is counted, as if the gaps were one more than the marks',qm(qa(x,Q(1)),p.s)],['the count is taken as the length',x],['the gaps are counted as one fewer than the marks',qm(qa(x,Q(-1)),p.s)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.s)+' = '+r});
/* field: two known gaps d mm apart whose readings differ by 2ᵏ fix the gap over which the reading halves, d ÷ k */
nl('17·eng8.halve',{cite:'the field technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a gauge reads at two known gaps '+nm+' mm apart, and its reading at the nearer is '+Math.pow(2,p.k)+' times that at the farther, falling by equal factors in equal steps of gap; give the gap over which its reading halves, in mm',
  f:(x,p)=>qpos(x)&&qlt(x,Q(61))?qd(x,Q(p.k)):null,
  w:(x,p)=>W3_r17eng8(qd(x,Q(p.k)),[['the gap is multiplied by the halvings',qm(x,Q(p.k))],['the ratio is used, not its log, as on a straight scale',qd(x,Q(Math.pow(2,p.k)))],['one halving too many is counted',qd(x,Q(p.k+1))]]),
  ln:(x,p,r)=>'log₂ '+Math.pow(2,p.k)+' = '+p.k+' halvings; '+qs(x)+' ÷ '+p.k+' = '+r});
/* price: a reading nm times the noise at the face, halving every d mm, reaches d × log₂(nm) mm */
nl('17·eng8.reach',{cite:'the price technique',mk:()=>({d:pick([Q(1),Q(1,2),Q(2),Q(3,2)])}),
  say:(p,x,nm)=>'a gauge’s reading at the face is '+nm+' times its noise, and the reading halves over each '+qs(p.d)+' mm of gap; give its reach, the gap where the reading sinks to the noise, in mm',
  f:(x,p)=>{ const k=L2_r17eng8(x); return k&&k<=10?qm(p.d,Q(k)):null; },
  w:(x,p)=>{ const k=L2_r17eng8(x); return W3_r17eng8(qm(p.d,Q(k)),[['the reading is taken to fall in a straight line, so the ratio is used, not its log',qm(p.d,x)],['the halving gap is left out',Q(k)],['one halving too few is counted',k>1?qm(p.d,Q(k-1)):null],['the ratio is halved, as if one halving reached the noise',qm(p.d,Q(x.p,2))]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+L2_r17eng8(x)+' halvings × '+qs(p.d)+' = '+r});
sd('17·eng8.counts','17·eng8','marks, gaps and ratios',()=>pick([250,100,40,60,2,4,6,8,12,16,32,64,128,256]));
//@st
const OK_r17eng8=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return qf(v)<=9999&&(v.q===1||qf(v)*v.q<=99999); };
const V_r17eng8=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17eng8(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r17eng8=(r,u,c)=>OK_r17eng8(r,u)&&V_r17eng8(r,u,c).length>=3;
/* echo: microseconds of echo delay in steel to millimetres of wall, 5,900 m/s there and back: v t ÷ 2 */
T('17·eng8.echo','17·eng8','microseconds','millimetres','the echo technique',
  q=>q.v.p>0&&G_r17eng8(qm(q.v,Q(59,20)),'millimetres',[[qm(q.v,Q(59,10)),''],[qm(q.v,Q(59,40)),''],[qm(q.v,Q(2950)),''],[qd(q.v,Q(59,20)),'']])&&qf(q.v)<=200?{}:null,
  ()=>'that is the delay of an echo of sound sent into a steel wall from one side and back from its inner face; sound runs through steel at 5,900 m/s, and the delay times the speed is the path there and back: find the wall’s thickness, in millimetres',
  (p,x)=>qm(x,Q(59,20)),
  (p,x)=>V_r17eng8(qm(x,Q(59,20)),'millimetres',[[qm(x,Q(59,10)),'the path there and back is taken as the wall'],[qm(x,Q(59,40)),'the path is halved twice'],[qm(x,Q(2950)),'the microseconds are taken as milliseconds'],[qd(x,Q(59,20)),'the delay is divided by the speed']]));
/* price: millimetres over which a reading halves to the millimetres of reach gained by multiplying the drive by 2ᵏ */
T('17·eng8.drive','17·eng8','millimetres','millimetres','the price technique',
  q=>{ if(!(q.v.p>0)) return null; const k=pk([2,3,4].filter(k=>qf(q.v)<=20&&G_r17eng8(qm(q.v,Q(k)),'millimetres',[[qm(q.v,Q(Math.pow(2,k))),''],[qd(q.v,Q(k)),''],[qm(q.v,Q(k+1)),''],[qm(q.v,Q(Math.pow(2,k)-1)),'']]))); return k?{k}:null; },
  p=>'that is the gap over which a contact-free gauge’s reading halves, while its noise stays the same; its drive is multiplied by '+Math.pow(2,p.k)+', which multiplies every reading: find how much farther it reaches, in millimetres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17eng8(qm(x,Q(p.k)),'millimetres',[[qm(x,Q(Math.pow(2,p.k))),'the reach is taken to grow with the drive itself, not its log'],[qd(x,Q(p.k)),'the halving gap is divided by the halvings'],[qm(x,Q(p.k+1)),'one halving too many is counted'],[qm(x,Q(Math.pow(2,p.k)-1)),'the reach is taken to grow with the drive added']]));
//@src
S('17·eng8.s_echo','17·eng8','microseconds','an echo in a pipe wall',()=>{ const n=pk([2,4,6,8,10,20]), w=pk(WHO); return {v:Q(n),story:w+' times a click of sound in a steel pipe wall at '+AT()+': its echo comes back after '+n+' microseconds.'}; });
S('17·eng8.s_fall','17·eng8','millimetres','a gauge’s calibration',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' calibrates a contact-free gauge at '+AT()+': its reading halves over each '+n+(n===1?' millimetre':' millimetres')+' of gap.'}; });
