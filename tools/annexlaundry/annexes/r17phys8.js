/* 17·phys8 How Hard Does the Wind Push? (earth and weather, rung 17). Techniques: two-height, gust, tail-wind, drop-wind, uprooting,
   diagonal-wind. Numbers only from the page: speed grows with the log of height, so heights in equal factors (10, 40, 160 m) give
   equal steps of speed (6.0 and 7.2 m/s); gust ratios about 1.1 (a minute), 1.25 (sea), 1.4 to 1.5 (three seconds), the peak push the
   mean push times the gust ratio squared; drag left (air speed over running speed)²; top wind as about the square root of the drop;
   crown push ½ρCAv² with ρ 1.2 and C 0.5 (30 m², 12 m up), turning effects about the plate's downwind edge, weight × g × half the
   plate (9.8, 1.5 m). Made-up cases: other crowns, plates, running speeds and winds.
   No link: the diagonal-wind technique's 0.71 is the side of a square over its diagonal, a root (rung 18); the two-height technique's
   still height (10 e^(−6.93)) and the drop-wind fit (0.53, 12.3) are not exact, so the profile is linked through equal factors and the
   drop-wind through the square root. No new units. */
//@nl
const W3_r17phys8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when its input is positive and three distinct slips survive */
const NL_r17phys8=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
/* gust: the peak push over the mean push is the gust ratio squared */
NL_r17phys8('17·phys8.gustpush',{cite:'the gust technique',mk:()=>({}),
  say:(p,x,nm)=>'a wind’s strongest three-second average is '+nm+' times its ten-minute mean; give how many times the mean push the peak push is',
  f:x=>qpos(x)&&x.q<=3&&qlt(Q(1),x)&&qlt(x,Q(3))?qm(x,x):null,
  w:x=>W3_r17phys8(qm(x,x),[['the push is taken to grow as the speed',x],['the push is taken to grow as the cube, as power does',qm(x,qm(x,x))],['the ratio is doubled, not squared',qm(x,Q(2))],['the push is taken to grow as the root of the speed',null]]),
  ln:(x,p,r)=>qs(x)+'² = '+r});
/* tail-wind: the drag left in a following wind, ((v − w)/v)², or raised in a head wind, ((v + w)/v)²; the wind is a half or a third of the running speed */
const WD_r17phys8=(x,p)=>{ const v=wh(x); if(!v||v<3||v>12) return null; const w=v*p.fr; return Number.isInteger(w)&&w>=1&&w<=4?w:null; };
NL_r17phys8('17·phys8.drag',{cite:'the tail-wind technique',mk:()=>({fr:pick([1/2,1/3]),head:pick([0,1])}),
  say:(p,x,nm)=>'a runner goes at '+nm+' m/s into '+(p.head?'a head wind':'a following wind')+' of '+((x&&WD_r17phys8(x,p))||'a '+(p.fr===1/2?'half':'third')+' of that many')+' m/s; drag goes as the square of the air speed; give the drag as a share of the drag in still air',
  f:(x,p)=>{ const w=WD_r17phys8(x,p); if(!w) return null; const v=wh(x), a=p.head?v+w:v-w; return Q(a*a,v*v); },
  w:(x,p)=>{ const v=wh(x), w=WD_r17phys8(x,p), a=p.head?v+w:v-w, b=p.head?v-w:v+w; return W3_r17phys8(Q(a*a,v*v),[['the square is forgotten',Q(a,v)],['the wind is taken the wrong way',Q(b*b,v*v)],['the wind is taken off the drag share, not the speed',p.head?qa(Q(1),Q(w*w,v*v)):qsub(Q(1),Q(w*w,v*v))],['the air speed is put below the running speed',Q(v*v,a*a)]]); },
  ln:(x,p,r)=>{ const w=WD_r17phys8(x,p); return '(('+qs(x)+(p.head?' + ':' − ')+w+') ÷ '+qs(x)+')² = '+r; }});
/* drop-wind: the top wind goes as the square root of the drop */
NL_r17phys8('17·phys8.drop',{cite:'the drop-wind technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a storm’s pressure drop is '+nm+' hPa; another storm on the same fit has a top wind '+p.k+' times as strong, the wind going as the square root of the drop; give its drop, in hPa',
  f:(x,p)=>{ const d=wh(x); return d&&d>=5&&d*p.k*p.k<=999?Q(d*p.k*p.k):null; },
  w:(x,p)=>{ const d=wh(x); return W3_r17phys8(Q(d*p.k*p.k),[['the drop is taken to go as the wind',d*p.k],['the root is taken the wrong way',d%(p.k*p.k)===0?d/(p.k*p.k):null],['the drop is taken to go as the cube of the wind',d*p.k*p.k*p.k],['the wind’s factor is added to the drop',d+p.k*p.k]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+'² = '+r});
/* two-height: heights in equal factors get equal steps of speed */
NL_r17phys8('17·phys8.profile',{cite:'the two-height technique',mk:()=>pick([{d:Q(6,5),s:'1.2'},{d:Q(1),s:'1'},{d:Q(3,2),s:'1.5'},{d:Q(4,5),s:'0.8'}]),
  say:(p,x,nm)=>'in steadily stirred air a mast reads a mean wind of '+nm+' m/s at 10 m and '+p.s+' m/s more at 40 m; give the mean wind at 160 m, in m/s',
  f:(x,p)=>qpos(x)&&qlt(x,Q(30))&&x.q<=10?qa(x,qm(p.d,Q(2))):null,
  w:(x,p)=>W3_r17phys8(qa(x,qm(p.d,Q(2))),[['one step is added, not two',qa(x,p.d)],['the speed is taken to grow in proportion to height',qm(x,Q(16))],['four steps are added, one for each 40 m',qa(x,qm(p.d,Q(4)))],['the step is added to the 10 m reading three times, one for each 40 m step in height',qa(x,qm(p.d,Q(3)))]]),
  ln:(x,p,r)=>'10, 40, 160 m: equal factors of 4, so equal steps: '+qs(x)+' + 2 × '+p.s+' = '+r});
sd('17·phys8.amounts','17·phys8','ratios, speeds and drops',()=>pick([pick([Q(11,10),Q(5,4),Q(7,5),Q(3,2)]),pick([6,8,9,10]),pick([10,20,25,40,65]),pick([4,5,6,7])]));
//@st
const B_r17phys8=BigInt, PR_r17phys8=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9],['pico',-12]], BS_r17phys8={watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: joules raw (whole, at most 99,999, four figures), an SI unit 1.0 to 999.9 with a front part, any other unit nice() */
const S4_r17phys8=n=>{ let s=String(n).replace(/0+$/,''); return s.length<=4; };
const OK_r17phys8=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; if(u==='joules') return v.q===1&&v.p<=99999&&S4_r17phys8(v.p);
  const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17phys8){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17phys8[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&(v.q>1||S4_r17phys8(v.p)); const [lo,hi]=BS_r17phys8[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17phys8(Math.round(v.p)), d=B_r17phys8(v.q); if(k>=0) n*=B_r17phys8(10)**B_r17phys8(k); else d*=B_r17phys8(10)**B_r17phys8(-k); if(n%d!==B_r17phys8(0)) continue; const t=n/d; if(t>=B_r17phys8(10)&&t<B_r17phys8(10000)) return true; } return false; };
const V_r17phys8=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17phys8(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17phys8=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r17phys8(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17phys8=(a,b)=>qa(a,qn(b)), F_r17phys8=a=>a.p/a.q;
/* gust: a ten-minute mean speed to the strongest short average, by the gust ratio */
const GR_r17phys8=[[Q(11,10),'1.1','a minute, over open land'],[Q(5,4),'1.25','three seconds, over the sea'],[Q(7,5),'1.4','three seconds, over open land'],[Q(3,2),'1.5','three seconds, over rough land']];
const F_r17phys8_gust=(p,x)=>qm(x,GR_r17phys8[p.i][0]),
  W_r17phys8_gust=(p,x)=>V_r17phys8(qm(x,GR_r17phys8[p.i][0]),[[qm(x,qm(GR_r17phys8[p.i][0],GR_r17phys8[p.i][0])),'the ratio is squared, as for push'],[qd(x,GR_r17phys8[p.i][0]),'the mean is divided by the ratio'],[qa(x,GR_r17phys8[p.i][0]),'the ratio is added to the mean'],[qm(x,GR_r17phys8[(p.i+1)%4][0]),'the ratio for another window or ground is read']],'metres a second');
T('17·phys8.gust','17·phys8','metres a second','metres a second','the gust technique',
  (q,c)=>qf(q.v)>=2&&qf(q.v)<=60?PK_r17phys8([0,1,2,3].map(i=>({i})),F_r17phys8_gust,W_r17phys8_gust,'metres a second',q):null,
  p=>'that is a wind’s mean speed over ten minutes, and its gust ratio for the strongest '+GR_r17phys8[p.i][2]+', is about '+GR_r17phys8[p.i][1]+': find that strongest average in metres a second',
  F_r17phys8_gust,W_r17phys8_gust);
/* two-height: the mean at 10 m to the mean at 160 m, two equal steps of d for two factors of 4 in height */
const F_r17phys8_mast=(p,x)=>qa(x,qm(p.d,Q(2))),
  W_r17phys8_mast=(p,x)=>V_r17phys8(F_r17phys8_mast(p,x),[[qa(x,p.d),'one step is added, not two'],[qm(x,Q(16)),'the speed is taken to grow in proportion to height'],[qa(x,qm(p.d,Q(15))),'a step is added for every 10 m'],[qa(x,qm(p.d,Q(4))),'four steps are added']],'metres a second');
T('17·phys8.mast','17·phys8','metres a second','metres a second','the two-height technique',
  (q,c)=>qf(q.v)>=2&&qf(q.v)<=20?PK_r17phys8([Q(6,5),Q(1),Q(4,5),Q(3,2)].map(d=>({d})),F_r17phys8_mast,W_r17phys8_mast,'metres a second',q):null,
  p=>'that is the mean wind at 10 m on a test mast, in steadily stirred air, and at 40 m the mean reads '+qs(p.d)+' m/s more; speed grows with the log of height, so 160 m, four times as high again, gains the same step again: find the mean wind at 160 m in metres a second',
  F_r17phys8_mast,W_r17phys8_mast,{par:1});
/* uprooting: a gust at the crown to the wind's push on it, ½ × 1.2 × 0.5 × A × v² */
const F_r17phys8_crown=(p,x)=>qm(Q(3*p.A,10),qm(x,x)),
  W_r17phys8_crown=(p,x)=>V_r17phys8(F_r17phys8_crown(p,x),[[qm(Q(3*p.A,10),x),'the speed is not squared'],[qm(Q(3*p.A,5),qm(x,x)),'the half is left out'],[qm(Q(6*p.A,10),qm(x,x)),'the crown’s 0.5 is left out'],[qm(Q(p.A,2),qm(x,x)),'the air’s 1.2 is left out']],'newtons');
T('17·phys8.crown','17·phys8','metres a second','newtons','the uprooting technique',
  (q,c)=>qf(q.v)>=5&&qf(q.v)<=60?PK_r17phys8([10,20,30,40].map(A=>({A})),F_r17phys8_crown,W_r17phys8_crown,'newtons',q):null,
  p=>'that is a gust at a tree’s crown, a sail of '+p.A+' m² seen from the side; the push is ½ × 1.2 kg/m³ × 0.5 × area × speed², 0.5 for a crown that bends and folds: find the push in newtons',
  F_r17phys8_crown,W_r17phys8_crown);
/* uprooting: the push on a crown to its turning effect about the root plate's downwind edge, push × the crown's height */
const F_r17phys8_tip=(p,x)=>qm(x,Q(p.h)),
  W_r17phys8_tip=(p,x)=>V_r17phys8(qm(x,Q(p.h)),[[qm(x,Q(p.h,2)),'the height is halved, as for the weight’s arm'],[qd(x,Q(p.h)),'the push is divided by the height'],[qm(x,qa(Q(p.h),p.r)),'the plate’s half-width is added to the arm'],[qm(x,p.r),'the plate’s half-width is taken as the arm']],'newton metres of turning push');
T('17·phys8.tip','17·phys8','newtons','newton metres of turning push','the uprooting technique',
  (q,c)=>qf(q.v)<=20000?PK_r17phys8([[12,Q(3,2)],[10,Q(1)],[8,Q(1)],[15,Q(2)]].map(([h,r])=>({h,r})),F_r17phys8_tip,W_r17phys8_tip,'newton metres of turning push',q):null,
  p=>'that push is the wind’s on a tree’s crown, whose middle stands '+p.h+' m up, on a root plate '+qs(qm(p.r,Q(2)))+' m across; turning effects are taken about the plate’s downwind edge: find the wind’s turning effect in newton metres',
  F_r17phys8_tip,W_r17phys8_tip);
/* uprooting: a tree and plate's mass to the turning effect of its weight about the plate's edge, mass × 9.8 × half the plate */
const F_r17phys8_hold=(p,x)=>qm(qm(x,Q(49,5)),p.r),
  W_r17phys8_hold=(p,x)=>V_r17phys8(F_r17phys8_hold(p,x),[[qm(qm(x,Q(49,5)),qm(p.r,Q(2))),'the whole plate is taken as the arm'],[qm(x,p.r),'the mass is used, not the weight'],[qm(qm(x,Q(49,5)),Q(p.h)),'the crown’s height is taken as the arm'],[qd(qm(x,Q(49,5)),p.r),'the weight is divided by the arm']],'newton metres of turning push');
T('17·phys8.hold','17·phys8','kilograms','newton metres of turning push','the uprooting technique',
  (q,c)=>qf(q.v)<=8000?PK_r17phys8([[12,Q(3,2)],[10,Q(1)],[8,Q(1)],[15,Q(2)]].map(([h,r])=>({h,r})),F_r17phys8_hold,W_r17phys8_hold,'newton metres of turning push',q):null,
  p=>'that mass is a tree’s, '+p.h+' m to its crown’s middle, together with its root plate, '+qs(qm(p.r,Q(2)))+' m across; its weight, at 9.8 newtons a kilogram, sits over the plate’s middle: find its turning effect about the plate’s downwind edge, in newton metres',
  F_r17phys8_hold,W_r17phys8_hold);
//@src
S('17·phys8.s_winch','17·phys8','newtons','a winch on a crown',()=>{ const n=pk([2000,3000,4000,5000,6000]), w=pk(WHO); return {v:Q(n),story:w+' winches on a spruce’s crown at '+AT()+' to see what it takes to tip it: the pull reads '+n.toLocaleString('en-US')+' newtons.'}; });
S('17·phys8.s_forecast','17·phys8','metres a second','a forecast mean wind',()=>{ const n=pk([10,12,15,20,24,30]), w=pk(WHO); return {v:Q(n),story:w+' reads the forecast for '+AT()+': a ten-minute mean wind of '+n+' m/s at 10 m.'}; });
S('17·phys8.s_tree','17·phys8','kilograms','a tree and its root plate',()=>{ const n=pk([1000,2000,4000,5000,8000]), w=pk(WHO); return {v:Q(n),story:w+' reckons the mass of a spruce and its shallow root plate at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
