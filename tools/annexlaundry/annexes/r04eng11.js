/* 4·eng11 How Do a Few Switches Pick One of Many? (design methods, rung 4: whole numbers, powers as the page uses them). Techniques:
   address, doubling-address, grid, digit. No amount with a real unit on the page, so no stations and no sources: number links on
   the counts the page works with. Numbers only from the page: 8 houses on one wire; 6 hole places, 2⁶ = 64 signs; 10 switches,
   2¹⁰ = 1024; 32 + 32 = 64 keys reach 32 · 32 = 1024 stores; three digit places of 10 keys, 30 keys, 10³ = 1000.
   No link: the address technique reaches as many choices as the signal carries addresses, a count that passes through unchanged. */
//@nl
const W_r04eng11=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* doubling-address: n two-way switches, 2 to the n addresses */
nl('4·eng11.switches',{cite:'the doubling-address technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of '+nm+' two-way switches, each on or off, names its choices by its settings; give how many choices it can address',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r04eng11(Q(Math.pow(2,n)),[['each switch is taken to add two choices',2*n],['the count of switches is squared',n*n],['the setting with every switch off is left out',Math.pow(2,n)-1],['one switch is left out of the doubling',Math.pow(2,n-1)],['each switch is taken to add one choice',n+1]]); },
  ln:(x,p,r)=>'2 to the '+qs(x)+' = '+r});
/* grid: n rows and m columns reach n · m places */
nl('4·eng11.grid',{cite:'the grid technique',mk:()=>({m:pick([4,8,10,16,20,32])}),
  say:(p,x,nm)=>'a grid of stores has '+nm+' rows and '+p.m+' columns, a row key and a column key picking the store where they cross; give how many stores it reaches',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.m<=999?Q(n*p.m):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04eng11(Q(n*p.m),[['the row keys and column keys are counted, not the places',n+p.m],['only the rows are counted',n],['the columns are taken to be as many as the rows',n*n],['only the columns are counted',p.m]]); },
  ln:(x,p,r)=>'stores = rows × columns = '+qs(x)+' · '+p.m+' = '+r});
/* digit: p places of k keys each reach k to the p addresses */
nl('4·eng11.digits',{cite:'the digit technique',mk:()=>({p:pick([2,3])}),
  say:(p,x,nm)=>'an address is split into '+p.p+' digit places, each with its own set of '+nm+' keys; give how many addresses the keys reach',
  f:(x,p)=>{ const k=wh(x); return k&&k>=2&&Math.pow(k,p.p)<=999?Q(Math.pow(k,p.p)):null; },
  w:(x,p)=>{ const k=wh(x); return W_r04eng11(Q(Math.pow(k,p.p)),[['the keys are counted, not the addresses',k*p.p],['the places are taken to the power of the keys',Math.pow(p.p,k)],['the keys and the places are added',k+p.p],['one place is left out',Math.pow(k,p.p-1)]]); },
  ln:(x,p,r)=>qs(x)+' to the '+p.p+' = '+r});
sd('4·eng11.counts','4·eng11','counts of switches, rows and keys',()=>pick([pick([3,4,5,6,8,10]),pick([4,8,10,16,32])]));
