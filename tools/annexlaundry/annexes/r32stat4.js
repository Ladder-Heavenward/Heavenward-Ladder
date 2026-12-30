/* 32·stat4 How Do You Pull a Pattern Out of a Noisy Signal? (statistics, rung 32). Techniques: repeated-average, lagged-grid,
   event-stack, scrambled-copy, gyro-noise, co-wobble. Numbers only from the page: k passes of a window of m give the one-pass gain to
   the power k (G = −1/3 at half the rate for three readings) and k(m − 1) + 1 weights (1/27 (1, 3, 6, 7, 6, 3, 1)); rows of the lagged grid, windows of L, at most half the record;
   an average of n events has width σ/√n (1.5/√30); first of N copies, a chance of at most 1/N (99 copies); angle walk × √t
   (0.01 × √100 = 0.1°); overlapping blocks start every second; heat carried = 1.2 × 1005 × the co-spread (0.088 K m/s, about 106 W/m²).
   No link: the lagged grid's split into pieces needs a full turn, stretch, turn, with nothing to hand on but the counts linked here. */
//@nl
const W_r32stat4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r32stat4=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const PW_r32stat4=(x,k)=>{ let r=Q(1); for(let i=0;i<k;i++) r=qm(r,x); return r; };
const RT_r32stat4=n=>{ if(!(n>0)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* repeated-average: k passes raise the one-pass gain to the power k */
nl('32·stat4.gain',{cite:'the repeated-average technique',mk:()=>({g:pick([Q(1,2),Q(1,3),Q(2,3),Q(-1,3)])}),
  say:(p,x,nm)=>'one pass of a moving average of three has gain '+qs(p.g)+' at some frequency; give the gain there after the same average is run '+nm+' times',
  f:(x,p)=>{ const k=wh(x); if(!k||k<2||k>3) return null; const r=PW_r32stat4(p.g,k); return r&&r.q<=12&&r.q>=1&&Math.abs(r.p)<=999?r:null; },
  w:(x,p)=>{ const k=wh(x); if(!k) return []; const o=[], R=PW_r32stat4(p.g,k); for(const [why,v] of [['the gain is multiplied by the passes',qm(p.g,Q(k))],['the gain is taken to stay as it was',p.g],['one pass fewer is counted',PW_r32stat4(p.g,k-1)],['the gain is divided by the passes',qd(p.g,Q(k))],['the sign of the gain is dropped',PW_r32stat4(Q(Math.abs(p.g.p),p.g.q),k)]]){ if(v&&v.q<=12&&Math.abs(v.p)<=999&&!qe(v,R)&&!o.some(z=>qe(z[1],v))) o.push([why,v]); } return o.slice(0,3); },
  ln:(x,p,r)=>'('+qs(p.g)+')^'+qs(x)+' = '+r});
/* repeated-average: k passes of a window of m give k(m − 1) + 1 weights */
nl('32·stat4.weights',{cite:'the repeated-average technique',mk:()=>({m:pick([3,5,7])}),
  say:(p,x,nm)=>'a moving average of '+p.m+' readings is run '+nm+' times over its own output; give how many weights the smooth hump has',
  f:(x,p)=>{ const k=wh(x); return k&&k>=2&&k<=60?Q(k*(p.m-1)+1):null; },
  w:(x,p)=>{ const k=wh(x); return k?W_r32stat4(Q(k*(p.m-1)+1),[['the window is multiplied by the passes',Q(k*p.m)],['the 1 is left off',Q(k*(p.m-1))],['the passes are added to the window',Q(k+p.m)]]):[]; },
  ln:(x,p,r)=>qs(x)+' × ('+p.m+' − 1) + 1 = '+r});
/* lagged-grid: a record of N readings and windows of L make N − L + 1 rows */
nl('32·stat4.rows',{cite:'the lagged-grid technique',mk:()=>({L:pick([3,5,12,24,36])}),
  say:(p,x,nm)=>'a record of '+nm+' readings is laid out as a lagged grid with windows of '+p.L+' readings, each row the one above slid by one; give how many rows the grid has',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2*p.L&&n<=999?Q(n-p.L+1):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r32stat4(Q(n-p.L+1),[['the 1 is left off',Q(n-p.L)],['the record is cut into separate windows',n%p.L===0?Q(n/p.L):null],['every reading is taken to start a row',Q(n)],['the window is added',Q(n+p.L-1)]]):[]; },
  ln:(x,p,r)=>qs(x)+' − '+p.L+' + 1 = '+r});
/* lagged-grid: the window at most half the record */
nl('32·stat4.window',{cite:'the lagged-grid technique',mk:()=>({}),
  say:(p,x,nm)=>'a record has '+nm+' readings; give the longest window its lagged grid should use, at most half the record',
  f:x=>{ const n=wh(x); return n&&n>=4&&n%2===0?Q(n/2):null; },
  w:x=>{ const n=wh(x); return n?W_r32stat4(Q(n/2),[['the whole record is taken as the window',Q(n)],['a third of the record is taken',n%3===0?Q(n/3):null],['one more than half is taken',Q(n/2+1)]]):[]; },
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
/* event-stack: an average of n events cuts independent noise by √n */
nl('32·stat4.stack',{cite:'the event-stack technique',mk:()=>({n:pick([4,9,16,25,36,100])}),
  say:(p,x,nm)=>'one day’s change has a spread width of '+nm+', and the days are lined up on '+p.n+' events and averaged; give the spread width of the average, the noise independent',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,Q(RT_r32stat4(p.n))); return OK_r32stat4(r)?r:null; },
  w:(x,p)=>W_r32stat4(qd(x,Q(RT_r32stat4(p.n))),[['the width is divided by the number of events, not its root',qd(x,Q(p.n))],['averaging is taken to leave the width',x],['the width is multiplied by the root',qm(x,Q(RT_r32stat4(p.n)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ √'+p.n+' = '+r});
/* scrambled-copy: a record first of itself and N − 1 copies has a chance of at most 1/N, here in percent */
nl('32·stat4.rank',{cite:'the scrambled-copy technique',mk:()=>({}),
  say:(p,x,nm)=>'a record’s measure ranks first against '+nm+' scrambled copies; give the most the chance of that can be with no structure beyond the spectrum, in percent',
  f:x=>{ const n=wh(x); if(!n||n<3) return null; const r=Q(100,n+1); return OK_r32stat4(r)?r:null; },
  w:x=>{ const n=wh(x); return n?W_r32stat4(Q(100,n+1),[['the record itself is not counted among the N',Q(100,n)],['the chance is taken as one in two, first or not',Q(50)],['the count of copies is taken as the percent',Q(n)]]):[]; },
  ln:(x,p,r)=>'1/('+qs(x)+' + 1) = 100 ÷ '+(wh(x)+1)+' percent = '+r});
/* gyro-noise: the angle error from jitter is the angle walk times the root of the time */
nl('32·stat4.walk',{cite:'the gyro-noise technique',mk:()=>({t:pick([4,9,16,25,100,400])}),
  say:(p,x,nm)=>'a still gyro’s angle walk, read at one second on the −½ line, is '+nm+' hundredths of a degree; give its angle error from jitter after '+p.t+' seconds, in hundredths of a degree',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qm(x,Q(RT_r32stat4(p.t))); return OK_r32stat4(r)?r:null; },
  w:(x,p)=>W_r32stat4(qm(x,Q(RT_r32stat4(p.t))),[['the error is taken to grow as the time',qm(x,Q(p.t))],['the error is divided by the root',qd(x,Q(RT_r32stat4(p.t)))],['the reading at one second is taken to hold',x]]),
  ln:(x,p,r)=>qs(x)+' × √'+p.t+' = '+r});
/* gyro-noise: overlapping blocks of length τ, one starting at every second of a record of N seconds */
nl('32·stat4.blocks',{cite:'the gyro-noise technique',mk:()=>({t:pick([10,20,50,100])}),
  say:(p,x,nm)=>'a still gyro is logged for '+nm+' seconds, and blocks '+p.t+' seconds long are started at every second so they overlap; give how many whole blocks fit',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2*p.t&&n<=999?Q(n-p.t+1):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r32stat4(Q(n-p.t+1),[['the blocks are laid end to end',n%p.t===0?Q(n/p.t):null],['the 1 is left off',Q(n-p.t)],['every second is taken to start a whole block',Q(n)]]):[]; },
  ln:(x,p,r)=>qs(x)+' − '+p.t+' + 1 = '+r});
sd('32·stat4.seed','32·stat4','gains, passes, records and copies',()=>pick([pick([Q(1,2),Q(1,3),Q(2,3),Q(3,4),Q(1,4)]),pick([Q(1,2),Q(2,3),2,3,4]),pick([99,19,9,120,240,360]),pick([1,2,3,5])]));
//@st
SING['kelvin metres a second']='kelvin metre a second';
/* co-wobble: the co-spread of upward wind and temperature to the heat carried, × air's density 1.2 × its heat 1005 */
const DV_r32stat4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!isFinite(v.p/v.q)) return false; const f=v.p/v.q; if(f<1||f>=1000) return false; const t=Math.round(f*10); return Math.abs(f*10-t)<1e-9; };
const HW_r32stat4=x=>{ const o=[]; for(const [v,why] of [[qm(x,Q(1005)),'the air’s density is left out'],[qd(qm(x,Q(1005)),Q(6,5)),'the density divides instead of multiplies'],[qm(x,Q(1200)),'the heat a kilogram is rounded to 1000 before the density is put on'],[qm(x,Q(1005*12)),'the density is read as 12, not 1.2'],[qm(x,Q(6,5)),'the air’s heat a kilogram is left out']]){ if(DV_r32stat4(v)&&!qe(v,qm(x,Q(1206)))&&!o.some(z=>qe(z[0],v))) o.push([v,why]); } return o.slice(0,3); };
T('32·stat4.heat','32·stat4','kelvin metres a second','watts a square metre','the co-wobble technique',
  q=>{ const r=qm(q.v,Q(1206)); return DV_r32stat4(r)&&HW_r32stat4(q.v).length===3?{}:null; },
  ()=>'that is the average product of the departures of the upward wind and the temperature over half an hour, the axes turned so the average upward wind is 0; times the air’s density, 1.2 kg a cubic metre, and its heat, 1005 joules a kilogram a kelvin, it is the heat carried: find it in watts a square metre',
  (p,x)=>qm(x,Q(1206)),
  (p,x)=>HW_r32stat4(x));
/* co-wobble: the heat carried through each square metre to the heat a whole field gives the air */
const DVW_r32stat4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)||!isFinite(v.p/v.q)) return false; const B={watts:[-9,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const FW_r32stat4=(x,A)=>{ const o=[]; for(const [v,why] of [[qm(x,Q(A)),'the watts are not turned into kilowatts'],[qd(qm(x,Q(A)),Q(1000000)),'the watts are taken as kilowatts and turned again'],[qd(x,Q(A,1000)),'the heat is divided by the area'],[qd(qm(x,Q(A)),Q(100)),'a hundred watts are taken to a kilowatt']]){ if(DVW_r32stat4(v,'kilowatts')&&!qe(v,qd(qm(x,Q(A)),Q(1000)))&&!o.some(z=>qe(z[0],v))) o.push([v,why]); } return o.slice(0,3); };
T('32·stat4.field','32·stat4','watts a square metre','kilowatts','the co-wobble technique',
  q=>{ const A=pk([1000,2000,5000,10000].filter(A=>DVW_r32stat4(qd(qm(q.v,Q(A)),Q(1000)),'kilowatts')&&FW_r32stat4(q.v,A).length===3)); return A?{A}:null; },
  p=>'that is the heat the wind carries up through each square metre of a field, by the co-wobble technique; the field is '+p.A.toLocaleString('en-US')+' square metres: find the heat the whole field gives the air, in kilowatts',
  (p,x)=>qd(qm(x,Q(p.A)),Q(1000)),
  (p,x)=>FW_r32stat4(x,p.A));
//@src
S('32·stat4.s_cov','32·stat4','kelvin metres a second','a mast over a field',()=>{ const c=pk([[Q(1,10),'1/10'],[Q(1,20),'1/20'],[Q(1,5),'1/5'],[Q(1,4),'1/4'],[Q(1,2),'1/2'],[Q(3,20),'3/20']]), w=pk(WHO); return {v:c[0],story:w+' averages the product of the upward wind’s and the temperature’s departures on a mast at '+AT()+' over a sunny half hour: '+c[1]+' kelvin metres a second.'}; });
