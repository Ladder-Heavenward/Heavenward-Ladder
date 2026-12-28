/* 12·strc2 Where Does a Building’s Load Go? (structural engineering, rung 12). Techniques: share-of-floor, span-ratio, take-down,
   load-combination, hung-span, portal, upright-beam, no-diagonal.
   Numbers only from the page: joists 0.4 m apart over 4.0 m carrying (0.5 + 1.5) kN a square metre (0.8 kN/m, 1.6 kN, 1.6 kN m);
   depth = span over 20 (steel beam, timber joist) or 30 (slab), concrete 24 kN a cubic metre (0.10 m → 2.4); a 6 m by 6 m share,
   36 m², on each level, the ground taking 200 kN a square metre (720 → 3.6 m²); 1.2 own + 1.6 leading + 0.5 or 1.0 other
   (504, 180, 36 → 911); a hung span of 40 m gives each tip half its load (100 × 40 ÷ 2); portal: an inner column twice an outer,
   turning effect = push × half the height (60 kN over two bays, 4 m → 30 kN m); upright beam: columns at −6, 0, 6 m, outer force =
   turning effect ÷ (2 × 6) (4000 → 333); no diagonals: the two bars share the cross force, each bar end bends by its share × half the
   panel (200 kN, 4 m panels → 200 kN m). Other spacings, spans, grids, levels, loads and distances are made-up cases of the rules.
   kilopascals carries a load on each square metre of floor (kN a square metre is a kilopascal). No new units. */
//@st
const OK_r12strc2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={metres:[-9,3],newtons:[-6,9],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r12strc2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r12strc2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r12strc2=a=>a.p/a.q, DS_r12strc2=a=>String(+(a.p/a.q).toFixed(4));
const G_r12strc2=(r,u,c)=>OK_r12strc2(r,u)&&V_r12strc2(r,u,c).length>=2;
/* share-of-floor: a floor's load on each square metre to a joist's load a metre, times the spacing */
const WS_r12strc2=(p,x)=>[[x,'the spacing is left out, as if each joist carried a strip a metre wide'],[qm(x,qd(p.s,Q(2))),'the strip is taken to one side only, half the spacing'],[qm(x,qm(Q(2),p.s)),'the strip is taken to reach the neighbours themselves, twice the spacing'],[qd(x,p.s),'the load is divided by the spacing']];
T('12·strc2.strip','12·strc2','kilopascals','kilonewtons a metre','the share-of-floor technique',
  q=>{ if(F_r12strc2(q.v)>50) return null; const s=pk([Q(2,5),Q(3,5),Q(1,2),Q(3),Q(6),Q(5)].filter(s=>G_r12strc2(qm(q.v,s),'kilonewtons a metre',WS_r12strc2({s},q.v)))); return s?{s}:null; },
  p=>'that is a floor’s load on each square metre; beams under it run side by side '+DS_r12strc2(p.s)+' m apart, and each carries the floor from halfway to its neighbour on one side to halfway on the other: find the load each carries for each metre of its length, in kilonewtons a metre',
  (p,x)=>qm(x,p.s),(p,x)=>V_r12strc2(qm(x,p.s),'kilonewtons a metre',WS_r12strc2(p,x)));
/* share-of-floor: a joist's load a metre to each wall's push, half the load over the span */
T('12·strc2.wall','12·strc2','kilonewtons a metre','kilonewtons','the share-of-floor technique',
  q=>{ if(F_r12strc2(q.v)>500) return null; const L=pk([Q(4),Q(3),Q(5),Q(6),Q(8),Q(9,2)].filter(L=>G_r12strc2(qm(q.v,qd(L,Q(2))),'kilonewtons',[[qm(q.v,L),''],[qm(q.v,qd(L,Q(4))),''],[qd(q.v,Q(2)),'']]))); return L?{L}:null; },
  p=>'that is the load a metre on a floor beam resting on two walls '+DS_r12strc2(p.L)+' m apart; an even load gives each support half of it: find each wall’s push in kilonewtons',
  (p,x)=>qm(x,qd(p.L,Q(2))),
  (p,x)=>V_r12strc2(qm(x,qd(p.L,Q(2))),'kilonewtons',[[qm(x,p.L),'each wall is given the whole load'],[qm(x,qd(p.L,Q(4))),'the load is shared as if among four supports'],[qd(x,Q(2)),'the load a metre is halved but not multiplied by the span']]));
/* share-of-floor: a joist's load a metre to its hardest bend, wL²/8 at mid-span */
T('12·strc2.joist','12·strc2','kilonewtons a metre','kilonewton metres of turning','the share-of-floor technique',
  q=>{ if(F_r12strc2(q.v)>100) return null; const L=pk([4,3,5,6,8,2].filter(L=>G_r12strc2(qm(q.v,Q(L*L,8)),'kilonewton metres of turning',[[qm(q.v,Q(L*L,4)),''],[qm(q.v,Q(L,8)),''],[qm(q.v,Q(L*L,2)),'']]))); return L?{L}:null; },
  p=>'that is the load a metre on a floor beam spanning '+p.L+' m between two walls; spread evenly, it bends the beam hardest at mid-span, by the load a metre times the span squared over 8: find that turning effect in kilonewton metres',
  (p,x)=>qm(x,Q(p.L*p.L,8)),
  (p,x)=>V_r12strc2(qm(x,Q(p.L*p.L,8)),'kilonewton metres of turning',[[qm(x,Q(p.L*p.L,4)),'the quarter for a load at one place is used'],[qm(x,Q(p.L,8)),'the span is not squared'],[qm(x,Q(p.L*p.L,2)),'the whole load is taken to act half a span from the wall']]));
/* span-ratio: a member's span to a first guess at its depth, span over 20 or 30 */
T('12·strc2.depth','12·strc2','metres','millimetres','the span-ratio technique',
  q=>{ if(F_r12strc2(q.v)>30||F_r12strc2(q.v)<1) return null; const k=pk([['a steel beam',20],['a timber joist',20],['a concrete floor slab running over several beams',30]].filter(k=>G_r12strc2(qm(q.v,Q(1000,k[1])),'millimetres',[[qm(q.v,Q(1000,k[1]===20?30:20)),''],[qm(q.v,Q(k[1])),''],[qm(q.v,Q(100,k[1])),'']]))); return k?{m:k[0],r:k[1]}:null; },
  p=>'that is the span of '+p.m+'; for a first guess its depth is taken as a '+(p.r===20?'twentieth':'thirtieth')+' of its span, to be checked properly later: find that depth in millimetres',
  (p,x)=>qm(x,Q(1000,p.r)),
  (p,x)=>V_r12strc2(qm(x,Q(1000,p.r)),'millimetres',[[qm(x,Q(1000,p.r===20?30:20)),'the ratio of the other kind of member is used'],[qm(x,Q(p.r)),'the span is multiplied by the ratio'],[qm(x,Q(100,p.r)),'the metres are turned into millimetres by a hundred']]));
/* span-ratio: a slab's depth to its own weight on each square metre, concrete at 24 kN a cubic metre */
T('12·strc2.slab','12·strc2','millimetres','kilopascals','the span-ratio technique',
  q=>F_r12strc2(q.v)<=1000&&F_r12strc2(q.v)>=50&&G_r12strc2(qm(q.v,Q(3,125)),'kilopascals',[[qm(q.v,Q(24)),''],[qm(q.v,Q(1,1000)),''],[qm(q.v,Q(3,1250)),'']])?{}:null,
  ()=>'that is the depth of a concrete floor slab, guessed from its span; concrete weighs about 24 kN a cubic metre, so each square metre of slab weighs its depth in metres times 24: find its own weight on each square metre, in kilopascals',
  (p,x)=>qm(x,Q(3,125)),
  (p,x)=>V_r12strc2(qm(x,Q(3,125)),'kilopascals',[[qm(x,Q(24)),'the millimetres are taken as metres'],[qm(x,Q(1,1000)),'the weight of the concrete is left out'],[qm(x,Q(3,1250)),'the millimetres are divided by ten thousand']]));
/* take-down: a load on each square metre to a column's share from several levels, × share of floor × levels */
const C_r12strc2=[[6,6],[5,6],[4,5],[6,8],[5,5]];
T('12·strc2.column','12·strc2','kilopascals','kilonewtons','the take-down technique',
  q=>{ if(F_r12strc2(q.v)>20) return null; const c=pk(C_r12strc2.flatMap(([a,b])=>[1,2,3,4].map(n=>[a,b,n])).filter(([a,b,n])=>G_r12strc2(qm(q.v,Q(a*b*n)),'kilonewtons',[[qm(q.v,Q(a*b)),''],[qm(q.v,Q(a*b*n,4)),''],[qm(q.v,Q((a+b)*n)),'']]))); return c?{a:c[0],b:c[1],n:c[2]}:null; },
  p=>'that is a load on each square metre of every floor of a building whose inner columns stand on a grid '+p.a+' m by '+p.b+' m; an inner column carries the floor halfway to each neighbour on each of the '+p.n+' level'+(p.n===1?'':'s')+' above it: find the load this brings down the column, in kilonewtons',
  (p,x)=>qm(x,Q(p.a*p.b*p.n)),
  (p,x)=>V_r12strc2(qm(x,Q(p.a*p.b*p.n)),'kilonewtons',[[qm(x,Q(p.a*p.b)),p.n===1?'':'only one level is counted'],[qm(x,Q(p.a*p.b*p.n,4)),'the share is cut halfway to each neighbour twice, a quarter of the grid'],[qm(x,Q((p.a+p.b)*p.n)),'the grid’s sides are added, not multiplied']].filter(z=>z[1])));
/* take-down: the load at a footing to the area it needs, over what the ground takes on each square metre */
T('12·strc2.footing','12·strc2','kilonewtons','square metres','the take-down technique',
  q=>{ if(F_r12strc2(q.v)>5000) return null; const g=pk([100,150,200,250,300].filter(g=>G_r12strc2(qd(q.v,Q(g)),'square metres',[[qm(q.v,Q(g)),''],[qd(q.v,Q(2*g)),''],[qd(q.v,Q(g,2)),'']]))); return g?{g}:null; },
  p=>'that is the load a column brings down to its footing; the ground here can take about '+p.g+' kN on each square metre: find the area the footing needs, in square metres',
  (p,x)=>qd(x,Q(p.g)),
  (p,x)=>V_r12strc2(qd(x,Q(p.g)),'square metres',[[qm(x,Q(p.g)),'the load is multiplied by what the ground takes'],[qd(x,Q(2*p.g)),'what the ground takes is doubled'],[qd(x,Q(p.g,2)),'what the ground takes is halved']]));
/* load-combination: people's load at a footing to the combination they lead, 1.2 own + 1.6 people + 0.5 snow */
const K_r12strc2=[[504,36],[400,30],[300,20],[600,40],[250,50]];
T('12·strc2.combo','12·strc2','kilonewtons','kilonewtons','the load-combination technique',
  q=>{ if(F_r12strc2(q.v)>2000) return null; const c=pk(K_r12strc2.filter(([G,S])=>{ const r=qa(qa(qm(Q(6,5),Q(G)),qm(Q(8,5),q.v)),qm(Q(1,2),Q(S))); return G_r12strc2(r,'kilonewtons',[[qa(qa(qm(Q(6,5),Q(G)),qm(Q(8,5),q.v)),qm(Q(8,5),Q(S))),''],[qa(qa(Q(G),q.v),Q(S)),''],[qa(qm(Q(6,5),Q(G)),qm(Q(8,5),q.v)),'']]); })); return c?{G:c[0],S:c[1]}:null; },
  p=>'that is the load of people and furniture at a column’s footing, where the building’s own weight brings '+p.G+' kN and snow '+p.S+' kN; in the check where people lead, own weight is raised by 1.2, people by 1.6, and snow comes along at 0.5: find that combination in kilonewtons',
  (p,x)=>qa(qa(qm(Q(6,5),Q(p.G)),qm(Q(8,5),x)),qm(Q(1,2),Q(p.S))),
  (p,x)=>V_r12strc2(qa(qa(qm(Q(6,5),Q(p.G)),qm(Q(8,5),x)),qm(Q(1,2),Q(p.S))),'kilonewtons',[[qa(qa(qm(Q(6,5),Q(p.G)),qm(Q(8,5),x)),qm(Q(8,5),Q(p.S))),'the snow is raised at the full factor too'],[qa(qa(Q(p.G),x),Q(p.S)),'the loads are added as they are'],[qa(qm(Q(6,5),Q(p.G)),qm(Q(8,5),x)),'the snow is left out']]),{par:1});
/* hung-span: a hung beam's load a metre to each tip's load, half of it */
T('12·strc2.tip','12·strc2','kilonewtons a metre','kilonewtons','the hung-span technique',
  q=>{ if(F_r12strc2(q.v)>500) return null; const L=pk([40,30,20,50,24].filter(L=>G_r12strc2(qm(q.v,Q(L,2)),'kilonewtons',[[qm(q.v,Q(L)),''],[qm(q.v,Q(L,4)),''],[qm(q.v,Q(L*L,8)),'']]))); return L?{L}:null; },
  p=>'that is the load a metre on a beam '+p.L+' m long hung on hinges between the tips of two arms built out from piers; it is a plain beam on two supports: find the load each arm’s tip carries, in kilonewtons',
  (p,x)=>qm(x,Q(p.L,2)),
  (p,x)=>V_r12strc2(qm(x,Q(p.L,2)),'kilonewtons',[[qm(x,Q(p.L)),'each tip is given the whole hung beam'],[qm(x,Q(p.L,4)),'the load is halved twice'],[qm(x,Q(p.L*p.L,8)),'the hung beam’s turning effect at its middle is taken for the tip load']]));
/* portal: a storey's sideways push to an outer column's turning effect at its top: share × half the height */
T('12·strc2.portal','12·strc2','kilonewtons','kilonewton metres of turning','the portal technique',
  q=>{ if(F_r12strc2(q.v)>1000) return null; const c=pk([[2,4],[2,3],[3,4],[3,3],[4,4],[2,5]].filter(([b,h])=>G_r12strc2(qm(q.v,Q(h,4*b)),'kilonewton metres of turning',[[qm(q.v,Q(h,2*(b+1))),''],[qm(q.v,Q(h,2*b)),''],[qm(q.v,Q(h,2)),'']]))); return c?{b:c[0],h:c[1]}:null; },
  p=>'that is the sideways push reaching the top of one storey of a frame with stiff joints, '+p.b+' bays wide on columns '+p.h+' m tall; a hinge is guessed at the middle of every column and each inner column takes twice an outer one’s push: find the turning effect at the top of an outer column, in kilonewton metres',
  (p,x)=>qm(x,Q(p.h,4*p.b)),
  (p,x)=>V_r12strc2(qm(x,Q(p.h,4*p.b)),'kilonewton metres of turning',[[qm(x,Q(p.h,2*(p.b+1))),'every column is given the same push'],[qm(x,Q(p.h,2*p.b)),'the inner column’s turning effect is given'],[qm(x,Q(p.h,2)),'the whole push is put on one column']]));
/* upright-beam: the turning effect above a cut to an outer column's pull, columns at −d, 0, d: M ÷ (2d) */
T('12·strc2.tower','12·strc2','kilonewton metres of turning','kilonewtons','the upright-beam technique',
  q=>{ if(F_r12strc2(q.v)>100000) return null; const d=pk([6,5,4,8,10].filter(d=>G_r12strc2(qd(q.v,Q(2*d)),'kilonewtons',[[qd(q.v,Q(d)),''],[qd(q.v,Q(3*d)),''],[qd(q.v,Q(2*d*d)),'']]))); return d?{d}:null; },
  p=>'that is the turning effect of the wind above a cut through a tall tower on three equal lines of columns, at '+p.d+' m either side of a middle one; each column’s force grows with its distance from the middle, and their turning effects about it add to the wind’s: find the pull in the outer column on the windward side, in kilonewtons',
  (p,x)=>qd(x,Q(2*p.d)),
  (p,x)=>V_r12strc2(qd(x,Q(2*p.d)),'kilonewtons',[[qd(x,Q(p.d)),'one outer column is taken to hold the whole turning effect'],[qd(x,Q(3*p.d)),'the middle column is given a share as well'],[qd(x,Q(2*p.d*p.d)),'the force is taken as the size k, its distance left out']]));
/* no-diagonal: a panel's cross force to the bend at each bar end, half the force × half the panel */
T('12·strc2.panel','12·strc2','kilonewtons','kilonewton metres of turning','the no-diagonal technique',
  q=>{ if(F_r12strc2(q.v)>2000) return null; const a=pk([4,3,5,6,2].filter(a=>G_r12strc2(qm(q.v,Q(a,4)),'kilonewton metres of turning',[[qm(q.v,Q(a,2)),''],[qm(q.v,Q(a)),''],[qm(q.v,Q(a,8)),'']]))); return a?{a}:null; },
  p=>'that is the cross force in one panel of a footbridge frame of rectangles '+p.a+' m long with no diagonals; a hinge is guessed at the middle of every bar and the top and bottom bars share the force equally: find the turning effect at each bar end, in kilonewton metres',
  (p,x)=>qm(x,Q(p.a,4)),
  (p,x)=>V_r12strc2(qm(x,Q(p.a,4)),'kilonewton metres of turning',[[qm(x,Q(p.a,2)),'one bar is taken to carry the whole force'],[qm(x,Q(p.a)),'the whole force acts over the whole panel'],[qm(x,Q(p.a,8)),'the share is halved again']]));
//@src
S('12·strc2.s_floor','12·strc2','kilopascals','an office floor’s load',()=>{ const n=pk([2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' looks up an office floor’s load at '+AT()+': '+n+' kilonewtons on each square metre.'}; });
S('12·strc2.s_wind','12·strc2','kilonewtons','wind on a storey',()=>{ const n=pk([40,60,80,120,160]), w=pk(WHO); return {v:Q(n),story:w+' finds at '+AT()+' that the wind pushes '+n+' kilonewtons sideways on one storey of an office.'}; });
