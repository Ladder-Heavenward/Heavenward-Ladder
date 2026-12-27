/* 8·chem2 How Strong Is the Mix? (solutions). Techniques: brew, cutting, crossed-distances, fortifying, heap, oxygen-correction,
   solids, foam. Numbers only from the page: 225 g cup at 1.4%, 15 g dose, yield 21%; 200 L at 62% cut to 40%, proof twice the
   percent (American) or seven quarters of it (old British); air 21% oxygen, target 40%; 17 g of sugar a litre for each percent,
   238 g/L; scraps 120 g carbon and 8 g nitrogen a kilogram, leaves 450 and 9, target thirty, x = 1.5y; 2.7 kg of carbon dioxide a
   litre of fuel; oxygen 20.9% in spare air, reference 15%; 100 mL samples; glucose 180 g needs 192 g of oxygen; cream 200 mL to
   450 mL; a head that halves each half time. Other strengths, yields, samples and oxygen readings are said as cases. */
//@nl
const W3_r08chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r08chem2=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* cutting: a strength in percent by volume restated as proof */
nl('8·chem2.proof',{cite:'the cutting technique',mk:()=>pick([{s:'American',k:Q(2),o:Q(7,4)},{s:'old British',k:Q(7,4),o:Q(2)}]),
  say:(p,x,nm)=>'a spirit is '+nm+' percent alcohol by volume; on the '+p.s+' scale proof is the percent times '+(p.s==='American'?'two':'seven quarters')+': give its proof',
  f:(x,p)=>qpos(x)&&qlt(x,Q(101))?OK_r08chem2(qm(x,p.k)):null,
  w:(x,p)=>W3_r08chem2(qm(x,p.k),[['the other country’s scale is used',qm(x,p.o)],['the percent is divided by the factor',qd(x,p.k)],['the percent is taken as the proof',x]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+' = '+r+' proof'});
/* crossed-distances: litres of air for each litre of oxygen, each source's share the other's distance from the target */
nl('8·chem2.blend',{cite:'the crossed-distances technique',mk:()=>({}),
  say:(p,x,nm)=>'a mask blends pure oxygen with room air at 21 percent oxygen to give the patient '+nm+' percent; give the litres of air drawn in for each litre of oxygen',
  f:x=>{ const t=wh(x); return t&&t>21&&t<100?OK_r08chem2(Q(100-t,t-21)):null; },
  w:x=>{ const t=wh(x); return W3_r08chem2(Q(100-t,t-21),[['the distances are put the wrong way up',Q(t-21,100-t)],['the air’s share is measured from 0, not from the target',Q(100-t,t)],['the oxygen’s distance is measured from 21, not from the target',Q(79,t-21)],['only the oxygen’s distance from the target is used',Q(100-t)]]); },
  ln:(x,p,r)=>'air : oxygen = (100 − '+qs(x)+') : ('+qs(x)+' − 21) = '+r+' : 1'});
/* fortifying: sugar used to make a percent of alcohol, 17 grams a litre for each percent */
nl('8·chem2.sugar',{cite:'the fortifying technique',mk:()=>({}),
  say:(p,x,nm)=>'a grape juice ferments until it is '+nm+' percent alcohol, about 17 grams of sugar a litre making each percent; give the grams of sugar a litre used',
  f:x=>qpos(x)&&qlt(x,Q(21))?OK_r08chem2(qm(x,Q(17))):null,
  w:x=>W3_r08chem2(qm(x,Q(17)),[['the percent is divided by 17',qd(x,Q(17))],['17 is added to the percent',qa(x,Q(17))],['the 17 grams are taken to make ten percent',qm(x,Q(17,10))]]),
  ln:(x,p,r)=>qs(x)+' × 17 = '+r+' g/L'});
/* fortifying: potential alcohol, the sugar over the 17 grams a litre that make one percent */
nl('8·chem2.potential',{cite:'the fortifying technique',mk:()=>({}),
  say:(p,x,nm)=>'a grape juice holds '+nm+' grams of sugar in each litre, about 17 grams a litre making one percent of alcohol; give the percent of alcohol it could ferment to',
  f:x=>qpos(x)?OK_r08chem2(qd(x,Q(17))):null,
  w:x=>W3_r08chem2(qd(x,Q(17)),[['the sugar is taken off 100',qsub(Q(100),qd(x,Q(17))).p>0?qsub(Q(100),qd(x,Q(17))):null],['the sugar is read in tens of grams',qd(x,Q(10))],['the sugar is shared by 17 and then halved',qd(x,Q(34))],['the 17 is taken as making two percent',qd(x,Q(17,2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 17 = '+r+'%'});
/* heap: totals of carbon over nitrogen at thirty fix scraps at 1.5 times the leaves */
nl('8·chem2.heap',{cite:'the heap technique',mk:()=>({}),
  say:(p,x,nm)=>'a compost heap holds '+nm+' kg of dry leaves, 450 g of carbon and 9 g of nitrogen a kilogram, and food scraps, 120 g and 8 g a kilogram, are added until its total carbon is thirty times its total nitrogen; give the kilograms of scraps',
  f:x=>qpos(x)?OK_r08chem2(qm(x,Q(3,2))):null,
  w:x=>W3_r08chem2(qm(x,Q(3,2)),[['the ratio of the masses is turned over',qm(x,Q(2,3))],['the feedstocks’ own ratios, fifteen and fifty, are averaged by mass instead of the totals',qm(x,Q(4,3))],['the two are taken in equal masses',x]]),
  ln:(x,p,r)=>'120s + 450y = 30(8s + 9y) gives s = 1.5y = 1.5 × '+qs(x)+' = '+r});
/* oxygen-correction: a reading restated at 15% oxygen, times (20.9 − 15) over (20.9 − measured) */
nl('8·chem2.restate',{cite:'the oxygen-correction technique',mk:()=>pick([{m:'9.1',k:Q(1,2),r:Q(91,150)},{m:'3.2',k:Q(1,3),r:Q(16,75)},{m:'12.05',k:Q(2,3),r:Q(241,300)},{m:'17.95',k:Q(2),r:Q(359,300)}]),
  say:(p,x,nm)=>'an exhaust reads '+nm+' mg of nitrogen oxides in each cubic metre with '+p.m+' percent oxygen, spare air being 20.9 percent oxygen; give the reading restated at the agreed 15 percent, in mg a cubic metre',
  f:(x,p)=>qpos(x)?OK_r08chem2(qm(x,p.k)):null,
  w:(x,p)=>W3_r08chem2(qm(x,p.k),[['the factor is turned over',qd(x,p.k)],['the reading is left as read',x],['the reading is scaled by measured over reference oxygen',qm(x,p.r)],['the correction is applied twice',qm(x,qm(p.k,p.k))]]),
  ln:(x,p,r)=>qs(x)+' × (20.9 − 15)/(20.9 − '+p.m+') = '+qs(x)+' × '+qs(p.k)+' = '+r});
/* foam: a head that loses half of what is left each half time */
nl('8·chem2.halves',{cite:'the foam technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a beer’s head is '+nm+' cm tall at the pour and loses half of what is left in each half time; give its height after '+(p.k===1?'one half time':p.k===2?'two half times':'three half times')+', in cm',
  f:(x,p)=>qpos(x)&&qlt(x,Q(41))?OK_r08chem2(qd(x,Q(Math.pow(2,p.k)))):null,
  w:(x,p)=>W3_r08chem2(qd(x,Q(Math.pow(2,p.k))),[['the same height, half the first, is lost each time',qsub(x,qm(x,Q(p.k,2)))],['the height is halved once for all the time',qd(x,Q(2))],['the height is shared by twice the half times',qd(x,Q(2*p.k))],['one half time too many is counted',qd(x,Q(Math.pow(2,p.k+1)))],['one half time too few is counted',p.k>1?qd(x,Q(Math.pow(2,p.k-1))):null]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2'+(p.k===1?'':p.k===2?'²':'³')+' = '+r});
sd('8·chem2.mixes','8·chem2','strengths, masses and heights',()=>pick([pick([24,28,31,40,62]),pick([238,255,204,170]),pick([40,20,60,80]),pick([4,2,6,8])]));
//@st
['grams','litres','kilograms','millilitres','milligrams','milligrams a litre','grams of oxygen','grams of glucose'].forEach(u=>{ if(!SING[u]) SING[u]=u.replace(/^(\w+?)s\b/,'$1'); });
const V3_r08chem2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* brew: the drink's mass times its strength is the dissolved mass */
T('8·chem2.brew','8·chem2','grams','grams','the brew technique',
  q=>{ const s=pk([[Q(6,5),'1.2'],[Q(7,5),'1.4'],[Q(3,2),'1.5'],[Q(5,4),'1.25'],[Q(1),'1']].filter(s=>{ const v=qm(q.v,qd(s[0],Q(100))); return nice(v)&&qf(v)>=1&&qf(q.v)<=2000; })); return s?{s:s[0],t:s[1]}:null; },
  p=>'that is the mass of a brewed cup of coffee whose strength, the mass dissolved in it over the drink’s mass, is '+p.t+' percent: find the coffee dissolved in it, in grams',
  (p,x)=>qm(x,qd(p.s,Q(100))),
  (p,x)=>V3_r08chem2(qm(x,qd(p.s,Q(100))),[[qm(x,p.s),'the percent is not divided by 100'],[qm(x,qd(p.s,Q(10))),'the percent is read as tenths'],[qd(x,qd(p.s,Q(100))),'the drink is divided by the strength']]));
/* brew: the dissolved mass over the yield is the dry dose of grounds */
T('8·chem2.yield','8·chem2','grams','grams','the brew technique',
  q=>{ const y=pk([18,20,21,22,25].filter(y=>{ const v=qm(q.v,Q(100,y)); return nice(v)&&qf(v)<=500; })); return y?{y}:null; },
  p=>'that is the coffee dissolved in a brew whose yield, the dissolved mass over the dry grounds it came from, is '+p.y+' percent: find the dry dose of grounds, in grams',
  (p,x)=>qm(x,Q(100,p.y)),
  (p,x)=>V3_r08chem2(qm(x,Q(100,p.y)),[[qm(x,Q(p.y,100)),'the dissolved mass is multiplied by the yield'],[x,'the dissolved mass is taken as the dose'],[qm(x,Q(100,100-p.y)),'the yield is taken as the share left in the grounds']]));
/* cutting: the pure alcohol stays fixed, so the volume grows by the old strength over the new */
T('8·chem2.cut','8·chem2','litres','litres','the cutting technique',
  q=>{ const c=pk([[62,40],[60,40],[64,40],[50,40],[60,45],[56,42]].filter(c=>{ const v=qm(q.v,Q(c[0],c[1])); return nice(v)&&qf(v)<=5000; })); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the volume of a spirit at '+p.a+' percent alcohol by volume, to be cut with water to '+p.b+' percent, the pure alcohol staying fixed: find the final volume to top it up to, in litres',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V3_r08chem2(qm(x,Q(p.a,p.b)),[[qm(x,Q(p.b,p.a)),'the strengths are put the wrong way up'],[qm(x,Q(p.a-p.b,p.b)),'only the water to add is found'],[qm(x,Q(p.a,100)),'only the pure alcohol is found']]));
/* oxygen-correction: an emission is the activity times its factor, 2.7 kg of carbon dioxide a litre of fuel */
T('8·chem2.emit','8·chem2','litres','kilograms','the oxygen-correction technique',
  q=>{ const v=qm(q.v,Q(27,10)); return nice(v)&&qf(v)<=50000?{}:null; },
  ()=>'that is the diesel an engine burns, and its emission factor is about 2.7 kilograms of carbon dioxide for each litre burned: find the carbon dioxide made, in kilograms',
  (p,x)=>qm(x,Q(27,10)),
  (p,x)=>V3_r08chem2(qm(x,Q(27,10)),[[qd(x,Q(27,10)),'the litres are divided by the factor'],[qm(x,Q(27)),'the decimal point of the factor is lost'],[qm(x,Q(27,100)),'the factor is read as 0.27']]));
/* solids: a weighing's gain over the litres of sample */
T('8·chem2.solids','8·chem2','milligrams','milligrams a litre','the solids technique',
  q=>{ const v0=pk([50,100,200,250,500].filter(v=>{ const r=qm(q.v,Q(1000,v)); return nice(r)&&qf(r)<=20000&&qf(q.v)<=2000; })); return v0?{v:v0}:null; },
  p=>'that is the mass a dried filter gained when '+p.v+' mL of river water was poured through it: find the held solids, in milligrams a litre',
  (p,x)=>qm(x,Q(1000,p.v)),
  (p,x)=>V3_r08chem2(qm(x,Q(1000,p.v)),[[qm(x,Q(p.v,1000)),'the gain is multiplied by the litres, not divided'],[x,'the sample is taken as a litre'],[qm(x,Q(100,p.v)),'a litre is taken as 100 mL']]));
/* solids: glucose burned in full needs 192 g of oxygen for each 180 g */
T('8·chem2.demand','8·chem2','grams of glucose','grams of oxygen','the solids technique',
  q=>{ const v=qm(q.v,Q(16,15)); return nice(v)&&qf(v)<=20000?{}:null; },
  ()=>'that is glucose in a water, burned in full as C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O, so 180 grams of it need 192 grams of oxygen: find the oxygen it needs, in grams',
  (p,x)=>qm(x,Q(16,15)),
  (p,x)=>V3_r08chem2(qm(x,Q(16,15)),[[qm(x,Q(15,16)),'the masses are put the wrong way up'],[qm(x,Q(32,180)),'one oxygen molecule is counted, not six'],[qm(x,Q(6)),'the six molecules are taken as six grams for each gram']]));
/* foam: a liquid whipped to an air gain g fills its own volume times (1 + g) */
T('8·chem2.foam','8·chem2','millilitres','millilitres','the foam technique',
  q=>{ const g=pk([Q(1,2),Q(1),Q(5,4),Q(3,2),Q(2)].filter(g=>{ const v=qm(q.v,qa(Q(1),g)); return nice(v)&&qf(v)<=20000; })); return g?{g}:null; },
  p=>'that is the volume of cream whipped to an air gain of '+qs(p.g)+', the volume added over the volume of liquid that went in: find the foam’s volume, in millilitres',
  (p,x)=>qm(x,qa(Q(1),p.g)),
  (p,x)=>V3_r08chem2(qm(x,qa(Q(1),p.g)),[[qm(x,p.g),'only the air beaten in is found'],[qd(x,qa(Q(1),p.g)),'the cream is divided by one more than the gain'],[qa(x,p.g),'the gain is added to the millilitres']]));
//@src
S('8·chem2.s_cask','8·chem2','litres','a cask of spirit',()=>{ const n=pk([100,200,250,300,400,500]), w=pk(WHO); return {v:Q(n),story:w+' draws a cask of whisky at '+AT()+': '+n+' litres.'}; });
S('8·chem2.s_cup','8·chem2','grams','a cup of coffee',()=>{ const n=pk([200,225,250,300,400]), w=pk(WHO); return {v:Q(n),story:w+' weighs a cup of coffee just brewed at '+AT()+': '+n+' grams.'}; });
