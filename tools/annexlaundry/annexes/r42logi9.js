/* 42·logi9 How Good Is a Quick Tour? (logistics). Techniques: tree-walk, tree-and-pairing, insertion, sweep, worse-move, aisle-rule,
   batching, served-streets, cousin-tour. Numbers only from the page: tree 13.22 km, tour 17.22 at most twice the tree and so about
   1.3 times the best; odd dots A, D paired by AD 4, tour at most 3/2 the best; insertion adds d(i, k) + d(k, j) − d(i, j), 3 + 4 − 5
   = 2; four aisles 10 m long and 5 m apart, items at 2, 8, 3 and 9 m, in-and-out 4 + 16 + 18 + 2 · 15 = 68 m; orders of 120 and
   140 m alone and 170 m together, saving 90 m at a metre a second against 7 items sorted at 10 seconds; streets 7 km, tree AC 3,
   pairing 2 + 5, tour 17; four odd dots have three pairings. Other lengths, depths, walks and van loads are made-up cases.
   No link: the worse-move technique accepts a longer tour with chance e^(−Δ/T), not exact; the cousin-tour technique ends in an
   assignment and a tree of empty runs, choices rather than one amount. */
//@nl
const W_r42logi9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r42logi9=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* tree-walk: the tree is a floor, so a tour of length L over a tree of length T is at most L ÷ T times the best */
const C_r42logi9ra=(x,p)=>[['the ratio is turned upside down',qd(Q(p.t),x)],['the tour is measured against twice the tree',qd(x,Q(2*p.t))],['the tree is taken off the tour, not divided into it',qa(x,Q(-p.t))]];
nl('42·logi9.ratio',{cite:'the tree-walk technique',mk:()=>({t:pick([4,5,6,8,10,12])}),
  say:(p,x,nm)=>'a quick tour of '+nm+' km is built round a cheapest tree of '+p.t+' km through the same stops; give the most it can be, as a multiple of the best tour, known without finding the best',
  f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)||x.p<=p.t*x.q||x.p>2*p.t*x.q) return null; const r=G_r42logi9(qd(x,Q(p.t))); return r&&W_r42logi9(r,C_r42logi9ra(x,p)).length===3?r:null; },
  w:(x,p)=>W_r42logi9(qd(x,Q(p.t)),C_r42logi9ra(x,p)),
  ln:(x,p,r)=>'best ≥ tree, so tour ÷ best ≤ '+qs(x)+' ÷ '+p.t+' = '+r});
/* tree-and-pairing: the ways to pair 2m odd dots, (2m − 1) · (2m − 3) · … · 1 */
const P_r42logi9=n=>{ let v=1; for(let k=n-1;k>1;k-=2) v*=k; return v; };
const C_r42logi9pa=n=>[['the pairs in one pairing are counted, not the pairings',n/2],['only the first dot’s choice of partner is counted',n-1],['the partners are chosen as if order counted, pair by pair',P_r42logi9(n)*(n/2)],['every pair of odd dots is counted',n*(n-1)/2],['each odd dot is joined to every other, both ways',n*(n-1)],['the odd dots are put in every order',n<=6?FA_r42logi9[n]:null]];
const FA_r42logi9=[1,1,2,6,24,120,720];
nl('42·logi9.pairs',{cite:'the tree-and-pairing technique',mk:()=>({}),
  say:(p,x,nm)=>'a cheapest tree has '+nm+' odd dots, to be paired by shortest drives; give how many pairings must be tried to find the cheapest',
  f:x=>{ const n=wh(x); if(n===null||n<4||n>10||n%2) return null; const r=Q(P_r42logi9(n)); return W_r42logi9(r,C_r42logi9pa(n)).length===3?r:null; },
  w:x=>W_r42logi9(Q(P_r42logi9(wh(x))),C_r42logi9pa(wh(x))),
  ln:(x,p,r)=>{ const n=wh(x), f=[]; for(let k=n-1;k>=1;k-=2) f.push(k); return f.join(' · ')+' = '+r; }});
/* sweep: stops of one load each, taken in order of angle, fill vans of room c */
nl('42·logi9.vans',{cite:'the sweep technique',mk:()=>({c:pick([4,5,6,8,10,12])}),
  say:(p,x,nm)=>'a ray turning round a depot meets '+nm+' stops, each one load, and gives them in that order to vans holding '+p.c+' loads, starting the next van when the next stop would overfill one; give how many vans it uses',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<=p.c||n>999||n%p.c===0) return null; const r=Q(Math.ceil(n/p.c)); return W_r42logi9(r,[['the last part load is left out',Math.floor(n/p.c)],['each van is given one stop',n],['the room of a van is taken as the count of vans',p.c],['one more van is started at the end',Math.ceil(n/p.c)+1]]).length===3?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r42logi9(Q(Math.ceil(n/p.c)),[['the last part load is left out',Math.floor(n/p.c)],['each van is given one stop',n],['the room of a van is taken as the count of vans',p.c],['one more van is started at the end',Math.ceil(n/p.c)+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.c+' rounded up = '+r});
sd('42·logi9.counts','42·logi9','counts of odd dots, stops and tour lengths',()=>pick([pick([4,6,8,10]),pick([7,9,11,13,17,23,25]),pick([Q(15),Q(18),Q(20),Q(21)])]));
//@st
const D_r42logi9=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r42logi9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!D_r42logi9(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* tree-walk: the cheapest tree's length to the most the skipped walk round it can be, twice the tree */
T('42·logi9.twice','42·logi9','kilometres','kilometres','the tree-walk technique',
  q=>D_r42logi9(qm(q.v,Q(2)))&&D_r42logi9(qm(q.v,Q(3,2)))&&qf(q.v)<=400?{}:null,
  ()=>'that is the length of the cheapest tree through a depot and its stops, every distance obeying the triangle inequality; walking round the tree uses each link twice, and skipping every repeat never lengthens the walk: find the most the tour can be, in kilometres',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V_r42logi9(qm(x,Q(2)),[[x,'the tree is taken as the tour'],[qm(x,Q(3,2)),'the tree-and-pairing promise is used'],[qm(x,Q(4)),'each link is counted twice each way']]));
/* tree-and-pairing: the best tour's length to the most the tree-and-pairing tour can be, one and a half times */
T('42·logi9.promise','42·logi9','kilometres','kilometres','the tree-and-pairing technique',
  q=>D_r42logi9(qm(q.v,Q(3,2)))&&D_r42logi9(qm(q.v,Q(1,2)))&&qf(q.v)<=400?{}:null,
  ()=>'that is the length of the best tour through a depot’s stops, every distance obeying the triangle inequality; the cheapest tree is no longer than it, and the cheapest pairing of the tree’s odd dots is at most half of it: find the most the tour from the tree and the pairing can be, in kilometres',
  (p,x)=>qm(x,Q(3,2)),
  (p,x)=>V_r42logi9(qm(x,Q(3,2)),[[qm(x,Q(2)),'the tree-walk promise, twice, is used'],[qm(x,Q(1,2)),'the pairing’s bound is given alone'],[x,'the tour is taken to be the best']]));
/* tree-and-pairing: the closed tour of the tree and the pairing, with no repeat to skip, is their sum */
T('42·logi9.sum','42·logi9','kilometres','kilometres','the tree-and-pairing technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>400) return null; const k=pk([2,3,4,5,6].filter(k=>D_r42logi9(qa(q.v,Q(k)))&&D_r42logi9(qa(q.v,Q(2*k))))); return k?{k}:null; },
  p=>'that is the length of the cheapest tree through a depot and its stops, and only two of its dots have an odd count of links, joined directly by a drive of '+p.k+' km; with every dot even the links make one closed tour with no repeat to skip: find its length in kilometres',
  (p,x)=>qa(x,Q(p.k)),
  (p,x)=>V_r42logi9(qa(x,Q(p.k)),[[qm(x,Q(2)),'every link of the tree is walked twice, as in the tree walk'],[qa(x,Q(2*p.k)),'the pairing link is counted twice'],[qa(qm(x,Q(2)),Q(p.k)),'the tree is walked twice and the pairing added too']]),{par:1});
/* insertion: the link a new stop replaces to what inserting it adds, d(i, k) + d(k, j) − d(i, j) */
const I_r42logi9=[[3,5],[5,4],[4,3],[2,3],[6,8],[5,12],[7,9]];
T('42·logi9.insert','42·logi9','kilometres','kilometres','the insertion technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const d=qf(q.v); const e=pk(I_r42logi9.filter(([a,b])=>d<a+b&&a<=b+d&&b<=a+d&&D_r42logi9(qa(Q(a+b),qn(q.v)))&&V_r42logi9(qa(Q(a+b),qn(q.v)),[[Q(a+b),''],[qa(Q(a+b),q.v),''],[Q(Math.abs(a-b)),''],[q.v,'']]).length===3)); return e?{a:e[0],b:e[1]}:null; },
  p=>'that is the distance between two neighbouring stops on a round; a new stop is '+p.a+' km from the first and '+p.b+' km from the second, and putting it between them replaces their link by the two legs through it: find what the insertion adds to the round, in kilometres',
  (p,x)=>qa(Q(p.a+p.b),qn(x)),
  (p,x)=>V_r42logi9(qa(Q(p.a+p.b),qn(x)),[[Q(p.a+p.b),'the link replaced is not taken off'],[qa(Q(p.a+p.b),x),'the link replaced is added, not taken off'],[Q(Math.abs(p.a-p.b)),'one leg is taken from the other'],[x,'the old link’s length is given']]),{par:1});
/* aisle-rule: the front cross aisle's run to the walk by the in-and-out rule, 2x + 2 Σ depths */
const A_r42logi9=[[2,8,9],[3,5],[4,6,7],[1,9],[2,2,5,8],[6,4]];
T('42·logi9.aisles','42·logi9','metres','metres','the aisle-rule technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>300) return null; const e=pk(A_r42logi9.filter(L=>{ const s=L.reduce((a,b)=>a+b,0), r=qa(qm(q.v,Q(2)),Q(2*s)); return D_r42logi9(r)&&V_r42logi9(r,[[qa(q.v,Q(2*s)),''],[qa(qm(q.v,Q(2)),Q(s)),''],[qa(qm(q.v,Q(2)),Q(20*L.length)),'']]).length===3; })); return e?{L:e}:null; },
  p=>'that is the distance along the front cross aisle from aisle 1 to the farthest aisle with an item; the picker starts and ends at the front of aisle 1, and the farthest items lie '+p.L.join(', ').replace(/, (\d+)$/,' and $1')+' metres into their '+p.L.length+' aisles, each aisle 10 m long; by the in-and-out rule each is entered from the front as far as its farthest item and left the same way: find the whole walk in metres',
  (p,x)=>qa(qm(x,Q(2)),Q(2*p.L.reduce((a,b)=>a+b,0))),
  (p,x)=>{ const s=p.L.reduce((a,b)=>a+b,0); return V_r42logi9(qa(qm(x,Q(2)),Q(2*s)),[[qa(x,Q(2*s)),'the cross aisle is walked one way only'],[qa(qm(x,Q(2)),Q(s)),'each aisle is walked in but not back out'],[qa(qm(x,Q(2)),Q(20*p.L.length)),'every aisle is walked to its far end and back, as if the items lay at the back']]); },{par:1});
/* batching: the joint walk of two orders to the walk saved, the two walks alone less the joint walk */
const B_r42logi9=[[120,140],[80,100],[150,90],[200,160],[60,70],[110,130]];
T('42·logi9.saved','42·logi9','metres','metres','the batching technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const d=qf(q.v); const e=pk(B_r42logi9.filter(([a,b])=>d>=Math.max(a,b)&&d<a+b&&D_r42logi9(qa(Q(a+b),qn(q.v)))&&V_r42logi9(qa(Q(a+b),qn(q.v)),[[Q(a+b),''],[qa(q.v,Q(-Math.max(a,b))),''],[qa(q.v,Q(-Math.min(a,b))),'']]).length===3)); return e?{a:e[0],b:e[1]}:null; },
  p=>'that is the walk to pick two small orders together in one round; alone the first needs '+p.a+' m and the second '+p.b+' m: find the walk saved by joining them, in metres',
  (p,x)=>qa(Q(p.a+p.b),qn(x)),
  (p,x)=>V_r42logi9(qa(Q(p.a+p.b),qn(x)),[[Q(p.a+p.b),'the joint walk is not taken off'],[qa(x,Q(-Math.max(p.a,p.b))),'the joint walk is compared with the longer order alone'],[qa(x,Q(-Math.min(p.a,p.b))),'the joint walk is compared with the shorter order alone']]),{par:1});
/* batching: the walk saved, at a metre a second, to the seconds gained once the joint walk's items are sorted at 10 s each */
T('42·logi9.gain','42·logi9','metres','seconds','the batching technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<20||q.v.p>900) return null; const n=pk([1,2,3,4,5,6,7,8].filter(n=>q.v.p>10*n&&V_r42logi9(Q(q.v.p-10*n),[[Q(q.v.p+10*n),''],[Q(q.v.p),''],[Q(q.v.p-n),'']]).length===3)); return n?{n}:null; },
  p=>'that is the walk saved by picking two orders in one round, walked at a metre a second; afterwards the '+p.n+(p.n===1?' item':' items')+' must be sorted into the two orders at 10 seconds an item: find the time gained by the joint walk, in seconds',
  (p,x)=>Q(x.p-10*p.n),
  (p,x)=>V_r42logi9(Q(x.p-10*p.n),[[Q(x.p+10*p.n),'the sorting is added to the saving'],[Q(x.p),'the sorting is forgotten'],[Q(x.p-p.n),'each item is taken to sort in one second']]),{par:1});
/* served-streets: the needed streets' length to the tour, streets + joining tree + pairing of odd dots */
const R_r42logi9=[[3,7],[2,5],[4,6],[1,3],[3,4]];
T('42·logi9.served','42·logi9','kilometres','kilometres','the served-streets technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>400) return null; const e=pk(R_r42logi9.filter(([t,m])=>D_r42logi9(qa(q.v,Q(t+m)))&&V_r42logi9(qa(q.v,Q(t+m)),[[qa(q.v,Q(m)),''],[qa(q.v,Q(2*t+m)),''],[qm(q.v,Q(2)),'']]).length===3)); return e?{t:e[0],m:e[1]}:null; },
  p=>'that is the length of the streets a sweeper must serve from its depot and back; the pieces of needed streets are joined by a cheapest tree of drives of '+p.t+' km, and the odd dots of the result are paired by a cheapest pairing of drives of '+p.m+' km: find the length of the even tour, in kilometres',
  (p,x)=>qa(x,Q(p.t+p.m)),
  (p,x)=>V_r42logi9(qa(x,Q(p.t+p.m)),[[qa(x,Q(p.m)),'the tree joining the pieces is forgotten'],[qa(x,Q(2*p.t+p.m)),'the tree drives are made both ways, as for one-way jobs'],[qm(x,Q(2)),'every street is driven twice']]),{par:1});
//@src
S('42·logi9.s_tree','42·logi9','kilometres','a cheapest tree for a round',()=>{ const n=pk([8,10,12,14,16,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' works out the cheapest tree through a depot and its stops at '+AT()+': '+n+' kilometres.'}; });
S('42·logi9.s_joint','42·logi9','metres','a joint picking walk',()=>{ const n=pk([150,160,170,180,190,200,220]), w=pk(WHO); return {v:Q(n),story:w+' walks two small orders together in one round of the store at '+AT()+': '+n+' metres.'}; });
S('42·logi9.s_streets','42·logi9','kilometres','streets to sweep',()=>{ const n=pk([5,7,9,12,15,18]), w=pk(WHO); return {v:Q(n),story:w+' lists the streets a sweeper must serve at '+AT()+': '+n+' kilometres of them.'}; });
