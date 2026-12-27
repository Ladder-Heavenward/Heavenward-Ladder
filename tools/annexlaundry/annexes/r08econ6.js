/* 8·econ6 How Is an Insurance Claim Paid? (economics, rung 8). Techniques: shortfall, combined-ratio, adjustment, yearly-loss,
   triangle, base-fee, settling. Money on the page has no unit; dollars is the web's unit for it, thousand dollars where the page
   counts in thousands. Numbers only from the page: insured 150 thousand of a 200 thousand value pays 3/4 of a loss; loss ratio 65%,
   expense ratio 30%; 0.5 for every 100 of takings, a deposit on an estimate of 240 thousand; a loss of 40% of the value once in 20 years
   (10% with sprinklers); growth factors 1.5 and 1.1; 120 hours less 20 struck, 300 an hour, factor 1.2; a win in 3 cases of 5,
   costs of 20,000 a side. Other cover shares, ratios, deposits, factors and costs are stated cases.
   All techniques linked. */
//@st
const V_r08econ6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999*v.q||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r08econ6=(a,b)=>qa(a,qn(b)), le_r08econ6=(a,b)=>a.p*b.q<=b.p*a.q, pc_r08econ6=k=>{ const v=qm(k,Q(100)); return String(v.p/v.q)+'%'; };
/* shortfall: a partial loss to what the insurer pays, the loss times the sum insured over the true value */
T('8·econ6.short','8·econ6','dollars','dollars','the shortfall technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[150,200],[160,200],[80,120],[90,100],[60,120]].filter(([s,v])=>le_r08econ6(q.v,Q(1000*s))&&nice(qm(q.v,Q(s,v))))); return c?{s:c[0],v:c[1]}:null; },
  p=>'that is the damage a fire does to a building that would cost '+p.v+' thousand dollars to replace, insured for only '+p.s+' thousand under a policy “subject to average”; the insurer pays the loss times the sum insured over the true value: find what it pays, in dollars',
  (p,x)=>qm(x,Q(p.s,p.v)),
  (p,x)=>V_r08econ6(qm(x,Q(p.s,p.v)),[[x,'the whole loss is paid because it is below the sum insured'],[qm(x,Q(p.v-p.s,p.v)),'the owner’s part is given, not the insurer’s'],[qm(x,Q(p.v,p.s)),'the cover share is turned upside down']]));
/* combined-ratio: a year's premiums to what is left from the insurance, premiums times (1 − loss ratio − expense ratio) */
T('8·econ6.left','8·econ6','dollars','dollars','the combined-ratio technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[65,30],[70,25],[60,35],[55,30],[70,20],[60,30]].filter(([l,e])=>nice(qm(q.v,Q(100-l-e,100))))); return c?{l:c[0],e:c[1]}:null; },
  p=>'that is what a small insurer earned in premiums in a year; its loss ratio, claims over premiums, is '+p.l+'%, and its expense ratio, running costs over premiums, is '+p.e+'%; the two add to the combined ratio: find what the premiums left over from the insurance itself, in dollars',
  (p,x)=>qm(x,Q(100-p.l-p.e,100)),
  (p,x)=>V_r08econ6(qm(x,Q(100-p.l-p.e,100)),[[qm(x,Q(100-p.l,100)),'the running costs are forgotten'],[qm(x,Q(p.l+p.e,100)),'the claims and costs are given, not what is left'],[qm(x,Q(100-p.e,100)),'the claims are forgotten']]));
/* adjustment: the real takings to the premium still to pay at the year's end, the rate times the real figure less the deposit */
T('8·econ6.settle','8·econ6','thousand dollars','dollars','the adjustment technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const e=pk([100,160,200,240].filter(e=>qlt_r08econ6(Q(5*e),qm(q.v,Q(5)))&&nice(qm(q.v,Q(5))))); return e?{e}:null; },
  p=>'that is a café’s real takings for a year; its premium is 0.5 dollars for every 100 dollars of takings, and it paid a deposit of '+(5*p.e).toLocaleString('en-US')+' dollars at the start on an estimate of '+p.e+' thousand: find what it pays at the year’s end, in dollars',
  (p,x)=>sub_r08econ6(qm(x,Q(5)),Q(5*p.e)),
  (p,x)=>V_r08econ6(sub_r08econ6(qm(x,Q(5)),Q(5*p.e)),[[qm(x,Q(5)),'the deposit already paid is forgotten'],[qa(qm(x,Q(5)),Q(5*p.e)),'the deposit is added, not taken off'],[sub_r08econ6(qm(x,Q(50)),Q(5*p.e)),'the rate is read as 5 for every 100'],[sub_r08econ6(x,Q(p.e)),'the estimate is taken off the real takings']]),{par:1});
const qlt_r08econ6=(a,b)=>a.p*b.q<b.p*a.q;
/* yearly-loss: the value at risk to the yearly loss, times the share one incident destroys and its chance in a year */
T('8·econ6.yearly','8·econ6','dollars','dollars','the yearly-loss technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[Q(2,5),20],[Q(1,10),20],[Q(3,5),20],[Q(1,4),10],[Q(1,2),25]].filter(([s,n])=>nice(qd(qm(q.v,s),Q(n))))); return c?{s:c[0],n:c[1]}:null; },
  p=>'that is the value of stock kept in a storeroom; a fire would destroy '+pc_r08econ6(p.s)+' of it, and fires of that size come about once in '+p.n+' years; the yearly loss is the single loss times the incidents expected a year: find it in dollars',
  (p,x)=>qd(qm(x,p.s),Q(p.n)),
  (p,x)=>V_r08econ6(qd(qm(x,p.s),Q(p.n)),[[qm(x,p.s),'the single loss is given, not the yearly loss'],[qd(x,Q(p.n)),'the share destroyed is left out'],[qm(qm(x,p.s),Q(p.n)),'the single loss is multiplied by the years between fires']]));
/* triangle: what one year's accidents have cost so far to what is still to pay, by carrying it forward by the growth factors */
T('8·econ6.tri','8·econ6','thousand dollars','thousand dollars','the triangle technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[Q(3,2),Q(11,10)],[Q(2),Q(5,4)],[Q(5,4),Q(6,5)],[Q(3,2),Q(6,5)]].filter(([a,b])=>nice(qm(q.v,sub_r08econ6(qm(a,b),Q(1)))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is what an insurer has paid so far in the year of the accidents; its table of claims gives growth factors of '+qs(p.a)+' from that year to the next and '+qs(p.b)+' to the year after, the last year that grows: find what is still to pay for those accidents, in thousand dollars',
  (p,x)=>qm(x,sub_r08econ6(qm(p.a,p.b),Q(1))),
  (p,x)=>V_r08econ6(qm(x,sub_r08econ6(qm(p.a,p.b),Q(1))),[[qm(x,qm(p.a,p.b)),'the filled corner is given, not what is still to pay'],[qm(x,sub_r08econ6(p.a,Q(1))),'only the first factor is used'],[qm(x,sub_r08econ6(qa(p.a,p.b),Q(2))),'the factors’ rises are added, not the factors multiplied']]));
/* base-fee: hours billed to a fee set by a court, the struck hours cut before the rate and the factor */
T('8·econ6.fee','8·econ6','hours','dollars','the base-fee technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const o=pk([].concat(...[10,20,5].map(s=>[200,250,300].map(r=>[s,r]))).filter(([s,r])=>qlt_r08econ6(Q(2*s),q.v)&&qlt_r08econ6(q.v,Q(300)))); if(!o) return null; const k=pk([Q(1),Q(6,5),Q(3,2)]); return nice(qm(sub_r08econ6(q.v,Q(o[0])),qm(Q(o[1]),k)))?{s:o[0],r:o[1],k}:null; },
  p=>'that is the hours a lawyer’s bill shows; the court’s officer strikes '+p.s+' of them as not needed, the table rate for the lawyer’s experience is '+p.r+' dollars an hour, and the court allows a factor of '+qs(p.k)+(qe(p.k,Q(1))?', the case being usual':' for an unusual case')+': find the fee, in dollars',
  (p,x)=>qm(sub_r08econ6(x,Q(p.s)),qm(Q(p.r),p.k)),
  (p,x)=>V_r08econ6(qm(sub_r08econ6(x,Q(p.s)),qm(Q(p.r),p.k)),[[qm(x,qm(Q(p.r),p.k)),'the struck hours are paid for too'],[sub_r08econ6(qm(x,qm(Q(p.r),p.k)),Q(p.s*p.r)),'the struck hours are cut after the factor, at the plain rate'],[qm(sub_r08econ6(x,Q(p.s)),Q(p.r)),'the factor is left out'],[qm(sub_r08econ6(x,Q(2*p.s)),qm(Q(p.r),p.k)),'the struck hours are taken off twice']]),{par:1});
/* settling: a claim to the claimant's expected gain from trial when each side pays its own costs */
T('8·econ6.trial','8·econ6','dollars','dollars','the settling technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const o=pk([].concat(...[Q(3,5),Q(1,2),Q(2,3),Q(4,5)].map(w=>[5000,10000,20000].map(k=>[w,k]))).filter(([w,k])=>{ const v=sub_r08econ6(qm(q.v,w),Q(k)); return v.p>0&&nice(v); })); return o?{w:o[0],k:o[1]}:null; },
  p=>'that is what a claimant asks a court for; both sides judge the claimant wins in '+qs(p.w)+' of such cases, each side pays its own costs, and the claimant expects to spend '+p.k.toLocaleString('en-US')+' dollars on lawyers: find the claimant’s expected gain from the trial, in dollars',
  (p,x)=>sub_r08econ6(qm(x,p.w),Q(p.k)),
  (p,x)=>V_r08econ6(sub_r08econ6(qm(x,p.w),Q(p.k)),[[qm(x,p.w),'the claimant’s own costs are forgotten'],[sub_r08econ6(x,Q(p.k)),'the chance of winning is left out'],[qm(sub_r08econ6(x,Q(p.k)),p.w),'the costs are scaled by the chance too, as if paid only on a win'],[sub_r08econ6(qm(x,p.w),Q(2*p.k)),'both sides’ costs are taken off, as if the loser paid both']]),{par:1});
//@src
S('8·econ6.s_fire','8·econ6','dollars','a fire in a shop',()=>{ const n=pk([10000,20000,30000,40000,60000]), w=pk(WHO); return {v:Q(n),story:'A kitchen fire in '+w+'’s bakery at '+AT()+' does '+n.toLocaleString('en-US')+' dollars of damage.'}; });
S('8·econ6.s_takings','8·econ6','thousand dollars','a café’s takings for the year',()=>{ const n=pk([160,200,240,280,320]), w=pk(WHO); return {v:Q(n),story:w+' adds up a café’s takings for the year at '+AT()+': '+n+' thousand dollars.'}; });
