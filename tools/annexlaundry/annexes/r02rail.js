/* 2·rail How Do Signals Keep Two Trains Apart? (trains, rung 2: whole numbers only). Techniques: locking-table, clashing-routes, token,
   linked-machines, up-end, turning. No amount with a unit on the page, so no stations and no sources: number links only, on the counts
   the page works with. Numbers only from the page: three levers give eight rows, and every lever doubles the rows (1g1); clashing is a
   relation that turns about; one staff, and a ticket for each train but the one that carries the staff.
   No link: locking-table writes ifs and linked-machines releases one token, true or false; up-end and turning chain exactly-whens into
   ⊥, and counting the nots round a loop as odd waits for 4j8, as the page says. */
//@nl
/* clashing-routes: every lever doubles the rows of a frame's table */
nl('2·rail.rows',{cite:'the clashing-routes technique',mk:()=>({}),
  say:(p,x,nm)=>'a signal frame has '+nm+' levers, each pulled or not; give how many rows a table of every way the levers can stand has',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=8?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:[['the doubling is started at two rows before the first lever',Q(Math.pow(2,n+1))],['each lever is taken as one row',Q(n)],['each lever is taken to add two rows, not to double them',Q(2*n)]]; },
  ln:(x,p,r)=>{ const n=wh(x); return 'each lever doubles the rows: '+Array(n).fill('2').join(' × ')+' = '+r; }});
/* clashing-routes: clashing turns about, so each clashing pair stands in the relation both ways round */
nl('2·rail.pairs',{cite:'the clashing-routes technique',mk:()=>({}),
  say:(p,x,nm)=>'a junction has '+nm+' clashing pairs of routes, each listed once; clashing turns about, so give how many ordered pairs the clash relation holds',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=30?Q(2*n):null; },
  w:x=>[['each pair is taken one way round only',x],['two pairs are added for the turning about, not one for each pair',qa(x,Q(2))],['every pair is matched with every pair',qm(x,x)]],
  ln:(x,p,r)=>'each pair both ways round: '+qs(x)+' × 2 = '+r});
/* token: trains from the staff's end in a row each get a ticket, but the last carries the staff */
nl('2·rail.tickets',{cite:'the token technique',mk:()=>({}),
  say:(p,x,nm)=>'a run of '+nm+' trains must go one after another from the end of a single line where the staff is, and none comes back between; give how many written tickets are handed out',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=20?Q(n-1):null; },
  w:x=>[['every train is given a ticket, and the staff stays behind',x],['a ticket is counted for the staff as well',qa(x,Q(1))],['only one ticket is taken to be written, since there is only one staff',Q(1)]],
  ln:(x,p,r)=>'a ticket for each train but the last, which carries the staff: '+qs(x)+' − 1 = '+r});
sd('2·rail.counts','2·rail','levers, clashing pairs and trains',()=>pick([3,4,5,6]));
