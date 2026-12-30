/* 33·inde3 How Does a Food Plant Boil Down, Freeze and Clean Its Lines? (industrial engineering, rung 33). Techniques: effect,
   freezing-time, front-drying, cleaning-set, lifting.
   Numbers only from the page: 20 t an hour of skim milk from 9 to 45 parts in a hundred leaves 16 t of water; n effects need
   about 16/n t of steam and n times one effect's 149 m² of area; the best n is the root of a/b (2.9 M over 0.15 M); a slab's
   freeze time is a film part growing with its thickness and a layer part with its square; 2 mm dried in 1 h, so 10 mm in 25 h;
   a fixed spray ball 30 litres a minute for each metre round a tank; a deposit soaks in δ²/D, D = 10⁻¹⁰ m² a second, 0.5 mm in
   2500 s; the best run √(t₀/c), 2 h and 1/128 giving 16 h. Other feeds, counts and parts are cases.
   No link: the pipe circuit's flow (it needs π for the bore's area); the push of a warmer front (38 and 103 Pa give no clean
   ratio). */
//@nl
const W_r33inde3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const RT_r33inde3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* effect: the number of effects that makes a/n + bn least, n = √(a/b) */
nl('33·inde3.effects',{cite:'the effect technique',mk:()=>({}),
  say:(p,x,nm)=>'an evaporator’s steam would cost '+nm+' times as much a year with one effect as each effect costs a year in vessel, area and upkeep, and n effects cut the steam to a share 1/n; the total a/n + bn is least where its slope is 0: give that number of effects',
  f:x=>{ const r=RT_r33inde3(x); return r&&qlt(Q(1),r)?r:null; },
  w:x=>{ const r=RT_r33inde3(x); if(!r) return []; return W_r33inde3(r,[['the root is not taken',x],['the ratio is halved, as if the slope were a ÷ 2b',qd(x,Q(2))],['the root is doubled',qm(r,Q(2))],['one effect less is taken, to be safe',qsub(r,Q(1))]]); },
  ln:(x,p,r)=>'−a/n² + b = 0, n = √(a/b) = √'+qs(x)+' = '+r});
/* freezing-time: a pack k times as thick, film part × k, frozen-layer part × k² */
nl('33·inde3.freeze',{cite:'the freezing-time technique',mk:()=>({c:pick([1,2,3,4,5,6]),k:pick([Q(2),Q(3),Q(1,2)])}),
  say:(p,x,nm)=>'a slab’s freeze time, in minutes, is its film part, '+nm+', plus its frozen layer’s part, '+p.c+'; give the freeze time in minutes for a slab of the same food '+({'2':'twice','3':'three times','1/2':'half'}[qs(p.k)])+' as thick in the same air',
  f:(x,p)=>{ if(!(x.p>0)) return null; return qa(qm(x,p.k),qm(Q(p.c),qm(p.k,p.k))); },
  w:(x,p)=>W_r33inde3(qa(qm(x,p.k),qm(Q(p.c),qm(p.k,p.k))),[['both parts are taken to grow as the thickness squared',qm(qa(x,Q(p.c)),qm(p.k,p.k))],['both parts are taken to grow as the thickness',qm(qa(x,Q(p.c)),p.k)],['the film part is taken to stay as it was',qa(x,qm(Q(p.c),qm(p.k,p.k)))],['the parts are swapped: the film’s squared, the layer’s not',qa(qm(x,qm(p.k,p.k)),qm(Q(p.c),p.k))]]),
  ln:(x,p,r)=>qs(x)+' · '+qs(p.k)+' + '+p.c+' · '+qs(p.k)+'² = '+r});
/* lifting: the run that makes product the largest share of the time, t = √(t₀/c) */
nl('33·inde3.run',{cite:'the lifting technique',mk:()=>({c:pick([[1,128],[1,32],[1,8],[1,2]])}),
  say:(p,x,nm)=>'a plant’s clean after a run of t hours takes '+nm+' fixed hours of rinses and warming plus '+p.c[0]+'/'+p.c[1]+' × t² hours of soaking; give the run t, in hours, that keeps it making product the largest share of the time',
  f:(x,p)=>{ if(!(x.p>0)) return null; return RT_r33inde3(qm(x,Q(p.c[1],p.c[0]))); },
  w:(x,p)=>{ const r=RT_r33inde3(qm(x,Q(p.c[1],p.c[0]))); if(!r) return []; return W_r33inde3(r,[['the root is not taken',qm(x,Q(p.c[1],p.c[0]))],['the run is set equal to the clean’s fixed part',x],['half the root is taken',qd(r,Q(2))],['the run is taken as twice the root',qm(r,Q(2))]]); },
  ln:(x,p,r)=>'t = √(t₀ ÷ c) = √('+qs(x)+' × '+p.c[1]+') = '+r});
sd('33·inde3.seed','33·inde3','cost ratios, fixed hours and film parts',()=>pick([pick([4,9,16,25,36,49]),pick([2,8,Q(1,2),Q(9,2),Q(9,8)]),pick([3,5,8,10,12,20])]));
//@st
const SI_r33inde3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(!isFinite(n)||!isFinite(d)) continue; if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r33inde3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&v.p/v.q<=99999&&SI_r33inde3(v);
const V_r33inde3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r33inde3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r33inde3=a=>a.p/a.q;
/* effect: tonnes of feed to tonnes of water boiled off, solids kept, x(1 − a/b) */
const WB_r33inde3=(x,c)=>{ const r=qm(x,Q(c[1]-c[0],c[1])); return [r,V_r33inde3(r,[[qm(x,Q(c[0],c[1])),'the product is taken for the water'],[qm(x,Q(c[1]-c[0],100)),'the parts in a hundred are taken off as if they were a share of the feed'],[qm(x,Q(c[1],c[0])),'the ratio of the two strengths is turned over'],[x,'the whole feed is taken to boil off']])]; };
T('33·inde3.water','33·inde3','tonnes','tonnes','the effect technique',
  q=>{ const t=F_r33inde3(q.v); if(t<1||t>500) return null; const c=pk([[9,45],[10,50],[8,40],[12,48],[9,36],[10,40],[6,30],[12,36]].filter(c=>{ const [r,w]=WB_r33inde3(q.v,c); return OKS_r33inde3(r)&&w.length===3; })); return c?{c}:null; },
  p=>'that is the skim milk fed to an evaporator, '+p.c[0]+' parts of solids in a hundred, and it leaves at '+p.c[1]+' parts in a hundred; the solids stay: find the tonnes of water boiled off',
  (p,x)=>WB_r33inde3(x,p.c)[0],
  (p,x)=>WB_r33inde3(x,p.c)[1]);
/* effect: tonnes of water to tonnes of steam with n effects, each kilogram of steam boiling about n */
T('33·inde3.steam','33·inde3','tonnes','tonnes','the effect technique',
  q=>{ const t=F_r33inde3(q.v); if(t<1||t>500) return null; const n=pk([2,3,4,5,6,7].filter(n=>OKS_r33inde3(qd(q.v,Q(n)))&&V_r33inde3(qd(q.v,Q(n)),[[qm(q.v,Q(n)),''],[qd(q.v,Q(n+1)),''],[q.v,'']]).length===3)); return n?{n}:null; },
  p=>'that is the water an evaporator must boil off, in a row of '+p.n+' effects, the vapour of each boiling the next, so each kilogram of steam boils about one kilogram in every effect: find the tonnes of steam',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r33inde3(qd(x,Q(p.n)),[[qm(x,Q(p.n)),'more effects are taken to need more steam'],[qd(x,Q(p.n+1)),'the condenser is counted as one more effect'],[x,'the steam is taken to boil only the first effect’s share, as in one vessel']]));
/* effect: square metres of one effect to the row's area, n times */
T('33·inde3.area','33·inde3','square metres','square metres','the effect technique',
  q=>{ const a=F_r33inde3(q.v); if(a<5||a>900) return null; const n=pk([2,3,4,5,6].filter(n=>OKS_r33inde3(qm(q.v,Q(n)))&&V_r33inde3(qm(q.v,Q(n)),[[q.v,''],[qd(q.v,Q(n)),''],[qm(q.v,Q(n*n)),'']]).length===3)); return n?{n}:null; },
  p=>'that is the heating area one effect alone would need; a row of '+p.n+' effects shares the same temperature gap, each passing about 1/'+p.n+' of the heat across 1/'+p.n+' of the gap: find the area of the whole row in square metres',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r33inde3(qm(x,Q(p.n)),[[x,'the row is taken to need no more area than one effect'],[qd(x,Q(p.n)),'each effect is taken to need a share of the area'],[qm(x,Q(p.n*p.n)),'the area is taken to grow as the square of the effects']]));
/* front-drying: a tray's depth in millimetres to the hours to dry it, 2 mm in 1 h, so (d/2)² hours */
T('33·inde3.dry','33·inde3','millimetres','hours','the front-drying technique',
  (q,c)=>{ const d=F_r33inde3(q.v); if(d<1||d>40) return null; const r=qd(qm(q.v,q.v),Q(4)); return OKS_r33inde3(r)&&V_r33inde3(r,[[qd(q.v,Q(2)),''],[qm(q.v,q.v),''],[qd(qm(q.v,q.v),Q(2)),'']]).length===3?{}:null; },
  ()=>'that is the depth of fruit on a freeze dryer’s tray, whose ice front was measured to move 2 mm down in the first hour, the dried layer above it resisting in step with its thickness: find the hours to dry the whole depth',
  (p,x)=>qd(qm(x,x),Q(4)),
  (p,x)=>V_r33inde3(qd(qm(x,x),Q(4)),[[qd(x,Q(2)),'the depth is taken to grow in step with the time'],[qm(x,x),'the depth is squared but the 2 mm is not'],[qd(qm(x,x),Q(2)),'the depth squared is divided by 2, not by 2 squared']]));
/* cleaning-set: metres round a tank to litres a minute for a fixed spray ball, 30 for each metre */
T('33·inde3.spray','33·inde3','metres','litres a minute','the cleaning-set technique',
  q=>{ const m=F_r33inde3(q.v); return m>=1&&m<=30&&OKS_r33inde3(qm(q.v,Q(30)))?{}:null; },
  ()=>'that is the distance round a tank cleaned by a fixed spray ball, which wets its walls with a falling film at about 30 litres a minute for each metre round: find the flow it needs in litres a minute',
  (p,x)=>qm(x,Q(30)),
  (p,x)=>V_r33inde3(qm(x,Q(30)),[[qd(x,Q(30)),'the distance is divided by 30'],[qa(x,Q(30)),'the 30 is added'],[qm(x,Q(1800)),'the 30 litres are taken a second, and turned into a minute']]));
const SK_r33inde3=x=>{ const r=qm(qm(x,x),Q(10000)); return V_r33inde3(r,[[qm(x,Q(10000)),'the thickness is not squared'],[qd(r,Q(4)),'half the thickness is used, as if soaked from both faces'],[qm(r,Q(4)),'the thickness is doubled before squaring'],[qd(r,Q(60)),'the soak is given in minutes, not seconds']]); };
/* lifting: a deposit's thickness in millimetres to the caustic's soak time δ²/D in seconds, D = 10⁻¹⁰ */
T('33·inde3.soak','33·inde3','millimetres','seconds','the lifting technique',
  (q,c)=>{ const d=F_r33inde3(q.v); if(d<0.05||d>3) return null; const r=qm(qm(q.v,q.v),Q(10000)); return OKS_r33inde3(r)&&SK_r33inde3(q.v).length===3?{}:null; },
  ()=>'that is the thickness of a baked milk deposit on an evaporator’s tube, which hot caustic swells from its face inward, spreading at D = 10⁻¹⁰ square metres a second, before the flow can lift it; the soak lasts about the thickness squared over D: find it in seconds',
  (p,x)=>qm(qm(x,x),Q(10000)),
  (p,x)=>SK_r33inde3(x));
//@src
S('33·inde3.s_feed','33·inde3','tonnes','an hour of skim milk',()=>{ const n=pk([10,15,20,25,30,40]), w=pk(WHO); return {v:Q(n),story:w+' reads the intake meter of a dairy at '+AT()+': an hour brings '+n+' tonnes of skim milk.'}; });
S('33·inde3.s_tray','33·inde3','millimetres','a tray of fruit to dry',()=>{ const n=pk([4,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' spreads sliced strawberries on a freeze dryer’s tray at '+AT()+': '+n+' mm deep.'}; });
S('33·inde3.s_dep','33·inde3','millimetres','a baked deposit',()=>{ const n=pk([[Q(1,5),'0.2'],[Q(3,10),'0.3'],[Q(2,5),'0.4'],[Q(1,2),'0.5'],[Q(1),'1']]), w=pk(WHO); return {v:n[0],story:w+' gauges the milk deposit baked onto an evaporator’s tube at '+AT()+': '+n[1]+' mm thick.'}; });
