/* 17·chem6 How Can a Rock Tell Its Own Age? (chemistry, rung 17). Techniques: line, pair-choice, two-branch, two-clock, rind.
   Numbers only from the page: the line's step is e to the λt, less 1, so a rock n half-lives old has step 2ⁿ − 1 (17j's equal steps);
   potassium-40: about one decay in nine and a half makes argon, λ/λₐ ≈ 9.5; a dead parent leaves 2 to the minus (time over half-life);
   the rind: x² = kt, k = 4.5 μm² per thousand years at the page's site (3.0 μm gives 2.0 thousand years), twice the rind four times
   the age. Other half-lives, rinds and rates are made-up cases, kept to whole half-lives so the powers come out exact.
   No link: the two-clock technique finds where a line meets the curve of agreeing ages by a search on exponentials of two
   different decay constants, which never comes out exact; its lead-alone ratio rests on 137.8, a measured number, not a step. */
//@nl
const W_r17chem6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* line: a closed rock n half-lives old has e to the λt = 2ⁿ, so its line's step is 2ⁿ − 1 */
nl('17·chem6.step',{cite:'the line technique',mk:()=>({}),
  say:(p,x,nm)=>'the minerals of a closed rock lie on a line whose step is e to the λt, less 1, and the rock is '+nm+' half-lives of its parent old, so e to the λt is 2 to that power; give the step of the line',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=9?Q(Math.pow(2,n)-1):null; },
  w:x=>{ const n=wh(x); return W_r17chem6(Q(Math.pow(2,n)-1),[['the 1 is not taken off',Math.pow(2,n)],['the half-lives are taken as the step',n],['the half-lives are counted from 1, one too few',Math.pow(2,n-1)-1],['the step is taken as twice the half-lives',2*n]]); },
  ln:(x,p,r)=>'step = 2^'+qs(x)+' − 1 = '+r});
/* line, read back: a step m gives e to the λt = 1 + m, so the age is log₂(1 + m) half-lives */
nl('17·chem6.age',{cite:'the line technique',mk:()=>({}),
  say:(p,x,nm)=>'the minerals of a closed rock lie on a line of step '+nm+', and the step is e to the λt, less 1; give the rock’s age in half-lives of its parent, the base-two log of one plus the step',
  f:x=>{ const m=wh(x); if(!m||m<1||m>999) return null; const n=Math.log2(m+1); return Number.isInteger(n)?Q(n):null; },
  w:x=>{ const m=wh(x), n=Math.round(Math.log2(m+1)); return W_r17chem6(Q(n),[['the step is taken as the age, as if t were m over λ at any size',m],['the 1 is taken off, not added',Number.isInteger(Math.log2(m-1))&&m>2?Math.log2(m-1):null],['one plus the step is halved, not logged',Q(m+1,2)],['the half-lives are counted one too many',n+1]]); },
  ln:(x,p,r)=>'e^(λt) = 1 + '+qs(x)+' = '+(wh(x)+1)+' = 2^'+r+', so '+r+' half-lives'});
/* two-branch: only about one decay in nine and a half makes argon, so the parents lost are the argon times 9.5 */
nl('17·chem6.argon',{cite:'the two-branch technique',mk:()=>({}),
  say:(p,x,nm)=>'a lava holds '+nm+' argon-40 atoms for every thousand potassium-40 atoms left, and about one potassium-40 decay in nine and a half makes argon; give how many potassium-40 atoms have decayed for every thousand left',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=100?qm(x,Q(19,2)):null; },
  w:x=>W_r17chem6(qm(x,Q(19,2)),[['every decay is taken to make argon',x],['the argon is divided by nine and a half, not multiplied',qd(x,Q(19,2))],['the argon is counted again on top of the decays',qm(x,Q(21,2))],['only the decays to calcium are counted',qm(x,Q(17,2))]]),
  ln:(x,p,r)=>'parents lost = '+qs(x)+' × λ/λₐ = '+qs(x)+' × 9.5 = '+r});
/* pair-choice: a parent that has died out shrinks by 2 for each half-life passed */
nl('17·chem6.dead',{cite:'the pair-choice technique',mk:()=>({h:pick([2,3,4,5,10])}),
  say:(p,x,nm)=>'a short-lived parent with a half-life of '+p.h+' million years has decayed for '+nm+' million years since the start; give how many times fewer of its atoms are left than there were',
  f:(x,p)=>{ const t=wh(x); if(!t||t<1||t%p.h) return null; const n=t/p.h; return n>=1&&n<=9?Q(Math.pow(2,n)):null; },
  w:(x,p)=>{ const n=wh(x)/p.h; return W_r17chem6(Q(Math.pow(2,n)),[['the half-lives are taken as the factor',n],['each half-life is taken to double the shrink by adding 2',2*n],['the half-lives are counted one too few',Math.pow(2,n-1)],['the time is taken as the factor',wh(x)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.h+' = '+(wh(x)/p.h)+' half-lives: 2^'+(wh(x)/p.h)+' = '+r});
/* rind: the age goes as the rind's thickness squared */
nl('17·chem6.rindsq',{cite:'the rind technique',mk:()=>({}),
  say:(p,x,nm)=>'a rind of wet glass grows by soaking through itself, so its thickness squared grows in proportion to time; one rind is '+nm+' times as thick as another on the same glass at the same site: give how many times as old',
  f:x=>qpos(x)&&x.q<=3&&qlt(x,Q(20))&&!qe(x,Q(1))?qm(x,x):null,
  w:x=>W_r17chem6(qm(x,x),[['twice the rind is taken as twice the age',x],['the root is taken, not the square',x.q===1&&Number.isInteger(Math.sqrt(x.p))?Math.sqrt(x.p):null],['the thickness is cubed',qm(x,qm(x,x))],['the thickness is doubled, not squared',qm(x,Q(2))]]),
  ln:(x,p,r)=>'age goes as x²: '+qs(x)+'² = '+r});
sd('17·chem6.counts','17·chem6','half-lives, steps and argon counts',()=>pick([pick([1,2,3,4,5,6]),pick([1,3,7,15,31,63]),pick([2,4,6,10,20,40]),pick([6,9,12,15,20,30])]));
//@st
const SI_r17chem6=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chem6=v=>nice(v)&&SI_r17chem6(v);
const V_r17chem6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chem6(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* rind: micrometres of wet glass to years, t = x²/k with k in μm² per thousand years */
T('17·chem6.rind','17·chem6','micrometres','years','the rind technique',
  (q,c)=>{ if(!(qf(q.v)>0&&qf(q.v)<=12)) return null; const k=pk([[Q(9,2),'this glass at the page’s site'],[Q(2),'a glass at a cooler site'],[Q(8),'a glass at a warmer site']].filter(([k])=>OK_r17chem6(qd(qm(Q(1000),qm(q.v,q.v)),k)))); return k?{k:k[0],s:k[1]}:null; },
  p=>'that is the thickness of a rind of wet glass on a broken piece of obsidian; the rind’s thickness squared grows in proportion to time, at '+qs(p.k)+' square micrometres a thousand years for '+p.s+': find the piece’s age in years',
  (p,x)=>qd(qm(Q(1000),qm(x,x)),p.k),
  (p,x)=>V_r17chem6(qd(qm(Q(1000),qm(x,x)),p.k),[[qd(qm(Q(1000),x),p.k),'the thickness is divided by the rate, not its square'],[qd(qm(x,x),p.k),'the answer is left in thousands of years but read as years'],[qd(qm(Q(1000),p.k),qm(x,x)),'the rate is divided by the square, turned over'],[qm(qd(qm(Q(1000),qm(x,x)),p.k),Q(2)),'the square is doubled again']]));
//@src
S('17·chem6.s_rind','17·chem6','micrometres','a rind on a stone tool',()=>{ const n=pk([Q(3,2),Q(3),Q(9,2),Q(6),Q(2),Q(4)]), w=pk(WHO); return {v:n,story:w+' looks at the edge of an obsidian blade under a microscope at '+AT()+': the rind of wet glass is '+qs(n)+' micrometres thick.'}; });
