/* 9·econ7 How Many Seats Should Each Side Get? (economics, rung 9). Techniques: assembly-size, leaning, uneven-map,
   seats-from-votes, top-up, mixed-count, ranked-quota, stray, real-count. Numbers only from the page: root size = cube root of the
   people (8,000,000 to 200); smallest-unit size = people over the smallest unit's; square-root seats (64, 16, 4, 1 to 8, 4, 2, 1);
   stretch 5,500 over 1,000; seat ratio = vote ratio cubed; a swing of 4 points added to every district; dues 42, 37, 21 less
   districts won; quota = voters over seats plus one, rounded down, plus one (30 voters, 2 seats: 11); real count = 1 over the sum of
   squared shares. Populations, assemblies and shares in the stations are stated cases kept under 100,000.
   No link: mixed-count runs a whole table of votes through a list of steps, not one amount carried in; the stray scores add the
   gaps of every side at once. */
//@nl
const W_r09econ7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* leaning: seats in proportion to the square root of the population */
nl('9·econ7.root',{cite:'the leaning technique',mk:()=>({}),
  say:(p,x,nm)=>'a union gives each member state seats in proportion to the square root of its population in millions, one seat for a root of 1, and one member has '+nm+' seats; give its population in millions',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r09econ7(Q(n*n),[['seats are taken to follow the people one for one',n],['the seats are doubled, not squared',2*n],['the square root is taken again, not undone',Math.round(Math.sqrt(n))**2===n?Math.sqrt(n):null],['the square is taken of one seat more',(n+1)*(n+1)]]); },
  ln:(x,p,r)=>qs(x)+'² = '+r});
/* uneven-map: the stretch, voters per seat of the largest district over the smallest's */
nl('9·econ7.stretch',{cite:'the uneven-map technique',mk:()=>({s:pick([2,3,4,5,6,8,10])}),
  say:(p,x,nm)=>'a map’s largest district has '+nm+' thousand voters to its one seat and its smallest '+p.s+' thousand; give the stretch of the map',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.s&&n<=12*p.s?Q(n,p.s):null; },
  w:(x,p)=>{ const n=wh(x); return W_r09econ7(Q(n,p.s),[['the ratio is turned upside down',Q(p.s,n)],['the gap in thousands of voters is given',n-p.s],['the smallest district is set against the sum of the two',Q(n+p.s,p.s)],['the largest district’s voters are given',n],['the smallest is counted twice',Q(n,2*p.s)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+r});
/* seats-from-votes: the seat ratio is the cube of the vote ratio */
nl('9·econ7.cube',{cite:'the seats-from-votes technique',mk:()=>({}),
  say:(p,x,nm)=>'two sides contest many one-seat districts, and the ratio of their votes is '+nm+'; by the cube pattern, give the ratio of their seats',
  f:x=>{ if(!qpos(x)||qlt(Q(5),x)) return null; const v=qpow(x,3); return v.q<=12&&v.p<=999?v:null; },
  w:x=>W_r09econ7(qpow(x,3),[['the vote ratio is taken as the seat ratio',x],['the ratio is squared, not cubed',qpow(x,2)],['the ratio is multiplied by 3, not cubed',qm(x,Q(3))]]),
  ln:(x,p,r)=>qs(x)+'³ = '+r});
/* top-up: a side's due less the districts it won */
nl('9·econ7.topup',{cite:'the top-up technique',mk:()=>({d:pick([42,37,21,30,50])}),
  say:(p,x,nm)=>'a side’s due in an assembly is '+p.d+' seats by its list votes, and it won '+nm+' district seats; give its top-up seats',
  f:(x,p)=>{ const n=wh(x); return n&&n<p.d?Q(p.d-n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r09econ7(Q(p.d-n),[['the districts won are given',n],['the due is given',p.d],['the districts are added to the due',p.d+n]]); },
  ln:(x,p,r)=>p.d+' − '+qs(x)+' = '+r});
/* ranked-quota: voters over seats plus one, rounded down, plus one */
nl('9·econ7.quota',{cite:'the ranked-quota technique',mk:()=>({s:pick([1,2,3,4])}),
  say:(p,x,nm)=>'in a club, '+nm+' members rank candidates for '+(p.s===1?'one seat':p.s+' seats')+'; give the seat quota',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.s+1&&n<=900?Q(Math.floor(n/(p.s+1))+1):null; },
  w:(x,p)=>{ const n=wh(x), r=Math.floor(n/(p.s+1))+1; return W_r09econ7(Q(r),[['the voters are put over the seats, not the seats plus one',Math.floor(n/p.s)+1],['the one is not added',Math.floor(n/(p.s+1))],['the share is rounded up and one added',Math.ceil(n/(p.s+1))+1],['a bare half of the voters is taken',Math.floor(n/2)+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+(p.s+1)+', rounded down, + 1 = '+r});
/* real-count: two sides with a and d − a of d equal parts of the seats: 1 over the sum of squared shares */
nl('9·econ7.sides',{cite:'the real-count technique',mk:()=>({}),
  say:(p,x,nm)=>'one side holds half the seats of an assembly, and the other half is shared equally among '+nm+' small sides; give the real count of sides',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=60?Q(4*n,n+1):null; },
  w:x=>{ const n=wh(x), S=Q(n+1,4*n); return W_r09econ7(Q(4*n,n+1),[['the sides are just counted',n+1],['the sum of squared shares is given',S],['the split chance, one less the sum, is given',qsub(Q(1),S)],['the big side is counted as two sides and the rest as one',3]]); },
  ln:(x,p,r)=>'1 ÷ (½² + '+qs(x)+' × (1/(2 × '+qs(x)+'))²) = '+r});
sd('9·econ7.counts','9·econ7','populations, ratios, districts and voters',()=>pick([pick([4,9,16,25,64,100]),pick([Q(3,2),Q(2),Q(4,3),Q(5,4),Q(3)]),pick([10,20,30,38,45]),pick([1,2,3])]));
//@st
const V_r09econ7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999*v.q||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r09econ7=a=>a.p/a.q;
/* assembly-size: people to the root size, the cube root of the population */
T('9·econ7.size','9·econ7','people','seats','the assembly-size technique',
  (q,c)=>{ if(q.v.q!==1) return null; const r=Math.round(Math.cbrt(q.v.p)); return r>=5&&r*r*r===q.v.p?{r}:null; },
  ()=>'that is the population of a place founding an assembly, sized by the root size, the cube root of the population: find the seats',
  (p,x)=>Q(p.r),
  (p,x)=>V_r09econ7(Q(p.r),[[Q(p.r*p.r),'the square of the root is given'],[qd(x,Q(3)),'the population is divided by 3, not rooted'],[Q(Math.round(Math.sqrt(F_r09econ7(x)))===Math.sqrt(F_r09econ7(x))?Math.sqrt(F_r09econ7(x)):2*p.r),Math.round(Math.sqrt(F_r09econ7(x)))===Math.sqrt(F_r09econ7(x))?'the square root is taken, not the cube root':'the root is doubled']]));
/* assembly-size: people to the smallest-unit size, the population over the smallest unit's */
T('9·econ7.smallest','9·econ7','people','seats','the assembly-size technique',
  q=>{ const s=pk([600,1000,2000,500,1500].filter(s=>nice(qd(q.v,Q(s)))&&F_r09econ7(q.v)>=2*s&&F_r09econ7(q.v)<=200*s)); return s?{s}:null; },
  p=>'that is the population of a federation whose smallest province has '+p.s.toLocaleString('en-US')+' people, and the smallest-unit size makes that province’s quota exactly one seat: find the size of the assembly, in seats',
  (p,x)=>qd(x,Q(p.s)),
  (p,x)=>V_r09econ7(qd(x,Q(p.s)),[[qd(Q(p.s),x),'the ratio is turned upside down'],[qa(qd(x,Q(p.s)),Q(1)),'a seat is added for the smallest province'],[qd(x,Q(2*p.s)),'the smallest province is counted twice']]));
/* seats-from-votes: a district's vote share to its share after a uniform swing */
T('9·econ7.swing','9·econ7','percent','percent','the seats-from-votes technique',
  (q,c)=>{ const v=F_r09econ7(q.v); if(!(v>=10&&v<=80)) return null; return {s:pk([2,3,4,5])}; },
  p=>'that is a side’s share of the vote in one district, and the projection adds the same swing of '+p.s+' points to that side in every district: find its new share, in percent',
  (p,x)=>qa(x,Q(p.s)),
  (p,x)=>V_r09econ7(qa(x,Q(p.s)),[[qm(x,Q(100+p.s,100)),'the swing is taken as a percent of the share'],[qa(x,Q(-p.s)),'the swing is taken away'],[qa(x,Q(2*p.s)),'the swing is counted twice, as a gap between two sides']]),{par:1});
/* top-up: a side's share of the votes among the sides above the threshold to its due in seats */
T('9·econ7.due','9·econ7','percent','seats','the top-up technique',
  q=>{ const n=pk([100,200,50,60].filter(n=>{ const v=qm(q.v,Q(n,100)); return v.q===1&&v.p>=1; })); return n&&F_r09econ7(q.v)<=100?{n}:null; },
  p=>'that is a side’s share of the list votes cast for the sides above the threshold, and those sides share all '+p.n+' seats of the assembly by those votes: find the side’s due, in seats',
  (p,x)=>qm(x,Q(p.n,100)),
  (p,x)=>V_r09econ7(qm(x,Q(p.n,100)),[[x,'the percent is read as seats'],[qm(x,Q(100,p.n)),'the share is divided by the seats'],[qm(x,Q(p.n,200)),'the seats are shared by half the votes, as if only districts counted']]));
//@src
S('9·econ7.s_town','9·econ7','people','a place founding an assembly',()=>{ const n=pk([1000,8000,27000,64000,12000,30000]), w=pk(WHO); return {v:Q(n),story:w+' reads the census at '+AT()+': '+n.toLocaleString('en-US')+' people.'}; });
S('9·econ7.s_share','9·econ7','percent','a side’s vote',()=>{ const n=pk([20,25,30,35,40,45,52]), w=pk(WHO); return {v:Q(n),story:w+' counts one side’s share of the vote at '+AT()+': '+n+'%.'}; });
