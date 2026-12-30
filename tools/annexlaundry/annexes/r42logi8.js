/* 42·logi8 What Can Shortest Paths and Flows Do on a Network? (logistics). Techniques: least-plus, equal-time, turns, widest-tree,
   detour, shared-room, cheapest-room, kilter, door. Numbers only from the page: couriers A to B 2, A to C 5, B to C 1, B to D 4,
   C to D 1 hours, shortest A to D 4; a promise of 10 minutes, u at 7, w at 12, the street 9, crossing 3 minutes from u; sight lines
   M with A, B, C at one turn and the lane D at two, scores 5/4 and 3/2; weight limits P to Q 30, P to R 20, Q to R 25, Q to S 10,
   R to S 18, R to T 12, S to T 22 tonnes, widest 18; four wants each crossing at least 2 links; rooms and costs s to p 4, 1; s to q
   4, 3; p to q 2, 1; p to t 3, 4; q to t 5, 1, cheapest 5 loads 18; prices s 0, p 1, q 3, t 4, cost Σ gap · flow + value · rise;
   walk 1 + |a − b| tens of metres a pallet. Other link times, promises, rises and door pairs are made-up cases said in the sentence.
   No link: the detour technique lists whole routes, and no one amount gives the next one's length; the door technique's cost grid
   ends in a fair assignment, a choice of places, not an amount. */
//@nl
const W_r42logi8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r42logi8=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* equal-time: the share of a street's length at which the line of time T crosses, (T − d(u)) ÷ ℓ */
const E_r42logi8=[[7,9,12],[5,10,14],[12,6,16],[20,12,30],[3,8,9],[15,10,22]];
const C_r42logi8sh=(T,p)=>[['the share is measured from w',Q(p.l-T+p.u,p.l)],['the promise is shared over the street, not what is left of it',Q(T,p.l)],['the time left is shared over the time to w',Q(T-p.u,p.w)],['the time to w is used from u’s end',Q(p.w+p.l-T,p.l)]];
nl('42·logi8.share',{cite:'the equal-time technique',mk:()=>{ const e=pick(E_r42logi8); return {u:e[0],l:e[1],w:e[2]}; },
  say:(p,x,nm)=>'a nearest-first run reaches junction u in '+p.u+' minutes and junction w in '+p.w+', and the street from u to w takes '+p.l+' minutes; give the share of the street’s length, from u, at which the line of '+nm+' minutes crosses it',
  f:(x,p)=>{ const T=wh(x); if(T===null||T<=p.u||T>=p.w) return null; const r=G_r42logi8(Q(T-p.u,p.l)); return r&&W_r42logi8(r,C_r42logi8sh(T,p)).length===3?r:null; },
  w:(x,p)=>W_r42logi8(Q(wh(x)-p.u,p.l),C_r42logi8sh(wh(x),p)),
  ln:(x,p,r)=>p.u+' + s = '+qs(x)+', so s = '+(wh(x)-p.u)+' of '+p.l+' minutes = '+r});
/* turns: mean turns of the main street, or of the side street the lane leaves, with k side streets and one lane */
const C_r42logi8tu=(k,m)=>m?[['the lane is counted at one turn like the side streets',Q(1)],['the turns are added, not averaged',Q(k+2)],['the lane is left out of the count of lines',Q(k+2,k)],['the side street the lane leaves is scored instead',Q(2*k,k+1)]]
  :[['the main street is scored instead',Q(k+2,k+1)],['the turns are added, not averaged',Q(2*k)],['the line itself is counted among the others',Q(2*k,k+2)],['every other line is taken at two turns',Q(2)]];
nl('42·logi8.turns',{cite:'the turns technique',mk:()=>({m:pick([0,1])}),
  say:(p,x,nm)=>'a town’s sight-line graph has a main street crossed by '+nm+' side streets and one lane leaving one of them; give the mean turns of '+(p.m?'the main street':'the side street the lane leaves')+' to every other line',
  f:(x,p)=>{ const k=wh(x); if(k===null||k<2||k>11) return null; const r=G_r42logi8(p.m?Q(k+2,k+1):Q(2*k,k+1)); return r&&W_r42logi8(r,C_r42logi8tu(k,p.m)).length===3?r:null; },
  w:(x,p)=>{ const k=wh(x); return W_r42logi8(p.m?Q(k+2,k+1):Q(2*k,k+1),C_r42logi8tu(k,p.m)); },
  ln:(x,p,r)=>{ const k=wh(x); return p.m?'('+k+' · 1 + 2) ÷ '+(k+1)+' = '+r:'(1 + 1 + '+(k-1)+' · 2) ÷ '+(k+1)+' = '+r; }});
/* widest-tree: a stock moved in loads no heavier than the widest route's 18 tonnes */
const C_r42logi8wd=n=>[['the direct-looking route P, R, T, 12 tonnes, is used',Math.ceil(n/12)],['the route P, Q, S, T, 10 tonnes, is used',Math.ceil(n/10)],['the widest single road, 30 tonnes, is taken for the route',Math.ceil(n/30)],['the last part load is dropped',Math.floor(n/18)]];
nl('42·logi8.trips',{cite:'the widest-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'a stock of '+nm+' tonnes is moved from P to T in whole loads on roads with weight limits P to Q 30, P to R 20, Q to R 25, Q to S 10, R to S 18, R to T 12 and S to T 22 tonnes; give the fewest trips, each along a widest route',
  f:x=>{ const n=wh(x); if(n===null||n<19||n>999) return null; const r=Q(Math.ceil(n/18)); return W_r42logi8(r,C_r42logi8wd(n)).length===3?r:null; },
  w:x=>W_r42logi8(Q(Math.ceil(wh(x)/18)),C_r42logi8wd(wh(x))),
  ln:(x,p,r)=>'widest route P, Q, R, S, T: min(30, 25, 18, 22) = 18; '+qs(x)+' ÷ 18 rounded up = '+r});
/* shared-room: loads that must each cross at least d links need d link-loads each */
nl('42·logi8.need',{cite:'the shared-room technique',mk:()=>({d:pick([2,3,4])}),
  say:(p,x,nm)=>'several goods share the links of a network, and '+nm+' loads an hour must each pass between two places at least '+p.d+' links apart; give the link-loads an hour they need, the count the total room must reach',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n*p.d<=999?Q(n*p.d):null; },
  w:(x,p)=>W_r42logi8(Q(wh(x)*p.d),[['each load is taken to use one link, as if every cut were enough',x],['the distance is added, not multiplied',Q(wh(x)+p.d)],['each load is taken to need one link fewer',Q(wh(x)*(p.d-1))],['each load is counted at both ends of every link',Q(2*wh(x)*p.d)]]),
  ln:(x,p,r)=>qs(x)+' loads × '+p.d+' links = '+r});
/* cheapest-room: least cost of sending n loads on the page's network, steps back counting at minus a cost */
const K_r42logi8=[0,3,6,10,14,18,22,27,32], K2_r42logi8=[0,3,6,10,14,18,23,28,33];
const C_r42logi8co=n=>[['every load is sent on the first cheapest route, its room ignored',3*n],['steps back against a full link are not used',K2_r42logi8[n]],['every load is sent on s, q, t',4*n],['the loads past the first route are all sent at the dearest cost, 5',3*Math.min(n,2)+5*Math.max(0,n-2)]];
nl('42·logi8.cost',{cite:'the cheapest-room technique',mk:()=>({}),
  say:(p,x,nm)=>'a factory s ships to a shop t through warehouses p and q, with room and cost a load s to p 4 and 1, s to q 4 and 3, p to q 2 and 1, p to t 3 and 4, q to t 5 and 1; give the least cost of sending '+nm+' loads',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=8&&W_r42logi8(Q(K_r42logi8[n]),C_r42logi8co(n)).length===3?Q(K_r42logi8[n]):null; },
  w:x=>W_r42logi8(Q(K_r42logi8[wh(x)]),C_r42logi8co(wh(x))),
  ln:(x,p,r)=>{ const n=wh(x); return 'push along cheapest routes with room: '+[3,3,4,4,4,4,5,5].slice(0,n).join(' + ')+' = '+r; }});
/* kilter: the cost of a flow in kilter is Σ gap · flow plus the value times the price rise from s to t */
nl('42·logi8.kilter',{cite:'the kilter technique',mk:()=>({R:pick([3,4,5,6]),g:pick([1,2]),c:pick([2,3])}),
  say:(p,x,nm)=>'prices put every link of a network in kilter for a flow of value '+nm+'; the price rises by '+p.R+' from s to t, and the only link with a gap not 0 carrying flow is full, with room '+p.c+' and gap −'+p.g+'; give the flow’s cost',
  f:(x,p)=>{ const v=wh(x); if(v===null||v<p.c) return null; const r=G_r42logi8(Q(p.R*v-p.g*p.c)); return r; },
  w:(x,p)=>{ const v=wh(x); return W_r42logi8(Q(p.R*v-p.g*p.c),[['the gap times flow is forgotten',Q(p.R*v)],['the gap is taken as above 0',Q(p.R*v+p.g*p.c)],['the gap is taken on one load, not the full room',Q(p.R*v-p.g)],['the price rise is counted once, not for each unit of value',Q(p.R-p.g*p.c+v)]]); },
  ln:(x,p,r)=>'cost = −'+p.g+' · '+p.c+' + '+qs(x)+' · '+p.R+' = '+r});
sd('42·logi8.counts','42·logi8','counts of loads, side streets and tonnes',()=>pick([pick([2,3,4,5,6,7,8]),pick([8,9,10,11,12,15]),pick([20,36,40,50,54,60,90,100])]));
//@st
const D_r42logi8=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r42logi8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!D_r42logi8(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* least-plus: hours from A to B to the shortest A to D, least over middle towns: min(x + d, x + b + c, a + c) */
const L_r42logi8=[{a:5,b:1,c:1,d:4},{a:6,b:2,c:1,d:5},{a:7,b:1,c:2,d:6},{a:8,b:2,c:2,d:7}];
const C_r42logi8lp=(x,p)=>[[qa(x,Q(p.d)),'the product is stopped at two links, through B straight to D'],[Q(p.a+p.c),'the direct A to C link is kept, though B makes it shorter'],[qm(x,Q(p.b*p.c)),'the lengths along the route are multiplied, not added'],[qa(x,Q(p.b+p.c+p.d)),'every link out of B is added along the route']];
T('42·logi8.least','42·logi8','hours','hours','the least-plus technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const s=pk(L_r42logi8.filter(p=>qf(q.v)<p.a-p.b&&V_r42logi8(qa(q.v,Q(p.b+p.c)),C_r42logi8lp(q.v,p)).length===3&&D_r42logi8(qa(q.v,Q(p.b+p.c))))); return s||null; },
  p=>'that is a courier’s time one-way from town A to town B; the other one-way links run A to C '+p.a+' hours, B to C '+p.b+', B to D '+p.d+' and C to D '+p.c+'; in the grid product where least replaces adding and adding replaces multiplying, the cube’s entry from A to D is the shortest route of at most three links: find it in hours',
  (p,x)=>qa(x,Q(p.b+p.c)),
  (p,x)=>V_r42logi8(qa(x,Q(p.b+p.c)),C_r42logi8lp(x,p)),{par:1});
const E2_r42logi8=[[7,9,12],[5,10,14],[12,6,16],[20,12,30],[3,8,9],[15,10,22]];
/* equal-time: a delivery promise in minutes to the minutes along a street, from its nearer end, where the line crosses */
T('42·logi8.cross','42·logi8','minutes','minutes','the equal-time technique',
  (q,c)=>{ if(q.v.q!==1) return null; const T0=q.v.p; const e=pk(E2_r42logi8.filter(e=>T0>e[0]&&T0<e[2]&&V_r42logi8(Q(T0-e[0]),[[Q(T0),''],[Q(e[2]+e[1]-T0),''],[Q(e[1]-T0+e[0]),''],[Q(e[2]-T0),'']]).length===3)); return e?{u:e[0],l:e[1],w:e[2]}:null; },
  p=>'that is the most minutes a delivery may take; a nearest-first run reaches junction u in '+p.u+' minutes and junction w in '+p.w+', and the street from u to w takes '+p.l+' minutes, so a place s minutes from u is reached at the lesser of '+p.u+' + s and '+p.w+' + '+p.l+' − s: find how many minutes along the street from u the line of equal time crosses',
  (p,x)=>Q(x.p-p.u),
  (p,x)=>V_r42logi8(Q(x.p-p.u),[[Q(x.p),'the promise itself is taken as the place along the street'],[Q(p.w+p.l-x.p),'the place is worked from w’s end, which is already past the promise'],[Q(p.l-x.p+p.u),'the part of the street past the line is given'],[Q(p.w-x.p),'the time to w less the promise is taken']]),{par:1});
/* door: pallets sent across a cross-dock to the metres walked, 1 + |a − b| tens of metres a pallet */
T('42·logi8.door','42·logi8','pallets','metres','the door technique',
  q=>{ const g=pk([1,2].filter(g=>{ const r=qm(q.v,Q(10*(1+g))); return q.v.q===1&&D_r42logi8(r)&&V_r42logi8(r,[[qm(q.v,Q(1+g)),''],[qm(q.v,Q(10*g)),''],[qm(q.v,Q(10)),''],[qm(q.v,Q(20*(1+g))),'']]).length===3; })); if(!g) return null; const a=pk(g===1?[1,2,3]:[1,3]); const b=a+g<=3?a+g:a-g; return {a,b,g}; },
  p=>'that is the pallets an inbound lorry at strip door '+p.a+' sends to the outbound lorry standing at stack door '+p.b+' of a cross-dock, each carried straight across; the walk from strip door a to stack door b is 1 + |a − b| tens of metres: find the metres walked carrying them, one pallet a walk',
  (p,x)=>qm(x,Q(10*(1+p.g))),
  (p,x)=>V_r42logi8(qm(x,Q(10*(1+p.g))),[[qm(x,Q(1+p.g)),'the walk is read in metres, not tens of metres'],[qm(x,Q(10*p.g)),'the 1 is left off the walk'],[qm(x,Q(10)),'the gap between the doors is forgotten'],[qm(x,Q(20*(1+p.g))),'each walk is counted there and back']]));
//@src
S('42·logi8.s_pallets','42·logi8','pallets','pallets off an inbound lorry',()=>{ const n=pk([6,8,12,15,16,20,24]), w=pk(WHO); return {v:Q(n),story:w+' counts the pallets coming off one inbound lorry at the cross-dock at '+AT()+': '+n+' pallets.'}; });
S('42·logi8.s_promise','42·logi8','minutes','a delivery promise',()=>{ const n=pk([8,10,13,15,18,20,25]), w=pk(WHO); return {v:Q(n),story:w+' promises delivery by bicycle from a bakery at '+AT()+' to any address within '+n+' minutes.'}; });
S('42·logi8.s_courier','42·logi8','hours','a courier’s link time',()=>{ const n=pk([1,2,3]), w=pk(WHO); return {v:Q(n),story:w+' times a courier’s one-way run between two towns at '+AT()+': '+n+(n===1?' hour.':' hours.')}; });
