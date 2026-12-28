/* 12·auto5 How Does a Truck and Trailer Turn? (road vehicles, rung 12). Techniques: fifth-wheel, following, cut, jackknife, whip.
   Numbers only from the page: the nose corners swing on a circle 1.75 m round the kingpin, the cab's back 2.2 m ahead of it, the plate
   slid 0.3 m forward; whip ratios 1.2 and 1.5, multiplied down the train. Other radii and slides are made-up cases, said as such.
   No link: the following technique is a drawing made in short steps, not an amount; the cut is read off that drawing on this rung, and
   its working waits for rung 18's rule for triangles with a square corner (and roots of non-squares); the jackknife technique sorts
   which wheels lock into what follows, with no amount to carry. */
//@nl
const DS_n_r12auto5=v=>{ for(let k=0;k<=4;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const W3_r12auto5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* whip: a train's whip ratios multiply; one more trailer behind a joint of ratio r */
nl('12·auto5.whip',{cite:'the whip technique',mk:()=>({r:pick([Q(3,2),Q(6,5),Q(5,4),Q(2)])}),
  say:(p,x,nm)=>'in a quick swerve the last trailer of a train swings '+nm+' times as far as the tractor; one more trailer is hung behind it on a joint whose whip ratio is '+DS_n_r12auto5(p.r)+'; give how many times as far as the tractor the new last trailer swings',
  f:(x,p)=>qpos(x)&&qlt(x,Q(20))?qm(x,p.r):null,
  w:(x,p)=>W3_r12auto5(qm(x,p.r),[['the ratios are added, not multiplied',qa(x,p.r)],['only the new joint’s ratio is given',p.r],['the new joint is taken to divide the swing',qd(x,p.r)],['the extra over 1 is added',qa(x,qsub(p.r,Q(1)))]]),
  ln:(x,p,r)=>'whip ratios multiply: '+qs(x)+' × '+qs(p.r)+' = '+r});
/* fifth-wheel: sliding the plate forward by s takes s off the gap between the nose's swing and the cab */
nl('12·auto5.slide',{cite:'the fifth-wheel technique',mk:()=>({s:pick([Q(3,10),Q(1,5),Q(1,4),Q(1,10)])}),
  say:(p,x,nm)=>'a semitrailer’s nose corners clear the back of the cab by '+nm+' m at every fold; the fifth-wheel plate is slid '+DS_n_r12auto5(p.s)+' m forward to put more load on the steering axle; give the gap left, in metres',
  f:(x,p)=>qpos(x)&&qlt(p.s,x)&&qlt(x,Q(3))?qsub(x,p.s):null,
  w:(x,p)=>W3_r12auto5(qsub(x,p.s),[['the slide is added to the gap',qa(x,p.s)],['the slide is taken off twice, once for each corner',qsub(x,qm(p.s,Q(2)))],['the gap is taken not to change, the trailer sliding too',x]]),
  ln:(x,p,r)=>'gap left = '+qs(x)+' − '+qs(p.s)+' = '+r});
sd('12·auto5.counts','12·auto5','whip ratios and gaps in metres',()=>pick([Q(6,5),Q(3,2),Q(9,5),Q(2),Q(1,2),Q(9,20),Q(3,5),Q(1)]));
//@st
const DS_r12auto5=v=>{ for(let k=0;k<=4;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const V3_r12auto5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r12auto5=(a,b)=>qa(a,qn(b));
/* fifth-wheel: the cab's back ahead of the kingpin, less the radius the nose corners swing on, is the gap */
T('12·auto5.gap','12·auto5','metres','metres','the fifth-wheel technique',
  (q,c)=>{ const r=pk([Q(7,4),Q(3,2),Q(2),Q(8,5)].filter(r=>{ const g=SB_r12auto5(q.v,r); return g.p>0&&qf(g)<=2&&nice(g); })); return r?{r}:null; },
  p=>'that is how far the back of a tractor’s cab is ahead of the kingpin; a semitrailer’s front corners swing on a circle '+DS_r12auto5(p.r)+' m round the kingpin as it folds: find the gap left at every fold, in metres',
  (p,x)=>SB_r12auto5(x,p.r),
  (p,x)=>V3_r12auto5(SB_r12auto5(x,p.r),[[qa(x,p.r),'the swing is added to the distance'],[SB_r12auto5(x,qm(p.r,Q(2))),'the circle’s width across is taken off, not its radius'],[SB_r12auto5(x,qd(p.r,Q(2))),'the radius is halved']]),{par:1});
/* whip: the tractor's sideways swing to the last trailer's, times each joint's whip ratio */
T('12·auto5.train','12·auto5','metres','metres','the whip technique',
  q=>{ const c=pk([[Q(6,5),Q(3,2)],[Q(6,5),Q(3,2),Q(3,2)],[Q(3,2),Q(3,2)],[Q(6,5),Q(5,4)]].filter(c=>{ const v=qm(q.v,c.reduce((a,b)=>qm(a,b),Q(1))); return qf(q.v)<=3&&nice(v); })); return c?{c}:null; },
  p=>'that is how far a tractor’s back swings sideways in a quick swerve; it pulls '+(p.c.length===2?'two':'three')+' trailers, whose joints have whip ratios '+p.c.map(DS_r12auto5).join(', ').replace(/, ([^,]*)$/,' and $1')+' in turn: find how far the last trailer’s back swings, in metres',
  (p,x)=>qm(x,p.c.reduce((a,b)=>qm(a,b),Q(1))),
  (p,x)=>V3_r12auto5(qm(x,p.c.reduce((a,b)=>qm(a,b),Q(1))),[[qm(x,p.c.reduce((a,b)=>qa(a,b),Q(0))),'the whip ratios are added, not multiplied'],[qm(x,p.c[p.c.length-1]),'only the last joint’s ratio is used'],[x,'the last trailer is taken to swing as the tractor does'],[qm(x,p.c[0]),'only the first joint’s ratio is used']]));
//@src
const DS_s_r12auto5=v=>{ for(let k=0;k<=4;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
S('12·auto5.s_cab','12·auto5','metres','a tractor’s cab and kingpin',()=>{ const n=pk([Q(11,5),Q(12,5),Q(5,2),Q(13,5),Q(2)]), w=pk(WHO); return {v:n,story:w+' measures a tractor at '+AT()+': the back of its cab is '+DS_s_r12auto5(n)+' m ahead of the kingpin.'}; });
S('12·auto5.s_swerve','12·auto5','metres','a swerve',()=>{ const n=pk([Q(1,2),Q(1),Q(2,5),Q(3,5),Q(4,5)]), w=pk(WHO); return {v:n,story:w+' swerves a tractor round a fallen box at '+AT()+': its back swings '+DS_s_r12auto5(n)+' m sideways.'}; });
