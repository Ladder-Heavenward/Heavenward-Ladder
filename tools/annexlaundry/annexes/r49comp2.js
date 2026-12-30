/* 49·comp2 How Does a Machine Turn Speech Into Text? (machine learning, rung 49). Techniques: cutting (n − 1 places, 2^(n−1) cuts),
   scoring (a cut scores the product of its words' chances), best-to-each-place (keep one best score a place, about n × n steps).
   The cutting technique's count of cuts is already the live link 49·comp2.cuts; these add the rest. No amount with a unit on the page,
   so no stations and no sources: number links on the page's counts and chances (the page's chances are made up, so the links' are
   said as cases). */
//@nl
const W_r49comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* cutting: a run cut into exactly two words has one cut, at one of the n − 1 places */
nl('49·comp2.two',{cite:'the cutting technique',mk:()=>({}),
  say:(p,x,nm)=>'a run of '+nm+' sounds is to be cut into exactly two words; give how many ways there are to do it',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r49comp2(Q(n-1),[['the places are taken to be as many as the sounds',n],['every cut of the run is counted',n<=10?Math.pow(2,n-1):null],['the places at the two ends are left out as well',n-2],['each place is counted twice, once for each word',2*(n-1)]]); },
  ln:(x,p,r)=>'one cut, at one of '+qs(x)+' − 1 places: '+r});
/* scoring: a cut into two words scores the product of their chances */
nl('49·comp2.score',{cite:'the scoring technique',mk:()=>({b:pick([Q(1,2),Q(1,3),Q(1,4),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'in a made-up case, one cut of a run gives two words, the first said with chance '+nm+' and the second with chance '+qs(p.b)+'; give the cut’s score',
  f:(x,p)=>x&&x.p>0&&x.p<x.q?qm(x,p.b):null,
  w:(x,p)=>W_r49comp2(qm(x,p.b),[['the chances are added, not multiplied',qa(x,p.b)],['only the first word’s chance is kept',x],['the chances are divided',qd(x,p.b)],['the second word’s chance is used alone',p.b],['one less the product is taken, the chance that not both are said',qa(Q(1),qn(qm(x,p.b)))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.b)+' = '+r});
/* best-to-each-place: place j looks back at j earlier places, the start included, so 1 + 2 + … + n */
nl('49·comp2.table',{cite:'the best-to-each-place technique',mk:()=>({}),
  say:(p,x,nm)=>'a machine keeps the best score to each place after a sound in a run of '+nm+' sounds; at each such place it looks back at every earlier place, the start counted as one, so the place after sound j looks back j times: give how many look-backs it makes in all',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n*(n+1)<=999?Q(n*(n+1)/2):null; },
  w:x=>{ const n=wh(x); return W_r49comp2(Q(n*(n+1)/2),[['the rough count n × n is given',n*n],['every cut is tried instead',n<=10?Math.pow(2,n-1):null],['the sum is doubled, not halved',n*(n+1)],['each place is taken to look back once',n]]); },
  ln:(x,p,r)=>'1 + 2 + … + '+qs(x)+' = '+qs(x)+' × '+(wh(x)+1)+' ÷ 2 = '+r});
sd('49·comp2.counts','49·comp2','counts of sounds and chances',()=>pick([pick([3,4,5,6,7,8,10,12,20,40]),pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4)])]));
