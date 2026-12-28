/* 16·auto5 How Hard Can an Excavator Dig? (road vehicles, rung 16). Techniques: linkage, bucket-link, breakout, holding, reach,
   lift-chart. Numbers only from the page: relief pressure 35 million pascals; piston faces 0.011 m² (bucket) and 0.015 m² (stick);
   the teeth move 40, 30, 26, 32 and 50 mm for each 10 mm of bucket stroke (open, a quarter, half, three quarters, shut) and 55 for the
   stick; 0.011 m³ of oil taken in over a stroke, the teeth's path 3.3 m; grip share one half, 20 tonnes, g = 9.8; boom 5.7 m, stick
   2.9 m, teeth 1.5 m from the bucket pin; teeth 4.4 m then 4.9 m from the stick pin; 240 kN·m to spare, rated at three quarters, at
   reaches 4.5 and 7.5 m. Other pressures, oil volumes, paths, grip shares, sticks, reaches and turning effects are made-up cases.
   No link: the linkage technique (which stroke pushes out on the full face) is a choice of arrangement, with nothing to compute. */
//@st
const F_r16auto5=a=>a.p/a.q;
const SI_r16auto5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const NC_r16auto5=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000&&SI_r16auto5(v);
const OK_r16auto5=v=>!!v&&nice(v)&&SI_r16auto5(v);
const V_r16auto5=(r,c,ok)=>{ ok=ok||OK_r16auto5; const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!ok(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16auto5=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* breakout: kilopascals of capped oil pressure to the cylinder's push, pressure times face area (kPa × m² = kN) */
const AR_r16auto5=[[Q(11,1000),'bucket'],[Q(15,1000),'stick']];
T('16·auto5.cyl','16·auto5','kilopascals','kilonewtons','the breakout technique',
  q=>{ if(F_r16auto5(q.v)<500||F_r16auto5(q.v)>60000) return null; const c=pk(AR_r16auto5.filter(a=>OK_r16auto5(qm(q.v,a[0])))); return c?{A:c[0],n:c[1]}:null; },
  p=>'that is the pressure an excavator’s relief valve caps its oil at, pushing on the full piston face of its '+p.n+' cylinder, '+D_r16auto5(p.A)+' square metres: find the cylinder’s push in kilonewtons, the pressure times the face area',
  (p,x)=>qm(x,p.A),
  (p,x)=>V_r16auto5(qm(x,p.A),[[qd(x,p.A),'the pressure is divided by the face area'],[qm(x,p.n==='bucket'?AR_r16auto5[1][0]:AR_r16auto5[0][0]),'the other cylinder’s face area is used'],[qm(x,qm(p.A,Q(2))),'the cylinder is counted twice, as the boom’s pair would be'],[qm(x,qm(p.A,Q(1,2))),'the push is taken on the ring round the rod, as if half the face']]));
/* bucket-link: kilonewtons at the cylinder to kilonewtons at the teeth, times 10 over the teeth's movement for 10 mm of stroke */
const PL_r16auto5=[['bucket','with the bucket just open',40],['bucket','a quarter of the way through the bucket’s curl',30],['bucket','halfway through the bucket’s curl',26],['bucket','three quarters of the way through the bucket’s curl',32],['bucket','with the bucket curled shut',50],['stick','pulling the stick in, the bucket held still,',55]];
T('16·auto5.teeth','16·auto5','kilonewtons','kilonewtons','the bucket-link technique',
  q=>{ const c=pk(PL_r16auto5.filter(([cy,w,m])=>OK_r16auto5(qm(q.v,Q(10,m))))); return c?{c:c[0],w:c[1],m:c[2]}:null; },
  p=>'that is the push of an excavator’s '+p.c+' cylinder, and '+p.w+' the teeth move '+p.m+' mm for each 10 mm of the cylinder’s stroke; force is paid for in distance: find the push at the teeth in kilonewtons',
  (p,x)=>qm(x,Q(10,p.m)),
  (p,x)=>V_r16auto5(qm(x,Q(10,p.m)),[[qm(x,Q(p.m,10)),'the ratio is turned over, as if the teeth gained force by moving farther'],[x,'the links are taken to pass the push on unchanged'],[qm(x,Q(10,p.m===26?40:26)),p.m===26?'the open bucket’s figure is read from the table':'the best place’s figure, halfway through the curl, is used at every place'],[qm(x,Q(p.m-10,10)),'the cylinder’s own 10 mm is taken off the teeth’s movement']]));
/* breakout: kilopascals to the work at the teeth over a whole stroke, pressure times the oil taken in (kPa × m³ = kJ) */
const OIL_r16auto5=[Q(11,1000),Q(1,100),Q(2,100),Q(15,1000)];
T('16·auto5.work','16·auto5','kilopascals','kilojoules','the breakout technique',
  q=>{ if(F_r16auto5(q.v)<500||F_r16auto5(q.v)>60000) return null; const v=pk(OIL_r16auto5.filter(v=>OK_r16auto5(qm(q.v,v)))); return v?{v}:null; },
  p=>'that is the capped pressure of an excavator’s oil, and over one whole stroke its bucket cylinder takes in '+D_r16auto5(p.v)+' cubic metres of oil at that pressure: find the work done at the teeth over the stroke, in kilojoules',
  (p,x)=>qm(x,p.v),
  (p,x)=>V_r16auto5(qm(x,p.v),[[qd(x,p.v),'the pressure is divided by the oil’s volume'],[qm(qm(x,p.v),Q(1,2)),'the work is halved, as if the push grew from nothing like a spring’s'],[qm(qm(x,p.v),Q(5,13)),'the links’ best ratio, 10 over 26, is applied to the work too, though links trade force for distance and pass the work on whole']]));
/* breakout: kilojoules of work over a stroke to the average push along the teeth's path */
const PA_r16auto5=[Q(33,10),Q(3),Q(5,2),Q(4),Q(2)];
T('16·auto5.avg','16·auto5','kilojoules','kilonewtons','the breakout technique',
  q=>{ const s=pk(PA_r16auto5.filter(s=>OK_r16auto5(qd(q.v,s)))); return s?{s}:null; },
  p=>'that is the work an excavator’s bucket cylinder does over one whole stroke, and adding the steps on the maker’s drawing the teeth travel '+D_r16auto5(p.s)+' m along their path: find the average push at the teeth along the path, in kilonewtons',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r16auto5(qd(x,p.s),[[qm(x,p.s),'the work is multiplied by the path'],[x,'the cylinder’s stroke, about a metre, is taken as the teeth’s path'],[qm(qd(x,p.s),Q(5,13)),'the links’ ratio is applied again, though the work already counts it']]));
/* holding: tonnes of machine to the kilonewtons its tracks' grip holds against sliding, grip share times weight */
const GS_r16auto5=[[Q(1,2),'firm ground, a grip share of about one half'],[Q(2,5),'ground giving a grip share of 2/5'],[Q(3,5),'ground giving a grip share of 3/5'],[Q(3,10),'ground giving a grip share of 3/10']];
T('16·auto5.grip','16·auto5','tonnes','kilonewtons','the holding technique',
  q=>{ if(F_r16auto5(q.v)<1||F_r16auto5(q.v)>200) return null; const g=pk(GS_r16auto5.filter(g=>OK_r16auto5(qm(q.v,qm(Q(49,5),g[0]))))); return g?{s:g[0],w:g[1]}:null; },
  p=>'that is the mass of an excavator digging on '+p.w+'; each tonne weighs 9.8 kilonewtons, and the tracks hold only the grip share times the weight: find the most push its teeth can use before the machine slides, in kilonewtons',
  (p,x)=>qm(x,qm(Q(49,5),p.s)),
  (p,x)=>V_r16auto5(qm(x,qm(Q(49,5),p.s)),[[qm(x,p.s),'the mass is not turned into a weight'],[qm(x,Q(49,5)),'the grip share is left out, so the whole weight is taken to hold'],[qd(qm(x,Q(49,5)),p.s),'the weight is divided by the grip share']]));
/* reach: a longer stick divides the stick force by the ratio of the teeth's new distance from the stick's pin to the old */
const ST_r16auto5=[[Q(22,5),Q(49,10)],[Q(4),Q(5)],[Q(3),Q(4)],[Q(4),Q(9,2)],[Q(5),Q(6)],[Q(5,2),Q(3)]];
T('16·auto5.longer','16·auto5','kilonewtons','kilonewtons','the reach technique',
  q=>{ const c=pk(ST_r16auto5.filter(([a,b])=>OK_r16auto5(qm(q.v,qd(a,b))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is an excavator’s stick force with its teeth '+D_r16auto5(p.a)+' m from the stick’s pin; a longer stick puts them '+D_r16auto5(p.b)+' m from it, its cylinder and pin staying where they were: find the new stick force in kilonewtons',
  (p,x)=>qm(x,qd(p.a,p.b)),
  (p,x)=>V_r16auto5(qm(x,qd(p.a,p.b)),[[qm(x,qd(p.b,p.a)),'the ratio is turned over, as if the longer stick pushed harder'],[x,'the extra reach is taken to cost nothing'],[qm(x,qm(qd(p.a,p.b),qd(p.a,p.b))),'the ratio is squared']]));
/* reach: metres of boom to the farthest the teeth can be from the boom's foot pin, the three parts stretched in a line */
const SK_r16auto5=[[Q(29,10),Q(3,2)],[Q(12,5),Q(3,2)],[Q(7,2),Q(3,2)],[Q(29,10),Q(6,5)]];
T('16·auto5.reach','16·auto5','metres','metres','the reach technique',
  (q,c)=>{ if(F_r16auto5(q.v)<2||F_r16auto5(q.v)>12) return null; const k=pk(SK_r16auto5.filter(([s,t])=>OK_r16auto5(qa(q.v,qa(s,t))))); return k?{s:k[0],t:k[1]}:null; },
  p=>'that is the length of an excavator’s boom from pin to pin; its stick is '+D_r16auto5(p.s)+' m and its teeth sit '+D_r16auto5(p.t)+' m from the bucket’s pin: find the farthest the teeth can ever be from the boom’s foot pin, the outer edge of the reach envelope, in metres',
  (p,x)=>qa(x,qa(p.s,p.t)),
  (p,x)=>V_r16auto5(qa(x,qa(p.s,p.t)),[[qa(x,p.s),'the teeth’s distance from the bucket’s pin is left out'],[qa(x,p.t),'the stick is left out'],[x,'only the boom is counted']]),{par:1});
/* lift-chart: kilonewton metres of spare turning effect to the rated load at a reach, three quarters of the tipping load */
const RE_r16auto5=[Q(9,2),Q(15,2),Q(3),Q(6),Q(5),Q(4)];
T('16·auto5.lift','16·auto5','kilonewton metres of turning','kilonewtons','the lift-chart technique',
  q=>{ const d=pk(RE_r16auto5.filter(d=>NC_r16auto5(qm(qd(q.v,d),Q(3,4))))); return d?{d}:null; },
  p=>'that is the turning effect an excavator’s weight and counterweight have to spare about the edge it tips over, once the arms’ own weight is allowed for; a load hangs from the hook '+D_r16auto5(p.d)+' m beyond that edge, and the rated load is three quarters of the load that tips it: find the rated load in kilonewtons',
  (p,x)=>qm(qd(x,p.d),Q(3,4)),
  (p,x)=>V_r16auto5(qm(qd(x,p.d),Q(3,4)),[[qd(x,p.d),'the tipping load is given, with no share kept back for safety'],[qm(qm(x,p.d),Q(3,4)),'the turning effect is multiplied by the reach'],[qm(qd(x,p.d),Q(4,3)),'the safety share is turned over']],NC_r16auto5));
//@src
S('16·auto5.s_relief','16·auto5','kilopascals','an excavator’s relief valve',()=>{ const n=pk([35000,30000,32000,25000,34000]), w=pk(WHO); return {v:Q(n),story:w+' reads the relief valve setting off an excavator’s oil circuit at '+AT()+': '+n.toLocaleString('en-US')+' kilopascals.'}; });
S('16·auto5.s_mass','16·auto5','tonnes','an excavator’s mass',()=>{ const n=pk([20,14,30,8,36]), w=pk(WHO); return {v:Q(n),story:w+' checks the plate on a crawler excavator at '+AT()+': it has a mass of '+n+' tonnes.'}; });
S('16·auto5.s_spare','16·auto5','kilonewton metres of turning','an excavator’s spare turning effect',()=>{ const n=pk([240,180,300,120,360]), w=pk(WHO); return {v:Q(n),story:w+' reads from a maker’s sheet at '+AT()+' that an excavator has '+n+' kilonewton metres of turning effect to spare about the edge of its tracks.'}; });
