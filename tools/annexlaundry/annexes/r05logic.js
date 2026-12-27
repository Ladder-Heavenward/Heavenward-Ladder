/* 5·logic Why Is That a Bad Argument? (proof and deduction, rung 5: fractions allowed). Techniques: aim, open-question, pin, kind,
   likeness, most-to-one, chain, scale. No amount with a unit on the page, so no stations and no sources: number links only, on the
   strengths the page works with: 9/10 of the route's buses on time, 6/10 of morning buses; a chain of 1/2, 1/3, 1/2 and 1/4, giving
   1/6, 1/12 and 1/48 (also counted as cases out of a whole count); the rest of the cases, where a “most” conclusion is false.
   No link: aim, open-question, pin, kind, likeness and scale sort reasons by what they are about, or compare cases, and give no
   number; the likeness table counts likenesses, but the page's point is that their count does not matter. */
//@nl
const W_r05logic=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const FR_r05logic=x=>qpos(x)&&x.p<x.q;
/* chain: one more step, following in a fraction f of the cases where the chain so far runs, multiplies the strength by f */
nl('5·logic.chain',{cite:'the chain technique',mk:()=>({f:pick([Q(1,2),Q(1,3),Q(1,4),Q(2,3),Q(3,4),Q(1,2)])}),
  say:(p,x,nm)=>'a chain of “might lead to” steps runs to its end so far in a fraction '+nm+' of the cases, and one more step follows in '+qs(p.f)+' of the cases where the step before happened; give the fraction in which the longer chain runs to its end',
  f:(x,p)=>FR_r05logic(x)?qm(x,p.f):null,
  w:(x,p)=>W_r05logic(qm(x,p.f),[['the fractions are added, as if each step made the end likelier',qa(x,p.f)],['only the new step’s fraction is taken',p.f],['the chain is taken to be as strong as its strongest step',qlt(x,p.f)?p.f:x],['the new step is divided in, not multiplied',qd(x,p.f)],['the chain is taken as strong as its weakest step',qlt(x,p.f)?x:p.f]]),
  ln:(x,p,r)=>qs(x)+' · '+qs(p.f)+' = '+r});
/* most-to-one: a conclusion drawn with strength p is false in the rest of the cases, 1 − p */
nl('5·logic.rest',{cite:'the most-to-one technique',mk:()=>({}),
  say:(p,x,nm)=>'from “a fraction '+nm+' of the cases in the smallest group known are like this” a conclusion is drawn about one case; give the fraction of such cases in which the conclusion is false',
  f:x=>FR_r05logic(x)?qsub(Q(1),x):null,
  w:x=>W_r05logic(qsub(Q(1),x),[['the strength itself is given',x],['the conclusion is taken as never false, as if “most” were “every”',0],['the strength is turned upside down',qi(x)],['the strength is halved',qm(x,Q(1,2))],['the conclusion is taken to fail in every case, since it is not certain',1]]),
  ln:(x,p,r)=>'1 − '+qs(x)+' = '+r});
/* chain: of n cases where the first step happens, the next follows in a fraction f and the one after in g of those: n · f · g cases */
nl('5·logic.cases',{cite:'the chain technique',mk:()=>pick([{f:Q(1,2),g:Q(1,2)},{f:Q(1,2),g:Q(1,3)},{f:Q(1,2),g:Q(1,4)},{f:Q(2,3),g:Q(1,2)},{f:Q(3,4),g:Q(2,3)},{f:Q(1,3),g:Q(1,2)}]),
  say:(p,x,nm)=>'in '+nm+' cases the first step of a chain of “might lead to” happens; the second step follows in '+qs(p.f)+' of the cases where the first happened, and the third in '+qs(p.g)+' of the cases where the second happened; give in how many cases the chain runs to the third step',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2) return null; const r=qm(Q(n),qm(p.f,p.g)); return r.q===1?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r05logic(qm(Q(n),qm(p.f,p.g)),[['only the second step’s fraction is taken',qm(Q(n),p.f)],['only the third step’s fraction is taken',qm(Q(n),p.g)],['the two fractions are added, not multiplied',qm(Q(n),qa(p.f,p.g))],['the fraction of the whole chain is given, not the cases',qm(p.f,p.g)],['the cases where the chain stops are counted',qm(Q(n),qsub(Q(1),qm(p.f,p.g)))]]); },
  ln:(x,p,r)=>qs(x)+' · '+qs(p.f)+' · '+qs(p.g)+' = '+r});
sd('5·logic.strengths','5·logic','strengths of conclusions and counts of cases',()=>pick([Q(9,10),Q(3,5),Q(1,2),Q(1,6),Q(1,12),Q(2,3),Q(3,4),pick([6,12,24,36,48,60])]));
