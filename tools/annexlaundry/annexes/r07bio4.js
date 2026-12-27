/* 7·bio4 How Do You Measure What You Cannot Pour Out? (lab and field methods). Techniques: dilution, mixing, squeeze, point-count,
   two-slice, square-count, line-count, trap-night, glance. Numbers only from the page: 84,000 units of marker at 2,000 units a litre,
   28,000 and 6,000 units; a 5 L bag at 1 in 10 mixing to 1 in 16; give 0.2 litres a unit; 30 of 200 points; slices 1 cm apart;
   ten squares of 1 m², mean 2.5; seen width 17.5 m each side from bands 10 m wide; 25 cups for 4 nights, 20 for 5;
   a glance every 5 minutes, 48 glances, tallies 24, 12, 6, 3, 3. Other spacings, catches and shares are said as cases.
   New unit: units of marker (the page's amount of marker given; no live unit means a dose of tracer), led out to litres.
   No link: the squeeze technique's box readings (1,000 to 990 hectopascals, 0.03 litres) give a volume 99 times a tiny change, which no
   station's nice numbers carry; its give is linked as a number. The two-slice technique divides by a block of 1/10,000 mm³, so its
   counts per mm³ run past the number-link limits. */
//@nl
const W3_r07bio4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&v>0&&Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* point-count: the share of grid points on a part, as a percent of the volume */
nl('7·bio4.points',{cite:'the point-count technique',mk:()=>({N:pick([50,100,200,400])}),
  say:(p,x,nm)=>'a grid of '+p.N+' evenly spaced points is laid over a thin slice cut at a random place, and '+nm+' '+(/^1$/.test(String(nm))?'point lands':'points land')+' on fat; give the percent of the organ’s volume that is fat',
  f:(x,p)=>{ const n=wh(x); return n>=1&&n<p.N?Q(100*n,p.N):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07bio4(Q(100*n,p.N),[['the points are read as the percent',n],['the share is given, not the percent',Q(n,p.N)],['the points on fat are set over the points off it',Q(100*n,p.N-n)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.N+' × 100 = '+r+'%'});
/* square-count: the mean per square times the squares the whole area holds */
nl('7·bio4.squares',{cite:'the square-count technique',mk:()=>({M:pick([100,200,300,500])}),
  say:(p,x,nm)=>'ten squares of 1 m² dropped at random in a meadow of '+p.M+' m² hold '+nm+' orchids between them; give the estimate of the orchids in the meadow',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.M/10<=999?Q(n*p.M,10):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07bio4(Q(n*p.M,10),[['the mean per square is not taken',n*p.M],['the count is not scaled up to the meadow',Q(n,10)],['the count is scaled by the squares counted, not by the meadow',n*10]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 10 × '+p.M+' = '+r});
/* trap-night: catch per trap-night */
nl('7·bio4.trap',{cite:'the trap-night technique',mk:()=>pick([{T:25,N:4},{T:20,N:5},{T:10,N:3},{T:6,N:2},{T:12,N:5},{T:8,N:3}]),
  say:(p,x,nm)=>p.T+' cups are sunk for '+p.N+' nights and catch '+nm+' '+(/^1$/.test(String(nm))?'beetle':'beetles')+'; give the catch per trap-night',
  f:(x,p)=>{ const n=wh(x); if(!(n>=1)) return null; const r=Q(n,p.T*p.N); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W3_r07bio4(Q(n,p.T*p.N),[['the nights are forgotten',Q(n,p.T)],['the cups and nights are added, not multiplied',Q(n,p.T+p.N)],['the cups are forgotten',Q(n,p.N)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.T+' × '+p.N+') = '+r});
/* squeeze: a lung's give times the pressure added across it is the volume it gains */
nl('7·bio4.give',{cite:'the squeeze technique',mk:()=>({g:pick([Q(1,5),Q(1,10),Q(1,4),Q(1,2)])}),
  say:(p,x,nm)=>'a lung’s give is '+qs(p.g)+' litre for each unit of pressure added across it, and the pressure rises by '+nm+' units; give the litres it gains',
  f:(x,p)=>qpos(x)&&x.p<=200?qm(x,p.g):null,
  w:(x,p)=>{ const r=qm(x,p.g); return W3_r07bio4(r,[['the pressure is divided by the give',qd(x,p.g)],['the give is read as the gain',p.g],['the give is added to the pressure',qa(x,p.g)]]); },
  ln:(x,p,r)=>qs(p.g)+' × '+qs(x)+' = '+r});
/* dilution: the part no marker reaches alone is one marker's volume less another's */
nl('7·bio4.between',{cite:'the dilution technique',mk:()=>({b:pick([3,4,Q(5,2),Q(7,2)])}),
  say:(p,x,nm)=>'a marker that stays outside the cells spreads through '+nm+' litres, and one that stays in the liquid part of the blood through '+qs(Q(p.b))+' litres; give the litres between the cells, outside them but not blood',
  f:(x,p)=>qpos(x)&&qlt(Q(p.b),x)&&x.p<=400?qsub(x,Q(p.b)):null,
  w:(x,p)=>{ const r=qsub(x,Q(p.b)); return W3_r07bio4(r,[['the two volumes are added',qa(x,Q(p.b))],['the blood liquid is given',Q(p.b)],['the outside-cell volume is given whole',x]]); },
  ln:(x,p,r)=>qs(x)+' − '+qs(Q(p.b))+' = '+r});
sd('7·bio4.counts','7·bio4','points, catches and pressure rises',()=>pick([pick([10,15,20,25,30,40]),pick([12,24,36,60,100]),pick([2,5,Q(5,2),10])]));
//@st
const V3_r07bio4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r07bio4=a=>a.p/a.q, S_r07bio4=(a,b)=>qa(a,qn(b));
SING['units of marker']='unit of marker';
/* dilution: units of marker given, less any lost, over the units a litre it reaches, to litres */
T('7·bio4.dilute','7·bio4','units of marker','litres','the dilution technique',
  (q,c)=>{ for(let t=0;t<8;t++){ const k=pk([500,1000,2000,4000]), L=pk([1000,2000,4000,6000]); if(F_r07bio4(q.v)<=L) continue; const v=qd(S_r07bio4(q.v,Q(L)),Q(k)); if(nice(v)&&F_r07bio4(v)>=2&&F_r07bio4(v)<=60) return {k,L}; } return null; },
  p=>'that is the marker given, which spreads evenly through one part of the body’s water and stays there; '+p.L.toLocaleString('en-US')+' units are lost in urine before the reading, and the blood then holds '+p.k.toLocaleString('en-US')+' units in each litre: find the volume it spread through in litres',
  (p,x)=>qd(S_r07bio4(x,Q(p.L)),Q(p.k)),
  (p,x)=>V3_r07bio4(qd(S_r07bio4(x,Q(p.L)),Q(p.k)),[[qd(x,Q(p.k)),'the marker lost in urine is forgotten'],[qd(qa(x,Q(p.L)),Q(p.k)),'the lost marker is added, not taken off'],[qd(S_r07bio4(x,Q(p.L)),Q(p.k/1000)),'the concentration is read as units a millilitre']]));
/* mixing: a bag's litres to the lung's litres, share before × bag = share after × (bag + lung) */
T('7·bio4.mix','7·bio4','litres','litres','the mixing technique',
  q=>{ const c=pk([[10,16],[10,12],[8,12],[5,8],[8,10]].filter(([a,b])=>{ const v=qm(q.v,Q(b-a,a)); return F_r07bio4(q.v)>=2&&F_r07bio4(q.v)<=12&&nice(v); })); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the air in a closed bag in which 1 part in '+p.a+' is a gas the lungs do not take up; breathed in and out of until the gas is 1 part in '+p.b+' through bag and lungs alike, the share before times the bag equals the share after times bag and lung together: find the air the breath reaches in the lung, in litres',
  (p,x)=>qm(x,Q(p.b-p.a,p.a)),
  (p,x)=>V3_r07bio4(qm(x,Q(p.b-p.a,p.a)),[[qm(x,Q(p.b,p.a)),'the bag is not taken off, so bag and lung together are given'],[qm(x,Q(p.b-p.a,p.b)),'the shares are turned round'],[qm(x,Q(p.a,p.b)),'the volume is taken to shrink by the ratio of the shares']]));
/* point-count: slice areas summed, times the spacing, to the volume */
T('7·bio4.slices','7·bio4','square centimetres','millilitres','the point-count technique',
  q=>{ const d=pk([Q(1,2),Q(2),Q(3,2)].filter(d=>nice(qm(q.v,d)))); return d&&F_r07bio4(q.v)<=5000?{d}:null; },
  p=>'that is the sum of the areas of an organ’s parallel slices on a scan, cut '+qs(p.d)+' cm apart, and each slice stands for a slab that thick; a cubic centimetre is a millilitre: find the organ’s volume in millilitres',
  (p,x)=>qm(x,p.d),
  (p,x)=>V3_r07bio4(qm(x,p.d),[[x,'the spacing is left out'],[qd(x,p.d),'the areas are divided by the spacing'],[qm(x,qm(p.d,Q(2))),'each slab is counted on both sides of its slice']]));
/* line-count: a line's length to the area searched, twice the seen width times the length */
T('7·bio4.line','7·bio4','metres','square metres','the line-count technique',
  q=>{ const c=pk([[Q(35,2),30,10],[Q(15),30,10],[Q(20),40,10],[Q(25),40,20],[Q(15),20,10]].filter(([w])=>{ const v=qm(q.v,qm(w,Q(2))); return F_r07bio4(q.v)>=100&&F_r07bio4(v)<=99999&&nice(v); })); return c?{w:c[0],o:c[1],n:c[2]}:null; },
  p=>'that is the length of a straight path walked across open ground, counting animals out to '+p.o+' m each side; with the nearest band '+p.n+' m wide taken as fully seen, the seen width works out at '+qs(p.w)+' m each side: find the area counted in square metres',
  (p,x)=>qm(x,qm(p.w,Q(2))),
  (p,x)=>V3_r07bio4(qm(x,qm(p.w,Q(2))),[[qm(x,p.w),'the seen width is taken on one side only'],[qm(x,Q(2*p.o)),'every animal out to '+p.o+' m is taken as seen'],[qm(x,Q(2*p.n)),'only the nearest band is counted as searched']]));
/* glance: minutes watched to minutes on one act, its tally over the glances */
T('7·bio4.glance','7·bio4','minutes','minutes','the glance technique',
  (q,c)=>{ if(q.v.q!==1) return null; for(let t=0;t<8;t++){ const s=pk([1,2,5,10]), g=q.v.p/s; if(g!==Math.floor(g)||g<6||g>120) continue; const sh=pk([Q(1,2),Q(1,4),Q(1,8),Q(1,3),Q(1,6),Q(3,4)]), tl=qm(Q(g),sh); if(tl.q!==1||tl.p<2) continue; return {s,g,t:tl.p}; } return null; },
  p=>'that is how long an animal is watched, with a glance every '+p.s+' '+(p.s===1?'minute':'minutes')+', '+p.g+' glances in all, and one act is seen at '+p.t+' of them; each glance stands for an equal share of the time: find the minutes spent on that act',
  (p,x)=>Q(p.t*p.s),
  (p,x)=>V3_r07bio4(Q(p.t*p.s),[[Q(p.t),'the glances are read as minutes'],[qa(x,Q(-p.t*p.s)),'the time on the other acts is given'],[qd(x,Q(p.t)),'the time is divided by the tally']]));
//@src
S('7·bio4.s_marker','7·bio4','units of marker','a marker given in a clinic',()=>{ const n=pk([42000,44000,64000,84000,86000]), w=pk(WHO); return {v:Q(n),story:w+' is given a marker that spreads through the body’s water at '+AT()+': '+n.toLocaleString('en-US')+' units of it.'}; });
S('7·bio4.s_bag','7·bio4','litres','a bag for a lung test',()=>{ const n=pk([2,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' fills a closed bag for a lung test at '+AT()+': it holds '+n+' litres of air.'}; });
S('7·bio4.s_walk','7·bio4','metres','a path across a moor',()=>{ const n=pk([500,1000,1500,2000,2500]), w=pk(WHO); return {v:Q(n),story:w+' walks a straight path across a moor near '+AT()+', counting hares: it is '+n.toLocaleString('en-US')+' metres long.'}; });
S('7·bio4.s_watch','7·bio4','minutes','an afternoon watching a dog',()=>{ const n=pk([60,120,180,240]), w=pk(WHO); return {v:Q(n),story:w+' watches a dog through an afternoon at '+AT()+' for '+n+' minutes.'}; });
S('7·bio4.s_scan','7·bio4','square centimetres','slices of a scan',()=>{ const n=pk([30,35,40,48,60]), w=pk(WHO); return {v:Q(n),story:w+' adds up the areas of the slices of a kidney on a scan at '+AT()+': '+n+' square centimetres.'}; });
