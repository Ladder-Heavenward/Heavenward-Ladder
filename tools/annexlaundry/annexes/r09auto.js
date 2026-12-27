/* 9·auto How Does a Clutch Pass Torque Without Teeth? (road vehicles, rung 9). Techniques: flywheel, capacity, clamp-spring, dog,
   synchroniser. Numbers only from the page: flywheel and crank hold about 400 J at 800 turns a minute, each firing 40 J spare, an
   energy swing of a tenth giving a speed swing of a twentieth; stored energy goes with the square of the speed; clamp 6000 N, grip
   share 0.3, two faces, middle radius 0.1 m; a motorcycle clutch in oil, grip 0.1, fourteen faces (its 0.05 m radius is a made-up
   case); coil springs squeezed 10 mm for 6000 N, wear of 1 and 2 mm; gear ratios 2.0 (second) and 1.4 (third); synchroniser push
   wedged about nine times, grip about 0.1, radius about 40 mm.
   All techniques linked. */
//@nl
/* flywheel: a share swing of the stored energy makes about half that share swing of the speed, in every hundred */
nl('9·auto.swing',{cite:'the flywheel technique',mk:()=>({}),
  say:(p,x,nm)=>'between firings a flywheel’s stored energy swings by '+nm+' in every hundred; give about how many in every hundred its speed swings by',
  f:x=>x.p>0&&qlt(x,Q(51))?qd(x,Q(2)):null,
  w:x=>[['the energy swing is taken as the speed swing',x],['the swing is doubled, not halved',qm(x,Q(2))],['the swing is halved twice',qd(x,Q(4))]],
  ln:(x,p,r)=>'speed swing ≈ energy swing ÷ 2 = '+qs(x)+' ÷ 2 = '+r});
/* flywheel: stored energy goes with the square of the speed */
nl('9·auto.store',{cite:'the flywheel technique',mk:()=>({k:pick([Q(2),Q(3),Q(1,2)])}),
  say:(p,x,nm)=>'a flywheel and crank hold '+nm+' joules at one speed; give the joules they hold at '+(qe(p.k,Q(1,2))?'half':qs(p.k)+' times')+' that speed',
  f:(x,p)=>x.p>0&&qlt(Q(1),x)?qm(x,qm(p.k,p.k)):null,
  w:(x,p)=>[['the energy is taken to grow as the speed, not its square',qm(x,p.k)],['the speed is cubed',qm(x,qpow(p.k,3))],['the square is divided by, not multiplied',qd(x,qm(p.k,p.k))]],
  ln:(x,p,r)=>'stored energy goes as speed²: '+qs(x)+' × '+qs(p.k)+'² = '+r});
sd('9·auto.energy','9·auto','energy swings in a hundred and stored joules',()=>pick([pick([4,5,10,20]),pick([200,400,800,1600])]));
//@st
const V3_r09auto=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* capacity: newtons of clamp to newton metres of turning, clamp times grip times faces times middle radius */
T('9·auto.cap','9·auto','newtons','newton metres of turning push','the capacity technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[Q(3,10),2,Q(1,10),'a car’s clutch: the lining grips at a share of 0.3, both faces of one disc rub, at a middle radius of 0.1 m'],[Q(1,10),14,Q(1,20),'a motorcycle’s clutch running in oil: the grip share is 0.1, seven lined plates give fourteen faces, at a middle radius of 0.05 m (a made-up size)']]
      .filter(c=>{ const v=qm(q.v,qm(qm(c[0],Q(c[1])),c[2])); return nice(v)&&qf(v)<=60000; })); return c?{g:c[0],n:c[1],r:c[2],d:c[3]}:null; },
  p=>'that is the clamp of the spring on '+p.d+': find the capacity, the most turning it passes before it slips, in newton metres',
  (p,x)=>qm(x,qm(qm(p.g,Q(p.n)),p.r)),
  (p,x)=>V3_r09auto(qm(x,qm(qm(p.g,Q(p.n)),p.r)),[[qm(x,p.g),'the capacity is taken as clamp times grip alone'],[qm(x,qm(p.g,p.r)),'only one rubbing face is counted'],[qm(x,qm(p.g,Q(p.n))),'the radius is left out']]));
/* clamp-spring: newtons of coil-spring clamp new to newtons after wear, in proportion to the squeeze left */
T('9·auto.wear','9·auto','newtons','newtons','the clamp-spring technique',
  q=>{ if(!(q.v.p>0)) return null; const w=pk([1,2].filter(w=>nice(qm(q.v,Q(10-w,10))))); return w?{w}:null; },
  p=>'that is the clamp of a ring of coil springs squeezed 10 mm with the clutch lining new; a coil spring pushes in proportion to its squeeze, and '+p.w+' mm of wear lets them out by as much: find the clamp after the wear in newtons',
  (p,x)=>qm(x,Q(10-p.w,10)),
  (p,x)=>V3_r09auto(qm(x,Q(10-p.w,10)),[[qm(x,Q(p.w,10)),'the clamp lost is given, not the clamp left'],[x,'the clamp is taken to hold, as a diaphragm spring’s does'],[qm(x,Q(10,10-p.w)),'the squeezes are set the wrong way up']]));
/* dog: turns a minute of the output shaft to turns a minute the input must reach, times the new gear's ratio */
T('9·auto.dog','9·auto','turns a minute','turns a minute','the dog technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>4000) return null; const c=pk([[Q(2),'second, ratio 2.0',Q(7,5)],[Q(7,5),'third, ratio 1.4',Q(2)]].filter(c=>nice(qm(q.v,c[0])))); return c?{r:c[0],g:c[1],o:c[2]}:null; },
  p=>'that is the speed of a gearbox’s output shaft at a fixed road speed; for the dogs of '+p.g+', to lock, the input side must turn at the output speed times that gear’s ratio: find the input speed in turns a minute',
  (p,x)=>qm(x,p.r),
  (p,x)=>V3_r09auto(qm(x,p.r),[[qd(x,p.r),'the output speed is divided by the ratio'],[x,'the two sides are taken to turn at one speed already'],[qm(x,p.o),'the other gear’s ratio is used']]));
/* synchroniser: newtons of push on the collar to newton metres of the cone's turning */
T('9·auto.sync','9·auto','newtons','newton metres of turning push','the synchroniser technique',
  q=>{ if(!(q.v.p>0)) return null; const v=qm(q.v,Q(9,250)); return nice(v)&&qf(v)<=60000?{}:null; },
  ()=>'that is the push on a synchroniser’s collar; the cone wedges it into a squeeze about nine times as large, the cone grips at a share of about 0.1 in oil, at a radius of about 40 mm: find the cone’s turning effect in newton metres',
  (p,x)=>qm(x,Q(9,250)),
  (p,x)=>V3_r09auto(qm(x,Q(9,250)),[[qm(x,Q(1,250)),'the wedge factor is left out'],[qm(x,Q(9,25)),'the grip share is left out'],[qm(x,Q(36)),'the radius is taken in millimetres, not metres']]));
//@src
S('9·auto.s_clamp','9·auto','newtons','a clutch spring’s clamp',()=>{ const n=pk([4000,5000,6000,8000]), w=pk(WHO); return {v:Q(n),story:w+' reads a clutch maker’s sheet at '+AT()+': its spring clamps the disc with '+n.toLocaleString('en-US')+' newtons.'}; });
S('9·auto.s_shaft','9·auto','turns a minute','a gearbox’s output shaft',()=>{ const n=pk([800,1000,1200,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' drives at a steady road speed near '+AT()+', the gearbox’s output shaft turning '+n.toLocaleString('en-US')+' turns a minute.'}; });
