/* 17·chem5 How Do Heavy and Light Atoms Part Ways? (chemistry, rung 17). Techniques: departure, draining, balance, stage-count, melting, dip.
   Numbers only from the page: δ = (R/R_std − 1) × 1000 ‰; a mix's share from a source a ratio of differences (river −10, sea 0, sample
   −4, four tenths); the air's oxygen about 20 ‰ above what fills it; stages n = ln(R_n/R_0) ÷ ln α; melt with its crystals C₀/(D + F(1 − D)),
   melt drained of crystals C₀F to the D − 1; Eu* the square root of Sm × Gd (40, 20, 30). Other departures, preferences, fit ratios,
   shares, rock levels and neighbours are made-up cases, kept to whole powers so the logs and roots come out exact.
   No link of its own: the draining technique's isotope preferences (1.0098) make powers that are not exact; its law reaches the web
   through the melting technique's drained melt, C₀F to the D − 1, which the page names as the same law. */
//@nl
const W_r17chem5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* departure: a sample's share from source A, with B at 0 ‰, a ratio of differences */
nl('17·chem5.mix',{cite:'the departure technique',mk:()=>({a:pick([10,12,8,5,6,4])}),
  say:(p,x,nm)=>'river water sits at −'+p.a+' ‰ and sea water at 0 ‰, both holding the same oxygen in each litre, and a sample of their mix sits at −'+nm+' ‰; give the share of it that is river water',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.a))?qd(x,Q(p.a)):null,
  w:(x,p)=>W_r17chem5(qd(x,Q(p.a)),[['the share of sea water is given',qsub(Q(1),qd(x,Q(p.a)))],['the ratio of differences is turned over',qd(Q(p.a),x)],['the sample is taken as half and half',Q(1,2)],['the departure is read as percent',qd(x,Q(100))]]),
  ln:(x,p,r)=>'−'+qs(x)+' = x(−'+p.a+') + (1 − x) × 0, x = '+qs(x)+' ÷ '+p.a+' = '+r});
/* balance: filled by one process, drained by another, the departure is the filling departure plus the draining fall */
nl('17·chem5.balance',{cite:'the balance technique',mk:()=>({d:pick([20,10,15,30,25])}),
  say:(p,x,nm)=>'a reservoir of gas is filled at a departure of +'+nm+' ‰ and drained, with nothing building up, by a process that takes the light kind first, a fall of '+p.d+' ‰; give the reservoir’s departure, roughly, in ‰',
  f:(x,p)=>qpos(x)&&qlt(x,Q(500))?qa(x,Q(p.d)):null,
  w:(x,p)=>W_r17chem5(qa(x,Q(p.d)),[['the reservoir is taken to hold what fills it',x],['the fall is taken off, not added',qsub(x,Q(p.d))],['the filling departure is left out',Q(p.d)],['the fall is counted twice',qa(x,Q(2*p.d))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.d+' = '+r});
/* stage-count: stages fed one by the next multiply, n = log of the factor over log α */
nl('17·chem5.stages',{cite:'the stage-count technique',mk:()=>({a:pick([2,3,4,10])}),
  say:(p,x,nm)=>'each stage of a separation raises the ratio of heavy to light by a preference of '+p.a+', and the stages are fed one by the next; give the stages needed to raise the ratio '+nm+' times',
  f:(x,p)=>{ const n=wh(x); if(!n||n<p.a) return null; let k=0, m=1; while(m<n){ m*=p.a; k++; } return m===n?Q(k):null; },
  w:(x,p)=>{ const n=wh(x); let k=0, m=1; while(m<n){ m*=p.a; k++; } return W_r17chem5(Q(k),[['the factor is divided by the preference, as if stages added',Q(n/p.a)],['the stages are taken to add α − 1 each',Q((n-1)/(p.a-1))],['the feed is counted as a stage',Q(k+1)],['the factor is taken as the stages',x]]); },
  ln:(x,p,r)=>p.a+' to the power n = '+qs(x)+', so n = log '+qs(x)+' ÷ log '+p.a+' = '+r});
/* dip: one element against the square root of the product of its two neighbours */
nl('17·chem5.dip',{cite:'the dip technique',mk:()=>pick([[40,10,20],[50,32,40],[18,8,12],[45,20,30],[36,25,30],[16,9,12],[27,12,18],[20,5,10],[40,90,60]]).reduce((o,v,i)=>(o['abg'[i]]=v,o),{}),
  say:(p,x,nm)=>'in a lava, each rare earth divided by its value in the reference, samarium reads '+p.a+', gadolinium '+p.b+' and europium '+nm+'; give europium over what its neighbours predict, the square root of their product',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?qd(x,Q(p.g)):null,
  w:(x,p)=>W_r17chem5(qd(x,Q(p.g)),[['the plain average of the neighbours is used',qd(qm(x,Q(2)),Q(p.a+p.b))],['one neighbour alone is used',qd(x,Q(p.a))],['the ratio is turned over',qd(Q(p.g),x)],['the product is not square-rooted',qd(x,Q(p.a*p.b))]]),
  ln:(x,p,r)=>qs(x)+' ÷ √('+p.a+' × '+p.b+') = '+qs(x)+' ÷ '+p.g+' = '+r});
sd('17·chem5.values','17·chem5','departures, factors and readings',()=>pick([pick([4,6,2,5,3,8]),pick([8,16,27,64,100,1000,81,9]),pick([20,12,24,30,15,10])]));
//@st
const SI_r17chem5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chem5=v=>nice(v)&&SI_r17chem5(v);
const V_r17chem5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chem5(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['milligrams a kilogram']=SING['milligrams a kilogram']||'milligram a kilogram';
const B_r17chem5=(D,F)=>qd(Q(1),qa(D,qm(F,qa(Q(1),qn(D)))));
/* melting: a rock's level of an element to the level in a melt that stays with its crystals, C₀ over D + F(1 − D) */
T('17·chem5.batch','17·chem5','milligrams a kilogram','milligrams a kilogram','the melting technique',
  (q,c)=>{ if(!(qf(q.v)<=1000)) return null; const m=pk([[Q(0),Q(1,10)],[Q(0),Q(1,20)],[Q(1,5),Q(1,2)],[Q(1,2),Q(1,2)],[Q(2),Q(1,2)],[Q(0),Q(1,4)],[Q(1,10),Q(1,2)],[Q(4),Q(1,4)]].filter(([D,F])=>OK_r17chem5(qm(q.v,B_r17chem5(D,F))))); return m?{D:m[0],F:m[1]}:null; },
  p=>'that is the level of an element in a rock that melts by a share '+qs(p.F)+', melt and crystals staying together; the element’s fit ratio, crystals over melt, is '+(p.D.p===0?'so near 0 that it is taken as 0, a perfect misfit':qs(p.D))+': find its level in the melt, C₀ over D + F(1 − D), in milligrams a kilogram',
  (p,x)=>qm(x,B_r17chem5(p.D,p.F)),
  (p,x)=>V_r17chem5(qm(x,B_r17chem5(p.D,p.F)),[[qd(x,p.F),'the fit ratio is dropped, as if the element were a perfect misfit'],[qd(x,qa(p.D,p.F)),'the 1 − D on the melt’s share is forgotten'],[qd(x,B_r17chem5(p.D,p.F)),'the rock’s level is multiplied by D + F(1 − D), not divided'],[qm(x,p.D),'the level in the crystals is given'],[x,'the melt is taken to hold the rock’s own level']]));
/* melting: a magma's level of an element to the level left when crystals are drawn off, C₀F to the D − 1 */
T('17·chem5.drain','17·chem5','milligrams a kilogram','milligrams a kilogram','the melting technique',
  (q,c)=>{ if(!(qf(q.v)<=1000)) return null; const m=pk([[0,Q(1,10),Q(10)],[0,Q(1,4),Q(4)],[2,Q(1,2),Q(1,2)],[3,Q(1,2),Q(1,4)],[Q(1,2),Q(1,4),Q(2)],[Q(1,2),Q(1,9),Q(3)],[Q(1,2),Q(1,16),Q(4)],[3,Q(1,10),Q(1,100)]].filter(m=>OK_r17chem5(qm(q.v,m[2])))); if(!m) return null; return {D:typeof m[0]==='number'?Q(m[0]):m[0],F:m[1],k:m[2]}; },
  p=>'that is the level of an element in a cooling magma whose crystals form and settle out of reach as they grow; its fit ratio, crystals over melt, is '+(p.D.p===0?'so near 0 that it is taken as 0':qs(p.D))+', and '+qs(p.F)+' of the melt is left: find its level in the melt left, C₀ times F to the power D − 1, in milligrams a kilogram',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17chem5(qm(x,p.k),[[qd(x,p.k),'the power is turned round, F to the 1 − D'],[qm(x,B_r17chem5(p.D,p.F)),'the melt is taken to stay with its crystals'],[qd(x,p.F),'the fit ratio is dropped, as if the element were a perfect misfit'],[x,'the melt left is taken to keep the magma’s level']]));
//@src
S('17·chem5.s_rock','17·chem5','milligrams a kilogram','a rare element in rock',()=>{ const n=pk([1,2,4,5,10,20,8]), w=pk(WHO); return {v:Q(n),story:w+' measures a rare element in a sample of mantle rock at '+AT()+': '+n+' milligram'+(n===1?'':'s')+' a kilogram.'}; });
