/* 17·chme2 How Much Power and Speed Does a Stirrer Need? (chemical engineering, rung 17). Techniques: blade, power-curve,
   blend-time, scale-up, lifting-speed, gas.
   Numbers only from the page: blade a third of the tank's width, baffles a tenth, blades a third to a quarter of the width off the
   floor; power figures 5 (flat disc), 1.3 (four tilted blades), 0.3 (winged); water 1000 kg a cubic metre, 0.001 Pa s; a blade 0.5 m
   at 2 turns a second; a syrup 50 Pa s, swirl ratio 10; 27.4 turns to blend for the flat disc, about 70 for the winged blade, at
   T/D = 3; scale-up at ten times the width; gas at drowning growing as the turns cubed (3 turns over 2 takes 3.4 times as much).
   Other speeds, widths, scales and thicknesses are made-up cases.
   No link: the lifting-speed technique's rule is fitted with powers 0.1, 0.45, 0.13, 0.2 and −0.85, none exact; the blend-time rule's
   power figure to the third is not exact for the figures the page gives, so its links start from the turns to blend. */
//@nl
const W_r17chme2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* power-curve: the swirl ratio of a 0.5 m blade at 2 turns a second in a liquid as heavy as water, ρnD²/μ */
nl('17·chme2.swirl',{cite:'the power-curve technique',mk:()=>({}),
  say:(p,x,nm)=>'a blade 0.5 m wide turns 2 times a second in a batch as heavy as water, 1000 kg a cubic metre, and '+nm+' Pa s thick; give its swirl ratio, density times turns a second times the width squared over the thickness',
  f:x=>qpos(x)?qd(Q(500),x):null,
  w:x=>W_r17chme2(qd(Q(500),x),[['the width is not squared',qd(Q(1000),x)],['the thickness is multiplied in, not divided',qm(Q(500),x)],['the ratio is turned over',qd(x,Q(500))],['the turns are left out',qd(Q(250),x)]]),
  ln:(x,p,r)=>'1000 × 2 × 0.5² ÷ '+qs(x)+' = 500 ÷ '+qs(x)+' = '+r});
/* blend-time: the turns made in the blend time go as the tank over the blade, squared */
nl('17·chme2.ratio',{cite:'the blend-time technique',mk:()=>({r:pick([2,4,6,Q(3,2),Q(5,2)])}),
  say:(p,x,nm)=>'a blade a third of its tank’s width makes '+nm+' turns in its blend time in a baffled tank; give the turns the same blade makes in a tank '+qs(Q(p.r))+' times its width, the turns going as the tank over the blade, squared',
  f:(x,p)=>qpos(x)?qm(x,qd(qm(Q(p.r),Q(p.r)),Q(9))):null,
  w:(x,p)=>W_r17chme2(qm(x,qd(qm(Q(p.r),Q(p.r)),Q(9))),[['the ratio is not squared',qm(x,qd(Q(p.r),Q(3)))],['the new ratio is squared but the old one, 3, left in',qm(x,qm(Q(p.r),Q(p.r)))],['the ratio is turned over',qm(x,qd(Q(9),qm(Q(p.r),Q(p.r))))],['the turns are taken to stay the same',x]]),
  ln:(x,p,r)=>qs(x)+' × ('+qs(Q(p.r))+' ÷ 3)² = '+r});
sd('17·chme2.counts','17·chme2','turns to blend and thicknesses in Pa s',()=>pick([5,10,25,50,18,27,36,72]));
//@st
const DS_r17chme2=v=>String(Math.round(v.p/v.q*1000)/1000);
const SI_r17chme2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chme2=v=>!!v&&v.p>0&&nice(v)&&SI_r17chme2(v);
const V_r17chme2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chme2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r17chme2=q=>q&&q.v&&q.v.p>0&&q.v.q>=1;
/* blade: a tank's width to the blade's, a third of it */
T('17·chme2.blade','17·chme2','metres','metres','the blade technique',
  q=>P_r17chme2(q)&&qf(q.v)>=1/2&&qf(q.v)<=20&&OK_r17chme2(qd(q.v,Q(3)))?{}:null,
  ()=>'that is the width of a stirred tank filled as deep as it is wide, and its blade is set at about a third of the tank’s width: find the blade’s width, in metres',
  (p,x)=>qd(x,Q(3)),
  (p,x)=>V_r17chme2(qd(x,Q(3)),[[qd(x,Q(10)),'the baffle’s width, a tenth, is given'],[qd(x,Q(4)),'the height off the floor, a quarter, is given'],[qd(x,Q(2)),'the blade is taken as half the tank'],[qm(x,Q(3)),'the width is multiplied by three']]));
/* power-curve: turns a second to the power in water, power figure times density, turns cubed and width to the fifth */
T('17·chme2.power','17·chme2','turns a second','watts','the power-curve technique',
  q=>{ if(!P_r17chme2(q)||qf(q.v)>12) return null; const n3=qm(qm(q.v,q.v),q.v); const c=pk([[Q(5),'a flat disc with six upright blades'],[Q(13,10),'four tilted blades'],[Q(3,10),'a winged blade']].flatMap(c=>[[...c,Q(1,2),'0.5',Q(1,32),Q(1,8)],[...c,Q(1),'1',Q(1),Q(1)]]).filter(c=>OK_r17chme2(qm(n3,qm(c[0],qm(Q(1000),c[4])))))); return c?{np:c[0],s:c[1],d:c[3],d5:c[4],d3:c[5]}:null; },
  p=>'that is the speed of '+p.s+' '+p.d+' m wide in water, in a baffled tank where the flow swirls, so its power figure is '+DS_r17chme2(p.np)+'; the power is that figure times the density, 1000 kg a cubic metre, the turns a second cubed and the width to the fifth: find the power, in watts',
  (p,x)=>qm(qm(qm(x,x),x),qm(p.np,qm(Q(1000),p.d5))),
  (p,x)=>{ const n2=qm(x,x), n3=qm(n2,x); return V_r17chme2(qm(n3,qm(p.np,qm(Q(1000),p.d5))),[[qm(n2,qm(p.np,qm(Q(1000),p.d5))),'the turns are squared, not cubed'],[qm(n3,qm(p.np,qm(Q(1000),p.d3))),'the width is cubed, not raised to the fifth'],[qm(n3,qm(Q(1000),p.d5)),'the power figure is left out'],[qm(n3,qm(p.np,p.d5)),'the density is left out'],[qm(x,qm(p.np,qm(Q(1000),p.d5))),'the turns are not cubed']]); });
/* blend-time: the turns made in the blend time to the blend time in seconds, over the turns a second */
T('17·chme2.blend','17·chme2','turns','seconds','the blend-time technique',
  q=>{ if(!P_r17chme2(q)||qf(q.v)>1000) return null; const n=pk([Q(2),Q(3),Q(4),Q(5,2)].filter(n=>OK_r17chme2(qd(q.v,n)))); return n?{n}:null; },
  p=>'that is the number of turns a stirrer makes in its blend time, read from the rule fitted to tests in baffled tanks, and it runs at '+DS_r17chme2(p.n)+' turns a second: find the blend time, in seconds',
  (p,x)=>qd(x,p.n),
  (p,x)=>V_r17chme2(qd(x,p.n),[[qm(x,p.n),'the turns are multiplied by the speed'],[qd(x,qm(p.n,Q(60))),'the speed is taken as turns a minute'],[x,'the turns are read as seconds'],[qd(Q(1),qm(x,p.n)),'one is divided by the turns and the speed']]));
/* scale-up: a small tank's speed to the big tank's, by the rule held */
T('17·chme2.scale','17·chme2','turns a minute','turns a minute','the scale-up technique',
  q=>{ if(!P_r17chme2(q)||qf(q.v)>2000) return null; const c=pk([['the tip speed',2,Q(1,2),Q(1,4)],['the tip speed',4,Q(1,4),Q(1,16)],['the tip speed',5,Q(1,5),Q(1,25)],['the tip speed',10,Q(1,10),Q(1,100)],['the power a cubic metre',8,Q(1,4),Q(1,8)],['the power a cubic metre',27,Q(1,9),Q(1,27)],['the power a cubic metre',1000,Q(1,100),Q(1,1000)]].filter(c=>OK_r17chme2(qm(q.v,c[2])))); return c?{h:c[0],s:c[1],k:c[2],z:c[3]}:null; },
  p=>'that is the speed of a stirrer in a small tank, copied in the same shape at '+p.s+' times the width, holding '+p.h+'; holding the tip speed the turns go as one over the width, holding the power a cubic metre as the width to the minus two thirds: find the big tank’s speed, in turns a minute',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17chme2(qm(x,p.k),[[x,'the speed is kept, as if the blend time were held'],[qm(x,p.z),'the turns are cut by the volume, not the rule'],[p.h==='the tip speed'?qm(x,qm(p.k,p.k)):qm(x,Q(1,p.s)),p.h==='the tip speed'?'the width is squared':'the tip-speed rule is used instead'],[qm(x,Q(p.s)),'the turns are multiplied by the scale']]));
/* scale-up: the blend time of a small tank to the copy's, at equal power a cubic metre: as the width to the two thirds */
T('17·chme2.slower','17·chme2','seconds','seconds','the scale-up technique',
  q=>{ if(!P_r17chme2(q)||qf(q.v)>600) return null; const c=pk([[8,4],[27,9],[64,16],[1000,100]].filter(c=>OK_r17chme2(qm(q.v,Q(c[1]))))); return c?{s:c[0],k:c[1]}:null; },
  p=>'that is the blend time of a small stirred tank, copied in the same shape at '+p.s+' times the width with the power a cubic metre held, so the blend time grows as the width to the two thirds: find the big tank’s blend time, in seconds',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17chme2(qm(x,Q(p.k)),[[qm(x,Q(p.s)),'the blend time is taken to grow with the width, as when the tip speed is held'],[x,'the blend time is taken as held'],[qd(x,Q(p.k)),'the big tank is taken to blend faster'],[qm(x,Q(p.k*p.k)),'the width is raised to the four thirds']]));
/* gas: the gas a flat disc can take at drowning grows as the turns cubed */
T('17·chme2.gas','17·chme2','cubic metres a second','cubic metres a second','the gas technique',
  q=>{ if(!P_r17chme2(q)) return null; const k=pk([Q(2),Q(3,2),Q(3),Q(1,2)].filter(k=>OK_r17chme2(qm(q.v,qm(qm(k,k),k))))); return k?{k}:null; },
  p=>'that is the most gas a flat disc can take before its blades drown, and the speed is changed to '+DS_r17chme2(p.k)+' times as fast; the gas it can take grows as the turns cubed: find the new limit, in cubic metres a second',
  (p,x)=>qm(x,qm(qm(p.k,p.k),p.k)),
  (p,x)=>V_r17chme2(qm(x,qm(qm(p.k,p.k),p.k)),[[qm(x,p.k),'the gas is taken to grow as the turns'],[qm(x,qm(p.k,p.k)),'the turns are squared, not cubed'],[qd(x,qm(qm(p.k,p.k),p.k)),'the faster blade is taken to drown sooner']]));
//@src
S('17·chme2.s_tank','17·chme2','metres','a stirred tank’s width',()=>{ const n=Q(pk([2,3,6,9,12])), w=pk(WHO); return {v:n,story:w+' measures a stirred tank at '+AT()+': it is '+qs(n)+' metres across.'}; });
S('17·chme2.s_speed','17·chme2','turns a second','a stirrer’s speed',()=>{ const n=pk([2,3,4,1]), w=pk(WHO); return {v:Q(n),story:w+' counts a stirrer’s shaft at '+AT()+': '+n+' turn'+(n===1?'':'s')+' a second.'}; });
S('17·chme2.s_blend','17·chme2','seconds','a blend timed with a probe',()=>{ const n=pk([14,20,30,35,12]), w=pk(WHO); return {v:Q(n),story:w+' pours salt water into a pilot tank at '+AT()+' and the probe settles in '+n+' seconds.'}; });
S('17·chme2.s_disc','17·chme2','turns a second','a flat-disc stirrer’s speed',()=>{ const n=pk([2,4,1,3]), w=pk(WHO); return {v:Q(n),story:w+' sets the drive of a flat-disc stirrer at '+AT()+' to '+n+' turn'+(n===1?'':'s')+' a second.'}; });
