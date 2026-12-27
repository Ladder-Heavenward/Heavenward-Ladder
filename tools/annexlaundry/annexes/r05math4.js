/* 5·math4 How Did People Reckon Without Machines? (arithmetic, rung 5). Techniques: partner, folded-fingers, finger-twos, board,
   cross, helper, letter, syllable, tier, ratio-chain. Numbers only from the page: 38 + 7 = 38 + 10 − 3 (ten-partner); fingers for
   6 to 10, 7 · 8 = 50 + 6; n fingers in twos show 0 to 2ⁿ − 1 (ten fingers, 1023); 13 on a, c, d (three counters); helper counts
   against 15 (two thirds is 10) and 64 (a half is 32); letters for units, tens, hundreds, no letter for an empty place (σε = 205);
   tiers of 10⁸, tier k from 10 to the 8(k − 1) up to 10 to the 8k (10¹⁵ in tier 2); a chain of links rounded up to powers of ten,
   multiplied by adding the counts of tens (10⁶ · 10⁹ = 10¹⁵).
   The page’s grains and centimetres are a made-up bound, not measured amounts: number links only.
   No link: the cross technique runs one long division, whose quotient and remainder are the plain ones; the syllable technique
   reads consonants as digits, a matter of spelling, not a step on a number. */
//@nl
const W_r05math4=(r,c)=>{ const R=typeof r==='number'?Q(r):r, o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0&&v<=999?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(R&&qe(q,R))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* partner: a digit that will not fit on its rod is added as ten on the next rod less its ten-partner */
nl('5·math4.partner',{cite:'the partner technique',mk:()=>({}),
  say:(p,x,nm)=>'on a bead frame a digit is added to a rod where it will not fit, so one bead goes up on the next rod for ten; with '+nm+' as the digit, give how many come off the units rod, its ten-partner',
  f:x=>{ const d=wh(x); return d!==null&&d>=1&&d<=9&&d!==5?Q(10-d):null; },
  w:x=>{ const d=wh(x); return W_r05math4(10-d,[['the five-partner is taken off instead',d<5?5-d:null],['the digit itself is taken off',d],['the nines partner is taken off',9-d],['one more than the ten-partner is taken off',11-d],['the ten is taken off the next rod, not put on',10+d]]); },
  ln:(x,p,r)=>'+ '+qs(x)+' = + 10 − '+r});
/* folded-fingers: for 5 + u and 5 + v, ten times the raised fingers plus the folded fingers multiplied */
nl('5·math4.fingers',{cite:'the folded-fingers technique',mk:()=>({m:pick([6,7,8,9])}),
  say:(p,x,nm)=>'two hands show '+nm+' and '+p.m+', each hand raising as many fingers as its number is above 5 and folding the rest; give ten times the raised fingers plus the folded fingers multiplied',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=6&&n<=10?Q(n*p.m):null; },
  w:(x,p)=>{ const u=wh(x)-5, v=p.m-5; return W_r05math4((5+u)*(5+v),[['the raised fingers are multiplied for the tens',10*u*v+(5-u)*(5-v)],['the folded fingers are added for the units',10*(u+v)+(5-u)+(5-v)],['the folded fingers are forgotten',10*(u+v)],['the raised fingers are taken as units and the folded as tens',(u+v)+10*(5-u)*(5-v)]]); },
  ln:(x,p,r)=>{ const u=wh(x)-5, v=p.m-5; return '10 · ('+u+' + '+v+') + '+(5-u)+' · '+(5-v)+' = '+r; }});
/* finger-twos: n fingers worth 1, 2, 4, … show every number up to 2ⁿ − 1 */
nl('5·math4.twos',{cite:'the finger-twos technique',mk:()=>({}),
  say:(p,x,nm)=>'fingers worth 1, 2, 4 and on, doubling, are each up or down; with '+nm+' fingers give the largest number they show',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=9?Q(Math.pow(2,n)-1):null; },
  w:x=>{ const n=wh(x); return W_r05math4(Math.pow(2,n)-1,[['the worth of the next place is given, one too many',Math.pow(2,n)],['the top finger’s worth is given',Math.pow(2,n-1)],['each finger is taken to add 2',2*n],['the fingers are counted as ones',n]]); },
  ln:(x,p,r)=>'1 + 2 + … + '+Math.pow(2,wh(x)-1)+' = 2 to the power '+qs(x)+' less 1 = '+r});
/* board: a number written in counters on the doubling squares, tidied so no square holds two */
nl('5·math4.counters',{cite:'the board technique',mk:()=>({}),
  say:(p,x,nm)=>'write '+nm+' with counters along the bottom edge of a board whose squares are worth 1, 2, 4 and on, and tidied so no square holds two; give how many counters are left',
  f:x=>{ const n=wh(x); return n!==null&&n>=5&&n<=999&&(n&(n-1))!==0?Q(n.toString(2).split('').filter(c=>c==='1').length):null; },
  w:x=>{ const n=wh(x), b=n.toString(2), ones=b.split('').filter(c=>c==='1').length; return W_r05math4(ones,[['the squares up to the highest counter are counted',b.length],['the empty squares are counted',b.length-ones],['the digits of the number in tens are counted',String(n).length],['the digits in tens are added as if each were counters',String(n).split('').reduce((a,d)=>a+ +d,0)],['one square too many is counted',b.length+1],['a pair is left untidied, one counter too many',ones+1]]); },
  ln:(x,p,r)=>qs(x)+' = '+wh(x).toString(2).split('').reverse().map((c,i)=>c==='1'?Math.pow(2,i):null).filter(v=>v).reverse().join(' + ')+': '+r+' counters'});
/* helper: a fraction’s helper count is how many parts of the reference number it is */
nl('5·math4.helper',{cite:'the helper technique',mk:()=>({R:pick([12,15,24,30,60,64])}),
  say:(p,x,nm)=>'a scribe takes '+p.R+' as the reference number and writes beside the fraction '+nm+' its helper count; give the helper count',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(1))) return null; const h=qm(x,Q(p.R)); return h.q===1&&h.p>=1?h:null; },
  w:(x,p)=>{ const h=qm(x,Q(p.R)); return W_r05math4(h,[['what the fraction lacks of one is written instead',qsub(Q(p.R),h)],['the reference is divided by the fraction',qd(Q(p.R),x)],['the fraction’s denominator is written',Q(x.q)],['the reference is divided by the numerator only',x.p>1&&p.R%x.p===0?Q(p.R/x.p):null]]); },
  ln:(x,p,r)=>qs(x)+' of '+p.R+' = '+r});
/* letter: a letter numeral uses one letter for each place that is not empty */
nl('5·math4.letters',{cite:'the letter technique',mk:()=>({}),
  say:(p,x,nm)=>'write '+nm+' in letters, nine letters for the units, nine for the tens and nine for the hundreds; give how many letters it takes',
  f:x=>{ const n=wh(x); if(n===null||n<10||n>999) return null; const z=String(n).split('').filter(c=>c!=='0').length; return Q(z); },
  w:x=>{ const n=wh(x), s=String(n), z=s.split('').filter(c=>c!=='0').length; return W_r05math4(z,[['a letter is written for each empty place too',s.length],['the empty places are counted',s.length-z],['a letter is taken for each unit, as tallies',n<=60?n:null],['the digits are added as if each were letters',s.split('').reduce((a,d)=>a+ +d,0)],['a sign for nought is added to every numeral',z+1],['a letter is taken for every place up to the hundreds',3],['one letter is taken for the whole number',1]]); },
  ln:(x,p,r)=>{ const s=String(wh(x)); return s.split('').map((d,i)=>d==='0'?null:(+d)*Math.pow(10,s.length-1-i)).filter(v=>v).join(' + ')+': '+r+(r==='1'?' letter':' letters'); }});
/* tier: 10 to the power n lies in tier k when 8(k − 1) < n ≤ 8k */
nl('5·math4.tier',{cite:'the tier technique',mk:()=>({}),
  say:(p,x,nm)=>'a number is 10 to the power '+nm+', and tier k of the myriad myriads runs above 10 to the 8 times (k − 1) up to 10 to the 8 times k; give its tier',
  f:x=>{ const n=wh(x); return n!==null&&n>=9&&n<=99?Q(Math.ceil(n/8)):null; },
  w:x=>{ const n=wh(x), k=Math.ceil(n/8); return W_r05math4(k,[['the count of tens is divided by 8 and rounded down',Math.floor(n/8)],['the count is divided by 8 and not rounded',n%8?Q(n,8):null],['the tier is taken as a myriad, four tens, each',Math.ceil(n/4)],['the tier above is read',k+1],['the count of tens is given as the tier',n]]); },
  ln:(x,p,r)=>{ const k=Math.ceil(wh(x)/8); return 8*(k-1)+' < '+qs(x)+' ≤ '+8*k+', so tier '+r; }});
/* ratio-chain: links each rounded up to a power of ten multiply by adding their counts of tens */
nl('5·math4.chain',{cite:'the ratio-chain technique',mk:()=>({m:pick([2,3,6,9])}),
  say:(p,x,nm)=>'a count is bounded below 10 to the power '+nm+', and the next link of a chain, rounded up, is below 10 to the power '+p.m+'; give the count of tens of the bound on their product',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=200?Q(n+p.m):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05math4(n+p.m,[['the counts of tens are multiplied',n*p.m],['only the larger count is kept',Math.max(n,p.m)],['the counts are taken away',Math.abs(n-p.m)],['a power of ten is lost in the carry',n+p.m-1],['a ten too many is added for the rounding up',n+p.m+1]]); },
  ln:(x,p,r)=>'10 to the '+qs(x)+' · 10 to the '+p.m+': '+qs(x)+' + '+p.m+' = '+r});
sd('5·math4.numbers','5·math4','digits, fractions and counts of tens',()=>pick([pick([3,6,7,8,9]),pick([Q(2,3),Q(1,15),Q(1,2),Q(1,4),Q(1,3),Q(1,5)]),pick([6,9,15,13,19,63]),pick([123,205,78,45,38])]));
