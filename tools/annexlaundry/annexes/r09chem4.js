/* 9·chem4 How Much Chemical Does the Water or the Field Need? (chemistry). Techniques: charge-check, softening, dose-and-surface,
   bleed, sodium-hazard, holding-count, salt-balance, sprayer. Numbers only from the page: mg per milli-unit calcium 20.0, magnesium
   12.2, sodium 23, bicarbonate 61, sulfate 48, chloride 35.5; lime 74 over 2 = 37, soda ash 106 over 2 = 53 per milli-unit; one
   mg/L is one gram a cubic metre; flakes sinking 40 m a day; bleed = evaporated over (count − 1), fed 50 and tower 250 mg/L; sodium
   over the root of half the calcium plus magnesium; 10 g of soil, hundredths of a unit per kg, 2,000,000 kg of topsoil a hectare,
   chalk 100 over 2 = 50 g a unit (200 kg of topsoil under a square metre); irrigation 600 and tolerance 3000 mg/L (0.6 and 3 grams a litre); sprayer 600 × flow ÷ (speed × spacing), a 600 L tank,
   1.5 L of product a hectare. Other plant flows, sinking speeds, counts, speeds, tanks and doses are said as cases.
   New units: milli-units a litre (the page's own reacting count of an ion; leads out to milligrams a litre and grams of salt), litres a hectare (a spray rate; leads out to hectares).
   Softening 1000 L of the page's water at 6.0 milli-units takes 351 g of salt at least, 58.4 g a reacting unit.
   All techniques linked; the sodium hazard only with calcium-plus-magnesium cases whose half is a square, so its root stays exact. */
//@nl
const W3_r09chem4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r09chem4=v=>v&&v.p>0&&v.p<=999&&v.q<=12;
/* bleed: at a concentration count C the top-up is the evaporation plus the bleed, C/(C − 1) times the evaporation */
nl('9·chem4.count',{cite:'the bleed technique',mk:()=>({}),
  say:(p,x,nm)=>'a cooling tower is held at a concentration count of '+nm+'; give its top-up, evaporation plus bleed, as a multiple of the water it evaporates',
  f:x=>{ if(!qpos(x)||!qlt(Q(1),x)) return null; const r=qd(x,qsub(x,Q(1))); return OK_r09chem4(r)?r:null; },
  w:x=>W3_r09chem4(qd(x,qsub(x,Q(1))),[['the bleed alone is given',qi(qsub(x,Q(1)))],['the bleed is taken as the evaporation over the count',qa(Q(1),qi(x))],['the count is taken as the top-up',x]]),
  ln:(x,p,r)=>'1 + 1 ÷ ('+qs(x)+' − 1) = '+qs(x)+' ÷ '+qs(qsub(x,Q(1)))+' = '+r});
/* salt-balance: the wash share is the water's saltiness over the saltiness the crop can bear */
nl('9·chem4.wash',{cite:'the salt-balance technique',mk:()=>({t:pick([3,4,5,6,8,10])}),
  say:(p,x,nm)=>'irrigation water holds '+nm+' grams of salt a litre and the crop bears soil water up to '+p.t+' grams a litre; give the wash share, the part of the water put on that must drain below the roots',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,Q(p.t)); return OK_r09chem4(r)&&qlt(r,Q(1))?r:null; },
  w:(x,p)=>W3_r09chem4(qd(x,Q(p.t)),[['the share is turned upside down',qd(Q(p.t),x)],['the part that stays is given, not the part that drains',qsub(Q(1),qd(x,Q(p.t)))],['the water’s salt is added to the crop’s limit below the line',qd(x,qa(x,Q(p.t)))]]),
  ln:(x,p,r)=>'wash share = '+qs(x)+' ÷ '+p.t+' = '+r});
/* holding-count: milli-units washed off 10 g of soil to hundredths of a unit per kilogram */
nl('9·chem4.cec',{cite:'the holding-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a salt wash pushes '+nm+' milli-units of plus ions off a weighed 10 g of soil; give its holding count, in hundredths of a reacting unit per kilogram',
  f:x=>{ if(!qpos(x)) return null; const r=qm(x,Q(10)); return OK_r09chem4(r)?r:null; },
  w:x=>W3_r09chem4(qm(x,Q(10)),[['the 10 g is divided in, not multiplied up to a kilogram',qd(x,Q(10))],['the milli-units are taken as the count for a kilogram',x],['the count is taken in thousandths, not hundredths',qm(x,Q(100))]]),
  ln:(x,p,r)=>qs(x)+' per 10 g × 100 = '+qs(qm(x,Q(100)))+' per kg, which is '+r+' hundredths'});
/* holding-count: the base share is the non-acid part over the whole count */
nl('9·chem4.base',{cite:'the holding-count technique',mk:()=>({a:pick([Q(1,2),Q(1),Q(2),Q(1,4)])}),
  say:(p,x,nm)=>'a soil holds '+nm+' milli-units of calcium, magnesium, potassium and sodium and '+qs(p.a)+' of acid; give its base share',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,qa(x,p.a)); return OK_r09chem4(r)?r:null; },
  w:(x,p)=>W3_r09chem4(qd(x,qa(x,p.a)),[['the acid share is given',qd(p.a,qa(x,p.a))],['the base ions are set over the acid, not the whole',qd(x,p.a)],['the acid is taken off the base ions on top',qd(qsub(x,p.a),qa(x,p.a))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+qs(p.a)+') = '+r});
/* sodium-hazard: sodium over the square root of half the calcium plus magnesium; the calcium-magnesium cases make that half a square */
nl('9·chem4.sar',{cite:'the sodium-hazard technique',mk:()=>pick([{cm:8,r:2},{cm:18,r:3},{cm:32,r:4},{cm:50,r:5}]),
  say:(p,x,nm)=>'an irrigation water holds '+nm+' milli-units a litre of sodium and '+p.cm+' of calcium and magnesium together; give its sodium hazard',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,Q(p.r)); return OK_r09chem4(r)?r:null; },
  w:(x,p)=>W3_r09chem4(qd(x,Q(p.r)),[['the root is forgotten',qd(x,Q(p.cm/2))],['the calcium and magnesium are not halved before the root',p.cm===8||p.cm===32?qd(x,Q(p.cm===8?4:8)):qd(x,Q(p.cm))],['the hazard is turned upside down',qd(Q(p.r),x)],['the sodium is multiplied by the root',qm(x,Q(p.r))]]),
  ln:(x,p,r)=>p.cm+' ÷ 2 = '+(p.cm/2)+', √'+(p.cm/2)+' = '+p.r+', '+qs(x)+' ÷ '+p.r+' = '+r});
sd('9·chem4.counts','9·chem4','saltiness, milli-units and soil counts',()=>pick([pick([2,3,4,5,6,8,10]),pick([Q(3,5),1,2,Q(3,2)]),pick([Q(3,2),2,3,4,6])]));
//@st
SING['milli-units a litre']='milli-unit a litre'; SING['litres a hectare']='litre a hectare';
['hectares','kilograms','milligrams','kilograms a day','cubic metres a day','square metres','litres','litres a minute','milligrams a litre','reacting units a litre'].forEach(u=>{ if(!SING[u]) SING[u]=u.replace(/^(\w+?)s\b/,'$1'); });
SING['milligrams a litre']=SING['milligrams a litre']||'milligram a litre';
const V3_r09chem4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const qsb_r09chem4=(a,b)=>qa(a,qn(b)), qlt_r09chem4=(a,b)=>a.p*b.q<b.p*a.q;
const ION_r09chem4=[['calcium',Q(20),2],['magnesium',Q(61,5),2],['sodium',Q(23),1],['bicarbonate',Q(61),1],['sulfate',Q(48),2],['chloride',Q(71,2),1]];
/* charge-check: the milligrams of an ion in each litre of a water to milli-units a litre, over the mass of one milli-unit; the ion rides as q.sub */
T('9·chem4.mu','9·chem4','milligrams','milli-units a litre','the charge-check technique',
  (q,c)=>{ const m=q.sub?ION_r09chem4.find(a=>a[0]===q.sub):pk(ION_r09chem4.filter(a=>{ const v=qd(q.v,a[1]); return nice(v)&&qf(v)<=500; })); if(!m||qf(q.v)>20000) return null; const v=qd(q.v,m[1]); return nice(v)?{sub:m[0],k:m[1],z:m[2],dealt:!q.sub}:null; },
  p=>'that is the '+p.sub+' a lab finds in each litre of a water'+(p.dealt?'':', as its report lists it')+'; one milli-unit of '+p.sub+', a thousandth of a mole times its charge of '+p.z+', weighs '+qs(p.k)+' mg: find the '+p.sub+' in milli-units a litre',
  (p,x)=>qd(x,p.k),
  (p,x)=>V3_r09chem4(qd(x,p.k),[[qm(x,p.k),'the milligrams are multiplied by the mass of a milli-unit'],[p.z===2?qd(x,qm(p.k,Q(2))):qd(x,qm(p.k,Q(1000))),p.z===2?'the molar mass is used and the charge left out':'the mass of a whole reacting unit is used for a milli-unit'],[x,'the milligrams are taken as milli-units, so ions are added by mass'],[qd(x,qm(p.k,Q(1000))),'the mass of a whole reacting unit is used for a milli-unit']]));
/* softening: a resin takes up the hardness in reacting units, and the salt to renew it is at least as many units, 58.4 g each */
T('9·chem4.salt','9·chem4','milli-units a litre','grams','the softening technique',
  q=>{ const V=pk([250,500,1000,2000].filter(V=>{ const v=qm(q.v,Q(V*292,5000)); return nice(v)&&qf(v)<=20000; })); return V?{V}:null; },
  p=>'that is the hardness of a water, its calcium and magnesium, taken up by a bed of resin beads that swaps two sodium for each calcium; the salt to renew the beads is at least as many reacting units, and salt is 58.4 g a reacting unit: find the least salt to renew them after '+p.V.toLocaleString('en-US')+' litres, in grams',
  (p,x)=>qm(x,Q(p.V*292,5000)),
  (p,x)=>V3_r09chem4(qm(x,Q(p.V*292,5000)),[[qm(x,Q(292,5)),'the litres are left out'],[qm(x,Q(p.V*292,2500)),'two salts are counted for each calcium'],[qm(x,Q(p.V*292,5)),'the milli-units are taken as whole reacting units'],[qm(x,Q(p.V*146,5000)),'the salt is shared over the two sodium']]));
/* softening: milli-units a litre of lime or soda ash to milligrams a litre, 37 or 53 mg a milli-unit */
T('9·chem4.dose','9·chem4','milli-units a litre','milligrams a litre','the softening technique',
  q=>{ const c=pk([['lime','calcium hydroxide','the water’s bicarbonate plus its magnesium',74],['soda ash','sodium carbonate','the water’s unmatched hardness, the calcium and magnesium not matched by bicarbonate',106]].filter(c=>{ const v=qm(q.v,Q(c[3],2)); return nice(v)&&qf(v)<=20000; })); return c?{r:c[0],n:c[1],what:c[2],M:c[3]}:null; },
  p=>'that is '+p.what+', the '+p.r+' a hard water needs; '+p.r+', '+p.n+', weighs '+p.M+' mg a millimole and gives two milli-units, so '+(p.M/2)+' mg a milli-unit: find the '+p.r+' dose in milligrams a litre',
  (p,x)=>qm(x,Q(p.M,2)),
  (p,x)=>V3_r09chem4(qm(x,Q(p.M,2)),[[qm(x,Q(p.M)),'the whole millimole’s mass is used and the two milli-units forgotten'],[qm(x,Q(p.M===74?53:37)),'the other reagent’s mass is used'],[qm(x,Q(50)),'the hardness written as mg/L as chalk, fifty times the milli-units, is taken as the dose'],[qd(x,Q(p.M,2)),'the milli-units are divided by the mass']]));
/* dose-and-surface: a jar-test dose in milligrams a litre, a gram a cubic metre, fed to a plant's daily flow */
T('9·chem4.feed','9·chem4','milligrams a litre','kilograms a day','the dose-and-surface technique',
  (q,c)=>{ if(q.sub) return null; const F=pk([2000,5000,10000,20000].filter(F=>{ const v=qm(q.v,Q(F,1000)); return nice(v)&&qf(v)<=60000&&qf(v)>=1; })); return F?{F}:null; },
  p=>'that is the coagulant dose of the clearest jar in a row dosed in steps, for a plant that takes '+p.F.toLocaleString('en-US')+' cubic metres of river water a day; a milligram a litre is a gram a cubic metre: find the coagulant to feed, in kilograms a day',
  (p,x)=>qm(x,Q(p.F,1000)),
  (p,x)=>V3_r09chem4(qm(x,Q(p.F,1000)),[[qm(qa(x,Q(10)),Q(p.F,1000)),'the next jar in the row, 10 mg/L stronger, is used'],[qlt_r09chem4(Q(10),x)?qm(qsb_r09chem4(x,Q(10)),Q(p.F,1000)):null,'the jar before it in the row, 10 mg/L weaker, is used'],[qm(x,Q(p.F)),'the grams are taken as kilograms'],[qm(x,Q(p.F,1000000)),'a milligram a litre is taken as a milligram a cubic metre']]));
/* dose-and-surface: a daily flow over the flakes' sinking speed is the least surface area, whatever the depth */
T('9·chem4.area','9·chem4','cubic metres a day','square metres','the dose-and-surface technique',
  q=>{ const c=pk([[20,3],[25,4],[40,3],[40,4],[50,2],[50,5]].filter(([s])=>{ const v=qd(q.v,Q(s)); return nice(v)&&qf(v)<=50000; })); return c?{s:c[0],d:c[1]}:null; },
  p=>'that is the water a settling tank '+p.d+' m deep takes each day, and its flakes sink '+p.s+' m a day in a tall jar; a flake is caught when the flow over the tank’s surface is no more than its sinking speed: find the least surface area in square metres',
  (p,x)=>qd(x,Q(p.s)),
  (p,x)=>V3_r09chem4(qd(x,Q(p.s)),[[qd(x,Q(p.s*p.d)),'the depth is divided in too, as if a deeper tank caught more'],[qm(x,Q(p.d,p.s)),'the depth is multiplied in'],[qm(x,Q(p.s)),'the flow is multiplied by the sinking speed']]));
/* bleed: evaporation a day to bleed a day, evaporated over the count less one */
T('9·chem4.bleed','9·chem4','cubic metres a day','cubic metres a day','the bleed technique',
  q=>{ const C=pk([3,4,5,6,9].filter(C=>nice(qd(q.v,Q(C-1))))); return C?{C}:null; },
  p=>'that is the water a cooling tower loses to evaporation each day, and it is held at a concentration count of '+p.C+', so only the water bled off carries salt out: find the bleed in cubic metres a day',
  (p,x)=>qd(x,Q(p.C-1)),
  (p,x)=>V3_r09chem4(qd(x,Q(p.C-1)),[[qd(x,Q(p.C)),'the evaporation is divided by the count, not the count less one'],[qm(x,Q(p.C-1)),'the evaporation is multiplied by the count less one'],[qm(x,Q(p.C,p.C-1)),'the top-up, evaporation plus bleed, is given instead']]));
/* holding-count: square metres of field to kilograms of ground chalk, cutting the acid share by d hundredths a kilogram;
   the top 15 cm weighs about 2,000,000 kg a hectare, 200 kg a square metre, and chalk is 50 g a reacting unit, so d × 100 g a square metre */
T('9·chem4.lime','9·chem4','square metres','kilograms','the holding-count technique',
  q=>{ const d=pk([2,3,4,5].filter(d=>{ const v=qm(q.v,Q(d,10)); return nice(v)&&qf(v)>=1&&qf(q.v)<=500000; })); return d?{d}:null; },
  p=>'that is the area of a field whose acid share is to be cut by '+p.d+' hundredths of a reacting unit per kilogram of soil; the top 15 cm of a hectare weighs about 2,000,000 kg, which is 200 kg under each square metre, and ground chalk is 50 g a reacting unit: find the chalk in kilograms',
  (p,x)=>qm(x,Q(p.d,10)),
  (p,x)=>V3_r09chem4(qm(x,Q(p.d,10)),[[qm(x,Q(10*p.d)),'the hundredths are taken as whole units'],[qm(x,Q(p.d,5)),'chalk is taken as 100 g a unit, its whole molar mass'],[qm(x,Q(p.d,20)),'the soil is taken as 100 kg under each square metre'],[qm(x,Q(p.d,10000)),'the grams are turned into kilograms twice']]));
/* salt-balance: the crop's water use to the water to put on, use over one less the wash share */
T('9·chem4.irrig','9·chem4','millimetres','millimetres','the salt-balance technique',
  q=>{ const c=pk([[600,3000],[500,2000],[1000,3000],[500,1500],[800,3200]].filter(([a,b])=>{ const v=qd(q.v,qsb_r09chem4(Q(1),Q(a,b))); return nice(v)&&qf(q.v)>=100&&qf(q.v)<=2000; })); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the water a crop drinks in a year, all from irrigation water holding '+p.a+' mg/L of salt, and the crop bears soil water up to '+p.b+' mg/L; the salt brought in must leave in the water draining below the roots: find the water to put on, in millimetres a year',
  (p,x)=>qd(x,qsb_r09chem4(Q(1),Q(p.a,p.b))),
  (p,x)=>V3_r09chem4(qd(x,qsb_r09chem4(Q(1),Q(p.a,p.b))),[[x,'only what the crop drinks is put on, and the salt builds year on year'],[qm(x,qa(Q(1),Q(p.a,p.b))),'the wash share is added on to the use'],[qd(x,Q(p.a,p.b)),'the use is divided by the wash share'],[qm(x,Q(p.a,p.b)),'only the water that drains is given']]));
/* sprayer: one nozzle's flow to litres a hectare, 600 × flow over speed × spacing */
T('9·chem4.spray','9·chem4','litres a minute','litres a hectare','the sprayer technique',
  q=>{ const c=pk([[6,Q(1,2)],[8,Q(1,2)],[10,Q(1,2)],[12,Q(1,2)],[8,Q(1)],[6,Q(1)],[10,Q(3,4)]].filter(([s,w])=>{ const v=qd(qm(q.v,Q(600)),qm(Q(s),w)); return nice(v)&&qf(v)>=20&&qf(v)<=2000; })); return c?{s:c[0],w:c[1]}:null; },
  p=>'that is what one nozzle on a spray boom gives out, caught in a jug; the nozzles are '+(p.w.q===1?String(p.w.p):p.w.q===2?'0.5':'0.75')+' m apart, so each covers a strip that wide, the tractor drives at '+p.s+' km/h and a hectare is 10,000 square metres: find the spray rate in litres a hectare',
  (p,x)=>qd(qm(x,Q(600)),qm(Q(p.s),p.w)),
  (p,x)=>V3_r09chem4(qd(qm(x,Q(600)),qm(Q(p.s),p.w)),[[qd(qm(x,Q(10)),qm(Q(p.s),p.w)),'the minute is not turned into an hour'],[qd(qm(x,Q(600)),Q(p.s)),'the spacing is left out'],[qm(qd(qm(x,Q(600)),Q(p.s)),p.w),'the spacing multiplies instead of divides']]));
/* sprayer: a tank over the spray rate covers that many hectares */
T('9·chem4.tank','9·chem4','litres a hectare','hectares','the sprayer technique',
  (q,c)=>{ const V=pk([300,400,600,800,1000,1200].filter(V=>{ const v=qd(Q(V),q.v); return nice(v)&&qf(v)>=1/2&&qf(v)<=100; })); return V?{V}:null; },
  p=>'that is the rate a sprayer is set to, and its tank holds '+p.V+' litres: find the hectares one tank covers',
  (p,x)=>qd(Q(p.V),x),
  (p,x)=>V3_r09chem4(qd(Q(p.V),x),[[qd(x,Q(p.V)),'the rate is divided by the tank'],[qd(qm(Q(p.V),x),Q(10000)),'the tank is multiplied by the rate and shared over 10,000'],[qd(Q(p.V-100),x),'the 100 litres of water the label asks for at least is taken off the tank']]));
/* sprayer: hectares a tank covers to litres of product, the label dose a hectare */
T('9·chem4.product','9·chem4','hectares','litres','the sprayer technique',
  q=>{ const k=pk([Q(1,2),Q(3,2),Q(2),Q(5,2),Q(3)].filter(k=>nice(qm(q.v,k))&&qf(q.v)<=200)); return k?{k}:null; },
  p=>'that is the area one tank covers, and the label asks for '+({'1/2':'0.5','3/2':'1.5','5/2':'2.5'}[qs(p.k)]||qs(p.k))+' L of product in each hectare, in any amount of water above 100 L: find the product to put in the tank, in litres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r09chem4(qm(x,p.k),[[qd(x,p.k),'the hectares are divided by the dose'],[qa(x,p.k),'the dose is added to the hectares'],[p.k,'the dose for one hectare is put in the whole tank']]));
//@src
S('9·chem4.s_well','9·chem4','milligrams','a well water report',()=>{ const c=pk([['calcium',[40,60,80,100,120]],['sulfate',[48,96,144]],['bicarbonate',[61,122,244]],['sodium',[23,46,92]]]), n=pk(c[1]), w=pk(WHO); return {v:Q(n),sub:c[0],story:w+' gets a well water report back from the lab at '+AT()+': '+n+' milligrams of '+c[0]+' in each litre.'}; });
S('9·chem4.s_nozzle','9·chem4','litres a minute','a nozzle’s catch',()=>{ const n=pk([Q(4,5),Q(1),Q(6,5),Q(8,5),Q(2)]), w=pk(WHO); return {v:n,story:w+' holds a jug under one spray nozzle for a minute at '+AT()+' and catches '+qs(n).replace('4/5','0.8').replace('6/5','1.2').replace('8/5','1.6')+' litres.'}; });
S('9·chem4.s_hard','9·chem4','milli-units a litre','a hardness report',()=>{ const n=pk([2,3,4,5,6,8]), w=pk(WHO); return {v:Q(n),story:w+' reads a water’s hardness from a lab report at '+AT()+': calcium and magnesium of '+n+' milli-units a litre.'}; });
S('9·chem4.s_field','9·chem4','square metres','an acid field to lime',()=>{ const n=pk([500,1000,2000,2500,5000,10000]), w=pk(WHO); return {v:Q(n),story:w+' paces out an acid field to lime at '+AT()+': '+n.toLocaleString('en-US')+' square metres.'}; });
S('9·chem4.s_tower','9·chem4','cubic metres a day','a cooling tower',()=>{ const n=pk([60,80,100,120,200,300]), w=pk(WHO); return {v:Q(n),story:w+' reads the log of a cooling tower at '+AT()+': it loses '+n+' cubic metres of water a day to evaporation.'}; });
