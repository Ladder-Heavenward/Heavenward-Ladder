/* 31·econ3 Did the Policy Cause the Change? (economics, rung 31). Techniques: fitted-change, cut-off, own-average, joining-chance,
   mixed-twin, gap-split, own-choice.
   Numbers only from the page: riders in hundreds 200 to 260 against 150 to 180, a change of changes of 30; lines 5 + 0.1z below the
   cut and 2 + 0.1z above, a jump of 3 percent; within each farm a sack adds 2 (harvests 12 to 14 for one sack more); band gaps 2 and 1
   weighted by 2 and 6 joiners give 1.25; a twin 0.5 × 11 + 0.5 × 21 = 16 against 20; north 8 + 0.5 × years, south 6 + 0.4 × years,
   years 10 and 6, parts 2 and 2.6. Other counts, rates and weights are made-up cases.
   Station: the cut-off jump in percent of sales growth (firms just below the cut against firms just above).
   No link: the own-choice technique compares who chose what by their own two wages, a sorting, not one step on an amount. */
//@nl
const W_r31econ3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r31econ3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* fitted-change: the number beside the product column is the reached unit's change less the unreached unit's change */
nl('31·econ3.did',{cite:'the fitted-change technique',mk:()=>pick([{rb:200,ob:150,oa:180},{rb:100,ob:80,oa:90},{rb:50,ob:40,oa:45},{rb:120,ob:100,oa:110},{rb:60,ob:70,oa:75}]),
  say:(p,x,nm)=>'riders a day, in hundreds: the reached town had '+p.rb+' before and '+nm+' after, the other town '+p.ob+' before and '+p.oa+' after; give the number beside the product column of the fitted line, the change of changes',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(x,Q(-p.rb-(p.oa-p.ob))); return r.p>0?G_r31econ3(r):null; },
  w:(x,p)=>W_r31econ3(qa(x,Q(-p.rb-(p.oa-p.ob))),[['the reached town’s own change is given',qa(x,Q(-p.rb))],['the two towns are compared after the change only',qa(x,Q(-p.oa))],['the other town’s change is added',qa(x,Q(-p.rb+(p.oa-p.ob)))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.rb+') − ('+p.oa+' − '+p.ob+') = '+r});
/* cut-off: the jump between the two sides' lines at z = 0, the line below found from a firm at z = −h */
nl('31·econ3.jump',{cite:'the cut-off technique',mk:()=>pick([{h:10,s:Q(1,10),c:2},{h:5,s:Q(1,10),c:2},{h:10,s:Q(1,5),c:3},{h:5,s:Q(1,5),c:1},{h:4,s:Q(1,4),c:2}]),
  say:(p,x,nm)=>'sales growth rises by '+qs(p.s)+' percent for each worker on both sides of a grant’s cut-off; a firm '+p.h+' workers below the cut grew '+nm+' percent, and the line above the cut reads '+p.c+' percent at the cut: give the jump at the cut, in percent',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(qa(x,qm(p.s,Q(p.h))),Q(-p.c)); return r.p>0?G_r31econ3(r):null; },
  w:(x,p)=>{ const b=qa(x,qm(p.s,Q(p.h))); return W_r31econ3(qa(b,Q(-p.c)),[['the slope is left out, as if the firm sat at the cut',qa(x,Q(-p.c))],['the slope is taken the wrong way',qa(qa(x,qn(qm(p.s,Q(p.h)))),Q(-p.c))],['the line below is read at the cut and not compared',b]]); },
  ln:(x,p,r)=>qs(x)+' + '+qs(p.s)+' × '+p.h+' − '+p.c+' = '+r});
/* own-average: two units, each rising by its own amount for d more of the input; the within slope is the sum over 2d */
nl('31·econ3.within',{cite:'the own-average technique',mk:()=>pick([{d:1,e:2},{d:1,e:4},{d:2,e:4},{d:2,e:6},{d:1,e:3}]),
  say:(p,x,nm)=>'two farms are measured over two years each; on each, the fertiliser rose by '+p.d+(p.d===1?' sack':' sacks')+', and the harvest rose by '+nm+' on one farm and '+p.e+' on the other: with each farm’s own averages taken off, give the fitted slope, harvest per sack',
  f:(x,p)=>x.p>0&&x.p<=400?G_r31econ3(qd(qa(x,Q(p.e)),Q(2*p.d))):null,
  w:(x,p)=>W_r31econ3(qd(qa(x,Q(p.e)),Q(2*p.d)),[['only the first farm is used',qd(x,Q(p.d))],['the rises are added but the sacks counted once',qd(qa(x,Q(p.e)),Q(p.d))],['the rises are averaged and the sacks left out',qd(qa(x,Q(p.e)),Q(2))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+p.e+') ÷ (2 × '+p.d+') = '+r});
/* joining-chance: band gaps averaged with the joiners in each band as weights */
nl('31·econ3.band',{cite:'the joining-chance technique',mk:()=>pick([{d1:2,n2:6,d2:1,m1:8,m2:2},{d1:3,n2:2,d2:1,m1:6,m2:4},{d1:4,n2:3,d2:2,m1:5,m2:5},{d1:1,n2:4,d2:3,m1:9,m2:3}]),
  say:(p,x,nm)=>'shops are banded by their chance of joining; in the low band '+nm+' joiners outgrew non-joiners by '+p.d1+', in the high band '+p.n2+' joiners outgrew them by '+p.d2+': give the effect, the band gaps weighted by joiners',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=40?G_r31econ3(Q(n*p.d1+p.n2*p.d2,n+p.n2)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r31econ3(Q(n*p.d1+p.n2*p.d2,n+p.n2),[['the two band gaps are averaged evenly',Q(p.d1+p.d2,2)],['the weighted gaps are not divided by the joiners',n*p.d1+p.n2*p.d2],['the joiners are swapped between the bands',Q(p.n2*p.d1+n*p.d2,n+p.n2)]]); },
  ln:(x,p,r)=>'('+qs(x)+' × '+p.d1+' + '+p.n2+' × '+p.d2+') ÷ ('+qs(x)+' + '+p.n2+') = '+r});
/* mixed-twin: the effect is the reached unit after the change less its weighted twin */
nl('31·econ3.twin',{cite:'the mixed-twin technique',mk:()=>pick([{w:Q(1,2),A:11,B:21},{w:Q(1,4),A:8,B:12},{w:Q(3,4),A:10,B:6},{w:Q(1,2),A:9,B:15},{w:Q(1,3),A:6,B:12}]),
  say:(p,x,nm)=>'a reached town’s twin is '+qs(p.w)+' of one unreached town and the rest of another; after the change the first reads '+p.A+', the second '+p.B+' and the reached town '+nm+': give the effect',
  f:(x,p)=>{ if(!(x.p>0)) return null; const t=qa(qm(p.w,Q(p.A)),qm(qa(Q(1),qn(p.w)),Q(p.B))), r=qa(x,qn(t)); return r.p>0?G_r31econ3(r):null; },
  w:(x,p)=>{ const t=qa(qm(p.w,Q(p.A)),qm(qa(Q(1),qn(p.w)),Q(p.B))); return W_r31econ3(qa(x,qn(t)),[['the weights are swapped',qa(x,qn(qa(qm(p.w,Q(p.B)),qm(qa(Q(1),qn(p.w)),Q(p.A)))))],['only the first town is used as the twin',qa(x,Q(-p.A))],['only the second town is used as the twin',qa(x,Q(-p.B))],['the towns are averaged evenly',qa(x,Q(-(p.A+p.B),2))]]); },
  ln:(x,p,r)=>qs(x)+' − ('+qs(p.w)+' × '+p.A+' + '+qs(qa(Q(1),qn(p.w)))+' × '+p.B+') = '+r});
/* gap-split: the traits part, the first group's rate times the difference in average traits */
nl('31·econ3.traits',{cite:'the gap-split technique',mk:()=>pick([{r:Q(1,2),o:Q(2,5)},{r:Q(3,4),o:Q(1,2)},{r:Q(2,3),o:Q(1,3)},{r:Q(1,4),o:Q(1,5)}]),
  say:(p,x,nm)=>'wages rise by '+qs(p.r)+' a year in the trade in the north and '+qs(p.o)+' in the south, and north workers have '+nm+' more years on average; with the north line as the yardstick, give the part of the wage gap that comes from different years',
  f:(x,p)=>x.p>0&&x.p<=60?G_r31econ3(qm(p.r,x)):null,
  w:(x,p)=>W_r31econ3(qm(p.r,x),[['the south rate is used with the north yardstick',qm(p.o,x)],['the difference in rates is used',qm(qa(p.r,qn(p.o)),x)],['the years are given without a rate',x]]),
  ln:(x,p,r)=>qs(p.r)+' × '+qs(x)+' = '+r});
/* gap-split: the returns part, the difference between the two lines at the second group's average traits */
nl('31·econ3.returns',{cite:'the gap-split technique',mk:()=>pick([{a:2,r:Q(1,10),y:10},{a:1,r:Q(1,4),y:8},{a:3,r:Q(1,5),y:12},{a:2,r:Q(1,2),y:4}]),
  say:(p,x,nm)=>'the north wage line starts '+p.a+' above the south one and rises '+qs(p.r)+' faster each year; south workers have '+nm+' years on average and north workers '+p.y+': give the part of the gap that comes from different pay for the same years, read at the south average',
  f:(x,p)=>x.p>0&&x.p<=60?G_r31econ3(qa(Q(p.a),qm(p.r,x))):null,
  w:(x,p)=>W_r31econ3(qa(Q(p.a),qm(p.r,x)),[['the lines are read at the north average',qa(Q(p.a),qm(p.r,Q(p.y)))],['the starting gap is left out',qm(p.r,x)],['only the starting gap is counted',p.a]]),
  ln:(x,p,r)=>p.a+' + '+qs(p.r)+' × '+qs(x)+' = '+r});
sd('31·econ3.counts','31·econ3','riders, firms, years and gaps',()=>pick([pick([230,260,140,160,95,135]),pick([2,3,4,5,6,8]),pick([4,5,6,8,10])]));
//@st
const ok_r31econ3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r31econ3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r31econ3(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r31econ3=(a,b)=>qa(a,qn(b));
/* cut-off: percent of sales growth just below a cut to the jump at the cut, against firms just above */
T('31·econ3.cut','31·econ3','percent','percent','the cut-off technique',
  (q,c)=>{ const m=pk([[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(3),'3'],[Q(4),'4'],[Q(5),'5']].filter(([k])=>{ const v=sub_r31econ3(q.v,k); return v.p>0&&ok_r31econ3(v)&&nice(v)&&qf(q.v)<=60&&V_r31econ3(v,[[q.v,''],[qa(q.v,k),''],[k,''],[qd(q.v,k),'']]).length===3; })); return m?{k:m[0],s:m[1]}:null; },
  p=>'that is how much sales grew, in percent, at small firms just below the cut-off for a grant; firms just above it, alike but for the grant, grew '+p.s+' percent: find the jump at the cut in percent, the effect for firms at the cut',
  (p,x)=>sub_r31econ3(x,p.k),
  (p,x)=>V_r31econ3(sub_r31econ3(x,p.k),[[x,'the firms above the cut are left out, as if growth were all the grant'],[qa(x,p.k),'the two sides are added'],[p.k,'the firms above the cut are given'],[qd(x,p.k),'the two sides are divided, not taken one from the other']]),{par:1});
//@src
S('31·econ3.s_grow','31·econ3','percent','sales growth below a cut-off',()=>{ const n=pk([[4,'4'],[9,'4.5'],[5,'5'],[6,'6'],[7,'7'],[8,'8'],[10,'10']]), w=pk(WHO); const v=n[0]===9?Q(9,2):Q(n[0]); return {v,story:w+' reads a report at '+AT()+': small firms just below the cut-off for a training grant grew their sales '+n[1]+' percent.'}; });
