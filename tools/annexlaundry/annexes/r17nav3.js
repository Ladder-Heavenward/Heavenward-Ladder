/* 17·nav3 What Do Weather Scales and Indices Measure? (navigation, rung 17). Techniques: sea-look, humidity, kept-temperature,
   seeing-range, bright-cloud, storm-limit, swing-number, ground-voltage. Numbers only from the page: v ≈ 0.836 B^(3/2), the push as B³;
   the air's vapour = the full value at the wet reading less 0.00066 × 1000 hPa = 0.66 hPa a degree of gap; relative humidity the air's
   vapour over the full one; the weather services' range 3.0/σ; dimming depth as the cube root of the drop count; the engine's share
   (T_hot − T_cold)/T_hot with cloud tops at 200 K (300 K sea: 1/3); the swing table 0, 5, 10, 20, 40, 70, 120, 200, 330, 500 nT for step 9 from 500, and
   five times it far north (step 9 from 2500); line voltage = ground field × length (2 V/km × 200 km), current = voltage over the loop's
   resistance (400 V over 4 ohms). Wind forces, readings, haze rates and fields in the links are made-up cases.
   No link: the kept-temperature technique's power 0.286 and e^(Lw/c_pT) are not exact; the 3.912 = ln 50 of the dark-object range and the
   reflected share τ/(τ + 7.7) give no small fractions; the storm's top wind √(ε C_k/C_d Δk) is exact only at the page's figures and its
   slips are roots that are not. */
//@nl
const W_r17nav3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R3_r17nav3=x=>{ if(!x||!(x.p>0)) return null; const a=Math.round(Math.cbrt(x.p)), b=Math.round(Math.cbrt(x.q)); return a*a*a===x.p&&b*b*b===x.q?Q(a,b):null; };
/* sea-look: speed goes as B^(3/2) and the push as speed², so the push goes as B³ */
nl('17·nav3.push',{cite:'the sea-look technique',mk:()=>({b:pick([2,3,4])}),
  say:(p,x,nm)=>'the wind is logged as force '+nm+' on the sea-look scale; its speed goes as the force number to the power three halves and its push on a sail as the speed squared: give how many times as hard it pushes as a force '+p.b+' wind',
  f:(x,p)=>{ const B=wh(x); if(!B||B<1||B>12||B===p.b) return null; const r=Q(B*B*B,p.b*p.b*p.b); return sm(r)&&W_r17nav3(r,PU_r17nav3(x,p)).length>=3?r:null; },
  w:(x,p)=>W_r17nav3(Q(x.p*x.p*x.p,p.b*p.b*p.b),PU_r17nav3(x,p)),
  ln:(x,p,r)=>'('+qs(x)+' ÷ '+p.b+')³ = '+r});
/* humidity: the air's vapour is the full value at the wet reading less 0.66 hPa for each degree of gap */
nl('17·nav3.vapour',{cite:'the humidity technique',mk:()=>({g:pick([2,3,4,5,6,7,8,10])}),
  say:(p,x,nm)=>'at the wet thermometer’s reading air holding all the vapour it can has a vapour pressure of '+nm+' hPa; the dry one reads '+p.g+' degrees higher, and at an air pressure of 1000 hPa about 0.66 hPa comes off for each degree of gap: give the air’s own vapour pressure, in hPa',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qsub(x,Q(66*p.g,100)); return qpos(r)&&sm(r)&&W_r17nav3(r,VC_r17nav3(x,p)).length>=3?r:null; },
  w:(x,p)=>W_r17nav3(qsub(x,Q(66*p.g,100)),VC_r17nav3(x,p)),
  ln:(x,p,r)=>qs(x)+' − 0.66 × '+p.g+' = '+r});
/* humidity: relative humidity is the air's vapour pressure over the full one at the air's own temperature */
nl('17·nav3.rh',{cite:'the humidity technique',mk:()=>({s:pick([20,25,30,40,50])}),
  say:(p,x,nm)=>'the air’s own vapour pressure is '+nm+' hPa, and at the dry thermometer’s reading air holding all it can would have '+p.s+' hPa: give the relative humidity, in per cent',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(p.s))) return null; const r=qd(qm(x,Q(100)),Q(p.s)); return sm(r)&&W_r17nav3(r,RC_r17nav3(x,p)).length>=3?r:null; },
  w:(x,p)=>W_r17nav3(qd(qm(x,Q(100)),Q(p.s)),RC_r17nav3(x,p)),
  ln:(x,p,r)=>'100 × '+qs(x)+' ÷ '+p.s+' = '+r});
/* seeing-range: the weather services' range 3.0 ÷ σ for a haze rate σ a km */
nl('17·nav3.range',{cite:'the seeing-range technique',mk:()=>({}),
  say:(p,x,nm)=>'the haze takes away the same share of contrast each metre, at a haze rate of '+nm+' a km; give the distance a weather service names with certainty, 3.0 over the rate, in km',
  f:x=>{ if(!qpos(x)) return null; const r=qd(Q(3),x); return sm(r)&&W_r17nav3(r,[['the rate is multiplied by 3',qm(x,Q(3))],['the rate is divided by 3',qd(x,Q(3))],['the 3.912 for a dark object at 0.02 is rounded to 4',qd(Q(4),x)],['the rate itself is taken as the distance',x]]).length>=3?r:null; },
  w:x=>W_r17nav3(qd(Q(3),x),[['the rate is multiplied by 3',qm(x,Q(3))],['the rate is divided by 3',qd(x,Q(3))],['the 3.912 for a dark object at 0.02 is rounded to 4',qd(Q(4),x)],['the rate itself is taken as the distance',x]]),
  ln:(x,p,r)=>'3.0 ÷ '+qs(x)+' = '+r});
/* bright-cloud: with the water fixed the dimming depth grows as the cube root of the drop count */
nl('17·nav3.drops',{cite:'the bright-cloud technique',mk:()=>({}),
  say:(p,x,nm)=>'a sheet of cloud keeps its water but has '+nm+' times as many drops; give how many times as deep its dimming depth is',
  f:x=>{ const r=R3_r17nav3(x); return r&&!qe(r,Q(1))?r:null; },
  w:x=>W_r17nav3(R3_r17nav3(x),[['the depth is taken to grow as the count',x],['the depth is taken to grow as the square root of the count',(n=>{ const a=Math.round(Math.sqrt(n.p)), b=Math.round(Math.sqrt(n.q)); return a*a===n.p&&b*b===n.q?Q(a,b):null; })(x)],['the count is divided by 3 instead of rooted',qd(x,Q(3))],['the depth is taken to fall as the drops shrink',qd(Q(1),R3_r17nav3(x)||Q(1))]]),
  ln:(x,p,r)=>'∛'+qs(x)+' = '+r});
/* storm-limit: the engine's share, the gap between sea and cloud tops at 200 K over the sea's temperature */
const CC_r17nav3=x=>[['the gap is put over the cold side',qd(x,Q(200))],['the cold side over the hot is taken',qd(Q(200),qa(x,Q(200)))],['the gap is read as a share of 100',qd(x,Q(100))],['the gap is put over the sum of gap and cold side, then halved',qd(x,qm(Q(2),qa(x,Q(200))))]];
nl('17·nav3.cap',{cite:'the storm-limit technique',mk:()=>({}),
  say:(p,x,nm)=>'air takes heat from a warm sea '+nm+' K warmer than the cloud tops at 200 K where it sends it out; give the heat engine’s share, the most of the heat it can turn into work',
  f:x=>{ const g=wh(x); if(!g||g<1||g>800) return null; const r=Q(g,200+g); return sm(r)&&W_r17nav3(r,CC_r17nav3(x)).length>=3?r:null; },
  w:x=>W_r17nav3(Q(x.p,200+x.p),CC_r17nav3(x)),
  ln:(x,p,r)=>qs(x)+' ÷ (200 + '+qs(x)+') = '+r});
/* swing-number: a swing in nT read against a table of edges growing by nearly equal factors, scaled for the station */
nl('17·nav3.swing',{cite:'the swing-number technique',mk:()=>pick([{k:1,s:'where step 9 starts at 500 nT'},{k:5,s:'far north, where step 9 starts at 2500 nT'}]),
  say:(p,x,nm)=>'a magnetic observatory '+p.s+', reads a largest swing of '+nm+' nT in three hours; its edges are '+[0,5,10,20,40,70,120,200,330,500].map(e=>e*p.k).join(', ')+' nT for steps 0 to 9: give the step',
  f:(x,p)=>{ const n=wh(x); if(!n||n<5*p.k||n>999) return null; const E=[0,5,10,20,40,70,120,200,330,500].map(e=>e*p.k); let K=0; E.forEach((e,i)=>{ if(n>=e) K=i; }); return K>=1&&W_r17nav3(Q(K),SW_r17nav3(n,K,p)).length>=3?Q(K):null; },
  w:(x,p)=>{ const n=x.p, E=[0,5,10,20,40,70,120,200,330,500].map(e=>e*p.k); let K=0; E.forEach((e,i)=>{ if(n>=e) K=i; }); return W_r17nav3(Q(K),SW_r17nav3(n,K,p)); },
  ln:(x,p,r)=>{ const E=[0,5,10,20,40,70,120,200,330,500].map(e=>e*p.k), K=+r; return E[K]+' ≤ '+qs(x)+(K<9?' < '+E[K+1]:'')+', so step '+r; }});
const PU_r17nav3=(x,p)=>[['the push is taken to grow as the force number',Q(x.p,p.b)],['the push is taken to grow as the speed, the force to the three halves, squared only once',(r=>r&&r.q===1?r:null)(Q(x.p*x.p,p.b*p.b))],['the push is taken as the square of the force',Q(x.p*x.p,p.b*p.b)],['the force numbers are subtracted and cubed',x.p>p.b?Q(Math.pow(x.p-p.b,3)):null]];
const VC_r17nav3=(x,p)=>[['a whole hectopascal is taken off for each degree',qsub(x,Q(p.g))],['the share is added, not taken off',qa(x,Q(66*p.g,100))],['the air’s pressure is left out of the share',qsub(x,Q(66*p.g,100000))],['the full value at the wet reading is taken as the air’s own',x]];
const RC_r17nav3=(x,p)=>[['the full value is put over the air’s',qd(Q(100*p.s),x)],['the two are subtracted',Q(p.s).p>x.p?qsub(Q(p.s),x):null],['the ratio is left as a share, not per cent',qd(x,Q(p.s))],['the vapour pressure in hPa is read as the per cent',x]];
const SW_r17nav3=(n,K,p)=>[['the edge below is read as the next step down',Q(K-1)],['the next step up is read',Q(K+1)],['the steps are taken as equal amounts of '+(500*p.k/9).toFixed(0)+' nT',Q(Math.floor(9*n/(500*p.k)))],['the station’s scale is ignored',(()=>{ const E=[0,5,10,20,40,70,120,200,330,500]; let k=0; E.forEach((e,i)=>{ if(n>=e) k=i; }); return Q(k); })()]];
sd('17·nav3.counts','17·nav3','force numbers, readings and counts',()=>pick([pick([4,6,8,9,12]),pick([18,21,24,26,32]),pick([8,27,64,125,1000]),pick([20,40,50,100,200]),pick([30,60,150,250,400,700])]));
//@st
const SI_r17nav3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17nav3=v=>!!v&&v.p>0&&v.q>=1&&v.p/v.q<=99999&&nice(v)&&SI_r17nav3(v);
const V_r17nav3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17nav3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r17nav3=a=>a.p/a.q;
const T0_r17nav3=T;
{ /* stations dealt only when the input is positive, the answer shows in four figures and three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17nav3(id,step,i,o,cite,mk.length>1?(q,c)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q,c); return p&&OK_r17nav3(f(p,q.v))&&w(p,q.v).length>=3?p:null; }:q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q); return p&&OK_r17nav3(f(p,q.v))&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* sea-look: the wind at force B₁ to the wind at force B₂, the speed going as B^(3/2) */
T('17·nav3.force','17·nav3','metres a second','metres a second','the sea-look technique',
  (q,c)=>{ const u=F_r17nav3(q.v); const m=pk([[1,4,Q(8)],[4,1,Q(1,8)],[2,8,Q(8)],[8,2,Q(1,8)],[3,12,Q(8)],[12,3,Q(1,8)],[1,9,Q(27)],[4,9,Q(27,8)],[9,1,Q(1,27)]].filter(([a,b,r])=>Math.abs(u-0.836*Math.pow(a,1.5))<=0.4*0.836*Math.pow(a,1.5)&&OK_r17nav3(qm(q.v,r)))); return m?{a:m[0],b:m[1],r:m[2]}:null; },
  p=>'that is a measured wind logged as force '+p.a+' on the sea-look scale, whose speed goes as the force number to the power three halves: find the wind at force '+p.b+', in metres a second',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r17nav3(qm(x,p.r),[[qm(x,Q(p.b,p.a)),'the speed is taken to grow as the force number'],[qm(x,Q(p.b*p.b,p.a*p.a)),'the power is taken as 2'],[qm(x,Q(p.b*p.b*p.b,p.a*p.a*p.a)),'the push’s power of 3 is used for the speed'],[qd(x,p.r),'the ratio is turned the wrong way']]));
/* ground-voltage: a line's length in km to the voltage along it, the ground's field times the length */
T('17·nav3.line','17·nav3','kilometres','volts','the ground-voltage technique',
  q=>{ const E=pk([Q(1,2),Q(1),Q(2),Q(3),Q(5)].filter(E=>OK_r17nav3(qm(q.v,E)))); return F_r17nav3(q.v)>=10&&F_r17nav3(q.v)<=2000&&E?{E}:null; },
  p=>'that is the length of a power line earthed at both ends, and a great magnetic storm drives an electric field of '+qs(p.E)+' V/km along the ground beneath it: find the voltage along the line, in volts',
  (p,x)=>qm(x,p.E),
  (p,x)=>V_r17nav3(qm(x,p.E),[[qd(x,p.E),'the length is divided by the field'],[qm(x,qm(p.E,Q(1000))),'the kilometres are turned to metres against a field a kilometre'],[qa(x,p.E),'the field is added to the length']]));
/* ground-voltage: the voltage along an earthed line to the near-steady current through its loop, voltage over resistance */
T('17·nav3.loop','17·nav3','volts','amps','the ground-voltage technique',
  q=>{ const R=pk([2,4,5,8,10].filter(R=>OK_r17nav3(qd(q.v,Q(R))))); return F_r17nav3(q.v)>=10&&F_r17nav3(q.v)<=5000&&R?{R}:null; },
  p=>'that is the voltage a magnetic storm drives along a long power line earthed at both ends through its transformers, and the loop through line and ground has a resistance of '+p.R+' ohms; the field changes over minutes, so it acts like a steady battery: find the current, in amps',
  (p,x)=>qd(x,Q(p.R)),
  (p,x)=>V_r17nav3(qd(x,Q(p.R)),[[qm(x,Q(p.R)),'the voltage is multiplied by the resistance'],[qd(Q(p.R),x),'the resistance is put over the voltage'],[qd(x,Q(2*p.R)),'the resistance is counted at each earthed end']]));
}
//@src
S('17·nav3.s_line','17·nav3','kilometres','a long power line',()=>{ const n=pk([100,150,200,300,400,600]), w=pk(WHO); return {v:Q(n),story:w+' looks up a power line on a grid map at '+AT()+': it runs '+n+' km, east to west.'}; });
