/* 4·eng5 How Does a Machine Catch Its Own Mistakes? (engineering, rung 4: whole numbers only). Techniques: even-count, remainder,
   twice-told, climbing. No amount with a unit on the page (holes, places, pulses and counts of parts are counts), so no stations and
   no sources: number links on the counts the page works with. Numbers only from the page: seven places and an eighth check place,
   one check place in eight; a wheel counting in threes (47 shows 2, 57 is caught); remainders by 9 of 25 and 38, total 63;
   an echo, 40 + 40 = 80.
   No link: the climbing technique (checks that mend, codes over finite fields) names later maths and has no count to work. */
//@nl
const W3_r04eng5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!(Number.isInteger(v)&&v>0&&v<=999)||(r&&v===r)||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* even-count: a word with an odd count of holes gets its check place punched, so the whole word has one hole more */
nl('4·eng5.even',{cite:'the even-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a long punched word has '+nm+' holes, an odd count, and one check place is added, punched when that makes the count of holes in the whole word even; give the holes in the whole word',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=99&&n%2===1?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W3_r04eng5(n+1,[['the check place is left blank, though the count is odd',n],['a hole is cleared from the message to make the count even',n-1],['only the check place is counted',1]]); },
  ln:(x,p,r)=>qs(x)+' is odd, so the check place is punched: '+qs(x)+' + 1 = '+r});
/* even-count: one check place for every seven message places, so each word sent is 8 places */
nl('4·eng5.cost',{cite:'the even-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a message is cut into '+nm+' words of seven places, and each word gets one check place; give the places sent in all',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n*8<=999?Q(n*8):null; },
  w:x=>{ const n=wh(x); return W3_r04eng5(n*8,[['the check places are forgotten',n*7],['only the check places are counted',n],['one check place is taken for the whole message',n*7+1]]); },
  ln:(x,p,r)=>qs(x)+' words of 7 + 1 places: '+qs(x)+' · 8 = '+r});
/* remainder: a wheel counting the same pulses in m rolls over at m, so it shows the remainder of the count by m */
nl('4·eng5.wheel',{cite:'the remainder technique',mk:()=>({m:pick([3,3,4,5,9])}),
  say:(p,x,nm)=>'a counter’s true count is '+nm+', and a small wheel beside it counts the same pulses 0, 1, … , '+(p.m-1)+' and back to 0; give what the wheel shows',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>2*p.m&&n<=999&&n%p.m!==0&&W3_r04eng5(n%p.m,[['',Math.floor(n/p.m)],['',p.m-n%p.m],['',n-p.m],['',n%p.m+1]]).length===3?Q(n%p.m):null; },
  w:(x,p)=>{ const n=wh(x), r=n%p.m; return W3_r04eng5(r,[['the rounds of the wheel are counted, not where it stands',Math.floor(n/p.m)],['the count is taken back from the next multiple of '+p.m,p.m-r],['only one round is taken off',n-p.m],['the wheel is taken to start at 1',r+1]]); },
  ln:(x,p,r)=>qs(x)+' = '+p.m+' · '+Math.floor(wh(x)/p.m)+' + '+r+', so the wheel shows '+r});
/* remainder: the remainders by 9 of two parts, added and taken by 9 again, give the remainder the total must leave */
nl('4·eng5.nines',{cite:'the remainder technique',mk:()=>({c:pick([25,38,16,44,52,61])}),
  say:(p,x,nm)=>'two presses make '+nm+' parts and '+p.c+' parts; give the remainder by 9 that the total must leave, worked from the remainders of the parts',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<10||n>999) return null; const r=(n+p.c)%9; return r>0&&W3_r04eng5(r,[['',(n%9)+(p.c%9)],['',n%9],['',Math.floor((n+p.c)/9)],['',(n+p.c)%10]]).length===3?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), r=(n+p.c)%9; return W3_r04eng5(r,[['the remainders of the parts are added and not taken by 9 again',(n%9)+(p.c%9)],['the second part’s remainder is forgotten',n%9],['the quotient by 9 is given, not the remainder',Math.floor((n+p.c)/9)],['the remainders are taken by 10, as the last digit',(n+p.c)%10]]); },
  ln:(x,p,r)=>qs(x)+' leaves '+(wh(x)%9)+', '+p.c+' leaves '+(p.c%9)+'; '+(wh(x)%9)+' + '+(p.c%9)+' = '+((wh(x)%9)+(p.c%9))+', which leaves '+r});
/* twice-told: an echo sends the whole message back, so the line carries it twice */
nl('4·eng5.echo',{cite:'the twice-told technique',mk:()=>({}),
  say:(p,x,nm)=>'a telegraph message is '+nm+' pulses long, and the far end sends every pulse straight back as an echo; give the pulses the line carries in all',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=499?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W3_r04eng5(2*n,[['the echo is not counted',n],['the echo is taken as one check pulse',n+1],['the message is counted twice besides its echo',3*n]]); },
  ln:(x,p,r)=>qs(x)+' out + '+qs(x)+' back = '+r});
sd('4·eng5.counts','4·eng5','counts of holes, places and parts',()=>pick([7,9,11,14,21,25,28,35,38,40,47,50,57]));
