/* 17·econ2 How Unequal Is It, in One Number? (economics, rung 17). Techniques: size-weight, crossing, ends, log-average, poverty,
   composite. Numbers only from the page: size weight 1 for the first adult, 0.5 for each other person 14 or over, 0.3 a child
   (42 thousand over 2.1 is 20); a poverty line and shortfalls as a share of it, raised to a power (incomes 4, 7, 9 against 10: 0.6,
   0.3, 0.1, squares 0.36, 0.09, 0.01); the geometric mean, a log of a product; income scaled on the log ruler between a floor and a
   ceiling, ln 50 over ln 750; the balanced score a geometric mean of three, a factor in one part raising the whole by its cube root.
   Other incomes, lines, floors, ceilings and scores are made-up cases.
   No link: the crossing and ends techniques read whole lists of households (running shares, sag areas, top and bottom shares, the
   share to move), not one amount carried along; the log gap score itself needs ln of ratios that are not exact. */
//@nl
const W_r17econ2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* poverty: a household's shortfall as a share of the line, raised to a power */
nl('17·econ2.shortfall',{cite:'the poverty technique',mk:()=>({z:pick([10,12,15,20]),k:pick([1,1,2])}),
  say:(p,x,nm)=>'a household has an adjusted income of '+nm+' thousand dollars a year, below a poverty line of '+p.z+' thousand; give its shortfall as a share of the line'+(p.k===2?', squared, the power that weighs the deepest most':''),
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(p.z))) return null; const s=qd(qsub(Q(p.z),x),Q(p.z)); return p.k===2?qm(s,s):s; },
  w:(x,p)=>{ const s=qd(qsub(Q(p.z),x),Q(p.z)), r=p.k===2?qm(s,s):s; return W_r17econ2(r,p.k===2?[['the shortfall is not squared',s],['the share of the line reached is squared',qm(qd(x,Q(p.z)),qd(x,Q(p.z)))],['the shortfall is put over the income, not the line',qm(qd(qsub(Q(p.z),x),x),qd(qsub(Q(p.z),x),x))]]
    :[['the shortfall is left in thousands, not made a share of the line',qsub(Q(p.z),x)],['the shortfall is put over the income, not the line',qd(qsub(Q(p.z),x),x)],['the share of the line reached is given',qd(x,Q(p.z))]]); },
  ln:(x,p,r)=>'('+p.z+' − '+qs(x)+') ÷ '+p.z+(p.k===2?', squared':'')+' = '+r});
/* log-average: the geometric mean of two incomes, one k² times the other */
nl('17·econ2.geo',{cite:'the log-average technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a town has two households, one with '+nm+' thousand dollars a year and one with '+(p.k*p.k)+' times as much; give the geometric mean of their incomes, in thousands',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r17econ2(qm(x,Q(p.k)),[['the plain mean is taken',qm(x,Q(1+p.k*p.k,2))],['the product is not rooted',qm(qm(x,x),Q(p.k*p.k))],['the larger income is halved',qm(x,Q(p.k*p.k,2))]]),
  ln:(x,p,r)=>'√('+qs(x)+' × '+qs(qm(x,Q(p.k*p.k)))+') = '+r});
/* composite: an income's score on the log ruler between a floor and a ceiling */
nl('17·econ2.income',{cite:'the composite technique',mk:()=>pick([{b:10,f:100,J:3,s:'100 dollars and a ceiling of 100,000'},{b:2,f:100,J:8,s:'100 dollars and a ceiling of 25,600'},{b:2,f:1000,J:6,s:'1,000 dollars and a ceiling of 64,000'},{b:2,f:500,J:5,s:'500 dollars and a ceiling of 16,000'}]),
  say:(p,x,nm)=>'an income of '+nm+' dollars a year is scaled on the log ruler between a floor of '+p.s+'; give its income score',
  f:(x,p)=>{ const n=wh(x); if(!n||n<=p.f||n%p.f) return null; let m=n/p.f, j=0; while(m%p.b===0){ m/=p.b; j++; } return m===1&&j>=1&&j<p.J?Q(j,p.J):null; },
  w:(x,p)=>{ let m=x.p/p.f, j=0; while(m%p.b===0){ m/=p.b; j++; } return W_r17econ2(Q(j,p.J),[['the floor is left out of both logs',p.b===10?Q(j+2,5):null],['the score is counted down from the ceiling',Q(p.J-j,p.J)],['the steps above the floor are not divided by the whole range',j],['one step too many is counted',j+1<p.J?Q(j+1,p.J):null],['one step too few is counted',j>1?Q(j-1,p.J):null]]); },
  ln:(x,p,r)=>'(log '+qs(x)+' − log '+p.f+') ÷ (log '+(p.f*Math.pow(p.b,p.J)).toLocaleString('en-US')+' − log '+p.f+') = '+r});
/* composite: cutting one part of three by a factor cuts the geometric mean by the factor's cube root */
nl('17·econ2.cut',{cite:'the composite technique',mk:()=>pick([{f:8,r:2},{f:27,r:3},{f:64,r:4}]),
  say:(p,x,nm)=>'a district’s balanced score, the geometric mean of three parts, is '+nm+'; then one part falls to 1/'+p.f+' of what it was: give the new balanced score',
  f:(x,p)=>qpos(x)?qd(x,Q(p.r)):null,
  w:(x,p)=>W_r17econ2(qd(x,Q(p.r)),[['the whole is cut by the part’s full factor',qd(x,Q(p.f))],['the factor is shared over the three parts',qd(x,Q(p.f,3))],['the root is taken but the whole is raised, not cut',qm(x,Q(p.r))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ∛'+p.f+' = '+qs(x)+' ÷ '+p.r+' = '+r});
sd('17·econ2.counts','17·econ2','incomes, scores and lines',()=>pick([pick([2,4,5,6,8,9,3]),pick([Q(3,5),Q(7,10),Q(1,2),Q(9,10),Q(4,5)]),pick([1000,10000,800,1600,3200,400])]));
//@st
const SI_r17econ2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17econ2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17econ2(v);
const V_r17econ2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17econ2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* size-weight: a household's income to its adjusted income, over a weight 1 + 0.5 for each other person 14 or over + 0.3 a child */
T('17·econ2.adjust','17·econ2','dollars','dollars','the size-weight technique',
  q=>{ const c=pk([['two adults',Q(3,2),2],['two adults and a child',Q(9,5),3],['two adults and two children',Q(21,10),4],['an adult and a child',Q(13,10),2],['three adults',Q(2),3],['an adult and two children',Q(8,5),3]].filter(c=>OK_r17econ2(qd(q.v,c[1])))); return c?{h:c[0],k:c[1],n:c[2]}:null; },
  p=>'that is the income a year of a household of '+p.h+'; its size weight counts the first adult as 1, each other person aged 14 or over as 0.5 and each child as 0.3, and its adjusted income is its income over its size weight: find the adjusted income in dollars',
  (p,x)=>qd(x,p.k),
  (p,x)=>V_r17econ2(qd(x,p.k),[[qd(x,Q(p.n)),'the income is shared over the members'],[x,'the household’s size is not counted'],[qm(x,p.k),'the income is multiplied by the weight'],[p.n===4?qd(x,Q(2)):null,'the square root of the size is used, not the stated weights']]));
/* poverty: dollars of adjusted income to the shortfall below a poverty line, in per cent of the line */
T('17·econ2.gap','17·econ2','dollars','percent','the poverty technique',
  (q,c)=>{ const z=pk([10000,12000,15000,20000,24000,30000].filter(z=>qf(q.v)<z&&OK_r17econ2(qm(qsub_r17econ2(Q(z),q.v),Q(100,z))))); return z?{z}:null; },
  p=>'that is a household’s adjusted income a year, below a poverty line of '+p.z.toLocaleString('en-US')+' dollars; its shortfall is how far it falls below the line, as a share of the line: find the shortfall in per cent',
  (p,x)=>qm(qsub_r17econ2(Q(p.z),x),Q(100,p.z)),
  (p,x)=>V_r17econ2(qm(qsub_r17econ2(Q(p.z),x),Q(100,p.z)),[[qm(x,Q(100,p.z)),'the share of the line reached is given'],[qm(qd(qsub_r17econ2(Q(p.z),x),x),Q(100)),'the shortfall is put over the income, not the line'],[qd(qsub_r17econ2(Q(p.z),x),Q(p.z)),'the share is not turned into per cent']]));
const qsub_r17econ2=(a,b)=>qa(a,qn(b));
//@src
S('17·econ2.s_home','17·econ2','dollars','a household’s income',()=>{ const n=pk([18000,21000,27000,30000,36000,42000,45000,54000]), w=pk(WHO); return {v:Q(n),story:w+'’s household at '+AT()+' lives on '+n.toLocaleString('en-US')+' dollars a year.'}; });
