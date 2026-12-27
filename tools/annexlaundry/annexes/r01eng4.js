/* 1·eng4 How Does a Machine Do Its Steps in Order? (engineering, rung 1: whole numbers only). Techniques: order, turning-part,
   report, read-order. No amount with a unit on the page, so no stations and no sources: number links on the counts the page works
   with (steps in a chain of step rules, phases on a cam disc, passes over two detectors).
   Numbers only from the page: a step rule for each step after the first; a shaft in four quarters, a cam disc of four phases a turn.
   No link: report (a step starts when the one before reports done; it reads a sign, and the page gives no count or time to carry). */
//@nl
/* order: a whole order is a chain of step rules, one for each step after the first */
nl('1·eng4.rules',{cite:'the order technique',mk:()=>({}),
  say:(p,x,nm)=>'a machine must do '+nm+' steps in a fixed order, written as a chain of step rules, each an if on the step before it; give how many step rules the chain has',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=30?Q(n-1):null; },
  w:x=>[['a rule is written for the first step too',x],['each step is given a rule on both its neighbours',Q(2*x.p-2)],['only the first and last steps are tied',Q(1)]],
  ln:(x,p,r)=>'one rule for each step after the first: '+qs(x)+' − 1 = '+r});
/* turning-part: one turn of a cam disc carries every phase of the job at its place */
nl('1·eng4.phases',{cite:'the turning-part technique',mk:()=>({k:pick([3,4,5])}),
  say:(p,x,nm)=>'a cam disc runs a whole job in '+p.k+' phases, one at each place in its turn, and it turns '+nm+' times; give how many phases are run',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=25?Q(n*p.k):null; },
  w:(x,p)=>[['the turns are counted, not the phases',x],['the phases of one turn are counted',Q(p.k)],['the phases are added to the turns',Q(x.p+p.k)]],
  ln:(x,p,r)=>qs(x)+' turns × '+p.k+' phases a turn = '+r});
/* read-order: a crossing signal reads which detector was passed first; only coming trains, far one first, work it */
nl('1·eng4.coming',{cite:'the read-order technique',mk:()=>({k:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'trains pass two detectors on a track '+nm+' times; the signal keeps a held state set by the far detector and is worked only when the near one is passed after it; '+(p.k===1?'1 of the passes is a train going':p.k+' of the passes are trains going')+', the near one first; give how many times the signal is worked',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=40&&n-p.k!==p.k?Q(n-p.k):null; },
  w:(x,p)=>[['each detector is read alone, so every pass works the signal',x],['the trains going are counted',Q(p.k)],['each detector passed is counted as a working',Q(2*x.p)]],
  ln:(x,p,r)=>'coming = '+qs(x)+' − '+p.k+' going = '+r});
sd('1·eng4.counts','1·eng4','steps, turns and passes',()=>pick([3,4,5,6,7,8,10,12]));
