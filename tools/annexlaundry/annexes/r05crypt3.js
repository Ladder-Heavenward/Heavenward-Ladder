/* 5·crypt3 How Many Names Can a Few Signs Make? (cryptography, rung 5). Techniques: cell, shift, pair, colour, block, drawer,
   name-space, short-sign, knock. No amount with a real unit on the page (signs, places, marks and knocks are counts), so number links
   only. Numbers only from the page: six places make 2⁶ = 64 cells; 2⁴ = 16 < 26 ≤ 32 = 2⁵; five holes, 32 patterns, two shifts,
   2 · 30 = 60; eight directions, 8 · 7 ÷ 2 = 28; pair = 5 · main + second + 1, binders of 25 pairs (24 · 25 = 600); one more letter
   multiplies a block by 26; five power-of-two places a side, 32 · 32 = 1024 drawers; a list of words cubed; 16 marks for 10 letters;
   a letter knocked as row plus column. Outputs stay under 1,000, so the word lists and drawer places are small stated cases.
   All techniques linked. */
//@nl
const W_r05crypt3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* cell: n two-way places make 2ⁿ signs */
nl('5·crypt3.cell',{cite:'the cell technique',mk:()=>({}),
  say:(p,x,nm)=>'a cell has '+nm+' places, each raised or flat; give how many different signs the cell can make',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r05crypt3(Q(Math.pow(2,n)),[['the two choices are added across the places, not multiplied',2*n],['the cell with nothing raised is left out, though every pattern is asked for',Math.pow(2,n)-1],['the places are squared, not two raised to their number',n*n],['the places are counted as the signs',n]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* cell: an alphabet of m signs needs the least n with 2ⁿ at least m */
nl('5·crypt3.need',{cite:'the cell technique',mk:()=>({}),
  say:(p,x,nm)=>'an alphabet has '+nm+' signs, each to be a cell of two-way places; give the fewest places the cell needs',
  f:x=>{ const m=wh(x); if(m===null||m<5||m>999) return null; let n=0; while(Math.pow(2,n)<m) n++; return Q(n); },
  w:x=>{ const m=wh(x); let n=0; while(Math.pow(2,n)<m) n++; return W_r05crypt3(Q(n),[['the largest power of two below the alphabet is taken, so some signs have no cell',n-1],['the signs are halved, as if each place made two signs',Math.ceil(m/2)],['one place is added for a blank cell that is not needed',n+1],['each sign is given a place of its own',m]]); },
  ln:(x,p,r)=>'2 to the '+(+r-1)+' = '+Math.pow(2,+r-1)+' is below '+qs(x)+' and 2 to the '+r+' = '+Math.pow(2,+r)+' is not, so places = '+r});
/* shift: two patterns set aside as shift signs, every other pattern read in two ways */
nl('5·crypt3.shift',{cite:'the shift technique',mk:()=>({}),
  say:(p,x,nm)=>'a fixed cell gives '+nm+' patterns, and two of them are set aside as shift signs, one for letters and one for figures; give the most meanings the other patterns can carry',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=400?Q(2*(n-2)):null; },
  w:x=>{ const n=wh(x); return W_r05crypt3(Q(2*(n-2)),[['the shift signs are left in the table and read twice too',2*n],['the patterns are read in one way only',n-2],['only one pattern is set aside',2*(n-1)],['the two shifts are added, not multiplied',n]]); },
  ln:(x,p,r)=>'2 · ('+qs(x)+' − 2) = '+r});
/* pair: a sign is two different directions out of n, order not mattering */
nl('5·crypt3.pair',{cite:'the pair technique',mk:()=>({}),
  say:(p,x,nm)=>'each arm points one of '+nm+' directions, the two arms point different ways, and a sign is which two directions are used, whichever hand holds which; give how many signs there are',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=31?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r05crypt3(Q(n*(n-1)/2),[['the pairs are counted in order, so each sign is counted twice',n*(n-1)],['the two arms are allowed to point the same way and counted in order',n*n],['the two arms are allowed to point the same way',n*(n+1)/2],['each direction is counted as two signs, one for each hand',2*n]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* colour: pair number = 5 · main + second + 1 */
nl('5·crypt3.colour',{cite:'the colour technique',mk:()=>({s:pick([0,1,2,3,4])}),
  say:(p,x,nm)=>'a wire pair has main colour number '+nm+' and second colour number '+p.s+', both counted from 0 in lists of five; give the pair’s number, the pairs counted from 1',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=4?Q(5*n+p.s+1):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05crypt3(Q(5*n+p.s+1),[['the 1 is left off, as if the pairs were counted from 0',5*n+p.s],['the second colour is taken as the fives place',5*p.s+n+1],['the two numbers are added, not read as places in fives',n+p.s+1],['the main colour is counted from 1, not 0',5*(n+1)+p.s+1]]); },
  ln:(x,p,r)=>'5 · '+qs(x)+' + '+p.s+' + 1 = '+r});
/* colour: each binder holds the same 25 colour pairs again */
nl('5·crypt3.binder',{cite:'the colour technique',mk:()=>({}),
  say:(p,x,nm)=>'a big cable wraps its wires in '+nm+' coloured binders, each holding the same 25 colour pairs, five main colours by five second colours; give how many pairs the cable holds',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=39?Q(25*n):null; },
  w:x=>{ const n=wh(x); return W_r05crypt3(Q(25*n),[['the two lists of five are added, not multiplied',10*n],['only the main colours are counted',5*n],['the binder is added as one more pair, not multiplied',n+25]]); },
  ln:(x,p,r)=>qs(x)+' · 25 = '+r});
/* block: one more letter place multiplies a block by 26 */
nl('5·crypt3.block',{cite:'the block technique',mk:()=>({}),
  say:(p,x,nm)=>'a country’s block holds '+nm+' marks, and its format gains one more free letter place; give how many marks the block holds then',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=38?Q(26*n):null; },
  w:x=>{ const n=wh(x); return W_r05crypt3(Q(26*n),[['the new place is taken to add 26 marks',n+26],['the new place is taken to add one mark',n+1],['the new place is taken as a digit',10*n]]); },
  ln:(x,p,r)=>qs(x)+' · 26 = '+r});
/* drawer: n power-of-two places a side give 2ⁿ sums, and a drawer is a pair of sums */
nl('5·crypt3.drawer',{cite:'the drawer technique',mk:()=>({}),
  say:(p,x,nm)=>'a filing label is a top sum over a bottom sum, each sum from '+nm+' places worth the powers of two 1, 2, 4 and on; give how many drawers the labels name',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=4?Q(Math.pow(4,n)):null; },
  w:x=>{ const n=wh(x); return W_r05crypt3(Q(Math.pow(4,n)),[['the top and bottom sums are added, not paired',2*Math.pow(2,n)],['only one sum is counted',Math.pow(2,n)],['the empty set of places is left out of each sum',(Math.pow(2,n)-1)*(Math.pow(2,n)-1)],['the places are doubled, not two raised to them',(2*n)*(2*n)]]); },
  ln:(x,p,r)=>'2 to the '+qs(x)+' sums each, '+Math.pow(2,wh(x))+' · '+Math.pow(2,wh(x))+' = '+r});
/* name-space: three words from a list of n make n³ ordered triples */
nl('5·crypt3.triples',{cite:'the name-space technique',mk:()=>({}),
  say:(p,x,nm)=>'an address is three words in order, each from a list of '+nm+' words, and a word may come again; give how many addresses there are',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=9?Q(n*n*n):null; },
  w:x=>{ const n=wh(x); return W_r05crypt3(Q(n*n*n),[['the three words are added, not multiplied',3*n],['only two words are counted',n*n],['no word is allowed to come again',n*(n-1)*(n-2)],['only one word is counted',n]]); },
  ln:(x,p,r)=>qs(x)+'³ = '+r});
/* short-sign: average marks a letter, the marks over the letters */
nl('5·crypt3.avg',{cite:'the short-sign technique',mk:()=>({L:pick([4,5,6,8,10,12])}),
  say:(p,x,nm)=>'a message of '+p.L+' letters sent in signs of different lengths takes '+nm+' marks in all; give the average number of marks a letter',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=p.L&&n<=5*p.L?Q(n,p.L):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05crypt3(Q(n,p.L),[['the letters are divided by the marks',Q(p.L,n)],['the marks are taken a letter as in a fixed cell of five',Q(5)],['a gap between letters is counted as a mark',Q(n+p.L-1,p.L)],['the marks are divided by one less than the letters',Q(n,p.L-1)],['the marks are taken as the average',Q(n)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.L+' = '+r});
/* knock: a letter costs its row number plus its column number */
nl('5·crypt3.knock',{cite:'the knock technique',mk:()=>({c:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a letter sits in row '+nm+' and column '+p.c+' of a five-by-five square, and is sent as knocks for its row, a pause, then knocks for its column; give the knocks it takes',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=5?Q(n+p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05crypt3(Q(n+p.c),[['the row and column are multiplied',n*p.c],['the pause is counted as a knock',n+p.c+1],['only the row knocks are counted',n],['the cell’s place in the square, row by row, is taken as the knocks',5*(n-1)+p.c],['a knock is counted for the pause and one more at the end',n+p.c+2]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.c+' = '+r});
sd('5·crypt3.counts','5·crypt3','places, signs and directions',()=>pick([pick([2,3,4,5,6]),pick([8,26,32,63]),pick([10,16])]));
