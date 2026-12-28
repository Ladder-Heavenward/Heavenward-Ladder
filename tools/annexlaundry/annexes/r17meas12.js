/* 17·meas12 How Loud Is It? (measuring instruments, rung 17). Techniques: plate, pressure-level, ear-filter, running-average, known-tone,
   probe. Numbers only from the page: sensitivity 50 mV a pascal (0.1 Pa gives 5 mV); level = 20 log₁₀(p ÷ 20 micropascals), so 1 mV
   from that microphone is 0.02 Pa and 60 dB; ear filter −26.2, −16.1, −8.6, −3.2, 0, +1.2, +1.0 dB at 63 to 4000 Hz; flat-ish filter
   −0.8, −0.2, 0, 0, 0, −0.2, −0.8; the calibrator's 94 dB tone read as 93.6, set up by 0.4; a closed box's output as intensity times
   area added over its faces, one face taking sound in (2.0 + 1.5 + 1.0 + 1.0 + 0.5 ten-thousandths of a watt a square metre). Other
   sensitivities, readings and face areas are made-up cases. Pascals of sound swing have no unit in the web and would not stay exact,
   so the plate technique is a number link and the pressure-level station goes straight from millivolts to decibels.
   No link: the running-average technique's 1 − e to a power and 4.34 dB per forgetting time are not exact, and the known-tone
   technique's background subtraction (10 to the 6.8 less 10 to the 6.2) is not exact; its calibrator shift is linked. */
//@nl
const W_r17meas12=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* plate: a microphone's output in mV over its sensitivity in mV a pascal gives the pressure swing in pascals */
nl('17·meas12.swing',{cite:'the plate technique',mk:()=>({s:pick([50,10,5,40,4])}),
  say:(p,x,nm)=>'a measuring microphone of sensitivity '+p.s+' mV a pascal gives '+nm+' mV; give the pressure swing at it, in pascals',
  f:(x,p)=>qpos(x)&&qlt(x,Q(5000))?qd(x,Q(p.s)):null,
  w:(x,p)=>W_r17meas12(qd(x,Q(p.s)),[['the output is multiplied by the sensitivity',qm(x,Q(p.s))],['the sensitivity is put over the output',qd(Q(p.s),x)],['the output is read in volts, so the swing comes out a thousand times too big',qd(qm(x,Q(1000)),Q(p.s))],['the output is taken as the swing',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+r});
/* probe: a closed box's output is the intensity out of each face times its area, added with signs */
nl('17·meas12.box',{cite:'the probe technique',mk:()=>pick([{f:[2,Q(3,2),1,1,Q(1,2)],in:-1},{f:[2,Q(3,2),1,1,Q(1,2)],in:4},{f:[3,2,1,1,1],in:2},{f:[4,1,1,2,2],in:1},{f:[1,1,1,1,1],in:-1}]),
  say:(p,x,nm)=>'an imagined box round a machine has five faces of '+nm+' square metres each; the mean intensity is '+p.f.map((v,i)=>(i===p.in?'−':'')+qs(typeof v==='number'?Q(v):v)).join(', ')+' ten-thousandths of a watt a square metre out of them'+(p.in>=0?', the minus where sound runs in':'')+'; give the output, in ten-thousandths of a watt',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(40))) return null; const S=p.f.reduce((a,v,i)=>qa(a,qm(typeof v==='number'?Q(v):v,Q(i===p.in?-1:1))),Q(0)); return qpos(S)?qm(x,S):null; },
  w:(x,p)=>{ const G=v=>typeof v==='number'?Q(v):v, S=p.f.reduce((a,v,i)=>qa(a,qm(G(v),Q(i===p.in?-1:1))),Q(0)), A=p.f.reduce((a,v)=>qa(a,G(v)),Q(0)); return W_r17meas12(qm(x,S),[[p.in>=0?'the face taking sound in is added as if it gave sound out':'one face is left out',p.in>=0?qm(x,A):qm(x,qsub(A,G(p.f[4])))],['the area is left out',S],['the mean of the faces is taken, not their sum',qd(qm(x,S),Q(5))],['the area is added, not multiplied',qa(x,S)]]); },
  ln:(x,p,r)=>'('+p.f.map((v,i)=>(i===p.in?'−':'')+qs(typeof v==='number'?Q(v):v)).join(' + ').replace(/\+ −/g,'− ')+') × '+qs(x)+' = '+r});
sd('17·meas12.readings','17·meas12','outputs and areas',()=>pick([pick([1,5,10,50,100]),pick([1,2,Q(1,2),4]),pick([40,60,74,80,94])]));
//@st
const F_r17meas12=a=>a.p/a.q;
const SI_r17meas12=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17meas12=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17meas12(v);
const V_r17meas12=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17meas12(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const L10_r17meas12=v=>{ let n=v.p, d=v.q, k=0; while(n%10===0&&n>0){ n/=10; k++; } while(d%10===0){ d/=10; k--; } return n===1&&d===1?k:null; };
const T0_r17meas12=T;
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17meas12(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* pressure-level: a microphone's output in mV to the level, 20 log₁₀ of the swing over 20 micropascals; the swing is output ÷ sensitivity */
T('17·meas12.level','17·meas12','millivolts','decibels','the pressure-level technique',
  (q,c)=>{ if(!OK_r17meas12(q.v)) return null; const s=pk([50,5,10,20,25,40,Q(25,2)].filter(s=>{ const k=L10_r17meas12(qd(qm(q.v,Q(50000)),typeof s==='number'?Q(s):s)); return k!==null&&k>=1&&k<=7; })); if(!s) return null; const S=typeof s==='number'?Q(s):s; return {s:String(S.p/S.q),k:L10_r17meas12(qd(qm(q.v,Q(50000)),S))}; },
  p=>'that is the output of a measuring microphone of sensitivity '+p.s+' mV a pascal; the swing is the output over the sensitivity, and the level is twenty times the log, base ten, of the swing over 20 micropascals: find the level in decibels',
  (p,x)=>Q(20*p.k),
  (p,x)=>V_r17meas12(Q(20*p.k),[[Q(10*p.k),'ten times the log is taken, as for powers'],[Q(20*(p.k+1)),'the reference is taken as 2 micropascals'],[Q(20*(p.k-1)),'the reference is taken as 200 micropascals'],[Q(20*p.k+60),'the output is read as volts, not millivolts']]));
/* ear-filter: a band's level to its level through the ear filter, the band's weight added */
const EF_r17meas12=[[63,Q(-131,5)],[125,Q(-161,10)],[250,Q(-43,5)],[500,Q(-16,5)],[2000,Q(6,5)],[4000,Q(1)]];
T('17·meas12.ear','17·meas12','decibels','decibels','the ear-filter technique',
  (q,c)=>{ if(!OK_r17meas12(q.v)||F_r17meas12(q.v)<40||F_r17meas12(q.v)>130) return null; const i=pk([0,1,2,3,4,5].filter(i=>OK_r17meas12(qa(q.v,EF_r17meas12[i][1])))); return i==null?null:{i}; },
  p=>'that is the level in the band at '+EF_r17meas12[p.i][0]+' Hz, and the ear filter adds '+(v=>(v<0?'−':'+')+String(Math.abs(v)))(EF_r17meas12[p.i][1].p/EF_r17meas12[p.i][1].q)+' dB to it there, read from its band table: find the band’s level through the ear filter in decibels',
  (p,x)=>qa(x,EF_r17meas12[p.i][1]),
  (p,x)=>{ const w=EF_r17meas12[p.i][1], o=EF_r17meas12[p.i===0?1:p.i-1][1]; return V_r17meas12(qa(x,w),[[qsub_r17meas12(x,w),'the weight’s sign is turned'],[qa(x,o),'the weight of the next band is read'],[qm(x,qa(Q(1),qd(w,Q(100)))),'the weight is taken as a percentage'],[qa(x,qm(w,Q(2))),'the weight is added twice, as for pressures']]); },{par:1});
/* known-tone: a reading to the reading corrected by the calibrator check, set up by 94 less what the meter read */
T('17·meas12.tone','17·meas12','decibels','decibels','the known-tone technique',
  (q,c)=>{ if(!OK_r17meas12(q.v)||F_r17meas12(q.v)<30||F_r17meas12(q.v)>140) return null; const r=pk([Q(468,5),Q(943,10),Q(469,5),Q(945,10),Q(187,2),Q(941,10)].filter(r=>OK_r17meas12(qa(q.v,qsub_r17meas12(Q(94),r))))); return r?{r}:null; },
  p=>'that is a level read on a meter which, checked with a calibrator’s 94 dB tone before the job, read the tone as '+String(p.r.p/p.r.q)+' dB: find the level the meter should have shown, in decibels',
  (p,x)=>qa(x,qsub_r17meas12(Q(94),p.r)),
  (p,x)=>{ const d=qsub_r17meas12(Q(94),p.r); return V_r17meas12(qa(x,d),[[qsub_r17meas12(x,d),'the shift is made the wrong way'],[qa(x,qm(d,Q(2))),'the shift is made twice, once for each check'],[qa(x,qsub_r17meas12(p.r,Q(90))),'the meter’s reading of the tone is taken off 90, not 94'],[qsub_r17meas12(Q(94),qsub_r17meas12(x,p.r)),'the reading is taken off the tone']]); },{par:1});
}
function qsub_r17meas12(a,b){ return qa(a,qm(b,Q(-1))); }
//@src
S('17·meas12.s_mic','17·meas12','millivolts','a microphone’s output',()=>{ const n=pk([1,10,100,Q(1,10),1000,2,5,20,40,250]), w=pk(WHO); return {v:typeof n==='number'?Q(n):n,story:w+' reads a measuring microphone’s output beside a pump at '+AT()+': '+(typeof n==='number'?n.toLocaleString('en-US'):'0.1')+' millivolts.'}; });
S('17·meas12.s_pump','17·meas12','decibels','a pump’s level',()=>{ const n=pk([62,68,74,80,85,90]), w=pk(WHO); return {v:Q(n),story:w+' reads a pump’s noise at '+AT()+': '+n+' decibels.'}; });
