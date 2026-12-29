/* 22·chem2 How Long Are the Chains in a Batch of Plastic? (chemistry, rung 22). Techniques: repeat-piece, ends-used, link-chance,
   boundary, living-chain, tier. Numbers from the page: ethene and its repeat piece 28 g/mol; 116 + 146 − 2 × 18 = 226 g/mol for
   nylon 6,6, two waters let go a repeat piece; nylon 6,10 repeat piece 282 g/mol, 0.28 g of rope 0.0010 mol; p = 0.9, 0.99, 0.995
   give 10, 100, 200; mass average (1 + p)/(1 − p), ratio 1 + p; a 1 percent excess caps the average near 200, (1 + r)/(1 − r);
   living chains: count average M/S, spread ratio 1 + 1/λ; glycogen: 2ᵗ⁻¹ chains in tier t, 2ᵀ − 1 in T tiers, 13 glucose a chain.
   Poly(propene)'s 42 g/mol (CH₂-CHCH₃) is a textbook value. All techniques linked. */
//@nl
const W_r22chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const P_r22chem2=x=>qpos(x)&&qlt(x,Q(1));
/* ends-used: the count average 1/(1 − p) from the share of ends joined */
nl('22·chem2.ends',{cite:'the ends-used technique',mk:()=>({}),
  say:(p,x,nm)=>'blocks with two reactive ends, the ends matched one to one, are joined until a share '+nm+' of the ends has linked; give the average length in blocks, blocks over molecules',
  f:x=>P_r22chem2(x)?qd(Q(1),qa(Q(1),qn(x))):null,
  w:x=>W_r22chem2(qd(Q(1),qa(Q(1),qn(x))),[['the share is turned over',qd(Q(1),x)],['the links a molecule are counted, not the blocks',qd(x,qa(Q(1),qn(x)))],['both ends of each block are counted',qd(Q(2),qa(Q(1),qn(x)))]]),
  ln:(x,p,r)=>'1 ÷ (1 − '+qs(x)+') = '+r});
/* link-chance: the mass average (1 + p)/(1 − p) */
nl('22·chem2.mass',{cite:'the link-chance technique',mk:()=>({}),
  say:(p,x,nm)=>'chains joined end by end have each next link there with chance '+nm+'; give the mass average length in blocks, each molecule weighted by its mass',
  f:x=>P_r22chem2(x)?qd(qa(Q(1),x),qa(Q(1),qn(x))):null,
  w:x=>W_r22chem2(qd(qa(Q(1),x),qa(Q(1),qn(x))),[['the count average is given, every molecule counted alike',qd(Q(1),qa(Q(1),qn(x)))],['the ratio of the two averages is given',qa(Q(1),x)],['the mass average is taken as twice the count average',qd(Q(2),qa(Q(1),qn(x)))]]),
  ln:(x,p,r)=>'(1 + '+qs(x)+') ÷ (1 − '+qs(x)+') = '+r});
/* boundary: an excess of e percent of one block caps the average at (1 + r)/(1 − r), r = 100/(100 + e), which is (200 + e)/e */
nl('22·chem2.cap',{cite:'the boundary technique',mk:()=>({}),
  say:(p,x,nm)=>'nylon is made in a pot from its two blocks weighed apart, with '+nm+' percent too much of the acid; give the average length in blocks it is capped at, however long the cooking, (1 + r) over (1 − r) with r the scarcer ends over the plentiful',
  f:x=>qpos(x)&&qlt(x,Q(21))?qd(qa(Q(200),x),x):null,
  w:x=>W_r22chem2(qd(qa(Q(200),x),x),[['r is put into 1/(1 − p) as if it were a share of ends joined',qd(qa(Q(100),x),x)],['the 1 on top is dropped',qd(Q(200),x)],['the excess is taken to cut the length by that share of 100',qa(Q(100),qn(x))]]),
  ln:(x,p,r)=>'r = 100 ÷ (100 + '+qs(x)+'): (1 + r) ÷ (1 − r) = (200 + '+qs(x)+') ÷ '+qs(x)+' = '+r});
/* living-chain: the count average, blocks used over starter */
nl('22·chem2.living',{cite:'the living-chain technique',mk:()=>({S:pick([2,3,4,5,8,10])}),
  say:(p,x,nm)=>'in a dry, airless flask where nothing ends a chain, '+p.S+' millimoles of starter begin the chains and '+nm+' millimoles of blocks are all used; give the count average length in blocks',
  f:(x,p)=>qpos(x)?qd(x,Q(p.S)):null,
  w:(x,p)=>W_r22chem2(qd(x,Q(p.S)),[['the starter is put over the blocks',qd(Q(p.S),x)],['the mass average, one more, is given',qa(qd(x,Q(p.S)),Q(1))],['the blocks are multiplied by the starter',qm(x,Q(p.S))]]),
  ln:(x,p,r)=>'M ÷ S = '+qs(x)+' ÷ '+p.S+' = '+r});
/* living-chain: the spread ratio 1 + 1/λ */
nl('22·chem2.spread',{cite:'the living-chain technique',mk:()=>({}),
  say:(p,x,nm)=>'living chains that start together and grow alike have a count average of '+nm+' blocks, each chain’s count of blocks spread as a rare count; give the spread ratio, the mass average over the count average',
  f:x=>qpos(x)&&!qlt(x,Q(1))?qa(Q(1),qd(Q(1),x)):null,
  w:x=>W_r22chem2(qa(Q(1),qd(Q(1),x)),[['the chains are taken as joined end by end, a ratio near 2',Q(2)],['the average is added, not one over it',qa(Q(1),x)],['the 1 is left off',qd(Q(1),x)],['the one over the average is doubled',qa(Q(1),qd(Q(2),x))]]),
  ln:(x,p,r)=>'1 + 1 ÷ '+qs(x)+' = '+r});
/* tier: chains in T tiers, 1 + 2 + … + 2ᵀ⁻¹ = 2ᵀ − 1 */
nl('22·chem2.tiers',{cite:'the tier technique',mk:()=>({}),
  say:(p,x,nm)=>'a ball of stored sugar starts from one chain, and every chain inside carries two branches, each a new chain; give the chains in a ball of '+nm+' tiers',
  f:x=>{ const T=wh(x); return T!==null&&T>=2&&T<=9?Q(Math.pow(2,T)-1):null; },
  w:x=>{ const T=wh(x); return W_r22chem2(Q(Math.pow(2,T)-1),[['only the outer tier is counted',Q(Math.pow(2,T-1))],['the sum is taken as 2ᵀ, one too many',Q(Math.pow(2,T))],['the chains are taken to grow by two a tier, not to double',Q(2*T-1)]]); },
  ln:(x,p,r)=>'1 + 2 + … + 2^'+(wh(x)-1)+' = 2^'+wh(x)+' − 1 = '+r});
sd('22·chem2.shares','22·chem2','shares of ends joined, tiers and excesses',()=>pick([Q(1,2),Q(2,3),Q(3,4),Q(9,10),Q(11,12),Q(5,6),1,2,4,5,10,Q(1,2),3,6,8]));
//@st
const OK_r22chem2=v=>{ if(!v||!(v.p>0)||!nice(v)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r22chem2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r22chem2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const M_r22chem2=[['poly(ethene)',28,'CH₂-CH₂, the ethene block with its double bond made single'],['poly(propene)',42,'CH₂-CHCH₃, the propene block with its double bond made single'],['nylon 6,6',226,'the two blocks, 116 and 146 g/mol, less two waters of 18'],['nylon 6,10',282,'C₁₆H₃₀N₂O₂']];
/* repeat-piece: grams of a plastic to moles of its repeat piece; the plastic rides as q.sub */
T('22·chem2.pieces','22·chem2','grams','moles','the repeat-piece technique',
  (q,c)=>{ const L=q.sub?M_r22chem2.filter(a=>a[0]===q.sub):M_r22chem2; const m=pk(L.filter(a=>OK_r22chem2(qd(q.v,Q(a[1]))))); return m?{sub:m[0],k:m[1],how:m[2],dealt:!q.sub}:null; },
  p=>'that is a weight of '+p.sub+', whose repeat piece, '+p.how+', is '+p.k+' grams a mole; the chain weighs its repeat pieces: find the moles of repeat pieces',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r22chem2(qd(x,Q(p.k)),[[qm(x,Q(p.k)),'the weight is multiplied by the grams a mole'],[p.k>100?qd(x,Q(p.k+36)):qd(x,Q(p.k/2)),p.k>100?'the two waters let go are left in the repeat piece':'one CH₂ is taken as the repeat piece'],[qd(x,Q(18)),'the water’s 18 grams a mole is used']]));
/* repeat-piece: moles of nylon 6,6 repeat pieces formed to grams of water let go, two waters of 18 g/mol a piece */
T('22·chem2.water','22·chem2','moles','grams','the repeat-piece technique',
  q=>OK_r22chem2(qm(q.v,Q(36)))?{}:null,
  ()=>'that is an amount of nylon 6,6 repeat pieces formed in a melt; each piece holds two links, and each link lets go one water of 18 grams a mole: find the water steamed off in grams',
  (p,x)=>qm(x,Q(36)),
  (p,x)=>V_r22chem2(qm(x,Q(36)),[[qm(x,Q(18)),'one water a repeat piece is counted, not two'],[qm(x,Q(72)),'each link is counted twice, once from each block'],[qd(x,Q(36)),'the moles are divided by the grams a mole']]));
//@src
S('22·chem2.s_batch','22·chem2','grams','a batch of plastic weighed',()=>{ const c=pk([['nylon 6,6',[113,226,452,678]],['nylon 6,10',[141,282,564]],['poly(ethene)',[14,28,56,84,140,280]]]), n=pk(c[1]), w=pk(WHO); return {v:Q(n),sub:c[0],story:w+' weighs a batch of '+c[0]+' at '+AT()+': '+n+' grams.'}; });
