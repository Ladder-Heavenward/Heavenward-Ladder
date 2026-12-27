/* 8·phys6 How Much Exposure Is Too Much? (light and optics, rung 8). Techniques: exposure, response-table, peak, trade-off, range,
   failure-median. Numbers only from the page: exposure = brightness × time (400 lux for 1/100 s, 800 for 1/200, 200 for 1/50: 4 lux s);
   a stop doubles exposure, 4 to 64 lux s is four stops; working range stops 5 to 9, four stops, 2⁴ = 16 times; amplifier output over
   input 100 while faithful, 0.1 mV to 80 mV, supply limit 10 V, range 800 holding 9 doublings (2⁹ = 512); a batch of 20 parts, the
   failure median where the count first reaches half, 35 W against 10 W in use. Other gains and working levels are made-up cases.
   New unit: lux seconds (exposure, which no unit of the live web means).
   No link: the peak technique (the peak lies between two rows whose steps change sign: a reading of a table, nothing computed) and
   the trade-off technique (rows kept by two inequalities: a choice of rows, not an amount). */
//@nl
const W3_r08phys6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r08phys6=n=>{ let k=0; while(Math.pow(2,k+1)<=n) k++; return k; };
/* exposure: the stops between two exposures, counted as doublings */
nl('8·phys6.stops',{cite:'the exposure technique',mk:()=>({}),
  say:(p,x,nm)=>'one film’s exposure is '+nm+' times another’s; give how many stops apart they are, a stop being one doubling of exposure',
  f:x=>{ const n=wh(x); if(!(n>=2)||n>4096||(n&(n-1))!==0) return null; return Q(L2_r08phys6(n)); },
  w:x=>{ const n=wh(x), k=L2_r08phys6(n); return W3_r08phys6(Q(k),[['the times are halved, as if each stop added two',n/2],['the stops are counted from 1, one too many',k+1],['each stop is taken to add one, not to double',n-1],['the first doubling is left out',k-1]]); },
  ln:(x,p,r)=>qs(x)+' = 2 to the power '+r+', so '+r+' stop'+(r==='1'?'':'s')});
/* response-table: a working range of n stops lets the brightest part be 2ⁿ times the dimmest */
nl('8·phys6.latitude',{cite:'the response-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a film’s working range, the run of equal steps in its response table, is '+nm+' stops wide; give how many times brighter the brightest part of a scene can be than the dimmest and still be told apart step for step',
  f:x=>{ const n=wh(x); return n>=1&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W3_r08phys6(Q(Math.pow(2,n)),[['the stops are taken as the times',n],['each stop is taken to add two times, not to double',2*n],['the rows are counted, one more than the stops between them',Math.pow(2,n+1)],['the stops are squared',n*n]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* range: the useful range counted in whole doublings */
nl('8·phys6.doublings',{cite:'the range technique',mk:()=>({}),
  say:(p,x,nm)=>'an amplifier’s useful range, its largest faithful input over its smallest picked out above the hiss, is '+nm+'; give how many whole doublings it holds',
  f:x=>{ if(!qpos(x)||!qlt(Q(2),x)||qlt(Q(99999),x)) return null; return Q(L2_r08phys6(x.p/x.q)); },
  w:x=>{ const k=L2_r08phys6(x.p/x.q); return W3_r08phys6(Q(k),[['the doubling past the range is counted too',k+1],['the range is halved once, not counted in doublings',qd(x,Q(2))],['the doublings are counted from 1 as the first, one short',k-1]]); },
  ln:(x,p,r)=>'2 to the power '+r+' = '+Math.pow(2,+r)+' ≤ '+qs(x)+' < '+Math.pow(2,+r+1)+': '+r+' doublings'});
/* failure-median: the count of failures so far that marks the failure median of a batch */
nl('8·phys6.half',{cite:'the failure-median technique',mk:()=>({}),
  say:(p,x,nm)=>'a batch of '+nm+' parts is tested at rising levels, and the failures so far are counted at each; give the count that, first reached, marks the failure median',
  f:x=>{ const n=wh(x); return n>=4&&n<=999?Q(Math.ceil(n/2)):null; },
  w:x=>{ const n=wh(x), r=Math.ceil(n/2); return W3_r08phys6(Q(r),[['the whole batch is waited for',n],['a quarter of the batch is taken, the lower quartile',Math.ceil(n/4)],['the count one past half is taken',r+1],['half the batch is taken to fail at the first level',Math.floor(n/2)]]); },
  ln:(x,p,r)=>'half of '+qs(x)+(wh(x)%2?' is '+qs(Q(wh(x),2))+', so the count first reaches it at ':' = ')+r});
sd('8·phys6.counts','8·phys6','stops, batches and exposure ratios',()=>pick([pick([2,4,8,16,32,64,128]),pick([3,4,5,6]),pick([20,21,30,40,50]),pick([800,100,500,1000])]));
//@st
const V3_r08phys6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>1000||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['lux seconds']='lux second';
/* exposure: brightness in lux, falling for 1/n of a second, to exposure in lux seconds */
T('8·phys6.expose','8·phys6','lux','lux seconds','the exposure technique',
  q=>{ if(!(q.v.p>0)) return null; const n=pk([2,25,50,100,200,250,500].filter(n=>nice(qd(q.v,Q(n)))&&qf(q.v)<=60000)); return n?{n}:null; },
  p=>'that is the brightness of the light falling on a film, and the shutter lets it fall for 1/'+p.n+' of a second; exposure is brightness times time: find the exposure in lux seconds',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V3_r08phys6(qd(x,Q(p.n)),[[qm(x,Q(p.n)),'the shutter’s 1/'+p.n+' is taken as '+p.n+' seconds'],[x,'the time is left out, as if brightness alone were the exposure'],[qd(x,Q(2*p.n)),'the time is halved as if the lens were opened one setting'],[qa(x,Q(1,p.n)),'brightness and time are added']]));
/* exposure: n stops more multiply an exposure by 2ⁿ (same unit: a change, not a new quantity) */
T('8·phys6.stopup','8·phys6','lux seconds','lux seconds','the exposure technique',
  q=>{ if(!(q.v.p>0)) return null; const k=pk([1,2,3,4].filter(k=>nice(qm(q.v,Q(Math.pow(2,k))))&&qf(q.v)*Math.pow(2,k)<=5000)); return k?{k}:null; },
  p=>'that is a film’s exposure, and the photographer gives it '+p.k+' stop'+(p.k===1?'':'s')+' more, each stop one doubling of exposure: find the new exposure in lux seconds',
  (p,x)=>qm(x,Q(Math.pow(2,p.k))),
  (p,x)=>V3_r08phys6(qm(x,Q(Math.pow(2,p.k))),[[qm(x,Q(2*p.k)),'the stops are doubled, not 2 taken to their power'],[qa(x,Q(p.k)),'each stop is taken to add one lux second'],[qm(x,Q(Math.pow(2,p.k+1))),'one stop too many is counted'],[qd(x,Q(Math.pow(2,p.k))),'more stops are taken to mean less light'],[qm(x,Q(p.k+1)),'each stop is taken to add the first exposure again']]));
/* exposure: the time the shutter must stay open for a needed exposure under a given brightness */
T('8·phys6.shutter','8·phys6','lux seconds','seconds','the exposure technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const b=pk([100,200,400,800,1000].filter(b=>nice(qd(q.v,Q(b))))); return b?{b}:null; },
  p=>'that is the exposure a film needs, and the light falling on it is '+p.b+' lux; exposure is brightness times time: find how long the shutter must stay open, in seconds',
  (p,x)=>qd(x,Q(p.b)),
  (p,x)=>V3_r08phys6(qd(x,Q(p.b)),[[qm(x,Q(p.b)),'the exposure is multiplied by the brightness'],[qd(Q(p.b),x),'the brightness is divided by the exposure'],[qd(x,Q(2*p.b)),'the lens is taken one setting wider, doubling the brightness']]));
/* range: input in millivolts to output in volts, output over input fixed while faithful */
T('8·phys6.gain','8·phys6','millivolts','volts','the range technique',
  q=>{ if(!(q.v.p>0)) return null; const g=pk([20,50,100,200].filter(g=>qf(q.v)*g/1000<=10&&qf(q.v)>=0.1&&nice(qm(q.v,Q(g,1000))))); return g?{g}:null; },
  p=>'that is a signal fed into an amplifier inside its faithful range, where the output over the input stays '+p.g+'; a volt is a thousand millivolts: find the output in volts',
  (p,x)=>qm(x,Q(p.g,1000)),
  (p,x)=>V3_r08phys6(qm(x,Q(p.g,1000)),[[qm(x,Q(p.g)),'the millivolts are not turned into volts'],[qd(x,Q(p.g*1000)),'the input is divided by the ratio'],[qm(x,Q(p.g,100)),'a volt is taken as a hundred millivolts']]));
/* range: largest faithful input over the smallest picked out above the hiss */
T('8·phys6.span','8·phys6','millivolts','times','the range technique',
  q=>{ if(!(q.v.p>0)) return null; const s=pk([Q(1,10),Q(1,5),Q(1,2),Q(1)].filter(s=>qf(q.v)>qf(s)*2&&nice(qd(q.v,s))&&qf(qd(q.v,s))<=20000)); return s?{s}:null; },
  p=>'that is the largest input an amplifier copies faithfully, and the smallest it picks out above its hiss is '+qs(p.s)+' millivolt'+(qe(p.s,Q(1))?'':'s')+'; the useful range is the largest over the smallest: find it',
  (p,x)=>qd(x,p.s),
  (p,x)=>V3_r08phys6(qd(x,p.s),[[qa(x,qn(p.s)),'the range is taken as a difference, not a ratio'],[qm(x,p.s),'the largest is multiplied by the smallest'],[qd(p.s,x),'the smallest is divided by the largest']]));
/* failure-median: the safety margin, the failure median over the working level */
T('8·phys6.margin','8·phys6','watts','times','the failure-median technique',
  q=>{ if(!(q.v.p>0)) return null; const w=pk([5,10,20,25].filter(w=>qf(q.v)>w&&nice(qd(q.v,Q(w))))); return w?{w}:null; },
  p=>'that is the failure median of a batch of output parts, the level at which half of them have failed, and in use each part carries '+p.w+' watts; the safety margin is the failure median over the working level: find it',
  (p,x)=>qd(x,Q(p.w)),
  (p,x)=>V3_r08phys6(qd(x,Q(p.w)),[[qa(x,Q(-p.w)),'the working level is taken away, not divided into'],[qd(Q(p.w),x),'the working level is divided by the failure median'],[qd(x,Q(2*p.w)),'the failure median is halved first, as if half the batch were the margin']]));
//@src
S('8·phys6.s_wall','8·phys6','lux','light on a wall',()=>{ const n=pk([100,200,400,800,1000,1600]), w=pk(WHO); return {v:Q(n),story:w+' holds a light meter to a brick wall at '+AT()+': '+n.toLocaleString('en-US')+' lux.'}; });
S('8·phys6.s_batch','8·phys6','watts','a batch of tested parts',()=>{ const n=pk([30,35,40,50,60,75]), w=pk(WHO); return {v:Q(n),story:w+' tests a batch of output parts at rising power at '+AT()+': half of them have failed at '+n+' watts.'}; });
