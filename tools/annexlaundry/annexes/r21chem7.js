/* 21·chem7 How Does a Surface Decide Where a Liquid Goes? (chemistry, rung 21). Techniques: curved-surface, climb, plate,
   spreading-price, rough-surface, film-growth, resting-shape, puddle, corner, foam, stay-up. Numbers only from the page: water’s price
   0.072 N/m; Δp = 2γ/r for a drop, 4γ/r for a bubble (1 µm drop: 144 kPa); h = 2γ cos θ/(ρ g r), twice as high in a tube twice as fine;
   F = γ × outline × cos θ on a thin plate; cos θ falls in a line with the liquid’s price, run to cos θ = 1; cos θ* = r cos θ when
   filled; h = 2 sin(θ/2)√(γ/ρg), √(γ/ρg) = 2.7 mm for water; the corner where γ = A − B log₁₀ c meets a flat run; enrichment = 1 + soap on
   skins over soap in liquid, 6/d of skin to each unit of volume; the reach λ = 0.304/√salt. A soapy film of 0.025 N/m, ethanol’s
   0.022 N/m, edge-angle cosines from 3-4-5 and 7-24-25 triangles, and the other lines and amounts are made-up cases.
   No link: film-growth and resting-shape decide layers or islands and which faces show, by comparisons with no amount to give
   (the corner face needs b below √2 a); the trapped-air form f(cos θ + 1) − 1 is below 0 in every case worth asking. */
//@nl
const W_r21chem7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* stay-up: the reach goes as one over the root of the salt, so k² times the salt gives a reach k times shorter */
nl('21·chem7.reach',{cite:'the stay-up technique',mk:()=>pick([{k:2,s:4},{k:3,s:9},{k:10,s:100}]),
  say:(p,x,nm)=>'the charge cloud round fine clay particles reaches '+nm+' nm, and the reach goes as one over the square root of the salt; give the reach when the water is made '+p.s+' times as salty, in nm',
  f:(x,p)=>x.p>0?qd(x,Q(p.k)):null,
  w:(x,p)=>W_r21chem7(qd(x,Q(p.k)),[['the reach is taken to shrink as the salt itself',qd(x,Q(p.s))],['salt is taken to lengthen the reach',qm(x,Q(p.k))],['the reach is taken to shrink as the square of the salt',qd(x,Q(p.s*p.s))]]),
  ln:(x,p,r)=>qs(x)+' ÷ √'+p.s+' = '+qs(x)+' ÷ '+p.k+' = '+r});
/* rough-surface: a rough solid filled by liquid shows cos θ* = r cos θ */
nl('21·chem7.rough',{cite:'the rough-surface technique',mk:()=>({r:pick([Q(5,4),Q(6,5),Q(3,2),Q(4,3)])}),
  say:(p,x,nm)=>'a liquid meets a smooth solid with an edge angle whose cosine is '+nm+'; the same solid made rough, its true area '+qs(p.r)+' times its flat area, is filled by the liquid; give the cosine of the edge angle the drop now shows',
  f:(x,p)=>{ if(!(x.p>0)||x.p>=x.q) return null; const r=qm(x,p.r); return r.p<=r.q?r:null; },
  w:(x,p)=>W_r21chem7(qm(x,p.r),[['the cosine is divided by the roughness',qd(x,p.r)],['the roughness is squared',qm(x,qm(p.r,p.r))],['the roughness is added to the cosine, less one',qa(x,qa(p.r,Q(-1)))]]),
  ln:(x,p,r)=>'cos θ* = '+qs(p.r)+' × '+qs(x)+' = '+r});
/* spreading-price: run the line of cos θ against the liquid's price to cos θ = 1 */
nl('21·chem7.spread',{cite:'the spreading-price technique',mk:()=>pick([{c:Q(4,5),s:30},{c:Q(3,5),s:25},{c:Q(9,10),s:20},{c:Q(7,10),s:30}]),
  say:(p,x,nm)=>'a liquid of price '+nm+' mN/m shows an edge angle of cosine '+qs(p.c)+' on a plastic, and on that plastic the cosine rises by 1/'+p.s+' for each mN/m cheaper the liquid; give the plastic’s spreading price, in mN/m',
  f:(x,p)=>{ const r=qa(x,qn(qm(qa(Q(1),qn(p.c)),Q(p.s)))); return x.p>0&&r.p>0?r:null; },
  w:(x,p)=>W_r21chem7(qa(x,qn(qm(qa(Q(1),qn(p.c)),Q(p.s)))),[['the line is run the wrong way, to dearer liquids',qa(x,qm(qa(Q(1),qn(p.c)),Q(p.s)))],['the step to a cosine of 1 is given, not the price there',qm(qa(Q(1),qn(p.c)),Q(p.s))],['the line is run to a cosine of 0, not 1',qa(x,qn(qm(p.c,Q(p.s))))]]),
  ln:(x,p,r)=>qs(x)+' − (1 − '+qs(p.c)+') × '+p.s+' = '+r});
/* corner: γ = A − B log₁₀ c meets the flat run γ = F at log₁₀ c = (A − F)/B */
nl('21·chem7.corner',{cite:'the corner technique',mk:()=>pick([{A:60,F:40},{A:59,F:39},{A:70,F:40},{A:50,F:30}]),
  say:(p,x,nm)=>'a soap solution’s price falls as '+p.A+' − '+nm+' log₁₀ c mN/m, with c in mmol/L, then stays flat at '+p.F+' mN/m; give its clumping point, in mmol/L',
  f:(x,p)=>{ const n=wh(x); if(!n||n<=0||(p.A-p.F)%n) return null; const k=(p.A-p.F)/n; return k>=1&&k<=2?Q(Math.pow(10,k)):null; },
  w:(x,p)=>{ const n=wh(x), k=(p.A-p.F)/n; return W_r21chem7(Q(Math.pow(10,k)),[['the log is given, not the amount',Q(k)],['the slope is left out',Q(p.A-p.F)],['the flat price is left out',p.A%n===0&&p.A/n<=2?Q(Math.pow(10,p.A/n)):null],['ten is multiplied by the log, not raised to it',Q(10*k)],['the amount is read where the falling line starts, not at the corner',Q(1)],['the corner is read one tenfold too early',k>1?Q(Math.pow(10,k-1)):null],['the corner is read one tenfold too late',Q(Math.pow(10,k+1))],['the gap is multiplied by the slope, not divided',Q((p.A-p.F)*n)]]); },
  ln:(x,p,r)=>'log₁₀ c = ('+p.A+' − '+p.F+') ÷ '+qs(x)+'; c = '+r});
/* foam: enrichment = 1 + soap carried on skins ÷ soap carried in the lifted liquid */
nl('21·chem7.enrich',{cite:'the foam technique',mk:()=>({l:pick([2,4,5,8,10])}),
  say:(p,x,nm)=>'a foaming column carries off '+nm+' nanomoles of soap each second on its bubble skins and '+p.l+' nanomoles in the liquid the foam lifts; give the enrichment',
  f:(x,p)=>x.p>0?qa(Q(1),qd(x,Q(p.l))):null,
  w:(x,p)=>W_r21chem7(qa(Q(1),qd(x,Q(p.l))),[['the 1 for the soap in the liquid is left out',qd(x,Q(p.l))],['the ratio is turned over',qa(Q(1),qd(Q(p.l),x))],['the two flows are added',qa(x,Q(p.l))]]),
  ln:(x,p,r)=>'1 + '+qs(x)+' ÷ '+p.l+' = '+r});
sd('21·chem7.counts','21·chem7','reaches, cosines, prices and flows',()=>pick([pick([3,6,10,20,30]),pick([Q(1,2),Q(3,5),Q(2,3),Q(4,5)]),pick([40,50,55,60,70,80]),pick([10,15,20,30]),pick([20,40,60,100,200])]));
//@st
const F_r21chem7=a=>a.p/a.q;
const V_r21chem7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* curved-surface: micrometres of radius to kilopascals of push, 2γ/r for a drop and 4γ/r for a bubble */
T('21·chem7.push','21·chem7','micrometres','kilopascals','the curved-surface technique',
  (q,c)=>{ const v=F_r21chem7(q.v); if(v<0.5||v>200) return null; const m=pk([['a drop of water, price 0.072 N/m, with one skin',144,2],['a soap bubble, its film’s price 0.025 N/m, with two skins',100,4]].filter(m=>nice(qd(Q(m[1]),q.v)))); return m?{d:m[0],k:m[1],s:m[2]}:null; },
  p=>'that is the radius of '+p.d+'; the push inside exceeds the outside by '+(p.s===2?'twice':'four times')+' the price over the radius: find that extra push in kilopascals',
  (p,x)=>qd(Q(p.k),x),
  (p,x)=>V_r21chem7(qd(Q(p.k),x),[[qd(Q(p.k/2),x),p.s===2?'the 2 is left out':'one skin is counted, not two'],[qd(Q(p.k*2),x),p.s===2?'the drop is given two skins, as a bubble has':'each skin is given four'],[qm(Q(p.k),x),'the push is taken to grow with the radius']]));
/* climb: millimetres of rise to the rise in a tube k times as fine with a new edge angle, h ∝ cos θ/r */
T('21·chem7.climb','21·chem7','millimetres','millimetres','the climb technique',
  q=>{ const v=F_r21chem7(q.v); if(v>400) return null; const m=pk([[2,Q(1),'the same water'],[3,Q(1),'the same water'],[2,Q(4,5),'the same water in a coated tube, where its edge angle has cosine 4/5 in place of 1'],[4,Q(3,5),'the same water in a coated tube, where its edge angle has cosine 3/5 in place of 1']].filter(m=>nice(qm(q.v,qm(Q(m[0]),m[1]))))); return m?{k:m[0],c:m[1],d:m[2]}:null; },
  p=>'that is how high water fully wetting a fine glass tube climbs in it; the rise is 2γ cos θ over ρ g r, so it goes as the cosine of the edge angle over the radius; a tube '+p.k+' times as fine holds '+p.d+': find its rise in millimetres',
  (p,x)=>qm(x,qm(Q(p.k),p.c)),
  (p,x)=>V_r21chem7(qm(x,qm(Q(p.k),p.c)),[[qd(qm(x,p.c),Q(p.k)),'a finer tube is taken to lift less'],[qm(x,qm(Q(p.k*p.k),p.c)),'the rise is taken to go as one over the tube’s area'],[qm(x,Q(p.k)),'the change of edge angle is forgotten'],[qd(qm(x,Q(p.k)),p.c),'the rise is divided by the cosine, not multiplied']]));
/* plate: millimetres of a thin plate's width to newtons of pull, γ × outline, the outline twice the width */
T('21·chem7.plate','21·chem7','millimetres','newtons','the plate technique',
  q=>{ const v=F_r21chem7(q.v); if(v<5||v>100) return null; const m=pk([['water, price 0.072 N/m',Q(72,1000)],['ethanol, price 0.022 N/m',Q(22,1000)]].filter(m=>nice(qm(q.v,qd(m[1],Q(500)))))); return m?{d:m[0],g:m[1]}:null; },
  p=>'that is the width of a roughened platinum plate so thin that its outline is twice its width; it just touches '+p.d+', which wets it fully, and the pull is the price times the outline times cos 0: find the pull in newtons',
  (p,x)=>qm(x,qd(p.g,Q(500))),
  (p,x)=>V_r21chem7(qm(x,qd(p.g,Q(500))),[[qm(x,qd(p.g,Q(1000))),'only one face of the plate is counted'],[qm(x,qd(p.g,Q(250))),'the outline is counted twice over'],[qm(x,qm(p.g,Q(2))),'the millimetres are not turned to metres']]));
/* puddle: millimetres of √(γ/ρg) to millimetres of puddle, h = 2 sin(θ/2) × that length */
T('21·chem7.puddle','21·chem7','millimetres','millimetres','the puddle technique',
  (q,c)=>{ if(q.sub!=='capillary length') return null; const v=F_r21chem7(q.v); if(v<1||v>5) return null; const m=pk([[Q(17,25),Q(2,5)],[Q(7,25),Q(3,5)],[Q(-7,25),Q(4,5)]].filter(m=>nice(qm(q.v,qm(Q(2),m[1]))))); return m?{c:m[0],s:m[1]}:null; },
  p=>'that is the length √(γ/ρg) for a liquid, set by its price and its weight; a wide puddle of it on a solid where its edge angle has cosine '+qs(p.c)+' stops spreading where half ρ g h² equals γ(1 − cos θ), so by the half-arc line its thickness is 2 sin(θ/2) times that length: find the thickness in millimetres',
  (p,x)=>qm(x,qm(Q(2),p.s)),
  (p,x)=>V_r21chem7(qm(x,qm(Q(2),p.s)),[[qm(x,p.s),'the 2 is left out'],[qm(x,qm(Q(2),qm(p.s,p.s))),'the sine is squared, the root not taken'],[qm(x,Q(2)),'the edge angle is taken as a half turn'],[qm(x,qa(Q(1),qn(p.c))),'1 − cos θ is used in place of 2 sin(θ/2)']]));
/* foam: litres of gas bubbled to square metres of skin made, 6/d of skin to each unit of volume */
T('21·chem7.skin','21·chem7','litres','square metres','the foam technique',
  q=>{ const v=F_r21chem7(q.v); if(v>2000) return null; const d=pk([Q(1),Q(2),Q(3),Q(1,2)].filter(d=>nice(qd(qm(q.v,Q(6)),d)))); return d?{d}:null; },
  p=>'that is the air bubbled up through a soapy column as balls '+qs(p.d)+' mm across; a ball of diameter d has 6/d of skin for each unit of its volume: find the skin made, in square metres',
  (p,x)=>qd(qm(x,Q(6)),p.d),
  (p,x)=>V_r21chem7(qd(qm(x,Q(6)),p.d),[[qd(qm(x,Q(12)),p.d),'the radius is put where the diameter goes'],[qd(qm(x,Q(3)),p.d),'the skin is taken as 3/d, as for a ball’s radius'],[qm(qm(x,Q(6)),p.d),'the diameter is multiplied, not divided'],[qd(qm(x,Q(60)),p.d),'a litre is taken as a hundredth of a cubic metre']]));
//@src
S('21·chem7.s_mist','21·chem7','micrometres','a fine mist',()=>{ const n=pk([1,2,3,4,5,10]), w=pk(WHO); return {v:Q(n),story:w+' sprays a fine water mist at '+AT()+': its drops are '+n+' micrometre'+(n===1?'':'s')+' in radius.'}; });
S('21·chem7.s_tube','21·chem7','millimetres','water up a glass tube',()=>{ const n=pk([10,15,20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' dips a fine glass tube into water at '+AT()+': the water climbs '+n+' mm up it.'}; });
S('21·chem7.s_cap','21·chem7','millimetres','a liquid’s price and weight',()=>{ const n=pk([Q(2),Q(5,2),Q(3),Q(3,2),Q(4)]), w=pk(WHO); return {v:n,sub:'capillary length',story:w+' works out √(γ/ρg) for a liquid at '+AT()+': '+qs(n)+' mm.'}; });
S('21·chem7.s_air','21·chem7','litres','air through soapy water',()=>{ const n=pk([1,2,3,5,6,10,12]), w=pk(WHO); return {v:Q(n),story:w+' bubbles '+n+' litre'+(n===1?'':'s')+' of air through dilute soapy water at '+AT()+'.'}; });
