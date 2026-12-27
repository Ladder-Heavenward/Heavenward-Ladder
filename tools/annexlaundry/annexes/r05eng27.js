/* 5·eng27 Why Divide a Thing Into Parts? (engineering, rung 5). Techniques: compartment, layers-in-a-row, lamination, price-of-parts.
   Numbers only from the page: a loose pool's upset goes with the cube of its width, so n parts across leave 1/n² of it (one wall, a
   quarter); a holed tight compartment of n floods 1/n; cloths passing 1/2 each, (1/2)ⁿ; n shiny sheets with gaps pass 1/(n + 1)
   (one sheet 1/2, nine foils 1/10); core loss per kilogram goes with the sheet's thickness squared, n sheets 1/n²; the second sheet
   saves 1/2 − 1/3 = 1/6. Hull volumes, light levels, upsets and losses are stated cases. Every technique linked; the losses in watts
   are number links, as a watts-to-watts station is shut. */
//@nl
const W_r05eng27=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* compartment: walls that split a loose pool into n parts across its width cut the total upset to 1/n² */
nl('5·eng27.upset',{cite:'the compartment technique',mk:()=>({n:pick([2,3,4])}),
  say:(p,x,nm)=>'a tank’s loose pool upsets a vehicle by '+nm+' units on a bend; walls along it split it into '+p.n+' narrower pools across its width, and each pool’s upset goes with the cube of its width: give the total upset now',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,Q(p.n*p.n)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r05eng27(qd(x,Q(p.n*p.n)),[['the upset is taken to fall as the number of parts',qd(x,Q(p.n))],['each pool’s cubed share is given, not all '+p.n+' of them',qd(x,Q(p.n*p.n*p.n))],['the walls are taken to change nothing',x],['the parts are counted as walls, one fewer',p.n>2?qd(x,Q((p.n-1)*(p.n-1))):null]]),
  ln:(x,p,r)=>qs(x)+' × '+p.n+' × (1/'+p.n+')³ = '+qs(x)+' ÷ '+(p.n*p.n)+' = '+r});
/* layers-in-a-row: n shiny sheets with gaps between a hot wall and a cold one make n + 1 gaps, and pass 1/(n + 1) of the heat */
nl('5·eng27.foils',{cite:'the layers-in-a-row technique',mk:()=>({}),
  say:(p,x,nm)=>'a hot wall and a cold one have '+nm+' thin shiny sheets between them, with gaps, each sheet as shiny as the walls; give the share of the heat that still crosses',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=11?Q(1,n+1):null; },
  w:x=>{ const n=wh(x); return W_r05eng27(Q(1,n+1),[['the sheets are counted, not the gaps between them',Q(1,n)],['each sheet is taken to soak up half, as a cloth does',n<=3?Q(1,Math.pow(2,n)):null],['the share stopped is given, not the share that crosses',Q(n,n+1)],['one gap too many is counted',Q(1,n+2)]]); },
  ln:(x,p,r)=>qs(x)+' sheets make '+qs(qa(x,Q(1)))+' gaps: 1/('+qs(x)+' + 1) = '+r});
/* lamination: a solid core cut into n insulated sheets loses 1/n² of the power */
nl('5·eng27.lam',{cite:'the lamination technique',mk:()=>({n:pick([2,3,4,5,10])}),
  say:(p,x,nm)=>'a solid iron core wastes '+nm+' watts in stray currents; it is rebuilt of '+p.n+' thin sheets coated from each other, and the loss goes with the square of a sheet’s thickness: give the watts wasted now',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,Q(p.n*p.n)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r05eng27(qd(x,Q(p.n*p.n)),[['the loss is taken to fall as the thickness',qd(x,Q(p.n))],['the loss is taken to fall as the cube, as for a loose pool',qd(x,Q(p.n*p.n*p.n))],['the coat is forgotten, so the sheets act as one block',x]]),
  ln:(x,p,r)=>qs(x)+' × (1/'+p.n+')² = '+r});
/* price-of-parts: the heat the n-th shiny sheet saves, 1/n − 1/(n + 1) of what crossed with no sheet */
nl('5·eng27.price',{cite:'the price-of-parts technique',mk:()=>({n:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'between a hot wall and a cold one, with no sheet, '+nm+' watts of shining heat cross; give the watts the '+['','first','second','third','fourth','fifth'][p.n]+' shiny sheet with gaps saves, each sheet as shiny as the walls',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(1,p.n*(p.n+1))); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r05eng27(qm(x,Q(1,p.n*(p.n+1))),[['the heat still crossing is given, not the saving',qm(x,Q(1,p.n+1))],['every sheet is taken to save as much as the first',qd(x,Q(2))],['the share stopped by all '+p.n+(p.n===1?' sheet':' sheets')+' is given',qm(x,Q(p.n,p.n+1))],['the saving is taken from one sheet too few',p.n>1?qm(x,Q(1,(p.n-1)*p.n)):null]]),
  ln:(x,p,r)=>qs(x)+' × (1/'+p.n+' − 1/'+(p.n+1)+') = '+qs(x)+' × 1/'+(p.n*(p.n+1))+' = '+r});
sd('5·eng27.counts','5·eng27','sheets, upsets and losses',()=>pick([pick([1,2,3,4,5,9]),pick([36,72,100,144,200,400,600])]));
//@st
const V_r05eng27=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* compartment: a hull's volume to the volume flooded when one of n equal tight compartments is holed */
T('5·eng27.breach','5·eng27','cubic metres','cubic metres','the compartment technique',
  q=>{ const n=pk([2,3,4,5,6,8,10].filter(n=>nice(qd(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is the volume of a hull divided by tight walls into '+p.n+' equal compartments, and one is holed: find the volume that floods, in cubic metres',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r05eng27(qd(x,Q(p.n)),[[x,'the walls are taken as baffles with holes, so the whole hull floods'],[qd(x,Q(p.n*p.n)),'the share of the upset, one over n squared, is used for the flood'],[qm(x,Q(p.n-1,p.n)),'the part that stays dry is given']]));
/* layers-in-a-row: light reaching n cloths, each passing a share s, to the light under them */
T('5·eng27.cloth','5·eng27','lux','lux','the layers-in-a-row technique',
  q=>{ const c=pk([[2,1,2],[3,1,2],[2,1,3],[2,2,3],[2,3,4]].filter(([n,a,b])=>nice(qm(q.v,Q(Math.pow(a,n),Math.pow(b,n)))))); return c?{n:c[0],a:c[1],b:c[2]}:null; },
  p=>'that is the light falling on a greenhouse roof shaded by '+p.n+' cloths, one under another, each letting through '+qs(Q(p.a,p.b))+' of the light that reaches it: find the light under them, in lux',
  (p,x)=>qm(x,Q(Math.pow(p.a,p.n),Math.pow(p.b,p.n))),
  (p,x)=>V_r05eng27(qm(x,Q(Math.pow(p.a,p.n),Math.pow(p.b,p.n))),[[qm(x,Q(p.a,p.b)),'only the first cloth is counted'],[qm(x,Q(p.a*p.n,p.b)),'the shares are added, not multiplied'],[qd(x,Q(p.n+1)),'the shiny-sheet rule, one over n plus 1, is used for cloths that soak up'],[qm(x,Q(Math.pow(p.b-p.a,p.n),Math.pow(p.b,p.n))),'the share soaked up is used for the share let through']]));
//@src
S('5·eng27.s_hull','5·eng27','cubic metres','a barge’s hull',()=>{ const n=pk([120,240,360,600,1200]), w=pk(WHO); return {v:Q(n),story:w+' looks over a barge at '+AT()+': its hull holds '+n.toLocaleString('en-US')+' cubic metres.'}; });
S('5·eng27.s_sun','5·eng27','lux','sunlight on a greenhouse',()=>{ const n=pk([20000,40000,60000,80000]), w=pk(WHO); return {v:Q(n),story:w+' reads a light meter on a greenhouse roof at '+AT()+': '+n.toLocaleString('en-US')+' lux.'}; });
