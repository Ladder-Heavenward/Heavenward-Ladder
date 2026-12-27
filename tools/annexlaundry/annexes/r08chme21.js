/* 8·chme21 How Do Beds of Grains Pull Out One Substance at a Time? (chemical engineering, rung 8). Techniques: bed-life,
   lead-and-guard, softening, salt-free, holding-parting, stepping-ring. Numbers only from the page: a quarter hour in the bed,
   carbon 0.45 t a cubic metre, load 0.1 kg per kg, 70% used at breakthrough, 8% of the carbon lost each making-new; hardness 250 g
   as chalk a cubic metre, swap capacity 50 g a litre of beads, 150 g of salt a litre; glucose 0.6 and fructose 0.4 m a minute,
   syrups 42% and 90% blended by crossed distances (35 parts to 13 make 55%); ports stepping a column of 1.5 m every 3 minutes. Other contact times, loads,
   inflows and hardnesses are made-up cases, said as such. No link: the salt-free technique orders beds and reads a meter, with no
   amount worked. */
//@nl
const W_r08chme21=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* stepping-ring: the ports' speed is a column's length over the step time */
nl('8·chme21.ports',{cite:'the stepping-ring technique',mk:()=>({t:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'each column of a stepping ring is '+nm+' m long, and its ports step one column along the flow every '+p.t+' minutes; give the ports’ speed in metres a minute',
  f:(x,p)=>{ if(!qpos(x)||x.p>60) return null; const r=qd(x,Q(p.t)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r08chme21(qd(x,Q(p.t)),[['the length is multiplied by the step time',qm(x,Q(p.t))],['the step time is divided by the length',qd(Q(p.t),x)],['the whole ring of 12 columns is taken as one step',qd(qm(x,Q(12)),Q(p.t))],['the step time is taken in seconds',qd(x,Q(60*p.t))]]),
  ln:(x,p,r)=>'ports’ speed = column length ÷ step time = '+qs(x)+' ÷ '+p.t+' = '+r});
/* holding-parting: the fructose cut (90%) blended with the 42% syrup; the blend's strength from the parts, crossed distances read back */
nl('8·chme21.blend',{cite:'the holding-parting technique',mk:()=>({}),
  say:(p,x,nm)=>'a syrup is blended from the 42% fructose syrup and the 90% cut, in the ratio '+nm+' to 1 by mass; give the blend’s percent of fructose',
  f:x=>{ if(!qpos(x)||x.p>60||x.q>12) return null; const r=qd(qa(qm(x,Q(42)),Q(90)),qa(x,Q(1))); return r.q<=12&&r.p<=999?r:null; },
  w:x=>W_r08chme21(qd(qa(qm(x,Q(42)),Q(90)),qa(x,Q(1))),[['the parts are left out and the two strengths averaged',Q(66)],['the parts are given to the wrong syrup',qd(qa(qm(x,Q(90)),Q(42)),qa(x,Q(1)))],['the strengths are weighted but not divided by the parts',qa(qm(x,Q(42)),Q(90))],['only the 42% syrup’s parts are counted below',qd(qa(qm(x,Q(42)),Q(90)),x)]]),
  ln:(x,p,r)=>'(42 × '+qs(x)+' + 90 × 1) ÷ ('+qs(x)+' + 1) = '+r});
sd('8·chme21.counts','8·chme21','column lengths and parts of syrup',()=>pick([pick([1,2,3,4,Q(3,2),Q(5,2)]),pick([1,2,3,5,Q(1,2),Q(35,13)])]));
//@st
const V_r08chme21=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* bed-life: the water flowing in an hour to the bed's volume, flow times the time in the bed */
T('8·chme21.bed','8·chme21','cubic metres','cubic metres','the bed-life technique',
  q=>{ const t=pk([[Q(1,4),'a quarter of an hour',15],[Q(1,2),'half an hour',30]].filter(a=>nice(qm(q.v,a[0]))&&qf(q.v)<=2000)); return t?{t:t[0],s:t[1],m:t[2]}:null; },
  p=>'that is the water flowing into a bed of carbon grains each hour, and each cubic metre must spend '+p.s+' in the bed to give up its solvent, so the bed holds the flow times that time: find the bed’s volume in cubic metres',
  (p,x)=>qm(x,p.t),
  (p,x)=>V_r08chme21(qm(x,p.t),[[qd(x,p.t),'the flow is divided by the time'],[x,'an hour’s flow is taken as the bed'],[qm(x,Q(p.m)),'the time is taken in minutes']]));
/* bed-life: cubic metres of carbon as piled to tonnes, 0.45 t a cubic metre */
T('8·chme21.carbon','8·chme21','cubic metres','tonnes','the bed-life technique',
  q=>nice(qm(q.v,Q(9,20)))&&qf(q.v)<=5000?{}:null,
  ()=>'that is the volume of a bed of activated carbon grains, which as piled weigh 0.45 tonnes a cubic metre: find the carbon’s mass in tonnes',
  (p,x)=>qm(x,Q(9,20)),
  (p,x)=>V_r08chme21(qm(x,Q(9,20)),[[qd(x,Q(9,20)),'the volume is divided by the bulk density'],[x,'the carbon is taken to weigh a tonne a cubic metre, as water does'],[qm(x,Q(9,2)),'the bulk density is read as 4.5']]));
/* bed-life: tonnes of carbon to kilograms of solvent held when full, by the load */
T('8·chme21.load','8·chme21','tonnes','kilograms','the bed-life technique',
  q=>{ const L=pk([[Q(1,10),'0.1'],[Q(1,5),'0.2']].filter(a=>nice(qm(q.v,qm(a[0],Q(1000))))&&qf(q.v)<=500&&qf(qm(q.v,qm(a[0],Q(1000))))<=60000)); return L?{L:L[0],s:L[1]}:null; },
  p=>'that is the carbon in a bed, and trials give it a load of '+p.s+' kg of solvent per kg of carbon when full at the strength coming in: find the solvent the bed holds when full, in kilograms',
  (p,x)=>qm(x,qm(p.L,Q(1000))),
  (p,x)=>V_r08chme21(qm(x,qm(p.L,Q(1000))),[[qm(x,p.L),'the tonnes are not turned into kilograms'],[qm(x,Q(1000)),'the load is left out, as if the carbon held its own weight'],[qm(x,qm(p.L,Q(700))),'the 70% used before breakthrough is taken, not the full load']]));
/* bed-life: kilograms held when full to hours to breakthrough, held over the inflow times the share used */
T('8·chme21.life','8·chme21','kilograms','hours','the bed-life technique',
  q=>{ const c=pk([[Q(1,5),'0.2'],[Q(1,2),'0.5'],[Q(1),'1'],[Q(2),'2']].flatMap(r=>[[Q(7,10),70],[Q(4,5),80]].map(s=>[r[0],r[1],s[0],s[1]])).filter(a=>{ const v=qm(qd(q.v,a[0]),a[2]); return nice(v)&&qf(v)>=1&&qf(v)<=20000; })); return c?{r:c[0],rs:c[1],s:c[2],pc:c[3]}:null; },
  p=>'that is the solvent a carbon bed holds when full; the water brings '+p.rs+' kg of solvent an hour, and the front reaches the outlet when '+p.pc+'% of the bed is used: find the hours to breakthrough',
  (p,x)=>qm(qd(x,p.r),p.s),
  (p,x)=>V_r08chme21(qm(qd(x,p.r),p.s),[[qd(x,p.r),'the hours to fill the whole bed are given, as if the front were not there'],[qm(qm(x,p.r),p.s),'the held mass is multiplied by the inflow'],[qm(qd(x,p.r),Q(100-p.pc,100)),'the unused share is taken instead of the used'],[qd(qd(x,p.r),p.s),'the share used is divided by, not multiplied']]));
/* lead-and-guard: tonnes of spent carbon made new to kilograms of fresh carbon bought, 8% lost each time */
T('8·chme21.makeup','8·chme21','tonnes','kilograms','the lead-and-guard technique',
  q=>{ const s=pk([8,8,5,10].filter(s=>nice(qm(q.v,Q(10*s)))&&qf(q.v)*10*s<=60000)); return s?{s}:null; },
  p=>'that is the spent carbon sent to the furnace to be made new with steam, and about '+p.s+'% of the grains burn or crumble each time: find the fresh carbon bought to make up the loss, in kilograms',
  (p,x)=>qm(x,Q(10*p.s)),
  (p,x)=>V_r08chme21(qm(x,Q(10*p.s)),[[qm(x,Q(10*(100-p.s))),'the carbon that comes back is given, not the loss'],[qm(x,Q(p.s,100)),'the tonnes are not turned into kilograms'],[qm(x,Q(p.s)),p.s+'% is read as '+p.s+' kilograms a tonne']]));
/* softening: cubic metres of hard water to kilograms of hardness counted as chalk */
T('8·chme21.hard','8·chme21','cubic metres','kilograms','the softening technique',
  q=>{ const h=pk([250,200,300,150].filter(h=>nice(qm(q.v,Q(h,1000)))&&qf(q.v)<=5000)); return h?{h}:null; },
  p=>'that is the hard water fed to a softener, and it carries '+p.h+' g of hardness counted as chalk in each cubic metre: find the hardness it brings, in kilograms',
  (p,x)=>qm(x,Q(p.h,1000)),
  (p,x)=>V_r08chme21(qm(x,Q(p.h,1000)),[[qm(x,Q(p.h)),'the grams are not turned into kilograms'],[qd(x,Q(p.h)),'the water is divided by the hardness'],[qm(x,Q(p.h,100)),'the grams are turned into kilograms by 100']]));
/* softening: litres of beads to kilograms of hardness they take up, 50 g a litre */
T('8·chme21.swap','8·chme21','litres','kilograms','the softening technique',
  q=>nice(qm(q.v,Q(1,20)))&&qf(q.v)<=20000?{}:null,
  ()=>'that is the volume of resin beads in a softener, and each litre takes up about 50 g of hardness counted as chalk before it is spent: find the hardness the bed takes up, in kilograms',
  (p,x)=>qm(x,Q(1,20)),
  (p,x)=>V_r08chme21(qm(x,Q(1,20)),[[qm(x,Q(50)),'the grams are not turned into kilograms'],[qm(x,Q(3,20)),'the salt a litre, 150 g, is used for the swap'],[qd(x,Q(50)),'the litres are divided by the 50 g']]));
/* softening: kilograms the beads take up to hours of soft water, over the hardness brought each hour */
T('8·chme21.run','8·chme21','kilograms','hours','the softening technique',
  q=>{ const r=pk([[Q(5,2),'2.5'],[Q(2),'2'],[Q(4),'4'],[Q(5),'5']].filter(a=>{ const v=qd(q.v,a[0]); return nice(v)&&qf(v)>=1&&qf(v)<=5000; })); return r?{r:r[0],s:r[1]}:null; },
  p=>'that is the hardness, counted as chalk, a softener’s beads take up before they are spent, and the hard water brings '+p.s+' kg of it an hour: find the hours of soft water before the beads are made new',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r08chme21(qd(x,p.r),[[qm(x,p.r),'the capacity is multiplied by the hardness brought'],[qd(p.r,x),'the hardness brought is divided by the capacity'],[qm(qd(x,p.r),Q(2)),'the two units are taken to share the run, so it is doubled']]));
/* softening: litres of beads to kilograms of salt to make them new, 150 g a litre */
T('8·chme21.brine','8·chme21','litres','kilograms','the softening technique',
  q=>nice(qm(q.v,Q(3,20)))&&qf(q.v)<=20000?{}:null,
  ()=>'that is the volume of resin beads in a softener, and making them new takes about 150 g of salt for each litre of beads, a strong excess over what the swap alone uses: find the salt each time, in kilograms',
  (p,x)=>qm(x,Q(3,20)),
  (p,x)=>V_r08chme21(qm(x,Q(3,20)),[[qm(x,Q(1,20)),'just the salt the swap uses is taken, 50 g a litre'],[qm(x,Q(150)),'the grams are not turned into kilograms'],[qm(x,Q(3,2)),'the grams are turned into kilograms by 100']]));
/* holding-parting: metres of column to minutes for a sugar to come out; the sugar rides as q.sub */
T('8·chme21.pulse','8·chme21','metres','minutes','the holding-parting technique',
  (q,c)=>{ const S=[['glucose',Q(3,5),'0.6',Q(2,5)],['fructose',Q(2,5),'0.4',Q(3,5)]]; const m=q.sub?S.find(a=>a[0]===q.sub):pk(S.filter(a=>nice(qd(q.v,a[1])))); if(!m||qf(q.v)>300||!nice(qd(q.v,m[1]))) return null; return {sub:m[0],v:m[1],s:m[2],o:m[3],dealt:!q.sub}; },
  p=>(p.dealt?'the sugar is '+p.sub+'; ':'')+'that is the length of a column of calcium-loaded resin beads, and in it '+p.sub+' travels '+p.s+' m a minute, the more held the slower: find the minutes it takes to come out',
  (p,x)=>qd(x,p.v),
  (p,x)=>V_r08chme21(qd(x,p.v),[[qm(x,p.v),'the length is multiplied by the speed'],[qd(x,p.o),'the other sugar’s speed is used'],[qd(p.v,x),'the speed is divided by the length']]));
//@src
S('8·chme21.s_col','8·chme21','metres','a resin column for syrup',()=>{ const n=pk([3,6,9,12,15]), w=pk(WHO); return {v:Q(n),story:w+' packs a column with calcium-loaded resin beads at '+AT()+': it is '+n+' metres long.'}; });
S('8·chme21.s_rinse','8·chme21','cubic metres','rinse water in an hour',()=>{ const n=pk([4,8,12,20,40,60]), w=pk(WHO); return {v:Q(n),story:w+' meters the rinse water leaving a parts washer at '+AT()+': '+n+' cubic metres in an hour.'}; });
S('8·chme21.s_beads','8·chme21','litres','resin beads for a softener',()=>{ const n=pk([200,500,1000,2000,3000,4000]), w=pk(WHO); return {v:Q(n),story:w+' fills a softener tank with resin beads at '+AT()+': '+n.toLocaleString('en-US')+' litres of them.'}; });
