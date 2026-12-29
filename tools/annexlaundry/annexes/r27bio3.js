/* 27·bio3 How Do You Solve for Many Unknown Flows at Once? (biology, rung 27). Techniques: carried-energy, group-balance, spill,
   power-law, bond. Numbers only from the page: a chain keeping 1/100 then 1/10 gives 1000 sun joules a joule of sheep, 1/bⁿ along a
   chain keeping b at each of n stages; the lake 0.4 B₃ = 1 + 0.1 B₂ with B₂ = 2B₃, so 0.2 B₃ = 1; the spill grid's determinant
   1 − 0.02 × 0.15; the power-law rest where supply ×8 moves X₁ by 2⁴ and X₂ by 2², so a supply ×c³ moves them by c⁴ and c²;
   at rest each pressure is the one before less R times E. Other shares, catches, spills and flows are made-up cases.
   No link: the settling rates of the bond technique, (−3 ± √5)/2, are not exact. */
//@nl
const W_r27bio3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r27bio3=v=>!!v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
/* carried-energy: n stages each keeping a share b, so a joule of product carries 1/bⁿ joules of the first source */
nl('27·bio3.carried',{cite:'the carried-energy technique',mk:()=>({b:pick([2,5,10])}),
  say:(p,x,nm)=>'the stages of a food chain number '+nm+', and each keeps one part in '+p.b+' of the energy it takes in; give how many joules of sunlight one joule at the end carries',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1) return null; const v=Math.pow(p.b,n); return v<=999?Q(v):null; },
  w:(x,p)=>W_r27bio3(Q(Math.pow(p.b,x.p)),[['the stages are added, not multiplied',Q(p.b*x.p)],['only the last stage is counted',Q(p.b)],['the product’s own joule is taken as all it cost',Q(1)],['one stage too many is counted',Q(Math.pow(p.b,x.p+1))]]),
  ln:(x,p,r)=>'1 ÷ (1/'+p.b+')^'+qs(x)+' = '+p.b+'^'+qs(x)+' = '+r});
/* group-balance: big fish production share a, young eaten e a tonne of small fish, small fish r times the big: a B₃ = C + e r B₃ */
nl('27·bio3.loop',{cite:'the group-balance technique',mk:()=>pick([{a:Q(2,5),e:Q(1,10),r:2},{a:Q(1,2),e:Q(1,10),r:2},{a:Q(1,2),e:Q(1,8),r:2},{a:Q(3,5),e:Q(1,10),r:3},{a:Q(1,2),e:Q(1,12),r:3}]),
  say:(p,x,nm)=>'in a lake model the big fish give '+qs(p.a)+' tonne of used production a tonne a year; '+nm+' tonnes a square kilometre of them are caught each year, and each tonne of small fish eats '+qs(p.e)+' tonne of their young; the small fish balance gives '+p.r+' tonnes of small fish for each tonne of big: solve the loop together and give the big fish, in tonnes a square kilometre',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(x,qsub(p.a,qm(p.e,Q(p.r)))); return OK_r27bio3(v)?v:null; },
  w:(x,p)=>W_r27bio3(qd(x,qsub(p.a,qm(p.e,Q(p.r)))),[['the young eaten are left out, as if the big fish could be found alone',qd(x,p.a)],['the young eaten are added to what the big fish give',qd(x,qa(p.a,qm(p.e,Q(p.r))))],['the small fish are given instead',qm(Q(p.r),qd(x,qsub(p.a,qm(p.e,Q(p.r)))))],['the catch is taken as the amount',x]]),
  ln:(x,p,r)=>qs(p.a)+' B = '+qs(x)+' + '+qs(p.e)+' × '+p.r+' B, so B = '+qs(x)+' ÷ '+qs(qsub(p.a,qm(p.e,Q(p.r))))+' = '+r});
/* spill: two dyes spilling a share x and a share s into each other's detectors; the spill grid's determinant 1 − xs */
nl('27·bio3.spill',{cite:'the spill technique',mk:()=>({s:pick([Q(1,2),Q(1,3),Q(1,4),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'one dye spills a share '+nm+' of its light into the other’s detector, and the other spills '+qs(p.s)+' back; give the determinant of the spill grid, with 1 down its middle',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(1))) return null; const v=qsub(Q(1),qm(x,p.s)); return OK_r27bio3(v)?v:null; },
  w:(x,p)=>W_r27bio3(qsub(Q(1),qm(x,p.s)),[['only one spill is taken off',qsub(Q(1),x)],['the product of the spills is added',qa(Q(1),qm(x,p.s))],['the product of the spills alone is given',qm(x,p.s)],['the two spills are added and taken off',qpos(qsub(Q(1),qa(x,p.s)))?qsub(Q(1),qa(x,p.s)):null]]),
  ln:(x,p,r)=>'1 × 1 − '+qs(x)+' × '+qs(p.s)+' = '+r});
/* power-law: the supply constant times c³ moves the middle amount by c⁴ and the product by c², with c in hand */
nl('27·bio3.power',{cite:'the power-law technique',mk:()=>({m:pick([1,2])}),
  say:(p,x,nm)=>'in the two-step model with rates 8X₂^(−0.5), 2X₁^(0.5) and X₂ the supply constant is multiplied by the cube of '+nm+'; solving the straight set in the logs again, give by what factor the '+(p.m===1?'middle amount X₁':'product X₂')+' moves',
  f:(x,p)=>{ if(!qpos(x)||qe(x,Q(1))) return null; const v=qpow(x,p.m===1?4:2); return OK_r27bio3(v)?v:null; },
  w:(x,p)=>W_r27bio3(qpow(x,p.m===1?4:2),[['the amount is taken to move as the supply does',qpow(x,3)],['the cube root of the supply’s factor is given',x],[p.m===1?'the product’s factor is given':'the middle amount’s factor is given',qpow(x,p.m===1?2:4)],['the powers are added, not multiplied, in the logs',qpow(x,p.m===1?7:5)]]),
  ln:(x,p,r)=>'the supply’s log rises by 3 ln '+qs(x)+', so '+(p.m===1?'y₁ by 4 ln '+qs(x)+': ('+qs(x)+')⁴':'y₂ by 2 ln '+qs(x)+': ('+qs(x)+')²')+' = '+r});
/* bond: at rest the flow E passes n links of resistance R, each pressure the one before less R times E */
nl('27·bio3.bond',{cite:'the bond technique',mk:()=>({n:pick([2,3,4]),R:pick([1,2,3,5])}),
  say:(p,x,nm)=>'at rest a flow of '+nm+' passes every one of '+p.n+' links in series from soil to leaf, each of resistance '+p.R+'; give how far the push falls from the soil to the leaf',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qm(x,Q(p.n*p.R)); return OK_r27bio3(v)?v:null; },
  w:(x,p)=>W_r27bio3(qm(x,Q(p.n*p.R)),[['only one link is counted',qm(x,Q(p.R))],['the flow is divided by the resistance',qd(x,Q(p.R))],['the resistances are added to the flow',qa(x,Q(p.n*p.R))]]),
  ln:(x,p,r)=>p.n+' × '+p.R+' × '+qs(x)+' = '+r});
sd('27·bio3.counts','27·bio3','stages, catches, spills and supply factors',()=>pick([pick([1,2,3,4]),pick([1,2,3,6]),pick([Q(1,2),Q(1,3),Q(1,4),Q(3,4)]),pick([2,3,4,5,Q(1,2),Q(1,3)])]));
//@st
const SI_r27bio3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r27bio3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r27bio3(v)&&qf(v)<=99999;
const V_r27bio3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r27bio3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* carried-energy: joules in a product to the joules of sunlight it carried, along n stages keeping b at each */
T('27·bio3.sun','27·bio3','joules','joules','the carried-energy technique',
  q=>{ const o=[[10,2],[10,3],[2,2],[2,3],[5,2],[4,2],[3,2]].filter(([b,n])=>OKS_r27bio3(qm(q.v,Q(Math.pow(b,n))))); const c=pk(o); return c?{b:c[0],n:c[1]}:null; },
  p=>'that is the energy stored in a product at the end of a food chain of '+p.n+' stages, each keeping one part in '+p.b+' of what it took in; its carried energy counts every input at every earlier stage: find the joules of sunlight it carried',
  (p,x)=>qm(x,Q(Math.pow(p.b,p.n))),
  (p,x)=>V_r27bio3(qm(x,Q(Math.pow(p.b,p.n))),[[qm(x,Q(p.b*p.n)),'the stages are added, not multiplied'],[qm(x,Q(p.b)),'only the last stage is counted'],[qd(x,Q(Math.pow(p.b,p.n))),'the shares are multiplied in, not divided out'],[x,'the product’s own energy is taken as all it cost']]));
//@src
S('27·bio3.s_lamb','27·bio3','joules','a day’s growth in a farm model',()=>{ const n=pk([10,20,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' works through a small farm model at '+AT()+': in it, a lamb stores '+n+' joules in a day’s growth.'}; });
