/* 7·stat4 What Does a Test Result Really Tell You? (statistics, rung 7). Techniques: weight, sliding cut-off, screening, line-up,
   gene-risk, unmixing, fair-study, sorting-number, four-fifths, fair-rates. Numbers only from the page: catches 9 in 10, false yes
   1 in 10, weight 9 and 1/9; odds 1 : 3 to 3 : 1, 1 : 99 to 9 : 99; lumps weighing about 3.3, 9 and 30; age odds 1 : 499, size for the
   week 3 over 3/2 mm = 2, weight 7/10 ÷ 1/20 = 14; line-ups 50 and 10, 40 and 4, 30 and 2, 20 and 8; a variant on 1 in 20 copies,
   361, 38 and 1 of 400; 1,000 tested, 180 positive, 100 had it; 1 in 10 negatives checked, 2 and 81 scaled to 20 and 810; weights 8 and
   2/9, sorting number 36; pass shares 1/2 and 7/20, ratio 7/10; weight 8 against odds 1 : 4 and 1 : 19.
   Other middles, counts and shares are teaching cases.
   No link: the sliding cut-off and fair-rates techniques use the same move as the weight technique (odds times weight) and are
   carried by its links; their own point is a choice of line, not a new amount. */
//@nl
const W3_r07stat4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r07stat4=g=>({f:(x,p)=>{ const o=g(x,p); return o&&o[0].p>0&&o[0].p<=999&&o[0].q<=12&&W3_r07stat4(o[0],o[1]).length===3?o[0]:null; },w:(x,p)=>{ const o=g(x,p); return o?W3_r07stat4(o[0],o[1]):[]; }});
const qq_r07stat4=v=>typeof v==='number'?Q(v):v;
/* weight: the catch share over the false-yes share */
nl('7·stat4.weight',Object.assign({cite:'the weight technique',mk:()=>({f:pick([Q(1,10),Q(1,20),Q(1,5),Q(1,4),Q(1,50)])}),
  say:(p,x,nm)=>'a test catches a share '+nm+' of the sick and says yes to a share '+qs(p.f)+' of the well; give the weight of a positive',
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.f)+' = '+r},
  G_r07stat4((x,p)=>{ if(!(x.p>0&&x.p<=x.q)||!qlt(p.f,x)) return null;
    return [qd(x,p.f),[['the shares are divided the wrong way up',qd(p.f,x)],['the false-yes share is taken off, not divided into the catch',qsub(x,p.f)],['the catch share is given as the weight',x],['the shares are multiplied',qm(x,p.f)]]]; })));
/* weight: starting odds 1 : n times a weight k give k : n, a chance of k/(k + n) */
nl('7·stat4.after',Object.assign({cite:'the weight technique',mk:()=>({k:pick([9,8,14,5,3,10])}),
  say:(p,x,nm)=>'the starting odds of an illness are 1 : '+nm+', for to against, and a positive of weight '+p.k+' comes in; give the chance of the illness after it',
  ln:(x,p,r)=>'(1 : '+qs(x)+') × '+p.k+' = '+p.k+' : '+qs(x)+', a chance of '+p.k+'/('+p.k+' + '+qs(x)+') = '+r},
  G_r07stat4((x,p)=>{ const n=wh(x); if(!(n!==null&&n>=1&&n<=999)) return null;
    return [Q(p.k,p.k+n),[['the odds after are read as a chance',Q(p.k,n)],['the starting chance is kept, as if the test said nothing',Q(1,n+1)],['the weight multiplies the starting chance, not the odds',Q(p.k,n+1)],['the weight is divided, not multiplied',Q(1,1+p.k*n)]]]; })));
/* weight: odds of 1 : n are a chance of 1 in n + 1 */
nl('7·stat4.odds',Object.assign({cite:'the weight technique',mk:()=>({}),
  say:(p,x,nm)=>'the odds of a thing are 1 : '+nm+', the count for it to the count against; give its chance',
  ln:(x,p,r)=>'1/(1 + '+qs(x)+') = '+r},
  G_r07stat4(x=>{ const n=wh(x); if(!(n!==null&&n>=1&&n<=11)) return null;
    return [Q(1,n+1),[['the odds 1 : '+n+' are read as a chance of 1 in '+n,Q(1,n)],['the chance against is given',Q(n,n+1)],['the two counts are added and read as a count',n+1]]]; })));
/* screening: each marker's weight multiplies in, if its errors do not follow the others' */
nl('7·stat4.markers',Object.assign({cite:'the screening technique',mk:()=>({k:pick([2,3,4,Q(1,2),Q(1,3)])}),
  say:(p,x,nm)=>'a scan reading carries weight '+nm+', and a blood test whose errors do not follow the scan’s carries weight '+qs(qq_r07stat4(p.k))+'; give the weight of the two together',
  ln:(x,p,r)=>qs(x)+' × '+qs(qq_r07stat4(p.k))+' = '+r},
  G_r07stat4((x,p)=>{ if(!(x.p>0)) return null; const k=qq_r07stat4(p.k);
    return [qm(x,k),[['the weights are added',qa(x,k)],['the blood test is left out',x],['the blood test’s weight is divided out',qd(x,k)]]]; })));
/* line-up: picks of the suspect in 100 taker-present line-ups over picks in 100 taker-absent */
nl('7·stat4.lineup',Object.assign({cite:'the line-up technique',mk:()=>({k:pick([10,4,2,8,5])}),
  say:(p,x,nm)=>'a way of showing faces picks the suspect in '+nm+' of 100 line-ups staged with the taker present and in '+p.k+' of 100 with the taker absent; give the weight of a pick',
  ln:(x,p,r)=>qs(x)+'/100 ÷ '+p.k+'/100 = '+r},
  G_r07stat4((x,p)=>{ const a=wh(x); if(!(a!==null&&a>p.k&&a<=100)) return null;
    return [Q(a,p.k),[['the shares are divided the wrong way up',Q(p.k,a)],['the false picks are taken off, not divided',a-p.k],['the share of right picks is taken as the weight',Q(a,100)],['the two counts of picks are added',a+p.k],['the two counts of picks are multiplied',a*p.k]]]; })));
/* gene-risk: a variant on 1 in n copies; of n² pairs, 2(n − 1) carry exactly one */
nl('7·stat4.carriers',Object.assign({cite:'the gene-risk technique',mk:()=>({}),
  say:(p,x,nm)=>'a gene variant is found on 1 in '+nm+' copies, and each person has two copies, one from each parent; of all the equally likely pairs of copies, give how many carry exactly one variant copy',
  ln:(x,p,r)=>qs(x)+' − 1 for either copy: 2 × '+(wh(x)-1)+' = '+r},
  G_r07stat4(x=>{ const n=wh(x); if(!(n!==null&&n>=3&&n<=400)) return null;
    return [Q(2*(n-1)),[['one copy is counted, not either',n-1],['the pairs with no variant are counted',(n-1)*(n-1)],['the variant’s own row and column are counted, its pair twice',2*n],['the pair with two variant copies is counted in',2*n-1]]]; })));
/* sorting-number: a positive's weight over a negative's weight */
nl('7·stat4.sort',Object.assign({cite:'the sorting-number technique',mk:()=>({n:pick([Q(2,9),Q(1,9),Q(1,3),Q(1,4),Q(1,2)])}),
  say:(p,x,nm)=>'a test’s positive has weight '+nm+' and its negative weight '+qs(p.n)+'; give its sorting number',
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.n)+' = '+r},
  G_r07stat4((x,p)=>{ if(!(x.p>0)||!qlt(Q(1),x)) return null;
    return [qd(x,p.n),[['the two weights are multiplied',qm(x,p.n)],['the negative’s weight is taken off',qsub(x,p.n)],['the weights are divided the wrong way up',qd(p.n,x)],['the positive’s weight alone is taken',x]]]; })));
/* four-fifths: the lower pass share over the higher */
nl('7·stat4.fifths',Object.assign({cite:'the four-fifths technique',mk:()=>({h:pick([Q(1,2),Q(2,3),Q(3,4),Q(3,5),Q(4,5)])}),
  say:(p,x,nm)=>'a written test passes a share '+nm+' of one group’s applicants and a share '+qs(p.h)+' of another’s; give the lower pass share over the higher, to set against four fifths',
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.h)+' = '+r},
  G_r07stat4((x,p)=>{ if(!(x.p>0)||!qlt(x,p.h)) return null;
    return [qd(x,p.h),[['the higher share is put over the lower',qd(p.h,x)],['the shares are taken one from the other',qsub(p.h,x)],['the shares are multiplied',qm(x,p.h)]]]; })));
sd('7·stat4.counts','7·stat4','odds, weights, counts and shares',()=>pick([pick([1,3,4,9,19,99]),pick([Q(9,10),Q(7,10),Q(4,5),Q(1,2),Q(19,20),Q(7,20)]),pick([8,9,14,5,36]),pick([20,30,40,50])]));
//@st
const D3_r07stat4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r07stat4=(a,b)=>qa(a,qn(b));
/* screening: millimetres of a scan reading to its size for the week, in times, over the week's middle reading */
T('7·stat4.size','7·stat4','millimetres','times','the screening technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>20) return null; const m=pk([Q(3,2),Q(1),Q(2),Q(5,2),Q(6,5)].filter(m=>nice(qd(q.v,m)))); return m?{m}:null; },
  p=>'that is a scan’s reading of the fluid space at the back of a baby’s neck, where the middle reading for babies of that week is '+qs(p.m)+' mm; a reading’s size for the week is the reading over the middle: find it, in times',
  (p,x)=>qd(x,p.m),
  (p,x)=>D3_r07stat4(qd(x,p.m),[[SB_r07stat4(x,p.m),'the middle is taken off, not divided into the reading'],[qd(p.m,x),'the middle is divided by the reading'],[qm(x,p.m),'the reading is multiplied by the middle']]));
/* unmixing: people testing positive to the people who had it, (positives − N/10) ÷ (9/10 − 1/10) */
T('7·stat4.unmix','7·stat4','people','people','the unmixing technique',
  (q,c)=>{ if(q.v.q!==1||!(q.v.p>0)) return null; const N=pk([200,500,1000,2000,5000].filter(N=>{ const t=qm(SB_r07stat4(q.v,Q(N,10)),Q(5,4)); return t.p>0&&t.q===1&&t.p<N; })); return N?{N}:null; },
  p=>'that is how many of '+p.N.toLocaleString('en-US')+' people tested positive on a blood test for a past infection that catches 9 in 10 who had it and says yes to 1 in 10 who did not; the positives are catches plus false yeses: find how many had it',
  (p,x)=>qm(SB_r07stat4(x,Q(p.N,10)),Q(5,4)),
  (p,x)=>D3_r07stat4(qm(SB_r07stat4(x,Q(p.N,10)),Q(5,4)),[[x,'every positive is taken as a case'],[SB_r07stat4(x,Q(p.N,10)),'the false yeses are taken off but the rest is not divided by the catch share less the false-yes share'],[qm(x,Q(9,10)),'the catch share is applied to the positives'],[qd(SB_r07stat4(x,Q(p.N,10)),Q(9,10)),'the remainder is divided by the catch share alone']]));
/* fair-study: people found sick among the checked negatives to all the sick negatives, scaled by the share checked */
T('7·stat4.scale','7·stat4','people','people','the fair-study technique',
  (q,c)=>{ if(q.v.q!==1||!(q.v.p>0)) return null; const k=pk([10,5,4,20].filter(k=>q.v.p*k<=50000)); return k?{k}:null; },
  p=>'that is how many people a sure reference test found sick among the negatives it checked, when only 1 in '+p.k+' of those who tested negative was checked: find how many of all the negatives were sick',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>D3_r07stat4(qm(x,Q(p.k)),[[x,'the checked negatives are not scaled up'],[qd(x,Q(p.k)),'the checked count is divided, not multiplied'],[qa(x,Q(p.k)),'the share checked is added']]));
//@src
S('7·stat4.s_scan','7·stat4','millimetres','a twelve-week scan reading',()=>{ const v=pk([Q(3),Q(2),Q(3,2),Q(4),Q(5,2),Q(6)]), w=pk(WHO); return {v,story:w+' reads a twelve-week scan at '+AT()+': the fluid space at the back of the neck measures '+qs(v)+' mm.'}; });
S('7·stat4.s_pos','7·stat4','people','positives from a blood survey',()=>{ const n=pk([180,260,340,500,900]), w=pk(WHO); return {v:Q(n),story:w+' counts the positives from a town’s blood survey at '+AT()+': '+n+' people.'}; });
