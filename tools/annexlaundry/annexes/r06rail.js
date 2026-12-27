/* 6·rail How Do You Sort Wagons and Cross Routes? (trains, rung 6). Techniques: clash-count, bridge, sorting-pass, bit-by-bit,
   pair-loading. Numbers only from the page: four routes, 4 choose 2 = 6 pairs; twelve routes at a full crossing; a train holds the
   flat crossing 2 minutes, 6 turning and 10 running west an hour, 12 + 20 = 32 of 60 minutes; eight wagons, places 0 to 7 in three
   bits, last bit 0 to side track 0; 40 wagons need six passes on two side tracks (2⁵ = 32 < 40 ≤ 64), three on four (16 < 40 ≤ 64).
   No link: pair-loading sets an order of loading pairs of matching weight, and the page's weights carry no unit or count to compute. */
//@nl
const W3_r06rail=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r06rail=g=>({f:(x,p)=>{ const o=g(x,p); return o&&o[0].p<=999&&W3_r06rail(o[0],o[1]).length===3?o[0]:null; },w:(x,p)=>{ const o=g(x,p); return o?W3_r06rail(o[0],o[1]):[]; }});
const LK_r06rail=(n,b)=>{ let k=0,t=1; while(t<n){ t*=b; k++; } return k; };
const SUP_r06rail=k=>String(k).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
/* clash-count: n routes make n choose 2 pairs */
nl('6·rail.pairs',Object.assign({cite:'the clash-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a junction has '+nm+' routes through it, and each pair of different routes is to be marked clear, split, merge or cross; give how many pairs there are to mark',
  ln:(x,p,r)=>{ const n=wh(x); return qs(x)+' choose 2 = '+n+' · '+(n-1)+' ÷ 2 = '+r; }},
  G_r06rail(x=>{ const n=wh(x); if(!(n>=3&&n<=44)) return null;
    return [Q(n*(n-1)/2),[['the routes are squared',n*n],['each pair is counted in both orders',n*(n-1)],['each route is taken to make one pair',n],['each route is paired with itself too',n*(n+1)/2]]]; })));
/* bit-by-bit: n wagons on d side tracks need the least k with dᵏ at least n */
nl('6·rail.passes',Object.assign({cite:'the bit-by-bit technique',mk:()=>({d:pick([2,2,3,4])}),
  say:(p,x,nm)=>'a train of '+nm+' wagons is sorted over a hump with '+p.d+' side tracks, one digit of each wagon’s place number in base '+p.d+' a pass; give the fewest passes that sort it',
  ln:(x,p,r)=>{ const k=+r; return p.d+SUP_r06rail(k-1)+' = '+Math.pow(p.d,k-1)+' < '+qs(x)+' ≤ '+Math.pow(p.d,k)+' = '+p.d+SUP_r06rail(k)+', so '+r; }},
  G_r06rail((x,p)=>{ const n=wh(x); if(!(n>=5&&n<=999)) return null; const k=LK_r06rail(n,p.d);
    return [Q(k),[['two side tracks are counted, whatever the yard has',p.d===2?null:LK_r06rail(n,2)],['each pass is taken to sort '+p.d+' more wagons, as if the side tracks multiplied, not raised to a power',Math.ceil(n/p.d)],['the power just below the count is taken',k-1],['one more pass is run to be safe',k+1],['the wagons are shared among the side tracks once',n%p.d===0?n/p.d:null]]]; })));
/* sorting-pass: of n wagons with places 0 to n − 1, those with last bit 0 go to side track 0 */
nl('6·rail.track0',Object.assign({cite:'the sorting-pass technique',mk:()=>({}),
  say:(p,x,nm)=>'a train of '+nm+' wagons has place numbers 0 up to one less than that, and a pass over the hump sends each wagon by the last bit of its place number in twos; give how many wagons go to side track 0',
  ln:(x,p,r)=>'the even places 0, 2, … below '+qs(x)+': '+r},
  G_r06rail(x=>{ const n=wh(x); if(!(n>=5&&n<=999)) return null; const r=Math.ceil(n/2);
    let mid=0; for(let i=0;i<n;i++) if(((i>>1)&1)===0) mid++;
    return [Q(r),[['the places are counted from 1, so the front wagon goes with the 1s',n%2?Math.floor(n/2):null],['the front wagon, place 0, is not counted as having a 0',n%2?null:r-1],['a place as large as the count of wagons is counted too',n%2?null:r+1],['the whole train is sent to one side track',n],['the middle bit is read instead of the last',mid],['the left bit is read instead of the last',Math.pow(2,(n-1).toString(2).length-1)]]]; })));
sd('6·rail.counts','6·rail','routes and wagons',()=>pick([pick([4,12,6]),pick([8,40,16,24,30,50,100])]));
//@st
const E_r06rail=(a,b)=>a.p===b.p&&a.q===b.q;
const V3_r06rail=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||!nice(v)||E_r06rail(v,r)||o.some(z=>E_r06rail(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* bridge: minutes one train holds a flat crossing to the minutes of an hour it is held */
T('6·rail.held','6·rail','minutes','minutes','the bridge technique',
  (q,c)=>{ if(!nice(q.v)||!(qf(q.v)>0)) return null; const m=pk([[6,10],[4,8],[3,5],[2,6],[5,5],[6,4],[8,10]].filter(([t,w])=>qf(q.v)*(t+w)<=60)); return m?{t:m[0],w:m[1]}:null; },
  p=>'that is how long each train holds a flat crossing as it passes; in one hour '+p.t+' trains cut across onto the branch and '+p.w+' run along the track they cross, and while one holds it no other can use it: find the minutes of the hour the crossing is held',
  (p,x)=>qm(x,Q(p.t+p.w)),
  (p,x)=>V3_r06rail(qm(x,Q(p.t+p.w)),[[qm(x,Q(p.t)),'only the trains that turn are counted'],[qm(x,Q(p.w)),'only the trains on the crossed track are counted'],[qa(x,Q(p.t+p.w)),'the trains are added to the minutes, not multiplied'],[qm(x,Q(p.t*p.w)),'the two counts of trains are multiplied']]));
/* bridge: minutes of the hour a crossing is held to the share of the hour, in percent */
T('6·rail.busy','6·rail','minutes','percent','the bridge technique',
  (q,c)=>{ if(!nice(q.v)||!(qf(q.v)>0)||qf(q.v)>=60) return null; return nice(qm(q.v,Q(5,3)))?{}:null; },
  ()=>'that is how many minutes of one hour a flat crossing is held by trains, the time a bridge would give back to the trains that wait: find the share of the hour it is held, in percent',
  (p,x)=>qm(x,Q(5,3)),
  (p,x)=>V3_r06rail(qm(x,Q(5,3)),[[x,'the minutes are taken as the percent'],[qm(x,Q(3,5)),'the minutes are multiplied by 60 and divided by 100'],[qm(qa(Q(60),qn(x)),Q(5,3)),'the share of the hour it is free is given']]));
//@src
S('6·rail.s_hold','6·rail','minutes','a train over a flat crossing',()=>{ const n=pk([1,2,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' times a train over a flat crossing at '+AT()+': it holds the crossing '+n+(n===1?' minute.':' minutes.')}; });
