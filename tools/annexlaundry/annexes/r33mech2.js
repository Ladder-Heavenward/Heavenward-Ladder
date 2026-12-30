/* 33·mech2 Why Is Hot Steel Plunged Into Water? (mechanical engineering, rung 33). Techniques: the furnace count (6·chem's), flux,
   mixing, lever (12·chem's, on the iron-carbon map), walk, quench, path.
   Already live: 33·mech2.longer, .cooler, .forge (the walk technique). Added here: the furnace count (two Fe₂O₃ and three C give
   four Fe and three CO₂, iron from +3 to 0), the walk as a number link (distance as √t), and the lever for the plated share of a
   slow-cooled steel: (c − 0.02)/(0.77 − 0.02), with carbon contents chosen so the share is exact.
   No link: flux, mixing, quench and path are about what happens, not how much; the lever for the compound inside the plates
   (0.75/6.68, about 0.11) and the hundred-to-one carbon of the two irons are not exact. */
//@nl
const W_r33mech2=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?Q(v0):v0; if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* furnace count: carbon atoms to take the oxygen of n units of Fe₂O₃, 3 for every 2 */
nl('33·mech2.coke',{cite:'the furnace count',mk:()=>({}),
  say:(p,x,nm)=>'iron ore holds '+nm+' units of Fe₂O₃, and two Fe₂O₃ and three C give four Fe and three CO₂; give how many carbon atoms take all its oxygen',
  f:x=>{ const n=wh(x); return n&&n>=2&&n%2===0&&n<=400?Q(3*n/2):null; },
  w:x=>{ const n=wh(x); return W_r33mech2(Q(3*n/2),[['one carbon is taken for each unit of ore',n],['the iron atoms are counted, not the carbon',2*n],['one carbon is taken for each oxygen atom',3*n]]); },
  ln:(x,p,r)=>'carbon = ore × 3 ÷ 2 = '+qs(x)+' × 3 ÷ 2 = '+r});
/* furnace count: electrons the iron takes, each iron from +3 to 0, two irons a unit */
nl('33·mech2.electrons',{cite:'the furnace count',mk:()=>({}),
  say:(p,x,nm)=>'carbon takes the oxygen from '+nm+' units of Fe₂O₃, leaving each iron, which was at +3, at 0; give how many electrons the iron takes in all',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=160?Q(6*n):null; },
  w:x=>{ const n=wh(x); return W_r33mech2(Q(6*n),[['each unit is taken to hold one iron',3*n],['the iron atoms are counted, not the electrons',2*n],['each unit is taken to take one electron',n]]); },
  ln:(x,p,r)=>'2 irons a unit × 3 electrons each: '+qs(x)+' × 6 = '+r});
/* walk: distance grows as the square root of the time */
const R_r33mech2=x=>{ const a=Math.round(Math.sqrt(x.p)), b=Math.round(Math.sqrt(x.q)); return a*a===x.p&&b*b===x.q?Q(a,b):null; };
nl('33·mech2.root',{cite:'the walk technique',mk:()=>({d:pick([1,2,3])}),
  say:(p,x,nm)=>'a carbon atom in hot iron walks about '+p.d+' micrometre'+(p.d===1?'':'s')+' in a second; give how many micrometres it walks in '+nm+' seconds at the same heat',
  f:(x,p)=>{ if(!(x.p>0)||x.p>400*x.q||qe(x,Q(1))) return null; const s=R_r33mech2(x); return s?qm(Q(p.d),s):null; },
  w:(x,p)=>{ const s=R_r33mech2(x), r=qm(Q(p.d),s); return W_r33mech2(r,[['the walk is taken to grow in step with the time',qm(Q(p.d),x)],['the time is taken not to matter',p.d],['the distance is halved, as if it went out and back',qd(r,Q(2))]]); },
  ln:(x,p,r)=>'distance ∝ √t: '+p.d+' × √'+qs(x)+' = '+r});
sd('33·mech2.counts','33·mech2','units of ore and seconds',()=>pick([pick([2,4,6,8,10,12,20,40]),pick([4,9,16,25,36,49,64,100,Q(9,4),Q(25,4)])]));
//@st
const D_r33mech2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f<1e-9) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V_r33mech2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!nice(v)||!D_r33mech2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const OK_r33mech2=(r,c)=>!!r&&nice(r)&&D_r33mech2(r)&&V_r33mech2(r,c).length===3;
/* lever: grams of slow-cooled steel to grams of plated mixture, share (c − 0.02)/(0.77 − 0.02) */
const F_r33mech2_lever=(p,x)=>qm(x,p.s), W_r33mech2_lever=(p,x)=>[[qm(x,qa(Q(1),qn(p.s))),'the arms are swapped, giving the cold iron'],[x,'all of the steel is taken as plated mixture'],[qd(x,p.s),'the lever is turned over, total arm over near arm'],[qm(x,Q(Math.round(p.c*100),77)),'the cold iron’s 0.02 is left out, so c ÷ 0.77']];
T('33·mech2.lever','33·mech2','grams','grams','the lever technique',
  q=>{ if(qf(q.v)<10||qf(q.v)>5000) return null; const c=pk([{c:0.17,s:Q(1,5)},{c:0.32,s:Q(2,5)},{c:0.47,s:Q(3,5)},{c:0.62,s:Q(4,5)}].filter(p=>OK_r33mech2(F_r33mech2_lever(p,q.v),W_r33mech2_lever(p,q.v)))); return c||null; },
  p=>'that is the weight of a slow-cooled steel holding '+p.c+' parts of carbon in a hundred; cooled through the point at 0.77 it becomes cold iron holding about 0.02 and plated mixture holding 0.77, and the lever gives the plated share as ('+p.c+' − 0.02)/(0.77 − 0.02): find the grams of plated mixture',
  F_r33mech2_lever, (p,x)=>V_r33mech2(F_r33mech2_lever(p,x),W_r33mech2_lever(p,x)));
//@src
S('33·mech2.s_bar','33·mech2','grams','a slow-cooled steel bar',()=>{ const n=pk([200,300,400,500,600,800,1000]), w=pk(WHO); return {v:Q(n),story:w+' cuts a piece from a slow-cooled steel bar at '+AT()+': it weighs '+n+' grams.'}; });
