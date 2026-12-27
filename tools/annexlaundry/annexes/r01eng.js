/* 1·eng When Should a Machine Act, and What Should It Do When Something Fails? (engineering, rung 1: whole numbers only).
   Techniques: set-value, go-and-stop, safe-side, memory. No amount with a unit on the page (its strengths are made up and unnumbered),
   so no stations and no sources: number links on the counts the page works with (rows of a table, things that can be lost, presses).
   Numbers only from the page: an and of two go conditions gives 1 in one row of four; four happenings (all clear, danger switch,
   wire cut, battery flat), of which a loop kept up runs in one and a stop sent runs in three; one press latches, the next lets go.
   No link: set-value (an if against an exactly-when, read on a table of four rows with no number to carry). */
//@nl
/* go-and-stop: an and of every go condition gives 1 in one row only, so the or of their failures gives 1 in all the rest */
nl('1·eng.androws',{cite:'the go-and-stop technique',mk:()=>({}),
  say:(p,x,nm)=>'a machine acts exactly when every one of its go conditions holds, and the table over those conditions has '+nm+' rows; give how many rows forbid the act, the rows where the or of the failures is true',
  f:x=>{ const n=wh(x); return [4,8,16].includes(n)?Q(n-1):null; },
  w:x=>[['only the row where every condition holds is counted',Q(1)],['every row is counted',x],['half the rows are taken to forbid it',Q(x.p/2)]],
  ln:(x,p,r)=>'all but the one row where every go condition holds: '+qs(x)+' − 1 = '+r});
/* safe-side: with a stop sent as a current, every loss looks like all clear, so the train runs in all clear and in every loss */
nl('1·eng.losses',{cite:'the safe-side technique',mk:()=>({}),
  say:(p,x,nm)=>'a list of happenings for a train holds all clear, a danger switch worked and '+nm+' losses, each of power, a wire or a signal; the train is stopped by sending a current, not by a loop kept up; give how many of the happenings let it run on',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=12?Q(n+1):null; },
  w:x=>[['the loop kept up is read, where only all clear runs',Q(1)],['all clear is left out',x],['the danger switch is counted as running too',Q(x.p+2)]],
  ln:(x,p,r)=>'all clear and every loss run: 1 + '+qs(x)+' = '+r});
/* memory: a push-push catch latches on one press and lets go on the next, so from let go an odd run of presses latches it on every odd press */
nl('1·eng.latch',{cite:'the memory technique',mk:()=>({}),
  say:(p,x,nm)=>'a push-push catch starts let go; one press latches it and the next press of the same kind lets it go; it is pressed '+nm+' times; give how many of those presses latch it',
  f:x=>{ const n=wh(x); return n!==null&&n>=5&&n<=41&&n%2===1?Q((n+1)/2):null; },
  w:x=>[['every press is taken to latch it, as if the catch had no held state',x],['the first press is taken to let go',Q((x.p-1)/2)],['the catch is taken to latch once and stay',Q(1)]],
  ln:(x,p,r)=>'presses 1, 3, 5, … latch: ('+qs(x)+' + 1) ÷ 2 = '+r});
sd('1·eng.counts','1·eng','rows, losses and presses',()=>pick([4,8,16,3,4,5,6,5,7,9,11]));
