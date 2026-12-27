/* 7·auto Why Does the Outside Wheel Need to Turn Faster? (road vehicles). Techniques: open-differential, equal-pull, split-limit,
   lock, part-time, all-wheel. Numbers only from the page: wheels 1.5 m apart (each 0.75 m from the axle's middle); the case turns at
   the mean of its two wheels; a dry wheel standing still lets the other spin at twice the case's rate; grip share about 0.05 on ice
   and 0.8 on dry road; split limits 3 and 5 (plates), 2.5 to 4 (worms); front rolls 4% farther than the back in a tight turn; low
   range about 2.7 to 1; a centre set with sun 24, planets 16, ring 56. Bend sizes, other slip shares and the second tooth set
   (sun 30, planets 15, ring 60) are made-up cases.
   No new units. */
//@nl
const W3_r07auto=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?Q(v0):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r07auto=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* open-differential: the case turns at the mean of its two wheels' rates */
nl('7·auto.mean',{cite:'the open-differential technique',mk:()=>({y:pick([90,100,120,150,180,200,240,300])}),
  say:(p,x,nm)=>'on a bend the outer driving wheel turns '+nm+' times a minute and the inner '+p.y+' times; give how many times a minute the open differential’s case turns',
  f:(x,p)=>qpos(x)&&qlt(Q(p.y),x)&&x.p<=999?OK_r07auto(qd(qa(x,Q(p.y)),Q(2))):null,
  w:(x,p)=>W3_r07auto(qd(qa(x,Q(p.y)),Q(2)),[['the two rates are added and not halved',qa(x,Q(p.y))],['the case is taken to follow the faster wheel',x],['the case is taken to follow the slower wheel',Q(p.y)],['half the difference is taken, not the mean',qd(qsub(x,Q(p.y)),Q(2))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.y+') ÷ 2 = '+r});
/* part-time: low range multiplies a gear's ratio by about 2.7 */
nl('7·auto.low',{cite:'the part-time technique',mk:()=>({}),
  say:(p,x,nm)=>'a gear in a pickup’s gearbox, with its axle, has an overall ratio of '+nm+' to 1; the transfer case’s low range adds a pair of gears of about 2.7 to 1: give the overall ratio in low range',
  f:x=>qpos(x)&&qf_r07auto(x)<=40?OK_r07auto(qm(x,Q(27,10))):null,
  w:x=>W3_r07auto(qm(x,Q(27,10)),[['the 2.7 is added to the ratio, not multiplied',qa(x,Q(27,10))],['the ratio is divided by 2.7',qd(x,Q(27,10))],['the low range is taken to double the ratio',qm(x,Q(2))],['the low range is taken as the whole ratio',Q(27,10)]]),
  ln:(x,p,r)=>qs(x)+' × 2.7 = '+r});
const qf_r07auto=a=>a.p/a.q;
/* all-wheel: in a set that rides round a gear, the ring's teeth are the sun's and two planets' */
nl('7·auto.ring',{cite:'the all-wheel technique',mk:()=>({pl:pick([10,12,15,16,18,20])}),
  say:(p,x,nm)=>'a centre differential’s sun gear has '+nm+' teeth and its planets '+p.pl+' each; for the teeth to fit across, give the ring’s teeth',
  f:(x,p)=>{ const s=wh(x); return s>=8&&s<=200?Q(s+2*p.pl):null; },
  w:(x,p)=>{ const s=wh(x); return W3_r07auto(Q(s+2*p.pl),[['only one planet is counted across',s+p.pl],['the sun is counted twice and a planet once',2*s+p.pl],['the sun and planets are both doubled',2*(s+p.pl)],['the planets are counted, not the sun',2*p.pl]]); },
  ln:(x,p,r)=>qs(x)+' + 2 × '+p.pl+' = '+r});
sd('7·auto.counts','7·auto','rates, ratios and teeth',()=>pick([pick([120,150,200,240,250,300]),pick([2,3,4,5,10]),pick([16,20,24,30,36])]));
//@st
const V3_r07auto=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r07auto=(a,b)=>qa(a,qm(b,Q(-1)));
/* open-differential: the case's rate to one wheel's rate, in proportion to its distance from the bend's centre */
T('7·auto.wheel','7·auto','turns a minute','turns a minute','the open-differential technique',
  (q,c)=>{ if(qf(q.v)>3000) return null; const o=[]; [['7.5',Q(11,10),Q(9,10)],['3.75',Q(6,5),Q(4,5)],['15',Q(21,20),Q(19,20)]].forEach(([R,a,b])=>[['outer',a,b],['inner',b,a]].forEach(([s,k,k2])=>{ if(nice(qm(q.v,k))) o.push({R,s,k,k2}); })); return o.length?pk(o):null; },
  p=>'that is how fast a car’s differential case turns on a bend whose centre is '+p.R+' m from the middle of the driving axle, the two driving wheels 1.5 m apart; each wheel turns in proportion to its distance from the centre: find how fast the '+p.s+' wheel turns, in turns a minute',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r07auto(qm(x,p.k),[[qm(x,p.k2),'the other wheel’s distance is used'],[x,'both wheels are taken to turn with the case'],[qd(x,p.k),'the distances are turned round'],[qm(x,p.s==='outer'?qa(p.k,SUB_r07auto(p.k,Q(1))):SUB_r07auto(p.k,SUB_r07auto(Q(1),p.k))),'the whole 1.5 m is taken as the wheel’s distance from the middle']]));
/* equal-pull: with the other wheel held still, the spinning wheel turns at twice the case's rate */
T('7·auto.spin','7·auto','turns a minute','turns a minute','the equal-pull technique',
  (q,c)=>qf(q.v)<=3000&&nice(qm(q.v,Q(2)))?{}:null,
  ()=>'that is how fast a car’s open differential case turns while one driving wheel stands still on dry road and the other spins on ice; the case turns at the mean of the two wheels: find how fast the spinning wheel turns, in turns a minute',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V3_r07auto(qm(x,Q(2)),[[x,'the spinning wheel is taken to turn with the case'],[qd(x,Q(2)),'the case is taken to turn twice as fast as the wheel'],[qm(x,Q(3,2)),'the wheel is taken to run ahead of the case by half']]));
/* equal-pull: the load on each driving wheel to the most the axle passes, twice what the ice wheel can take */
T('7·auto.pull','7·auto','kilonewtons','kilonewtons of pull','the equal-pull technique',
  (q,c)=>qf(q.v)<=2000&&nice(qm(q.v,Q(1,10)))?{}:null,
  ()=>'that is how hard each driving wheel of a car presses down; one stands on ice, grip share about 0.05, and the other on dry road, about 0.8, and an open differential gives both wheels the same pull: find the most the axle can pull, in kilonewtons',
  (p,x)=>qm(x,Q(1,10)),
  (p,x)=>V3_r07auto(qm(x,Q(1,10)),[[qm(x,Q(1,20)),'only the ice wheel’s pull is counted'],[qm(x,Q(8,5)),'the dry wheel is taken to set the pull of both'],[qm(x,Q(17,20)),'each wheel is taken to pass its own grip, as if the differential were locked']]));
/* split-limit: the weaker wheel's pull times one more than the split limit */
T('7·auto.split','7·auto','kilonewtons','kilonewtons of pull','the split-limit technique',
  (q,c)=>{ if(qf(q.v)>2000) return null; const s=pk([Q(3),Q(5),Q(5,2),Q(4)].filter(s=>nice(qm(q.v,qm(Q(1,20),qa(s,Q(1))))))); return s?{s}:null; },
  p=>'that is how hard each driving wheel of a car presses down; one stands on ice, grip share about 0.05, and the other on dry road, about 0.8, and its limited-slip differential has a split limit of '+qs(p.s)+': find the most the axle can pull, in kilonewtons',
  (p,x)=>qm(x,qm(Q(1,20),qa(p.s,Q(1)))),
  (p,x)=>V3_r07auto(qm(x,qm(Q(1,20),qa(p.s,Q(1)))),[[qm(x,qm(Q(1,20),p.s)),'the weaker wheel’s own pull is left out'],[qm(x,Q(1,10)),'the differential is taken as an open one'],[qm(x,Q(17,20)),'each wheel is taken to pass its own grip, as if locked'],[qm(x,qm(Q(1,20),qa(p.s,Q(2)))),'the split limit is added to two, not one']]));
/* lock: each wheel passes up to its own grip, and the pair passes the sum */
T('7·auto.lock','7·auto','kilonewtons','kilonewtons of pull','the lock technique',
  (q,c)=>qf(q.v)<=2000&&nice(qm(q.v,Q(17,20)))?{}:null,
  ()=>'that is how hard each driving wheel of an off-road car presses down; one stands on ice, grip share about 0.05, and the other on dry road, about 0.8, and its differential is locked so both turn as one: find the most the axle can pull, in kilonewtons',
  (p,x)=>qm(x,Q(17,20)),
  (p,x)=>V3_r07auto(qm(x,Q(17,20)),[[qm(x,Q(1,10)),'the lock is taken to give equal pull, as an open differential does'],[qm(x,Q(8,5)),'both wheels are taken to grip as on dry road'],[qm(x,Q(4,5)),'the ice wheel’s pull is left out']]));
/* part-time: with front and back shafts locked, the front's extra distance in a turn must slip away */
T('7·auto.slip','7·auto','metres','metres','the part-time technique',
  (q,c)=>{ if(qf(q.v)>5000) return null; const k=pk([2,4,5].filter(k=>nice(qm(q.v,Q(k,100))))); return k?{k}:null; },
  p=>'that is how far the back wheels of a four-wheel-drive pickup roll in a tight turn, its front and back shafts locked together, while the front wheels, on wider circles, would roll '+p.k+'% farther: find how far the tyres must slip, in metres',
  (p,x)=>qm(x,Q(p.k,100)),
  (p,x)=>V3_r07auto(qm(x,Q(p.k,100)),[[qm(x,Q(100+p.k,100)),'the front wheels’ whole distance is given'],[qm(x,Q(p.k)),'the percent is taken as a whole number'],[qd(x,Q(p.k)),'the distance is divided by the percent']]));
/* all-wheel: drive into the centre differential to one axle's share, in proportion to the teeth of its gear */
T('7·auto.share','7·auto','newton metres of turning push','newton metres of turning push','the all-wheel technique',
  (q,c)=>{ if(qf(q.v)>50000) return null; const o=[]; [[24,16,56],[30,15,60]].forEach(([s,pl,r])=>[['front','sun',s,r],['back','ring',r,s]].forEach(([ax,g,a,b])=>{ const k=Q(a,s+r); if(nice(qm(q.v,k))) o.push({s,pl,r,ax,g,a,b,k}); })); return o.length?pk(o):null; },
  p=>'that is the turning push the gearbox puts into a car’s centre differential, a set that rides round a gear: its sun of '+p.s+' teeth drives the front and its ring of '+p.r+' the back, with planets of '+p.pl+', and the shares are in proportion to the sun’s and ring’s teeth: find the '+p.ax+' axle’s share, in newton metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r07auto(qm(x,p.k),[[qm(x,Q(p.b,p.s+p.r)),'the other axle’s share is given'],[qm(x,Q(p.a,p.b)),'one gear’s teeth are put over the other’s, not over both'],[qd(x,Q(2)),'the drive is split evenly'],[qm(x,Q(p.a,p.s+p.r+2*p.pl)),'the planets’ teeth are added in']]));
//@src
S('7·auto.s_case','7·auto','turns a minute','a differential on a bend',()=>{ const n=pk([100,200,250,300,400,500]), w=pk(WHO); return {v:Q(n),story:w+' watches a car’s differential on a test rig at '+AT()+': its case turns '+n+' times a minute.'}; });
S('7·auto.s_load','7·auto','kilonewtons','a driving wheel’s load',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' weighs a car at '+AT()+': each driving wheel presses down with '+n+' kilonewtons.'}; });
