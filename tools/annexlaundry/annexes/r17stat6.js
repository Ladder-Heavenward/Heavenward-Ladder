/* 17·stat6 How Many Are There When You Can Only See Some? (statistics, rung 17). Techniques: crowd-grid, square-sample, seen-width,
   unseen-kinds. Numbers only from the page: set densities of about 1, 2 and 4 people a square metre for loose, solid and packed
   crowds (cells of 100 m²); squares of 0.25 m², four to the square metre, counts scaled by the mean per square (16 in 8 squares,
   8 a square metre, 4,000 in 500 m²); squared spread over mean near 1 scattered, well above 1 clumped (4.25 over 2); the seen width
   each side is the mean distance (380 m over 12 deer), area searched twice the seen width times the line's length (3 km);
   chance the next find is new = kinds found once over finds (6 in 60); a kind now seen once = 2 × kinds seen twice over finds.
   Line lengths, seen widths and counts beyond these are cases. All linked. */
//@nl
const W_r17stat6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* square-sample: counts in n squares of a quarter square metre to a count per square metre */
nl('17·stat6.persq',{cite:'the square-sample technique',mk:()=>({n:pick([4,5,6,8,10,12])}),
  say:(p,x,nm)=>p.n+' squares of a quarter of a square metre each, placed by a draw that cannot see the snails, hold '+nm+' snails in all; give the snails per square metre',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=200?qd(qm(x,Q(4)),Q(p.n)):null; },
  w:(x,p)=>W_r17stat6(qd(qm(x,Q(4)),Q(p.n)),[['the mean per square is given, not per square metre',qd(x,Q(p.n))],['the count is scaled up but not shared over the squares',qm(x,Q(4))],['the mean is divided by four instead of multiplied',qd(x,Q(4*p.n))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' × 4 = '+r});
/* square-sample: squared spread over mean, near 1 scattered, well above 1 clumped */
nl('17·stat6.clump',{cite:'the square-sample technique',mk:()=>({m:pick([Q(2),Q(3),Q(4),Q(3,2),Q(5,2),Q(5)])}),
  say:(p,x,nm)=>'counts of snails in squares placed at random have a mean of '+qs(p.m)+' a square and a squared spread of '+nm+'; give the squared spread over the mean, near 1 for things scattered on their own and well above 1 for clumps',
  f:(x,p)=>qpos(x)&&qlt(x,Q(60))?qd(x,p.m):null,
  w:(x,p)=>W_r17stat6(qd(x,p.m),[['the mean is put over the squared spread',qd(p.m,x)],['the mean is taken off, not divided into it',qsub(x,p.m)],['the mean is squared too',qd(x,qm(p.m,p.m))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.m)+' = '+r});
/* seen-width: n sightings, the seen width each side is the mean distance from the line */
nl('17·stat6.width',{cite:'the seen-width technique',mk:()=>({n:pick([5,6,8,10,12])}),
  say:(p,x,nm)=>'a walker sees '+p.n+' deer from a straight line, at distances from it that add to '+nm+' m, with a sighting chance falling as e to the minus distance over a reach; give the seen width each side, in metres',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1000))&&qlt(Q(p.n),x)?qd(x,Q(p.n)):null,
  w:(x,p)=>W_r17stat6(qd(x,Q(p.n)),[['both sides are counted in the width',qd(qm(x,Q(2)),Q(p.n))],['the distances are added and not shared',x],['one deer fewer is counted',qd(x,Q(p.n-1))]]),
  ln:(x,p,r)=>'mean distance = '+qs(x)+' ÷ '+p.n+' = '+r});
/* seen-width: animals seen to animals per hectare, over twice the seen width times the line's length */
nl('17·stat6.perha',{cite:'the seen-width technique',mk:()=>pick([{w:25,L:2,A:10},{w:50,L:1,A:10},{w:25,L:4,A:20},{w:30,L:2,A:12},{w:20,L:3,A:12},{w:40,L:1,A:8},{w:30,L:1,A:6}]),
  say:(p,x,nm)=>nm+' deer are seen along a line '+p.L+' km long, with a seen width of '+p.w+' m each side; give the deer per hectare, a hectare being 10,000 square metres',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=120?qd(x,Q(p.A)):null; },
  w:(x,p)=>W_r17stat6(qd(x,Q(p.A)),[['the seen width is counted on one side only',qd(x,Q(p.A,2))],['the seen width is doubled twice',qd(x,Q(2*p.A))],['the area is not turned into hectares, kilometres taken as metres',qd(x,Q(p.A*10))]]),
  ln:(x,p,r)=>'2 × '+p.w+' m × '+(p.L*1000).toLocaleString('en-US')+' m = '+p.A+' ha; '+qs(x)+' ÷ '+p.A+' = '+r});
/* unseen-kinds: the chance the next find is a new kind, kinds found once over finds */
nl('17·stat6.newkind',{cite:'the unseen-kinds technique',mk:()=>({n:pick([20,24,30,36,40,48,60])}),
  say:(p,x,nm)=>'a feeder log holds '+p.n+' visits, and '+nm+' kind'+(qe(x,Q(1))?' was':'s were')+' seen exactly once; give the chance the next visit is by a kind not on the list',
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&k<p.n/2?Q(k,p.n):null; },
  w:(x,p)=>{ const k=wh(x); return W_r17stat6(Q(k,p.n),[['the chance of a known kind is given',Q(p.n-k,p.n)],['only one new kind is allowed for',Q(1,p.n)],['the odds are given, not the chance',Q(k,p.n-k)],['the visits by the once-seen kinds are doubled',Q(2*k,p.n)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* unseen-kinds: the chance the next find is a kind now seen once, 2 × kinds seen twice over finds */
nl('17·stat6.oncekind',{cite:'the unseen-kinds technique',mk:()=>({n:pick([20,24,30,36,40,48,60])}),
  say:(p,x,nm)=>'a feeder log holds '+p.n+' visits, and '+nm+' kind'+(qe(x,Q(1))?' was':'s were')+' seen exactly twice; give the chance the next visit is by a kind now seen once',
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&2*k<p.n/2?Q(2*k,p.n):null; },
  w:(x,p)=>{ const k=wh(x); return W_r17stat6(Q(2*k,p.n),[['the kinds seen twice are counted once each, not twice',Q(k,p.n)],['their visits are counted three times',Q(3*k,p.n)],['the chance of anything else is given',Q(p.n-2*k,p.n)]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' ÷ '+p.n+' = '+r});
sd('17·stat6.counts','17·stat6','snails, sightings, distances and kinds',()=>pick([pick([1,2,3,4,5,6,8]),pick([12,16,20,24]),pick([100,120,150,200,240,380])]));
//@st
const pos_r17stat6=a=>!!a&&a.p>0&&a.q>=1;
const OK_r17stat6=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r17stat6=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17stat6(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const Z_r17stat6=v=>v&&v.q===1&&v.p>=1&&v.p<=99999;
/* crowd-grid: square metres of a crowd of one look to people, by the set density for that look */
T('17·stat6.crowd','17·stat6','square metres','people','the crowd-grid technique',
  q=>{ const C=pk([['loose, with room to walk between',1],['solid, shoulder to shoulder in places',2],['packed tight',4]].filter(([l,d])=>Z_r17stat6(q.v)&&qf(q.v)>=100&&Z_r17stat6(qm(q.v,Q(d)))&&qf(q.v)*4<=99999)); return C?{l:C[0],d:C[1]}:null; },
  p=>'that is the area of the cells of a crowd photographed from above that look '+p.l+', and the set density for that look is about '+p.d+' '+(p.d===1?'person':'people')+' a square metre: find the people in them',
  (p,x)=>qm(x,Q(p.d)),
  (p,x)=>V_r17stat6(qm(x,Q(p.d)),'people',[[x,'one person a square metre is used for every look'],[qm(x,Q(2)),'the density for a solid crowd is used'],[qm(x,Q(4)),'the density for a packed crowd is used'],[p.d>1?qd(x,Q(p.d)):null,'the area is divided by the density'],[qm(x,Q(p.d,2)),'every cell is counted as half, as if all were cut by an edge']]));
/* seen-width: the mean distance of sightings from a walked line, the seen width each side, to the area searched */
T('17·stat6.strip','17·stat6','metres','square metres','the seen-width technique',
  (q,c)=>{ const L=pk([200,250,400,500,800,1000].filter(L=>pos_r17stat6(q.v)&&qf(q.v)>=2&&qf(q.v)<=200&&Z_r17stat6(qm(q.v,Q(2*L)))&&OK_r17stat6(qm(q.v,Q(2*L)),'square metres'))); return L?{L}:null; },
  p=>'that is the mean distance from a walked line of the deer seen from it, and with a sighting chance that falls as e to the minus distance over a reach it is also the seen width each side; the line is '+p.L+' m long: find the area searched, in square metres',
  (p,x)=>qm(x,Q(2*p.L)),
  (p,x)=>V_r17stat6(qm(x,Q(2*p.L)),'square metres',[[qm(x,Q(p.L)),'the seen width is counted on one side only'],[qm(x,Q(4*p.L)),'the seen width is taken as both sides and then doubled again'],[qm(qm(x,Q(2)),qm(x,Q(2))),'the strip is taken as a square twice the seen width across']]));
//@src
S('17·stat6.s_square','17·stat6','square metres','a crowded town square',()=>{ const n=pk([500,800,1000,1200,1500,2000,2500]), w=pk(WHO); return {v:Q(n),story:w+' photographs a fair from a high window at '+AT()+' and marks out the crowded part: '+n.toLocaleString('en-US')+' square metres.'}; });
S('17·stat6.s_deer','17·stat6','metres','the mean distance of sightings',()=>{ const n=pk([10,15,20,25,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' walks a straight line through a wood near '+AT()+' noting deer and their distances from the line: the mean distance is '+n+' m.'}; });
