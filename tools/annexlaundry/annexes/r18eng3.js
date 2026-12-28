/* 18·eng3 How Do Two Coordinates Pick One Place? (engineering, rung 18). Techniques: grid, weighted-pull, row-and-column, climbing.
   Numbers only from the page: a grid of r rows and c columns has r · c places reached by r + c settings (12 · 80 = 960 places,
   12 + 80 = 92 notches; a ball of 4 tilts and 22 turns, 88 characters); a point t of the way along a bar whose ends move a and b moves
   (1 − t)a + tb (2/3 · 3 + 1/3 · 0 = 2); on two axes driven at once the time is the longer move, one step a second each (from (2, 1)
   to (14, 4): 12 s, not 15); a fast sweep along each line and a slow step between lines visit every place in a fixed order.
   Grid sizes, bar fractions and lift moves other than the page's are cases.
   No link: the climbing technique, which says what stays the same as the numbers come from a stored list, not an amount. */
//@nl
const W_r18eng3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* grid: r rows of c columns give r · c places */
nl('18·eng3.grid',{cite:'the grid technique',mk:()=>({c:pick([4,8,10,12,22])}),
  say:(p,x,nm)=>'a machine’s one tool rides on two slides, one stopped at any of '+nm+' rows and the other at any of '+p.c+' columns; give how many places it can reach',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.c<=999?Q(n*p.c):null; },
  w:(x,p)=>W_r18eng3(Q(x.p*p.c),[['the settings are added, not the places multiplied',Q(x.p+p.c)],['the rows are counted twice over, as a square grid',Q(x.p*x.p)],['the corners are counted once only, one place a row and a column fewer',Q((x.p-1)*(p.c-1))]]),
  ln:(x,p,r)=>qs(x)+' · '+p.c+' = '+r});
/* weighted-pull: a point t of the way along a bar whose ends move a and b moves (1 − t)a + tb */
nl('18·eng3.pull',{cite:'the weighted-pull technique',mk:()=>pick([{t:Q(1,3),b:pick([1,2,3,6])},{t:Q(1,2),b:pick([1,2,4])},{t:Q(2,3),b:pick([1,3,6])},{t:Q(1,4),b:pick([2,4,8])}]),
  say:(p,x,nm)=>'one end of a bar is pulled '+nm+' mm and the other '+p.b+' mm; give how far a point '+qs(p.t)+' of the way along the bar from the first end moves, in mm',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?qa(qm(qsub(Q(1),p.t),x),qm(p.t,Q(p.b))):null,
  w:(x,p)=>W_r18eng3(qa(qm(qsub(Q(1),p.t),x),qm(p.t,Q(p.b))),[['the two pulls are added, as a bar read anywhere',qa(x,Q(p.b))],['the bar is read at the middle, the average of the ends',qd(qa(x,Q(p.b)),Q(2))],['the weights are put on the wrong ends',qa(qm(p.t,x),qm(qsub(Q(1),p.t),Q(p.b)))],['the second end’s pull is forgotten',qm(qsub(Q(1),p.t),x)]]),
  ln:(x,p,r)=>'(1 − '+qs(p.t)+') × '+qs(x)+' + '+qs(p.t)+' × '+p.b+' = '+r});
/* row-and-column: a lift driven on both axes at once arrives when the longer move is done, one step a second on each */
nl('18·eng3.lift',{cite:'the row-and-column technique',mk:()=>({c0:pick([1,2,3]),L:pick([3,4,5,6,8,10])}),
  say:(p,x,nm)=>'a car store’s lift starts at column '+p.c0+' on level 1 and must reach column '+nm+' on level '+p.L+', running along and rising at once, one step a second on each axis; give the seconds it takes',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.c0&&n<=200?Q(Math.max(n-p.c0,p.L-1)):null; },
  w:(x,p)=>{ const a=x.p-p.c0, b=p.L-1; return W_r18eng3(Q(Math.max(a,b)),[['the two moves are added, as if one after the other',Q(a+b)],['the shorter move is taken',Q(Math.min(a,b))],['the column is counted from 0, not from where the lift starts',Q(Math.max(x.p,b))],['the level is counted from 0',Q(Math.max(a,p.L))]]); },
  ln:(x,p,r)=>'the longer of '+qs(x)+' − '+p.c0+' and '+p.L+' − 1 = '+r});
/* row-and-column: a fast sweep along each line and a slow step between lines visit place k of line n at turn (n − 1)·C + k */
nl('18·eng3.sweep',{cite:'the row-and-column technique',mk:()=>({C:pick([8,10,12,16,20]),k:pick([1,2,3,5,7])}),
  say:(p,x,nm)=>'a beam sweeps fast along each line of '+p.C+' places and steps slowly to the next line, starting at line 1; give at which turn it visits place '+p.k+' of line '+nm,
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&(n-1)*p.C+p.k<=999?Q((n-1)*p.C+p.k):null; },
  w:(x,p)=>W_r18eng3(Q((x.p-1)*p.C+p.k),[['the lines are counted from 0, not 1',Q(x.p*p.C+p.k)],['the line and the place are swapped',Q((p.k-1)*p.C+x.p)],['each line is taken as one turn',Q(x.p-1+p.k)]]),
  ln:(x,p,r)=>'('+qs(x)+' − 1) × '+p.C+' + '+p.k+' = '+r});
sd('18·eng3.counts','18·eng3','rows, columns and pulls',()=>pick([pick([2,3,4,5,6,7,12]),pick([10,12,14,20,40]),pick([1,2,3,6])]));
//@st
const V_r18eng3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* grid: the places of a grid to the settings of its two controls, rows plus columns */
T('18·eng3.controls','18·eng3','places','settings','the grid technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<4||q.v.p>60000) return null; const C=pk([4,5,8,10,12,16,20,22,80].filter(C=>q.v.p%C===0&&q.v.p/C>=2)); return C?{C}:null; },
  p=>'those are the places of a grid laid out in rows of '+p.C+' places each, reached by one control that picks the row and one that picks the place along it: find how many settings the two controls have between them',
  (p,x)=>Q(x.p/p.C+p.C),
  (p,x)=>V_r18eng3(Q(x.p/p.C+p.C),[[x,'one setting is taken for each place'],[Q(x.p/p.C),'the control along the row is forgotten'],[Q(p.C),'the control that picks the row is forgotten'],[Q(x.p+p.C),'every place is taken to need a row setting of its own']]));
//@src
S('18·eng3.s_card','18·eng3','places','the holes of a punched card',()=>{ const r=pk([10,12]), c=pk([40,80]), w=pk(WHO); return {v:Q(r*c),story:w+' counts the hole places of a punched card at '+AT()+': '+(r*c)+' places.'}; });
