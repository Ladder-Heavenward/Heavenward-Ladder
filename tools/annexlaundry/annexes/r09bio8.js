/* 9·bio8 Why Don’t Rare Genes Disappear? (biology). Techniques: Rh-risk, like-mates, balance, refuge, threshold, snowball,
   doubled-gene. No amount with a unit on the page (shares, counts of copies, changes and switches), so no stations and no sources:
   number links only. Numbers only from the page: 16 in 100 Rh-negative, q = 0.4; grey halves each generation from 1/2; μ about 4
   in a million, s = 1, one copy in 500; carriers leave 1 − s = 0.4 as many young and pass the form to all, 2 × 0.4 = 0.8 a
   generation while rare; k changes split evenly give k²/4 untried pairs (2, 4, 6, 8 give 1, 4, 9, 16); four switches of six parts,
   first hit on a switch 4/6.
   No link: the refuge rule (f·q + (1 − f)q²)/(f + (1 − f)q²) is run over hundreds of years by a table, and one step of it gives
   fractions past what a card shows except at a handful of shares; its use is reading the table, not one move. */
//@nl
const W_r09bio8=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isFinite(v0)&&Number.isInteger(v0*1)?Q(v0):null):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const SQ_r09bio8=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* Rh-risk: the share of hidden copies is the square root of the share of people showing the hidden pair */
nl('9·bio8.hidden',{cite:'the Rh-risk technique',mk:()=>({}),
  say:(p,x,nm)=>'in a town where people pair without regard to blood type, '+nm+' people in 100 carry two hidden copies of a gene: give the share of hidden copies among all copies',
  f:x=>{ const n=wh(x); if(!n||n<1||n>=100) return null; const r=SQ_r09bio8(n); return r?Q(r,10):null; },
  w:x=>{ const n=wh(x), r=SQ_r09bio8(n); return W_r09bio8(Q(r,10),[['the share of people is halved, not rooted',Q(n,200)],['the share of people is taken as the share of copies',Q(n,100)],['the share of showing copies is given',Q(10-r,10)],['the root is taken of the count, not the share',Q(r)]]); },
  ln:(x,p,r)=>'q = √('+qs(x)+'/100) = '+r});
/* like-mates: with like pairing only, the mixed type halves each generation */
nl('9·bio8.grey',{cite:'the like-mates technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'in a flock where both forms of a colour gene show, '+nm+' percent of the birds are grey, the mixed type, and birds pair only with their own colour: give the percent grey after '+p.k+' generation'+(p.k===1?'':'s'),
  f:(x,p)=>qpos(x)&&!qlt(Q(100),x)?qd(x,Q(Math.pow(2,p.k))):null,
  w:(x,p)=>W_r09bio8(qd(x,Q(Math.pow(2,p.k))),[['the share is halved once for all the generations',p.k>1?qd(x,Q(2)):null],['the share is divided by twice the generations',p.k>2?qd(x,Q(2*p.k)):null],['the grey share is taken to stay put, like each form’s share',x],['the lost half is taken to stay grey, so the share doubles',qlt(Q(100),qm(x,Q(Math.pow(2,p.k))))?null:qm(x,Q(Math.pow(2,p.k)))],['the share is quartered each generation',qd(x,Q(Math.pow(4,p.k)))]]),
  ln:(x,p,r)=>qs(x)+' × (1/2)'+['','','²','³'][p.k]+' = '+r});
/* balance: a hidden form rests at q = √(μ/s); with s = 1 and μ given in a million, q is √μ copies in a thousand */
nl('9·bio8.balance',{cite:'the balance technique',mk:()=>({}),
  say:(p,x,nm)=>'copying mistakes turn '+nm+' copies in a million into a hidden form each generation, and every child with two copies leaves no children: give how many copies in a thousand are the hidden form, at rest',
  f:x=>{ const n=wh(x); if(!n||n<1) return null; const r=SQ_r09bio8(n); return r&&r>=2?Q(r):null; },
  w:x=>{ const n=wh(x), r=SQ_r09bio8(n); return W_r09bio8(Q(r),[['the share is taken as μ itself, as for a form that shows',Q(n)],['the carriers’ share, about 2q, is read as q',Q(2*r)],['the mistakes are halved, not rooted',Q(n,2)],['μ is squared, not rooted',n*n],['q is halved, as if each child with the form held one copy',Q(r,2)]]); },
  ln:(x,p,r)=>'q = √('+qs(x)+' in a million) = '+r+' in a thousand'});
/* threshold: while rare, a cheating form's copies multiply each generation by twice the share of young left */
nl('9·bio8.rare',{cite:'the threshold technique',mk:()=>pick([{s:Q(3,5),ss:'0.6'},{s:Q(3,5),ss:'0.6'},{s:Q(1,4),ss:'0.25'},{s:Q(7,10),ss:'0.7'}]),
  say:(p,x,nm)=>'a gene form passed to all the young of a one-copy carrier is released as '+nm+' rare copies, and its carriers leave a share 1 − '+p.ss+' as many young as others: give the copies the next generation',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?qm(x,qm(Q(2),qsub(Q(1),p.s))):null; },
  w:(x,p)=>W_r09bio8(qm(x,qm(Q(2),qsub(Q(1),p.s))),[['the cost is left out',qm(x,Q(2))],['the form is taken to pass to only half the young',qm(x,qsub(Q(1),p.s))],['the cost is used as the share of young left',qm(x,qm(Q(2),p.s))],['the copies are taken to stay as released',x]]),
  ln:(x,p,r)=>qs(x)+' × 2 × (1 − '+p.ss+') = '+r});
/* snowball: k changes split evenly between two lines give (k/2)·(k/2) = k²/4 untried pairs */
nl('9·bio8.pairs',{cite:'the snowball technique',mk:()=>({}),
  say:(p,x,nm)=>'two lines of a fish split from one have picked up '+nm+' changes in all, half in each lake: give the untried pairs of one change from each lake',
  f:x=>{ const k=wh(x); return k&&k>=2&&k%2===0&&k<=62?Q(k*k/4):null; },
  w:x=>{ const k=wh(x); return W_r09bio8(Q(k*k/4),[['the changes in one lake are counted, not the pairs',k/2],['the halves are not both taken, k²/2',k*k/2],['each change is paired with every change, both lakes together',k*k],['the pairs are taken to grow as the changes, twice them',2*k]]); },
  ln:(x,p,r)=>'('+qs(x)+' ÷ 2) × ('+qs(x)+' ÷ 2) = '+r});
/* doubled-gene: each copy has a body and m switches, so the first hit lands on a switch with chance 2m/(2m + 2) */
nl('9·bio8.firsthit',{cite:'the doubled-gene technique',mk:()=>({}),
  say:(p,x,nm)=>'a gene doubled into two identical copies has, in each copy, one body and '+nm+' switch'+(qe(x,Q(1))?'':'es')+', and mistakes hit every part alike: give the chance the first hit lands on a switch',
  f:x=>{ const m=wh(x); return m&&m>=1&&m<=10?Q(m,m+1):null; },
  w:x=>{ const m=wh(x); return W_r09bio8(Q(m,m+1),[['the chance of hitting a body is given',Q(1,m+1)],['switch or body is taken as even',Q(1,2)],['only one body is counted for the two copies',Q(2*m,2*m+1)],['the switches of one copy are counted over all the parts of both',Q(m,2*m+2)]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' switches of 2 × '+qs(x)+' + 2 parts = '+r});
sd('9·bio8.counts','9·bio8','shares and counts of copies, changes and switches',()=>pick([pick([16,4,36,64,9,25]),pick([50,40,24,80]),pick([4,16,25,36,9]),pick([10,20,50]),pick([2,4,6,8]),pick([2,3,4])]));
