/* 9·meas What Does a Grading Number Really Measure? (measuring instruments). Techniques: root-two, root-of-a-product, burner-grade,
   packing, count-weighted, weighted-sum. Numbers only from the page: a sheet of shape number r halves to one of 2/r; cropping keeps the
   smaller shape number over the larger (3/2, 5/4); walk grade = √(2 × climb in feet × miles), climb × miles 5,000 at grade 100;
   burner grade = heat a cubic metre ÷ √(density against air); powder 100 g pours to 160 mL (0.625 g a mL) and taps to 125 mL (0.8);
   packing ratio h = poured ÷ tapped volume, packing percent c = 100(1 − 1/h); stream grade = sum of count × tolerance ÷ count
   (420 over 100); sunburn number = weighted sum in mW/m² ÷ 25. Other packing ratios and climbs are made-up cases.
   No station for the weighted-sum technique’s burn weights: the page’s weights are decimals off one table, so the link works from
   the weighted sum. */
//@nl
const qf_r09meas=a=>a.p/a.q, D_r09meas=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!qpos(v)||v.q>12||v.p>999||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* root-two: a sheet of shape number r halves across its long side into one of shape number 2/r */
nl('9·meas.halve',{cite:'the root-two technique',mk:()=>({}),
  say:(p,x,nm)=>'a sheet’s long side over its short side is '+nm+'; it is folded in half across its long side: give the shape number of the half sheet, its long side over its short side',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(2))&&x.q<=12?qd(Q(2),x):null,
  w:x=>[['the shape number is taken to be halved along with the sheet',qd(x,Q(2))],['the shape is taken to survive the fold',x],['the halved side is taken as the long side, doubling the shape number',qm(x,Q(2))]],
  ln:(x,p,r)=>'2 ÷ '+qs(x)+' = '+r});
/* root-two: cropping a picture to a new shape keeps the smaller shape number over the larger */
nl('9·meas.crop',{cite:'the root-two technique',mk:()=>({s:pick([Q(3,2),Q(5,4),Q(4,3)])}),
  say:(p,x,nm)=>'a picture of shape number '+nm+' is cropped to print with shape number '+qs(p.s)+', keeping one side and cutting the other: give the share of the picture kept',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(1),x)||qe(x,p.s)||x.q>12) return null; const v=qlt(x,p.s)?qd(x,p.s):qd(p.s,x); return v.q<=12?v:null; },
  w:(x,p)=>{ const v=qlt(x,p.s)?qd(x,p.s):qd(p.s,x); return D_r09meas(v,[['the larger shape number is put on top',qd(Q(1),v)],['the share cut off is given, not the share kept',qsub(Q(1),v)],['the shares are taken as a difference, not a ratio',qsub(Q(1),qlt(x,p.s)?qsub(p.s,x):qsub(x,p.s))]]); },
  ln:(x,p,r)=>'smaller over larger: '+(qlt(x,p.s)?qs(x)+' ÷ '+qs(p.s):qs(p.s)+' ÷ '+qs(x))+' = '+r});
/* root-of-a-product: one part times k², the other the same, grows the grade k times */
nl('9·meas.root',{cite:'the root-of-a-product technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a walk’s grade, the square root of twice its climb times its distance, is '+nm+'; a second walk climbs '+(p.k*p.k)+' times as high over the same distance: give its grade',
  f:(x,p)=>qpos(x)&&x.q===1&&x.p<=300?qm(x,Q(p.k)):null,
  w:(x,p)=>[['the grade is taken to grow as the climb',qm(x,Q(p.k*p.k))],['the climb is squared, not rooted',qm(x,Q(Math.pow(p.k,4)))],['the climb’s factor is added to the grade',qa(x,Q(p.k*p.k))]],
  ln:(x,p,r)=>qs(x)+' × √'+(p.k*p.k)+' = '+qs(x)+' × '+p.k+' = '+r});
/* burner-grade: a gas k² times as dense with the same heat a cubic metre has a grade k times smaller */
nl('9·meas.burner',{cite:'the burner-grade technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a gas has burner grade '+nm+'; a second gas holds the same heat a cubic metre but is '+(p.k*p.k)+' times as dense: give its burner grade, heat a cubic metre over the square root of the density against air',
  f:(x,p)=>qpos(x)&&x.q<=4&&qf_r09meas(x)<=200?qd(x,Q(p.k)):null,
  w:(x,p)=>[['the grade is divided by the density itself',qd(x,Q(p.k*p.k))],['the heavier gas is taken to grade higher',qm(x,Q(p.k))],['the density is taken to make no difference, as heat alone would say',x]],
  ln:(x,p,r)=>qs(x)+' ÷ √'+(p.k*p.k)+' = '+qs(x)+' ÷ '+p.k+' = '+r});
/* packing: the packing percent from the packing ratio, c = 100(1 − 1/h) */
nl('9·meas.pct',{cite:'the packing technique',mk:()=>({}),
  say:(p,x,nm)=>'a powder’s packing ratio, poured volume over tapped volume, is '+nm+': give its packing percent, the share the column shrank on tapping, times 100',
  f:x=>{ if(!qpos(x)||!qlt(Q(1),x)||!qlt(x,Q(2))) return null; const v=qm(Q(100),qsub(Q(1),qd(Q(1),x))); return v.q<=12?v:null; },
  w:x=>[['the ratio less 1 is taken as the share, against the tapped volume, not the poured',qm(Q(100),qsub(x,Q(1)))],['the share kept is given, not the share lost',qd(Q(100),x)],['the ratio is simply times 100',qm(x,Q(100))]],
  ln:(x,p,r)=>'100 × (1 − 1/'+qs(x)+') = '+r});
/* packing: run backwards, the packing ratio from the packing percent, h = 100 ÷ (100 − c) */
nl('9·meas.ratio',{cite:'the packing technique',mk:()=>({}),
  say:(p,x,nm)=>'a powder’s packing percent is '+nm+': run the packing rule backwards and give its packing ratio, poured volume over tapped volume',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(91))) return null; const v=qd(Q(100),qsub(Q(100),x)); return v.q<=12&&v.p<=999?v:null; },
  w:x=>D_r09meas(qd(Q(100),qsub(Q(100),x)),[['the percent is put over 100 and 1 added',qa(Q(1),qd(x,Q(100)))],['the percent kept over 100 is given',qd(qsub(Q(100),x),Q(100))],['100 is put over the percent itself',qd(Q(100),x)],['the percent is taken off 100 and that put over the percent',qd(qsub(Q(100),x),x)]]),
  ln:(x,p,r)=>'100 ÷ (100 − '+qs(x)+') = '+r});
/* count-weighted: the products of count and tolerance, added, over the animals caught */
nl('9·meas.stream',{cite:'the count-weighted technique',mk:()=>({n:pick([20,40,50,60,100]),k:pick([4,5,6])}),
  say:(p,x,nm)=>'a net catches '+p.n+' animals of '+p.k+' kinds, and the counts times the tolerance scores add to '+nm+': give the stream’s grade, the count-weighted mean tolerance',
  f:(x,p)=>{ const n=wh(x); if(!n||n<p.n/5||n>10*p.n) return null; const v=Q(n,p.n); return v.q<=12?v:null; },
  w:(x,p)=>D_r09meas(Q(x.p,p.n),[['the sum is shared over the kinds, not the animals',Q(x.p,p.k)],['the tolerance is taken as a share of 10',Q(x.p,10*p.n)],['the sum is given as the grade',x],['the sum is shared over 10, the top of the score',Q(x.p,10)],['the sum is shared over 100 animals whatever the catch',Q(x.p,100)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* weighted-sum: the weighted sun power in mW/m² over the 25 mW/m² of one step */
nl('9·meas.uv',{cite:'the weighted-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'the sun’s power in each band times the skin’s burn weight for it adds to '+nm+' mW/m²: give the sunburn number, that sum over the 25 mW/m² of one step',
  f:x=>{ const n=wh(x); if(!n||n<25||n>325) return null; const v=Q(n,25); return v.q<=12?v:null; },
  w:x=>D_r09meas(Q(x.p,25),[['the weighted sum is taken as a mean, and shared over 5 bands as well',Q(x.p,125)],['the sum is taken as the number',x],['the step is taken as 100',Q(x.p,100)],['the sum is multiplied by the step',Q(x.p*25)]]),
  ln:(x,p,r)=>qs(x)+' ÷ 25 = '+r});
sd('9·meas.grades','9·meas','shape numbers, grades and sums',()=>pick([pick([Q(3,2),Q(4,3),Q(5,4),Q(7,5),Q(5,3)]),pick([50,60,80,100,110,150]),pick([Q(5,4),Q(4,3),Q(10,9),Q(6,5),Q(32,25)]),pick([10,20,25,40,50,60,75]),pick([150,200,240,420,300]),pick([75,100,125,150,175,200])]));
//@st
const qsub_r09meas=(a,b)=>qa(a,qn(b));
SING['foot miles']='foot mile';
/* root-of-a-product: a walk's climb in feet to climb times distance, in foot miles */
T('9·meas.climb','9·meas','feet','foot miles','the root-of-a-product technique',
  q=>{ const m=pk([2,3,4,5,6,8,10].filter(m=>(v=>nice(v)&&v.q<=12)(qm(q.v,Q(m)))&&qf(q.v)*m<=40000)); return m&&qf(q.v)<=5000?{m}:null; },
  p=>'that is the climb of a walk '+p.m+' miles long, and its grade is the square root of twice the climb in feet times the distance in miles; its band edges, squared and halved, are edges on climb times distance: find that product in foot miles',
  (p,x)=>qm(x,Q(p.m)),
  (p,x)=>[[qm(x,Q(2*p.m)),'the 2 under the root is kept in the product the bands are set on'],[qa(x,Q(p.m)),'the climb and distance are added'],[qd(x,Q(p.m)),'the climb is shared over the miles']]);
/* packing: grams of powder to millilitres poured, at the page's poured density of 0.625 g a mL */
T('9·meas.poured','9·meas','grams','millilitres','the packing technique',
  q=>(v=>nice(v)&&v.q<=12)(qm(q.v,Q(8,5)))&&qf(q.v)<=5000?{}:null,
  ()=>'that is the weight of a powder poured loosely into a measuring cylinder, where it stands at 0.625 grams a millilitre: find the poured volume in millilitres',
  (p,x)=>qm(x,Q(8,5)),
  (p,x)=>[[qm(x,Q(5,8)),'the weight is multiplied by the density'],[qm(x,Q(5,4)),'the tapped density, 0.8 grams a millilitre, is used'],[x,'a gram is taken as a millilitre, as for water']]);
/* packing: millilitres poured to millilitres tapped, by the packing ratio */
T('9·meas.tap','9·meas','millilitres','millilitres','the packing technique',
  q=>{ const h=pk([Q(32,25),Q(5,4),Q(10,9),Q(4,3),Q(6,5),Q(8,7)].filter(h=>(v=>nice(v)&&v.q<=12)(qd(q.v,h)))); return h&&qf(q.v)<=5000?{h}:null; },
  p=>'that is the poured volume of a powder whose packing ratio, poured volume over tapped volume, is '+qs(p.h)+': find the volume it taps down to, in millilitres',
  (p,x)=>qd(x,p.h),
  (p,x)=>[[qm(x,p.h),'the column is taken to grow on tapping'],[qa(x,qn(qm(x,qsub_r09meas(p.h,Q(1))))),'the ratio less 1 is taken off as a share of the poured volume'],[x,'tapping is taken to change nothing']]);
//@src
S('9·meas.s_powder','9·meas','grams','a powder for tablets',()=>{ const n=pk([50,100,150,200,250]), w=pk(WHO); return {v:Q(n),story:w+' weighs out a powder for tablets at '+AT()+': '+n+' grams.'}; });
S('9·meas.s_walk','9·meas','feet','a walk on a park map',()=>{ const n=pk([300,600,900,1200,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' reads a walk on a park map at '+AT()+': it climbs '+n.toLocaleString('en-US')+' feet.'}; });
