/* 8·eng3 Why Does a Switch Need Two Set Points? (engineering, rung 8). Techniques: chatter, two-level, snap, band-width.
   Numbers only from the page: a heater set at 25 °C, true value 24.9 and wobble 0.2 giving readings 24.7 to 25.1; a track relay
   closing at 80 mA and opening at 50 mA, a band 30 wide; a wobble narrower than half the band cannot flip it back; a snap switch on
   at 4 and off at 3; a tank to be kept from 24.5 to 25.5, a swing of 1, the band wider than twice the wobble and no wider than the
   swing. Other set values, wobbles, bands and swings are made-up cases.
   No link: the snap technique keeps the band in a part's shape; its only numbers are the two pushes, whose difference is the
   two-level technique's band width, already linked. */
//@nl
const W_r08eng3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* chatter: one set value s chatters once the true value is within the wobble w of it, |s − c| ≤ w */
nl('8·eng3.chatter',{cite:'the chatter technique',mk:()=>({w:pick([Q(1,5),Q(1,2),Q(1),Q(2),Q(3)])}),
  say:(p,x,nm)=>'a switch with one set value of '+nm+' watches a slowly rising reading that wobbles '+qs(p.w)+' either side of the true value; give the lowest true value at which it can begin to chatter',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qsub(x,p.w); return qpos(r)&&r.p<=999?r:null; },
  w:(x,p)=>W_r08eng3(qsub(x,p.w),[['the wobble is added, as if chatter began past the set value',qa(x,p.w)],['twice the wobble is taken off',qsub(x,qm(p.w,Q(2)))],['chatter is taken to begin only at the set value',x],['the wobble alone is given',p.w]]),
  ln:(x,p,r)=>'|s − c| ≤ w: c ≥ '+qs(x)+' − '+qs(p.w)+' = '+r});
/* two-level: a wobble narrower than half the hold band cannot flip the switch one way and back */
nl('8·eng3.wobble',{cite:'the two-level technique',mk:()=>({}),
  say:(p,x,nm)=>'a switch’s on level and off level are '+nm+' apart, its hold band; give the wobble either side at or above which a reading could flip it one way and back, half the band',
  f:x=>qpos(x)&&qlt(x,Q(1000))?qd(x,Q(2)):null,
  w:x=>W_r08eng3(qd(x,Q(2)),[['the whole band is taken as the wobble',x],['the band is doubled, not halved',qm(x,Q(2))],['the band is halved twice',qd(x,Q(4))]]),
  ln:(x,p,r)=>'2w < u − d, so w < '+qs(x)+' ÷ 2 = '+r});
/* band-width: the band must lie between twice the wobble and the swing allowed; the room is the swing less twice the wobble */
nl('8·eng3.room',{cite:'the band-width technique',mk:()=>({w:pick([Q(1,10),Q(1,5),Q(1,4),Q(1,2),Q(1)])}),
  say:(p,x,nm)=>'a job allows a swing of '+nm+', and the reading wobbles '+qs(p.w)+' either side; the hold band must be wider than twice the wobble and no wider than the swing: give the room between the two, in which the band’s width is chosen',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qsub(x,qm(p.w,Q(2))); return qpos(r)&&r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W_r08eng3(qsub(x,qm(p.w,Q(2))),[['the wobble is taken once, not twice',qsub(x,p.w)],['twice the wobble is added to the swing',qa(x,qm(p.w,Q(2)))],['twice the wobble alone is given',qm(p.w,Q(2))],['the whole swing is given',x]]),
  ln:(x,p,r)=>'room = swing − 2w = '+qs(x)+' − 2 × '+qs(p.w)+' = '+r});
sd('8·eng3.counts','8·eng3','set values, bands and swings',()=>pick([pick([1,2,3,5,10,30]),pick([20,25,40,50,60,80]),pick([Q(1,2),Q(3,2)])]));
//@st
const V_r08eng3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r08eng3=(a,b)=>qa(a,qm(b,Q(-1)));
/* two-level: a relay's pick-up level in milliamps to its drop-away level, a band b mA below */
T('8·eng3.drop','8·eng3','milliamps','milliamps','the two-level technique',
  (q,c)=>{ const b=pk([1,2,5,10,20,30].filter(b=>qf(q.v)>=3*b&&qf(q.v)<=5000)); return b&&nice(D_r08eng3(q.v,Q(b)))?{b}:null; },
  p=>'that is the pick-up level of a track relay, the coil current at which it closes; it is built with a hold band '+p.b+' mA wide, and opens again only at the drop-away level below the band: find the drop-away level in milliamps',
  (p,x)=>D_r08eng3(x,Q(p.b)),
  (p,x)=>V_r08eng3(D_r08eng3(x,Q(p.b)),[[qa(x,Q(p.b)),'the band is put above the pick-up level'],[D_r08eng3(x,Q(2*p.b)),'the band is taken off twice'],[Q(p.b),'the band’s width is given, not the level']]),{par:1});
/* band-width: degrees of a reading's wobble to the width a heater's band must pass, twice the wobble */
T('8·eng3.least','8·eng3','degrees','degrees','the band-width technique',
  (q,c)=>nice(qm(q.v,Q(2)))&&qf(q.v)<=200?{}:null,
  ()=>'that is how far a tank thermometer’s reading wobbles either side of the true warmth; a heater with an on level and an off level chatters unless its hold band is wider than twice the wobble: find the width the band must pass, in degrees',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V_r08eng3(qm(x,Q(2)),[[x,'the wobble is counted on one side only'],[qd(x,Q(2)),'the wobble is halved, not doubled'],[qm(x,Q(4)),'the wobble is doubled twice']]));
/* chatter: degrees of a true warmth to the highest reading it can give, true value plus the wobble w */
T('8·eng3.reads','8·eng3','degrees','degrees','the chatter technique',
  (q,c)=>{ const w=pk([Q(1,5),Q(1,2),Q(1)]); return nice(qa(q.v,w))&&qf(q.v)<=200?{w}:null; },
  p=>'that is the true warmth of stirred water in a tank, and its thermometer’s reading wobbles up to '+(qe(p.w,Q(1))?'1 degree':qs(p.w)+' of a degree')+' either side of it, the stretch |x − c| ≤ w: find the highest reading it can give, in degrees',
  (p,x)=>qa(x,p.w),
  (p,x)=>V_r08eng3(qa(x,p.w),[[D_r08eng3(x,p.w),'the lowest reading is given'],[qa(x,qm(p.w,Q(2))),'the wobble is counted twice'],[x,'the reading is taken to be the true value']]),{par:1});
//@src
S('8·eng3.s_relay','8·eng3','milliamps','a track relay’s pick-up',()=>{ const n=pk([30,60,80,100,120,150]), w=pk(WHO); return {v:Q(n),story:w+' tests a track relay at '+AT()+': it closes when its coil current reaches '+n+' milliamps.'}; });
S('8·eng3.s_wobble','8·eng3','degrees','a thermometer’s wobble',()=>{ const n=pk([Q(1,10),Q(1,5),Q(1,4),Q(1,2)]), w=pk(WHO); return {v:n,story:w+' watches a fish tank’s thermometer at '+AT()+': its reading wobbles '+qs(n)+' of a degree either side of the true warmth.'}; });
