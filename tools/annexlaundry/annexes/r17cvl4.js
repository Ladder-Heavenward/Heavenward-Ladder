/* 17·cvl4 How Do You Grade Rock and Soil? (civil engineering, rung 17). Techniques: grading, coarseness, packing, rock-score,
   steepest-face, past-load, fault-grip. Numbers only from the page: sieves 0.075 to 4.75 mm, D₁₀ 0.15, D₃₀ 0.6, D₆₀ 1.8, C_u D₆₀/D₁₀,
   C_c D₃₀²/(D₁₀D₆₀); limits 55 and 22; held shares summed over 100 (275, 2.75), sands 3.2 and 2.2 blended to 2.8; dry density wet over
   one plus the water content; core quality 105 of 150 cm, points 7, 13, 10, 25, 10 less 10 for joints dipping the wrong way;
   Q = core/sets × rough/altered × water/stress (70/9, 1.5); β = 20 log₁₀ Q_s + 65; steep line 0.100 per doubling of load, settlement
   thickness × change of pore ratio ÷ (1 + starting ratio); squeeze 27 MPa a kilometre, 10 back with water, grip 0.85σ to 200 MPa and
   50 + 0.6σ beyond. Other sizes, sands, densities, pore ratios and depths are made-up cases.
   No link: the A-line check 0.73 (LL − 20) needs two numbers at once and only gives a verdict; the packing curve's top needs three
   table points; the gentle-line part of a settlement across the knee needs log₁₀ of a ratio that is not a power of ten. */
//@nl
const W_r17cvl4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r17cvl4=x=>{ const n=wh(x); if(!(n>=2)) return null; let j=0, m=n; while(m%2===0){ m/=2; j++; } return m===1?j:null; };
/* grading: the spread ratio D₆₀ over D₁₀ */
nl('17·cvl4.spread',{cite:'the grading technique',mk:()=>pick([{d:Q(3,20),s:'0.15'},{d:Q(3,40),s:'0.075'},{d:Q(3,10),s:'0.3'},{d:Q(3,5),s:'0.6'}]),
  say:(p,x,nm)=>'a soil’s grading curve gives D₆₀ = '+nm+' mm, the size 60 per cent of it by mass passes, and D₁₀ = '+p.s+' mm; give its spread ratio D₆₀ over D₁₀',
  f:(x,p)=>qpos(x)&&qlt(p.d,x)?qd(x,p.d):null,
  w:(x,p)=>W_r17cvl4(qd(x,p.d),[['the ratio is put the wrong way up',qd(p.d,x)],['the sizes are taken apart, not divided',qsub(x,p.d)],['the passing shares, 60 over 10, are used instead of the sizes',Q(6)],['D₁₀ is taken as 0.1 mm, the sieve size read wrongly',qm(x,Q(10))]]),
  ln:(x,p,r)=>'C_u = D₆₀ ÷ D₁₀ = '+qs(x)+' ÷ '+p.s+' = '+r});
/* grading: the bend ratio D₃₀² over D₁₀ D₆₀ */
nl('17·cvl4.bend',{cite:'the grading technique',mk:()=>pick([{a:Q(3,20),b:Q(9,5),s:'D₁₀ = 0.15 mm and D₆₀ = 1.8 mm'},{a:Q(3,40),b:Q(3,5),s:'D₁₀ = 0.075 mm and D₆₀ = 0.6 mm'},{a:Q(1,10),b:Q(9,10),s:'D₁₀ = 0.1 mm and D₆₀ = 0.9 mm'}]),
  say:(p,x,nm)=>'a soil’s grading curve gives D₃₀ = '+nm+' mm, with '+p.s+'; give its bend ratio, D₃₀ squared over D₁₀ times D₆₀',
  f:(x,p)=>qpos(x)&&qlt(p.a,x)&&qlt(x,p.b)?qd(qm(x,x),qm(p.a,p.b)):null,
  w:(x,p)=>W_r17cvl4(qd(qm(x,x),qm(p.a,p.b)),[['D₃₀ is not squared',qd(x,qm(p.a,p.b))],['the spread ratio D₆₀ over D₁₀ is given instead',qd(p.b,p.a)],['the ratio is put the wrong way up',qd(qm(p.a,p.b),qm(x,x))]]),
  ln:(x,p,r)=>'C_c = '+qs(x)+'² ÷ ('+qs(p.a)+' × '+qs(p.b)+') = '+r});
/* grading: the plastic range, liquid limit less plastic limit */
nl('17·cvl4.plastic',{cite:'the grading technique',mk:()=>({pl:pick([15,18,20,22,25,30])}),
  say:(p,x,nm)=>'a fine soil has a liquid limit of '+nm+' per cent and a plastic limit of '+p.pl+' per cent; give its plastic range, in per cent',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.pl+2&&n<=120?Q(n-p.pl):null; },
  w:(x,p)=>W_r17cvl4(Q(x.p-p.pl),[['the two limits are added',x.p+p.pl],['the plastic limit is taken as the range',p.pl],['the 20 of the dividing line is taken off instead',x.p>20?x.p-20:null],['the liquid limit is taken as the range',x.p]]),
  ln:(x,p,r)=>'plastic range = '+qs(x)+' − '+p.pl+' = '+r});
/* coarseness: the sum of the held shares over 100 */
nl('17·cvl4.fineness',{cite:'the coarseness technique',mk:()=>({}),
  say:(p,x,nm)=>'a sand sieved on the standard stack of six sieves has held shares, at or above each sieve, that add to '+nm+' per cent; give its coarseness number',
  f:x=>{ const n=wh(x); return n&&n>=10&&n<=600?Q(n,100):null; },
  w:x=>W_r17cvl4(Q(x.p,100),[['the sum is divided by 10',Q(x.p,10)],['the shares passing are summed instead of the shares held',Q(600-x.p,100)],['the sum is shared over the six sieves',Q(x.p,600)],['the sum is left in per cent',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ 100 = '+r});
/* coarseness: the coarse sand's share of a blend that hits a target */
nl('17·cvl4.blend',{cite:'the coarseness technique',mk:()=>pick([{a:Q(16,5),b:Q(11,5)},{a:Q(3),b:Q(2)},{a:Q(4),b:Q(2)},{a:Q(7,2),b:Q(3,2)},{a:Q(5),b:Q(1)},{a:Q(3),b:Q(1)}]),
  say:(p,x,nm)=>'two sands have coarseness numbers '+qs(p.a)+' and '+qs(p.b)+', and a blend must reach '+nm+'; a blend’s number is the mass-weighted mean of its sands’: give the coarse sand’s share of the blend',
  f:(x,p)=>qlt(p.b,x)&&qlt(x,p.a)?qd(qsub(x,p.b),qsub(p.a,p.b)):null,
  w:(x,p)=>W_r17cvl4(qd(qsub(x,p.b),qsub(p.a,p.b)),[['the fine sand’s share is given',qd(qsub(p.a,x),qsub(p.a,p.b))],['the target is put over the coarse number',qd(x,p.a)],['equal parts are taken',Q(1,2)],['the target is put over the two numbers added',qd(x,qa(p.a,p.b))],['the gap above the fine sand is put over the fine sand’s number',qd(qsub(x,p.b),p.b)],['the gap is not divided by the gap between the sands',qsub(x,p.b)]]),
  ln:(x,p,r)=>qs(p.a)+'s + '+qs(p.b)+'(1 − s) = '+qs(x)+', s = ('+qs(x)+' − '+qs(p.b)+') ÷ ('+qs(p.a)+' − '+qs(p.b)+') = '+r});
/* packing: dry density, the wet density over one plus the water content */
nl('17·cvl4.dry',{cite:'the packing technique',mk:()=>pick([{w:Q(1,10),s:'10'},{w:Q(1,5),s:'20'},{w:Q(1,4),s:'25'},{w:Q(1,8),s:'12.5'},{w:Q(1,20),s:'5'}]),
  say:(p,x,nm)=>'a packed soil has a wet density of '+nm+' tonnes a cubic metre and a water content of '+p.s+' per cent; give its dry density, in tonnes a cubic metre',
  f:(x,p)=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(3))?qd(x,qa(Q(1),p.w)):null,
  w:(x,p)=>W_r17cvl4(qd(x,qa(Q(1),p.w)),[['the wet density is multiplied by one plus the water content',qm(x,qa(Q(1),p.w))],['the water content is taken off the density',qsub(x,p.w)],['the water content is taken off as a share of the wet density',qm(x,qsub(Q(1),p.w))],['the wet density is taken as the dry',x],['the wet density is put over one less the water content',qd(x,qsub(Q(1),p.w))],['the water content is divided in twice',qd(x,qm(qa(Q(1),p.w),qa(Q(1),p.w)))]]),
  ln:(x,p,r)=>'ρ_d = '+qs(x)+' ÷ (1 + '+qs(p.w)+') = '+r});
/* rock-score: core quality, the share of a run in pieces 10 cm or longer */
nl('17·cvl4.core',{cite:'the rock-score technique',mk:()=>({L:pick([100,150,200,300])}),
  say:(p,x,nm)=>'in a drilled run of '+p.L+' cm the pieces 10 cm or longer add to '+nm+' cm; give the run’s core quality, in per cent',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<=p.L?Q(100*n,p.L):null; },
  w:(x,p)=>W_r17cvl4(Q(100*x.p,p.L),[['the pieces’ length is taken as the per cent',x],['the run is put over the pieces',Q(100*p.L,x.p)],['the share is not turned into per cent',Q(x.p,p.L)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.L+' × 100 = '+r});
/* rock-score: the points score, adding the five parts and taking off the turn for the joints */
nl('17·cvl4.points',{cite:'the rock-score technique',mk:()=>({}),
  say:(p,x,nm)=>'a rock scores 7 points for strength, 13 for core quality, 10 for joint spacing, '+nm+' for the state of its joints and 10 for damp, and its joints dip the wrong way for a tunnel, which takes 10 off; give its points score',
  f:x=>{ const n=wh(x); return n&&n<=30?Q(n+30):null; },
  w:x=>W_r17cvl4(Q(x.p+30),[['the turn for the joints is not taken off',x.p+40],['the turn is added, not taken off',x.p+50],['the water’s points are left out',x.p+20]]),
  ln:(x,p,r)=>'7 + 13 + 10 + '+qs(x)+' + 10 − 10 = '+r});
/* rock-score: the product score, three ratios multiplied */
nl('17·cvl4.qscore',{cite:'the rock-score technique',mk:()=>pick([{n:9,r:Q(3,2),a:Q(1)},{n:3,r:Q(1),a:Q(1)},{n:4,r:Q(2),a:Q(1)},{n:6,r:Q(3,2),a:Q(2)},{n:12,r:Q(3),a:Q(1)},{n:9,r:Q(1),a:Q(2)}]),
  say:(p,x,nm)=>'a rock has core quality '+nm+' per cent, joint-set number '+p.n+', roughness '+qs(p.r)+', alteration '+qs(p.a)+', and water and stress parts both 1; give its product score Q',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<=100?qm(qd(x,Q(p.n)),qd(p.r,p.a)):null; },
  w:(x,p)=>W_r17cvl4(qm(qd(x,Q(p.n)),qd(p.r,p.a)),[['the three ratios are added, as the points score adds',qa(qa(qd(x,Q(p.n)),qd(p.r,p.a)),Q(1))],['the joint-set number is multiplied in, not divided',qm(qm(x,Q(p.n)),qd(p.r,p.a))],['the grip ratio is put the wrong way up',qm(qd(x,Q(p.n)),qd(p.a,p.r))]]),
  ln:(x,p,r)=>'Q = '+qs(x)+'/'+p.n+' × '+qs(p.r)+'/'+qs(p.a)+' × 1/1 = '+r});
/* steepest-face: β = 20 log₁₀ Q_s + 65, at scores that are powers of ten */
nl('17·cvl4.face',{cite:'the steepest-face technique',mk:()=>({}),
  say:(p,x,nm)=>'a rock face has a face score Q_s of '+nm+'; the steepest stable angle is 20 degrees times the log to the base 10 of the score, plus 65: give it, in degrees',
  f:x=>{ const t=[[Q(1,100),-2],[Q(1,10),-1],[Q(1),0],[Q(10),1]].find(a=>qe(a[0],x)); return t?Q(20*t[1]+65):null; },
  w:x=>{ const j=[[Q(1,100),-2],[Q(1,10),-1],[Q(1),0],[Q(10),1]].find(a=>qe(a[0],x))[1]; return W_r17cvl4(Q(20*j+65),[['each tenfold rise is taken to add 10 degrees, not 20',10*j+65],['the score itself is used, not its log',qa(qm(x,Q(20)),Q(65))],['the log is taken off 65, not added',65-20*j],['the 65 is left out',20*j]]); },
  ln:(x,p,r)=>'β = 20 log₁₀ '+qs(x)+' + 65 = '+r});
/* past-load: on the steep line the pore ratio falls 0.1 for each doubling of the load */
nl('17·cvl4.pore',{cite:'the past-load technique',mk:()=>({}),
  say:(p,x,nm)=>'a clay already past its past load has its load multiplied by '+nm+'; on the steep line its pore ratio falls 0.1 for each doubling of the load: give the fall in its pore ratio',
  f:x=>{ const j=L2_r17cvl4(x); return j&&j<=6?Q(j,10):null; },
  w:x=>{ const j=L2_r17cvl4(x); return W_r17cvl4(Q(j,10),[['the load’s factor is used, not its doublings',Q(x.p,10)],['the gentle line, 0.01 a doubling, is used',Q(j,100)],['one doubling is counted whatever the factor',Q(1,10)],['the doublings are counted one too many',Q(j+1,10)]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+L2_r17cvl4(x)+' doublings, × 0.1 = '+r});
sd('17·cvl4.counts','17·cvl4','sizes, limits, sums and scores',()=>pick([pick([Q(9,5),Q(6,5),Q(3,5),Q(9,10),Q(3,10)]),pick([40,45,55,60,70]),pick([230,250,275,280,300]),pick([Q(14,5),Q(5,2),Q(13,5),Q(27,10)]),
  pick([Q(11,5),Q(21,10),Q(9,4),Q(9,5)]),pick([75,90,105,120]),pick([10,15,20,25,30]),pick([45,60,70,80,90,100]),pick([Q(1,10),Q(1),Q(10),Q(1,100)]),pick([2,4,8,16])]));
//@st
const SI_r17cvl4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17cvl4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17cvl4(v);
const V_r17cvl4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17cvl4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* fault-grip: kilometres of depth to megapascals of squeeze across a fault, 27 a kilometre, 17 with water in the cracks */
T('17·cvl4.squeeze','17·cvl4','kilometres','megapascals','the fault-grip technique',
  q=>{ if(qf(q.v)>12) return null; const c=pk([[27,0],[17,1]].filter(c=>OK_r17cvl4(qm(q.v,Q(c[0]))))); return c?{k:c[0],wet:c[1]}:null; },
  p=>'that is the depth of a fault in rock of 2,700 kg a cubic metre, whose weight squeezes 27 megapascals more for each kilometre down'+(p.wet?', and water in its cracks, standing to the surface, pushes back 10 megapascals a kilometre':', the rock dry')+': find the squeeze across the fault in megapascals',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17cvl4(qm(x,Q(p.k)),p.wet?[[qm(x,Q(27)),'the water’s push is forgotten'],[qm(x,Q(37)),'the water’s push is added, not taken off'],[qm(x,Q(10)),'the water’s push is taken as the squeeze']]
    :[[qm(x,Q(17)),'water is taken off though the rock is dry'],[qm(x,Q(27,10)),'the density in tonnes is taken as the megapascals a kilometre'],[qd(x,Q(27)),'the depth is divided by the squeeze a kilometre']]));
/* fault-grip: megapascals of squeeze to megapascals of shear held, 0.85σ up to 200, 50 + 0.6σ beyond */
T('17·cvl4.grip','17·cvl4','megapascals','megapascals','the fault-grip technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>900) return null; const lo=qf(q.v)<=200, r=lo?qm(q.v,Q(17,20)):qa(Q(50),qm(q.v,Q(3,5))); return OK_r17cvl4(r)?{lo}:null; },
  p=>'that is the squeeze across a fault; tests on nearly every rock give the shear it holds as 0.85 times the squeeze up to 200 megapascals, and 50 plus 0.6 times it beyond: find the shear it holds in megapascals',
  (p,x)=>p.lo?qm(x,Q(17,20)):qa(Q(50),qm(x,Q(3,5))),
  (p,x)=>p.lo?V_r17cvl4(qm(x,Q(17,20)),[[x,'the squeeze is taken as the shear held'],[qa(Q(50),qm(x,Q(3,5))),'the deep line is used below 200 megapascals'],[qd(x,Q(17,20)),'the squeeze is divided by 0.85']])
    :V_r17cvl4(qa(Q(50),qm(x,Q(3,5))),[[qm(x,Q(17,20)),'the line 0.85σ is kept past 200 megapascals'],[qm(x,Q(3,5)),'the 50 is left off'],[qa(Q(50),qm(x,Q(17,20))),'the 50 is added to the shallow line']]));
/* past-load: metres of clay layer to millimetres of settlement, thickness × change ÷ (1 + starting pore ratio) */
T('17·cvl4.settle','17·cvl4','metres','millimetres','the past-load technique',
  q=>{ if(qf(q.v)>20) return null; const c=pk([[Q(1,10),Q(1),'1.0','0.1'],[Q(1,5),Q(1),'1.0','0.2'],[Q(3,10),Q(1,2),'0.5','0.3'],[Q(1,10),Q(1,4),'0.25','0.1'],[Q(1,50),Q(1),'1.0','0.02'],[Q(1,5),Q(3,5),'0.6','0.2']].filter(c=>OK_r17cvl4(qm(q.v,qd(qm(c[0],Q(1000)),qa(Q(1),c[1])))))); return c?{de:c[0],e0:c[1],s:c[2],d:c[3]}:null; },
  p=>'that is the thickness of a clay layer whose pore ratio starts at '+p.s+' and falls by '+p.d+' under a new load; the layer settles by its thickness times that fall over one plus the starting ratio: find the settlement in millimetres',
  (p,x)=>qm(x,qd(qm(p.de,Q(1000)),qa(Q(1),p.e0))),
  (p,x)=>V_r17cvl4(qm(x,qd(qm(p.de,Q(1000)),qa(Q(1),p.e0))),[[qm(x,qm(p.de,Q(1000))),'the one plus the starting ratio is left out'],[qm(x,qd(qm(p.de,Q(1000)),p.e0)),'the fall is divided by the starting ratio, not one plus it'],[qm(x,qd(qm(p.de,Q(100)),qa(Q(1),p.e0))),'metres are turned into millimetres by 100'],[qm(x,qm(qm(p.de,Q(1000)),qa(Q(1),p.e0))),'the fall is multiplied by one plus the starting ratio']]));
//@src
S('17·cvl4.s_well','17·cvl4','kilometres','a well crossing a fault',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+'’s team plans a well for hot water at '+AT()+', and a fault crosses its path '+n+' kilometres down.'}; });
S('17·cvl4.s_clay','17·cvl4','metres','a clay layer under a building',()=>{ const n=pk([2,3,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' logs the ground under a new building at '+AT()+': a clay layer '+n+' metres thick.'}; });
