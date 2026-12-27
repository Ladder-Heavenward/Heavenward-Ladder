/* 4·eng2 Why Swap a Shaped Part for a Number? (design methods, rung 4: whole numbers, powers as the page uses them). Techniques:
   coded-row, doubling, address, climbing. No amount with a real unit on the page, so no stations and no sources: number links on
   the counts the page works with. Numbers only from the page: levers worth 1 and 2, boxes 0 to 3; liner pieces 1, 2, 4, 8, widths
   1 to 15; two rows of plates 0 to 9, 100 scores; 2 · 2 · 2 = 8 signals; 3 parts of 10 settings, 10 to the 3; count 13 to cell 5
   of 8, eight cells last eight times as long.
   No link: the climbing technique names later maths, not an amount. */
//@nl
const W_r04eng2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* coded-row: pieces worth 1, 2, 4, …; n pieces make every width up to 2 to the n less 1 */
nl('4·eng2.widest',{cite:'the coded-row technique',mk:()=>({}),
  say:(p,x,nm)=>'a kit of liner pieces worth 1, 2, 4 and so on, each worth double the last, has '+nm+' pieces; give the widest liner it can make',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=9?Q(Math.pow(2,n)-1):null; },
  w:x=>{ const n=wh(x); return W_r04eng2(Q(Math.pow(2,n)-1),[['the setting with no piece in is counted as a width',Math.pow(2,n)],['only the largest piece is used',Math.pow(2,n-1)],['the pieces are taken as worth 1, 2, 3 and so on',n*(n+1)/2],['one width is counted for each piece',n]]); },
  ln:(x,p,r)=>{ const a=[]; for(let i=0;i<wh(x);i++) a.push(Math.pow(2,i)); return a.join(' + ')+' = '+r; }});
/* doubling: n parts with k settings each name k to the n positions */
nl('4·eng2.positions',{cite:'the doubling technique',mk:()=>({k:pick([2,2,3,10])}),
  say:(p,x,nm)=>'a row has '+nm+' parts and each part has '+p.k+' settings; give how many positions the row can name',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&Math.pow(p.k,n)<=999?Q(Math.pow(p.k,n)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04eng2(Q(Math.pow(p.k,n)),[['the settings are multiplied by the parts, not taken in stages',p.k*n],['the parts are taken to the power of the settings',Math.pow(n,p.k)],['one part is left out',Math.pow(p.k,n-1)],['the parts and settings are added',p.k+n]]); },
  ln:(x,p,r)=>p.k+' to the '+qs(x)+' = '+r});
/* address: count t goes to cell t's remainder by the number of cells */
nl('4·eng2.cell',{cite:'the address technique',mk:()=>({k:pick([4,5,6,8,10])}),
  say:(p,x,nm)=>'a counter writes each count to one of '+p.k+' memory cells taken in turn, numbered from 0, the cell named by the count’s remainder by the number of cells; give the cell that count '+nm+' is written to',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=999?Q(n%p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04eng2(Q(n%p.k),[['count t is sent to cell t',n],['the times the cells go into the count is given, not what is left',Math.floor(n/p.k)],['the cells are numbered from 1',n%p.k+1]]); },
  ln:(x,p,r)=>'remainder of '+qs(x)+' by '+p.k+': '+qs(x)+' − '+p.k+' · '+Math.floor(wh(x)/p.k)+' = '+r});
sd('4·eng2.counts','4·eng2','counts of parts and writes',()=>pick([pick([3,4,5,6,8]),pick([13,20,27,50,99])]));
