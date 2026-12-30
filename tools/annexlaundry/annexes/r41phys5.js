/* 41·phys5 Can You Look Without Disturbing? (physics, quantum). Techniques: dark-exit, watched-state, wiping, telling-apart,
   faint-look, leave-together, shared-state. Numbers only from the page: a quarter of runs click at the dark exit; N checks of a
   steadily turned state each pass cos² of the small step (a quarter turn in N steps of 90/N degrees); reading the mark at 45°
   gives ¼(1 + cos φ); overlap c, error ½(1 − √(1 − c²)), sure answer 1 − c; weak value A_w = (cos β + sin β)/(cos β − sin β)
   = (1 + t)/(1 − t) with t = tan β, the kept spots shifted by g · A_w; alike photons leave together, told-apart ones split half
   the time; spread 1/√N one at a time against 1/N shared. The plate's sideways shift is the one amount with a unit (a station).
   All techniques linked. */
//@nl
const K3_r41phys5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r41phys5=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
const SQ_r41phys5=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* dark-exit: with the film in one arm, a quarter of the photons reach the dark exit */
nl('41·phys5.dark',{cite:'the dark-exit technique',mk:()=>({}),
  say:(p,x,nm)=>'a two-path device set so one exit is dark has a speck of film in one arm, and '+nm+' single photons are sent through it; give how many, on average, click at the dark exit',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=3996?OK_r41phys5(Q(n,4)):null; },
  w:x=>{ const n=wh(x); return K3_r41phys5(Q(n,4),[['the half that meet the film are counted',Q(n,2)],['every photon that does not mark the film is counted',Q(3*n,4)],['the quarter is halved again',Q(n,8)]]); },
  ln:(x,p,r)=>'½ · ½ · '+qs(x)+' = '+r});
/* watched-state: a quarter turn in N steps turns 90/N degrees at each step */
nl('41·phys5.step',{cite:'the watched-state technique',mk:()=>({}),
  say:(p,x,nm)=>'a photon’s shaking is turned from level to upright in '+nm+' equal small steps, checked by a level filter after each; give the small angle of each step in degrees',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=90?OK_r41phys5(Q(90,n)):null; },
  w:x=>{ const n=wh(x); return K3_r41phys5(Q(90,n),[['a half turn is shared out, not a quarter',Q(180,n)],['one step too many is counted',Q(90,n+1)],['the whole quarter turn is given',Q(90)],['an eighth turn is shared out',Q(45,n)]]); },
  ln:(x,p,r)=>'90° ÷ '+qs(x)+' = '+r});
/* watched-state: each check passes cos² of the small step, so all N checks pass with that chance to the N-th power */
nl('41·phys5.pass',{cite:'the watched-state technique',mk:()=>({n:pick([2,3])}),
  say:(p,x,nm)=>'each check of a steadily turned photon passes it with chance '+nm+' percent, the cos² of the angle turned at each step, and sets it back level; give the chance in percent that it passes all '+p.n+' checks',
  f:(x,p)=>{ const c=wh(x); return c&&c>=1&&c<=99?OK_r41phys5(Q(Math.pow(c,p.n),Math.pow(100,p.n-1))):null; },
  w:(x,p)=>{ const c=wh(x); return K3_r41phys5(Q(Math.pow(c,p.n),Math.pow(100,p.n-1)),[['the chances are added, not multiplied',Q(c*p.n)],['one check is counted',Q(c)],['one check too many is counted',Q(Math.pow(c,p.n+1),Math.pow(100,p.n))],['the chance of being taken at the first check is given',Q(100-c)]]); },
  ln:(x,p,r)=>'('+qs(x)+'/100)^'+p.n+' = '+r});
nl('41·phys5.wipe',{cite:'the wiping technique',mk:()=>({}),
  say:(p,x,nm)=>'a photon in a two-path device whose arms are marked by level and upright shaking meets a delay of '+nm+' degrees between the arms; give the chance in percent that it reaches the bright exit and its mark reads along 45°',
  f:x=>{ const c={60:Q(1,2),120:Q(-1,2),240:Q(-1,2),300:Q(1,2),90:Q(0),270:Q(0)}[wh(x)]; return c?qm(Q(25),qa(Q(1),c)):null; },
  w:x=>{ const c={60:Q(1,2),120:Q(-1,2),240:Q(-1,2),300:Q(1,2),90:Q(0),270:Q(0)}[wh(x)]; return K3_r41phys5(qm(Q(25),qa(Q(1),c)),[['the −45° reading is used',qm(Q(25),qsub(Q(1),c))],['the mark is ignored and the full band ½(1 + cos φ) taken',qm(Q(50),qa(Q(1),c))],['no bands are taken to be sorted, as with the mark unread',Q(50)],['the ¼ is left off',qm(Q(100),qa(Q(1),c))]]); },
  ln:(x,p,r)=>'¼(1 + cos '+qs(x)+'°) = '+r});
nl('41·phys5.err',{cite:'the telling-apart technique',mk:()=>({}),
  say:(p,x,nm)=>'two single states, sent equally often, overlap by c = '+nm+'; give the least chance of error of one reading that must always name one of them',
  f:x=>{ if(!(x&&x.p>0&&x.p<x.q)) return null; const a=SQ_r41phys5(x.q*x.q-x.p*x.p); return a?OK_r41phys5(qm(Q(1,2),qsub(Q(1),Q(a,x.q)))):null; },
  w:x=>{ const a=SQ_r41phys5(x.q*x.q-x.p*x.p), s=Q(a,x.q); return K3_r41phys5(qm(Q(1,2),qsub(Q(1),s)),[['the chance of being right is given',qm(Q(1,2),qa(Q(1),s))],['the overlap is used in place of the root',qm(Q(1,2),qsub(Q(1),x))],['the sure-answer chance 1 − c is given',qsub(Q(1),x)],['the overlap is halved',qm(x,Q(1,2))]]); },
  ln:(x,p,r)=>'½(1 − √(1 − ('+qs(x)+')²)) = '+r});
/* telling-apart: a reading that never errs gives a sure answer with chance at best 1 − c */
nl('41·phys5.sure',{cite:'the telling-apart technique',mk:()=>({}),
  say:(p,x,nm)=>'two single states, sent equally often, overlap by c = '+nm+'; give the best chance of a sure answer from a sorting reading that never errs and may say “don’t know”',
  f:x=>x&&x.p>0&&x.p<x.q?OK_r41phys5(qsub(Q(1),x)):null,
  w:x=>K3_r41phys5(qsub(Q(1),x),[['the overlap is taken as the sure chance',x],['the scale k = 1/(1 + c) is given',qi(qa(Q(1),x))],['the sure chance is halved',qm(qsub(Q(1),x),Q(1,2))],['the overlap is squared, as for a chance',qsub(Q(1),qm(x,x))]]),
  ln:(x,p,r)=>'1 − '+qs(x)+' = '+r});
/* faint-look: with i at 45° and f at β below level, A_w = (1 + t)/(1 − t), t = tan β */
nl('41·phys5.aw',{cite:'the faint-look technique',mk:()=>({}),
  say:(p,x,nm)=>'a faint reading of Z starts at (|0⟩ + |1⟩)/√2 and keeps the runs passing a last filter cos β|0⟩ − sin β|1⟩ with tan β = '+nm+'; give the weak value A_w = (cos β + sin β)/(cos β − sin β)',
  f:x=>x&&x.p>0&&x.p<x.q?OK_r41phys5(qd(qa(Q(1),x),qsub(Q(1),x))):null,
  w:x=>K3_r41phys5(qd(qa(Q(1),x),qsub(Q(1),x)),[['the fraction is turned upside down',qd(qsub(Q(1),x),qa(Q(1),x))],['the bottom is left off',qa(Q(1),x)],['the value +1 of one run is given',Q(1)]]),
  ln:(x,p,r)=>'(1 + '+qs(x)+')/(1 − '+qs(x)+') = '+r});
/* leave-together: alike pairs leave by one exit; told-apart pairs split half the time */
nl('41·phys5.dip',{cite:'the leave-together technique',mk:()=>({s:pick([Q(2,3),Q(3,4),Q(1,4),Q(1,3)])}),
  say:(p,x,nm)=>'pairs of photons enter the two inputs of an even splitter at the same moment, '+nm+' pairs in all, and a share '+qs(p.s)+' of them are alike in colour, shaking and timing while the rest can be told apart; give how many pairs, on average, click at both exits together',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=999?OK_r41phys5(qm(Q(n),qm(qsub(Q(1),p.s),Q(1,2)))):null; },
  w:(x,p)=>K3_r41phys5(qm(x,qm(qsub(Q(1),p.s),Q(1,2))),[['every pair is taken to split half the time, like balls',qm(x,Q(1,2))],['told-apart pairs are taken to split every time',qm(x,qsub(Q(1),p.s))],['the alike pairs are taken to split half the time and the rest every time',qm(x,qm(qsub(Q(2),p.s),Q(1,2)))],['the alike share is counted',qm(x,p.s)]]),
  ln:(x,p,r)=>qs(x)+' · (1 − '+qs(p.s)+') · ½ = '+r});
/* shared-state: N photons one at a time reach a spread of 1/√N */
nl('41·phys5.floor',{cite:'the shared-state technique',mk:()=>({}),
  say:(p,x,nm)=>'a small delay between two arms is measured with '+nm+' photons sent one at a time; give the spread of the estimate, the counting floor, in thousandths of a radian',
  f:x=>{ const n=wh(x), r=n?SQ_r41phys5(n):null; return r&&r>=2?OK_r41phys5(Q(1000,r)):null; },
  w:x=>{ const n=wh(x), r=SQ_r41phys5(n); return K3_r41phys5(Q(1000,r),[['the shared-state spread 1/N is given',Q(1000,n)],['the root is left off and N taken',Q(n)],['the root is halved',Q(500,r)],['the spread is doubled, as if for the two arms',Q(2000,r)]]); },
  ln:(x,p,r)=>'1000/√'+qs(x)+' = '+r});
nl('41·phys5.gain',{cite:'the shared-state technique',mk:()=>({}),
  say:(p,x,nm)=>'a small delay is measured with '+nm+' photons sharing one state, all in one arm or all in the other; give how many times finer its spread is than the same photons sent one at a time',
  f:x=>{ const n=wh(x), r=n?SQ_r41phys5(n):null; return r&&r>=2&&r<=31?Q(r):null; },
  w:x=>{ const n=wh(x), r=SQ_r41phys5(n); return K3_r41phys5(Q(r),[['the photons are taken as the gain',Q(n)],['the shared spread 1/N is given',Q(1,n)],['the counting floor 1/√N is given',Q(1,r)],['the gain is halved',Q(r,2)]]); },
  ln:(x,p,r)=>'(1/√'+qs(x)+') ÷ (1/'+qs(x)+') = √'+qs(x)+' = '+r});
sd('41·phys5.counts','41·phys5','photon counts, overlaps and angles',()=>pick([pick([4,8,12,16,20,40,100]),pick([Q(3,5),Q(4,5),Q(1,2),Q(2,3),50,75,90]),pick([2,3,6,9,10,60,120]),pick([4,9,16,25,36,49,64,100])]));
//@st
/* faint-look: a plate's sideways shift g for the reading +1 to the average shift of the kept spots, g · A_w, A_w = (1 + t)/(1 − t) */
T('41·phys5.shift','41·phys5','micrometres','micrometres','the faint-look technique',
  q=>{ const c=pk([[Q(1,2),3],[Q(2,3),5],[Q(3,4),7],[Q(5,6),11]].filter(([t,a])=>nice(qm(q.v,Q(a))))); return c?{t:c[0],a:c[1]}:null; },
  p=>'that is how far a thin tilted plate shifts a photon sideways for the reading +1, far less than the spot is wide; the photons start at 45° and are kept only when they pass a last filter at β below level with tan β = '+qs(p.t)+', so the weak value (1 + tan β)/(1 − tan β) is '+p.a+': find the average shift of the kept spots in micrometres',
  (p,x)=>qm(x,Q(p.a)),
  (p,x)=>[[x,'the shift of a single run with the value +1 is taken'],[qm(x,Q(2*p.a)),'the shift is counted for both values, +1 and −1'],[qm(x,Q(p.a*p.a)),'the weak value is squared like a chance']]);
//@src
S('41·phys5.s_plate','41·phys5','micrometres','a thin tilted plate',()=>{ const n=pk([1,2,3,4,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' sets a thin tilted plate in a photon beam at '+AT()+': it shifts a photon shaking along one line '+n+' micrometre'+(n===1?'':'s')+' sideways.'}; });
