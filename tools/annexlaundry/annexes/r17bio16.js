/* 17·bio16 How Do You Read Age From a Slow Change? (lab and field methods, rung 17). Techniques: steady-clock, mirror-clock,
   cooling-clock, warmth-total, fitted-line, ratio-index. Numbers only from the page: a wait of 10 years and 2.5 years a millimetre (75 mm
   gives about 198 years); the gap between the two forms shrinking by equal factors, age = ln((1 + r)/(1 − r)) over twice the rate; a body
   at 37 °C, a room at 20, the steady rule of 0.8 °C an hour; maggots needing 1,440 degree-hours above a floor of 10 °C, a day at 20 °C
   giving 240. Other valleys, halving times of the gap, rooms and day temperatures are made-up cases; the mirror and cooling clocks are
   read in halvings of the gap, so their logs come out exact.
   No link: the fitted-line technique's 2.38 × length + 61.41 and the ratio-index technique's (index − 0.28)/0.015 give hundredths and
   thirds of hundredths, more figures than the walk shows and past what a number link keeps. */
//@nl
const W_r17bio16=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* mirror-clock: (1 + r)/(1 − r) = 2ⁿ, so the gap between the counts has halved n times */
const N_r17bio16=x=>{ if(!qpos(x)||!qlt(x,Q(1))) return null; const g=qd(qa(Q(1),x),qsub(Q(1),x)); if(g.q!==1) return null; let n=g.p, k=0; while(n>1&&n%2===0){ n/=2; k++; } return n===1&&k>=1&&k<=6?k:null; };
nl('17·bio16.mirror',{cite:'the mirror-clock technique',mk:()=>({H:pick([5,10,20,40,15])}),
  say:(p,x,nm)=>'an eggshell’s mirror ratio, right-handed over left-handed molecules, is '+nm+'; a dated shell from the same ground shows the gap between the two counts halving every '+p.H+' thousand years; give the shell’s age, in thousands of years',
  f:(x,p)=>{ const n=N_r17bio16(x); return n?Q(n*p.H):null; },
  w:(x,p)=>{ const n=N_r17bio16(x); return W_r17bio16(Q(n*p.H),[['the halvings are given, not the years',n],['the ratio (1 + r)/(1 − r) is used, not its log',Math.pow(2,n)*p.H],['the mirror ratio is taken to rise at a steady pace, a half in each halving time',qm(x,Q(2*p.H))],['the count of halvings is put one short',n>1?(n-1)*p.H:null]]); },
  ln:(x,p,r)=>'(1 + '+qs(x)+')/(1 − '+qs(x)+') = '+Math.pow(2,N_r17bio16(x))+' = 2^'+N_r17bio16(x)+': '+N_r17bio16(x)+' × '+p.H+' = '+r});
sd('17·bio16.ratios','17·bio16','mirror ratios',()=>pick([Q(1,3),Q(3,5),Q(7,9),Q(15,17),Q(1,3),Q(3,5)]));
//@st
const F_r17bio16=a=>a.p/a.q;
const SI_r17bio16=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17bio16=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17bio16(v);
const V_r17bio16=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17bio16(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r17bio16=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const M_r17bio16=(a,b)=>qa(a,qm(b,Q(-1))), L_r17bio16=(a,b)=>a.p*b.q<b.p*a.q;
SING['degree-hours']='degree-hour';
const T0_r17bio16=T;
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17bio16(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* steady-clock: the largest lichen patch to the boulder's age, the wait plus the size times the years a millimetre */
T('17·bio16.lichen','17·bio16','millimetres','years','the steady-clock technique',
  (q,c)=>{ if(!OK_r17bio16(q.v)||F_r17bio16(q.v)>150) return null; const m=pk([[10,Q(5,2)],[20,Q(2)],[5,Q(4)],[15,Q(3)],[10,Q(3,2)]].filter(([w,s])=>OK_r17bio16(qa(Q(w),qm(q.v,s))))); return m?{w:m[0],s:m[1]}:null; },
  p=>'that is the width of the largest lichen patch on a boulder; in this valley lichen first settles '+p.w+' years after a stone is laid bare, and then the patch widens a millimetre every '+D_r17bio16(p.s)+' years: find how long the boulder has lain in the open, in years',
  (p,x)=>qa(Q(p.w),qm(x,p.s)),
  (p,x)=>V_r17bio16(qa(Q(p.w),qm(x,p.s)),[[qm(x,p.s),'the wait before the first lichen settles is left out'],[qa(Q(p.w),qd(x,p.s)),'the years a millimetre are used as millimetres a year'],[L_r17bio16(Q(p.w),qm(x,p.s))?M_r17bio16(qm(x,p.s),Q(p.w)):null,'the wait is taken off, not added'],[qm(qa(Q(p.w),x),p.s),'the wait is added to the size before multiplying']]));
/* cooling-clock: the hours cooling takes to halve the gap to the room, to the hours since death, the halvings of the gap times that */
T('17·bio16.cool','17·bio16','hours','hours','the cooling-clock technique',
  (q,c)=>{ if(!OK_r17bio16(q.v)||F_r17bio16(q.v)>12) return null; const m=pk([[25,21,2],[19,13,2],[22,17,2],[28,25,2],[31,29,2],[16,9,2],[23,21,3],[16,13,3],[30,29,3]].filter(([T,R,n])=>OK_r17bio16(qm(q.v,Q(n))))); return m?{T:m[0],R:m[1],n:m[2]}:null; },
  p=>'that is how long cooling takes to halve the gap between a body and its room; a body is found at '+p.T+' °C in a room at '+p.R+' °C, and it was 37 °C at death: find the hours since death',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r17bio16(qm(x,Q(p.n)),[[Q(37-p.T,1),'a fixed loss of 1 °C an hour is used'],[qd(Q(37-p.T),Q(4,5)),'a fixed loss of 0.8 °C an hour is used'],[qm(x,Q(Math.pow(2,p.n))),'the ratio of the gaps is used, not its log'],[x,'one halving is taken'],[qm(x,Q(p.n+1)),'the halvings are counted one over']]));
/* warmth-total: a steady day's temperature to its degree-hours above the growth floor of 10 °C */
T('17·bio16.warm','17·bio16','°C','degree-hours','the warmth-total technique',
  (q,c)=>OK_r17bio16(q.v)&&q.v.q===1&&q.v.p>10&&q.v.p<=40?{}:null,
  ()=>'that is a steady temperature held for a whole day where maggots grow, and below 10 °C they do not grow at all; a degree-hour is one hour spent one degree above that floor: find the day’s degree-hours',
  (p,x)=>qm(M_r17bio16(x,Q(10)),Q(24)),
  (p,x)=>V_r17bio16(qm(M_r17bio16(x,Q(10)),Q(24)),[[qm(x,Q(24)),'the floor is not taken off'],[M_r17bio16(x,Q(10)),'only one hour is counted'],[qm(qa(x,Q(10)),Q(24)),'the floor is added, not taken off'],[qm(M_r17bio16(x,Q(10)),Q(12)),'only half the day is counted']]));
/* warmth-total: the degree-hours of one steady day to the days needed to reach the total the stage needs */
T('17·bio16.days','17·bio16','degree-hours','days','the warmth-total technique',
  (q,c)=>{ if(!OK_r17bio16(q.v)||F_r17bio16(q.v)<24||F_r17bio16(q.v)>1440) return null; const N=pk([1440,720,2160,2880].filter(N=>OK_r17bio16(qd(Q(N),q.v))&&N/F_r17bio16(q.v)<=60)); return N?{N}:null; },
  p=>'that is the warmth each day gives above the growth floor, the same every day; the maggots an investigator finds need '+p.N.toLocaleString('en-US')+' degree-hours to reach their stage: find how many days back the eggs were laid',
  (p,x)=>qd(Q(p.N),x),
  (p,x)=>V_r17bio16(qd(Q(p.N),x),[[qd(Q(p.N),qm(x,Q(24))),'the day’s degree-hours are divided by 24 again'],[qm(qd(Q(p.N),x),Q(24)),'the answer is given in hours, not days'],[qd(x,Q(p.N)),'the share is turned over'],[qa(qd(Q(p.N),x),Q(1)),'the day of the finding is counted on top']]));
}
//@src
S('17·bio16.s_patch','17·bio16','millimetres','a lichen patch on a boulder',()=>{ const n=pk([20,30,40,48,60,75,80]), w=pk(WHO); return {v:Q(n),story:w+' measures the largest lichen patch on a boulder up a valley at '+AT()+': '+n+' millimetres across.'}; });
S('17·bio16.s_log','17·bio16','degree-hours','a day’s warmth from a weather log',()=>{ const n=pk([96,144,192,240,288,360]), w=pk(WHO); return {v:Q(n),story:w+' works out from a weather log near '+AT()+' that each day gave '+n+' degree-hours above the maggots’ growth floor.'}; });
S('17·bio16.s_day','17·bio16','°C','a steady summer day',()=>{ const n=pk([16,18,20,22,24,25,30]), w=pk(WHO); return {v:Q(n),story:w+' reads the weather station near '+AT()+': the day held steady at '+n+' °C.'}; });
