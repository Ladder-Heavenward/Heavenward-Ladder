/* 9·auto5 How Do Tracks Spread a Machine Over Soft Ground? (road vehicles, rung 9). Techniques: track, ground-pressure, soil-grip, slip,
   blade-load. Numbers only from the page: 20 t presses with about 200 kN; footprints 2.6 m × 0.56 m (standard) and 3.2 × 0.91 (wide),
   two of them; wet clay holds 20 kPa with a grip share 0.1, dry sand 0 with 0.6; sprocket 25 teeth, links 0.2 m, slip 15 %;
   the push wasted is push times slipping speed; rolling drag a twentieth of the weight; soil 1800 kg a cubic metre, about 10 N a kg,
   sliding share 0.8; pull times speed is power. Footprints and speeds in the stations are made-up cases near the page's.
   All techniques linked; the track technique by the sprocket's run of chain (the shoes' standing still has no amount). */
//@st
const V3_r09auto5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r09auto5=(a,b)=>qa(a,qm(b,Q(-1)));
/* track: sprocket turns a minute to track speed, teeth × link length a turn */
T('9·auto5.track','9·auto5','turns a minute','metres a second','the track technique',
  q=>{ if(qf(q.v)>600) return null; const c=pk([[25,'0.2',Q(1,5)],[20,'0.2',Q(1,5)],[30,'0.2',Q(1,5)],[24,'0.25',Q(1,4)],[32,'0.25',Q(1,4)]].filter(c=>{ const v=qm(q.v,qd(qm(Q(c[0]),c[2]),Q(60))); return nice(v)&&qf(v)<=6; })); return c?{n:c[0],s:c[1],l:c[2]}:null; },
  p=>'that is how fast the drive sprocket of a crawler track turns; it has '+p.n+' teeth, each hauling one link '+p.s+' m long, so each turn runs '+p.n+' links of track: find the track speed in metres a second',
  (p,x)=>qm(x,qd(qm(Q(p.n),p.l),Q(60))),
  (p,x)=>V3_r09auto5(qm(x,qd(qm(Q(p.n),p.l),Q(60))),[[qm(x,qm(Q(p.n),p.l)),'the minutes are not turned into seconds'],[qm(x,Q(p.n,60)),'the link length is left out, as if each tooth ran a metre'],[qd(qm(x,qm(Q(p.n),p.l)),Q(3600)),'the turns are taken as an hour’s, not a minute’s']]));
/* slip: track speed to ground speed, slip a share of the track speed */
T('9·auto5.slip','9·auto5','metres a second','metres a second','the slip technique',
  q=>{ if(qf(q.v)>20) return null; const s=pk([5,10,15,20,25].filter(s=>nice(qm(q.v,Q(100-s,100))))); return s?{s}:null; },
  p=>'that is the speed of a crawler’s track pushing a heavy load, and the track slips '+p.s+' percent, slip being the track speed less the ground speed as a share of the track speed: find the machine’s ground speed in metres a second',
  (p,x)=>qm(x,Q(100-p.s,100)),
  (p,x)=>V3_r09auto5(qm(x,Q(100-p.s,100)),[[qm(x,Q(p.s,100)),'the slip share is taken as the ground speed'],[qm(x,Q(100+p.s,100)),'the slip is added to the track speed'],[qd(x,Q(100+p.s,100)),'the slip is taken as a share of the ground speed, not of the track speed']]));
/* slip: the push at a slip wastes push times slipping speed as power */
T('9·auto5.waste','9·auto5','kilonewtons','kilowatts','the slip technique',
  q=>{ if(qf(q.v)>400) return null; const c=pk([[1,5],[1,10],[1,15],[1,20],[2,5],[2,10],[2,15]].filter(([v,s])=>nice(qm(q.v,Q(v*s,100))))); return c?{v:c[0],s:c[1]}:null; },
  p=>'that is the push a crawler’s tracks give while running at '+p.v+' m/s and slipping '+p.s+' percent, and the power churned into the soil is the push times the slipping speed, the track speed times the slip: find that power in kilowatts',
  (p,x)=>qm(x,Q(p.v*p.s,100)),
  (p,x)=>V3_r09auto5(qm(x,Q(p.v*p.s,100)),[[qm(x,Q(p.v)),'the whole track speed is taken as the slipping speed'],[qm(x,Q(p.v*p.s)),'the percent is not divided by 100'],[qm(x,Q(p.v*(100-p.s),100)),'the ground speed is taken as the slipping speed']]));
/* ground-pressure: weight over two footprints, length × shoe width doubled */
T('9·auto5.press','9·auto5','kilonewtons','kilopascals','the ground-pressure technique',
  q=>{ if(qf(q.v)>2000) return null; const c=pk([['2',Q(2),'0.5',Q(1,2)],['2.5',Q(5,2),'0.5',Q(1,2)],['3',Q(3),'0.5',Q(1,2)],['2',Q(2),'0.75',Q(3,4)],['4',Q(4),'0.5',Q(1,2)],['3',Q(3),'0.75',Q(3,4)],['2.5',Q(5,2),'0.8',Q(4,5)]].filter(c=>nice(qd(q.v,qm(Q(2),qm(c[1],c[3])))))); return c?{L:c[0],l:c[1],B:c[2],b:c[3]}:null; },
  p=>'that is the weight of a tracked machine standing on two tracks, each lying flat on the ground for '+p.L+' m with shoes '+p.B+' m wide, and a kilonewton on each square metre is a kilopascal: find its ground pressure in kilopascals',
  (p,x)=>qd(x,qm(Q(2),qm(p.l,p.b))),
  (p,x)=>V3_r09auto5(qd(x,qm(Q(2),qm(p.l,p.b))),[[qd(x,qm(p.l,p.b)),'the weight is put on one footprint only'],[qm(x,qm(Q(2),qm(p.l,p.b))),'the weight is multiplied by the footprint'],[qd(x,qm(Q(2),qa(p.l,p.b))),'the length and width are added, not multiplied']]));
/* soil-grip: weight to the most push, stickiness × footprint + grip share × weight */
T('9·auto5.grip','9·auto5','kilonewtons','kilonewtons','the soil-grip technique',
  (q,c)=>{ if(qf(q.v)>2000) return null; const A=pk([2,3,4,6]), s=pk([['wet clay that holds 20 kilonewtons on each square metre with no weight on it and grips a tenth of each newton pressing on it',20,Q(1,10)],['dry sand that is not sticky at all but grips 0.6 of each newton pressing on it',0,Q(3,5)]]);
    return nice(qm(q.v,s[2]))?{A,s:s[0],c:s[1],g:s[2]}:null; },
  p=>'that is the weight of a tracked machine whose two footprints cover '+p.A+' square metres in all, on '+p.s+': find the most the tracks can push, in kilonewtons',
  (p,x)=>qa(Q(p.c*p.A),qm(x,p.g)),
  (p,x)=>{ const r=qa(Q(p.c*p.A),qm(x,p.g)); return p.c?V3_r09auto5(r,[[qm(x,p.g),'the stickiness is left out'],[Q(p.c*p.A),'the grip share is left out'],[qa(Q(p.c*p.A),x),'the whole weight is taken as grip']])
    :V3_r09auto5(r,[[x,'the whole weight is taken as the push'],[qd(x,Q(10)),'wet clay’s grip share of a tenth is used'],[qa(Q(20*p.A),qm(x,p.g)),'clay’s stickiness is counted in loose dry sand too']]); },{par:1});
/* blade-load: the most push to the drawbar pull, less a rolling drag of a twentieth of the weight */
T('9·auto5.drag','9·auto5','kilonewtons','kilonewtons','the blade-load technique',
  (q,c)=>{ const W=pk([100,200,300,400].filter(W=>qf(q.v)>W/20&&qf(q.v)<=W)); return W?{W}:null; },
  p=>'that is the most push the soil gives the tracks of a machine weighing '+p.W+' kilonewtons, and rolling in soft ground drags back about a twentieth of the weight: find the drawbar pull left, in kilonewtons',
  (p,x)=>SUB_r09auto5(x,Q(p.W/20)),
  (p,x)=>V3_r09auto5(SUB_r09auto5(x,Q(p.W/20)),[[qa(x,Q(p.W/20)),'the drag is added to the push'],[qm(x,Q(19,20)),'a twentieth of the push is taken off, not of the weight'],[SUB_r09auto5(x,Q(p.W/10)),'the drag is taken as a tenth of the weight']]),{par:1});
/* blade-load: cubic metres of soil heaped on the blade to its weight, 1800 kg a cubic metre, 10 N a kg */
T('9·auto5.heap','9·auto5','cubic metres','kilonewtons','the blade-load technique',
  q=>qf(q.v)>0&&qf(q.v)<=30&&nice(qm(q.v,Q(18)))?{}:null,
  ()=>'that is the soil heaped in front of a dozer blade, at 1800 kg a cubic metre and about 10 newtons a kilogram: find its weight in kilonewtons',
  (p,x)=>qm(x,Q(18)),
  (p,x)=>V3_r09auto5(qm(x,Q(18)),[[qm(x,Q(1800)),'the kilograms are taken as kilonewtons'],[qm(x,Q(9,5)),'the tonnes are taken as kilonewtons, the 10 newtons a kilogram left out'],[qm(x,Q(72,5)),'the push to slide it, 0.8 of its weight, is given instead']]));
/* blade-load: the heap's weight to the push to slide it, sliding share 0.8 */
T('9·auto5.slide','9·auto5','kilonewtons','kilonewtons','the blade-load technique',
  q=>qf(q.v)>0&&qf(q.v)<=600&&nice(qm(q.v,Q(4,5)))?{}:null,
  ()=>'that is the weight of a heap of soil on a dozer blade, and a heap needs a push of 0.8 of each newton of its weight to slide on the soil below it: find the push the blade needs, in kilonewtons',
  (p,x)=>qm(x,Q(4,5)),
  (p,x)=>V3_r09auto5(qm(x,Q(4,5)),[[qm(x,Q(5,4)),'the weight is divided by the sliding share'],[x,'the heap is taken to need a push of its whole weight'],[qd(x,Q(10)),'the soil’s grip share of a tenth is used for the sliding share']]));
/* blade-load: power at the tracks to the most pull at a speed, pull × speed = power */
T('9·auto5.gear','9·auto5','kilowatts','kilonewtons','the blade-load technique',
  q=>{ if(qf(q.v)>1000) return null; const v=pk([Q(3,2),Q(2),Q(5,2),Q(3)].filter(v=>nice(qd(q.v,v)))); return v?{v}:null; },
  p=>'that is the power reaching a crawler’s tracks, and pull times speed is power: find the most it can pull at '+(qe(p.v,Q(3,2))?'1.5':qe(p.v,Q(5,2))?'2.5':qs(p.v))+' m/s, in kilonewtons',
  (p,x)=>qd(x,p.v),
  (p,x)=>V3_r09auto5(qd(x,p.v),[[qm(x,p.v),'the power is multiplied by the speed'],[x,'the pull is taken as the power, whatever the speed'],[qd(x,qm(Q(2),p.v)),'the power is shared between the two tracks']]));
//@src
S('9·auto5.s_dozer','9·auto5','kilonewtons','a crawler’s weight',()=>{ const n=pk([100,150,200,250,300,400]), w=pk(WHO); return {v:Q(n),story:w+' reads a crawler’s plate at '+AT()+': it presses down with '+n+' kilonewtons.'}; });
S('9·auto5.s_sprocket','9·auto5','turns a minute','a drive sprocket turning',()=>{ const n=pk([6,10,12,15,20,24,30]), w=pk(WHO); return {v:Q(n),story:w+' times a crawler’s drive sprocket at '+AT()+': it turns '+n+' times a minute.'}; });
