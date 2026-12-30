/* 49·comp8 How Do Words Build From Parts? (computing, linguistics). Techniques: placed-part, parts-per-saying, table, sorter,
   copying-machine. No amount with a unit on the page, so number links only, on what the page counts: parts per saying by fixed
   rules and their mean (14 over 6 sayings), the chart of stages (up to 2, 2 to 2 1/2, 2 1/2 to 3, 3 to 3 3/4, 3 3/4 to 4 1/2), a
   table of cases in a singular and a plural column learned from two dictionary forms, two copying machines in a row as one
   machine on pairs of states, and fly+s written as flies. Counts of sayings, cases and states are dealt cases.
   No link: the placed-part and sorter techniques sort places and kinds of noun, not amounts. */
//@nl
const W3_r49comp8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const F_r49comp8=a=>a.p/a.q;
/* parts-per-saying: the mean, all parts over the sayings */
nl('49·comp8.mean',{cite:'the parts-per-saying technique',mk:()=>({n:pick([4,5,6,8,10,12])}),
  say:(p,x,nm)=>'a young child’s '+p.n+' sayings, counted by the fixed rules, hold '+nm+' free and bound parts in all; give the mean parts per saying',
  f:(x,p)=>{ const t=wh(x); return t&&t>=p.n&&t<=6*p.n?Q(t,p.n):null; },
  w:(x,p)=>{ const t=wh(x); return W3_r49comp8(Q(t,p.n),[['one saying fewer is counted',Q(t,p.n-1)],['one saying more is counted',Q(t,p.n+1)],['the sayings are divided by the parts',Q(p.n,t)],['only the free parts are taken, as if half the parts were endings',Q(t,2*p.n)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* parts-per-saying: the stage on the chart, from the mean (the borders themselves are not dealt) */
nl('49·comp8.stage',{cite:'the parts-per-saying technique',mk:()=>({}),
  say:(p,x,nm)=>'a child’s mean is '+nm+' parts a saying, set on the chart of stages: the first up to 2, the second 2 to 2 1/2, the third 2 1/2 to 3, the fourth 3 to 3 3/4, the fifth 3 3/4 to 4 1/2; give the number of the stage',
  f:x=>{ if(!x||!(x.p>0)) return null; const m=F_r49comp8(x); if(m<1||m>4.5||[2,2.5,3,3.75,4.5].some(b=>Math.abs(m-b)<1e-9)) return null; return Q(m<2?1:m<2.5?2:m<3?3:m<3.75?4:5); },
  w:x=>{ const m=F_r49comp8(x), s=m<2?1:m<2.5?2:m<3?3:m<3.75?4:5; return W3_r49comp8(Q(s),[['the whole parts of the mean are read as the stage',Math.floor(m)],['the stage below is read',s-1],['the stage above is read',s+1],['the mean rounded up is read as the stage',Math.ceil(m)],['the chart is read from the top down',6-s]]); },
  ln:(x,p,r)=>{ const m=F_r49comp8(x); return qs(x)+' lies '+(m<2?'up to 2':m<2.5?'between 2 and 2 1/2':m<3?'between 2 1/2 and 3':m<3.75?'between 3 and 3 3/4':'between 3 3/4 and 4 1/2')+', so the stage is '+r; }});
/* table: c cases in two columns; the two dictionary forms give two cells, the stem and class fill the rest */
nl('49·comp8.cells',{cite:'the table technique',mk:()=>({}),
  say:(p,x,nm)=>'a noun’s table has '+nm+' cases, each in a singular and a plural column, and its two dictionary forms give two of the cells; give how many cells are still to be filled from the stem and the class’s endings',
  f:x=>{ const c=wh(x); return c&&c>=2&&c<=12?Q(2*c-2):null; },
  w:x=>{ const c=wh(x); return W3_r49comp8(Q(2*c-2),[['the dictionary forms are filled again',2*c],['the plural column is forgotten',c-2],['only one dictionary form is taken as given',2*c-1]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' − 2 = '+r});
/* copying-machine: two machines in a row are one machine on pairs of states */
nl('49·comp8.pairs',{cite:'the copying-machine technique',mk:()=>({m:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a copying machine of '+nm+' states writes as it reads, and its output is read by a second copying machine of '+p.m+' states; give the states of the one machine on pairs of states that does both',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n!==p.m&&n*p.m<=999?Q(n*p.m):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r49comp8(Q(n*p.m),[['the states are added, not paired',n+p.m],['the first machine is paired with itself',n*n],['the second machine is paired with itself',p.m*p.m],['a start state is added to the pairs',n*p.m+1]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.m+' = '+r});
/* copying-machine: a stem ending in a consonant and y, glued to +s, written out: y becomes ie, + writes nothing */
nl('49·comp8.written',{cite:'the copying-machine technique',mk:()=>({}),
  say:(p,x,nm)=>'a stem of '+nm+' letters ends in a consonant and y, and the copying machine reads it glued to “+s”; give how many letters it writes',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=40?Q(n+2):null; },
  w:x=>{ const n=wh(x); return W3_r49comp8(Q(n+2),[['the y is written as it is, as after a vowel',n+1],['the “+” is written too',n+3],['the y is dropped and only s added',n]]); },
  ln:(x,p,r)=>'y : ∅, + : ∅, s : ies, so '+qs(x)+' − 1 + 3 = '+r});
sd('49·comp8.counts','49·comp8','counts of parts, cases, states and letters',()=>pick([2,3,4,5,6,7,8,9,10,12,14,18,20,24,30,pick([Q(7,3),Q(9,4),Q(11,4),Q(10,3),Q(4,3),Q(17,4),Q(5,3)])]));
