/* 1·eng2 How Does Silence Become a Signal? (engineering, rung 1: whole numbers only). Techniques: silent-fault, resting-alarm,
   any-one, telltale. No amount with a unit on the page, so no stations and no sources: number links on the counts the page works
   with (rows of a table that share a dark reading, states that read no current, threads that must stay whole).
   Numbers only from the page: lit exactly when switched on and the bulb works, so three of four rows are dark; a plain gauge reads
   none for an empty tank and a cut wire, a live zero for the cut wire only.
   No link: telltale (a mark that stays set says which part failed; it holds a state, not an amount). */
//@nl
/* silent-fault: a reading that is on only when every part is so is off in every other row, and all those rows look alike */
nl('1·eng2.dark',{cite:'the silent-fault technique',mk:()=>({}),
  say:(p,x,nm)=>'a lamp is lit exactly when every one of the statements in its table is true, and the table has '+nm+' rows; give how many rows leave the same dark reading, which no rule on that reading can tell apart',
  f:x=>{ const n=wh(x); return [4,8,16].includes(n)?Q(n-1):null; },
  w:x=>[['only the switched-off row is counted as dark',Q(1)],['the lit row is counted as dark too',x],['dark is taken to fall in half the rows',Q(x.p/2)]],
  ln:(x,p,r)=>'every row but the one where all are true: '+qs(x)+' − 1 = '+r});
/* resting-alarm: on a plain gauge an empty tank and every cut read no current; a live zero leaves only the faults there */
nl('1·eng2.none',{cite:'the resting-alarm technique',mk:()=>({}),
  say:(p,x,nm)=>'a tank gauge can lose its current in '+nm+' different faults; on a plain gauge, with no live zero, an empty tank also sends no current; give how many states read no current',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=12?Q(n+1):null; },
  w:x=>[['the empty tank is forgotten, as if the gauge had a live zero',x],['only the empty tank is counted',Q(1)],['the full tank is counted as reading none too',Q(x.p+2)]],
  ln:(x,p,r)=>'the empty tank and every fault: 1 + '+qs(x)+' = '+r});
/* any-one: break signals joined with or stop the machine on the first, so it runs only while every thread is whole */
nl('1·eng2.whole',{cite:'the any-one technique',mk:()=>({}),
  say:(p,x,nm)=>'a loom carries '+nm+' threads, each with a resting alarm, and the alarms are joined with or; give how many threads must be whole for the loom to run',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=60?x:null; },
  w:x=>[['the or is read as needing only one thread whole',Q(1)],['one break is taken to be allowed',Q(x.p-1)],['the or is read as stopping only when every thread has broken',Q(0)]],
  ln:(x,p,r)=>'run ⇔ every thread whole (not-through): all '+r});
sd('1·eng2.counts','1·eng2','rows, faults and threads',()=>pick([4,8,16,2,3,4,5,6,10,12,20]));
