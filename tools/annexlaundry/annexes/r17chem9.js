/* 17·chem9 Which Plot Turns a Curve Into a Straight Line? (chemistry, rung 17). Techniques: wear-power, grain-power, fill-share,
   chain-calming, stretched-decay, fill-power, log-time-shift, setting-point, holding-ratio.
   Numbers only from the page: drift 10 mV after 1000 s and 20 after 32,000 s, wear power 0.2; copper depth as the square root of time;
   creep rate as grain size to the minus 2 (through) or minus 3 (round); the loam 0.43 full and 0.08 dry-hard; friction numbers 0.0045
   plain, 0.0020 with chains, 0.0009 at the limit; a stretched decay's minus log of the share is (t/τ)^β; the fill power 4 for spheres
   that keep appearing, 3 for spheres all started at once; 1 h at 110 °C about 680 h at 100 °C, so a minute there about 34/3 hours; the setting point 2p² = 1, and
   1/(f − 1) for one kind with f arms. Other ratios, sizes and times are made-up cases, kept to whole powers so the logs come out exact.
   No link: the holding-ratio technique reads a slope and a crossing off a plotted line; its give-back rate, one over the crossing,
   comes out as twentieths at the page's numbers, too fine for a number link, and it has no amount of its own to carry. */
//@nl
const W_r17chem9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L_r17chem9=(n,b)=>{ let k=0, m=1; while(m<n&&k<20){ m*=b; k++; } return m===n?k:null; };
/* wear-power: the drift multiplied by s when the time is multiplied by sᵏ, so the slope of log drift against log time is 1/k */
nl('17·chem9.wear',{cite:'the wear-power technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a slow drift is read at a raised temperature, and it is '+nm+' times as big when the time is '+(x&&x.q===1&&x.p>=2&&x.p<=9?Math.pow(x.p,p.k).toLocaleString('en-US'):'that to the power '+p.k)+' times as long; give the wear power, the slope of log drift against log time',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=9&&Math.pow(n,p.k)<=99999?Q(1,p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17chem9(Q(1,p.k),[['the slope is turned over',p.k],['the drift ratio is taken as the power',n],['the time’s log is taken one too few',p.k>2?Q(1,p.k-1):null],['the time’s log is taken one too many',Q(1,p.k+1)]]); },
  ln:(x,p,r)=>'n = log '+qs(x)+' ÷ log '+qs(x)+'^'+p.k+' = log '+qs(x)+' ÷ ('+p.k+' log '+qs(x)+') = '+r});
/* grain-power: grains made k times as wide divide the creep rate by k² through the grains or k³ round them */
nl('17·chem9.grain',{cite:'the grain-power technique',mk:()=>({c:pick([2,3])}),
  say:(p,x,nm)=>'a fine-grained alloy creeps by single atoms '+(p.c===3?'along the grain boundaries, round-grain creep':'through the inside of each grain, through-grain creep')+'; its grains are made '+nm+' times as wide at the same load and temperature: give how many times slower it creeps',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=9&&Math.pow(n,p.c)<=999?Q(Math.pow(n,p.c)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17chem9(Q(Math.pow(n,p.c)),[['the other path’s power is used',Math.pow(n,5-p.c)],['the rate is taken to fall in proportion to the grain size',n],['the size is multiplied by the power, not raised to it',n*p.c],['the slope against load is used',1]]); },
  ln:(x,p,r)=>'rate ∝ d^−'+p.c+': '+qs(x)+'^'+p.c+' = '+r+' times slower'});
/* fill-share: water held, in percent of the soil's volume, to the fill share (held − 8)/(43 − 8) */
nl('17·chem9.fill',{cite:'the fill-share technique',mk:()=>pick([{s:'the page’s loam',a:43,b:8},{s:'a sandy soil',a:40,b:4},{s:'a clay',a:50,b:20},{s:'a silt',a:45,b:5},{s:'a peat',a:80,b:20}]),
  say:(p,x,nm)=>p.s+' holds '+p.a+' percent of its volume as water when soaked and keeps '+p.b+' percent even dried hard; at one suction it holds '+nm+' percent: give its fill share',
  f:(x,p)=>qpos(x)&&qlt(Q(p.b),x)&&qlt(x,Q(p.a))?qd(qsub(x,Q(p.b)),Q(p.a-p.b)):null,
  w:(x,p)=>W_r17chem9(qd(qsub(x,Q(p.b)),Q(p.a-p.b)),[['the dry-hard amount is left out',qd(x,Q(p.a))],['the dry-hard amount is taken off the top only',qd(qsub(x,Q(p.b)),Q(p.a))],['the dry-hard amount is taken off the bottom only',qd(x,Q(p.a-p.b))],['the share still empty is given',qsub(Q(1),qd(qsub(x,Q(p.b)),Q(p.a-p.b)))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.b+') ÷ ('+p.a+' − '+p.b+') = '+qs(qsub(x,Q(p.b)))+' ÷ '+(p.a-p.b)+' = '+r});
/* chain-calming: the drag saved, 1 − f over plain f, with f in ten-thousandths and the plain line at 45 */
nl('17·chem9.drag',{cite:'the chain-calming technique',mk:()=>({}),
  say:(p,x,nm)=>'swirling water in a pipe has friction number 45 ten-thousandths on the plain line, and with a few long chains added it reads '+nm+' ten-thousandths at the same Reynolds number; give the share of the drag saved',
  f:x=>qpos(x)&&!qlt(x,Q(9))&&qlt(x,Q(45))?qsub(Q(1),qd(x,Q(45))):null,
  w:x=>W_r17chem9(qsub(Q(1),qd(x,Q(45))),[['the share kept is given, not the share saved',qd(x,Q(45))],['the saving is measured against the limiting line',qlt(Q(9),x)?qsub(qd(x,Q(9)),Q(1)):null],['the ratio is turned over',qd(Q(45),x)],['the plain friction number is taken off the measured one',null]]),
  ln:(x,p,r)=>'1 − '+qs(x)+'/45 = '+r});
/* stretched-decay: minus the log of the share left is (t/τ) to the power β */
nl('17·chem9.stretch',{cite:'the stretched-decay technique',mk:()=>({b:pick([2,3])}),
  say:(p,x,nm)=>'a stretched decay has stretch power 1/'+p.b+', and the time is '+nm+' times its time constant; give minus the natural log of the share left, (t/τ) to the stretch power',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2) return null; const r=Math.round(Math.pow(n,1/p.b)); return Math.pow(r,p.b)===n&&r>=2?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), r=Math.round(Math.pow(n,1/p.b)); return W_r17chem9(Q(r),[['the time is multiplied by the power, not raised to it',qd(x,Q(p.b))],['the decay is taken as first order, power 1',n],['the power is turned round',n*n<=999?Math.pow(n,p.b):null],['the root is taken one time too few',p.b===3?Math.round(Math.sqrt(n))**2===n?Math.round(Math.sqrt(n)):null:null]]); },
  ln:(x,p,r)=>'−ln y = ('+qs(x)+')^(1/'+p.b+') = '+r});
/* fill-power: minus the log of the share not yet crystallised grows as tⁿ, so time × k multiplies it by kⁿ */
nl('17·chem9.avrami',{cite:'the fill-power technique',mk:()=>pick([{n:4,s:'sphere crystals that keep appearing'},{n:3,s:'sphere crystals all started at once'}]),
  say:(p,x,nm)=>'a melt fills with '+p.s+', fill power '+p.n+'; give how many times as big minus the log of the share not yet crystallised is at a time '+nm+' times as long',
  f:(x,p)=>{ const k=wh(x); return k&&k>=2&&Math.pow(k,p.n)<=999?Q(Math.pow(k,p.n)):null; },
  w:(x,p)=>{ const k=wh(x); return W_r17chem9(Q(Math.pow(k,p.n)),[['the time is multiplied by the power, not raised to it',k*p.n],['the other fill power is used',Math.pow(k,7-p.n)],['the growth is taken in proportion to time',k],['one power too few is used',Math.pow(k,p.n-1)]]); },
  ln:(x,p,r)=>qs(x)+'^'+p.n+' = '+r});
/* setting-point: one kind with f arms sets at p = 1/(f − 1) */
nl('17·chem9.gel',{cite:'the setting-point technique',mk:()=>({}),
  say:(p,x,nm)=>'a branching mix is made of one kind of unit with '+nm+' arms that link to each other; give the linked share at which it first sets, when each unit leads on to one new unit',
  f:x=>{ const f=wh(x); return f&&f>=3&&f<=13?Q(1,f-1):null; },
  w:x=>{ const f=wh(x); return W_r17chem9(Q(1,f-1),[['every arm is counted as leading on, the one came in by too',Q(1,f)],['setting is taken at half the arms linked',Q(1,2)],['the arms are counted twice, as if two kinds',Q(1,2*(f-1))],['the share is taken as the further arms',f-1]]); },
  ln:(x,p,r)=>'(f − 1)p = 1: p = 1/('+qs(x)+' − 1) = '+r});
sd('17·chem9.values','17·chem9','ratios, sizes, readings and shares',()=>pick([pick([4,8,16,32,1024,9,100,1000,27,64,25]),pick([2,3,4,5,6,7]),pick([15,22,29,36,43,12,25,30]),pick([9,15,18,27,30,36,40]),pick([Q(1,2),Q(2,3),Q(3,4),Q(1,3)])]));
//@st
const SI_r17chem9=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chem9=v=>nice(v)&&SI_r17chem9(v);
const V_r17chem9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chem9(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* wear-power: millivolts of drift at one time to the drift at a time r times as long, r to the wear power */
T('17·chem9.drift','17·chem9','millivolts','millivolts','the wear-power technique',
  q=>{ const m=pk([[Q(1,5),32,2],[Q(1,5),1024,4],[Q(1,2),4,2],[Q(1,2),100,10],[Q(1,2),9,3],[Q(1,3),8,2]].filter(m=>OK_r17chem9(qm(q.v,Q(m[2])))&&qf(q.v)*m[2]<=999)); return m?{n:m[0],r:m[1],k:m[2]}:null; },
  p=>'that is the drift of a chip’s switching voltage after a bake at a raised temperature; the drift grows as time to the wear power '+qs(p.n)+', and the bake is carried on to '+p.r.toLocaleString('en-US')+' times as long: find the drift then, in millivolts',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17chem9(qm(x,Q(p.k)),[[qm(x,Q(p.r)),'the drift is taken to grow in proportion to time'],[qm(x,qm(Q(p.r),p.n)),'the time ratio is multiplied by the power, not raised to it'],[x,'the drift is taken to have stopped'],[qd(x,Q(p.k)),'the factor is used the wrong way']]));
/* log-time-shift: minutes of a test at 110 °C to the hours of the same change at the glass temperature, 100 °C, about 680 times */
T('17·chem9.shift','17·chem9','minutes','hours','the log-time-shift technique',
  q=>OK_r17chem9(qm(q.v,Q(34,3)))&&qf(q.v)*34/3<=999?{}:null,
  ()=>'that is how long a test runs on a glassy plastic at 110 °C, ten degrees above its glass temperature of 100 °C; the shift there is about −2.83, so its slow changes run about 680 times as fast as at 100 °C: find how long the same change takes at 100 °C, in hours',
  (p,x)=>qm(x,Q(34,3)),
  (p,x)=>V_r17chem9(qm(x,Q(34,3)),[[qm(x,Q(680)),'the minutes are left as minutes but called hours'],[qd(x,Q(40800)),'the curve is slid the wrong way along log time'],[qm(x,Q(17,15)),'the shift is taken one tenfold short, 68'],[qd(x,Q(60)),'the factor is left out and only the minutes turned to hours']]));
//@src
S('17·chem9.s_test','17·chem9','minutes','a short test on a hot plastic',()=>{ const n=pk([15,30,45,60,6,90]), w=pk(WHO); return {v:Q(n),story:w+' runs a creep test on a glassy plastic at 110 °C at '+AT()+' for '+n+' minutes.'}; });
S('17·chem9.s_bake','17·chem9','millivolts','a baked test chip',()=>{ const n=pk([5,10,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' bakes test chips at 125 °C at '+AT()+' and reads a drift of '+n+' millivolts in their switching voltage.'}; });
