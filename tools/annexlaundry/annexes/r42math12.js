/* 42·math12 What Can You Count in a Web of Links? (graphs). Techniques: steps-from-the-centre, h-count, fading-likeness,
   earliest-delivery, just-braced, grid-bracing. Numbers only from the page: a paper with k writers joins k(k − 1)/2 pairs;
   h² ≤ all citations; a ring of 12 houses with a block of 4 beekeepers gives a next-door ratio of 11/4; rover contacts open
   at minutes 10, 40, 55, 60, light 3 to 22 minutes (12 that day), arriving at max(t, opening) + travel; 2n − 3 strips for
   n joints; r + c − 1 braces for r rows by c columns of bays.
   The one amount with a unit is the delivery time in minutes: a station (minutes to minutes, added) and a source.
   Every technique linked. */
//@nl
const W_r42math12=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const Z_r42math12=(r,c)=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999&&W_r42math12(r,c).length===3?r:null;
/* steps-from-the-centre: a paper with k writers joins every pair of them in the shared-paper graph */
const C_r42math12pp=k=>[['each pair is counted from both ends',k*(k-1)],['each writer is joined to every writer, itself included',k*k],['the writers are joined in a line, one link fewer than writers',k-1],['each writer is given one link',k]];
nl('42·math12.pairs',{cite:'the steps-from-the-centre technique',mk:()=>({}),
  say:(p,x,nm)=>'a paper written by '+nm+' people joins every pair of them in the shared-paper graph; give how many links it adds',
  f:x=>{ const k=wh(x); return k!==null&&k>=3&&k<=40?Z_r42math12(Q(k*(k-1)/2),C_r42math12pp(k)):null; },
  w:x=>W_r42math12(Q(wh(x)*(wh(x)-1)/2),C_r42math12pp(wh(x))),
  ln:(x,p,r)=>'k(k − 1)/2 = '+qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* h-count: h papers each cited at least h times hold at least h² citations, so h ≤ the whole part of √(all citations) */
const H_r42math12=n=>{ let h=0; while((h+1)*(h+1)<=n) h++; return h; };
const C_r42math12h=n=>{ const h=H_r42math12(n); return [['the citations are halved, as if h were half of them',Math.floor(n/2)],['the root is rounded up, so h² passes the citations',h+1],['h is taken as the citations of the top paper, all of them on one',n],['h is taken as the citations divided by ten',Math.floor(n/10)]]; };
nl('42·math12.hcap',{cite:'the h-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a writer’s papers hold '+nm+' citations in all; h papers each cited at least h times need at least h² citations, so give the largest h count those citations allow',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=999?Z_r42math12(Q(H_r42math12(n)),C_r42math12h(n)):null; },
  w:x=>W_r42math12(Q(H_r42math12(wh(x))),C_r42math12h(wh(x))),
  ln:(x,p,r)=>{ const h=H_r42math12(wh(x)); return 'h² ≤ '+qs(x)+': '+h+'² = '+(h*h)+' ≤ '+qs(x)+' < '+((h+1)*(h+1))+' = '+(h+1)+'², so h = '+r; }});
/* fading-likeness: a ring of n households, a block of k neighbours share a trait; next-door share (k − 1)/n against the shuffle's k(k − 1)/(n(n − 1)) */
const C_r42math12fl=(n,k)=>[['the shuffle share is taken upside down',Q(k,n-1)],['the block is taken to hold k next-door pairs, not k − 1',Q(n-1,k-1)],['the shuffle share is taken as (k/n)², as if a household could pair with itself',Q(n*(k-1),k*k)],['the households are counted round the ring, not one fewer',Q(n,k)],['only the holders’ pairs are halved in the shuffle share',Q(2*(n-1),k)]];
nl('42·math12.ratio',{cite:'the fading-likeness technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'in a ring of '+nm+' households each is a friend of the two beside it, and a block of '+p.k+' neighbouring households keeps bees; give the ratio of the share of next-door pairs who both keep bees to the share a random shuffle of beekeeping would give',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=p.k+3&&n<=120?Z_r42math12(Q(n-1,p.k),C_r42math12fl(n,p.k)):null; },
  w:(x,p)=>W_r42math12(Q(wh(x)-1,p.k),C_r42math12fl(wh(x),p.k)),
  ln:(x,p,r)=>'next door: '+(p.k-1)+'/'+qs(x)+'; shuffled: '+p.k+' · '+(p.k-1)+'/('+qs(x)+' · '+(wh(x)-1)+'); ratio = ('+qs(x)+' − 1)/'+p.k+' = '+r});
/* just-braced: n joints in the plane have 2n freedoms, three of them moving the whole frame, so 2n − 3 strips */
const C_r42math12jb=n=>[['the whole frame’s two slides and turn are not taken off',2*n],['only the two slides are taken off, not the turn',2*n-2],['one strip is given to each joint',n],['every pair of joints is joined',n*(n-1)/2]];
nl('42·math12.strips',{cite:'the just-braced technique',mk:()=>({}),
  say:(p,x,nm)=>'a flat frame has '+nm+' joints, each free to move two ways, and is to be just braced, rigid with every strip needed; give how many strips it takes',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=400?Z_r42math12(Q(2*n-3),C_r42math12jb(n)):null; },
  w:x=>W_r42math12(Q(2*wh(x)-3),C_r42math12jb(wh(x))),
  ln:(x,p,r)=>'2n − 3 = 2 · '+qs(x)+' − 3 = '+r});
/* grid-bracing: r rows by c columns of bays need a spanning tree of the row-and-column graph, r + c − 1 braces */
const C_r42math12gb=(r,c)=>[['every bay is braced',r*c],['the rows and columns are counted, not the links of a tree on them',r+c],['one brace in every row is taken as enough',r],['one brace in every column is taken as enough',c]];
nl('42·math12.braces',{cite:'the grid-bracing technique',mk:()=>({c:pick([2,3,4,5,6,8])}),
  say:(p,x,nm)=>'a scaffold face of square bays stands '+nm+' rows high and '+p.c+' columns wide, each brace one diagonal pole across one bay; give the fewest braces that stop every lean',
  f:(x,p)=>{ const r=wh(x); return r!==null&&r>=2&&r<=200?Z_r42math12(Q(r+p.c-1),C_r42math12gb(r,p.c)):null; },
  w:(x,p)=>W_r42math12(Q(wh(x)+p.c-1),C_r42math12gb(wh(x),p.c)),
  ln:(x,p,r)=>'r + c − 1 = '+qs(x)+' + '+p.c+' − 1 = '+r});
sd('42·math12.counts','42·math12','counts of writers, joints, rows and citations',()=>pick([3,4,5,6,8,9,10,12,15,20,24,30,40,50]));
//@st
const V_r42math12=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const M_r42math12=(a,b)=>a.p*b.q>=b.p*a.q?a:b;
/* earliest-delivery: minutes after the bundle was ready that it reaches an orbiter, to minutes when it reaches the Earth: max(t, opening) + travel */
T('42·math12.relay','42·math12','minutes','minutes','the earliest-delivery technique',
  (q,c)=>{ const t=qf(q.v); if(!(t>0)||![1,2,5,10].includes(q.v.q)) return null; const s=pk([[10,180],[30,90],[55,70],[60,90],[60,120],[120,240],[200,400]].filter(([a,b])=>t<=b)); if(!s) return null; return {a:s[0],b:s[1],d:pk([3,5,12,20,22])}; },
  p=>'that is how many minutes after a picture bundle was ready it reaches an orbiter, which stores and carries it; the orbiter’s contact with a dish on the Earth opens at minute '+p.a+' and closes at minute '+p.b+', and light takes '+p.d+' minutes to cross: find the minute the bundle reaches the Earth',
  (p,x)=>qa(M_r42math12(x,Q(p.a)),Q(p.d)),
  (p,x)=>V_r42math12(qa(M_r42math12(x,Q(p.a)),Q(p.d)),[[qa(x,Q(p.d)),'the bundle is sent on at once, without waiting for the contact to open'],[qa(Q(p.a),Q(p.d)),'the bundle is taken to leave when the contact opens, even though it came later'],[M_r42math12(x,Q(p.a)),'the light’s travel time is left out'],[qa(qa(x,Q(p.a)),Q(p.d)),'the wait is added on top of the arrival time instead of taking the later of the two'],[qa(Q(p.b),Q(p.d)),'the bundle is taken to leave when the contact closes']]),{par:1});
//@src
S('42·math12.s_rover','42·math12','minutes','a rover’s picture bundle',()=>{ const n=pk([10,20,40,45,50,65,80,100]), w=pk(WHO); return {v:Q(n),story:w+' reads a rover’s log at '+AT()+': a bundle of pictures reached an orbiter '+n+' minutes after it was ready.'}; });
