/* 9·chem8 How Is a Paint Made, and Why Does It Dry? (chemistry). Techniques: holder, full-gaps, spread, oxygen, places, ratio,
   release. Numbers only from the page: 25 cm³ of powder and 50 of holder, a third; oil to fill the gaps 21.4 cm³ to 25, about 54%;
   solids 40% by volume, a dry film 40 micrometres, area = volume over thickness, 10 × solids % over the dry micrometres, wet = dry
   over the solids share; 1.000 g of oil gaining 0.14 g, 14%; places 0 to 2 a chain, mean = each count times its share; oil to resin
   4 : 2, up to 1 : 1 hard, 2 : 1 or more flexible; copper 10 micrograms a square centimetre a day, 70 usable a micrometre of film,
   seasons of 200 days; a film worn away a few micrometres a month lasts its thickness over that.
   Other powders, paints, plates, oils, rates and wear are said as cases.
   No link: the holder technique sorts paints by how they set and has nothing to count. */
//@nl
const W3_r09chem8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r09chem8=v=>v&&v.p>0&&v.p<=999&&v.q<=12;
/* full-gaps: the powder share is the powder's volume over powder plus holder */
nl('9·chem8.share',{cite:'the full-gaps technique',mk:()=>({P:pick([25,20,30,40,50])}),
  say:(p,x,nm)=>'a dry paint film holds '+p.P+' cm³ of powder and '+nm+' cm³ of holder; give its powder share by volume',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(Q(p.P),qa(x,Q(p.P))); return OK_r09chem8(r)?r:null; },
  w:(x,p)=>W3_r09chem8(qd(Q(p.P),qa(x,Q(p.P))),[['the powder is set over the holder alone',qd(Q(p.P),x)],['the holder’s share is given',qd(x,qa(x,Q(p.P)))],['the holder is set over the powder',qd(x,Q(p.P))]]),
  ln:(x,p,r)=>p.P+' ÷ ('+p.P+' + '+qs(x)+') = '+r});
/* places: the mean places a chain is each chain's count times its share, added */
nl('9·chem8.places',{cite:'the places technique',mk:()=>({a:pick([Q(1,4),Q(1,6),Q(1,3),Q(1,2),Q(1,10)])}),
  say:(p,x,nm)=>'in an oil a share of '+nm+' of the chains is linolenic, with two carbons between double bonds, and a share of '+qs(p.a)+' linoleic, with one, the rest having none; give the mean number of such places a chain',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(1),qa(x,p.a))) return null; const r=qa(qm(x,Q(2)),p.a); return OK_r09chem8(r)?r:null; },
  w:(x,p)=>W3_r09chem8(qa(qm(x,Q(2)),p.a),[['the counts are swapped between the two chains',qa(x,qm(p.a,Q(2)))],['each chain is counted once, not by its places',qa(x,p.a)],['the double bonds are counted, three and two',qa(qm(x,Q(3)),qm(p.a,Q(2)))]]),
  ln:(x,p,r)=>qs(x)+' × 2 + '+qs(p.a)+' × 1 = '+r});
/* ratio: the oil's share of the film-former from kilograms of oil and of resin */
nl('9·chem8.oil',{cite:'the ratio technique',mk:()=>({r:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a varnish is cooked from '+nm+' kg of linseed oil and '+p.r+' kg of hard resin; give the oil’s share of the film-former',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,qa(x,Q(p.r))); return OK_r09chem8(r)?r:null; },
  w:(x,p)=>W3_r09chem8(qd(x,qa(x,Q(p.r))),[['the oil is set over the resin alone',qd(x,Q(p.r))],['the resin’s share is given',qd(Q(p.r),qa(x,Q(p.r)))],['the resin is set over the oil',qd(Q(p.r),x)]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+p.r+') = '+r});
sd('9·chem8.counts','9·chem8','volumes, shares and kilograms',()=>pick([pick([20,25,30,50,75,100]),pick([Q(1,2),Q(1,4),Q(1,3),Q(2,3)]),pick([2,4,6,8])]));
//@st
['square metres','litres','micrometres','grams','percent','kilograms','days','months'].forEach(u=>{ if(!SING[u]) SING[u]=u.replace(/^(\w+?)s\b/,'$1'); });
const V3_r09chem8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* spread: square metres to paint at a dry thickness, a litre covering 10 × solids % over the micrometres */
T('9·chem8.cover','9·chem8','square metres','litres','the spread technique',
  q=>{ const c=pk([[40,40],[50,50],[40,50],[50,25],[60,40],[40,80]].filter(([s,t])=>{ const v=qd(qm(q.v,Q(t)),Q(10*s)); return nice(v)&&qf(v)<=20000; })); return c?{s:c[0],t:c[1]}:null; },
  p=>'that is the area of a smooth fence to paint in one coat with a paint of '+p.s+'% solids by volume, for a dry film '+p.t+' micrometres thick; a litre covers its solids volume over the dry thickness: find the paint needed, in litres',
  (p,x)=>qd(qm(x,Q(p.t)),Q(10*p.s)),
  (p,x)=>V3_r09chem8(qd(qm(x,Q(p.t)),Q(10*p.s)),[[qd(qm(x,Q(p.t)),Q(1000)),'the whole litre is taken to stay as film'],[qd(qm(x,Q(p.s)),Q(10*p.t)),'the solids and the thickness are swapped'],[qd(qm(x,Q(2*p.t)),Q(10*p.s)),'two coats are counted']]));
/* spread: a dry thickness to the wet film to brush on, dry over the solids share */
T('9·chem8.wet','9·chem8','micrometres','micrometres','the spread technique',
  q=>{ const s=pk([40,50,60,80,25].filter(s=>{ const v=qd(qm(q.v,Q(100)),Q(s)); return nice(v)&&qf(q.v)<=500; })); return s?{s}:null; },
  p=>'that is the dry film wanted from a paint of '+p.s+'% solids by volume, the rest being thinner that leaves: find the wet film to brush on, in micrometres',
  (p,x)=>qd(qm(x,Q(100)),Q(p.s)),
  (p,x)=>V3_r09chem8(qd(qm(x,Q(100)),Q(p.s)),[[qm(x,Q(p.s,100)),'the dry thickness is multiplied by the solids share'],[qd(qm(x,Q(100)),Q(100-p.s)),'the thinner’s share is used'],[qa(x,Q(p.s)),'the solids percent is added on']]));
/* oxygen: grams a film gains over the grams laid on, as a percent */
T('9·chem8.gain','9·chem8','grams','percent','the oxygen technique',
  q=>{ const m=pk([1,2,5,10,20,50].filter(m=>{ const v=qd(qm(q.v,Q(100)),Q(m)); return nice(v)&&qf(v)>=2&&qf(v)<=25; })); return m?{m}:null; },
  p=>'that is the weight a film of linseed oil gains in air as it dries, and it was spread on its plate as '+p.m+' g of oil: find what it took from the air, as a percent of the oil',
  (p,x)=>qd(qm(x,Q(100)),Q(p.m)),
  (p,x)=>V3_r09chem8(qd(qm(x,Q(100)),Q(p.m)),[[qd(x,Q(p.m)),'the share is not turned into a percent'],[qd(qm(x,Q(100)),qa(Q(p.m),x)),'the gain is set over the dried film, not the oil laid on'],[qd(qm(Q(p.m),Q(100)),x),'the oil is set over the gain']]));
/* ratio: kilograms of oil to kilograms of resin for a set ratio of oil to resin */
T('9·chem8.resin','9·chem8','kilograms','kilograms','the ratio technique',
  q=>{ const k=pk([[Q(2),'2 : 1, a long oil for a mast or outdoor wood'],[Q(3),'3 : 1, a long oil for outdoor wood'],[Q(3,2),'3 : 2, between, for floors and doors']].filter(k=>nice(qd(q.v,k[0]))&&qf(q.v)<=5000)); return k?{k:k[0],t:k[1]}:null; },
  p=>'that is the linseed oil for a varnish to be cooked at '+p.t+': find the hard resin to melt in, in kilograms',
  (p,x)=>qd(x,p.k),
  (p,x)=>V3_r09chem8(qd(x,p.k),[[qm(x,p.k),'the ratio is turned round'],[qd(x,qa(p.k,Q(1))),'the oil is shared over all the parts'],[qa(x,p.k),'the ratio is added to the oil']]));
/* release: days of protection to the dry thickness of copper paint, rate × time over 70 micrograms a micrometre */
T('9·chem8.thick','9·chem8','days','micrometres','the release technique',
  q=>{ const r=pk([7,10,14,21,35].filter(r=>{ const v=qd(qm(q.v,Q(r)),Q(70)); return nice(v)&&qf(v)>=5&&qf(v)<=500; })); return r?{r}:null; },
  p=>'that is how long a hull paint must keep settlers off, by giving out at least '+p.r+' micrograms of copper a square centimetre each day; each micrometre of its dry film can give out 70 micrograms a square centimetre: find the dry thickness, in micrometres',
  (p,x)=>qd(qm(x,Q(p.r)),Q(70)),
  (p,x)=>V3_r09chem8(qd(qm(x,Q(p.r)),Q(70)),[[qd(qm(x,Q(p.r)),Q(140)),'all the copper is taken as usable, not half'],[qm(x,Q(p.r)),'the need is not shared over each micrometre'],[qd(qm(x,Q(70)),Q(p.r)),'the rate and the copper a micrometre are swapped']]));
/* release: a film worn away at a steady rate lasts its thickness over that rate */
T('9·chem8.wear','9·chem8','micrometres','months','the release technique',
  q=>{ const w=pk([2,3,4,5,6].filter(w=>{ const v=qd(q.v,Q(w)); return nice(v)&&qf(v)>=1&&qf(v)<=120; })); return w?{w}:null; },
  p=>'that is the thickness of a hull paint built to wear its surface away at '+p.w+' micrometres a month: find how long it lasts, in months',
  (p,x)=>qd(x,Q(p.w)),
  (p,x)=>V3_r09chem8(qd(x,Q(p.w)),[[qm(x,Q(p.w)),'the thickness is multiplied by the wear'],[qd(Q(p.w),x),'the wear is divided by the thickness'],[qd(x,Q(2*p.w)),'the film is taken to wear from both faces']]));
//@src
S('9·chem8.s_fence','9·chem8','square metres','a fence to paint',()=>{ const n=pk([20,25,40,50,80,100]), w=pk(WHO); return {v:Q(n),story:w+' measures a smooth fence to paint at '+AT()+': '+n+' square metres.'}; });
S('9·chem8.s_hull','9·chem8','days','a boat’s time afloat',()=>{ const n=pk([200,400,350,700,140]), w=pk(WHO); return {v:Q(n),story:w+' plans a boat’s time afloat at '+AT()+': '+n+' days before it is hauled out.'}; });
