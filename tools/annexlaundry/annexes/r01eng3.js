/* 1·eng3 Can a Maze of Passages Decide? (engineering, rung 1: whole numbers only). Techniques: path, valve-body, layout, cast-logic.
   No amount with a unit on the page, so no stations and no sources: number links on the counts the page works with (passages in a
   row or side by side, clutches fed one at a time, places round a turning table, castings for a changed rule).
   Numbers only from the page: two taps one after the other or side by side; one slide, two outlets, exactly one fed; a table of
   three places (fill, press, eject), every place working at once. All other counts are made-up cases. */
//@nl
/* path: in a row every passage must be open, so one shut stops it; side by side one open is enough, so all must shut to stop it */
nl('1·eng3.path',{cite:'the path technique',mk:()=>({lay:pick(['row','side']),ask:pick(['open','shut'])}),
  say:(p,x,nm)=>nm+' passages are laid '+(p.lay==='row'?'one after the other':'side by side')+', each open or shut; give the fewest of them that must be '+(p.ask==='open'?'open for a way through':'shut for no way through'),
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=3&&n<=30?((p.lay==='row')===(p.ask==='open')?x:Q(1)):null; },
  w:(x,p)=>{ const all=(p.lay==='row')===(p.ask==='open'); return [[(p.lay==='row'?'the passages are read as side by side':'the passages are read as one after the other'),all?Q(1):x],['one passage is left out of the count',Q(x.p-1)],['the outlet is counted as a passage too',Q(x.p+1)]]; },
  ln:(x,p,r)=>(p.lay==='row'?'one after the other is an and: ':'side by side is an or: ')+((p.lay==='row')===(p.ask==='open')?'every one of '+qs(x)+', so ':'any one, so ')+r});
/* valve-body: each clutch is fed only through its own outlet, so exactly one is fed and all the others are shut */
nl('1·eng3.shut',{cite:'the valve-body technique',mk:()=>({}),
  say:(p,x,nm)=>'a block of passages and slides feeds '+nm+' clutches, laid so that the slides open exactly one outlet at a time; give how many clutches are shut off',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=12?Q(n-1):null; },
  w:x=>[['the clutch that is fed is counted',Q(1)],['every clutch is taken to be shut',x],['every clutch is taken to be fed, as if a slide could open both its outlets',Q(0)]],
  ln:(x,p,r)=>'exactly one fed: '+qs(x)+' − 1 = '+r});
/* layout: a turning table with a step at each place works on every mould at once; each place is passed once a turn */
nl('1·eng3.drum',{cite:'the layout technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a turning table carries '+nm+' moulds, one at each place, and the last place empties its mould and the first fills it again; the table turns '+p.k+' whole times; give how many moulds are emptied',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=3&&n<=12?Q(n*p.k):null; },
  w:(x,p)=>[['one turn is counted',x],['one mould a turn is counted, as if only one place worked at once',Q(p.k)],['the turns are added to the moulds',Q(x.p+p.k)]],
  ln:(x,p,r)=>'every mould passes the last place once a turn: '+qs(x)+' × '+p.k+' = '+r});
/* cast-logic: a rule cast into a block is changed only by a new block */
nl('1·eng3.cast',{cite:'the cast-logic technique',mk:()=>({}),
  say:(p,x,nm)=>'a rule cast into one block of passages is changed '+nm+' times; give how many blocks are cast in all, counting the first',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=20?Q(n+1):null; },
  w:x=>[['the first casting is forgotten',x],['one block is taken to serve every rule',Q(1)],['each change is taken to need two castings',Q(2*x.p+1)]],
  ln:(x,p,r)=>'the first block and one for each change: 1 + '+qs(x)+' = '+r});
sd('1·eng3.counts','1·eng3','passages, clutches, places and changes',()=>pick([3,4,5,6,8,10,12]));
