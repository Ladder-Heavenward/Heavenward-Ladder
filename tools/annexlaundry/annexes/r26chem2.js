/* 26·chem2 How Do You Run a Reactor That Keeps Changing? (chemistry, rung 26). Techniques: growing-feed, hold-the-flow, choke,
   weakening, make-up, medium, reach. Numbers only from the page: yeast 10 g a litre in 1000 litres, syrup 500 g a litre, Y = 1/2,
   μ = 0.1 an hour (F₀ = 4 L/h); μ_m 0.4 or 0.5 an hour, K_s 0.1 or 1 g a litre, K_i 25; a = 1/(1 + k_dt); ten degrees for each
   halving of a; ā = 0.6 and k_d = 0.05 a day, 150 t held; 550 kJ a kilogram over 2 kJ a kilogram and degree, half block and half
   solvent. Other feeds, rates, strengths and heats are made-up cases.
   No link: the reach technique's pipe times are logs that come out exact only by chance, and its tank times need the feed's trace
   of B; first-order weakening e^(−k_dt) is exact only at chosen logs, which the halving link covers. */
//@nl
const W_r26chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r26chem2=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* growing-feed: the first feed μX₀V₀/(YS_f) for a tank of V₀ litres */
nl('26·chem2.feed',{cite:'the growing-feed technique',mk:()=>pick([{m:Q(1,10),X:10,S:500},{m:Q(1,5),X:10,S:400},{m:Q(1,10),X:20,S:500},{m:Q(1,5),X:5,S:250}]),
  say:(p,x,nm)=>'a growing feed tank starts with '+nm+' litres holding '+p.X+' g of yeast a litre, to grow at '+qs(p.m)+' an hour on a syrup of '+p.S+' g of sugar a litre, each gram of sugar making half a gram of yeast; give the first feed, in litres an hour',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qm(qm(x,p.m),Q(p.X)),Q(p.S,2)); return OK_r26chem2(r)?r:null; },
  w:(x,p)=>W_r26chem2(qd(qm(qm(x,p.m),Q(p.X)),Q(p.S,2)),[['the yield is multiplied, not divided',qd(qm(qm(x,p.m),Q(p.X,2)),Q(p.S))],['the growth rate is left out',qd(qm(x,Q(p.X)),Q(p.S,2))],['the yeast in each litre is left out',qd(qm(x,p.m),Q(p.S,2))]]),
  ln:(x,p,r)=>'F₀ = μX₀V₀/(YS_f) = '+qs(p.m)+' × '+p.X+' × '+qs(x)+' ÷ (1/2 × '+p.S+') = '+r});
/* hold-the-flow: the food left at rest, S̄ = K_sD/(μ_m − D) */
nl('26·chem2.rest',{cite:'the hold-the-flow technique',mk:()=>pick([{m:Q(1,2),K:Q(1)},{m:Q(1),K:Q(1)},{m:Q(2,5),K:Q(1,10)},{m:Q(1),K:Q(2)}]),
  say:(p,x,nm)=>'a continuous culture with top rate '+qs(p.m)+' an hour and half-way food level '+qs(p.K)+' g a litre runs at a wash rate of '+nm+' an hour; give the food level it rests at, in grams a litre',
  f:(x,p)=>{ if(!(x.p>0)||!qlt(x,p.m)) return null; const r=qd(qm(p.K,x),qsub(p.m,x)); return OK_r26chem2(r)?r:null; },
  w:(x,p)=>{ if(!qlt(x,p.m)) return []; return W_r26chem2(qd(qm(p.K,x),qsub(p.m,x)),[['the wash rate below is left out',qd(qm(p.K,x),p.m)],['the ratio is turned over',qd(qm(p.K,qsub(p.m,x)),x)],['the wash rate is added below, not taken away',qd(qm(p.K,x),qa(p.m,x))]]); },
  ln:(x,p,r)=>'S̄ = K_sD/(μ_m − D) = '+qs(p.K)+' × '+qs(x)+' ÷ ('+qs(p.m)+' − '+qs(x)+') = '+r});
/* hold-the-flow: the washout rate D_c = μ_mS_f/(K_s + S_f) */
nl('26·chem2.wash',{cite:'the hold-the-flow technique',mk:()=>pick([{m:Q(1,2),K:Q(1)},{m:Q(1),K:Q(1)},{m:Q(1),K:Q(2)}]),
  say:(p,x,nm)=>'a continuous culture with top rate '+qs(p.m)+' an hour and half-way food level '+qs(p.K)+' g a litre is fed '+nm+' g of food a litre; give the wash rate, an hour, above which it washes out',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(qm(p.m,x),qa(p.K,x)); return OK_r26chem2(r)?r:null; },
  w:(x,p)=>W_r26chem2(qd(qm(p.m,x),qa(p.K,x)),[['the top rate is taken as the washout rate',p.m],['the half-way level is put on top',qd(qm(p.m,p.K),qa(p.K,x))],['the feed is left out below',qd(qm(p.m,x),p.K)]]),
  ln:(x,p,r)=>'D_c = μ_mS_f/(K_s + S_f) = '+qs(p.m)+' × '+qs(x)+' ÷ ('+qs(p.K)+' + '+qs(x)+') = '+r});
/* choke: the fastest growth at S* = √(K_sK_i) */
const RT_r26chem2=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
nl('26·chem2.choke',{cite:'the choke technique',mk:()=>({K:pick([Q(1),Q(4),Q(1,4),Q(9)])}),
  say:(p,x,nm)=>'a culture that high food slows has half-way level '+qs(p.K)+' g a litre and choke level '+nm+' g a litre; give the food level, in grams a litre, at which it grows fastest',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=RT_r26chem2(qm(p.K,x)); return r&&OK_r26chem2(r)?r:null; },
  w:(x,p)=>W_r26chem2(RT_r26chem2(qm(p.K,x)),[['the root is not taken',qm(p.K,x)],['the two levels are averaged',qd(qa(p.K,x),Q(2))],['the half-way level is left out',RT_r26chem2(x)]]),
  ln:(x,p,r)=>'S* = √(K_sK_i) = √('+qs(p.K)+' × '+qs(x)+') = '+r});
/* weakening: grains running together, second order, a = 1/(1 + k_dt) */
nl('26·chem2.sinter',{cite:'the weakening technique',mk:()=>({}),
  say:(p,x,nm)=>'a catalyst whose grains run together weakens at second order, and k_d times the time run is '+nm+'; give its strength, its rate now over its rate when fresh',
  f:x=>{ if(!(x.p>0)) return null; const r=qd(Q(1),qa(Q(1),x)); return OK_r26chem2(r)?r:null; },
  w:x=>W_r26chem2(qd(Q(1),qa(Q(1),x)),[['the 1 below is left out',qd(Q(1),x)],['the strength lost is given, not what is left',qd(x,qa(Q(1),x))],['the loss is taken off in a straight line',qlt(x,Q(1))?qsub(Q(1),x):null],['the bottom is squared',qd(Q(1),qm(qa(Q(1),x),qa(Q(1),x)))]]),
  ln:(x,p,r)=>'a = 1/(1 + k_dt) = 1/(1 + '+qs(x)+') = '+r});
/* weakening: ten degrees of warming for each halving of the strength */
nl('26·chem2.warm',{cite:'the weakening technique',mk:()=>({}),
  say:(p,x,nm)=>'a catalyst bed’s fresh strength is '+nm+' times its strength now, and the rate doubles for each ten degrees; give how many degrees the bed must be warmed to hold its conversion',
  f:x=>{ const n=wh(x); if(!(n>1)||(n&(n-1))!==0||n>256) return null; return Q(10*Math.round(Math.log2(n))); },
  w:x=>{ const n=wh(x); if(!(n>1)) return []; const h=Math.round(Math.log2(n)); return W_r26chem2(Q(10*h),[['ten degrees are given for each time weaker, not each halving',Q(10*(n-1))],['the halvings are counted one too many',Q(10*(h+1))],['five degrees are given for each halving',Q(5*h)],['twenty degrees are given for each halving',Q(20*h)],['the ratio itself is taken as the degrees',Q(n)]]); },
  ln:(x,p,r)=>'warm by 10 log₂ '+qs(x)+' = 10 × '+Math.round(Math.log2(wh(x)||2))+' = '+r});
sd('26·chem2.amounts','26·chem2','feeds, levels and rates',()=>pick([pick([500,1000,2000,250]),pick([Q(1,4),Q(1,5),Q(1,2),Q(3,10)]),pick([4,9,16,25,36]),pick([2,4,8,16,32])]));
//@st
const SI_r26chem2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r26chem2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26chem2(v)&&v.p/v.q<=9999;
const V_r26chem2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r26chem2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r26chem2=v=>v.p/v.q;
const SUB_r26chem2=(a,b)=>qa(a,qn(b));
/* make-up: tonnes held to kilograms a day of fresh powder, held × k_d over (1/ā − 1) */
const MU_r26chem2=[[Q(3,5),Q(1,20)],[Q(1,2),Q(1,20)],[Q(2,3),Q(1,20)],[Q(3,4),Q(1,30)],[Q(1,2),Q(1,50)],[Q(4,5),Q(1,40)]];
const MR_r26chem2=(x,a,k)=>qd(qm(qm(x,Q(1000)),k),SUB_r26chem2(qd(Q(1),a),Q(1)));
const MW_r26chem2=(x,a,k)=>V_r26chem2(MR_r26chem2(x,a,k),[[qm(qm(x,Q(1000)),k),'the loss rate alone is used, without 1/ā − 1'],[qd(qm(qm(x,Q(1000)),k),a),'the stay is taken as ā/k_d'],[qm(qm(qm(x,Q(1000)),k),SUB_r26chem2(qd(Q(1),a),Q(1))),'1/ā − 1 multiplies, not divides']]);
T('26·chem2.makeup','26·chem2','tonnes','kilograms a day','the make-up technique',
  (q,c)=>{ if(F_r26chem2(q.v)>400) return null; const m=pk(MU_r26chem2.filter(([a,k])=>OKS_r26chem2(MR_r26chem2(q.v,a,k))&&MW_r26chem2(q.v,a,k).length===3)); return m?{a:m[0],k:m[1]}:null; },
  p=>'that is the catalyst powder held in a well-mixed stock that loses strength at k_d = '+qs(p.k)+' a day, and the mean strength must stay at '+qs(p.a)+'; the stock acts as a stirred tank, mean strength 1/(1 + k_dθ), θ the mass held over the mass added a day: find the fresh powder to add, in kilograms a day',
  (p,x)=>MR_r26chem2(x,p.a,p.k),
  (p,x)=>MW_r26chem2(x,p.a,p.k));
/* medium: kilojoules of heat a kilogram gives out to degrees of warming, share × q/c */
const MD_r26chem2=[[Q(1),'the building block alone'],[Q(1,2),'half building block and half solvent'],[Q(1,4),'a quarter building block and three quarters solvent']];
const HW_r26chem2=(x,s,c)=>V_r26chem2(qd(qm(x,s),c),[[qm(qm(x,s),c),'the heat is multiplied by the heat held'],[qd(x,c),'the solvent is taken to share none of the heat'],[qm(x,s),'the heat in kilojoules is read as degrees'],[qd(qd(x,c),Q(2)),'the warming is halved for no reason']]);
T('26·chem2.heat','26·chem2','kilojoules of heat','degrees','the medium technique',
  (q,c)=>{ if(F_r26chem2(q.v)>2000) return null; const m=pk(MD_r26chem2.flatMap(([s,d])=>[Q(2),Q(5,2)].map(c=>[s,d,c])).filter(([s,d,c])=>{ const v=qd(qm(q.v,s),c); return OKS_r26chem2(v)&&F_r26chem2(v)<=600&&HW_r26chem2(q.v,s,c).length===3; })); return m?{s:m[0],d:m[1],c:m[2]}:null; },
  p=>'that is the heat each kilogram of a liquid building block gives out as it links into a plastic, made in '+p.d+'; the liquid holds '+qs(p.c)+' kJ for each kilogram and degree, and with no heat taken away all of it warms the mix: find the warming in degrees',
  (p,x)=>qd(qm(x,p.s),p.c),
  (p,x)=>HW_r26chem2(x,p.s,p.c));
//@src
S('26·chem2.s_stock','26·chem2','tonnes','a catalyst stock',()=>{ const n=pk([20,40,60,80,100,120,150]), w=pk(WHO); return {v:Q(n),story:w+' checks the catalyst powder circulating in a cracking unit at '+AT()+': '+n+' tonnes are held.'}; });
S('26·chem2.s_heat','26·chem2','kilojoules of heat','a building block’s heat',()=>{ const n=pk([300,400,500,550,600,800]), w=pk(WHO); return {v:Q(n),story:w+' reads from a test at '+AT()+' that each kilogram of a liquid building block gives out '+n+' kilojoules of heat as it links up.'}; });
