/* 2·nav How Does a Table of Cases Make the Call? (sea navigation, rung 2: whole numbers only). Techniques: side-mark, side-light,
   give-way, cloud, one-station. No amount with a unit on the page (the barometer is read only as rising, steady or falling, high or low),
   so no stations and no sources: one number link, on the rows of the one-station table, which runs over the product of its lists (2i8):
   three trends, two heights, and the wind directions read (a dealt count).
   No link: side-mark, side-light and give-way pick one row of a four-row key, and cloud picks one cell by three questions; they give a
   name or a side, not a number. The flash groups of the marks wait for counting at rung 4, as the page says. */
//@nl
/* one-station: the table has a row for every trend, every height and every wind direction */
nl('2·nav.rows',{cite:'the one-station technique',mk:()=>({}),
  say:(p,x,nm)=>'a one-station table reads the pressure’s trend (rising, steady or falling), its height (high or low) and the wind, read as one of '+nm+' directions; give how many rows the full table has, one for every way of answering all three',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=16?Q(6*n):null; },
  w:x=>[['the three lists are added, not multiplied',qa(x,Q(5))],['the height is left out',qm(x,Q(3))],['one row is given to each wind direction',x]],
  ln:(x,p,r)=>'3 trends × 2 heights × '+qs(x)+' winds = '+r});
sd('2·nav.winds','2·nav','wind directions read',()=>pick([2,4,4,8,8]));
