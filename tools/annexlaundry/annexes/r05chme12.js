/* 5·chme12 How Are Ores Sorted by Weight, Magnet or Charge? (chemical engineering, rung 5: whole numbers only). Techniques: heft,
   parting, richness, magnet, spinning-magnet, charge. Numbers only from the page: grains in water driven down by their heft less the
   water's 1, compared heavy over light; two balances, all the sand and the wanted mineral, find the product from assays of feed, product
   and leftover; richness and catch; Fe₃O₄ is 3 irons of 56 and 4 oxygens of 16, 232, so 168 of 232 is iron. The hefts, the assays
   (3, 4, 6 or 11 per cent fed, 51 or 61 per cent product, 1 per cent left) and the tonnes and moles in the links are stated cases, since the
   page's own (2.65, 1.5 per cent, 0.3 per cent) are not whole. No link: parting and charge choose a machine or an order of splits and
   compute nothing; spinning-magnet ranks metals by ratios in tenths (61 ÷ 2.7), beyond whole numbers. */
//@nl
const W3_r05chme12=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<=0||v>99999||v===r||o.some(z=>z[1]===v)) continue; o.push([why,v]); } return o.slice(0,3); };
/* heft: (heavy − 1) over (light − 1) */
const RH_r05chme12=(a,l)=>W3_r05chme12((a-1)/(l-1),[['the water’s heft is not taken away',a/l],['the hefts are taken away, not divided',a-l],['the water is taken off the heavy one only',(a-1)/l],['the water is taken off the light one only',a/(l-1)]]);
nl('5·chme12.heft',{cite:'the heft technique',mk:()=>({l:pick([2,3,4])}),
  say:(p,x,nm)=>'in water, a heavy mineral of heft '+nm+' tonnes a cubic metre is to be parted from a light one of heft '+p.l+', water being 1; give the ratio of what drives each down, heavy over light',
  f:(x,p)=>{ const a=wh(x); if(!(a>p.l)||a>25||(a-1)%(p.l-1)) return null; return RH_r05chme12(a,p.l).length===3?Q((a-1)/(p.l-1)):null; },
  w:(x,p)=>RH_r05chme12(wh(x),p.l),
  ln:(x,p,r)=>'('+qs(x)+' − 1) ÷ ('+p.l+' − 1) = '+r});
/* richness: the catch, tonnes of mineral in the product over tonnes of mineral fed, in per cent */
const RR_r05chme12=(a,c,m)=>{ const r=a*c/m; return W3_r05chme12(r,[['the product’s richness is given for the catch',c],['the tonnes of mineral in the product are given, not their share',a*c/100],['the share lost is given',100-r],['the product’s tonnes are taken as all mineral',100*a/m]]); };
nl('5·chme12.catch',{cite:'the richness technique',mk:()=>({c:pick([40,50,60,80]),m:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a plant’s product comes off at '+nm+' tonnes an hour and is '+p.c+' per cent wanted mineral, from a feed that brings '+p.m+' tonnes of that mineral an hour; give the catch, the share of the mineral reaching the product, in per cent',
  f:(x,p)=>{ const a=wh(x); if(!(a>0)) return null; const r=a*p.c/p.m; return Number.isInteger(r)&&r<100&&RR_r05chme12(a,p.c,p.m).length===3?Q(r):null; },
  w:(x,p)=>RR_r05chme12(wh(x),p.c,p.m),
  ln:(x,p,r)=>'catch = tonnes of product × richness ÷ tonnes of mineral fed = '+qs(x)+' × '+p.c+' ÷ '+p.m+' = '+r});
sd('5·chme12.counts','5·chme12','hefts and tonnes an hour',()=>pick([pick([5,7,9,11,13]),pick([1,2,3,4,5])]));
//@st
const V3_r05chme12=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* richness: tonnes of sand fed to tonnes of product, from two balances: C = F (f − t) ÷ (c − t) */
const RW_r05chme12=(x,f,c,t)=>V3_r05chme12(qm(x,Q(f-t,c-t)),[[qm(x,Q(f,100)),'the mineral in the feed is given, not the product'],[qa(x,qn(qm(x,Q(f-t,c-t)))),'the leftover is given, not the product'],[qm(x,Q(c,100)),'the feed is multiplied by the product’s richness'],[qm(x,Q(f,c)),'the mineral in the leftover is forgotten']]);
T('5·chme12.rich','5·chme12','tonnes','tonnes','the richness technique',
  q=>{ if(q.v.q!==1||q.v.p<=0||q.v.p>20000) return null; const c=pk([[3,51,1],[4,61,1],[6,51,1],[11,51,1]].filter(([f,c,t])=>RW_r05chme12(q.v,f,c,t).length===3&&qm(q.v,Q(f-t,c-t)).q===1)); return c?{f:c[0],c:c[1],t:c[2]}:null; },
  p=>'that is the sand fed to a bank of spirals at '+p.f+' per cent tin mineral; assays give the product at '+p.c+' per cent and the leftover at '+p.t+' per cent, and two balances, one for all the sand and one for the tin mineral, fix the product: find the tonnes of product',
  (p,x)=>qm(x,Q(p.f-p.t,p.c-p.t)),
  (p,x)=>RW_r05chme12(x,p.f,p.c,p.t));
/* magnet: moles of magnetite to grams of iron, three irons of 56 in each Fe₃O₄, which caps a product's richness */
T('5·chme12.iron','5·chme12','moles','grams','the magnet technique',
  q=>q.v.q===1&&q.v.p>0&&q.v.p<=400?{}:null,
  ()=>'that is the magnetite, Fe₃O₄, in a sample off a magnet drum, three irons at 56 grams a mole and four oxygens at 16 in each, 232 grams a mole in all: find the grams of iron in it',
  (p,x)=>qm(x,Q(168)),
  (p,x)=>[[qm(x,Q(56)),'only one iron is counted in each Fe₃O₄'],[qm(x,Q(232)),'the magnetite is taken as all iron'],[qm(x,Q(64)),'the oxygen is weighed, not the iron']]);
//@src
S('5·chme12.s_sand','5·chme12','tonnes','sand fed to spirals',()=>{ const n=pk([100,200,300,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' reads the belt scale feeding the spirals at a tin mine near '+AT()+': '+n.toLocaleString('en-US')+' tonnes in a shift.'}; });
S('5·chme12.s_mag','5·chme12','moles','magnetite off the drums',()=>{ const n=pk([2,5,10,20,50]), w=pk(WHO); return {v:Q(n),story:w+' takes a sample of clean magnetite off the drums at '+AT()+': '+(n*232).toLocaleString('en-US')+' grams, which is '+n+' moles of Fe₃O₄.'}; });
