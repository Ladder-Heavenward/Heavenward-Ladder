/* 1·eng5 Why Set Up a Choice Before Making It? (engineering, rung 1: whole numbers only). Techniques: choose-then-fire, preset,
   check-first, match. No amount with a unit on the page (the pump's preset amount is given no number), so no stations and no
   sources: number links on the counts the page works with (heavy strokes, hand searches, settings fired, steps to a match).
   All counts are made-up cases; the page's own: one common stroke for every chosen punch, one press brings back a whole preset. */
//@nl
/* choose-then-fire: one common stroke drives every chosen punch, where each hole by its own press took a stroke apiece */
nl('1·eng5.strokes',{cite:'the choose-then-fire technique',mk:()=>({}),
  say:(p,x,nm)=>'a card needs '+nm+' holes; light keys choose the punches and one common stroke drives every chosen punch, where before each hole had its own heavy press; give how many heavy strokes the split saves',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=60?Q(n-1):null; },
  w:x=>[['the common stroke is forgotten, so every stroke is counted as saved',x],['the strokes made are counted, not those saved',Q(1)],['a key press is counted as a heavy stroke too',Q(2*x.p-1)]],
  ln:(x,p,r)=>qs(x)+' strokes before, 1 now: '+qs(x)+' − 1 = '+r});
/* preset: the fiddly part is done once and kept, and each later firing brings the whole setting back */
nl('1·eng5.preset',{cite:'the preset technique',mk:()=>({}),
  say:(p,x,nm)=>'a favourite setting is wanted '+nm+' times; with a preset the fiddly part is done by hand once and kept, and each later time one press brings it back; give how many searches by hand the preset saves',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=60?Q(n-1):null; },
  w:x=>[['the search made to set the preset is counted as saved',x],['the preset is taken to save nothing, since it was set by hand',Q(0)],['the press is counted as a search saved as well',Q(x.p+1)]],
  ln:(x,p,r)=>'one search by hand to set it: '+qs(x)+' − 1 = '+r});
/* check-first: every setting is checked while nothing moves, and only those with no conflict are fired */
nl('1·eng5.fired',{cite:'the check-first technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>nm+' settings are made and each is checked while nothing moves; '+(p.k===1?'1 of them holds':p.k+' of them hold')+' a conflict, a pair that must not be fired together; give how many settings are fired',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=40&&n-p.k!==p.k?Q(n-p.k):null; },
  w:(x,p)=>[['fire, then check: every setting is fired',x],['the refused settings are counted',Q(p.k)],['each conflict is taken to need a second firing',Q(x.p+p.k)]],
  ln:(x,p,r)=>'fired = '+qs(x)+' − '+p.k+' refused = '+r});
/* match: a wheel steps one place at a time until it matches the target, and the match ends the run */
nl('1·eng5.match',{cite:'the match technique',mk:()=>({s:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a target is set at place '+nm+' on a row of numbered places, and a wheel standing at place '+p.s+' steps one place at a time until it matches; give how many steps it takes',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.s+1&&n<=60?Q(n-p.s):null; },
  w:(x,p)=>[['the steps are counted from place 0',x],['the place it stands at is counted as a step',Q(x.p-p.s+1)],['the place it stands at is added, not taken off',Q(x.p+p.s)]],
  ln:(x,p,r)=>'steps = '+qs(x)+' − '+p.s+' = '+r});
sd('1·eng5.counts','1·eng5','holes, settings and places',()=>pick([3,4,5,6,8,9,10,12,15,20]));
