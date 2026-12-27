/* 4·comp7 Can a Number Catch Its Own Mistakes? (computing, rung 4: whole numbers, remainders as 4j7 gives them).
   Techniques: sealed-count, remainder-of-eleven, missed-swap, piecewise-remainder, multiply-first. No amount with a unit on the page,
   so no stations and no sources: number links only, on the sums and remainders the page works with. Numbers from the page: check digit
   11 less the remainder by 11, 0 for remainders 0 and 1 (162 gives 3, 204 gives 5); weights 7, 3, 1 and remainder by 10, swaps moving
   the sum by 6, 2 or 4 times the digits’ difference; remainders of 97 written in front of the next digits; numbers stored three times
   over (15 + 12 = 27), or 19 times, a slip leaving a remainder (184 leaves 13).
   No link: the sealed-count technique matches goods one to one with tokens, a check by matching, not a sum. */
//@nl
const W3_r04comp7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* remainder-of-eleven: the check digit is 11 less the remainder of the weighted sum by 11, but 0 for remainders 0 and 1 */
nl('4·comp7.eleven',{cite:'the remainder-of-eleven technique',mk:()=>({}),
  say:(p,x,nm)=>'a tax number’s digits, weighted 10, 9, 8, down to 2, add to '+nm+'; the check digit is 11 less the remainder by 11, but 0 when the remainder is 0 or 1: give the check digit',
  f:x=>{ const s=wh(x); if(s===null||s<11||s>999) return null; const r=s%11; return Q(r<=1?0:11-r); },
  w:x=>{ const s=wh(x), r=s%11; return W3_r04comp7(Q(r<=1?0:11-r),[['the remainder itself is taken as the check digit',r],['the rule for remainders 0 and 1 is forgotten',11-r],['the remainder is taken by 10',s%10],['the number of 11s is given, not the remainder',Math.floor(s/11)],['the remainder is taken from 10, not 11',10-r],['the remainder by 10 is taken from 11',11-s%10],['the remainder is added to 11, not taken from it',11+r]]); },
  ln:(x,p,r)=>{ const s=wh(x), m=s%11; return qs(x)+' = 11 · '+Math.floor(s/11)+' + '+m+(m<=1?': remainder '+m+', so the check digit = '+r:': 11 − '+m+' = '+r); }});
/* missed-swap: a swap of neighbours moves the sum by the weights' difference times the digits' difference; remainder 0 by 10 is missed */
nl('4·comp7.swap',{cite:'the missed-swap technique',mk:()=>pick([{a:7,b:1},{a:3,b:1},{a:7,b:3}]),
  say:(p,x,nm)=>'under weights 7, 3, 1 and a remainder by 10, two neighbouring digits weighted '+p.a+' and '+p.b+' are swapped, and the digits differ by '+nm+'; give the remainder by 10 of the amount the weighted sum moves, 0 meaning the swap is missed',
  f:(x,p)=>{ const d=wh(x); return d!==null&&d>0&&d<=9?Q((p.a-p.b)*d%10):null; },
  w:(x,p)=>{ const d=wh(x), m=(p.a-p.b)*d; return W3_r04comp7(Q(m%10),[['the amount moved is given, not its remainder',m],['the weights are taken as alike, so the sum moves by the digits’ difference',d],['the weights are added, not taken one from the other',(p.a+p.b)*d%10],['the digits’ difference is left out',p.a-p.b],['the weights are multiplied',p.a*p.b*d%10],['the move is counted twice, once for each digit',2*m%10]]); },
  ln:(x,p,r)=>{ const m=(p.a-p.b)*wh(x); return '('+p.a+' − '+p.b+') · '+qs(x)+' = '+m+' = 10 · '+Math.floor(m/10)+' + '+r; }});
/* piecewise-remainder: a remainder by 97 is written in front of the next digits and the new number divided again */
nl('4·comp7.piece',{cite:'the piecewise-remainder technique',mk:()=>({v:pick([45,61,82,18,32,54,76])}),
  say:(p,x,nm)=>'a long number is divided by 97 piece by piece; the remainder so far is '+nm+', and the next two digits are '+p.v+': write the remainder in front of them and give the new remainder by 97',
  f:(x,p)=>{ const r=wh(x); return r!==null&&r>0&&r<97?Q((r*100+p.v)%97):null; },
  w:(x,p)=>{ const r=wh(x), u=r*100+p.v; return W3_r04comp7(Q(u%97),[['the remainder is added to the digits, not written in front',(r+p.v)%97],['the new number is not divided',u],['the remainder is given one place, not two',(r*10+p.v)%97],['the number of 97s is given, not the remainder',Math.floor(u/97)],['the remainder is given three places, not two',(r*1000+p.v)%97]]); },
  ln:(x,p,r)=>{ const u=wh(x)*100+p.v; return u+' = 97 · '+Math.floor(u/97)+' + '+r; }});
/* multiply-first: numbers stored three times over add to three times their sum */
nl('4·comp7.triple',{cite:'the multiply-first technique',mk:()=>({b:pick([4,5,6,7,9,12])}),
  say:(p,x,nm)=>'an adding machine stores every number as 3 times itself; it adds the stored forms of '+nm+' and '+p.b+': give the stored sum it should show',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>0&&a<=300?Q(3*(a+p.b)):null; },
  w:(x,p)=>{ const a=wh(x); return W3_r04comp7(Q(3*(a+p.b)),[['only the first number is stored three times',3*a+p.b],['the true sum is given, not the stored one',a+p.b],['the stored sum is stored again',9*(a+p.b)],['the stored forms are multiplied, not added',3*a*p.b],['only the second number is stored three times',a+3*p.b],['the numbers are stored twice, not three times',2*(a+p.b)]]); },
  ln:(x,p,r)=>'3 · '+qs(x)+' + 3 · '+p.b+' = 3 · '+(wh(x)+p.b)+' = '+r});
/* multiply-first: an answer of numbers stored 19 times over that is no multiple of 19 shows a slip, and its remainder names the bit */
nl('4·comp7.slip',{cite:'the multiply-first technique',mk:()=>({}),
  say:(p,x,nm)=>'an adding machine stores every number as 19 times itself, and an answer comes out as '+nm+'; give its remainder by 19, the remainder that names the bit that slipped',
  f:x=>{ const y=wh(x); return y!==null&&y>19&&y<=999&&y%19!==0?Q(y%19):null; },
  w:x=>{ const y=wh(x); return W3_r04comp7(Q(y%19),[['the number of 19s is given, not the remainder',Math.floor(y/19)],['the remainder is taken by 3, as for numbers stored three times',y%3],['the remainder is counted down from 19',19-y%19],['the remainder is taken by 20',y%20],['the remainder is taken by 18',y%18]]); },
  ln:(x,p,r)=>qs(x)+' = 19 · '+Math.floor(wh(x)/19)+' + '+r});
sd('4·comp7.sums','4·comp7','weighted sums, remainders and answers',()=>pick([pick([162,204,101,71,184]),pick([1,2,3,4,5,6,7,8,9]),pick([70,29,24,61]),pick([15,27,31,12])]));
