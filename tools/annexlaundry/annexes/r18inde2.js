/* 18·inde2 Can a Computer Improve a Layout by Swapping Departments? (industrial engineering, rung 18). Techniques: centre, swap-search,
   placing, aisle, module. Numbers only from the page: a department's centre is the area-weighted average of its rectangles' centres
   ((800 · 20 + 400 · 10)/1200); aisle distance = run across + run along (|50 − 10| + |10 − 30| = 60, straight 44.7); cost = loads ×
   aisle distance; five departments give ten swaps a round and 5! = 120 placings; the bound sets loads, most first, against site
   distances, least first; aisle = turning radius + 0.45 m axle to fork face + 1.2 m pallet + 0.2 m clearance (2.0 gives 3.85);
   beam = pallets × 0.8 m + a 75 mm gap each side of each (3 gives 2.7 m); module = aisle + two racks 1.2 m + two half gaps 0.1 m;
   staging lane: four pallets across, 1.3 m a row (33 need nine rows, 11.7 m). Coordinates, loads and radii other than the page's are cases. */
//@nl
const W_r18inde2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* centre: two rectangles, k equal squares centred at x = a and one centred at x = b: the area-weighted average */
nl('18·inde2.centre',{cite:'the centre technique',mk:()=>pick([{a:30,b:10},{a:10,b:40},{a:50,b:20},{a:20,b:50}]),
  say:(p,x,nm)=>'a department’s floor is two rectangles, one of '+nm+' bays 20 m square centred at x = '+p.a+' and the other of one such bay centred at x = '+p.b+'; give the x coordinate of the department’s centre, in metres',
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&k<=11?Q(p.a*k+p.b,k+1):null; },
  w:(x,p)=>{ const k=x.p; return W_r18inde2(Q(p.a*k+p.b,k+1),[['the two centres are averaged without weights',Q(p.a+p.b,2)],['the weights are put on the wrong centres',Q(p.a+p.b*k,k+1)],['the weighted sum is not divided by the total area',Q(p.a*k+p.b)],['the larger rectangle’s centre is taken',Q(p.a)]]); },
  ln:(x,p,r)=>'('+qs(x)+' × '+p.a+' + 1 × '+p.b+') ÷ ('+qs(x)+' + 1) = '+r});
/* centre: a pair's daily cost, loads times the aisle distance between centres */
nl('18·inde2.cost',{cite:'the centre technique',mk:()=>pick([{A:[1,2],B:[4,6],s:5},{A:[2,1],B:[8,9],s:10},{A:[0,3],B:[4,0],s:5},{A:[3,3],B:[9,11],s:10}]),
  say:(p,x,nm)=>'a fork truck carries '+nm+' loads a day between two work cells centred at ('+p.A.join(', ')+') and ('+p.B.join(', ')+'), in metres, along aisles at right angles; give the pair’s cost, in load-metres a day',
  f:(x,p)=>{ const n=wh(x), d=Math.abs(p.A[0]-p.B[0])+Math.abs(p.A[1]-p.B[1]); return n&&n>=1&&n*d<=999?Q(n*d):null; },
  w:(x,p)=>{ const d=Math.abs(p.A[0]-p.B[0])+Math.abs(p.A[1]-p.B[1]), a=Math.abs(p.A[0]-p.B[0]); return W_r18inde2(Q(x.p*d),[['the straight distance through the walls is used',Q(x.p*p.s)],['only the run across is counted',Q(x.p*a)],['the loads are added to the distance',Q(x.p+d)]]); },
  ln:(x,p,r)=>{ const a=Math.abs(p.A[0]-p.B[0]), b=Math.abs(p.A[1]-p.B[1]); return qs(x)+' × ('+a+' + '+b+') = '+r; }});
/* swap-search: n departments give n(n − 1)/2 swaps of two to try each round */
nl('18·inde2.swaps',{cite:'the swap-search technique',mk:()=>({}),
  say:(p,x,nm)=>'a program improving a layout of '+nm+' departments tries every swap of two departments in each round; give how many swaps a round it tries',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=40?Q(n*(n-1)/2):null; },
  w:x=>{ const n=x.p; return W_r18inde2(Q(n*(n-1)/2),[['each swap is counted twice, once from each department',Q(n*(n-1))],['each department is swapped only with the next',Q(n-1)],['every ordered pair, a department with itself too, is counted',Q(n*n)]]); },
  ln:(x,p,r)=>qs(x)+' × ('+qs(x)+' − 1) ÷ 2 = '+r});
/* placing: n departments in n sites can be placed in n! ways */
nl('18·inde2.placings',{cite:'the placing technique',mk:()=>({}),
  say:(p,x,nm)=>'one department is to go in each of '+nm+' sites, '+nm+' departments in all; give how many placings there are to try',
  f:x=>{ const n=wh(x); if(!n||n<3||n>6) return null; let f=1; for(let i=2;i<=n;i++) f*=i; return Q(f); },
  w:x=>{ const n=x.p; let f=1; for(let i=2;i<=n;i++) f*=i; return W_r18inde2(Q(f),[['the count is squared',Q(n*n)],['only the swaps of two are counted',Q(n*(n-1)/2)],['two choices are taken for each department',Q(Math.pow(2,n))],['the last department is given a free choice too',Q(f*n)]]); },
  ln:(x,p,r)=>{ const n=wh(x), a=[]; for(let i=n;i>=1;i--) a.push(i); return a.join(' × ')+' = '+r; }});
/* placing: the lower bound, loads most first against site distances least first */
nl('18·inde2.bound',{cite:'the placing technique',mk:()=>pick([{g:25,d1:20,d2:40},{g:10,d1:20,d2:40},{g:5,d1:10,d2:30},{g:10,d1:10,d2:20}]),
  say:(p,x,nm)=>'two loaded pairs carry '+nm+' and '+p.g+' loads a day, and the two site distances free for them are '+p.d1+' m and '+p.d2+' m; give the least cost any placing can have, in load-metres a day',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.g&&n*p.d1+p.g*p.d2<=999?Q(n*p.d1+p.g*p.d2):null; },
  w:(x,p)=>W_r18inde2(Q(x.p*p.d1+p.g*p.d2),[['the larger load is put on the longer distance',Q(x.p*p.d2+p.g*p.d1)],['both loads are put on the shorter distance',Q((x.p+p.g)*p.d1)],['only the larger load is counted',Q(x.p*p.d1)]]),
  ln:(x,p,r)=>qs(x)+' × '+p.d1+' + '+p.g+' × '+p.d2+' = '+r});
sd('18·inde2.counts','18·inde2','departments, bays and loads',()=>pick([pick([3,4,5,6]),pick([1,2,3,4,5]),pick([25,30,40,12,15])]));
//@st
const OK_r18inde2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return true; };
const V_r18inde2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18inde2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* aisle: a fork truck's turning radius in metres to the aisle it needs in centimetres, radius + 0.45 m to the fork face + the load + 0.2 m */
T('18·inde2.aisle','18·inde2','metres','centimetres','the aisle technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<1||qf(q.v)>4||!nice(qm(q.v,Q(100)))) return null; const L=pk([120,100,80]); return {L}; },
  p=>'that is the turning radius of a counterbalance fork truck, swept by its outermost rear corner; to turn square into a rack it also needs 45 cm from its turning point to the fork face, the load’s length of '+p.L+' cm and 20 cm of clearance: find the width of the aisle, in centimetres',
  (p,x)=>qa(qm(x,Q(100)),Q(p.L+65)),
  (p,x)=>V_r18inde2(qa(qm(x,Q(100)),Q(p.L+65)),'centimetres',[[qa(qm(x,Q(100)),Q(65)),'the load’s length is left out'],[qa(qm(x,Q(100)),Q(p.L+45)),'the clearance is left out'],[qa(qm(x,Q(200)),Q(p.L+65)),'the radius is taken twice, as a diameter'],[qa(x,Q(p.L+65)),'the metres are not turned into centimetres']]));
/* module: an aisle's width to the module across the store, aisle + two racks 120 cm deep + two half gaps of 10 cm */
T('18·inde2.module','18·inde2','centimetres','centimetres','the module technique',
  (q,c)=>q.v.p>0&&qf(q.v)>=150&&qf(q.v)<=600&&nice(qa(q.v,Q(260)))?{}:null,
  p=>'that is the width of an aisle between pallet racks 120 cm deep that stand back to back in pairs, with a gap of 20 cm between pairs; a module is one aisle, the two racks it serves and half a gap beyond each: find the module’s width, in centimetres',
  (p,x)=>qa(x,Q(260)),
  (p,x)=>V_r18inde2(qa(x,Q(260)),'centimetres',[[qa(x,Q(120)),'only one rack is counted'],[qa(x,Q(240)),'the gaps are left out'],[qa(x,Q(280)),'a whole gap is taken each side'],[qa(x,Q(180)),'the pallet’s 80 cm width is taken for the rack depth']]),{par:1});
/* module: pallets stored three to a bay along one level of a rack row to the row's length, each bay 3 × 0.8 m + 4 gaps of 75 mm */
T('18·inde2.beam','18·inde2','pallets','metres','the module technique',
  (q,c)=>q.v.q===1&&q.v.p>=3&&q.v.p<=300&&q.v.p%3===0&&OK_r18inde2(Q(9*q.v.p,10),'metres')?{}:null,
  p=>'those pallets, each 0.8 m wide, stand three to a bay along one level of a rack row; each bay’s beam holds its three with a gap of 75 mm at each side, between pallets and next to the uprights: find the row’s length in beams, in metres',
  (p,x)=>Q(9*x.p,10),
  (p,x)=>V_r18inde2(Q(9*x.p,10),'metres',[[Q(4*x.p,5),'the gaps are left out'],[Q(7*x.p,8),'one gap a bay too few is counted'],[Q(13*x.p,10),'the pallet’s 1.2 m depth is used for its width'],[Q(27*x.p,10),'each pallet is given a whole bay’s beam']]));
/* module: a trailer's pallets to the depth of its staging lane, four across and 1.3 m a row */
T('18·inde2.lane','18·inde2','pallets','metres','the module technique',
  (q,c)=>q.v.q===1&&q.v.p>=5&&q.v.p<=60?{}:null,
  p=>'those pallets are one trailer’s load, waiting on the floor in a lane behind its door; four fit across the door spacing, and with 10 cm gaps each row takes 1.3 m: find the lane’s depth, in metres',
  (p,x)=>Q(13*Math.ceil(x.p/4),10),
  (p,x)=>V_r18inde2(Q(13*Math.ceil(x.p/4),10),'metres',[[qm(Q(x.p,4),Q(13,10)),'the rows are not rounded up to whole rows'],[Q(9*Math.ceil(x.p/4),10),'the pallet’s width with its gap, 0.9 m, is used for a row'],[Q(12*Math.ceil(x.p/4),10),'the gaps are left out'],[Q(13*Math.ceil(x.p/3),10),'three across, as in the trailer, are taken']]));
//@src
S('18·inde2.s_truck','18·inde2','metres','a fork truck’s turning radius',()=>{ const n=pk([[16,10],[18,10],[20,10],[22,10],[24,10],[25,10]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' reads a fork truck’s sheet at '+AT()+': its turning radius is '+(n[0]/n[1])+' m.'}; });
S('18·inde2.s_trailer','18·inde2','pallets','a trailer’s load',()=>{ const n=pk([22,24,26,30,33]), w=pk(WHO); return {v:Q(n),story:w+' books a trailer load at '+AT()+': '+n+' pallets.'}; });
