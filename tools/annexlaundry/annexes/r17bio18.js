/* 17·bio18 What Shape Does a Community’s Abundance Take? (ecology, rung 17). Techniques: taking-turns, broken-stick, richness,
   size-ladder, wear-count, even-steps, size-trend, least-need, break-even. Numbers only from the page: counts that halve at each rank
   (480, 250, 118 ...); stick shares 1/S (1/i + … + 1/S); each doubling of a catch adds about α ln 2 kinds; 12 pits and 38 scratches;
   beaks 8.0, 10.4, 13.5, 17.6 mm, a size step of 1.3; island factors 1.5 (20 g), 1.1 (2 kg), 0.6 (100 kg), 0.25 (4,000 kg);
   16 nitrogen and 1 phosphorus a batch (and 106 carbon); 48 and 2 units in the pond.
   No link: size-ladder reads logs of masses that come out exact only at powers of ten, and its verdict (a gap in the middle band) is a
   judgement, not an amount; break-even compares levels to say which kind wins, with nothing to compute. */
//@nl
const W_r17bio18=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* taking-turns: each kind takes half of what the kinds above it left, so the count halves at each rank */
nl('17·bio18.turns',{cite:'the taking-turns technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'in a community where each kind in turn takes half of what the kinds above it left, the commonest kind numbers '+nm+'; give the count expected at rank '+p.k,
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&n<=999?qm(x,Q(1,Math.pow(2,p.k-1))):null; },
  w:(x,p)=>W_r17bio18(qm(x,Q(1,Math.pow(2,p.k-1))),[['the count is halved once for every rank, the first included',qm(x,Q(1,Math.pow(2,p.k)))],['each step down is taken to halve once more than the last, so the halvings are added up, not counted',qm(x,Q(1,Math.pow(2,p.k*(p.k-1)/2)))],['the factor is taken as the rank, not one half for each step down',qm(x,Q(1,p.k))],['the rank is taken to halve only once',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>qs(x)+' · (1/2)^'+(p.k-1)+' = '+r});
/* broken-stick: the expected share of the kind at rank i of S is 1/S (1/i + … + 1/S) */
nl('17·bio18.stick',{cite:'the broken-stick technique',mk:()=>pick([{S:2,i:1},{S:2,i:2},{S:3,i:1},{S:3,i:2},{S:3,i:3},{S:4,i:1},{S:4,i:4}]),
  say:(p,x,nm)=>'a resource is broken at random among '+p.S+' kinds that hold '+nm+' individuals in all; give the count the broken-stick rule expects for the kind at rank '+p.i,
  f:(x,p)=>{ const n=wh(x); if(!n||n<2) return null; let h=Q(0); for(let j=p.i;j<=p.S;j++) h=qa(h,Q(1,j)); return qm(x,qm(h,Q(1,p.S))); },
  w:(x,p)=>{ let h=Q(0); for(let j=p.i;j<=p.S;j++) h=qa(h,Q(1,j)); const r=qm(x,qm(h,Q(1,p.S))); let all=Q(0); for(let j=1;j<=p.S;j++) all=qa(all,Q(1,j));
    return W_r17bio18(r,[['the one over the number of kinds is left off',qm(x,h)],['the total is shared equally among the kinds',qm(x,Q(1,p.S))],['the sum is started at the first rank whatever the rank asked',qm(x,qm(all,Q(1,p.S)))],['only the rank’s own term is kept, one over its rank',qm(x,Q(1,p.S*p.i))]]); },
  ln:(x,p,r)=>{ const t=[]; for(let j=p.i;j<=p.S;j++) t.push('1/'+j); return qs(x)+' · (1/'+p.S+')('+t.join(' + ')+') = '+r; }});
/* richness: each doubling of the catch adds about the same number of kinds, so a catch grown 2ᵏ times adds k times that */
nl('17·bio18.rich',{cite:'the richness technique',mk:()=>({m:pick([4,8,16])}),
  say:(p,x,nm)=>'for a catch much bigger than its richness number, each doubling of the catch adds about '+nm+' kinds; give the kinds added when the catch is made '+p.m+' times as big',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=200?qm(x,Q(Math.log2(p.m))):null; },
  w:(x,p)=>W_r17bio18(qm(x,Q(Math.log2(p.m))),[['the kinds are taken to grow in proportion to the catch',qm(x,Q(p.m))],['the factor is halved instead of its log taken',qm(x,Q(p.m/2))],['a single doubling is counted',x]]),
  ln:(x,p,r)=>qs(x)+' · log₂ '+p.m+' = '+qs(x)+' · '+Math.log2(p.m)+' = '+r});
/* wear-count: the scratch share is the scratches over the pits and scratches together */
nl('17·bio18.wear',{cite:'the wear-count technique',mk:()=>({k:pick([2,3,4,5,6,8,10,12,15,20])}),
  say:(p,x,nm)=>'a fixed square on a fossil tooth holds '+nm+' marks in all, and '+p.k+' of them '+(p.k===1?'is a pit':'are pits')+', the rest long scratches; give the scratch share',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=999?qd(Q(n-p.k),x):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17bio18(qd(Q(n-p.k),x),[['the pit share is given',qd(Q(p.k),x)],['the scratches are set over the pits, not over all the marks',qd(Q(n-p.k),Q(p.k))],['the pits are set over the scratches',qd(Q(p.k),Q(n-p.k))]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.k+') ÷ '+qs(x)+' = '+r});
/* least-need: a batch takes 16 units of nitrogen and 1 of phosphorus; the growth allowed is the least of supply over need */
nl('17·bio18.least',{cite:'the least-need technique',mk:()=>({ph:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a pond holds '+nm+' units of nitrogen and '+p.ph+' unit'+(p.ph===1?'':'s')+' of phosphorus, and a batch of growth uses 16 of nitrogen and 1 of phosphorus; give the batches the pond allows',
  f:(x,p)=>{ const n=wh(x); if(!n||n<8||n>999) return null; const a=qd(x,Q(16)); return qlt(a,Q(p.ph))?a:Q(p.ph); },
  w:(x,p)=>{ const a=qd(x,Q(16)), r=qlt(a,Q(p.ph))?a:Q(p.ph); return W_r17bio18(r,[['the larger of the two is taken, as if the plentiful nutrient set the pace',qlt(a,Q(p.ph))?Q(p.ph):a],['the two supplies are added and shared by the 17 units a batch',qd(qa(x,Q(p.ph)),Q(17))],['the water’s ratio of nitrogen to phosphorus is given',qd(x,Q(p.ph))],['the nitrogen is counted without dividing by its need',x]]); },
  ln:(x,p,r)=>'least of '+qs(x)+'/16 and '+p.ph+'/1 = '+r});
sd('17·bio18.counts','17·bio18','counts of individuals and nutrient units',()=>pick([pick([16,32,48,64,80,96,120,240,480]),pick([12,24,36,48,60,72,96,144,200]),pick([20,30,40,50])]));
//@st
const D4_r17bio18=v=>{ if(!v||!(v.p>0)) return false; let q=v.q; while(q%2===0) q/=2; while(q%5===0) q/=5; if(q!==1) return false; const x=v.p/v.q; return Math.abs(Number(x.toPrecision(4))-x)<=1e-9*x; };
const N4_r17bio18=v=>nice(v)&&D4_r17bio18(v);
const V_r17bio18=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!D4_r17bio18(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r17bio18=a=>a.p/a.q;
/* even-steps: a beak to the beak of the kind k steps larger, the size step 1.3 */
T('17·bio18.beak','17·bio18','millimetres','millimetres','the even-steps technique',
  q=>{ const k=pk([1,2].filter(k=>{ const v=qm(q.v,Q(Math.pow(13,k),Math.pow(10,k))); return N4_r17bio18(v)&&F_r17bio18(v)<=60&&F_r17bio18(q.v)>=2; })); return k?{k}:null; },
  p=>'that is the beak of a seed-eating bird, and the kinds living with it on its island are spaced by a size step of 1.3, each beak 1.3 times the next smaller: find the beak of the kind '+(p.k===1?'one step':'two steps')+' larger, in millimetres',
  (p,x)=>qm(x,Q(Math.pow(13,p.k),Math.pow(10,p.k))),
  (p,x)=>{ const r=qm(x,Q(Math.pow(13,p.k),Math.pow(10,p.k))); return V_r17bio18(r,[[qa(x,Q(13*p.k,10)),'1.3 mm is added at each step instead of multiplying'],[qm(x,Q(10+3*p.k,10)),'the 0.3 is added once for each step, so the steps are not multiplied'],[qd(x,Q(13,10)),'the step is taken downward, to a smaller kind'],[qm(x,Q(13*p.k,10)),'1.3 is multiplied by the number of steps']]); });
/* size-trend: a mainland mammal's mass to its island cousin's, by the island factor for its size */
T('17·bio18.island','17·bio18','kilograms','kilograms','the size-trend technique',
  (q,c)=>{ const m=F_r17bio18(q.v), f=m<=1?Q(3,2):m<=10?Q(11,10):m<1000?Q(3,5):Q(1,4); const v=qm(q.v,f); return N4_r17bio18(v)&&F_r17bio18(v)<=9999?{f,sz:m<=1?'small':m<=10?'middling':'large'}:null; },
  p=>'that is the mass of a plant-eating mammal on a mainland; take its island cousin, as a case, to have an island factor of '+qs(p.f)+', as '+(p.sz==='small'?'small kinds that grow on islands':p.sz==='middling'?'kinds near the size that holds':'large kinds that shrink on islands')+' do: find the cousin’s mass in kilograms',
  (p,x)=>qm(x,p.f),
  (p,x)=>V_r17bio18(qm(x,p.f),[[qd(x,p.f),'the factor is divided, island over mainland turned upside down'],[qm(x,qa(Q(1),p.f)),'the factor is added on top of the mainland mass'],[qm(x,qm(p.f,p.f)),'the factor is applied twice'],[x,'island and mainland are taken to be the same size']]));
//@src
S('17·bio18.s_beak','17·bio18','millimetres','a bird’s beak',()=>{ const n=pk([8,10,20,30,40]), w=pk(WHO); return {v:Q(n),story:w+' measures the beak of a seed-eating bird at '+AT()+': '+n+' mm.'}; });
S('17·bio18.s_mass','17·bio18','kilograms','a fossil mammal’s mass',()=>{ const n=pk([2,4,5,10,20,50,100,200,400,4000]), w=pk(WHO); return {v:Q(n),story:w+' estimates the body mass of a fossil plant-eater from its bones at '+AT()+': '+n.toLocaleString('en-US')+' kg.'}; });
