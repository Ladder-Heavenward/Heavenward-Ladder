/* 4·math9 What Endless Patterns Can a Simple Rule Write? (puzzles, rung 4: whole numbers; squares, cubes and powers of two as the
   page uses them). Techniques: describe, self-defining, flip, equal-powers, folding, cross-and-sum.
   Numbers only from the page: 1, 11, 21, 1211, 111221, 312211, 13112221 (1211 read as totals gives 3112); the row 1, 2, 2, 3, 3, 4, 4, 4,
   5, 5, 5, 6; the back-and-forth row 0, 1, 3, 6, 2, 7, 13, 20, 12, 21, …; the digit at place n is the parity of the 1s of n in twos;
   0 to 7 split as 0, 3, 5, 6 and 1, 2, 4, 7, sums 14 and 14; one fold L, two folds L L R, three folds seven turns; the odd numbers' running
   sums are the squares, and 1, 7, 19, 37, 61 sum to the cubes. No units: number links only. All techniques linked. */
//@nl
const W_r04math9=(r,c)=>{ const o=[]; for(const [why,v] of c.concat([['one too many is counted at the end',r+1],['one too few is counted',r-1],['the count is doubled',2*r],['two too many are counted',r+2]])){ if(typeof v!=='number'||!Number.isInteger(v)||v<1||v>99999||v===r||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
const RUNS_r04math9=s=>{ const o=[]; for(const ch of s){ if(o.length&&o[o.length-1][1]===ch) o[o.length-1][0]++; else o.push([1,ch]); } return o; };
/* describe: split the line into runs and write each as its length then its digit */
nl('4·math9.describe',{cite:'the describe technique',mk:()=>({}),
  say:(p,x,nm)=>'a line of a describing sequence reads '+nm+'; give the next line, each run of one repeated digit written as its length followed by its digit',
  f:x=>{ const n=wh(x); if(n===null||n<1||n>99999) return null; const r=+RUNS_r04math9(String(n)).map(([c,d])=>c+d).join(''); return r<=99999?Q(r):null; },
  w:x=>{ const s=String(wh(x)), R=RUNS_r04math9(s), r=+R.map(([c,d])=>c+d).join(''); const seen=[]; s.split('').forEach(d=>{ if(!seen.includes(d)) seen.push(d); });
    return W_r04math9(r,[['each digit’s total in the line is counted, not its runs',+seen.map(d=>s.split('').filter(e=>e===d).length+d).join('')],['each run is written digit first, then its length',+R.map(([c,d])=>d+c).join('')],['the whole line is read as one run',+(s.length+s[0])],['only the lengths of the runs are written',+R.map(([c])=>c).join('')],['the line is copied with a 1 in front',+('1'+s)]]); },
  ln:(x,p,r)=>'runs of '+qs(x)+': '+RUNS_r04math9(String(wh(x))).map(([c,d])=>c+' × '+d).join(', ')+'; so '+r});
/* self-defining: each whole number n written as many times as the entry at place n says: 1, 2, 2, 3, 3, 4, 4, 4, 5, … */
const G_r04math9=(()=>{ const g=[0,1,2,2]; for(let n=3;g.length<=400;n++){ for(let i=0;i<g[n]&&g.length<=400;i++) g.push(n); } return g; })();
nl('4·math9.row',{cite:'the self-defining technique',mk:()=>({}),
  say:(p,x,nm)=>'a row writes each whole number n as many times as its own entry at place n says, starting 1, 2, 2, 3, 3, 4, 4, 4, 5, 5, 5, 6; give the entry whose place, counting from 1, is '+nm,
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=400?Q(G_r04math9[n]):null; },
  w:x=>{ const n=wh(x), r=G_r04math9[n]; return W_r04math9(r,[['the place is given, not the entry',n],['the entry one place on is read',G_r04math9[n+1]],['the entry one place back is read',G_r04math9[n-1]],['each number is taken to be written twice',Math.ceil(n/2)],['one more is taken than the entry',r+1],['one less is taken than the entry',r-1]]); },
  ln:(x,p,r)=>'run the row out to place '+qs(x)+': '+r});
/* self-defining: start at 0, at step n go back n if that lands on a number not below 0 and not yet seen, otherwise forward n */
const A_r04math9=(()=>{ const a=[0], s=new Set([0]); for(let n=1;n<=80;n++){ const b=a[n-1]-n, v=b>=0&&!s.has(b)?b:a[n-1]+n; a.push(v); s.add(v); } return a; })();
nl('4·math9.back',{cite:'the self-defining technique',mk:()=>({}),
  say:(p,x,nm)=>'a row starts at 0, and at step n goes back n if that lands on a number not below 0 and not yet seen, and otherwise forward n: 0, 1, 3, 6, 2, 7, 13, 20, 12, 21; give the entry after as many steps as '+nm,
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=80?Q(A_r04math9[n]):null; },
  w:x=>{ const n=wh(x), r=A_r04math9[n]; return W_r04math9(r,[['every step is taken forward',n*(n+1)/2],['the entry after the step before is given',A_r04math9[n-1]],['the entry after the next step is given',A_r04math9[n+1]],['the step is taken the other way',r>A_r04math9[n-1]?A_r04math9[n-1]-n:A_r04math9[n-1]+n],['a number already seen is not ruled out',A_r04math9[n-1]-n]]); },
  ln:(x,p,r)=>'step '+qs(x)+' from '+A_r04math9[wh(x)-1]+': '+(r<A_r04math9[wh(x)-1]?A_r04math9[wh(x)-1]+' − '+qs(x):A_r04math9[wh(x)-1]+' + '+qs(x))+' = '+r});
/* flip: the digit at place n is the parity of the count of 1s in n written in twos; the count is what is found */
nl('4·math9.ones',{cite:'the flip technique',mk:()=>({}),
  say:(p,x,nm)=>'the doubling-and-flip word is read at the place numbered '+nm+', and its digit there is the parity of the 1s of the place written in twos; give how many 1s that numeral in twos has',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=4095?Q(n.toString(2).split('').filter(c=>c==='1').length):null; },
  w:x=>{ const n=wh(x), b=n.toString(2), r=b.split('').filter(c=>c==='1').length; return W_r04math9(r,[['every digit in twos is counted',b.length],['the 0s are counted',b.length-r],['the 1s of the place written in tens are counted',String(n).split('').filter(c=>c==='1').length],['one 1 is taken off for the place counted from 0',r-1],['the 1s are doubled with the word',2*r],['the place itself is given',n]]); },
  ln:(x,p,r)=>qs(x)+' in twos is '+wh(x).toString(2)+': '+r+(r===1?' one':' ones')});
/* equal-powers: the numbers below 2ᵏ split by the word, each group's sum half the whole: 2ᵏ · (2ᵏ − 1) ÷ 4 */
nl('4·math9.halves',{cite:'the equal-powers technique',mk:()=>({}),
  say:(p,x,nm)=>'the numbers from 0 up to one less than 2 to the power '+nm+' are split into two groups by the doubling-and-flip word; give the sum of one group',
  f:x=>{ const k=wh(x); if(k===null||k<2||k>9) return null; const t=Math.pow(2,k); return Q(t*(t-1)/4); },
  w:x=>{ const k=wh(x), t=Math.pow(2,k); return W_r04math9(t*(t-1)/4,[['the whole sum is given, not one group’s',t*(t-1)/2],['the numbers in one group are counted, not added',t/2],['the numbers are taken to run up to 2ᵏ itself',t*(t+1)/4],['the sum is taken of 1 to k',k*(k+1)/2]]); },
  ln:(x,p,r)=>'0 + 1 + … + '+(Math.pow(2,wh(x))-1)+' = '+(Math.pow(2,wh(x))*(Math.pow(2,wh(x))-1)/2)+', halved: '+r});
/* folding: n folds give 2ⁿ − 1 turns, old turns, the middle crease, old turns reversed */
nl('4·math9.folds',{cite:'the folding technique',mk:()=>({}),
  say:(p,x,nm)=>'a strip is folded in half '+nm+' times over and opened so that each crease makes a right angle; give how many turns the opened strip has',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=16?Q(Math.pow(2,n)-1):null; },
  w:x=>{ const n=wh(x); return W_r04math9(Math.pow(2,n)-1,[['the layers are counted, not the creases',Math.pow(2,n)],['each fold is taken to add two turns',2*n-1],['one turn is taken for each fold',n],['the old turns are counted once, with no reversed copy',Math.pow(2,n-1)]]); },
  ln:(x,p,r)=>'each fold doubles the turns and adds the middle one: 2 to the '+qs(x)+', less 1 = '+r});
/* cross-and-sum: the running sum of the first n odd numbers is n² */
nl('4·math9.odd',{cite:'the cross-and-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'every second whole number is crossed out, leaving the odd numbers 1, 3, 5, …, and these are added up; give the running sum of as many of them as '+nm,
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=300?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r04math9(n*n,[['the last odd number is given, not the sum',2*n-1],['the even numbers are added instead',n*(n+1)],['the count is doubled',2*n],['one odd number too many is added',(n+1)*(n+1)]]); },
  ln:(x,p,r)=>'1 + 3 + … + '+(2*wh(x)-1)+' = '+qs(x)+'² = '+r});
/* cross-and-sum: the running sums of 1, 7, 19, 37, 61, … are the cubes */
nl('4·math9.cube',{cite:'the cross-and-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'every third whole number is crossed out, running sums are taken, every second is crossed out and running sums taken again, leaving 1, 7, 19, 37, 61, …; give the running sum of as many of these as '+nm,
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=40?Q(n*n*n):null; },
  w:x=>{ const n=wh(x); return W_r04math9(n*n*n,[['the last number added is given, not the sum',3*n*n-3*n+1],['only the first pass is made, so the squares come out',n*n],['the running sum one place on is read',(n+1)*(n+1)*(n+1)],['the running sum one place back is read',(n-1)*(n-1)*(n-1)]]); },
  ln:(x,p,r)=>'1 + 7 + 19 + … to place '+qs(x)+' = '+qs(x)+'³ = '+r});
sd('4·math9.places','4·math9','places, steps and lines',()=>pick([pick([1,11,21,1211,111221,12,2]),pick([4,5,6,7,8,10,12,15,20]),pick([2,3,4,5,6])]));
