/* 24·inde2 How Does a Car Body Get Painted on a Moving Line? (industrial engineering, rung 24). Techniques: paint-shop, booth,
   flash, self-stopping, oven. Numbers only from the page: skids 6 m apart at 60 bodies an hour, 6 m a minute; dips of 3 min (18 m),
   oven 30 min (180 m); booth 5 × 30 m at 0.4 m a second, 60 m³ a second; coat 0.8 L of solids at half solids, landed share 0.7
   (charged cups) or 0.4 (plain gun); w′ = −0.5w; x² = 2ct, 20 µm at c ≈ 1.67 (5/3) µm² a second. Other spacings, rates and
   amounts are made-up cases.
   No link: the oven technique's time to the bake temperature, (1/k) ln(165/20), is not exact. The flash link takes times of
   2 ln 2ⁿ minutes so the water left is exact. */
//@st
const SI_r24inde2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24inde2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24inde2(v)&&qf(v)<=99999;
const V_r24inde2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24inde2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* paint-shop: metres of skid spacing to metres a minute, at n bodies an hour */
T('24·inde2.speed','24·inde2','metres','metres a minute','the paint-shop technique',
  q=>{ const n=pk([30,40,45,90,120].filter(n=>qf(q.v)<=60&&OK_r24inde2(qm(q.v,Q(n,60))))); return n?{n}:null; },
  p=>'that is the spacing of skids following one another along a paint line that takes '+p.n+' bodies an hour: find the line speed in metres a minute',
  (p,x)=>qm(x,Q(p.n,60)),
  (p,x)=>V_r24inde2(qm(x,Q(p.n,60)),[[qm(x,Q(p.n)),'the speed an hour is given as a minute’s'],[qm(x,Q(60,p.n)),'the bodies an hour are put below'],[Q(p.n,60),'the spacing is left out, giving bodies a minute']]));
/* paint-shop: metres a minute to metres of stage, line speed times the stage's time */
T('24·inde2.stage','24·inde2','metres a minute','metres','the paint-shop technique',
  q=>{ const t=pk([2,3,4,5,10,20,30].filter(t=>OK_r24inde2(qm(q.v,Q(t)))&&qf(q.v)*t<=2000)); return t?{t}:null; },
  p=>'that is the speed of a paint line that never stops, and a stage must hold each body for '+p.t+' minutes: find the stage’s length in metres',
  (p,x)=>qm(x,Q(p.t)),
  (p,x)=>V_r24inde2(qm(x,Q(p.t)),[[Q(p.t),'the stage is taken to be as long as its time'],[qd(x,Q(p.t)),'the speed is divided by the time'],[qm(x,Q(60*p.t)),'the time is put in seconds against a speed a minute']]));
/* booth: square metres of floor to cubic metres a second of air, falling at 0.4 m a second */
T('24·inde2.booth','24·inde2','square metres','cubic metres a second','the booth technique',
  q=>OK_r24inde2(qm(q.v,Q(2,5)))&&qf(q.v)<=1000?{}:null,
  ()=>'that is the floor of a downdraft spray booth, and clean air must fall through it at 0.4 m a second: find the air it moves, in cubic metres a second',
  (p,x)=>qm(x,Q(2,5)),
  (p,x)=>V_r24inde2(qm(x,Q(2,5)),[[x,'the falling speed is left out'],[qd(x,Q(2,5)),'the floor is divided by the speed'],[qm(x,Q(4)),'0.4 is read as 4']]));
/* booth: litres of dry solids to litres sprayed, over the solids share and the landed share */
T('24·inde2.paint','24·inde2','litres','litres','the booth technique',
  q=>{ const c=pk([[Q(1,2),Q(7,10),'charged spinning cups land'],[Q(1,2),Q(2,5),'a plain air gun lands'],[Q(2,5),Q(7,10),'charged spinning cups land'],[Q(2,5),Q(2,5),'a plain air gun lands']].filter(([s,l])=>OK_r24inde2(qd(q.v,qm(s,l)))&&qf(q.v)<=50)); return c?{s:c[0],l:c[1],g:c[2]}:null; },
  p=>'that is the dry coat a body needs, as solids; the paint is '+qs(p.s)+' solids and '+p.g+' '+qs(p.l)+' of what is sprayed: find the litres sprayed',
  (p,x)=>qd(x,qm(p.s,p.l)),
  (p,x)=>V_r24inde2(qd(x,qm(p.s,p.l)),[[qd(x,p.s),'the paint that misses is forgotten'],[qd(x,p.l),'the solids share is forgotten'],[qm(x,qm(p.s,p.l)),'the shares multiply instead of divide']]));
/* flash: grams of water to grams left after 2 ln 2ⁿ minutes, w′ = −0.5w */
T('24·inde2.flash','24·inde2','grams','grams','the flash technique',
  q=>{ const n=pk([1,2,3].filter(n=>qf(q.v)<=2000&&OK_r24inde2(qd(q.v,Q(Math.pow(2,n)))))); return n?{n}:null; },
  p=>'that is the water in a fresh water-borne coat on a body, leaving at a rate of half of what is left each minute, w′ = −0.5w: find the grams left after 2 ln '+Math.pow(2,p.n)+' minutes',
  (p,x)=>qd(x,Q(Math.pow(2,p.n))),
  (p,x)=>V_r24inde2(qd(x,Q(Math.pow(2,p.n))),[[qd(x,Q(Math.pow(2,p.n-1))),'one halving is missed'],[qm(x,Q(Math.pow(2,p.n)-1,Math.pow(2,p.n))),'the water gone is given, not the water left'],[qd(x,Q(Math.pow(2,p.n+1))),'one halving too many is taken'],[qd(x,Q(2*p.n+1)),'the water is taken to leave at a steady rate']]));
/* self-stopping: micrometres of e-coat to seconds, x² = 2ct */
T('24·inde2.ecoat','24·inde2','micrometres','seconds','the self-stopping technique',
  (q,c)=>{ const k=pk([Q(5,3),Q(1),Q(2),Q(5,2)].filter(k=>qf(q.v)<=40&&OK_r24inde2(qd(qm(q.v,q.v),qm(Q(2),k))))); return k?{k}:null; },
  p=>'that is the thickness wanted of a dipped coat that resists its own current, so its rate goes as one over its thickness, x′ = c ÷ x from bare, with c = '+qs(p.k)+(qe(p.k,Q(1))?' square micrometre':' square micrometres')+' a second: find the seconds it takes',
  (p,x)=>qd(qm(x,x),qm(Q(2),p.k)),
  (p,x)=>V_r24inde2(qd(qm(x,x),qm(Q(2),p.k)),[[qd(qm(x,x),p.k),'the 2 is left out'],[qd(x,p.k),'the thickness is taken to grow in step with time'],[qd(qm(x,x),qm(Q(4),p.k)),'the 2 is squared']]));
//@src
S('24·inde2.s_skid','24·inde2','metres','a paint line’s skids',()=>{ const n=pk([4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' measures the skids on a paint line at '+AT()+': they follow one another '+n+' m apart.'}; });
S('24·inde2.s_booth','24·inde2','square metres','a spray booth’s floor',()=>{ const n=pk([100,120,150,200]), w=pk(WHO); return {v:Q(n),story:w+' paces out the floor of a spray booth at '+AT()+': '+n+' square metres.'}; });
