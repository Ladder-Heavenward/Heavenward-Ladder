/* 5·eng8 Why Measure Everything From One Face? (engineering, rung 5: fractions and negatives allowed). Techniques: pile-up,
   home-face, self-locating, one-member. Numbers only from the page: five shelves 300 mm apart, each mark within 1 mm high (+1) or
   low (−1), worst 5 × 1 = 5 mm, n links each within e give up to n·e; marked from the floor each shelf is within 1 mm, neighbours
   differ by at most 2 mm; a rail grows 0.1 mm for 200 mm, in direct proportion, and fixed at one end slides the whole growth at the
   other; a loom's motions at 0, 1/4, 1/2 and 3/4 of a turn of one shaft. Loom speeds, rail lengths and other chains are stated cases.
   No link: the gap-between-paths sum (1.2 − 0.8 = 0.4 s) is a single subtraction of two given times with nothing to carry; the
   one-member claim that two settings on one member cannot disagree gives a difference of nothing. */
//@nl
const W_r05eng8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* pile-up: the error at the end of a chain is the sum of its links' errors, each with its sign */
nl('5·eng8.signs',{cite:'the pile-up technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a chain of '+nm+' parts is placed one from the one before, each mark landing 1 mm high (+1) or 1 mm low (−1); all land high but '+p.k+', which '+(p.k===1?'lands':'land')+' low; give the error at the end of the chain, in millimetres, with its sign',
  f:(x,p)=>{ const n=wh(x); return n&&n>2*p.k&&n<=60?Q(n-2*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05eng8(Q(n-2*p.k),[['the low marks are counted as high, as in the worst case',n],['the low marks are left out, not taken off',n-p.k],['only the low marks are counted, as if the high ones cancelled',p.k],['one low mark is taken to cancel only itself',n-p.k-1]]); },
  ln:(x,p,r)=>{ const n=wh(x); return (n-p.k)+' × (+1) + '+p.k+' × (−1) = '+r; }});
/* pile-up: n links each within e can be out by n times e */
nl('5·eng8.worst',{cite:'the pile-up technique',mk:()=>({e:pick([Q(1),Q(1,2),Q(1,10),Q(2)])}),
  say:(p,x,nm)=>'a chain has '+nm+' links, each part placed from the one before and each within '+qs(p.e)+' mm of its mark, high or low; give the worst the last part can be out, in millimetres',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=99?qm(Q(n),p.e):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05eng8(qm(Q(n),p.e),[['the last part is taken to carry only its own error',p.e],['the errors are taken to cancel in pairs, leaving one at most',n%2?p.e:qm(Q(2),p.e)],['the first part, placed from the base, is left out of the count',qm(Q(n-1),p.e)],['the error is shared among the links, not added',qd(p.e,Q(n))]]); },
  ln:(x,p,r)=>'n · e = '+qs(x)+' × '+qs(p.e)+' = '+r});
sd('5·eng8.links','5·eng8','links in a chain',()=>pick([3,4,5,6,7,8,9,10,12]));
//@st
const V_r05eng8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pile-up: millimetres each link may be out to the worst at the end of a chain of n links */
T('5·eng8.chain','5·eng8','millimetres','millimetres','the pile-up technique',
  q=>{ const n=pk([3,4,5,5,6,8,10].filter(n=>qf(q.v)<=10&&nice(qm(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is how far each part of a chain may land high or low of its mark; '+p.n+' parts are each placed from the one before, so their errors add, each with its sign: find the worst the last part can be out, in millimetres',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r05eng8(qm(x,Q(p.n)),[[x,'the last part is taken to carry only its own error'],[qm(x,Q(p.n-1)),'the first part, placed from the base, is left out of the count'],[qd(x,Q(p.n)),'the error is shared among the parts, not added']]));
/* home-face: each place within e of its mark, taken from one home face; two neighbours differ by at most 2e */
T('5·eng8.neighbours','5·eng8','millimetres','millimetres','the home-face technique',
  q=>qf(q.v)<=10&&nice(qm(q.v,Q(2)))?{}:null,
  ()=>'that is how far each shelf may be from its place when every shelf is marked from the floor, the home face, high or low: find the most two neighbouring shelves can differ by, in millimetres',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V_r05eng8(qm(x,Q(2)),[[x,'one shelf’s own error is given, not the difference of two'],[qm(x,Q(5)),'the shelves are taken as marked each from the one below, a chain of five'],[qd(x,Q(2)),'the two errors are taken to split the gap between them']]));
/* self-locating: a rail's length to how far its free end slides as it warms, 0.1 mm for each 200 mm, in direct proportion */
T('5·eng8.grow','5·eng8','millimetres','millimetres','the self-locating technique',
  q=>qf(q.v)>=20&&qf(q.v)<=20000&&nice(qd(q.v,Q(2000)))?{}:null,
  ()=>'that is the length of a guide rail fixed at one end and left free to slide at the other; as it warms it grows in direct proportion to its length, 0.1 mm for every 200 mm: find how far the free end slides, in millimetres',
  (p,x)=>qd(x,Q(2000)),
  (p,x)=>V_r05eng8(qd(x,Q(2000)),[[qd(x,Q(200)),'the 0.1 is left out, as if 200 mm grew 1 mm'],[Q(1,10),'the 0.1 mm is taken for any length'],[qd(x,Q(4000)),'the growth is shared between the two ends, though one end is fixed']]));
/* one-member: a loom shaft's turns a minute to the milliseconds after the shed that a motion comes, by its cam's share of a turn */
T('5·eng8.cam','5·eng8','turns a minute','milliseconds','the one-member technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<10||qf(q.v)>6000) return null; const m=pk([['the shuttle',Q(1,4)],['the beat',Q(1,2)],['the draw',Q(3,4)]].filter(m=>nice(qd(qm(m[1],Q(60000)),q.v)))); return m?{s:m[0],k:m[1]}:null; },
  p=>'that is how fast a loom’s single shaft turns, one pick a turn, each motion worked by its own cam: the shed at 0, the shuttle at 1/4, the beat at 1/2 and the draw at 3/4 of a turn; find how long after the shed '+p.s+' comes, in milliseconds',
  (p,x)=>qd(qm(p.k,Q(60000)),x),
  (p,x)=>V_r05eng8(qd(qm(p.k,Q(60000)),x),[[qd(Q(60000),x),'a whole turn is used, not the cam’s share of it'],[qd(qm(p.k,Q(1000)),x),'the minute is taken as 1,000 milliseconds, not 60,000'],[qd(qm(qa(p.k,Q(-1,4)),Q(60000)),x),'the time from the motion before is given, not from the shed'],[qd(qm(p.k,Q(60)),x),'the seconds are not turned into milliseconds']]));
//@src
S('5·eng8.s_mark','5·eng8','millimetres','a mark made by hand',()=>{ const n=pk([1,1,2,3]), w=pk(WHO); return {v:Q(n),story:w+' marks heights on a wall at '+AT()+' with a short rule; each mark may land up to '+n+' mm high or low.'}; });
S('5·eng8.s_rail','5·eng8','millimetres','a guide rail',()=>{ const n=pk([200,400,600,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' measures a machine’s guide rail at '+AT()+': it is '+n.toLocaleString('en-US')+' mm long.'}; });
S('5·eng8.s_loom','5·eng8','turns a minute','a small loom',()=>{ const n=pk([60,90,120,150,180]), w=pk(WHO); return {v:Q(n),story:w+' times a small loom at '+AT()+': its shaft turns '+n+' times a minute.'}; });
