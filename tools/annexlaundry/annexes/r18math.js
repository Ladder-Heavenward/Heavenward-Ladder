/* 18·math Can Any Shape Be Cut and Rebuilt as a Square? (mathematics, rung 18). Techniques: rebuild, square-side, two-readings,
   picture-sum, dot-count, bent-edge. Numbers only from the page: a tangram of 64 cm², a strip 8 by 2 rebuilt as a square 4 by 4; a
   triangle cut at half its height into a rectangle β × h/2; legs 3 and 4 round a square of 7, 49 = 24 + c²; odd numbers 1 + 3 + 5 + 7
   = 16; cubes add to T², T = n(n + 1)/2 (1 + 8 + 27 = 36); an allotment with I = 22 and B = 18, area I + B/2 − 1 = 30 square metres;
   pieces with rise 3 over run 8 and 2 over run 5, points (0, 0), (8, 3), (13, 5) with sliver ½. Square sides only where the root is
   exact. All techniques linked; no new units. */
//@nl
const W3_r18math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only for a positive amount in hand, and only when three distinct slips survive */
const NL_r18math=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||!(R.q>=1)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
const RT_r18math=n=>{ if(!(n>=0)||!Number.isInteger(n)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* rebuild: a triangle cut at half its height and rebuilt as a rectangle on its base, base × height ÷ 2 */
NL_r18math('18·math.halfcut',{cite:'the rebuild technique',mk:()=>({b:pick([2,3,4,5,6,8,10])}),
  say:(p,x,nm)=>'a triangle with base '+p.b+' and height '+nm+' is cut across at half its height, and the two little top pieces swing down beside the bottom part to make a rectangle on the same base; give the rectangle’s area',
  f:(x,p)=>x.q<=2&&qlt(x,Q(100))?qm(Q(p.b),qd(x,Q(2))):null,
  w:(x,p)=>W3_r18math(qm(Q(p.b),qd(x,Q(2))),[['the height is not halved',qm(Q(p.b),x)],['the base is halved as well',qm(Q(p.b),qd(x,Q(4)))],['only the half height is given',qd(x,Q(2))]]),
  ln:(x,p,r)=>p.b+' × '+qs(x)+' ÷ 2 = '+r});
/* square-side: the side of the square with a rectangle's area, the root of p × q, only where it is exact */
NL_r18math('18·math.side',{cite:'the square-side technique',mk:()=>({k:pick([4,9,16])}),
  say:(p,x,nm)=>'a polygon is rebuilt as a rectangle '+nm+' wide and '+p.k+' times as long; give the side of the square with its area, the height √(pq) that the circle drawn on the two sides end to end cuts off',
  f:(x,p)=>qlt(x,Q(100))?qm(x,Q(RT_r18math(p.k))):null,
  w:(x,p)=>W3_r18math(qm(x,Q(RT_r18math(p.k))),[['the area is given, not its root',qm(qm(x,x),Q(p.k))],['the two sides are added and halved',qm(x,Q(p.k+1,2))],['the area is shared over the four sides',qm(qm(x,x),Q(p.k,4))],['the sides are added',qm(x,Q(p.k+1))]]),
  ln:(x,p,r)=>'√('+qs(x)+' × '+qs(qm(x,Q(p.k)))+') = '+r});
/* two-readings: four right triangles of legs a and b round a square, (a + b)² = 2ab + c², so c² */
NL_r18math('18·math.read2',{cite:'the two-readings technique',mk:()=>({k:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'four right triangles with legs '+nm+' and '+p.k+' are set round a tilted square inside a square of side '+nm+' + '+p.k+'; read the area as the whole and as the pieces, and give the tilted square’s area, c²',
  f:(x,p)=>{ const n=wh(x); return n&&n<=25?Q(n*n+p.k*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18math(Q(n*n+p.k*p.k),[['the whole is given, not the tilted square',(n+p.k)*(n+p.k)],['the four triangles are given',2*n*p.k],['each triangle is counted whole, not half',(n+p.k)*(n+p.k)-4*n*p.k],['only two triangles are taken off',(n+p.k)*(n+p.k)-n*p.k]]); },
  ln:(x,p,r)=>'('+qs(x)+' + '+p.k+')² − 4 × ½ × '+qs(x)+' × '+p.k+' = '+r});
/* picture-sum: the first n odd numbers, n bands, make an n by n square */
NL_r18math('18·math.odds',{cite:'the picture-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'tiles are laid from a corner in L-shaped bands of 1, 3, 5, … , each band one odd number; give how many tiles '+nm+' bands make',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W3_r18math(Q(n*n),[['only the last band is counted',2*n-1],['one band too many is counted',(n+1)*(n+1)],['the bands are taken as 1, 2, 3, …',n*(n+1)/2],['the square is taken to have side one less',(n-1)*(n-1)]]); },
  ln:(x,p,r)=>'1 + 3 + … + '+(2*wh(x)-1)+' = '+qs(x)+'² = '+r});
/* picture-sum: the cubes from 1 up add to the square of 1 + 2 + ... + n */
NL_r18math('18·math.cubes',{cite:'the picture-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'the cubes 1³ + 2³ + … are drawn as L bands round a square whose side is 1 + 2 + … ; give the sum of the cubes up to '+nm+'³',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=7?Q(Math.pow(n*(n+1)/2,2)):null; },
  w:x=>{ const n=wh(x), T=n*(n+1)/2; return W3_r18math(Q(T*T),[['the side is given, not its square',T],['only the last cube is counted',n*n*n],['the side is taken as n²',n*n*n*n],['one cube too few is added',T*T-n*n*n]]); },
  ln:(x,p,r)=>{ const n=wh(x), T=n*(n+1)/2; return '(1 + 2 + … + '+n+')² = '+T+'² = '+r; }});
/* dot-count: a grid polygon's area from its dots, I + B/2 − 1 */
NL_r18math('18·math.dots',{cite:'the dot-count technique',mk:()=>({B:pick([3,4,5,6,8,10,12,18])}),
  say:(p,x,nm)=>'a grid polygon without holes has '+nm+' dots inside and '+p.B+' dots on its edge; give its area',
  f:(x,p)=>{ const n=wh(x); return n&&n<=200?qa(x,Q(p.B-2,2)):null; },
  w:(x,p)=>W3_r18math(qa(x,Q(p.B-2,2)),[['every dot is counted whole',qa(x,Q(p.B))],['the one is not taken away',qa(x,Q(p.B,2))],['the edge dots are counted whole and one taken away',qa(x,Q(p.B-1))],['the inside dots are halved too',qa(qd(x,Q(2)),Q(p.B-2,2))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.B+'/2 − 1 = '+r});
/* bent-edge: the area test on (0, 0), (a, b) and (c, d), half of |ad − bc|; 0 only when the points are in line */
NL_r18math('18·math.sliver',{cite:'the bent-edge technique',mk:()=>pick([{a:8,b:3,c:13},{a:5,b:2,c:8},{a:3,b:1,c:5},{a:5,b:2,c:13},{a:8,b:3,c:21}]),
  say:(p,x,nm)=>'an edge that looks straight runs through (0, 0), ('+p.a+', '+p.b+') and ('+p.c+', '+nm+'); give the area of the triangle on the three points, the sliver the bend hides',
  f:(x,p)=>{ const n=wh(x); if(!n||n>40) return null; const d=Math.abs(p.a*n-p.b*p.c); return d?Q(d,2):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18math(Q(Math.abs(p.a*n-p.b*p.c),2),[['the half is left off',Math.abs(p.a*n-p.b*p.c)],['the cross products are added',Q(p.a*n+p.b*p.c,2)],['the slopes’ difference is given',Math.abs(n*p.a-p.b*p.c)/(p.a*p.c)>0?Q(Math.abs(n*p.a-p.b*p.c),p.a*p.c):null],['the products are crossed the wrong way',Q(Math.abs(p.a*p.b-n*p.c),2)]]); },
  ln:(x,p,r)=>'½ × |'+p.a+' × '+qs(x)+' − '+p.b+' × '+p.c+'| = '+r});
sd('18·math.counts','18·math','sides, bands and dots',()=>pick([pick([2,3,4,5,6,7]),pick([8,12,16,18,22,32]),pick([5,8,13,2,4])]));
//@st
const B_r18math=BigInt, PR_r18math=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18math={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: an SI unit 1.0 to 999.9 with a front part, any other unit nice() and four figures at most */
const S4_r18math=v=>{ if(v.q!==1) return true; return String(v.p).replace(/0+$/,'').length<=4; };
const OK_r18math=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18math){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18math[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&S4_r18math(v); const [lo,hi]=BS_r18math[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18math(Math.round(v.p)), d=B_r18math(v.q); if(k>=0) n*=B_r18math(10)**B_r18math(k); else d*=B_r18math(10)**B_r18math(-k); if(n%d!==B_r18math(0)) continue; const t=n/d; if(t>=B_r18math(10)&&t<B_r18math(10000)) return true; } return false; };
const V_r18math=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18math(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r18math=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r18math(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r18math=(a,b)=>qa(a,qn(b)), DS_r18math=v=>String(+(v.p/v.q).toFixed(4));
/* rebuild: a polygon's area rebuilt as a strip of a chosen width, its length the area over the width */
const F_r18math_strip=(p,x)=>qd(x,Q(p.w)),
  W_r18math_strip=(p,x)=>V_r18math(F_r18math_strip(p,x),[[qm(x,Q(p.w)),'the area is multiplied by the width'],[x,'the strip is taken as 1 m wide'],[qd(x,Q(2*p.w)),'the area is halved as if the strip were a triangle']],'metres');
T('18·math.strip','18·math','square metres','metres','the rebuild technique',
  q=>PK_r18math([2,3,4,5].map(w=>({w})),F_r18math_strip,W_r18math_strip,'metres',q),
  p=>'that is the area of a plot whose outline is a polygon, cut along straight lines and rebuilt, slid and turned, as one strip '+p.w+' m wide; rebuilds keep their area: find the strip’s length in metres',
  F_r18math_strip,W_r18math_strip);
/* square-side: an area to the side of the square that has it, only where the root is exact */
const RT_r18math_st=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
const F_r18math_sq=(p,x)=>RT_r18math_st(x),
  W_r18math_sq=(p,x)=>V_r18math(F_r18math_sq(p,x),[[qd(x,Q(4)),'the area is shared over the four sides, as if it were the perimeter'],[qd(x,Q(2)),'the area is halved'],[x,'the area is taken as the side']],'metres');
T('18·math.sq','18·math','square metres','metres','the square-side technique',
  (q,c)=>RT_r18math_st(q.v)&&qf(q.v)>1?PK_r18math([{}],F_r18math_sq,W_r18math_sq,'metres',q):null,
  ()=>'that is the area of a plot rebuilt as a square of the same area; its side is the root of the area, the length a straightedge and compass can draw: find the side in metres',
  F_r18math_sq,W_r18math_sq);
//@src
S('18·math.s_plot','18·math','square metres','a plot on squared paper',()=>{ const n=pk([16,25,30,36,48,49,64,100]), w=pk(WHO); return {v:Q(n),story:w+' draws an allotment on squared paper at '+AT()+', every fence post on a grid crossing, and counts its dots: '+n+' square metres.'}; });
