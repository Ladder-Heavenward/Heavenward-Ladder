/* 14·bio2 How Much Should You Take Before You Stop? (biology, rung 14). Techniques: leaving, diet, equal-share, settling-line, clutch, harm,
   hump, cube, removal. Numbers only from the page: load curve 9t/(t + 20), trip 80 s, best stay √(20τ); big mussels 10 units in 20 s,
   small 1 unit in 20 s; bread 2 to 1, 33 ducks; settling line crossing 4, slope 2; survival 1 − n/16, a quarter chick an egg; flow as the
   cube of the radius; catch per effort falling by a share 0.2 a unit of effort. Other ratios, rates and shares are cases, said as cases.
   The leaving station keeps to trips whose best stay is a whole square root (20τ a square); the leaving link goes back from a stay to its trip. */
//@nl
const W_r14bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!sm(q)||!(q.p>0)||q.q<1||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* leaving: for the load curve 9t/(t + 20) the best stay is √(20τ), so a best stay of t seconds belongs to a round trip of t²/20 */
nl('14·bio2.best',{cite:'the leaving technique',mk:()=>({}),
  say:(p,x,nm)=>'a forager’s load after t seconds in a patch is 9t/(t + 20), and for this curve the best stay, where the load’s slope falls to the trip rate, is √(20τ) for a round trip of τ seconds; a forager that stays '+nm+' seconds is doing best: give its round trip in seconds',
  f:x=>{ const n=wh(x); if(n===null||n<2||n>140) return null; const r=Q(n*n,20); return sm(r)?r:null; },
  w:x=>{ const n=wh(x); return W_r14bio2(Q(n*n,20),[['the stay is taken as the trip',n],['the stay is squared and the 20 left out',n*n],['the stay is divided by 20 without squaring',Q(n,20)],['the root is undone by halving, not squaring',Q(n*n,40)]]); },
  ln:(x,p,r)=>'√(20τ) = '+qs(x)+', so τ = '+qs(x)+'² ÷ 20 = '+r});
/* leaving: grubs held after a stay of t seconds, L(t) = 9t/(t + 20) */
nl('14·bio2.load',{cite:'the leaving technique',mk:()=>({}),
  say:(p,x,nm)=>'a forager’s load after t seconds in a patch is 9t/(t + 20) grubs, climbing ever more slowly; give the grubs it holds after '+nm+' seconds',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=400?qd(Q(9*n),Q(n+20)):null; },
  w:x=>{ const n=wh(x); return W_r14bio2(qd(Q(9*n),Q(n+20)),[['the t in the bottom is left out',Q(9*n,20)],['the curve’s ceiling, 9, is taken',9],['the 80 seconds of the trip are put in place of the 20',qd(Q(9*n),Q(n+80))],['the 20 is added on top as well',qd(Q(9*n+20),Q(n+20))]]); },
  ln:(x,p,r)=>'9 · '+qs(x)+' ÷ ('+qs(x)+' + 20) = '+r});
/* diet: big mussels only, 10 units in 20 s, met one every x seconds of search: rate 10/(x + 20) */
nl('14·bio2.diet',{cite:'the diet technique',mk:()=>({}),
  say:(p,x,nm)=>'a crab meets a big mussel every '+nm+' seconds of searching, and each gives 10 units of energy and takes 20 seconds to crack; give the energy per second it earns taking big ones only',
  f:x=>{ const n=wh(x); if(n===null||n<1) return null; const r=qd(Q(10),Q(n+20)); return sm(r)?r:null; },
  w:x=>{ const n=wh(x); return W_r14bio2(qd(Q(10),Q(n+20)),[['the handling time is left out',Q(10,n)],['the profit of one big mussel, 10 over 20, is taken as the rate',Q(1,2)],['the handling time is counted twice',qd(Q(10),Q(n+40))],['the search and handling times are multiplied',qd(Q(10),Q(20*n))]]); },
  ln:(x,p,r)=>'(1/'+qs(x)+' · 10) ÷ (1 + 20/'+qs(x)+') = 10 ÷ ('+qs(x)+' + 20) = '+r});
/* equal-share: under free settling, numbers in proportion to the supplies */
nl('14·bio2.share',{cite:'the equal-share technique',mk:()=>pick([{a:2,b:1},{a:3,b:1},{a:3,b:2},{a:4,b:1}]),
  say:(p,x,nm)=>'a flock of '+nm+' settles freely between two ends of a pond where food arrives '+p.a+' to '+p.b+'; give how many settle at the richer end',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n%(p.a+p.b)===0?Q(n*p.a/(p.a+p.b)):null; },
  w:(x,p)=>{ const n=wh(x), r=n*p.a/(p.a+p.b); return W_r14bio2(Q(r),[['all go to the richer end',n],['they split evenly',n%2?null:n/2],['the smaller end’s number is given',n-r],['the ratio is read as a share of the whole, '+p.a+' in '+p.b,p.b>1&&(n*p.a)%p.b===0&&n*p.a/p.b<n?n*p.a/p.b:null]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.a+'/'+(p.a+p.b)+' = '+r});
/* settling-line: W = crossing + slope × M */
nl('14·bio2.line',{cite:'the settling-line technique',mk:()=>pick([{a:4,b:Q(2)},{a:4,b:Q(2)},{a:2,b:Q(3)},{a:6,b:Q(1,2)},{a:3,b:Q(3,2)}]),
  say:(p,x,nm)=>'under free settling the counts per hectare in a wood and a meadow lie on a line with crossing '+p.a+' and slope '+qs(p.b)+'; a site has '+nm+' per hectare in its meadow: give the count in its wood',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=200?qa(Q(p.a),qm(p.b,x)):null; },
  w:(x,p)=>W_r14bio2(qa(Q(p.a),qm(p.b,x)),[['the crossing is left out',qm(p.b,x)],['the slope is taken as 1',qa(Q(p.a),x)],['the line is read the wrong way round, meadow from wood',qd(qa(x,Q(-p.a)),p.b)],['the crossing is multiplied in as well',qm(Q(p.a),qm(p.b,x))]]),
  ln:(x,p,r)=>p.a+' + '+qs(p.b)+' · '+qs(x)+' = '+r});
/* clutch: share surviving 1 − n/S; best clutch S/2, and S(1 − c)/2 with a cost c of a chick an egg */
nl('14·bio2.clutch',{cite:'the clutch technique',mk:()=>pick([{c:Q(0)},{c:Q(1,4)},{c:Q(1,4)}]),
  say:(p,x,nm)=>'in a brood of n a share 1 − n/S survives, falling to none at S = '+nm+' young'+(p.c.p?', and each egg costs the parents '+qs(p.c)+' of a chick in later broods':'')+'; give the clutch that raises most young'+(p.c.p?' counted with that cost':''),
  f:(x,p)=>{ const n=wh(x); if(n===null||n<4||n>48) return null; const r=qm(Q(n,2),qa(Q(1),qm(p.c,Q(-1)))); return sm(r)?r:null; },
  w:(x,p)=>{ const n=wh(x), r=qm(Q(n,2),qa(Q(1),qm(p.c,Q(-1)))); return W_r14bio2(r,[['the brood at which none survive is taken',n],['the chicks raised at the best clutch are given, not the clutch',Q(n,4)],[p.c.p?'the parents’ future cost is left out':'the slope 1 − 2n/S is read as 1 − n/S',p.c.p?Q(n,2):Q(n)],[p.c.p?'the cost is taken off the clutch, not the slope':'the clutch is put at a third of S',p.c.p?qa(Q(n,2),qm(p.c,Q(-1))):Q(n,3)]]); },
  ln:(x,p,r)=>p.c.p?'1 − 2n/'+qs(x)+' − '+qs(p.c)+' = 0: n = '+qs(x)+' · '+qs(qa(Q(1),qm(p.c,Q(-1))))+' ÷ 2 = '+r:'1 − 2n/'+qs(x)+' = 0: n = '+qs(x)+' ÷ 2 = '+r});
/* harm: for the √ shape the best harm equals the host's other leaving rate, m + g */
nl('14·bio2.harm',{cite:'the harm technique',mk:()=>({g:pick([Q(1),Q(2),Q(3),Q(1,2)])}),
  say:(p,x,nm)=>'an infected host dies of other causes at '+nm+' a year and recovers at '+qs(p.g)+' a year, and harm buys spread as the square root of the harm; give the harm, an extra death rate a year, that spreads best',
  f:(x,p)=>qpos(x)&&x.q<=4&&x.p<=200?qa(x,p.g):null,
  w:(x,p)=>W_r14bio2(qa(x,p.g),[['recovery is left out',x],['only recovery is counted',p.g],['the leaving rate is halved',qd(qa(x,p.g),Q(2))],['the leaving rate is doubled',qm(qa(x,p.g),Q(2))]]),
  ln:(x,p,r)=>'v = m + g = '+qs(x)+' + '+qs(p.g)+' = '+r});
/* hump: P(a) = ua − wa², best arousal u/(2w) */
nl('14·bio2.hump',{cite:'the hump technique',mk:()=>({w:pick([Q(1),Q(2),Q(3),Q(1,2),Q(1,4)])}),
  say:(p,x,nm)=>'performance against arousal a is fitted as a hump ua − wa², with u = '+nm+' and w = '+qs(p.w)+'; give the arousal where its slope is 0',
  f:(x,p)=>qpos(x)&&x.p<=200&&x.q<=4?qd(x,qm(Q(2),p.w)):null,
  w:(x,p)=>W_r14bio2(qd(x,qm(Q(2),p.w)),[['the 2 from the slope of a² is dropped',qd(x,p.w)],['the slope is set to the hump’s top, u times 2w',qm(x,qm(Q(2),p.w))],['the a² is not turned into 2a, so u is over 4w',qd(x,qm(Q(4),p.w))]]),
  ln:(x,p,r)=>'u − 2wa = 0: a = '+qs(x)+' ÷ (2 · '+qs(p.w)+') = '+r});
/* cube: flow in proportion to the cube of the radius */
nl('14·bio2.cube',{cite:'the cube technique',mk:()=>({k:pick([Q(2),Q(3),Q(1,2)])}),
  say:(p,x,nm)=>'a vessel that keeps its pumping and upkeep least carries a flow of '+nm+' millilitres a minute; give the flow, in the same unit, of such a vessel '+qs(p.k)+' times as wide',
  f:(x,p)=>qpos(x)?qm(x,qpow(p.k,3)):null,
  w:(x,p)=>W_r14bio2(qm(x,qpow(p.k,3)),[['the flow is taken to grow as the width',qm(x,p.k)],['the flow is taken to grow as the area, the square',qm(x,qpow(p.k,2))],['the flow is taken to grow as the fourth power, from the pumping law',qm(x,qpow(p.k,4))]]),
  ln:(x,p,r)=>qs(x)+' · '+qs(p.k)+'³ = '+r});
/* removal: catch per effort c = q(N₀ − K); the first night's catch per effort over q is the starting stock */
nl('14·bio2.stock',{cite:'the removal technique',mk:()=>({q:pick([Q(1,5),Q(1,4),Q(1,10),Q(1,3)])}),
  say:(p,x,nm)=>'each trap night takes a share '+qs(p.q)+' of the crayfish left in a closed pond, and the first night’s catch per unit of effort is '+nm+'; give the starting stock',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=150?qd(x,p.q):null; },
  w:(x,p)=>W_r14bio2(qd(x,p.q),[['the catch is multiplied by the share instead of divided',qm(x,p.q)],['the first catch is taken as the stock',x],['the first catch is taken off, giving what is left after it',qa(qd(x,p.q),qm(x,Q(-1)))]]),
  ln:(x,p,r)=>'N₀ = c₁ ÷ q = '+qs(x)+' ÷ '+qs(p.q)+' = '+r});
sd('14·bio2.counts','14·bio2','trip times, flocks, broods and catches',()=>pick([pick([5,20,45,80,125,180,245,320,500,720]),pick([10,20,30,40,60,80,100]),pick([12,24,33,36,48]),pick([16,32,8,24]),pick([30,40,60,48])]));
//@st
const SI_r14bio2=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<(lo==null?-9:lo)||E>(hi==null?9:hi)) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const V_r14bio2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!SI_r14bio2(v,0,-9,0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const RT2_r14bio2=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* leaving: a round trip's seconds to the best stay's seconds for the load curve 9t/(t + 20), √(20τ) */
T('14·bio2.stay','14·bio2','seconds','seconds','the leaving technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1||q.v.p>2000) return null; const r=RT2_r14bio2(20*q.v.p); return r&&V_r14bio2(Q(r),[[q.v,''],[Q(q.v.p,2),''],[Q(2*r),''],[Q(r,2),'']]).length>=2?{r}:null; },
  p=>'that is the round trip of a bird flying from its nest to a lawn and back, and its load after t seconds on the lawn is 9t/(t + 20) grubs; it should leave when the load’s slope has fallen to the trip rate, which for this curve is after √(20τ) seconds: find the best stay in seconds',
  (p,x)=>Q(p.r),
  (p,x)=>V_r14bio2(Q(p.r),[[x,'the stay is set equal to the trip'],[qd(x,Q(2)),'a longer trip is taken to mean a shorter stay, half the trip'],[Q(2*p.r),'the trip is counted out and back again, √(80τ)'],[Q(p.r,2),'the root is halved']]));
//@src
S('14·bio2.s_trip','14·bio2','seconds','a forager’s round trip',()=>{ const n=pk([20,45,80,125,180,245,320]), w=pk(WHO); return {v:Q(n),story:w+' times a starling feeding its chicks at '+AT()+': its round trip from the nest to the lawn takes '+n+' seconds.'}; });
