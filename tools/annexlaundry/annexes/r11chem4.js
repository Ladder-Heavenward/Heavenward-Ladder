/* 11·chem4 How Much Steam Does It Take to Dry Something? (chemistry, rung 11). Techniques: steam-per-water, chain, gain, dry-share,
   freezing-load, melt-cool-rewarm, settling-area. Numbers only from the page: sap 2% sugar to syrup 66%; latent heat 2260 kJ a kilogram,
   a kilogram of steam about a kilogram of water; n boilers about 1/n of the steam; flash 110 to 40 °C with steam heating the last
   10 degrees, about 7 kg a kg; water carried per kg of dry matter = wet share over dry share (20%, 45%, 95% dry); peas four fifths water,
   67 + 267 + 30 = 364 kJ a kg of peas from 20 °C to −18 °C (water 4.18, ice 2.09, freezing 334); rising speed 0.0005 m an hour (half a litre an hour for each square metre), 100 discs
   of 0.1 m². Other dry shares, temperature spans and rising speeds are cases, said as cases.
   No link: melt-cool-rewarm is a schedule of temperatures chosen against melting points; nothing in it is computed. */
//@nl
const W3_r11chem4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* dry-share: water carried per kilogram of dry matter, (100 − d) / d at d percent dry */
nl('11·chem4.carried',{cite:'the dry-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a wet sheet is '+nm+' percent dry matter by mass; give the kilograms of water it carries for each kilogram of dry matter, the wet share over the dry share',
  f:x=>{ const d=wh(x); return d&&d>=5&&d<=95?qd(Q(100-d),Q(d)):null; },
  w:x=>{ const d=wh(x); return d?W3_r11chem4(qd(Q(100-d),Q(d)),[['the dry share is put over the wet',qd(Q(d),Q(100-d))],['the wet share is given, per kilogram of sheet, not of dry matter',Q(100-d,100)],['the whole sheet is put over the dry share, the dry matter counted as water',Q(100,d)],['the wet share is given as a percentage',Q(100-d)]]):[]; },
  ln:(x,p,r)=>'(100 − '+qs(x)+') / '+qs(x)+' = '+r});
/* chain: the steam for W kilograms of water with n boilers in a chain, about W / n */
nl('11·chem4.boilers',{cite:'the chain technique',mk:()=>({W:pick([60,90,120,180,240,360])}),
  say:(p,x,nm)=>'a chain of '+nm+' boilers, each fed by the vapour of the one before and run colder, is to boil off '+p.W+' kg of water; give the kilograms of steam it needs, before losses',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=12?qd(Q(p.W),Q(n)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W3_r11chem4(qd(Q(p.W),Q(n)),[['the water is multiplied by the boilers',p.W*n],['the chain is left out, a kilogram of steam for each kilogram of water',p.W],['one boiler too many is counted',qd(Q(p.W),Q(n+1))],n>1?['the first boiler is taken to boil nothing more than the steam it gets',qd(Q(p.W),Q(n-1))]:null].filter(Boolean)):[]; },
  ln:(x,p,r)=>p.W+' / '+qs(x)+' = '+r});
/* settling-area: a stack of n discs of 1/10 m² each, settling area n / 10 square metres */
nl('11·chem4.discs',{cite:'the settling-area technique',mk:()=>({a:pick([Q(1,10),Q(1,5),Q(1,4)])}),
  say:(p,x,nm)=>'a separator stacks '+nm+' discs, each giving '+qs(p.a)+' of a square metre for the drops to settle on; give the settling area of the stack in square metres',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=400?qm(Q(n),p.a):null; },
  w:(x,p)=>{ const n=wh(x); return n?W3_r11chem4(qm(Q(n),p.a),[['the discs are counted, not their area',n],['the discs are divided by the area of one',qd(Q(n),p.a)],['only one disc’s area is given',p.a]]):[]; },
  ln:(x,p,r)=>qs(x)+' · '+qs(p.a)+' = '+r});
sd('11·chem4.counts','11·chem4','percent dry, boilers in a chain, discs in a stack',()=>pick([pick([10,20,25,40,45,50,60,80]),pick([2,3,4,5,6]),pick([20,50,100,120])]));
//@st
const F_r11chem4=a=>a.p/a.q;
const V3_r11chem4=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q<1||qe(v,r)||o.some(z=>qe(z[0],v))||F_r11chem4(v)>99999||(si&&!SI_r11chem4(v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* the walk writes an amount from rung 8 up as 1.0 to 999.9 with a front part (kilo, mega ...): keep amounts that can be so written */
const SI_r11chem4=v=>{ if(!v||!(v.p>0)) return false; for(const E of [-6,-3,0,3,6]){ const num=v.p*10*(E<0?Math.pow(10,-E):1), den=v.q*(E>0?Math.pow(10,E):1); if(num%den===0){ const d=num/den; if(d>=10&&d<10000) return true; } } return false; };

/* steam-per-water: kilograms of feed to kilograms of water to boil off, from a balance of the dry matter, a% in and b% out */
const DS_r11chem4=[[2,66],[10,50],[20,60],[5,50],[10,40],[25,75],[20,80]];
T('11·chem4.water','11·chem4','kilograms','kilograms of water','the steam-per-water technique',
  q=>{ if(!(q.v.p>0)||F_r11chem4(q.v)>20000) return null; const c=pk(DS_r11chem4.filter(([a,b])=>nice(qm(q.v,Q(b-a,b))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is a feed of '+p.a+'% dry matter by mass, boiled down to '+p.b+'%; the dry matter passes through unchanged, so it fixes the mass that is left: find the water boiled off, in kilograms',
  (p,x)=>qm(x,Q(p.b-p.a,p.b)),
  (p,x)=>V3_r11chem4(qm(x,Q(p.b-p.a,p.b)),[[qm(x,Q(100-p.b,100)),'the product’s share is taken off the feed as if it were kilograms'],[qm(x,Q(p.a,p.b)),'the product left is given, not the water'],[qm(x,Q(p.b-p.a,100)),'the percentage points are taken as the share boiled off'],[qm(x,Q(100-p.a,100)),'all the feed’s water is taken as boiled off']]));
/* chain: kilograms of water to boil off to kilograms of steam with n boilers, about the water over n */
T('11·chem4.chain','11·chem4','kilograms of water','kilograms','the chain technique',
  q=>{ if(!(q.v.p>0)) return null; const n=pk([2,3,4,5,6].filter(n=>nice(qd(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is the water to boil off in a chain of '+p.n+' boilers, each run colder than the one before and fed by its vapour, so a kilogram of steam boils about '+p.n+' kilograms: find the steam in kilograms, before losses',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V3_r11chem4(qd(x,Q(p.n)),[[x,'the chain is left out, a kilogram of steam for each kilogram of water'],[qm(x,Q(p.n)),'the water is multiplied by the boilers'],[qd(x,Q(p.n+1)),'one boiler too many is counted']]));
/* steam-per-water: kilograms of steam condensing to kilojoules of heat, about 2260 a kilogram */
const WL_r11chem4=x=>[[qm(x,Q(418,100)),'the water’s warming heat, 4.18 a kilogram a degree, is used for the change of state'],[qm(x,Q(334)),'the freezing heat is used, not the boiling heat'],[qm(x,Q(1130)),'the steam is taken to give back only half of what boiling took'],[qm(x,Q(226)),'the latent heat is read ten times too small'],[qm(x,Q(22600)),'the latent heat is read ten times too big'],[qm(x,Q(2678)),'the warming from 0 °C to the boil, 418 a kilogram, is added though the steam only condenses'],[qd(x,Q(2260)),'the steam is divided by the latent heat'],[qm(x,Q(226,100)),'the kilograms are taken as grams, a thousand times too small']];
T('11·chem4.latent','11·chem4','kilograms','kilojoules of heat','the steam-per-water technique',
  q=>q.v.p>0&&F_r11chem4(q.v)<=2000&&SI_r11chem4(qm(q.v,Q(2260)))&&V3_r11chem4(qm(q.v,Q(2260)),WL_r11chem4(q.v),1).length===3?{}:null,
  ()=>'that is steam condensing in a boiler’s tubes; it gives up its latent heat, about 2260 kJ a kilogram, as boiling takes: find the heat it gives, in kilojoules',
  (p,x)=>qm(x,Q(2260)),
  (p,x)=>V3_r11chem4(qm(x,Q(2260)),WL_r11chem4(x),1));
/* gain: kilograms of steam to kilograms of fresh water from a flash plant, the flash span over the degrees the steam heats */
const GN_r11chem4=[[110,40,10],[100,40,10],[110,40,5],[90,40,10],[110,30,10],[120,40,10]];
T('11·chem4.gain','11·chem4','kilograms','kilograms of water','the gain technique',
  q=>{ if(!(q.v.p>0)||F_r11chem4(q.v)>5000) return null; const c=pk(GN_r11chem4.filter(([t,b,s])=>nice(qm(q.v,Q(t-b,s))))); return c?{t:c[0],b:c[1],s:c[2]}:null; },
  p=>'that is the steam fed to a sea-water plant whose brine is heated by the steam over the last '+p.s+' degrees to '+p.t+' °C and flashes down to '+p.b+' °C in chambers at falling pressure; each degree heated or flashed is the same heat a kilogram, so the fresh water per kilogram of steam is the flash span over the steam’s degrees: find the fresh water made, in kilograms',
  (p,x)=>qm(x,Q(p.t-p.b,p.s)),
  (p,x)=>V3_r11chem4(qm(x,Q(p.t-p.b,p.s)),[[qm(x,Q(p.t,p.s)),'the flash is counted from 0 °C, not from where the brine stops'],[qm(x,Q(p.s,p.t-p.b)),'the ratio is turned upside down'],[qm(x,Q(p.t-p.b+p.s,p.s)),'the steam’s own degrees are counted in the flash too'],[x,'a kilogram of steam is taken to make a kilogram of water, as one boiler']]));
/* dry-share: kilograms of dry fibre to kilograms of water removed between a% dry and b% dry */
const DR_r11chem4=[[20,45],[20,50],[25,50],[50,80],[20,80],[40,80],[20,40],[25,75]];
const CW_r11chem4=d=>Q(100-d,d);
T('11·chem4.press','11·chem4','kilograms','kilograms of water','the dry-share technique',
  q=>{ if(!(q.v.p>0)||F_r11chem4(q.v)>20000) return null; const c=pk(DR_r11chem4.filter(([a,b])=>nice(qm(q.v,qa(CW_r11chem4(a),qn(CW_r11chem4(b))))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the dry fibre in a sheet taken from '+p.a+'% dry to '+p.b+'% dry; the water carried for each kilogram of dry matter is the wet share over the dry share at each stage: find the water removed between them, in kilograms',
  (p,x)=>qm(x,qa(CW_r11chem4(p.a),qn(CW_r11chem4(p.b)))),
  (p,x)=>V3_r11chem4(qm(x,qa(CW_r11chem4(p.a),qn(CW_r11chem4(p.b)))),[[qm(x,Q(p.b-p.a,100)),'the percentage points gained are taken as the share of water removed'],[qm(x,CW_r11chem4(p.a)),'all the water at the start is taken as removed'],[qm(x,CW_r11chem4(p.b)),'the water left at the end is given'],[qm(x,qa(Q(p.a,100-p.a),qn(Q(p.b,100-p.b)))),'the dry share is put over the wet']].map(([v,w])=>[v&&v.p<0?null:v,w])));
/* freezing-load: kilograms of peas, about four fifths water, to the kilojoules a freezer takes out from 20 °C to −18 °C, the page’s
   67 + 267 + 30 = 364 kJ a kilogram of peas */
const WF_r11chem4=x=>[[qm(x,Q(97)),'the freezing heat is left out, as if it were only mcΔT'],[qm(x,Q(267)),'only the freezing heat is counted'],[qm(x,Q(455)),'the peas are taken as all water'],[qm(x,Q(334)),'a whole kilogram of water is frozen and the cooling left out'],[qm(x,Q(67)),'only the cooling to 0 °C is counted'],[qm(x,Q(334+67+30)),'the latent heat of a whole kilogram of water is used with the peas’ cooling terms']];
T('11·chem4.freeze','11·chem4','kilograms','kilojoules of heat','the freezing-load technique',
  q=>q.v.p>0&&F_r11chem4(q.v)<=2000&&SI_r11chem4(qm(q.v,Q(364)))&&V3_r11chem4(qm(q.v,Q(364)),WF_r11chem4(q.v),1).length===3?{}:null,
  ()=>'that is a batch of peas, about four fifths water, to be frozen from 20 °C to −18 °C; for each kilogram of peas, cooling the water to 0 °C takes out about 67 kJ, freezing it 267 and cooling the ice 30: find the heat the freezer must take out, in kilojoules',
  (p,x)=>qm(x,Q(364)),
  (p,x)=>V3_r11chem4(qm(x,Q(364)),WF_r11chem4(x),1));
/* settling-area: square metres of settling area to millilitres an hour cleared, the rising speed times the area */
const SP_r11chem4=[[Q(5,10000),500,'0.0005 metres'],[Q(1,1000),1000,'0.001 metres'],[Q(2,1000),2000,'0.002 metres']];
T('11·chem4.settle','11·chem4','square metres','millilitres an hour','the settling-area technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk(SP_r11chem4.filter(s=>{ const v=qm(q.v,Q(s[1])); return nice(v)&&F_r11chem4(v)<=60000; })); return c?{k:c[1],s:c[2]}:null; },
  p=>'that is the settling area in a tank of milk whose fat drops rise '+p.s+' an hour; the flow it clears is the rising speed times the area, and a cubic metre is a million millilitres: find the flow it clears, in millilitres an hour',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V3_r11chem4(qm(x,Q(p.k)),[[qm(x,Q(p.k,1000)),'a cubic metre is taken as a thousand millilitres'],[qd(x,Q(p.k,1000000)),'the area is divided by the speed'],[qm(x,Q(p.k*1000)),'a cubic metre is taken as a thousand million millilitres'],[qa(x,Q(p.k)),'the speed and the area are added, not multiplied']]));
//@src
S('11·chem4.s_sap','11·chem4','kilograms','sap from the trees',()=>{ const n=pk([33,66,99,100,200,330]), w=pk(WHO); return {v:Q(n),story:w+' collects maple sap at '+AT()+': '+n+' kilograms of it.'}; });
S('11·chem4.s_peas','11·chem4','kilograms','a batch of peas for the freezer',()=>{ const n=pk([100,200,300,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' weighs a batch of shelled peas for the freezer at '+AT()+': '+n+' kilograms.'}; });
S('11·chem4.s_fibre','11·chem4','kilograms','fibre on a paper machine',()=>{ const n=pk([9,18,36,40,100,120]), w=pk(WHO); return {v:Q(n),story:w+' reads the dry fibre going onto a paper machine’s screen at '+AT()+' in one minute: '+n+' kilograms.'}; });
//@rg
/* the steam a chain of boilers needs against their count, about W / n */
K({id:'11·chem4.steam',step:'11·chem4',title:'steam against boilers in a chain',make(){
  const W=pk([60,120,180,240]), n=pk([2,3,4,5,6].filter(n=>W%n===0)), f=k=>W/k;
  const right=String(W/n), o=four(right,[W*n,W,W/(n+1),W/(n-1),2*W/n].filter(v=>Number.isInteger(v)).map(String)); if(!o) return null;
  return card(this,{ix:W+'/'+n,fig:plot({x:[0,7],y:[0,W],sx:1,sy:W/4,xl:'boilers in the chain',yl:'steam, kg',parts:[{t:'fn',f,from:0.8,to:7,n:80},{t:'dots',pts:[[1,W],[2,W/2],[3,W/3],[4,W/4],[5,W/5],[6,W/6]]}]},'kilograms of steam needed against the number of boilers'),
    ask:'The curve gives the steam a chain of boilers needs, before losses, to boil off a fixed load of water. How many kilograms of steam does a chain of '+n+' boilers need?',right,opts:o,
    why:'Chain technique: each kilogram of steam boils about one kilogram in each boiler, so n boilers need about the water over n. One boiler needs '+W+' kg, so '+n+' need '+W+' ÷ '+n+' = '+right+' kg. Multiplying instead runs the curve the wrong way.'}); }});
