/* 15·chem2 What Does the Area Under a Lab Curve Measure? (analysis and lab methods, rung 15). Techniques: stripping-charge, day-light,
   mass-step, heat-peak, carry-heat, equal-area, touch-twice. Numbers only from the page: 420 μC under a hydrogen peak, 210 μC a cm² (420 for
   carbon monoxide, two electrons a site), 2.0 cm² over an outline of 0.20 cm², ten times; 38.5 mol of light a m² in a day, four fifths
   absorbed, about 31; 10.00 mg of a start of 146.1 g a mole losing 12.3% (18.0 g, water); 145 mJ under an indium peak of 5.07 mg; −92 kJ at
   300 K, a capacity gap from −45 to −22 J a kelvin, 400 K to 700 K; touching points 0.2 and 0.8, a make-up of 0.4 putting 1/3 in the 0.8
   layer. Other charges, outlines, shares, masses, gaps and make-ups are made-up cases.
   No link: the equal-area technique finds its level line by trial areas under a wiggle with no formula on the ladder; the day-light watts
   to lumps step needs Planck's constant and Avogadro's number in powers of ten past what a link's numbers can carry. */
//@nl
const W_r15chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* stripping-charge: the true surface over the outline, how many times rougher than it looks */
nl('15·chem2.rough',{cite:'the stripping-charge technique',mk:()=>({o:pick([Q(1,5),Q(1,2),Q(1),Q(1,4),Q(2),Q(1,10)])}),
  say:(p,x,nm)=>'a stripping peak shows an electrode’s true surface is '+nm+' cm², and its outline is '+qs(p.o)+' cm²; give how many times its outline the true surface is',
  f:(x,p)=>qpos(x)&&qlt(p.o,x)?qd(x,p.o):null,
  w:(x,p)=>W_r15chem2(qd(x,p.o),[['the outline is divided by the true surface',qd(p.o,x)],['the two are multiplied',qm(x,p.o)],['the outline is taken off',qsub(x,p.o)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.o)+' = '+r});
/* day-light: the light a canopy received, the share it absorbs of the day's total */
nl('15·chem2.canopy',{cite:'the day-light technique',mk:()=>({a:pick([Q(4,5),Q(3,4),Q(9,10),Q(2,3),Q(1,2),Q(5,6)])}),
  say:(p,x,nm)=>'a day’s usable light on a greenhouse is '+nm+' mol a square metre, the area under its curve, and the canopy absorbs '+qs(p.a)+' of it; give the light the crop received, in mol a square metre',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?qm(x,p.a):null,
  w:(x,p)=>W_r15chem2(qm(x,p.a),[['the whole light landing is counted',x],['the share not absorbed is used',qm(x,qsub(Q(1),p.a))],['the light is divided by the share',qd(x,p.a)]]),
  ln:(x,p,r)=>qs(p.a)+' × '+qs(x)+' = '+r});
/* mass-step: a step's share of the start times the start's mass a mole, the mass a mole of what left */
nl('15·chem2.molar',{cite:'the mass-step technique',mk:()=>({M:pick([146,100,200,250,150,300,180])}),
  say:(p,x,nm)=>'a heated sample whose start weighs '+p.M+' g a mole loses '+nm+' percent of its mass in one step; give the mass of a mole of what left, in grams',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qd(qm(x,Q(p.M)),Q(100)):null,
  w:(x,p)=>W_r15chem2(qd(qm(x,Q(p.M)),Q(100)),[['the percent is used as a share without dividing by 100',qm(x,Q(p.M))],['the mass left, not the mass lost, is used',qd(qm(qsub(Q(100),x),Q(p.M)),Q(100))],['the start’s mass is divided by the share',qd(Q(100*p.M),qm(x,Q(100)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 100 × '+p.M+' = '+r});
/* heat-peak: the base line over the heating rate, the heat capacity, rate in kelvin a minute */
nl('15·chem2.cap',{cite:'the heat-peak technique',mk:()=>({r:pick([10,5,20,2,6])}),
  say:(p,x,nm)=>'under its peaks a heated sample’s base line sits at '+nm+' mW, and it is heated at '+p.r+' kelvin a minute; give its heat capacity, in mJ a kelvin',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qd(qm(x,Q(60)),Q(p.r)):null,
  w:(x,p)=>W_r15chem2(qd(qm(x,Q(60)),Q(p.r)),[['the minutes are not turned into seconds',qd(x,Q(p.r))],['the base line is multiplied by the rate',qm(x,Q(p.r))],['the seconds are put on the wrong side',qd(x,Q(60*p.r))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.r+' ÷ 60) = '+r});
/* carry-heat: a constant capacity gap makes the area a box; a gap of products less reactants of −g J/K over a warming of D K */
nl('15·chem2.carry',{cite:'the carry-heat technique',mk:()=>pick([{g:45,D:400},{g:30,D:400},{g:20,D:200},{g:50,D:100},{g:25,D:400},{g:40,D:300}]),
  say:(p,x,nm)=>'a reaction gives out '+nm+' kJ at one temperature, and its products hold '+p.g+' J a kelvin less heat than its reactants at every temperature; give the heat it gives out '+p.D+' K hotter, in kJ',
  f:(x,p)=>qpos(x)&&qlt(x,Q(800))?qa(x,Q(p.g*p.D,1000)):null,
  w:(x,p)=>W_r15chem2(qa(x,Q(p.g*p.D,1000)),[['the heat is taken to be the same at every temperature',x],['the area under the gap is taken off',qsub(x,Q(p.g*p.D,1000))],['joules are added as kilojoules',qa(x,Q(p.g*p.D))],['the gap is multiplied by the end temperature, not the warming',qa(x,Q(p.g*(p.D+300),1000))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.g+' × '+p.D+' ÷ 1000 = '+r});
/* touch-twice: the share in the richer layer, read along the line between the touching points */
const LC_r15chem2=[[20,80],[30,60],[20,40],[40,60],[50,62],[10,40],[60,90],[70,82],[5,15],[2,8],[1,5],[80,96],[10,70]];
const LV_r15chem2=(x,p)=>{ const n=wh(x); if(!n||n<2||n>95) return null; for(let i=0;i<LC_r15chem2.length;i++){ const c=LC_r15chem2[(i+p.r)%LC_r15chem2.length]; if(n>c[0]&&n<c[1]&&(c[1]-c[0])%2===0) return {a:c[0],b:c[1]}; } return null; };
nl('15·chem2.lever',{cite:'the touch-twice technique',mk:()=>({r:rint(0,12)}),
  say:(p,x,nm)=>{ const c=LV_r15chem2(x,p)||{a:LC_r15chem2[p.r][0],b:LC_r15chem2[p.r][1]}; return 'a mixture’s line touches its curve at make-ups of '+c.a+' and '+c.b+' percent; a mixture of '+nm+' percent splits into those two layers; give the share of it in the '+c.b+' percent layer'; },
  f:(x,p)=>{ const c=LV_r15chem2(x,p); return c?Q(x.p-c.a,c.b-c.a):null; },
  w:(x,p)=>{ const c=LV_r15chem2(x,p); return c?W_r15chem2(Q(x.p-c.a,c.b-c.a),[['the share in the other layer is given',Q(c.b-x.p,c.b-c.a)],['the make-up is read as the share',Q(x.p,100)],['the distance is taken over the far touching point',Q(x.p-c.a,c.b)],['the share is taken as one half, the middle of the line',Q(1,2)]]):[]; },
  ln:(x,p,r)=>{ const c=LV_r15chem2(x,p); return '('+qs(x)+' − '+c.a+') ÷ ('+c.b+' − '+c.a+') = '+r; }});
sd('15·chem2.counts','15·chem2','surfaces, shares and heats',()=>pick([pick([2,5,1,4]),pick([Q(77,2),30,40,20]),pick([12,19,30,25,40]),pick([92,46,100,50]),pick([40,50,35,65])]));
//@st
const SI_r15chem2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r15chem2=v=>nice(v)&&SI_r15chem2(v);
const V_r15chem2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r15chem2(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* stripping-charge: a true surface to the charge a single layer on it gives when stripped (walked back, the page's surface from a charge) */
T('15·chem2.strip','15·chem2','square centimetres','microcoulombs','the stripping-charge technique',
  q=>{ const m=pk([['hydrogen atoms',210,'one electron'],['carbon monoxide',420,'two electrons']].filter(a=>OK_r15chem2(qm(q.v,Q(a[1])))&&qf(q.v)<=50)); return m?{ly:m[0],k:m[1],e:m[2]}:null; },
  p=>'that is the true surface of a metal electrode, and a single layer of '+p.ly+' on it, '+p.e+' for each site, holds '+p.k+' μC on each square centimetre: find the charge under the peak when the layer is stripped off, the steady background aside, in microcoulombs',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r15chem2(qm(x,Q(p.k)),p.k===210?[[qm(x,Q(420)),'the two-electron figure of a carbon monoxide layer is used'],[qm(x,Q(105)),'half the charge of a layer is taken for each square centimetre'],[qm(x,Q(21)),'the charge of a layer is read ten times too small']]
    :[[qm(x,Q(210)),'the one-electron figure of a hydrogen layer is used'],[qm(x,Q(840)),'the two electrons are counted twice'],[qm(x,Q(42)),'the charge of a layer is read ten times too small']]));
/* heat-peak: the area of a melting peak, in mJ, to the heat of melting per gram, over the mass in mg */
T('15·chem2.melt','15·chem2','millijoules','joules a gram','the heat-peak technique',
  q=>{ const m=pk([5,4,2,10,8,3,6,12].filter(m=>OK_r15chem2(qd(q.v,Q(m)))&&qf(q.v)<=2000)); return m?{m}:null; },
  p=>'that is the area of a melting peak above its base line, the heat the melting took, for a sample of '+p.m+' mg: find its heat of melting, in joules a gram',
  (p,x)=>qd(x,Q(p.m)),
  (p,x)=>V_r15chem2(qd(x,Q(p.m)),[[qm(x,Q(p.m)),'the heat is multiplied by the mass'],[qd(x,Q(1000*p.m)),'the millijoules are made joules but the milligrams are left'],[qd(Q(p.m),x),'the mass is divided by the heat']]));
/* mass-step: the mass a heated sample loses in one step to its share of the start, in percent */
T('15·chem2.step','15·chem2','milligrams','percent','the mass-step technique',
  q=>{ const s=pk([10,20,25,50,8,40,16].filter(s=>qf(q.v)<s&&OK_r15chem2(qd(qm(q.v,Q(100)),Q(s))))); return s?{s}:null; },
  p=>'that is the mass a heated sample loses in one clean step, from a start of '+p.s+' mg: find the step as a share of the start, in percent',
  (p,x)=>qd(qm(x,Q(100)),Q(p.s)),
  (p,x)=>V_r15chem2(qd(qm(x,Q(100)),Q(p.s)),[[qd(qm(qa(Q(p.s),qn(x)),Q(100)),Q(p.s)),'the mass left is taken, not the mass lost'],[qd(Q(100*p.s),x),'the start is divided by the step'],[qd(qm(x,Q(100)),qa(Q(p.s),qn(x))),'the step is set against the mass left, not the start']]));
//@src
S('15·chem2.s_peak','15·chem2','microcoulombs','a stripping peak',()=>{ const n=pk([420,840,210,630,1260]), w=pk(WHO); return {v:Q(n),story:w+' strips a single layer of atoms off a platinum electrode at '+AT()+'; the charge under the peak, background off, is '+n+' microcoulombs.'}; });
S('15·chem2.s_elec','15·chem2','square centimetres','a rough electrode',()=>{ const n=pk([2,4,5,3,10,1]), w=pk(WHO); return {v:Q(n),story:w+' makes a rough platinum electrode for a fuel cell at '+AT()+'; an earlier test gave its true surface as '+n+' square centimetre'+(n===1?'':'s')+'.'}; });
S('15·chem2.s_melt','15·chem2','millijoules','a melting peak',()=>{ const n=pk([145,140,150,120,100,240]), w=pk(WHO); return {v:Q(n),story:w+' finds the area of a melting peak in a calorimeter at '+AT()+': '+n+' millijoules.'}; });
S('15·chem2.s_step','15·chem2','milligrams','a step in a heated sample',()=>{ const n=pk([2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' heats a white powder on a balance in a furnace at '+AT()+', and its first step loses '+n+' milligrams.'}; });
