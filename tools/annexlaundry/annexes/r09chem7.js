/* 9·chem7 How Is Crude Oil or Coal Split and Judged? (chemistry). Techniques: refinery, test-point, four-class, coke, basis,
   two-ratio, small-cook. Numbers only from the page: a light crude's cuts 3, 25, 12, 25 and 35%; a share by mass blends as a
   weighted mean, a test point does not; chains plus powder over rings plus resins, above 0.9 unsafe and below 0.7 safe; coke 3.0%
   of a gas oil and 18% of a vacuum residue; coal moisture 8, volatiles 30, ash 12, fixed carbon by difference, a percent on a
   smaller whole divided by the share left (0.92, 0.80); atoms as mass percent over 12 for carbon and 1 for hydrogen; a 100 g cook
   of oil, water, spent rock and gas by difference, oil of 0.90 kg a litre, a plant rated as a percent of the cook.
   Other tonnages, coal reports, blends, crudes and plants are said as cases.
   No link: the test-point technique itself (a cloud or pour point does not blend; its arithmetic side, the share that does blend,
   is linked as .blend). */
//@nl
const W3_r09chem7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r09chem7=v=>v&&v.p>0&&v.p<=999&&v.q<=12;
/* basis: fixed carbon is what is left of 100 once moisture, volatiles and ash are taken off */
nl('9·chem7.fixed',{cite:'the basis technique',mk:()=>pick([{v:30,a:12},{v:25,a:10},{v:35,a:8},{v:20,a:15},{v:40,a:5}]),
  say:(p,x,nm)=>'a coal heated in stages loses '+nm+' percent of its mass as moisture and '+p.v+'% as volatiles, and leaves '+p.a+'% as ash; give its fixed carbon, as a percent as it arrived',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qsub(Q(100-p.v-p.a),x); return qpos(r)&&OK_r09chem7(r)?r:null; },
  w:(x,p)=>W3_r09chem7(qsub(Q(100-p.v-p.a),x),[['the moisture is left in',Q(100-p.v-p.a)],['the ash is counted as carbon',qsub(Q(100-p.v),x)],['the volatiles are counted as carbon',qsub(Q(100-p.a),x)]]),
  ln:(x,p,r)=>'100 − '+qs(x)+' − '+p.v+' − '+p.a+' = '+r});
/* four-class: stability is chains plus powder over rings plus resins */
nl('9·chem7.stab',{cite:'the four-class technique',mk:()=>({h:pick([40,44,50,60,30])}),
  say:(p,x,nm)=>'an oil split four ways by what dissolves is '+nm+' percent chains and black powder together and '+p.h+'% rings and sticky resins; give its stability ratio',
  f:(x,p)=>{ if(!qpos(x)||qf_r09chem7(x)+p.h>100) return null; const r=qd(x,Q(p.h)); return OK_r09chem7(r)?r:null; },
  w:(x,p)=>W3_r09chem7(qd(x,Q(p.h)),[['the ratio is turned upside down',qd(Q(p.h),x)],['the chains and powder are set over the whole',qd(x,qa(x,Q(p.h)))],['the difference is given, not the ratio',qsub(x,Q(p.h))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.h+' = '+r});
const qf_r09chem7=a=>a.p/a.q;
/* test-point: a sulfur share blends as the weighted mean of the parts, as a test point does not */
nl('9·chem7.blend',{cite:'the test-point technique',mk:()=>pick([{a:1,b:1,s:1},{a:3,b:1,s:1},{a:2,b:1,s:3},{a:3,b:1,s:2},{a:1,b:2,s:1},{a:4,b:1,s:Q(1,2)}].map(o=>Object.assign({},o,{s:typeof o.s==='number'?Q(o.s):o.s}))),
  say:(p,x,nm)=>'a blend takes '+p.a+' '+(p.a===1?'part':'parts')+' of a fuel oil holding '+nm+' percent sulfur by mass to '+p.b+' '+(p.b===1?'part':'parts')+' of one holding '+qs(p.s)+' percent; give the blend’s sulfur, in percent',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(10),x)) return null; const r=qd(qa(qm(x,Q(p.a)),qm(p.s,Q(p.b))),Q(p.a+p.b)); return OK_r09chem7(r)?r:null; },
  w:(x,p)=>W3_r09chem7(qd(qa(qm(x,Q(p.a)),qm(p.s,Q(p.b))),Q(p.a+p.b)),[['the two shares are averaged without their parts',qd(qa(x,p.s),Q(2))],['the parts are swapped',qd(qa(qm(x,Q(p.b)),qm(p.s,Q(p.a))),Q(p.a+p.b))],['the shares are added',qa(x,p.s)],['the weighted sum is not divided by the parts',qa(qm(x,Q(p.a)),qm(p.s,Q(p.b)))]]),
  ln:(x,p,r)=>'('+p.a+' × '+qs(x)+' + '+p.b+' × '+qs(p.s)+') ÷ '+(p.a+p.b)+' = '+r});
/* two-ratio: hydrogen atoms per carbon atom from mass percents, hydrogen over 1 against carbon over 12 */
nl('9·chem7.hc',{cite:'the two-ratio technique',mk:()=>({h:pick([5,6,8,10,12])}),
  say:(p,x,nm)=>'a fuel, dry and ash-free, is '+nm+' percent carbon and '+p.h+' percent hydrogen by mass; give its hydrogen atoms per carbon atom',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(100-p.h),x)||qlt(x,Q(3*p.h))) return null; const r=qd(Q(12*p.h),x); return OK_r09chem7(r)?r:null; },
  w:(x,p)=>W3_r09chem7(qd(Q(12*p.h),x),[['the mass percents are compared without the atoms’ masses',qd(Q(p.h),x)],['the ratio is turned upside down',qd(x,Q(12*p.h))],['carbon is taken as 6, half its mass',qd(Q(6*p.h),x)]]),
  ln:(x,p,r)=>'H/C = ('+p.h+' ÷ 1) ÷ ('+qs(x)+' ÷ 12) = '+(12*p.h)+' ÷ '+qs(x)+' = '+r});
/* small-cook: the gas from a 100 g cook is found by difference */
nl('9·chem7.gas',{cite:'the small-cook technique',mk:()=>pick([{w:2,r:80},{w:3,r:75},{w:2,r:84},{w:5,r:70},{w:1,r:85}]),
  say:(p,x,nm)=>'a 100 g core of oil shale cooked on the fixed schedule gives '+nm+' g of oil and '+p.w+' g of water and leaves '+p.r+' g of spent rock; give the gas, in grams',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qsub(Q(100-p.w-p.r),x); return qpos(r)&&OK_r09chem7(r)?r:null; },
  w:(x,p)=>W3_r09chem7(qsub(Q(100-p.w-p.r),x),[['the water is counted as gas',qsub(Q(100-p.r),x)],['the oil is counted as gas',Q(100-p.w-p.r)],['the spent rock is left out',qsub(Q(100-p.w),x)]]),
  ln:(x,p,r)=>'100 − '+qs(x)+' − '+p.w+' − '+p.r+' = '+r});
/* small-cook: a plant's oil a tonne as a percent of the small cook's */
nl('9·chem7.rate',{cite:'the small-cook technique',mk:()=>({y:pick([80,90,95,100,105])}),
  say:(p,x,nm)=>'a small cook of a rock gives '+nm+' litres of oil a tonne, and a full-size plant gets '+p.y+' litres a tonne from the same rock; give the plant’s rating, in percent of the cook',
  f:(x,p)=>{ if(!qpos(x)||qlt(x,Q(p.y))) return null; const r=qd(Q(100*p.y),x); return OK_r09chem7(r)?r:null; },
  w:(x,p)=>W3_r09chem7(qd(Q(100*p.y),x),[['the cook is set over the plant',qd(qm(x,Q(100)),Q(p.y))],['the gap is given as the percent',qsub(x,Q(p.y))],['the hundred is left out',qd(Q(p.y),x)]]),
  ln:(x,p,r)=>'100 × '+p.y+' ÷ '+qs(x)+' = '+r});
sd('9·chem7.counts','9·chem7','percents, litres and grams',()=>pick([pick([6,8,10,12,5]),pick([40,48,54,60,66,72,80]),pick([100,120,125]),pick([Q(1,2),1,2,3])]));
//@st
['tonnes','kilograms','litres','percent'].forEach(u=>{ if(!SING[u]) SING[u]=u.replace(/^(\w+?)s\b/,'$1'); });
const V3_r09chem7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const CUT_r09chem7=[['gases','below 30 °C',3],['naphtha, for petrol','30 to 180 °C',25],['kerosene, for jets and lamps','180 to 240 °C',12],['gas oil, for diesel','240 to 350 °C',25],['residue','above 350 °C',35]];
/* refinery: tonnes of a light crude to tonnes of one cut, by the column's shares */
T('9·chem7.cut','9·chem7','tonnes','tonnes','the refinery technique',
  q=>{ const i=pk([0,1,2,3,4].filter(i=>{ const v=qm(q.v,Q(CUT_r09chem7[i][2],100)); return nice(v)&&qf(v)>=1&&qf(q.v)<=60000; })); if(i==null) return null; const c=CUT_r09chem7[i], n=CUT_r09chem7[i===4?3:i+1]; return {c:c[0],b:c[1],k:c[2],o:n[2]===c[2]?CUT_r09chem7[2][2]:n[2]}; },
  p=>'that is a light crude sent up a refinery column, and the cut boiling '+p.b+', '+p.c+', is '+p.k+'% of such a crude: find that cut in tonnes',
  (p,x)=>qm(x,Q(p.k,100)),
  (p,x)=>V3_r09chem7(qm(x,Q(p.k,100)),[[qm(x,Q(100-p.k,100)),'the rest of the crude is given, not the cut'],[qm(x,Q(p.o,100)),'the next cut’s share is read'],[qd(x,Q(p.k)),'the crude is divided by the share as a whole number'],[qd(qm(x,Q(100)),Q(p.k)),'the crude is divided by the share']]));
/* coke: tonnes of feed to kilograms of coke on the catalyst, by the feed's carbon residue */
T('9·chem7.coke','9·chem7','tonnes','kilograms','the coke technique',
  q=>{ const c=pk([['a gas oil',3],['a vacuum residue',18]].filter(c=>{ const v=qm(q.v,Q(10*c[1])); return nice(v)&&qf(v)<=60000; })); return c?{f:c[0],k:c[1]}:null; },
  p=>'that is '+p.f+' fed to a cracker, and its coke test, heating a weighed sample without air by the small-vial recipe, leaves '+p.k+'% of the sample as coke: find the coke it lays on the catalyst, in kilograms',
  (p,x)=>qm(x,Q(10*p.k)),
  (p,x)=>V3_r09chem7(qm(x,Q(10*p.k)),[[qm(x,Q(p.k,100)),'the tonnes are not turned into kilograms'],[qm(x,Q(1000*p.k)),'the percent is used as a whole number'],[qm(x,Q(10*(p.k===3?18:3))),'the other feed’s coke figure is used']]));
/* basis: a percent of coal as it arrived to the dry, or dry ash-free, basis, divided by the share of the whole left */
T('9·chem7.basis','9·chem7','percent','percent','the basis technique',
  q=>{ const c=pk([[8,0],[10,0],[20,0],[8,12],[10,15],[5,15],[4,16]].filter(([m,a])=>{ const v=qd(qm(q.v,Q(100)),Q(100-m-a)); return nice(v)&&qf(v)<100&&qf(q.v)>=1; })); return c?{m:c[0],a:c[1]}:null; },
  p=>'that is a share of a coal, as a percent of the coal as it arrived, and the coal holds '+p.m+'% water'+(p.a?' and '+p.a+'% ash':'')+': find the same share on the '+(p.a?'dry ash-free':'dry')+' basis, in percent',
  (p,x)=>qd(qm(x,Q(100)),Q(100-p.m-p.a)),
  (p,x)=>V3_r09chem7(qd(qm(x,Q(100)),Q(100-p.m-p.a)),[[qm(x,Q(100-p.m-p.a,100)),'the share is multiplied by what is left, not divided'],[qa(x,Q(p.m+p.a)),'the water'+(p.a?' and ash are':' is')+' added on'],[p.a?qd(qm(x,Q(100)),Q(100-p.m)):qd(qm(x,Q(100)),Q(100-2*p.m)),p.a?'only the water is taken out of the whole':'the water is taken out twice']]));
/* small-cook: kilograms of shale oil to litres, at 0.90 kg a litre */
T('9·chem7.oil','9·chem7','kilograms','litres','the small-cook technique',
  q=>{ const v=qm(q.v,Q(10,9)); return nice(v)&&qf(v)<=60000?{}:null; },
  ()=>'that is the oil a small cook of oil shale gives, and the oil weighs 0.90 kg a litre: find its volume in litres',
  (p,x)=>qm(x,Q(10,9)),
  (p,x)=>V3_r09chem7(qm(x,Q(10,9)),[[qm(x,Q(9,10)),'the mass is multiplied by the density'],[x,'a kilogram of oil is taken as a litre, as for water'],[qd(x,Q(9)),'the density is taken as 9 kg a litre']]));
//@src
S('9·chem7.s_crude','9·chem7','tonnes','crude into a column',()=>{ const n=pk([100,200,400,500,1000,2000,4000]), w=pk(WHO); return {v:Q(n),story:w+' logs the light crude sent up the column at '+AT()+': '+n.toLocaleString('en-US')+' tonnes.'}; });
S('9·chem7.s_coal','9·chem7','percent','a coal report',()=>{ const n=pk([23,27,30,36,40,46]), w=pk(WHO); return {v:Q(n),story:w+' reads a coal report at '+AT()+': volatiles, as the coal arrived, '+n+'%.'}; });
S('9·chem7.s_shale','9·chem7','kilograms','oil from a small cook',()=>{ const n=pk([81,90,99,102,108,117]), w=pk(WHO); return {v:Q(n),story:w+' scales up a small cook of oil shale at '+AT()+': '+n+' kilograms of oil a tonne of rock.'}; });
