/* 18·math5 Why Do Three Lines Meet at One Point? (mathematics, rung 18). Techniques: crossed-ladders, bisector-ratio,
   circle-of-ratio, product, line-crossing, corner-weight, perimeter-halving, touching-centre, built-on-sides. Numbers only from
   the page: ladders reaching 3 m and 6 m cross at 2 m (1/h = 1/a + 1/b); fences AB = 6, AC = 3, BC = 6 m put the bisector's foot
   at BD = 4; points twice as far from B as from C, BC = 6, make the circle of radius 4 about (8, 0); a yard of 3, 5 and 4 m whose
   splitter from A ends 3 m from B (s − c) and whose touching segments are s − a, s − b, s − c; corner weights β, γ give
   BD/DC = γ/β; N − G = 2(G − I); H = A + B + C, G = H/3 and L = −H with the circle centre at the origin.
   Other triangle shapes, wall heights and ratios are made-up cases.
   No link: the line-crossing technique (its third ratio is negative, a signed product of −1), and the corner-weight turn from
   side distances to weights (it needs all three sides of a dealt triangle at once; the bal link carries the weights' ratio). */
//@nl
const W3_r18math5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKN_r18math5=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* product: lines from the corners meet when (BD/DC)(CE/EA)(AF/FB) = 1, so the third ratio is forced */
nl('18·math5.prod',{cite:'the product technique',mk:()=>({k:pick([Q(2),Q(3),Q(1,2),Q(1,3),Q(3,2),Q(2,3),Q(4)])}),
  say:(p,x,nm)=>'lines from the three corners of a triangle are to meet in one point; on the sides BD/DC = '+nm+' and CE/EA = '+qs(p.k)+': give the ratio AF/FB that the third line must make',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1) return null; const r=qd(Q(1),qm(x,p.k)); return OKN_r18math5(r)&&!qe(r,x)?r:null; },
  w:(x,p)=>W3_r18math5(qd(Q(1),qm(x,p.k)),[['the product of the two is taken as the third ratio',qm(x,p.k)],['the second ratio is left out',qd(Q(1),x)],['the first ratio is turned over and the second kept',qd(p.k,x)],['the first ratio is kept and the second turned over',qd(x,p.k)]]),
  ln:(x,p,r)=>'AF/FB = 1 ÷ ('+qs(x)+' × '+qs(p.k)+') = '+r});
/* corner-weight: weights β at B and γ at C balance at D with BD/DC = γ/β, the far weight over the near */
nl('18·math5.bal',{cite:'the corner-weight technique',mk:()=>({g:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a point has corner weights (0 : '+nm+' : '+p.g+') in a triangle ABC, so it lies on the side BC: give the ratio BD/DC in which it cuts that side',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1||qe(x,Q(p.g))) return null; const r=qd(Q(p.g),x); return OKN_r18math5(r)&&!qe(r,x)?r:null; },
  w:(x,p)=>W3_r18math5(qd(Q(p.g),x),[['the near weight is put over the far one',qd(x,Q(p.g))],['the share of the side is given, not the ratio',qd(Q(p.g),qa(x,Q(p.g)))],['the weights are added',qa(x,Q(p.g))]]),
  ln:(x,p,r)=>'BD : DC = γ : β = '+p.g+' : '+qs(x)+', so BD/DC = '+r});
/* circle-of-ratio: points k times as far from B as from C, BC = d, make a circle of radius dk/(k² − 1) */
nl('18·math5.apol',{cite:'the circle-of-ratio technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'two fixed points B and C are '+nm+' apart; the points '+p.k+' times as far from B as from C make a circle on the two points that cut BC in that ratio, inside and outside: give its radius',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1) return null; const r=qd(qm(x,Q(p.k)),Q(p.k*p.k-1)); return OKN_r18math5(r)?r:null; },
  w:(x,p)=>W3_r18math5(qd(qm(x,Q(p.k)),Q(p.k*p.k-1)),[['the diameter is given, not the radius',qd(qm(x,Q(2*p.k)),Q(p.k*p.k-1))],['the inner cut point’s distance from B is taken as the radius',qd(qm(x,Q(p.k)),Q(p.k+1))],['the outer cut point’s distance from B is taken as the radius',qd(qm(x,Q(p.k)),Q(p.k-1))],['half of BC is taken, as if the ratio were 1',qd(x,Q(2))]]),
  ln:(x,p,r)=>'inner foot '+qs(qd(qm(x,Q(p.k)),Q(p.k+1)))+', outer foot '+qs(qd(qm(x,Q(p.k)),Q(p.k-1)))+' from B; radius = half the gap = '+r});
/* perimeter-halving: N − G = 2(G − I), so N is three times as far from I as G is */
nl('18·math5.nagel',{cite:'the perimeter-halving technique',mk:()=>({}),
  say:(p,x,nm)=>'in a triangle the centroid G is '+nm+' from the incentre I, and the splitters meet at N with N − G = 2(G − I): give how far N is from I',
  f:x=>x.p>0&&x.q>=1&&OKN_r18math5(qm(x,Q(3)))?qm(x,Q(3)):null,
  w:x=>W3_r18math5(qm(x,Q(3)),[['the distance from N to G is given',qm(x,Q(2))],['N is put between G and I',qd(x,Q(2))],['the 2 is read as the whole of NI over GI, plus one more',qm(x,Q(4))]]),
  ln:(x,p,r)=>'NI = NG + GI = 2 · '+qs(x)+' + '+qs(x)+' = '+r});
/* built-on-sides: with O at the origin, H = A + B + C = 3G and L = −H, so |HL| = 6|OG| */
nl('18·math5.euler',{cite:'the built-on-sides technique',mk:()=>({}),
  say:(p,x,nm)=>'the centroid G of a triangle is '+nm+' from the centre O of the circle through its corners; with O at the origin the heights’ point is H = A + B + C, and L is H reflected through O: give the distance from H to L',
  f:x=>x.p>0&&x.q>=1&&OKN_r18math5(qm(x,Q(6)))?qm(x,Q(6)):null,
  w:x=>W3_r18math5(qm(x,Q(6)),[['only the distance from O to H is given',qm(x,Q(3))],['H is taken as twice G, not three times',qm(x,Q(4))],['the distance from G to H is given',qm(x,Q(2))]]),
  ln:(x,p,r)=>'H = 3G, L = −H: |HL| = 2 · 3 · '+qs(x)+' = '+r});
sd('18·math5.lengths','18·math5','lengths and side ratios',()=>pick([Q(1,2),Q(2),Q(3),Q(4),Q(5),Q(6),Q(10),Q(12),Q(15)]));
//@st
const B_r18math5=BigInt, PR_r18math5=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18math5={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r18math5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18math5){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18math5[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r18math5[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18math5(Math.round(v.p)), d=B_r18math5(v.q); if(k>=0) n*=B_r18math5(10)**B_r18math5(k); else d*=B_r18math5(10)**B_r18math5(-k); if(n%d!==B_r18math5(0)) continue; const t=n/d; if(t>=B_r18math5(10)&&t<B_r18math5(10000)) return true; } return false; };
const V_r18math5=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18math5(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DC_r18math5=v=>String(+(v.p/v.q).toFixed(4));
const F_r18math5=v=>v.p/v.q;
/* triangle shapes BC : CA : AB for the splitter and touching links (3, 4, 5 is the page's yard, BC = 5) */
const SH_r18math5=[[5,4,3],[5,3,4],[6,5,5],[4,5,6],[6,4,5],[7,5,8],[8,7,5],[5,6,7],[7,8,9],[10,8,6],[9,7,8]];
/* crossed-ladders: one ladder's reach a to the crossing height, 1/h = 1/a + 1/b */
T('18·math5.ladder','18·math5','metres','metres','the crossed-ladders technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18math5(q.v)>50) return null; const k=pk([Q(2),Q(3),Q(1,2),Q(1,3),Q(3,2),Q(2,3),Q(4)].filter(k=>OK_r18math5(qm(q.v,k),'metres')&&OK_r18math5(qd(qm(q.v,k),qa(Q(1),k)),'metres'))); return k?{b:qm(q.v,k)}:null; },
  p=>'that is how high a ladder reaches on the far wall of a lane, its foot at the near wall; a second ladder, its foot at the far wall, reaches '+DC_r18math5(p.b)+' m up the near wall, and they cross at the height h with 1/h = 1/a + 1/b, however wide the lane: find the crossing height in metres',
  (p,x)=>qd(qm(x,p.b),qa(x,p.b)),
  (p,x)=>V_r18math5(qd(qm(x,p.b),qa(x,p.b)),[[qd(qa(x,p.b),Q(2)),'the crossing is taken halfway up, the mean of the heights'],[qd(qlt_r18math5(x,p.b)?x:p.b,Q(2)),'the crossing is taken at half the lower height'],[qd(qm(x,p.b),qlt_r18math5(x,p.b)?qa(p.b,qm(x,Q(-1))):qa(x,qm(p.b,Q(-1)))),'the reciprocals are taken away, not added'],[qm(x,p.b),'the product of the heights is not shared by their sum']],'metres'));
function qlt_r18math5(a,b){ return a.p*b.q<b.p*a.q; }
/* bisector-ratio: side BC to BD, cut by the bisector at A in the ratio AB : AC */
T('18·math5.bisect','18·math5','metres','metres','the bisector-ratio technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18math5(q.v)>1000) return null; const m=pk([[2,1],[3,1],[3,2],[4,3],[5,3],[1,2],[2,3],[5,4]].filter(([cc,bb])=>OK_r18math5(qd(qm(q.v,Q(cc)),Q(bb+cc)),'metres'))); return m?{c:m[0],b:m[1]}:null; },
  p=>'that is the side BC of a triangular plot whose fences AB and AC are in the ratio '+p.c+' to '+p.b+'; the line halving the angle at A meets BC at D, cutting it in the ratio of the two sides that make the angle: find BD in metres',
  (p,x)=>qd(qm(x,Q(p.c)),Q(p.b+p.c)),
  (p,x)=>V_r18math5(qd(qm(x,Q(p.c)),Q(p.b+p.c)),[[qd(qm(x,Q(p.b)),Q(p.b+p.c)),'the ratio is turned round, putting D nearer the longer side'],[qd(x,Q(2)),'the bisector is taken to end at the middle of BC'],[qd(qm(x,Q(p.c)),Q(p.b)),'the ratio of the sides is used as a share of BC']],'metres'));
/* perimeter-halving: side BC to BD, the splitter from A ending s − c from B */
T('18·math5.split','18·math5','metres','metres','the perimeter-halving technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18math5(q.v)>1000) return null; const t=pk(SH_r18math5.filter(([a,b,cc])=>{ const k=qd(q.v,Q(a)); return OK_r18math5(qm(k,Q(b)),'metres')&&OK_r18math5(qm(k,Q(cc)),'metres')&&OK_r18math5(qm(k,Q(a+b-cc,2)),'metres'); })); if(!t) return null; const k=qd(q.v,Q(t[0])); return {b:qm(k,Q(t[1])),c:qm(k,Q(t[2])),t}; },
  p=>'that is the side BC of a triangular yard whose other sides are CA = '+DC_r18math5(p.b)+' m and AB = '+DC_r18math5(p.c)+' m; two painters start at A, one each way round, painting equal lengths, and meet on BC at the foot of the splitter from A, where the two ways round are equal: find how far that foot is from B, in metres',
  (p,x)=>qd(qa(qa(x,p.b),qm(p.c,Q(-1))),Q(2)),
  (p,x)=>V_r18math5(qd(qa(qa(x,p.b),qm(p.c,Q(-1))),Q(2)),[[qd(x,Q(2)),'the splitter is taken to end at the middle of BC'],[qd(qa(qa(x,p.c),qm(p.b,Q(-1))),Q(2)),'s − b is taken for s − c, measuring from C'],[qd(qa(qa(x,p.b),p.c),Q(2)),'half the fence, s, is given, not what is left after AB']],'metres'));
/* touching-centre: side CA to the touching segment from B, s − b */
T('18·math5.touch','18·math5','metres','metres','the touching-centre technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18math5(q.v)>1000) return null; const t=pk(SH_r18math5.filter(([a,b,cc])=>{ const k=qd(q.v,Q(b)); return OK_r18math5(qm(k,Q(a)),'metres')&&OK_r18math5(qm(k,Q(cc)),'metres')&&OK_r18math5(qm(k,Q(a+cc-b,2)),'metres'); })); if(!t) return null; const k=qd(q.v,Q(t[1])); return {a:qm(k,Q(t[0])),c:qm(k,Q(t[2]))}; },
  p=>'that is the side CA of a triangular garden whose other sides are BC = '+DC_r18math5(p.a)+' m and AB = '+DC_r18math5(p.c)+' m; a round pond touches all three sides, and the two touching segments from B to the pond are each half the perimeter less CA: find one of them in metres',
  (p,x)=>qd(qa(qa(p.a,p.c),qm(x,Q(-1))),Q(2)),
  (p,x)=>V_r18math5(qd(qa(qa(p.a,p.c),qm(x,Q(-1))),Q(2)),[[qd(p.c,Q(2)),'each touching segment is taken as half its side'],[qd(qa(qa(p.a,p.c),x),Q(2)),'half the perimeter is given, with nothing taken off'],[qd(qa(qa(x,p.c),qm(p.a,Q(-1))),Q(2)),'BC is taken off instead of CA']],'metres'));
//@src
S('18·math5.s_lane','18·math5','metres','a ladder in a lane',()=>{ const n=pk([2,3,4,6,8,9,12]), w=pk(WHO); return {v:Q(n),story:w+' leans a ladder across a narrow lane at '+AT()+': it touches the far wall '+n+' m up.'}; });
S('18·math5.s_fence','18·math5','metres','a side of a yard',()=>{ const n=pk([5,10,12,15,20,24,30,40]), w=pk(WHO); return {v:Q(n),story:w+' measures one side of a triangular yard at '+AT()+': '+n+' metres.'}; });
