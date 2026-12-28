/* 17·phys7 What Decides How Much Air a Planet Keeps, and How Warm It Stays? (astronomy, rung 17). Techniques: leak-tail, cold-lid,
   steam-ceiling, standoff, log-push, carbon-line, veil, street-canyon. Numbers only from the page: λ in proportion to the mass of a
   mole (hydrogen 7, helium 28, oxygen 112); 282 W/m² the most glow, sunlight 1361 W/m² falling as the square of distance in AU;
   the standoff as the sixth root of the wind's push (64 times as strong: in by half); each doubling of carbon dioxide 3.7 W/m², about
   0.8 K a W/m² in balance (3 K a doubling); 0.45 K for every 1000 billion tonnes, 40 billion tonnes a year; τ = 2.5 × grams a square
   metre, push about 25τ; each doubling of the depth ratio adds 2.75 K to the night gap. Logs only where exact: doublings of the gas
   and of the depth ratio, sixth roots of 64 and 729.
   No link: the cold-lid technique's vapour curve (611 e to a power) and the leak-tail's e⁻λ are not exact; the street canyon's
   7.54 + 3.97 ln(h/w) is linked only through its 2.75 K a doubling. No new units.
   The sunlight itself, 1361 W/m² over d², has four figures and does not show in the walk, so it is a number link in Earth units. */
//@nl
const W3_r17phys7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when its input is positive and three distinct slips survive */
const NL_r17phys7=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
/* leak-tail: the escape ratio goes as the mass of a mole */
NL_r17phys7('17·phys7.lambda',{cite:'the leak-tail technique',mk:()=>pick([{m:4,g:'helium, 4 times as heavy a mole'},{m:16,g:'atomic oxygen, 16 times as heavy a mole'},{m:14,g:'nitrogen atoms, 14 times as heavy a mole'}]),
  say:(p,x,nm)=>'hydrogen at the top of a planet’s air has an escape ratio of '+nm+'; give the escape ratio there of '+p.g,
  f:(x,p)=>qpos(x)&&qlt(x,Q(60))?qm(x,Q(p.m)):null,
  w:(x,p)=>W3_r17phys7(qm(x,Q(p.m)),[['the ratio is divided by the mass, as if heavy gas leaked more',qd(x,Q(p.m))],['the ratio is taken to go as the root of the mass, as a speed does',p.m===4?qm(x,Q(2)):p.m===16?qm(x,Q(4)):null],['the mass is added',qa(x,Q(p.m))],['the ratio is taken the same for every gas',x]]),
  ln:(x,p,r)=>qs(x)+' × '+p.m+' = '+r});
/* standoff: the nose moves as the sixth root of the wind's push, 64 times the push: in by half */
NL_r17phys7('17·phys7.standoff',{cite:'the standoff technique',mk:()=>pick([{f:64,k:2},{f:729,k:3}]),
  say:(p,x,nm)=>'a planet’s field turns the Sun’s wind aside '+nm+' planet radii out; the wind’s push grows '+p.f+' times; give the new standoff, in planet radii',
  f:(x,p)=>qpos(x)&&qlt(x,Q(60))?qd(x,Q(p.k)):null,
  w:(x,p)=>W3_r17phys7(qd(x,Q(p.k)),[['the field is taken to fall as the square, the push as the fourth power',p.k===2?qd(x,Q(8,3)):null],['the nose is taken to move in proportion to the push',qd(x,Q(p.f))],['the cube root is taken',qd(x,Q(p.k*p.k))],['the stronger wind is taken to push it out',qm(x,Q(p.k))],['the square root is taken',qd(x,Q(p.k*p.k*p.k))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ⁶√'+p.f+' = '+qs(x)+' ÷ '+p.k+' = '+r});
/* log-push: each doubling of carbon dioxide cuts escaping infrared by 3.7 W/m² */
NL_r17phys7('17·phys7.push',{cite:'the log-push technique',mk:()=>({}),
  say:(p,x,nm)=>'the carbon dioxide in a planet’s air grows to '+nm+' times its starting amount; each doubling cuts the infrared escaping to space by 3.7 W/m²; give the push, in W/m²',
  f:x=>{ const n=wh(x); if(!n) return null; const k=Math.log2(n); return Number.isInteger(k)&&k>=1&&k<=5?Q(37*k,10):null; },
  w:x=>{ const n=wh(x), k=Math.log2(n); return W3_r17phys7(Q(37*k,10),[['the push is taken in proportion to the amount, 3.7 for each starting amount added',Q(37*(n-1),10)],['the ratio is multiplied by 3.7',Q(37*n,10)],['the doublings are counted one too many',Q(37*(k+1),10)],['3.7 is taken for the whole growth',k>1?Q(37,10):null]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+Math.log2(wh(x))+' doublings × 3.7 = '+r});
/* carbon-line: warming still allowed over 0.45 K per 1000 billion tonnes gives the billion tonnes left; given in hundreds */
NL_r17phys7('17·phys7.budget',{cite:'the carbon-line technique',mk:()=>({}),
  say:(p,x,nm)=>'a target leaves '+nm+' tenths of a kelvin of warming still allowed, and warming runs about 0.45 K for every 1000 billion tonnes of carbon dioxide; give the tonnes left, in hundreds of billions',
  f:x=>{ const n=wh(x); return n&&n<=20?Q(n*100,45):null; },
  w:x=>{ const n=wh(x); return W3_r17phys7(Q(n*100,45),[['the warming is multiplied by the slope',Q(n*45,10000)],['the tenths are read as kelvin',Q(n*1000,45)],['the slope is read as 0.45 K per 100 billion tonnes',Q(n*10,45)],['0.5 is taken for 0.45',Q(n*2)]]); },
  ln:(x,p,r)=>qs(x)+'/10 ÷ 0.45 × 10 = '+r});
/* veil: τ = 2.5 × grams a square metre; the push is about 25τ */
NL_r17phys7('17·phys7.veil',{cite:'the veil technique',mk:()=>({}),
  say:(p,x,nm)=>'a veil of droplets lays '+nm+' hundredths of a gram on each square metre of the globe; its darkening per gram is 2.5 and its push about 25 W/m² for each unit of darkening depth; give the push, in W/m²',
  f:x=>{ const n=wh(x); return n&&n<=40?Q(n*125,200):null; },
  w:x=>{ const n=wh(x); return W3_r17phys7(Q(n*125,200),[['the darkening per gram is left out',Q(n*25,100)],['the darkening depth is given, not the push',Q(n*25,1000)],['the hundredths are read as grams',Q(n*125,2)],['2.5 and 25 are added, not multiplied',Q(n*275,1000)]]); },
  ln:(x,p,r)=>'τ = 2.5 × '+qs(x)+'/100; push = 25 × τ = '+r});
/* street-canyon: each doubling of the depth ratio adds 2.75 K to the largest night gap */
NL_r17phys7('17·phys7.canyon',{cite:'the street-canyon technique',mk:()=>({k:pick([1,2])}),
  say:(p,x,nm)=>'a town’s streets give a largest night gap of '+nm+' K over its fields; the buildings rise until the depth ratio is '+(p.k===1?'twice':'four times')+' what it was; give the new night gap, in kelvin',
  f:(x,p)=>qpos(x)&&qlt(x,Q(20))&&x.q<=4?qa(x,Q(11*p.k,4)):null,
  w:(x,p)=>W3_r17phys7(qa(x,Q(11*p.k,4)),[['the gap is taken to grow in proportion to the depth ratio',qm(x,Q(2*p.k))],['2.75 K is added once whatever the ratio',p.k===2?qa(x,Q(11,4)):null],['each doubling is taken to double the gap',p.k===1?qm(x,Q(2)):qm(x,Q(4))],['3.97 is added for each doubling',qa(x,Q(397*p.k,100))],['2.75 K is added for each time the ratio grows',p.k===2?qa(x,Q(33,4)):null],['the 2.75 K is taken off',qa(x,Q(-11*p.k,4))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.k+' × 2.75 = '+r});
/* steam-ceiling: sunlight on each square metre falls as the square of the distance in AU, in Earth units */
NL_r17phys7('17·phys7.sun',{cite:'the steam-ceiling technique',mk:()=>({}),
  say:(p,x,nm)=>'a planet circles the Sun at '+nm+' AU, the Earth’s distance being 1 AU; give the sunlight on each of its square metres, as a multiple of the Earth’s',
  f:x=>qpos(x)&&x.p<=4&&x.q<=3&&!(x.p===1&&x.q===1)?qd(Q(1),qm(x,x)):null,
  w:x=>W3_r17phys7(qd(Q(1),qm(x,x)),[['the sunlight is taken to fall as the distance',qd(Q(1),x)],['the square is taken the wrong way up',qm(x,x)],['the cube of the distance is taken',qd(Q(1),qm(x,qm(x,x)))],['the root of the distance is taken, as for the bare-planet temperature',null],['a quarter is taken, as if spread over the whole globe',qd(Q(1,4),qm(x,x))]]),
  ln:(x,p,r)=>'1 ÷ '+qs(x)+'² = '+r});
sd('17·phys7.amounts','17·phys7','ratios, gaps and loads',()=>pick([pick([2,4,8,16]),pick([Q(1,2),Q(1,3),2,3]),pick([5,7,10,12]),pick([2,4,6,8,10]),pick([3,4,5,6,8])]));
//@st
const B_r17phys7=BigInt, PR_r17phys7=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9],['pico',-12]], BS_r17phys7={watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: joules raw (whole, at most 99,999, four figures), an SI unit 1.0 to 999.9 with a front part, any other unit nice() */
const S4_r17phys7=n=>{ let s=String(n).replace(/0+$/,''); return s.length<=4; };
const OK_r17phys7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; if(u==='joules') return v.q===1&&v.p<=99999&&S4_r17phys7(v.p);
  const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17phys7){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17phys7[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&(v.q>1||S4_r17phys7(v.p)); const [lo,hi]=BS_r17phys7[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17phys7(Math.round(v.p)), d=B_r17phys7(v.q); if(k>=0) n*=B_r17phys7(10)**B_r17phys7(k); else d*=B_r17phys7(10)**B_r17phys7(-k); if(n%d!==B_r17phys7(0)) continue; const t=n/d; if(t>=B_r17phys7(10)&&t<B_r17phys7(10000)) return true; } return false; };
const V_r17phys7=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17phys7(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17phys7=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r17phys7(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17phys7=(a,b)=>qa(a,qn(b)), F_r17phys7=a=>a.p/a.q;
/* log-push: a push in W/m² to the warming in balance, about 0.8 K a W/m² */
const F_r17phys7_warm=(p,x)=>qm(x,Q(4,5)),
  W_r17phys7_warm=(p,x)=>V_r17phys7(qm(x,Q(4,5)),[[qd(x,Q(4,5)),'the push is divided by the sensitivity'],[qm(x,Q(3)),'3 K is taken for each W/m², as for each doubling'],[x,'one kelvin is taken for each W/m²'],[qm(x,qd(Q(4,5),Q(37,10))),'the push is taken in doublings first']],'kelvin');
T('17·phys7.warm','17·phys7','watts a square metre','kelvin','the log-push technique',
  (q,c)=>qf(q.v)<=40?PK_r17phys7([{}],F_r17phys7_warm,W_r17phys7_warm,'kelvin',q):null,
  ()=>'that is a push on a planet’s balance, the cut it makes in escaping infrared for each square metre; the warming in balance is a sensitivity of about 0.8 K for each W/m² of push: find the warming in kelvin',
  F_r17phys7_warm,W_r17phys7_warm);
/* carbon-line: kelvin of warming still allowed to years left, at 0.45 K per 1000 billion tonnes and 40 billion tonnes a year */
const F_r17phys7_years=(p,x)=>qm(x,Q(500,9)),
  W_r17phys7_years=(p,x)=>V_r17phys7(F_r17phys7_years(p,x),[[qm(x,Q(20000,9)),'the billion tonnes left are given, not the years'],[qm(x,Q(50,9)),'the slope is read per 100 billion tonnes'],[qm(x,Q(50)),'0.5 K is taken for 0.45'],[qm(x,Q(1,18)),'the 1000 billion tonnes is left out']],'years');
T('17·phys7.years','17·phys7','kelvin','years','the carbon-line technique',
  (q,c)=>qf(q.v)<=5?PK_r17phys7([{}],F_r17phys7_years,W_r17phys7_years,'years',q):null,
  ()=>'that is the warming a target still allows; warming runs about 0.45 K for every 1000 billion tonnes of carbon dioxide emitted, and the world emits about 40 billion tonnes a year: find the years left at that rate',
  F_r17phys7_years,W_r17phys7_years);
//@src
S('17·phys7.s_target','17·phys7','kelvin','warming a target still allows',()=>{ const n=pk([[9,20],[9,10],[27,20],[9,5]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' reads in a climate report at '+AT()+' that a warming target still allows '+(n[0]/n[1])+' K more.'}; });
S('17·phys7.s_push','17·phys7','watts a square metre','a push on the balance',()=>{ const n=pk([[37,10],[5,1],[10,1],[15,4],[5,2]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' reads in a climate report at '+AT()+' that a change in the air cuts the escaping infrared by '+(n[0]/n[1])+' W/m².'}; });
