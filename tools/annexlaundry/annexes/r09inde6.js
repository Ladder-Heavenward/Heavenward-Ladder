/* 9·inde6 How Thick a Coat Does Dipping or Pouring Leave? (industrial engineering). Techniques: dip, galvanizing-line, coat-mass,
   slot, curtain. Numbers only from the page: coat as (thickness × pull speed) to the 2/3, speed by the factor to the 3/2; kettle
   10 minutes a jig, acid 40, places = time over beat rounded up; zinc 7.14 g a cubic centimetre, 1 µm on a square metre = 1 cm³;
   area a tonne as one over the plate's thickness; Q = h u w, 0.5 m/s, 0.6 m, 150 µm, 2.7 L a minute, solids share 0.4; curtain
   least flow 0.0001 m² a second, u ≥ q_min ÷ h. Other speeds, beats, step times, areas, widths, shares and flows are made-up cases.
   All techniques linked. */
//@nl
const R_r09inde6n=a=>{ const r=n=>{ const t=Math.round(Math.sqrt(n)); return t*t===n?t:null; }; const p=r(a.p), q=r(a.q); return p===null||q===null?null:Q(p,q); };
const W_r09inde6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* dip: to change the coat by a factor k, the pull speed changes by k to the three halves (k a square) */
nl('9·inde6.pull',{cite:'the dip technique',mk:()=>({}),
  say:(p,x,nm)=>'a pane drawn slowly from a coating bath takes a wet film that goes as the pull speed to the two thirds; the coat is to be '+nm+' times as thick, from the same liquid; give the number the pull speed is multiplied by',
  f:x=>{ if(!qpos(x)||qe(x,Q(1))) return null; const s=R_r09inde6n(x); if(!s) return null; const r=qpow(s,3); return r.p<=999&&r.q<=12?r:null; },
  w:x=>{ const s=R_r09inde6n(x); return W_r09inde6(qpow(s,3),[['the speed is taken to go in step with the coat',x],['the speed is squared, not raised to three halves',qm(x,x)],['the root is taken but not cubed',s],['three halves is read as three times',qm(x,Q(3))],['three halves is read as one and a half times',qm(x,Q(3,2))]]); },
  ln:(x,p,r)=>'speed factor = '+qs(x)+' to the 3/2 = (√'+qs(x)+')³ = '+r});
/* galvanizing-line: a slow step's tank places, its time over the kettle's beat, rounded up */
nl('9·inde6.tanks',{cite:'the galvanizing-line technique',mk:()=>({b:pick([8,10,12,15])}),
  say:(p,x,nm)=>'a galvanizing line sends a jig to the kettle every '+p.b+' minutes, and its acid step takes '+nm+' minutes a jig; give the acid tanks the line needs side by side',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.b&&n<=200?Q(Math.ceil(n/p.b)):null; },
  w:(x,p)=>{ const n=x.p, r=Math.ceil(n/p.b); return W_r09inde6(Q(r),[['the count is rounded down, so a jig waits',Math.floor(n/p.b)],['one acid tank is taken, as for the kettle',1],['one tank too many is fitted',r+1],['two jigs are taken to share each tank',Math.ceil(n/(2*p.b))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.b+', rounded up = '+r});
sd('9·inde6.counts','9·inde6','coat factors and step times',()=>pick([pick([4,9,Q(1,4),Q(9,4),4,9]),pick([20,25,30,40,45,50])]));
//@st
const R_r09inde6=a=>{ const r=n=>{ const t=Math.round(Math.sqrt(n)); return t*t===n?t:null; }; const p=r(a.p), q=r(a.q); return p===null||q===null?null:Q(p,q); };
const V_r09inde6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>9999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* dip: the coat at one pull speed to the coat at another, the coat going as the speed to the two thirds (ratios that are cubes) */
T('9·inde6.dip','9·inde6','nanometres','nanometres','the dip technique',
  q=>{ if(qf(q.v)>2000) return null; const c=pk([['1','8',Q(4)],['0.5','4',Q(4)],['4','0.5',Q(1,4)],['1','27',Q(9)],['8','1',Q(1,4)],['2','16',Q(4)]].filter(c=>nice(qm(q.v,c[2])))); return c?{a:c[0],b:c[1],k:c[2]}:null; },
  p=>'that is the dry coat left on a pane drawn from a coating bath at '+p.a+' mm a second; at slow speeds the film goes as the pull speed to the two thirds, and the pane is now drawn at '+p.b+' mm a second from the same liquid: find the new coat in nanometres',
  (p,x)=>qm(x,p.k),
  (p,x)=>{ const r=qm(p.k,R_r09inde6(p.k)); return V_r09inde6(qm(x,p.k),[[qm(x,r),'the coat is taken to go in step with the speed'],[qd(x,p.k),'the factor is put upside down, as if a faster pull left less'],[qm(x,qm(r,r)),'the coat is taken to go as the speed squared']]); });
SING['grams a square metre']='gram a square metre';
/* coat-mass: micrometres of zinc to grams on each square metre, times zinc's 7.14 */
T('9·inde6.zinc','9·inde6','micrometres','grams a square metre','the coat-mass technique',
  q=>{ const v=qm(q.v,Q(357,50)); return nice(v)&&qf(v)<=20000?{}:null; },
  ()=>'that is the thickness of a zinc coat on steel; zinc weighs 7.14 g a cubic centimetre, and a square metre of coat 1 µm thick is one cubic centimetre: find the coat mass in grams a square metre',
  (p,x)=>qm(x,Q(357,50)),
  (p,x)=>V_r09inde6(qm(x,Q(357,50)),[[qd(x,Q(357,50)),'the thickness is divided by the density'],[qm(x,Q(357,5000)),'a square metre of 1 µm is taken as a hundredth of a cubic centimetre'],[qm(x,Q(357,25)),'both faces are counted in a square metre of coat']]));
/* coat-mass: grams a square metre to the zinc on a piece of a given surface area */
T('9·inde6.piece','9·inde6','grams a square metre','grams','the coat-mass technique',
  q=>{ if(qf(q.v)>5000) return null; const a=pk([[Q(1,2),'0.5'],[Q(2),'2'],[Q(3),'3'],[Q(5),'5'],[Q(10),'10'],[Q(3,2),'1.5']].filter(a=>{ const v=qm(q.v,a[0]); return nice(v)&&qf(v)<=60000; })); return a?{a:a[0],as:a[1]}:null; },
  p=>'that is the coat mass of zinc on a galvanized frame whose surfaces, counted all round, come to '+p.as+' square metres: find the zinc in the coat in grams',
  (p,x)=>qm(x,p.a),
  (p,x)=>V_r09inde6(qm(x,p.a),[[qd(x,p.a),'the coat mass is divided by the area'],[qm(x,qm(p.a,Q(2))),'the faces are counted twice, though the area is already all round'],[qm(x,qm(p.a,Q(1,1000))),'the answer is divided by 1000, as if it were wanted in kilograms']]));
/* coat-mass: zinc a tonne of one plate to zinc a tonne of another, the area a tonne going as one over the thickness */
T('9·inde6.thin','9·inde6','kilograms','kilograms','the coat-mass technique',
  q=>{ if(qf(q.v)>200) return null; const c=pk([[8,4],[8,2],[6,3],[4,8],[10,5],[12,4],[6,12]].filter(([a,b])=>nice(qm(q.v,Q(a,b))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the zinc a tonne of '+p.a+' mm steel plate takes in its coat; a tonne of plate offers an area that goes as one over its thickness, and plate '+p.b+' mm thick takes the same coat: find its zinc a tonne in kilograms',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V_r09inde6(qm(x,Q(p.a,p.b)),[[qm(x,Q(p.b,p.a)),'thinner steel is taken to need less zinc a tonne'],[x,'the zinc a tonne is taken to stay the same'],[qm(x,Q(p.a*p.a,p.b*p.b)),'the thickness ratio is squared']]));
/* slot: web speed to the pump's flow, wet coat × speed × width, in litres a minute */
T('9·inde6.slot','9·inde6','metres a second','litres a minute','the slot technique',
  q=>{ if(qf(q.v)>10) return null; const c=pk([[150,Q(3,5),'0.6'],[100,Q(1),'1'],[200,Q(1,2),'0.5'],[50,Q(6,5),'1.2'],[150,Q(1),'1']].filter(c=>{ const v=qm(q.v,qm(Q(3*c[0],50),c[1])); return nice(v)&&qf(v)<=5000; })); return c?{h:c[0],w:c[1],ws:c[2]}:null; },
  p=>'that is the speed of a web under a slot die fed by a metering pump, coated '+p.ws+' m wide with a wet coat of '+p.h+' µm; the flow is the coat times the speed times the width, a cubic metre is 1000 litres and a minute 60 seconds: find the pump’s flow in litres a minute',
  (p,x)=>qm(x,qm(Q(3*p.h,50),p.w)),
  (p,x)=>{ const r=qm(x,qm(Q(3*p.h,50),p.w)); return V_r09inde6(r,[[qm(x,Q(3*p.h,50)),'the coated width is left out'],[qd(r,Q(60)),'the flow is given a second, not a minute'],[qm(r,Q(1000)),'the micrometres are taken as millimetres'],[qd(r,Q(1000)),'the cubic metres are not turned into litres']]); });
/* slot: a wet coat to the dry coat, times the solids share; the paste is the case */
T('9·inde6.dry','9·inde6','micrometres','micrometres','the slot technique',
  q=>{ if(qf(q.v)>1000) return null; const c=pk([[Q(2,5),'0.4','an electrode paste'],[Q(1,2),'a half','a paint'],[Q(3,10),'0.3','a lacquer'],[Q(3,5),'0.6','a filled coating']].filter(c=>nice(qm(q.v,c[0])))); return c?{s:c[0],ss:c[1],m:c[2]}:null; },
  p=>'that is the wet coat a metered coater lays of '+p.m+' whose solids share is '+p.ss+'; the dry coat is the wet coat times the solids share: find it in micrometres',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r09inde6(qm(x,p.s),[[qd(x,p.s),'the wet coat is divided by the solids share'],[qm(x,qa(Q(1),qn(p.s))),'the share that dries off is taken for what stays'],[x,'the coat is taken not to shrink'],[qm(x,qm(p.s,p.s)),'the solids share is applied twice']]));
/* curtain: the wet coat wanted to the least web speed, least flow a metre over the coat (one over: not walked back) */
T('9·inde6.curtain','9·inde6','micrometres','metres a second','the curtain technique',
  (q,c)=>{ const h=qf(q.v); if(h<2||h>200) return null; const k=pk([[Q(1),'0.0001'],[Q(2),'0.0002'],[Q(3,2),'0.00015']].filter(k=>{ const v=qd(qm(Q(100),k[0]),q.v); return nice(v)&&qf(v)<=40; })); return k?{k:k[0],ks:k[1]}:null; },
  p=>'that is the wet coat wanted from a curtain coater, which tears open below a flow of '+p.ks+' square metres a second for each metre of its width; the wet coat is that flow over the web speed, and a micrometre is a millionth of a metre: find the least web speed in metres a second',
  (p,x)=>qd(qm(Q(100),p.k),x),
  (p,x)=>{ const r=qd(qm(Q(100),p.k),x); return V_r09inde6(r,[[qd(x,qm(Q(100),p.k)),'the flow and the coat are put the wrong way up'],[qd(r,Q(1000)),'the micrometres are taken as millimetres'],[qm(r,Q(60)),'the speed is given a minute, not a second']]); });
//@src
S('9·inde6.s_coat','9·inde6','micrometres','a coat wanted',()=>{ const n=pk([10,20,25,50,100,150]), w=pk(WHO); return {v:Q(n),story:w+' is asked at '+AT()+' for a wet coat '+n+' micrometres thick.'}; });
S('9·inde6.s_zinc','9·inde6','micrometres','a zinc coat asked for',()=>{ const n=pk([50,75,100,125,150]), w=pk(WHO); return {v:Q(n),story:w+' is asked at '+AT()+' for a zinc coat '+n+' micrometres thick on a steel frame.'}; });
S('9·inde6.s_pane','9·inde6','nanometres','a coat on a pane',()=>{ const n=pk([50,80,100,120,150]), w=pk(WHO); return {v:Q(n),story:w+' measures the dry coat on a dipped pane of glass at '+AT()+': '+n+' nanometres.'}; });
S('9·inde6.s_web','9·inde6','metres a second','a moving web',()=>{ const c=pk([[Q(1,2),'0.5'],[Q(1),'1'],[Q(2),'2'],[Q(3,2),'1.5']]), w=pk(WHO); return {v:c[0],story:w+' runs a foil line at '+AT()+' at '+c[1]+' metre'+(c[1]==='1'?'':'s')+' a second.'}; });
