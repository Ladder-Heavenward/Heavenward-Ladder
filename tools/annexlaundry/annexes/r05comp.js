/* 5·comp How Do You Shelve Everything So It Can Be Found? (computing, rung 5). Techniques: first-fit, decimal-shelf, facet, tight-group.
   No amount with a unit on the page, so no stations and no sources: number links only, on what the page counts (shelves from labels
   in a fixed order with a last shelf; up to ten finer classes a further digit; marks as the product of the facets' sizes, 3 · 4 · 3).
   No link: the tight-group technique finds which things share which features, and how many tight groups a table has cannot be had
   from its size alone. */
//@nl
const W_r05comp=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(v==null) continue; const q=typeof v==='number'?(Number.isInteger(v)&&v>0&&v<=99999?Q(v):null):v; if(!q||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* first-fit: k overlapping labels in a fixed order, and a last shelf for whatever meets none */
nl('5·comp.shelves',{cite:'the first-fit technique',mk:()=>({}),
  say:(p,x,nm)=>'a library turns '+nm+' overlapping shelf labels into a partition by asking their conditions in a fixed order, each book going to the first it meets; give how many shelves the scheme needs in all',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=40?Q(k+1):null; },
  w:x=>{ const k=wh(x); return W_r05comp(Q(k+1),[['the last shelf for everything else is forgotten',k],['a shelf is given to every mix of labels a book might meet',k<=12?Math.pow(2,k):null],['the last label is taken to catch the rest, so one shelf is dropped',k-1],['a last shelf is added for each label',2*k]]); },
  ln:(x,p,r)=>'one shelf a label, and one for the rest: '+qs(x)+' + 1 = '+r});
/* decimal-shelf: each further digit splits a class into up to ten */
nl('5·comp.digits',{cite:'the decimal-shelf technique',mk:()=>({}),
  say:(p,x,nm)=>'a class in a decimal shelf scheme is split by '+nm+' further digits, each splitting the class before it into up to ten; give the most finer classes it can hold at that depth',
  f:x=>{ const d=wh(x); return d&&d>=2&&d<=4?Q(Math.pow(10,d)):null; },
  w:x=>{ const d=wh(x); return W_r05comp(Q(Math.pow(10,d)),[['the tens are added for each digit, not multiplied',10*d],['each digit is taken to split into nine, the zero forgotten',Math.pow(9,d)],['one digit too many is counted',Math.pow(10,d+1)],['the digits are counted as the classes',d]]); },
  ln:(x,p,r)=>'10 for each digit: 10 to the power '+qs(x)+' = '+r});
/* facet: a mark for every combination, the product of the facets' sizes */
nl('5·comp.marks',{cite:'the facet technique',mk:()=>({a:pick([2,3,4,5]),b:pick([3,4,6])}),
  say:(p,x,nm)=>'a filing scheme has three independent facets, of '+nm+', '+p.a+' and '+p.b+' values, and a mark joins one code from each in a fixed order; give how many marks it can give',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=40?Q(n*p.a*p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05comp(Q(n*p.a*p.b),[['the facets’ sizes are added, not multiplied',n+p.a+p.b],['the first facet is left out',p.a*p.b],['the last facet is left out',n*p.a],['the facets are taken as one list',Math.max(n,p.a,p.b)]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.a+' · '+p.b+' = '+r});
sd('5·comp.counts','5·comp','labels, digits and facet sizes',()=>pick([pick([1,2,3,4]),pick([3,4,5,6,8,10])]));
